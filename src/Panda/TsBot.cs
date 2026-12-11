using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using Microsoft.Extensions.FileProviders;
using TSLib;
using TSLib.Full;
using TSLib.Helper;
using TSLib.Messages;
using TSLib.Scheduler;

namespace Panda;

/// <summary>Someone on the TeamSpeak server, for picking DJs and admins in the panel.</summary>
public sealed record TsPerson(string Uid, string Name, string Channel, IReadOnlyList<ulong> Groups);
public sealed record TsGroup(ulong Id, string Name);
public sealed record TsPeople(bool Connected, IReadOnlyList<TsPerson> People, IReadOnlyList<TsGroup> Groups);

/// <summary>
/// Whether the bot has what a feature needs on the server. Ok is null while it's unknown (not tried
/// yet on this connection). Permission is what to grant when it's missing.
/// </summary>
public sealed record PermissionCheck(string Key, bool? Ok, string Permission, string? Detail);

public sealed record BotStatus(
	string State,
	string? Error,
	string? ServerName,
	string? ChannelName,
	string Nickname,
	int Listeners,
	/// <summary>Nickname of the client the bot follows around, if any.</summary>
	string? Following = null,
	/// <summary>While connecting: the identity security level the bot is raising its identity to.</summary>
	int? RaisingLevel = null);

/// <summary>
/// Keeps the bot connected to TeamSpeak (reconnecting when needed) and handles chat commands.
/// Every TSLib call runs on the client's own scheduler thread.
/// </summary>
public sealed partial class TsBot : BackgroundService
{
	readonly BotConfig settings;
	readonly Player player;
	readonly PandaConfig config;
	readonly Library library;
	readonly Sources sources;
	readonly RadioBrowser radios;
	readonly RadioFavorites favorites;
	readonly Playlists playlists;
	readonly ILogger log;
	readonly string identityPath;
	readonly DedicatedTaskScheduler scheduler = new(Id.Null);

	TsFullClient? client;
	IdentityData? identity;
	volatile string state = "connecting";
	string? lastError;
	TaskCompletionSource reconnect = new(TaskCreationOptions.RunContinuationsAsynchronously);
	// "Follow me": the bot moves along when this client changes channels, until it leaves the
	// server, says so, or the connection drops. Only touched on the scheduler thread.
	ClientId? following;
	string? followingName;
	volatile bool disposed;
	// Set when the server turned the identity down for a too low security level (scheduler thread).
	int neededLevel;
	volatile int raisingTo;

	public event Action? StatusChanged;
	/// <summary>The unique ids of this Panda's bots: another bot in the channel isn't a listener.</summary>
	static readonly System.Collections.Concurrent.ConcurrentDictionary<string, bool> PandaUids = new();

	/// <summary>"!create bot": makes a new bot in that channel (set by BotManager).</summary>
	public Func<ulong, string?, string, Task<(BotInstance? Bot, string? Error)>>? CreateBot { get; set; }
	/// <summary>"!panel": a reply's key and, when there is one, the link to make a bot owner's panel account (set by BotManager).</summary>
	public Func<string, string, (string Key, string? Link)>? PanelLink { get; set; }

	static int CountListeners(TsFullClient c)
	{
		if (!c.Connected || c.Book.Self() is not { } self) return -1;
		return c.Book.Clients.Values.Count(x => x.Channel == self.Channel && x.Id != self.Id && x.ClientType == ClientType.Full
			&& !(x.Uid is { } u && PandaUids.ContainsKey(u.Value)));
	}

	/// <summary>People (not bots) in the bot's channel; -1 when not connected.</summary>
	public async Task<int> CountListenersAsync()
	{
		try
		{
			return await scheduler.Invoke(() =>
				client is { } c ? CountListeners(c) : -1
			).WaitAsync(TimeSpan.FromSeconds(5));
		}
		catch (Exception ex) when (ex is TimeoutException or ObjectDisposedException or TaskCanceledException) { return -1; }
	}

	/// <summary>"connecting", "connected" or "disconnected".</summary>
	public string State => state;

	BotSettings Bot => settings.Bot;
	ServerSettings Server => settings.Server;
	string Lang => Bot.Language;
	string Prefix => Bot.CommandPrefix;

	/// <param name="dir">The bot's folder, where its identity is kept.</param>
	public TsBot(BotConfig settings, PandaConfig config, Player player, Library library, Sources sources, RadioBrowser radios,
		RadioFavorites favorites, Playlists playlists, string dir, ILogger log)
	{
		this.settings = settings;
		this.config = config;
		this.player = player;
		this.library = library;
		this.sources = sources;
		this.radios = radios;
		this.favorites = favorites;
		this.playlists = playlists;
		this.log = log;
		identityPath = Path.Combine(dir, "identity.json");
		avatarPath = Path.Combine(dir, Avatar.FileName);

		player.TrackStarted += t => _ = scheduler.InvokeAsync(() => OnTrackStarted(t));
		player.TrackFailed += (t, reason) => _ = scheduler.InvokeAsync(() => OnTrackFailed(t, reason));
		player.StreamTitleChanged += (t, song) => _ = scheduler.InvokeAsync(async () => { await ShowSong(); if (song != null) await AnnounceOnAir(t, song); });
		player.Changed += () =>
		{
			if (player.Current is null)
				_ = scheduler.InvokeAsync(() => ShowSong());
		};
	}

	/// <summary>Drops the connection and connects again with the current settings.</summary>
	public void Reconnect() => reconnect.TrySetResult();

	public async Task<BotStatus> GetStatusAsync()
	{
		// A removed bot's scheduler no longer runs anything, so never wait on it for long.
		if (!disposed)
		{
			try { return await scheduler.Invoke(StatusOnScheduler).WaitAsync(TimeSpan.FromSeconds(5)); }
			catch (Exception ex) when (ex is TimeoutException or InvalidOperationException or ObjectDisposedException) { }
		}
		return new BotStatus(raisingTo > 0 ? "connecting" : "disconnected", lastError, null, null, Bot.Nickname, 0,
			RaisingLevel: raisingTo > 0 ? raisingTo : null);
	}

	BotStatus StatusOnScheduler()
	{
		var book = client?.Book;
		var self = state == "connected" ? book?.Self() : null;
		string? channelName = null;
		int listeners = 0;
		if (book != null && self != null)
		{
			channelName = book.CurrentChannel()?.Name;
			listeners = book.Clients.Values.Count(c =>
				c.Channel == self.Channel && c.Id != self.Id && c.ClientType == ClientType.Full);
		}
		return new BotStatus(state, lastError, book?.Server?.Name, channelName, self?.Name ?? Bot.Nickname, listeners, followingName,
			raisingTo > 0 ? raisingTo : null);
	}

	protected override async Task ExecuteAsync(CancellationToken ct)
	{
		identity = LoadOrCreateIdentity();
		var delay = TimeSpan.FromSeconds(3);
		var stopped = Task.Delay(Timeout.Infinite, ct);
		while (!ct.IsCancellationRequested)
		{
			var disconnected = new TaskCompletionSource<string>(TaskCreationOptions.RunContinuationsAsynchronously);
			reconnect = new(TaskCreationOptions.RunContinuationsAsynchronously);
			SetState("connecting", null);

			var error = await scheduler.InvokeAsync(() => ConnectAsync(disconnected, ct));
			if (error != null && ct.IsCancellationRequested) break;
			if (error is null)
			{
				delay = TimeSpan.FromSeconds(3);
				SetState("connected", null);
				var done = await Task.WhenAny(disconnected.Task, reconnect.Task, stopped);
				player.AttachOutput(null);
				if (done == disconnected.Task)
				{
					log.LogWarning("Disconnected: {Reason}", disconnected.Task.Result);
					SetState("disconnected", disconnected.Task.Result);
				}
				else
				{
					using var wait = new CancellationTokenSource();
					var disconnect = scheduler.InvokeAsync(() => client!.Disconnect());
					if (await Task.WhenAny(disconnect, Task.Delay(TimeSpan.FromSeconds(3), wait.Token)) == disconnect)
					{
						wait.Cancel();
						await disconnect;
					}
					else
					{
						await scheduler.Invoke(() => client!.Dispose());
						_ = disconnect.ContinueWith(static t => _ = t.Exception, TaskContinuationOptions.OnlyOnFaulted);
					}
					if (done == reconnect.Task) continue;
					break;
				}
			}
			else if (neededLevel > 0 && await RaiseIdentityAsync(ct))
			{
				continue;   // connect again right away with the stronger identity
			}
			else
			{
				log.LogWarning("Could not connect to {Address}: {Error}", Server.Address, error);
				SetState("disconnected", error);
			}

			// After a crash the old connection lingers on the server for a bit; back off and retry.
			try { await Task.WhenAny(Task.Delay(delay, ct), reconnect.Task); }
			catch (OperationCanceledException) { break; }
			delay = TimeSpan.FromSeconds(Math.Min(delay.TotalSeconds * 2, 60));
		}
	}

	async Task<string?> ConnectAsync(TaskCompletionSource<string> disconnected, CancellationToken ct)
	{
		Unfollow(); // client ids don't survive a reconnect
		client?.Dispose();
		var c = new TsFullClient(scheduler);
		client = c;
		c.OnDisconnected += (_, e) => disconnected.TrySetResult(e.Error?.ErrorFormat() ?? e.ExitReason.ToString());
		c.OnEachTextMessage += (_, msg) => _ = HandleMessageAsync(c, msg);
		c.OnEachClientMoved += (_, e) =>
		{
			ViewChanged(c);
			if (e.ClientId == following) _ = FollowAsync(c, e.TargetChannelId);
		};
		c.OnEachClientEnterView += (_, _) => ViewChanged(c);
		c.OnEachClientLeftView += (_, e) =>
		{
			if (e.ClientId == following)
			{
				// Moved into a channel we don't see: still a move. No target: gone from the server.
				if (e.TargetChannelId != ChannelId.Null) _ = FollowAsync(c, e.TargetChannelId);
				else Unfollow();
			}
			ViewChanged(c);
		};

		var s = Server;
		var data = new ConnectionDataFull(
			s.Address, identity!,
			username: Bot.Nickname,
			serverPassword: s.Password.Length > 0 ? Password.FromPlain(s.Password) : (Password?)null,
			defaultChannel: s.Channel,
			defaultChannelPassword: s.ChannelPassword.Length > 0 ? Password.FromPlain(s.ChannelPassword) : (Password?)null);

		log.LogInformation("Connecting to {Address} as {Nickname}", s.Address, Bot.Nickname);
		// TSLib waits forever when the server never answers (for example while our previous connection
		// is still lingering there after a crash), so give up after a while and let the loop retry.
		// Stopping (shutdown, bot removed) also gives up right away.
		var connect = c.Connect(data);
		if (await Task.WhenAny(connect, Task.Delay(TimeSpan.FromSeconds(20), ct)) != connect)
		{
			_ = c.Disconnect();
			return "the server did not answer";
		}
		var result = await connect;
		if (!result.Ok)
		{
			// The server wants a stronger identity; extra_msg says how strong.
			if (result.Error.Id == TsErrorCode.client_could_not_validate_identity
				&& int.TryParse(result.Error.ExtraMessage, out var level))
				neededLevel = level;
			return result.Error.ErrorFormat();
		}

		log.LogInformation("Connected to {Server}", c.Book.Server?.Name);
		if (c.Book.Self()?.Uid is { } myUid) PandaUids[myUid.Value] = true;
		lock (checks) checks.Clear();
		_ = LoadServerGroups(c);
		player.AttachOutput(c);
		descriptionWarned = false;
		description = null;
		await UploadAvatarIfNeeded(c);
		songChannelName = null;
		songChannelId = null;
		songChannelDenied = false;
		// It connected with its own name (or the one the server gave it when that was taken).
		nicknameShown = nicknameOwn = c.Book.Self()?.Name;
		nicknameWarned = false;
		nicknamesTaken.Clear();
		subscribeWarned = false;
		shownView = null;
		await SubscribeAllAsync(c);
		ViewChanged(c);
		await ShowSong();
		return null;
	}

	// ---- the people on the server ----

	DateTime subscribedAt = DateTime.MinValue;
	bool subscribeWarned;

	/// <summary>
	/// A client only sees the people in the channels it subscribed to (TeamSpeak's own client subscribes to
	/// all of them): without this, someone writing from another channel is a stranger (!join, !follow, their
	/// server groups' chat level), and so is everyone the AFK move should see.
	/// </summary>
	async Task SubscribeAllAsync(TsFullClient c)
	{
		subscribedAt = DateTime.UtcNow;
		var r = await c.SendVoid(new TSLib.Commands.TsCommand("channelsubscribeall"));
		if (r.Ok || subscribeWarned) return;
		subscribeWarned = true;
		log.LogWarning("Could not subscribe to every channel ({Error}): only the people in the bot's channel are seen (!join and !follow from a private message, server groups in the chat permissions, the AFK move). On the TeamSpeak server, give the bot's group i_channel_subscribe_power.",
			r.Error.ErrorFormat());
	}

	/// <summary>Someone the bot doesn't see (in a channel made since it subscribed): subscribed again, at most every 10 s.</summary>
	async Task SeeAsync(TsFullClient c, ClientId id)
	{
		if (c.Book.Clients.ContainsKey(id) || DateTime.UtcNow - subscribedAt < TimeSpan.FromSeconds(10)) return;
		await SubscribeAllAsync(c);
	}

	// What the panel shows of the server: the bot's channel and how many are in it. Seeing every channel,
	// the moves elsewhere on a big server don't each redraw every open panel.
	(ChannelId Channel, int People)? shownView;

	void ViewChanged(TsFullClient c)
	{
		var listeners = CountListeners(c);
		if (listeners >= 0) player.SetChannelEmpty(listeners == 0);
		var self = c.Book.Self();
		(ChannelId, int) view = self is null ? (ChannelId.Null, -1) : (self.Channel, c.Book.Clients.Values.Count(x => x.Channel == self.Channel));
		if (shownView == view) return;
		shownView = view;
		StatusChanged?.Invoke();
	}

	// ---- the server's groups and people, and what the bot may do there (for the panel) ----

	readonly Dictionary<ulong, string> serverGroups = [];
	readonly Dictionary<string, PermissionCheck> checks = [];

	async Task LoadServerGroups(TsFullClient c)
	{
		try { await LoadServerGroupsCore(c); }
		catch (Exception ex) { log.LogInformation("Could not read the server groups: {Error}", ex.Message); }
	}

	async Task LoadServerGroupsCore(TsFullClient c)
	{
		var r = await c.SendHybrid<TSLib.Messages.ServerGroupList>(new TSLib.Commands.TsCommand("servergrouplist"), TSLib.Messages.NotificationType.ServerGroupList);
		lock (serverGroups)
		{
			serverGroups.Clear();
			if (r.Ok)
				foreach (var g in r.Value.Where(g => g.GroupType == GroupType.Regular))
					serverGroups[g.ServerGroupId.Value] = g.Name;
		}
		Note("groups", r.Ok ? null : r.Error, "b_virtualserver_servergroup_list");
	}

	void Note<T>(string key, R<T, CommandError> result, string permission) where T : notnull =>
		Note(key, result.Ok ? null : result.Error, permission);

	/// <summary>Remembers whether the last try of a feature worked; only a missing permission counts as a no.</summary>
	void Note(string key, CommandError? error, string permission)
	{
		bool? ok = error is null ? true : error.Id == TsErrorCode.permissions_client_insufficient ? false : null;
		if (ok is null) return;
		lock (checks) checks[key] = new PermissionCheck(key, ok, permission, error?.ErrorFormat());
	}

	void Note(string key, E<CommandError> result, string permission) =>
		Note(key, result.Ok ? null : result.Error, permission);

	void NoteMove(E<CommandError> r) => Note("move", r, "i_channel_join_power");

	/// <summary>People online (not the bot) and the server's groups.</summary>
	public async Task<TsPeople> GetPeopleAsync()
	{
		try
		{
			return await scheduler.Invoke(() =>
			{
				if (client is not { Connected: true } c) return new TsPeople(false, [], []);
				var self = c.Book.Self();
				var people = c.Book.Clients.Values
					.Where(x => x.Id != self?.Id && x.ClientType == ClientType.Full && x.Uid is not null)
					.Select(x => new TsPerson(x.Uid!.Value.Value, x.Name, c.Book.Channels.GetValueOrDefault(x.Channel)?.Name ?? "",
						x.ServerGroups.Select(g => g.Value).ToList()))
					.OrderBy(p => p.Name, StringComparer.OrdinalIgnoreCase).ToList();
				List<TsGroup> groups;
				lock (serverGroups) groups = serverGroups.Select(g => new TsGroup(g.Key, g.Value)).OrderBy(g => g.Name).ToList();
				return new TsPeople(true, people, groups);
			}).WaitAsync(TimeSpan.FromSeconds(5));
		}
		catch (Exception ex) when (ex is TimeoutException or InvalidOperationException or ObjectDisposedException)
		{
			return new TsPeople(false, [], []);
		}
	}

	/// <summary>
	/// What the bot can do on the server: be heard (talk power against the channel's), write in the chat,
	/// show the song in its description, change channels (!join, !follow) and see the server groups.
	/// </summary>
	public async Task<IReadOnlyList<PermissionCheck>> GetPermissionsAsync()
	{
		try
		{
			return await scheduler.Invoke(() =>
			{
				var list = new List<PermissionCheck>();
				if (client is not { Connected: true } c) return list;
				var self = c.Book.Self();
				var need = c.Book.CurrentChannel()?.NeededTalkPower ?? 0;
				var have = self?.TalkPower ?? 0;
				list.Add(new PermissionCheck("talk", need <= 0 || have >= need || self?.TalkPowerGranted == true, "i_client_talk_power", $"{have}/{need}"));
				lock (checks)
					foreach (var key in new[] { "chat", "description", "move", "groups", "channelname", "avatar", "afk" })
						list.Add(checks.TryGetValue(key, out var ch) ? ch : new PermissionCheck(key, null, key switch
						{
							"chat" => "b_client_channel_textmessage_send",
							"description" => "b_client_modify_own_description",
							"move" => "i_channel_join_power",
							"channelname" => "b_channel_modify_name",
							"avatar" => "i_client_max_avatar_filesize",
							"afk" => "i_client_move_power",
							_ => "b_virtualserver_servergroup_list",
						}, null));
				return list;
			}).WaitAsync(TimeSpan.FromSeconds(5));
		}
		catch (Exception ex) when (ex is TimeoutException or InvalidOperationException or ObjectDisposedException)
		{
			return [];
		}
	}

	readonly string avatarPath;

	/// <summary>The bot's picture on the server: the one chosen in the panel, else Panda's. Sent only when the
	/// server has another one. Null when it's there, else why not.</summary>
	async Task<string?> UploadAvatarIfNeeded(TsFullClient c)
	{
		try
		{
			var image = Avatar.Read(avatarPath);
			var hash = Convert.ToHexString(MD5.HashData(image)).ToLowerInvariant();
			if (c.Book.Self()?.AvatarHash == hash)
			{
				Note("avatar", (CommandError?)null, "i_client_max_avatar_filesize");
				return null;
			}
			// What TSLib's UploadAvatar does, keeping the server's own error (a missing permission shows as one).
			var up = await c.UploadFile(new MemoryStream(image), ChannelId.Null, "/avatar", overwrite: true, createMd5: true);
			CommandError? error = !up.Ok ? up.Error : up.Value.Status != TransferStatus.Done ? CommandError.Custom("the upload didn't finish") : null;
			if (error is null)
			{
				var r = await c.SendVoid(new TSLib.Commands.TsCommand("clientupdate") { { "client_flag_avatar", hash } });
				error = r.Ok ? null : r.Error;
			}
			Note("avatar", error, "i_client_max_avatar_filesize");
			if (error is null) return null;
			log.LogInformation("Avatar not set: {Error}", error.ErrorFormat());
			return error.ErrorFormat();
		}
		catch (Exception ex) when (ex is not OperationCanceledException)
		{
			log.LogInformation("Avatar not set: {Error}", ex.Message);
			return ex.Message;
		}
	}

	/// <summary>The panel chose a new picture (or Panda's again): it goes to the server now, when connected.
	/// "offline" when it waits for the next connection.</summary>
	public async Task<string?> AvatarChangedAsync()
	{
		try
		{
			return await scheduler.InvokeAsync(async () =>
				client is { Connected: true } c ? await UploadAvatarIfNeeded(c) : "offline").WaitAsync(TimeSpan.FromSeconds(30));
		}
		catch (Exception ex) when (ex is TimeoutException or InvalidOperationException or ObjectDisposedException)
		{
			return "offline";
		}
	}

	// ---- a channel named after the song ----

	string? songChannelName;   // what Panda last named it (scheduler thread)
	string? songChannelSpec;
	ChannelId? songChannelId;
	bool songChannelDenied;   // no permission: not tried again until a reconnect or new settings
	bool songChannelWarned;

	async Task SetSongChannel(Track? t)
	{
		if (client is not { Connected: true } c || Bot.SongChannel.Trim() is not { Length: > 0 } spec || songChannelDenied) return;
		// Found by its name once, then by its id: Panda renames it, so the name stops matching.
		var channel = songChannelSpec == spec && songChannelId is { } known && c.Book.Channels.ContainsKey(known) ? known : FindChannel(c, spec);
		songChannelSpec = spec;
		songChannelId = channel;
		// Found by its name: kept by its id from now on, since Panda changes the name (also after a restart).
		if (channel is { } cid && !spec.StartsWith('/'))
		{
			Bot.SongChannel = "/" + cid.Value;
			songChannelSpec = Bot.SongChannel;
			config.Save();
		}
		if (channel is null)
		{
			if (!songChannelWarned) log.LogWarning("The channel for the song's name ({Channel}) isn't on the server", spec);
			songChannelWarned = true;
			return;
		}
		var song = t is null ? null : Describe(t).TrimStart('♪', ' ');
		var name = song is null ? Bot.SongChannelIdle : Bot.SongChannelFormat.Replace("{song}", song);
		// TeamSpeak's limit is 40 characters, without control characters.
		name = new string(name.Where(ch => !char.IsControl(ch)).ToArray()).Trim();
		if (name.EnumerateRunes().Count() > 40) name = string.Concat(name.EnumerateRunes().Take(39).Select(r => r.ToString())) + "…";
		if (name.Length == 0 || name == songChannelName) return;
		var r = await c.SendVoid(new TSLib.Commands.TsCommand("channeledit") { { "cid", channel.Value }, { "channel_name", name } });
		Note("channelname", r, "b_channel_modify_name");
		if (r.Ok) songChannelName = name;
		else if (r.Error.Id == TsErrorCode.permissions_client_insufficient) songChannelDenied = true;
		if (!r.Ok && !songChannelWarned)
		{
			songChannelWarned = true;
			log.LogWarning("Could not rename the channel to the song: {Error}. On the TeamSpeak server, give the bot's group b_channel_modify_name for that channel", r.Error.ErrorFormat());
		}
	}

	/// <summary>"/12" by id, else "Music/Now playing" by the names on the way (or just the last name).</summary>
	static ChannelId? FindChannel(TsFullClient c, string spec)
	{
		if (spec.StartsWith('/') && ulong.TryParse(spec[1..], out var id))
			return c.Book.Channels.ContainsKey(new ChannelId(id)) ? new ChannelId(id) : null;
		var names = spec.Split('/', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
		if (names.Length == 0) return null;
		var found = c.Book.Channels.Values.Where(ch => ch.Name.Equals(names[^1], StringComparison.OrdinalIgnoreCase)).ToList();
		if (names.Length > 1 && found.Count > 1)
			found = found.Where(ch => c.Book.Channels.GetValueOrDefault(ch.Parent)?.Name.Equals(names[^2], StringComparison.OrdinalIgnoreCase) == true).ToList();
		return found.FirstOrDefault()?.Id;
	}

	/// <summary>The song playing (or none) in the bot's description, the song channel's name and the bot's own
	/// name. What plays is read now, not when this was asked for: calls may come out of order.</summary>
	async Task ShowSong()
	{
		var t = player.Current;
		await SetDescription(t is null ? null : Describe(t));
		await SetSongChannel(t);
		QueueNickname();
	}

	string? nicknameShown;   // the name the bot has now on this connection (scheduler thread)
	string? nicknameOwn;     // the one the server gave it at connect (its own, or "…1" when that was taken)
	bool nicknameWarned;
	int nicknameRound;
	DateTime nicknameAt = DateTime.MinValue;
	readonly Dictionary<string, DateTime> nicknamesTaken = [];

	/// <summary>Renames come together: the latest state, 2 s after the last change and 10 s after the last rename
	/// at the soonest (each one is a line in the chat of everyone who sees the bot; servers count them as flood).</summary>
	void QueueNickname()
	{
		var round = ++nicknameRound;
		var wait = TimeSpan.FromSeconds(Math.Max(2, (nicknameAt + TimeSpan.FromSeconds(10) - DateTime.UtcNow).TotalSeconds));
		_ = Task.Delay(wait).ContinueWith(_ => scheduler.InvokeAsync(async () =>
		{
			if (round == nicknameRound) await SetNickname();
		}));
	}

	/// <summary>
	/// With bot.songInNickname the bot's name shows the song ("Panda: Song", bot.songNicknameFormat), else it is
	/// its own name. Names are unique on a server: while the bot plays someone may take its own one, so the names
	/// it may have are tried in turn (its own, the one it connected with, a numbered one).
	/// </summary>
	async Task SetNickname()
	{
		if (client is not { Connected: true } c) return;
		var plain = new List<string> { Bot.Nickname };
		if (nicknameOwn is { } own && own != Bot.Nickname) plain.Add(own);
		for (var i = 1; i <= 3; i++) plain.Add(CleanName(Bot.Nickname + i, 30));
		var names = new List<string>();
		if (Bot.SongInNickname && player.Current is { } t && SongName(t) is { } song) names.Add(song);
		names.AddRange(plain);
		foreach (var name in names.Distinct())
		{
			if (name == nicknameShown) return;
			if (nicknamesTaken.TryGetValue(name, out var until) && until > DateTime.UtcNow) continue;
			var r = await c.ChangeName(name);
			nicknameAt = DateTime.UtcNow;
			if (r.Ok) { nicknameShown = name; return; }
			if (r.Error.Id == TsErrorCode.client_nickname_inuse)
			{
				nicknamesTaken[name] = DateTime.UtcNow + TimeSpan.FromMinutes(2);
				continue;
			}
			if (!nicknameWarned)
			{
				nicknameWarned = true;
				log.LogWarning("Could not rename the bot to {Name}: {Error}", name, r.Error.ErrorFormat());
			}
			return;
		}
	}

	/// <summary>The bot's name with the song, or null when it can't be one (TeamSpeak: 3 to 30 characters).</summary>
	string? SongName(Track t)
	{
		// A radio station: the song on air, without the station's name (30 characters go fast).
		var song = t.IsLive && player.StreamTitle is { Length: > 0 } onAir && player.Current == t ? onAir : t.Title;
		var name = CleanName(Bot.SongNicknameFormat.Replace("{name}", Bot.Nickname).Replace("{song}", song), 30);
		return name.EnumerateRunes().Count() >= 3 ? name : null;
	}

	/// <summary>
	/// Text fit for a TeamSpeak name: no control, format (bidi overrides, zero-width) or private characters (a
	/// joiner inside an emoji stays), one space at a time, cut at <paramref name="max"/> characters on a whole
	/// letter or emoji, with "…".
	/// </summary>
	internal static string CleanName(string text, int max)
	{
		var sb = new System.Text.StringBuilder();
		var space = false;
		foreach (var r in text.EnumerateRunes())
		{
			var cat = System.Text.Rune.GetUnicodeCategory(r);
			if (cat is System.Globalization.UnicodeCategory.Control or System.Globalization.UnicodeCategory.LineSeparator
				or System.Globalization.UnicodeCategory.ParagraphSeparator or System.Globalization.UnicodeCategory.PrivateUse
				or System.Globalization.UnicodeCategory.OtherNotAssigned or System.Globalization.UnicodeCategory.Surrogate
				|| (cat == System.Globalization.UnicodeCategory.Format && r.Value != 0x200D))
				continue;
			if (System.Text.Rune.IsWhiteSpace(r)) { space = sb.Length > 0; continue; }
			if (space) { sb.Append(' '); space = false; }
			sb.Append(r.ToString());
		}
		var clean = sb.ToString();
		if (clean.EnumerateRunes().Count() <= max) return clean;
		var cut = new System.Text.StringBuilder();
		var count = 0;
		var e = System.Globalization.StringInfo.GetTextElementEnumerator(clean);
		while (e.MoveNext())
		{
			var element = e.GetTextElement();
			var runes = element.EnumerateRunes().Count();
			if (count + runes > max - 1) break;
			cut.Append(element);
			count += runes;
		}
		return cut.ToString().TrimEnd() + "…";
	}

	/// <param name="song">The song playing, as the description says it; null when nothing plays.</param>
	async Task SetDescription(string? song)
	{
		if (client is not { Connected: true } c) return;
		// What Panda last wrote: the client's own view of itself doesn't follow its own edits.
		var current = description ??= c.Book.Self()?.Description ?? "";
		var own = Bot.Description.Trim();
		// The song while one plays (when it's shown), else the bot's own description.
		var text = Bot.ShowSongInDescription && song != null ? song : own;
		// Nothing of Panda's to show: clear the song Panda put there, but leave a description someone else wrote.
		if (text.Length == 0 && !current.StartsWith("♪ ") && !current.StartsWith("📻 ") && current != lastOwn) return;
		if (song != null && text == song && text.Length > 80) text = text[..79] + "…";
		lastOwn = own.Length > 0 ? own : lastOwn;
		if (current == text) return;
		var r = await c.ChangeDescription(text);
		Note("description", r, "b_client_modify_own_description");
		if (r.Ok) description = text;
		// Said once per connection: the setting looks on in the panel, so the reason must be findable.
		else if (!descriptionWarned)
		{
			descriptionWarned = true;
			if (r.Error.Id == TsErrorCode.permissions_client_insufficient)
				log.LogWarning("Could not show the song in the bot's description: {Error}. On the TeamSpeak server, give the bot's group the permission b_client_modify_own_description", r.Error.ErrorFormat());
			else
				log.LogWarning("Could not show the song in the bot's description: {Error}", r.Error.ErrorFormat());
		}
	}
	bool descriptionWarned;
	string? description;   // null: not known yet on this connection
	string? lastOwn;       // the bot's own description Panda wrote last (cleared when it's taken away)

	/// <summary>The panel saved this bot's settings: what can change without reconnecting does so now.</summary>
	public void SettingsChanged() =>
		_ = scheduler.InvokeAsync(async () =>
		{
			songChannelDenied = false;
			songChannelId = null;
			AfkSettingsChanged();
			await ShowSong();
		});

	// A radio station with the song it plays, when it says.
	string Describe(Track t) =>
		t.IsLive && player.StreamTitle is { } song && player.Current == t ? $"📻 {t.Title}: {song}" : "♪ " + t.Title;

	string? onAirSaid;
	DateTime onAirAt = DateTime.MinValue;

	/// <summary>A radio station's new song in the chat (when announcing is on): a record of what was played.
	/// The same title isn't said twice, and not more often than every 20 s (some stations change it a lot): one
	/// that comes sooner waits, and is said then if it's still the one on air.</summary>
	async Task AnnounceOnAir(Track t, string song)
	{
		if (!Bot.Announce || client is not { Connected: true } c || player.Current != t || song == onAirSaid) return;
		var wait = onAirAt + TimeSpan.FromSeconds(20) - DateTime.UtcNow;
		if (wait > TimeSpan.Zero)
		{
			_ = Task.Delay(wait).ContinueWith(_ => scheduler.InvokeAsync(async () =>
			{
				if (player.Current == t && player.StreamTitle == song) await AnnounceOnAir(t, song);
			}));
			return;
		}
		onAirSaid = song;
		onAirAt = DateTime.UtcNow;
		Note("chat", await c.SendChannelMessage(Strings.Get(Lang, "on-air", Escape(t.Title), Escape(song))), "b_client_channel_textmessage_send");
	}

	async Task OnTrackStarted(Track t)
	{
		onAirSaid = null;   // a new station (or song): its first title is said
		lock (votes) { voteTrack = null; votes.Clear(); }
		if (client is not { Connected: true } c) return;
		await ShowSong();
		if (Bot.Announce)
			Note("chat", await c.SendChannelMessage(Strings.Get(Lang, "now-playing-by", Link(t), Strings.Duration(Lang, t), t.RequestedBy)), "b_client_channel_textmessage_send");
	}

	async Task OnTrackFailed(Track t, string reason)
	{
		if (client is not { Connected: true } c) return;
		// Titles from other sites (a station's name) and the tools' error text come from outside: no BBCode, and for a
		// link no inner details (a scanner would learn which local addresses answer).
		var why = t.IsYouTube || Strings.IsKnownError(reason) ? Strings.ShortError(Lang, reason) : Strings.ShortError(Lang, "link-unplayable");
		Note("chat", await c.SendChannelMessage(Strings.Get(Lang, "play-failed", Escape(t.Title), Escape(why))), "b_client_channel_textmessage_send");
	}

	async Task FollowAsync(TsFullClient c, ChannelId target)
	{
		if (!c.Connected || c.Book.Self()?.Channel == target) return;
		// Someone moved to the AFK channel isn't followed there: the music stays with the others.
		if (IsAfkChannel(target)) return;
		var r = await c.ClientMove(c.ClientId, target);
		NoteMove(r);
		if (r.Ok) StatusChanged?.Invoke();
		else log.LogInformation("Could not follow {Name}: {Error}", followingName, r.Error.ErrorFormat());
	}

	void Unfollow()
	{
		if (following is null) return;
		following = null;
		followingName = null;
		StatusChanged?.Invoke();
	}

	// Links from other sites come from people: no brackets or spaces that could end the BBCode early.
	static string Link(Track t) =>
		$"[url={t.Url.Replace("[", "%5B").Replace("]", "%5D").Replace(" ", "%20")}]{Escape(t.Title)}[/url]";

	string PlaylistNames() =>
		string.Join(", ", playlists.All().Select(p => $"[b]{Escape(p.Name)}[/b] ({p.Songs.Count})"));
	static string Escape(string s) => s.Replace("[", "(").Replace("]", ")");

	// ---- chat commands ----

	async Task HandleMessageAsync(TsFullClient c, TextMessage msg)
	{
		try
		{
			if (msg.InvokerId == c.ClientId) return;
			if (msg.Target is not (TextMessageTargetMode.Private or TextMessageTargetMode.Channel)) return;
			var text = msg.Message.Trim();
			if (!text.StartsWith(Prefix)) return;

			var space = text.IndexOf(' ');
			var cmd = (space < 0 ? text[Prefix.Length..] : text[Prefix.Length..space]).ToLowerInvariant();
			var arg = space < 0 ? "" : text[(space + 1)..].Trim();

			async Task Reply(string reply)
			{
				foreach (var part in SplitMessage(reply))
				{
					var r = msg.Target == TextMessageTargetMode.Private
						? await c.SendPrivateMessage(part, msg.InvokerId)
						: await c.SendChannelMessage(part);
					if (msg.Target != TextMessageTargetMode.Private) Note("chat", r, "b_client_channel_textmessage_send");
				}
			}

			await SeeAsync(c, msg.InvokerId);
			var level = LevelOf(c, msg);
			if (msg.InvokerUid?.Value is { } blockedUid && Bot.Blocked.Any(p => p.Uid == blockedUid)) return;
			var command = Commands.Find(cmd);
			if (command is null && cmd.Length is > 0 and <= 2 && cmd.All(char.IsAsciiDigit)
				&& (msg.Target == TextMessageTargetMode.Private || HasSearch(msg)))
			{
				command = "pick";
				arg = cmd;
			}
			if (command is null)
			{
				// In the channel it may be meant for another bot ("!!play" for one on "!!"); stay quiet there.
				if (msg.Target == TextMessageTargetMode.Private)
					await Reply(Strings.Get(Lang, "unknown-command", Prefix));
				return;
			}
			if (level == ChatLevel.None)
			{
				await Reply(Strings.Get(Lang, "no-permission"));
				return;
			}
			// Up to 0.5 !radio was autoplay: alone (or with on/off) it still is, with a name it plays a station.
			var oldRadio = command == "radio";
			if (oldRadio) command = IsSwitch(arg) ? "autoplay" : "fm";
			// "!queue rock" plays a playlist and "!playlist" alone lists them: the level goes by what happens.
			var acting = command switch
			{
				"queue" when arg.Length > 0 => "playlist", "playlist" when arg.Length == 0 => "playlists", "fm" when arg.Length == 0 => "stations",
				_ => command,
			};
			var asking = acting is "np" or "queue" or "help" or "playlists" or "stations" or "panel";
			if (Bot.OnlyFromChannel && level < ChatLevel.Admin && !asking && !InBotChannel(c, msg))
			{
				await Reply(Strings.Get(Lang, "only-in-channel"));
				return;
			}
			// A bot's owner runs it from the chat like an admin; whether they may make more bots stays as it was set.
			if (acting != "create" && level != ChatLevel.None && IsOwner(msg)) level = ChatLevel.Admin;
			var need = asking ? ChatLevel.Everyone : ChatPermissions.Required(Bot, acting);
			if (level < need)
			{
				await Reply(Strings.Get(Lang, "need-level", Prefix + cmd, LevelName(need)));
				return;
			}
			var reply = await RunCommand(c, command, arg, msg, level);
			if (oldRadio && command == "autoplay")
				reply = (reply is null ? "" : reply + "\n") + Strings.Get(Lang, "radio-renamed", Prefix);
			if (reply != null)
				await Reply(reply);
		}
		catch (Exception ex)
		{
			log.LogError(ex, "Command failed: {Message}", msg.Message);
		}
	}

	/// <summary>
	/// TeamSpeak turns down messages over 1024 bytes; a long reply (the help, a search) goes out in
	/// parts, cut between lines.
	/// </summary>
	internal static IEnumerable<string> SplitMessage(string text, int maxBytes = 1000)
	{
		var part = new StringBuilder();
		foreach (var line in text.Split('\n').SelectMany(l => CutLine(l, maxBytes)))
		{
			if (part.Length > 0 && Encoding.UTF8.GetByteCount(part.ToString()) + 1 + Encoding.UTF8.GetByteCount(line) > maxBytes)
			{
				yield return part.ToString();
				part.Clear();
			}
			if (part.Length > 0) part.Append('\n');
			part.Append(line);
		}
		if (part.Length > 0) yield return part.ToString();
	}

	// A line too long for one message, in pieces of whole characters.
	static IEnumerable<string> CutLine(string line, int maxBytes)
	{
		if (Encoding.UTF8.GetByteCount(line) <= maxBytes) { yield return line; yield break; }
		var piece = new StringBuilder();
		var bytes = 0;
		foreach (var rune in line.EnumerateRunes())
		{
			var n = rune.Utf8SequenceLength;
			if (bytes + n > maxBytes) { yield return piece.ToString(); piece.Clear(); bytes = 0; }
			piece.Append(rune.ToString());
			bytes += n;
		}
		if (piece.Length > 0) yield return piece.ToString();
	}

	ChatLevel LevelOf(TsFullClient c, TextMessage msg)
	{
		var groups = c.Book.Clients.TryGetValue(msg.InvokerId, out var who) ? who.ServerGroups.Select(g => g.Value) : [];
		return ChatPermissions.LevelOf(Bot, msg.InvokerUid?.Value, groups);
	}

	/// <summary>The one who wrote made this bot with !create bot, and bot owners are allowed (panel.botOwners).</summary>
	bool IsOwner(TextMessage msg) =>
		config.Panel.BotOwners && settings.Owner is { Length: > 0 } owner && msg.InvokerUid?.Value == owner;

	static bool InBotChannel(TsFullClient c, TextMessage msg) =>
		c.Book.Self() is { } self && c.Book.Clients.TryGetValue(msg.InvokerId, out var who) && who.Channel == self.Channel;

	string LevelName(ChatLevel level) => Strings.Get(Lang, level == ChatLevel.Admin ? "level-admin" : "level-dj");

	// ---- other people's songs ----

	/// <summary>A song is someone's own when they asked for it; autoplay's picks are nobody's.</summary>
	static bool Own(Track t, TextMessage msg) => t.Autoplay || (msg.InvokerUid?.Value is { } uid && t.RequesterId == uid);

	bool MayChangeOthers(ChatLevel level) => level >= ChatPermissions.Parse(Bot.OthersSongs);

	/// <summary>The answer to touching someone else's song without the level. Cutting the song playing
	/// short can be voted on (when that's on); changes to the queue can't.</summary>
	string OthersRefusal(bool cutsSong = true) => Bot.VoteSkip && cutsSong
		? Strings.Get(Lang, "vote-needed", Prefix)
		: Strings.Get(Lang, "others-song", LevelName(ChatPermissions.Parse(Bot.OthersSongs)));

	// A song that starts now is announced in the bot's channel; that answers a command written there,
	// not one sent privately (maybe from another channel).
	// "on"/"off" in the bot's languages; null for anything else.
	static bool? Switch(string arg) => arg.ToLowerInvariant() switch
	{
		"on" or "aç" or "ac" or "açık" or "acik" or "oui" or "activer" or "an" or "ligar" or "ligado" or "ativar" or "sim" or "1" => true,
		"off" or "kapat" or "kapalı" or "kapali" or "non" or "désactiver" or "desactiver" or "aus" or "desligar" or "desligado" or "desativar" or "nao" or "não" or "0" => false,
		_ => null,
	};

	static bool IsSwitch(string arg) => arg.Length == 0 || Switch(arg) != null;

	int MaxBotsHint() => Math.Max(1, config.Panel.MaxBots);

	string EqLabel(string eq) => Strings.Get(Lang, "eqn-" + eq);

	string EffectsNow(Sound s)
	{
		var on = new List<string>();
		if (s.Effect != "off") on.Add(Strings.Get(Lang, "fx-" + s.Effect));
		if (s.EightD) on.Add("8D");
		if (Math.Abs(s.Speed - 1) >= 0.01) on.Add(FormatSpeed(s.Speed));
		if (s.Equalizer != "off") on.Add(EqLabel(s.Equalizer));
		return on.Count == 0 ? Strings.Get(Lang, "fx-none") : string.Join(", ", on);
	}

	static string FormatSpeed(double speed) => "×" + speed.ToString("0.##", System.Globalization.CultureInfo.InvariantCulture);

	/// <summary>"1.25", "1,25", "x1.5", "125%"; null when it isn't a speed between 0.5 and 2.</summary>
	internal static double? ParseSpeed(string arg)
	{
		var t = arg.Trim().TrimStart('x', 'X', '×').Replace(',', '.');
		var percent = t.EndsWith('%');
		if (!double.TryParse(percent ? t[..^1] : t, System.Globalization.NumberStyles.Float, System.Globalization.CultureInfo.InvariantCulture, out var v)) return null;
		if (percent) v /= 100;
		return v is >= 0.5 and <= 2 ? Math.Round(v, 2) : null;
	}

	/// <summary>The rest of an album or playlist is looked up in the background and added as it's found;
	/// a !stop or !clear (or the queue filling up) ends it. Says how it went when it's done.</summary>
	void AddListLater(TextMessage msg, Resolved r, bool exempt)
	{
		var target = msg.Target;
		var invoker = msg.InvokerId;
		var uid = msg.InvokerUid?.Value;
		var epoch = player.Epoch;
		_ = Task.Run(async () =>
		{
			var (added, missed) = await sources.AddAllAsync(r.More!, msg.InvokerName.ToString(), t =>
			{
				if (disposed || player.Epoch != epoch) return false;
				try { player.Enqueue(t with { RequesterId = uid }, exempt); return true; }
				catch (Exception ex) when (ex is QueueFullException or UserLimitException) { return false; }
			});
			if (disposed || !Bot.ConfirmCommands) return;
			var text = Strings.Get(Lang, "list-added", added + 1, Escape(r.ListName ?? ""))
				+ (missed > 0 ? " " + Strings.Get(Lang, "list-missed", missed) : "");
			await scheduler.InvokeAsync(async () =>
			{
				if (client is not { Connected: true } c) return;
				if (target == TextMessageTargetMode.Private) await c.SendPrivateMessage(text, invoker);
				else Note("chat", await c.SendChannelMessage(text), "b_client_channel_textmessage_send");
			});
		});
	}

	string? Queue(Track track, bool now, TextMessage msg, bool exempt)
	{
		var announced = Bot.Announce && msg.Target == TextMessageTargetMode.Channel;
		if (now)
		{
			player.PlayNow(track, exempt);
			return announced ? null : Confirm(Strings.Get(Lang, "now-playing", Link(track), Strings.Duration(Lang, track)));
		}
		var pos = player.Enqueue(track, exempt);
		return pos == 0 && announced ? null
			: Confirm(pos == 0 ? Strings.Get(Lang, "now-playing", Link(track), Strings.Duration(Lang, track))
				: Strings.Get(Lang, "added", Link(track), pos, Strings.Duration(Lang, track)));
	}

	// !search results per person, picked with !1, !2...; they go stale after a few minutes.
	int SearchResults => Math.Clamp(config.YouTube.SearchResults, 1, 10);
	static readonly TimeSpan SearchKeep = TimeSpan.FromMinutes(5);
	readonly Dictionary<string, (List<Track> Results, DateTime At)> searches = [];
	static string SearchKey(TextMessage msg) => msg.InvokerUid?.Value ?? "client:" + msg.InvokerId;

	List<Track>? FindSearch(TextMessage msg)
	{
		lock (searches)
			return searches.TryGetValue(SearchKey(msg), out var s) && DateTime.UtcNow - s.At <= SearchKeep ? s.Results : null;
	}

	bool HasSearch(TextMessage msg) => FindSearch(msg) != null;

	void KeepSearch(TextMessage msg, List<Track> results)
	{
		lock (searches)
		{
			foreach (var stale in searches.Where(s => DateTime.UtcNow - s.Value.At > SearchKeep).Select(s => s.Key).ToList())
				searches.Remove(stale);
			searches[SearchKey(msg)] = (results, DateTime.UtcNow);
		}
	}

	/// <summary>"1:30", "90", "1:02:03", or "+10" / "-10" from <paramref name="position"/>; null if it isn't a time.</summary>
	internal static int? ParseSeek(string arg, int position)
	{
		arg = arg.Trim();
		var sign = arg.StartsWith('+') ? 1 : arg.StartsWith('-') ? -1 : 0;
		var parts = (sign == 0 ? arg : arg[1..]).Split(':');
		if (parts.Length is < 1 or > 3) return null;
		var seconds = 0;
		foreach (var p in parts)
		{
			if (!int.TryParse(p, System.Globalization.NumberStyles.None, null, out var v) || v > 100_000) return null;
			seconds = seconds * 60 + v;
		}
		return sign == 0 ? seconds : Math.Max(0, position + sign * seconds);
	}

	// Votes to skip the song playing: the people (unique ids) who voted for it.
	Track? voteTrack;
	readonly HashSet<string> votes = [];

	/// <summary>A vote to skip: half of the people in the bot's channel (rounded up) skip the song.</summary>
	string SkipVote(TsFullClient c, TextMessage msg, Track now)
	{
		var self = c.Book.Self();
		if (self is null) return Strings.Get(Lang, "nothing-playing");
		static string Key(TSLib.Full.Book.Client x) => x.Uid?.Value ?? "client:" + x.Id;
		var listeners = c.Book.Clients.Values
			.Where(x => x.Channel == self.Channel && x.Id != self.Id && x.ClientType == ClientType.Full)
			.Select(Key).ToHashSet();
		if (!c.Book.Clients.TryGetValue(msg.InvokerId, out var voter) || !listeners.Contains(Key(voter)))
			return Strings.Get(Lang, "vote-not-here");
		int have, need;
		lock (votes)
		{
			if (!ReferenceEquals(voteTrack, now)) { voteTrack = now; votes.Clear(); }
			votes.Add(Key(voter));
			// Only the votes of people still in the channel count.
			have = votes.Count(listeners.Contains);
			need = Math.Max(1, (listeners.Count + 1) / 2);
			if (have < need) return Strings.Get(Lang, "vote-progress", have, need);
			voteTrack = null;
			votes.Clear();
		}
		player.Skip(now);
		return Strings.Get(Lang, "vote-skipped", have, need);
	}

	/// <summary>A reply that only confirms what the command did; left out when the bot is set not to.</summary>
	string? Confirm(string text) => Bot.ConfirmCommands ? text : null;

	async Task<string?> RunCommand(TsFullClient c, string command, string arg, TextMessage msg, ChatLevel level)
	{
		var who = msg.InvokerName.ToString();
		var others = !MayChangeOthers(level);
		// Commands that cut the song playing short, or throw away queued songs, of someone else.
		// (!skipto checks its number first: a wrong number is answered as one.)
		// A sleep timer stops the bot later: the same as !stop.
		var stopping = command == "stop" || (command == "sleep" && arg.Length > 0 && Switch(arg) != false);
		if (others && (command is "playnow" or "back" || stopping) && player.Current is { } playing && !Own(playing, msg))
			return OthersRefusal();
		if (others && (command is "clear" or "shuffle" || stopping) && player.GetState().Queue.Any(t => !Own(t, msg)))
			return OthersRefusal(cutsSong: false);
		if (others && command == "skipto" && int.TryParse(arg, out var upTo) && player.GetState().Queue is var q && upTo >= 1 && upTo <= q.Count
			&& q.Take(upTo - 1).Any(t => !Own(t, msg)))
			return OthersRefusal(cutsSong: false);
		// Winding someone else's song (to its end, say) is cutting it short too.
		if (others && command == "seek" && player.Current is { } wound && !Own(wound, msg))
			return OthersRefusal();
		// DJs and admins aren't held to the songs-per-person limit.
		var exempt = level >= ChatLevel.Dj;

		switch (command)
		{
		case "play":
		case "playnow":
			if (arg.Length == 0) return Strings.Get(Lang, "usage-play", Prefix);
			try
			{
				var r = await sources.ResolveAsync(arg, who);
				var reply = Queue(r.Track with { RequesterId = msg.InvokerUid?.Value }, command == "playnow", msg, exempt);
				// An album or a playlist: the rest is looked up and added one by one.
				if (r.More is { Count: > 0 } more)
				{
					AddListLater(msg, r, exempt);
					reply = (reply is null ? "" : reply + "\n") + Strings.Get(Lang, "list-adding", more.Count, Escape(r.ListName ?? ""));
				}
				// A YouTube playlist: the songs after it go in at once.
				if (r.Rest is { Count: > 0 } rest)
				{
					var uid = msg.InvokerUid?.Value;
					var added = player.EnqueueMany(rest.Select(t => t with { RequesterId = uid }), exempt, out var limited, front: command == "playnow");
					var note = added > 0 ? Confirm(Strings.Get(Lang, "list-queued", added, Escape(r.ListName ?? "YouTube"))) : null;
					// What didn't fit is always said (songs over the length limit are just left out).
					var cut = limited ? Strings.Get(Lang, "user-limit", Bot.MaxSongsPerUser)
						: added < rest.Count && player.GetState().Queue.Count >= Bot.MaxQueueLength ? Strings.Get(Lang, "queue-full") : null;
					if (cut != null) note = (note is null ? "" : note + " ") + cut;
					if (note != null) reply = (reply is null ? "" : reply + "\n") + note;
				}
				return reply;
			}
			catch (YouTubeException ex) { return Strings.Error(Lang, ex.Message); }
			catch (QueueFullException) { return Strings.Get(Lang, "queue-full"); }
			catch (UserLimitException ex) { return Strings.Get(Lang, "user-limit", ex.Max); }

		case "search":
		{
			if (arg.Length == 0) return Strings.Get(Lang, "usage-search", Prefix);
			List<Track> results;
			try { results = await sources.SearchAnyAsync(arg, SearchResults, who); }
			catch (YouTubeException ex) { return Strings.Error(Lang, ex.Message); }
			if (results.Count == 0) return Strings.Get(Lang, "err-not-found");
			KeepSearch(msg, results);
			var sb = new System.Text.StringBuilder(Strings.Get(Lang, "search-results", Prefix, results.Count));
			for (int i = 0; i < results.Count; i++)
				sb.Append($"\n[b]{i + 1}.[/b] {Link(results[i])} ({Strings.Duration(Lang, results[i])})");
			return sb.ToString();
		}

		case "pick":
		{
			if (FindSearch(msg) is not { } found)
				return Strings.Get(Lang, "pick-first", Prefix);
			if (!int.TryParse(arg, out var n) || n < 1 || n > found.Count)
				return Strings.Get(Lang, "pick-bad", Escape(arg));
			try
			{
				// The search only saw the list; this looks the song itself up (length, live, saved copy).
				var track = (await sources.ResolveAsync(found[n - 1].Url, who)).Track with { RequesterId = msg.InvokerUid?.Value };
				return Queue(track, now: false, msg, exempt);
			}
			catch (YouTubeException ex) { return Strings.Error(Lang, ex.Message); }
			catch (QueueFullException) { return Strings.Get(Lang, "queue-full"); }
			catch (UserLimitException ex) { return Strings.Get(Lang, "user-limit", ex.Max); }
		}

		case "seek":
		{
			if (player.Current is not { } now) return Strings.Get(Lang, "nothing-playing");
			if (now.IsLive) return Strings.Get(Lang, "cant-seek");
			if (ParseSeek(arg, (int)(player.GetState().Current?.Position ?? 0)) is not { } to) return Strings.Get(Lang, "usage-seek", Prefix);
			player.Seek(to);
			return Confirm(Strings.Get(Lang, "seeked", Strings.FormatTime(Math.Clamp(to, 0, Math.Max(0, now.Duration - 1)))));
		}

		case "back":
		{
			if (player.Back() is not { } prev) return Strings.Get(Lang, "back-none");
			var announced = Bot.Announce && msg.Target == TextMessageTargetMode.Channel;
			return announced ? null : Confirm(Strings.Get(Lang, "back", Link(prev)));
		}

		case "skipto":
		{
			var waiting = player.GetState().Queue;
			if (!int.TryParse(arg, out var n) || n < 1 || n > waiting.Count) return Strings.Get(Lang, "bad-index", Escape(arg));
			if (others && player.Current is { } cut && !Own(cut, msg)) return OthersRefusal();
			if (player.SkipTo(n - 1, waiting[n - 1].Id) is not { } to) return Strings.Get(Lang, "bad-index", Escape(arg));
			var announced = Bot.Announce && msg.Target == TextMessageTargetMode.Channel;
			return announced ? null : Confirm(Strings.Get(Lang, "now-playing", Link(to), Strings.Duration(Lang, to)));
		}

		case "move":
		{
			var parts = arg.Split(' ', StringSplitOptions.RemoveEmptyEntries);
			if (parts.Length != 2 || !int.TryParse(parts[0], out var from) || !int.TryParse(parts[1], out var to))
				return Strings.Get(Lang, "usage-move", Prefix);
			var queue = player.GetState().Queue;
			if (from < 1 || from > queue.Count) return Strings.Get(Lang, "bad-index", from);
			if (others && !Own(queue[from - 1], msg)) return OthersRefusal(cutsSong: false);
			to = Math.Clamp(to, 1, queue.Count);
			return player.Move(from - 1, to - 1, queue[from - 1].Id)
				? Confirm(Strings.Get(Lang, "moved", Escape(queue[from - 1].Title), to))
				: Strings.Get(Lang, "bad-index", from);
		}

		case "skip":
		{
			if (player.Current is not { } now) return Strings.Get(Lang, "nothing-playing");
			// Whoever asked for the song may always skip it.
			if (!others || Own(now, msg))
				return player.Skip(now) ? Confirm(Strings.Get(Lang, "skipped")) : Strings.Get(Lang, "nothing-playing");
			return Bot.VoteSkip ? SkipVote(c, msg, now) : OthersRefusal();
		}

		case "stop":
			player.Stop();
			return Confirm(Strings.Get(Lang, "stopped"));

		case "pause":
			return player.Pause() ? Confirm(Strings.Get(Lang, "paused")) : Strings.Get(Lang, "nothing-playing");

		case "resume":
			return player.Resume() ? Confirm(Strings.Get(Lang, "resumed")) : Strings.Get(Lang, "nothing-playing");

		case "np":
		{
			var s = player.GetState();
			if (s.Current is null) return Strings.Get(Lang, "nothing-playing");
			var t = s.Current.Track;
			var pos = Strings.FormatTime(s.Current.Position);
			// A radio station: with the song it plays, when it (or radio.net) says.
			var live = s.Current.StreamTitle is { Length: > 0 } onAir ? $"{Strings.Get(Lang, "live")} · {Escape(onAir)}" : Strings.Get(Lang, "live");
			return Strings.Get(Lang, "now-playing", Link(t), t.IsLive ? live : $"{pos} / {Strings.FormatTime(t.Duration)}")
				+ (s.Current.Paused ? " ⏸" : "");
		}

		case "queue":
		{
			// "!liste rock" plays the playlist "rock"; "!liste" alone still shows the queue.
			if (arg.Length > 0) goto case "playlist";
			var s = player.GetState();
			if (s.Current is null && s.Queue.Count == 0) return Strings.Get(Lang, "queue-empty");
			var sb = new StringBuilder();
			if (s.Current != null)
				sb.Append("▶ ").Append(Link(s.Current.Track)).Append('\n');
			if (s.Queue.Count > 0)
			{
				sb.Append(Strings.Get(Lang, "queue-title", s.Queue.Count)).Append('\n');
				foreach (var (t, i) in s.Queue.Take(10).Select((t, i) => (t, i)))
					sb.Append($"[b]{i + 1}.[/b] {Escape(t.Title)} ({Strings.Duration(Lang, t)})\n");
				if (s.Queue.Count > 10)
					sb.Append(Strings.Get(Lang, "queue-more", s.Queue.Count - 10));
			}
			return sb.ToString().TrimEnd();
		}

		case "vol":
			if (arg.Length == 0) return Strings.Get(Lang, "volume", player.Volume);
			if (!int.TryParse(arg.TrimEnd('%'), out var v)) return Strings.Get(Lang, "volume", player.Volume);
			player.SetVolume(v);
			return Confirm(Strings.Get(Lang, "volume-set", player.Volume));

		case "remove":
		{
			if (!int.TryParse(arg, out var n)) return Strings.Get(Lang, "bad-index", Escape(arg));
			var queued = player.GetState().Queue;
			if (others && n >= 1 && n <= queued.Count && !Own(queued[n - 1], msg)) return OthersRefusal(cutsSong: false);
			var removed = player.Remove(n - 1, n >= 1 && n <= queued.Count ? queued[n - 1].Id : null);
			return removed is null ? Strings.Get(Lang, "bad-index", n) : Confirm(Strings.Get(Lang, "removed", Escape(removed.Title)));
		}

		case "clear":
			player.ClearQueue();
			return Confirm(Strings.Get(Lang, "cleared"));

		case "shuffle":
			player.Shuffle();
			return Confirm(Strings.Get(Lang, "shuffled"));

		case "loop":
		{
			var mode = arg.ToLowerInvariant() switch
			{
				"off" or "kapalı" or "kapali" or "non" or "désactivé" or "desactive" or "aus" or "desligado" or "desligar" or "nao" or "não" or "0" => LoopMode.Off,
				"one" or "song" or "şarkı" or "sarki" or "un" or "morceau" or "eins" or "uma" or "um" or "musica" or "música" or "1" => LoopMode.One,
				"all" or "queue" or "hepsi" or "tümü" or "tout" or "file" or "alle" or "todas" or "tudo" or "fila" => LoopMode.All,
				_ => player.Loop switch { LoopMode.Off => LoopMode.All, LoopMode.All => LoopMode.One, _ => LoopMode.Off },
			};
			player.SetLoop(mode);
			return Confirm(Strings.Get(Lang, mode switch { LoopMode.One => "loop-one", LoopMode.All => "loop-all", _ => "loop-off" }));
		}

		case "playlist":
		{
			if (arg.Length == 0) goto case "playlists";
			if (playlists.Find(arg) is not { } list)
				return Strings.Get(Lang, "playlist-not-found", Escape(arg), PlaylistNames());
			var uid = msg.InvokerUid?.Value;
			var added = player.EnqueueMany(list.Songs.Select(s => s.ToTrack(who) with { RequesterId = uid }), exempt, out var limited);
			if (added == 0 && list.Songs.Count > 0)
				return limited ? Strings.Get(Lang, "user-limit", Bot.MaxSongsPerUser) : Strings.Get(Lang, "queue-full");
			if (limited) return Strings.Get(Lang, "playlist-added", added, Escape(list.Name)) + "\n" + Strings.Get(Lang, "user-limit", Bot.MaxSongsPerUser);
			return Confirm(Strings.Get(Lang, "playlist-added", added, Escape(list.Name)));
		}

		case "playlists":
			return playlists.All().Count == 0 ? Strings.Get(Lang, "playlists-none") : Strings.Get(Lang, "playlists", PlaylistNames());

		case "fav":
		{
			if (player.Current is not { } now) return Strings.Get(Lang, "nothing-playing");
			// A radio station goes to the favorite stations (!fm).
			if (Stations.FromTrack(now) is { } station)
				return favorites.Add(station) ? Confirm(Strings.Get(Lang, "fm-fav-added", Escape(station.Name), Prefix))
					: Strings.Get(Lang, "fm-fav-full", RadioFavorites.Max);
			// One shared list; it is named in the bot's chat language when it's first made.
			var name = Strings.Languages.Select(l => playlists.Find(Strings.Get(l, "favorites"))?.Name).FirstOrDefault(n => n != null)
				?? Strings.Get(Lang, "favorites");
			playlists.Save(name, [PlaylistSong.From(now)], out var left);
			if (left > 0) return Strings.Get(Lang, "playlist-full", Escape(name), Playlists.MaxSongs);
			return Confirm(Strings.Get(Lang, "fav-added", Link(now), Escape(name)));
		}

		case "create":
		{
			if (CreateBot is null || !c.Book.Clients.TryGetValue(msg.InvokerId, out var asker)) return Strings.Get(Lang, "join-failed");
			// Off this bot's thread: the new bot must not live on it.
			// Who asked owns it: with bot owners allowed, they run it in the panel (!panel).
			var (made, error) = await Task.Run(() => CreateBot(asker.Channel.Value, msg.InvokerUid?.Value, msg.InvokerName ?? ""));
			if (made is null) return Strings.Get(Lang, "create-full", MaxBotsHint());
			return Strings.Get(Lang, "create-done", Escape(made.Config.Bot.Nickname), made.Config.Bot.CommandPrefix);
		}

		case "name":
		{
			if (arg.Length == 0) return Strings.Get(Lang, "name-is", Escape(Bot.Nickname), Prefix);
			var name = CleanName(arg, 30);
			if (name.EnumerateRunes().Count() < 3) return Strings.Get(Lang, "name-bad");
			if (name == Bot.Nickname) return Confirm(Strings.Get(Lang, "name-set", Escape(name)));
			Bot.Nickname = name;
			config.Save();
			// Under its new name after the answer; the panel saves a new name the same way.
			_ = Task.Delay(1500).ContinueWith(_ => Reconnect());
			return Strings.Get(Lang, "name-set", Escape(name));
		}

		case "description":
		{
			if (arg.Length == 0) return Bot.Description.Length > 0 ? Strings.Get(Lang, "description-is", Escape(Bot.Description), Prefix) : Strings.Get(Lang, "description-none", Prefix);
			var text = Switch(arg) == false ? "" : CleanName(arg, BotSettings.MaxDescription);
			Bot.Description = text;
			config.Save();
			await ShowSong();
			return Confirm(text.Length > 0 ? Strings.Get(Lang, "description-set", Escape(text)) : Strings.Get(Lang, "description-off"));
		}

		case "panel":
		{
			if (PanelLink is null || msg.InvokerUid?.Value is not { Length: > 0 } uid) return Strings.Get(Lang, "panel-off");
			var (key, link) = PanelLink(uid, msg.InvokerName ?? "");
			if (link is null) return Strings.Get(Lang, key, Prefix);
			// The link opens the account: only ever in a private message.
			await c.SendPrivateMessage(Strings.Get(Lang, key, link, (int)OwnerLinks.Life.TotalMinutes), msg.InvokerId);
			return msg.Target == TextMessageTargetMode.Private ? null : Strings.Get(Lang, "panel-sent");
		}

		case "sleep":
		{
			// "!sleep 30": in 30 minutes; "!sleep 02:00": at two; "!sleep off".
			if (arg.Length == 0)
				return player.SleepAt is { } at ? Strings.Get(Lang, "sleep-set", at.ToString("HH:mm")) : Strings.Get(Lang, "sleep-none", Prefix);
			if (Switch(arg) == false) { player.SetSleep(null); return Confirm(Strings.Get(Lang, "sleep-off")); }
			DateTime when;
			if (int.TryParse(arg, out var minutes) && minutes is >= 1 and <= 24 * 60) when = DateTime.Now.AddMinutes(minutes);
			else if (TimeOnly.TryParse(arg, System.Globalization.CultureInfo.InvariantCulture, out var time))
			{
				when = DateTime.Today.Add(time.ToTimeSpan());
				if (when <= DateTime.Now) when = when.AddDays(1);
			}
			else return Strings.Get(Lang, "sleep-bad", Prefix);
			player.SetSleep(when);
			return Confirm(Strings.Get(Lang, "sleep-set", when.ToString("HH:mm")));
		}

		case "myfav":
		{
			// Everyone's own list, by their unique id: !myfav saves the song playing, "play" queues the list.
			if (msg.InvokerUid?.Value is not { Length: > 0 } me) return Strings.Get(Lang, "myfav-no-id");
			var own = playlists.OfOwner(me);
			var words = arg.Split(' ', 2, StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
			switch (words.FirstOrDefault()?.ToLowerInvariant())
			{
			case null or "add" or "ekle" or "ajouter" or "hinzufügen" or "adicionar":
			{
				if (player.Current is not { } now) return Strings.Get(Lang, "nothing-playing");
				if (now.IsLive) return Strings.Get(Lang, "myfav-live", Prefix);
				if (playlists.SaveOwn(me, who, [PlaylistSong.From(now)], out var left) is not { } list)
					return Strings.Get(Lang, "myfav-too-many");
				if (left > 0) return Strings.Get(Lang, "playlist-full", Escape(list.Name), Playlists.MaxSongs);
				return Confirm(Strings.Get(Lang, "myfav-added", Link(now), list.Songs.Count));
			}
			case "play" or "çal" or "cal" or "jouer" or "spielen" or "tocar" or "shuffle" or "karıştır" or "karistir" or "mélanger" or "melanger" or "mischen" or "misturar" or "embaralhar" or "aleatorio" or "aleatório":
			{
				if (own is not { Songs.Count: > 0 }) return Strings.Get(Lang, "myfav-empty", Prefix);
				var songs = own.Songs.Select(s => s.ToTrack(who) with { RequesterId = me });
				if (words[0].ToLowerInvariant() is not ("play" or "çal" or "cal" or "jouer" or "spielen" or "tocar")) songs = songs.OrderBy(_ => Random.Shared.Next());
				var added = player.EnqueueMany(songs.ToList(), exempt, out var limited);
				if (added == 0) return limited ? Strings.Get(Lang, "user-limit", Bot.MaxSongsPerUser) : Strings.Get(Lang, "queue-full");
				return Confirm(Strings.Get(Lang, "playlist-added", added, Escape(own.Name)));
			}
			case "list" or "liste" or "listele" or "lista" or "listar":
			{
				if (own is not { Songs.Count: > 0 }) return Strings.Get(Lang, "myfav-empty", Prefix);
				var sb = new StringBuilder(Strings.Get(Lang, "myfav-list", own.Songs.Count, Prefix));
				for (int i = 0; i < own.Songs.Count && i < 20; i++) sb.Append($"\n[b]{i + 1}.[/b] {Escape(own.Songs[i].Title)}");
				return sb.ToString();
			}
			case "remove" or "sil" or "retirer" or "entfernen" or "remover" or "apagar":
			{
				if (own is null || words.Length < 2 || !int.TryParse(words[1], out var n) || n < 1 || n > own.Songs.Count)
					return Strings.Get(Lang, "myfav-bad", Escape(words.ElementAtOrDefault(1) ?? ""));
				var song = own.Songs[n - 1];
				if (!playlists.RemoveSong(own.Name, n - 1, song.Id)) return Strings.Get(Lang, "myfav-bad", n);
				return Confirm(Strings.Get(Lang, "myfav-removed", Escape(song.Title)));
			}
			default:
				return Strings.Get(Lang, "myfav-usage", Prefix);
			}
		}

		case "eq":
		{
			var s = Sound.Of(Bot);
			var names = string.Join(", ", Sound.Equalizers.Where(e => e != "custom" || s.Bands.Any(g => g != 0)).Select(EqLabel));
			if (arg.Length == 0) return Strings.Get(Lang, "eq-now", EqLabel(s.Equalizer), names, Prefix);
			if (Sound.EqualizerName(arg) is not { } eq) return Strings.Get(Lang, "eq-unknown", Escape(arg), names);
			if (eq == "custom" && s.Bands.All(g => g == 0)) return Strings.Get(Lang, "eq-custom-empty");
			player.UpdateSound(x => x with { Equalizer = eq });
			return Confirm(eq == "off" ? Strings.Get(Lang, "eq-off") : Strings.Get(Lang, "eq-set", EqLabel(eq)));
		}

		case "fx":
		{
			var s = Sound.Of(Bot);
			if (arg.Length == 0) return Strings.Get(Lang, "fx-now", EffectsNow(s), Prefix);
			switch (Sound.EffectName(arg))
			{
			case "off":
				player.UpdateSound(x => x with { Effect = "off", EightD = false, Speed = 1 });
				return Confirm(Strings.Get(Lang, "fx-off"));
			case "8d":
				var turned = player.UpdateSound(x => x with { EightD = !x.EightD });
				return Confirm(Strings.Get(Lang, turned.EightD ? "fx-8d-on" : "fx-8d-off"));
			case { } effect:
				// Again turns it off.
				var on = player.UpdateSound(x => x with { Effect = x.Effect == effect ? "off" : effect }).Effect == effect;
				return Confirm(on ? Strings.Get(Lang, "fx-on", Strings.Get(Lang, "fx-" + effect)) : Strings.Get(Lang, "fx-effect-off", Strings.Get(Lang, "fx-" + effect)));
			default:
				return Strings.Get(Lang, "fx-unknown", Escape(arg), Prefix);
			}
		}

		case "speed":
		{
			var s = Sound.Of(Bot);
			if (arg.Length == 0) return Strings.Get(Lang, "speed-now", FormatSpeed(s.Speed), Prefix);
			if (ParseSpeed(arg) is not { } speed) return Strings.Get(Lang, "speed-bad", Prefix);
			player.UpdateSound(x => x with { Speed = speed });
			return Confirm(Strings.Get(Lang, "speed-set", FormatSpeed(speed)));
		}

		case "autoplay":
		{
			var on = Switch(arg) ?? !player.Autoplay;
			player.SetAutoplay(on);
			return Confirm(Strings.Get(Lang, on ? "autoplay-on" : "autoplay-off"));
		}

		case "fm":
		{
			if (!config.Sources.Radio) return Strings.Error(Lang, "source-off");
			var saved = favorites.All();
			if (arg.Length == 0)
			{
				if (saved.Count == 0) return Strings.Get(Lang, "fm-none", Prefix);
				var sb = new StringBuilder(Strings.Get(Lang, "fm-list", Prefix));
				for (int i = 0; i < saved.Count && i < 30; i++) sb.Append($"\n[b]{i + 1}.[/b] {Escape(saved[i].Name)}");
				return sb.ToString();
			}
			var station = int.TryParse(arg, out var n) && n >= 1 && n <= saved.Count ? saved[n - 1] : favorites.Find(arg);
			if (station is null)
			{
				try { station = (await radios.SearchAsync(arg, null, null, 1, CancellationToken.None)).FirstOrDefault(); }
				catch (RadioException) { return Strings.Get(Lang, "fm-down"); }
				if (station is null) return Strings.Get(Lang, "fm-not-found", Escape(arg));
			}
			radios.Played(station);
			try { return Queue(station.ToTrack(who) with { RequesterId = msg.InvokerUid?.Value }, now: false, msg, exempt); }
			catch (QueueFullException) { return Strings.Get(Lang, "queue-full"); }
			catch (UserLimitException ex) { return Strings.Get(Lang, "user-limit", ex.Max); }
		}

		case "follow":
		{
			// "!takip" follows the one who wrote it; again (or "!takip kapat") stops.
			var stop = arg.ToLowerInvariant() is "off" or "stop" or "kapat" or "kapalı" or "kapali" or "bırak" or "birak" or "0";
			if (stop || following == msg.InvokerId)
			{
				if (following is null) return Strings.Get(Lang, "not-following");
				Unfollow();
				return Confirm(Strings.Get(Lang, "follow-off"));
			}
			if (!c.Book.Clients.TryGetValue(msg.InvokerId, out var invoker)) return Strings.Get(Lang, "join-failed");
			following = msg.InvokerId;
			followingName = who;
			StatusChanged?.Invoke();
			await FollowAsync(c, invoker.Channel);
			return Confirm(Strings.Get(Lang, "follow-on", Escape(who), Prefix));
		}

		case "join":
		{
			if (!c.Book.Clients.TryGetValue(msg.InvokerId, out var invoker)) return Strings.Get(Lang, "join-failed");
			// Already there: the server would refuse the move.
			if (c.Book.Self()?.Channel == invoker.Channel) return Confirm(Strings.Get(Lang, "joined"));
			var r = await c.ClientMove(c.ClientId, invoker.Channel);
			NoteMove(r);
			StatusChanged?.Invoke();
			return r.Ok ? Confirm(Strings.Get(Lang, "joined")) : Strings.Get(Lang, "join-failed");
		}

		case "help":
			return Strings.Get(Lang, "help", Prefix);
		}
		return null;
	}

	// ---- identity ----

	IdentityData LoadOrCreateIdentity()
	{
		if (File.Exists(identityPath))
		{
			try
			{
				if (!OperatingSystem.IsWindows())
					File.SetUnixFileMode(identityPath, UnixFileMode.UserRead | UnixFileMode.UserWrite);
				var saved = JsonSerializer.Deserialize<SavedIdentity>(File.ReadAllText(identityPath));
				if (saved != null)
				{
					var loaded = TsCrypt.LoadIdentityDynamic(saved.Key, saved.Offset);
					if (loaded.Ok) return loaded.Value;
				}
			}
			catch (Exception ex)
			{
				log.LogWarning("Could not read {Path}: {Error}; creating a new identity", identityPath, ex.Message);
			}
		}
		log.LogInformation("Creating a new TeamSpeak identity");
		var id = TsCrypt.GenerateNewIdentity(8);
		SaveIdentity(id);
		return id;
	}

	void SaveIdentity(IdentityData id) =>
		SafeFile.Write(identityPath, JsonSerializer.Serialize(new SavedIdentity(id.PrivateKeyString, id.ValidKeyOffset)), ownerOnly: true);

	/// <summary>
	/// Raises the identity to the security level the server asked for, once; the key and so the unique
	/// ID stay the same. False when that isn't possible or Panda is stopping.
	/// </summary>
	async Task<bool> RaiseIdentityAsync(CancellationToken ct)
	{
		var level = neededLevel;
		neededLevel = 0;
		var id = identity!;
		if (IdentityLevel.Of(id.PublicKeyString, id.ValidKeyOffset) >= level) return false;
		if (level > IdentityLevel.Max)
		{
			log.LogWarning("The server needs identity security level {Level}; Panda goes up to {Max}", level, IdentityLevel.Max);
			return false;
		}

		log.LogInformation("The server needs identity security level {Level}; raising it (only once, can take a minute)", level);
		raisingTo = level;
		SetState("connecting", null);
		var time = System.Diagnostics.Stopwatch.StartNew();
		try
		{
			var offset = await Task.Run(() => IdentityLevel.Find(id.PublicKeyString, level, ct));
			if (offset is null || IdentityLevel.Of(id.PublicKeyString, offset.Value) < level) return false;
			id.ValidKeyOffset = id.LastCheckedKeyOffset = offset.Value;
			SaveIdentity(id);
			log.LogInformation("Identity security level is now {Level} ({Seconds:0} s)",
				IdentityLevel.Of(id.PublicKeyString, id.ValidKeyOffset), time.Elapsed.TotalSeconds);
			return true;
		}
		finally { raisingTo = 0; }
	}

	sealed record SavedIdentity(string Key, ulong Offset);

	void SetState(string newState, string? error)
	{
		state = newState;
		lastError = error;
		StatusChanged?.Invoke();
	}

	public override void Dispose()
	{
		if (disposed) return;
		disposed = true;
		base.Dispose();
		client?.Dispose();
		scheduler.Dispose();
	}
}

/// <summary>Command names and their aliases (English, Turkish, French, German, and Brazilian Portuguese).</summary>
public static class Commands
{
	static readonly Dictionary<string, string> Aliases = new()
	{
		["play"] = "play", ["p"] = "play", ["çal"] = "play", ["cal"] = "play", ["oynat"] = "play", ["jouer"] = "play", ["joue"] = "play", ["spielen"] = "play", ["spiel"] = "play", ["tocar"] = "play",
		["playnow"] = "playnow", ["şimdiçal"] = "playnow", ["simdical"] = "playnow", ["jouermaintenant"] = "playnow", ["jetztspielen"] = "playnow", ["tocaragora"] = "playnow",
		["skip"] = "skip", ["voteskip"] = "skip", ["vs"] = "skip", ["oyla"] = "skip", ["voter"] = "skip", ["abstimmen"] = "skip", ["next"] = "skip", ["s"] = "skip", ["geç"] = "skip", ["gec"] = "skip", ["atla"] = "skip", ["passer"] = "skip", ["suivant"] = "skip", ["überspringen"] = "skip", ["ueberspringen"] = "skip", ["nächster"] = "skip", ["naechster"] = "skip", ["pular"] = "skip", ["próximo"] = "skip", ["proximo"] = "skip", ["votar"] = "skip",
		["stop"] = "stop", ["dur"] = "stop", ["arrêt"] = "stop", ["arret"] = "stop", ["arrêter"] = "stop", ["arreter"] = "stop", ["stopp"] = "stop", ["parar"] = "stop",
		["pause"] = "pause", ["duraklat"] = "pause", ["pausar"] = "pause",
		["resume"] = "resume", ["unpause"] = "resume", ["devam"] = "resume", ["reprendre"] = "resume", ["fortsetzen"] = "resume", ["continuar"] = "resume", ["retomar"] = "resume",
		["queue"] = "queue", ["q"] = "queue", ["list"] = "queue", ["sıra"] = "queue", ["sira"] = "queue", ["liste"] = "queue", ["file"] = "queue", ["warteschlange"] = "queue", ["fila"] = "queue",
		["np"] = "np", ["now"] = "np", ["nowplaying"] = "np", ["şimdi"] = "np", ["simdi"] = "np", ["çalan"] = "np", ["encours"] = "np", ["läuft"] = "np", ["laeuft"] = "np", ["tocando"] = "np", ["agora"] = "np",
		["vol"] = "vol", ["volume"] = "vol", ["v"] = "vol", ["ses"] = "vol", ["lautstärke"] = "vol", ["lautstaerke"] = "vol",
		["remove"] = "remove", ["rm"] = "remove", ["sil"] = "remove", ["retirer"] = "remove", ["supprimer"] = "remove", ["entfernen"] = "remove", ["remover"] = "remove", ["apagar"] = "remove",
		["clear"] = "clear", ["temizle"] = "clear", ["vider"] = "clear", ["leeren"] = "clear", ["limpar"] = "clear",
		["shuffle"] = "shuffle", ["karıştır"] = "shuffle", ["karistir"] = "shuffle", ["mélanger"] = "shuffle", ["melanger"] = "shuffle", ["mischen"] = "shuffle", ["misturar"] = "shuffle", ["embaralhar"] = "shuffle",
		["loop"] = "loop", ["repeat"] = "loop", ["tekrar"] = "loop", ["boucle"] = "loop", ["répéter"] = "loop", ["repeter"] = "loop", ["wiederholen"] = "loop", ["repetir"] = "loop",
		["join"] = "join", ["come"] = "join", ["gel"] = "join", ["viens"] = "join", ["rejoindre"] = "join", ["komm"] = "join", ["entrar"] = "join", ["vem"] = "join", ["vir"] = "join",
		["autoplay"] = "autoplay", ["auto"] = "autoplay", ["otomatik"] = "autoplay", ["otodevam"] = "autoplay", ["lectureauto"] = "autoplay", ["automatisch"] = "autoplay", ["automático"] = "autoplay", ["automatico"] = "autoplay",
		["fm"] = "fm", ["station"] = "fm", ["istasyon"] = "fm", ["sender"] = "fm", ["estação"] = "fm", ["estacao"] = "fm",
		["eq"] = "eq", ["equalizer"] = "eq", ["equaliser"] = "eq", ["ekolayzer"] = "eq", ["ekolayzır"] = "eq", ["égaliseur"] = "eq", ["egaliseur"] = "eq", ["equalizador"] = "eq",
		["fx"] = "fx", ["effect"] = "fx", ["effects"] = "fx", ["efekt"] = "fx", ["efektler"] = "fx", ["effet"] = "fx", ["effets"] = "fx", ["effekt"] = "fx", ["effekte"] = "fx", ["efeito"] = "fx", ["efeitos"] = "fx",
		["speed"] = "speed", ["hız"] = "speed", ["hiz"] = "speed", ["vitesse"] = "speed", ["tempo"] = "speed", ["geschwindigkeit"] = "speed", ["velocidade"] = "speed",
		// Up to 0.5 the name of autoplay; now it leads to autoplay or !fm (see HandleMessageAsync).
		["radio"] = "radio", ["radyo"] = "radio", ["rádio"] = "radio",
		["follow"] = "follow", ["followme"] = "follow", ["takip"] = "follow", ["takipet"] = "follow", ["suivre"] = "follow", ["folgen"] = "follow", ["folgmir"] = "follow", ["seguir"] = "follow", ["siga"] = "follow",
		["playlist"] = "playlist", ["pl"] = "playlist", ["çalmalistesi"] = "playlist", ["calmalistesi"] = "playlist",
		["playlists"] = "playlists", ["lists"] = "playlists", ["listeler"] = "playlists", ["listas"] = "playlists",
		["fav"] = "fav", ["favorite"] = "fav", ["favori"] = "fav", ["favorito"] = "fav",
		["panel"] = "panel", ["panneau"] = "panel", ["painel"] = "panel",
		["name"] = "name", ["nick"] = "name", ["rename"] = "name", ["isim"] = "name", ["adını"] = "name", ["nom"] = "name", ["renommer"] = "name", ["umbenennen"] = "name", ["nome"] = "name", ["renomear"] = "name",
		["description"] = "description", ["desc"] = "description", ["açıklama"] = "description", ["aciklama"] = "description", ["beschreibung"] = "description", ["descrição"] = "description", ["descricao"] = "description",
		["create"] = "create", ["newbot"] = "create", ["oluştur"] = "create", ["olustur"] = "create", ["yenibot"] = "create", ["créer"] = "create", ["creer"] = "create", ["erstellen"] = "create", ["criar"] = "create", ["novobot"] = "create",
		["sleep"] = "sleep", ["uyku"] = "sleep", ["dormir"] = "sleep", ["schlafen"] = "sleep", ["soneca"] = "sleep",
		["myfav"] = "myfav", ["myfavs"] = "myfav", ["mfav"] = "myfav", ["favorim"] = "myfav", ["favorilerim"] = "myfav", ["mesfavoris"] = "myfav", ["mesfavs"] = "myfav", ["meinefavs"] = "myfav", ["meinefavoriten"] = "myfav", ["meusfavs"] = "myfav", ["meusfavoritos"] = "myfav", ["meufav"] = "myfav",
		["search"] = "search", ["find"] = "search", ["ara"] = "search", ["bul"] = "search", ["chercher"] = "search", ["recherche"] = "search", ["suchen"] = "search", ["buscar"] = "search", ["procurar"] = "search", ["pesquisar"] = "search",
		["pick"] = "pick", ["seç"] = "pick", ["sec"] = "pick", ["choisir"] = "pick", ["wählen"] = "pick", ["waehlen"] = "pick", ["escolher"] = "pick",
		["seek"] = "seek", ["jump"] = "seek", ["sar"] = "seek", ["aller"] = "seek", ["spulen"] = "seek", ["avançar"] = "seek", ["avancar"] = "seek", ["ir"] = "seek",
		["back"] = "back", ["prev"] = "back", ["previous"] = "back", ["önceki"] = "back", ["onceki"] = "back", ["geri"] = "back",
		["précédent"] = "back", ["precedent"] = "back", ["zurück"] = "back", ["zurueck"] = "back", ["anterior"] = "back", ["voltar"] = "back",
		["skipto"] = "skipto", ["jumpto"] = "skipto", ["git"] = "skipto", ["allerà"] = "skipto", ["allera"] = "skipto", ["springen"] = "skipto", ["irpara"] = "skipto", ["pularpara"] = "skipto",
		["move"] = "move", ["mv"] = "move", ["taşı"] = "move", ["tasi"] = "move", ["déplacer"] = "move", ["deplacer"] = "move", ["verschieben"] = "move", ["mover"] = "move",
		["help"] = "help", ["h"] = "help", ["yardım"] = "help", ["yardim"] = "help", ["komutlar"] = "help", ["aide"] = "help", ["hilfe"] = "help", ["ajuda"] = "help", ["comandos"] = "help",
	};

	public static string? Find(string name) => Aliases.GetValueOrDefault(name);
}
