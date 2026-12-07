// Panda 🐼 web panel — plain JS, no build step.
'use strict';

/* ---------------- i18n ---------------- */
const I18N = {
  en: {
    loginHint: 'Your cozy TeamSpeak DJ', password: 'Password', login: 'Log in', langName: 'English', panelLang: 'Panel language', panelLangHint: (s, c) => `Only for this panel. Chat language per bot: ${s} › ${c}.`,
    theme: 'Toggle dark mode', settings: 'Settings', logout: 'Log out', offline: 'Lost connection to Panda — reconnecting…',
    nowPlaying: 'Now playing', live: 'LIVE', napping: 'Panda is napping 💤 — add a song!', seek: 'Seek',
    shuffle: 'Shuffle queue', stop: 'Stop', play: 'Play', pause: 'Pause', skip: 'Skip', mute: 'Mute', unmute: 'Unmute', volume: 'Volume',
    loopOff: 'Loop: off', loopAll: 'Loop: whole queue', loopOne: 'Loop: this song',
    sTarget: 'How loud', tNatural: 'Natural (-18 LUFS)', tStandard: 'Standard (-14 LUFS, like YouTube)', tLoud: 'Loud (-11 LUFS)', sTargetHint: "Natural keeps the music's dynamics fully; loud stands out in a busy channel but squeezes the peaks a little. The bot's volume works on top of this.", gainTip: 'Loudness leveling for this song',
    plImport: 'Import a playlist', plImportUrl: 'Link of a YouTube, Spotify or Deezer playlist:', plImportName: 'Name of the saved list (empty: its own name):', plImported: (x, n) => `${n} songs saved in "${x}"`, plImportComing: (x, n) => `"${x}": ${n} songs are looked up and added one by one`,
    sSchedule: 'Schedule', sScheduleHint: t => `Times are the server's (now ${t}). Save to keep the changes.`, schTime: 'Time', schDo: 'Do', schWhat: 'Which', schPlaylist: 'Play a playlist', schStation: 'Play a radio station', schStop: 'Stop', schShuffle: 'Shuffled', schAdd: 'Add', schAdded: 'Added — save to keep it', schEveryDay: 'every day', schNone: 'Nothing scheduled.', schOn: 'On', 'cmd.myfav': 'Own list', 'cmd.sleep': 'Sleep timer',
    sLeave: 'Leave when nobody listens for (min)', sLeaveHint: 'Alone in its channel with nothing playing for that long, the bot removes itself (its identity and history go too). 0 = never; the last bot never leaves. Handy for bots made with !create bot.', 'cmd.create': 'Make a new bot (!create bot)',
    sAvatar: 'Picture on TeamSpeak', avatarPick: 'Choose a picture', avatarReset: "Use Panda's", sAvatarHint: "PNG, JPG or GIF; it's made small before it's sent. Saved right away. The bot needs i_client_max_avatar_filesize on the server.", avatarSaved: 'The new picture is on TeamSpeak.', avatarOffline: "Saved; the bot isn't connected, it's sent when it connects.", avatarFailed: 'Saved, but the server refused it: ', avatarBack: "The bot has Panda's picture again.", 'err.bad-image': 'That is not a PNG, JPG or GIF picture.', 'pc.avatar': 'Set its picture',
    sNickSong: "Show song in the bot's name", sNickFormat: "The bot's name while playing", sNickSongHint: "{name} is the bot's name (it has to be there), {song} the song, e.g. Panda: Song. TeamSpeak allows 30 characters (longer songs are cut). Everyone who sees the bot may get a line in their chat at each rename.",
    sTools: 'Server tools', sToolsHint: 'Things beyond music. All of them are off until you turn them on; turn each on for one bot per server.', sAfk: 'Move people who are away to an AFK channel', sAfkChannel: 'AFK channel', sAfkMinutes: 'After (min)', sAfkWhen: 'Who counts as away:', sAfkAway: 'Set as away in TeamSpeak', sAfkMuted: 'Sound (speakers) turned off', sAfkIdle: 'Nothing said or typed for that long', sAfkBack: 'Back to their channel when they return', sAfkExempt: 'Never moved (server groups):', sAfkHint: 'The channel: its path or /id. 0 minutes = right away (idle: after a minute). People in the bot\'s channel while it plays never count as idle. Other music bots often have their sound off: tick their group. The bot needs i_client_move_power on the server (as much as the people it moves need).', 'pc.afk': 'Move people (AFK)',
    sSongChannel: 'Channel named after the song', sSongFormat: 'Its name while playing', sSongIdle: 'When nothing plays', sSongChannelHint: 'A channel (its path or /id) whose name shows the song playing; {song} is the song. TeamSpeak allows 40 characters. The bot needs b_channel_modify_name there. Empty = off.', 'pc.channelname': 'Rename the song channel',
    sPublic: 'Public "now playing" page', sPublicHint: 'Anyone with the link sees what the bots play and what comes next (no names of who asked, no controls). Shared by all bots:',
    sBackup: 'Backup', sBackupHint: "The settings (bots, users, keys), each bot's TeamSpeak identity and history, the playlists, favorite stations and cookies; not the saved songs. Keep it safe: it holds passwords and identities. Restoring replaces them and restarts Panda (on Windows, start it again).", backupDl: 'Download a backup', backupRestore: 'Restore a backup', backupConfirm: 'Replace the settings, identities and lists with this backup and restart Panda?', backupDone: 'Restored — Panda is restarting…', 'err.bad-backup': "That isn't a Panda backup.",
    backupStart: "Panda hasn't come back by itself — start it again (on Windows: open panda.exe).", 'err.backup-write': "The backup couldn't be written to Panda's data folder.",
    soundTitle: 'Sound', sEq: 'Equalizer', sEqPreset: 'Setting', sEqHint: 'Moving a band makes it your own setting. Everything is heard at once and kept for this bot.', 'eqn.off': 'Off', 'eqn.bass': 'Bass', 'eqn.treble': 'Treble', 'eqn.vocal': 'Vocal', 'eqn.pop': 'Pop', 'eqn.rock': 'Rock', 'eqn.classical': 'Classical', 'eqn.electronic': 'Electronic', 'eqn.jazz': 'Jazz', 'eqn.custom': 'My own',
    sFx: 'Effects', 'fx.off': 'None', 'fx.nightcore': 'Nightcore', 'fx.slowed': 'Slowed', fx8d: '8D: the sound circles around your head', sSpeed: 'Speed', sFxHint: 'Nightcore plays faster and higher, slowed slower and lower; the speed changes the tempo, not the pitch. The song goes on where it was.', sCrossfade: 'Crossfade', sCrossfadeHint: 'The end of a song plays under the start of the next one. Only into songs that are in the library (they start at once). 0 = off.', secs: n => n ? `${n} s` : 'off',
    'err.bad-sound': 'That sound setting is out of range.', 'err.bad-equalizer': 'Unknown equalizer setting.', 'err.bad-effect': 'Unknown effect.', 'cmd.eq': 'Equalizer', 'cmd.fx': 'Effects (nightcore, slowed, 8D)', 'cmd.speed': 'Speed',
    autoplayOn: 'Autoplay: on — similar songs follow when the queue ends', autoplayOff: 'Autoplay: off', autoplayToast: '✨ Autoplay on: similar songs follow when the queue ends',
    radio: 'Radio', radioTitle: 'Internet radio', radioFavs: 'Favorite stations', radioFavsEmpty: 'No favorite stations yet. Find one below and star it.', radioFind: 'Find a station', radioName: 'Name', radioCountry: 'Country', radioTag: 'Genre', radioAny: 'Any', radioSearch: 'Search', radioHint: "Stations come from Radio Browser (radio-browser.info), a free, open list. Panda plays each station's own stream and saves nothing.", radioNone: 'No stations found 🐾', radioFav: 'Add to favorite stations', radioUnfav: 'Remove from favorite stations', radioFaved: 'Added to favorite stations', radioUnfaved: 'Removed from favorite stations',
    onAir: x => `On air: ${x}`,
    fromSearch: 'Search results', listAdding: (n, x) => `${n} more songs from "${x}" are on the way`, listQueued: (n, x) => `${n} more songs from "${x}" are in the queue`,
    sSources: 'Sources', sSearchIn: 'Search on', sFallback: 'When nothing is found there, try the others', sSearchWarn: "Songs from SoundCloud aren't saved to the library, and autoplay only follows YouTube songs.", sPrefixes: 'In the chat, “sc:” searches SoundCloud and “ytm:” YouTube Music, whatever is chosen here (!play sc:lofi).', srcSites: 'Other sites (Bandcamp, Mixcloud, Vimeo, Twitch…) and audio files', srcServices: 'Spotify, Apple Music, Deezer and Tidal links (looked up on YouTube)', srcPages: "Any other link: look up the page's title on YouTube", srcRadio: 'Internet radio (stream links, !fm, the radio list)', srcRadioNames: "Song names from radio.net for stations that don't send them (Nostalgie, RTL2…)", srcLocal: 'Links into the local network (a radio or a NAS at home)', sSourcesHint: "YouTube is always on. Songs from other sites play straight from there; only YouTube songs are saved to the library. Links into the local network are refused unless allowed, so nobody can make Panda open a router's page.",
    sSearchCount: 'Results of !search', ytHideLive: 'Leave live streams out of searches', ytHideShort: 'Leave videos under a minute out of searches', sQuality: 'Audio quality', qBest: 'Best', qSaver: 'Save data (about 70 kbps)', sQualityHint: 'Save data also makes saved songs smaller.', ytSponsorBlock: "Skip the parts that aren't music (SponsorBlock)", sSponsorHint: "Parts people marked on SponsorBlock (sponsor.ajay.app). Panda only sends the first characters of a code made from the video's id, not which video plays.", 'sb.music_offtopic': 'Talk in music videos', 'sb.sponsor': 'Sponsors', 'sb.selfpromo': 'Self-promotion', 'sb.intro': 'Intros', 'sb.outro': 'Endings',
    sAttempts: 'Tries when YouTube refuses a song', sClients: 'YouTube clients from the third try', sRetryHint: "YouTube turns a song down now and then (403); another try usually works. The clients are yt-dlp's player_client names; empty = yt-dlp's own choice.", sAutoplay: 'Autoplay', sNoRepeat: "Don't repeat any of the last … songs", ytSameArtist: 'The same artist may come again', sAutoplayHint: "Autoplay (✨ under the player) keeps playing songs like the last one when the queue ends, from YouTube's Mix.",
    'err.source-off': 'That source is turned off in Settings → Sources.', 'err.link-private': 'Links into the local network are turned off (Settings → Sources).', 'err.link-unreachable': 'That link could not be opened.', 'err.link-unplayable': 'Nothing to play was found at that link.', 'err.radio-list-down': "The radio list (Radio Browser) doesn't answer right now.", 'err.fm-full': 'There are already 200 favorite stations.', 'cmd.autoplay': 'Autoplay', 'cmd.fm': 'Internet radio',
    playlists: 'Playlists', plEmpty: 'No saved playlists yet.', plSaveQueue: 'Save the queue as a playlist', plAdd: 'Add to playlist', plNew: 'New playlist…',
    plName: 'Name of the playlist:', plPlay: 'Add to the queue', plShuffle: 'Add shuffled', plRename: 'Rename', plDelete: 'Delete playlist',
    confirmPlDelete: x => `Delete the playlist "${x}"?`, plQueued: (n, x) => `${n} songs from "${x}" added`, plSaved: x => `Saved to "${x}"`,
    plFull: (x, n) => `"${x}" is full (500 songs): ${n === 1 ? '1 song' : `${n} songs`} didn't fit.`,
    plRenamed: 'Playlist renamed', plDeleted: 'Playlist deleted', 'err.bad-playlist-name': 'Playlist names are 1–40 characters with at least one letter or digit, and no slashes.',
    'err.playlist-exists': 'There is already a playlist with that name.',
    addSong: 'Add a song', addPh: 'Song name or link', add: 'Add', playNow: 'Play now', added: 'Added', results: 'Results',
    noResults: 'No results 🐾', close: 'Close', queue: 'Queue', clear: 'Clear', queueEmpty: 'The queue is empty. Search for something above!',
    history: 'Recently played', historyEmpty: 'Nothing played yet.', today: 'Today', yesterday: 'Yesterday', addAgain: 'Add again', remove: 'Remove', moveUp: 'Move up', moveDown: 'Move down',
    requestedBy: 'requested by', songs: n => n === 1 ? '1 song' : `${n} songs`,
    connected: 'Connected', connecting: 'Connecting…', disconnected: 'Disconnected',
    raisingId: n => `Raising identity security to level ${n}…`, listeners: n => n === 1 ? '1 listener' : `${n} listeners`,
    sConn: 'Connection', sConnHint: 'Changing these makes the bot reconnect.', sAddress: 'Server address', sServerPw: 'Server password',
    sChannel: 'Channel', sChannelHint: 'Path like "Music/Lounge" or an id like "/5". Empty = default channel.', sChannelPw: 'Channel password',
    sNick: 'Nickname', removePw: 'Remove password', unchanged: 'unchanged', sBot: 'Bot', sLang: 'Chat language', sPrefix: 'Command prefix',
    sAnnounce: 'Announce each song in chat', sConfirm: 'Confirm chat commands',
    sChatHint: 'Announcing posts every song as it starts. Confirmations are the short replies to commands like !play and !skip. Questions (!np, !queue, !help) and errors are always answered.', sDesc: 'Show song in bot description', sMaxQueue: 'Max queue length', sMaxDur: 'Max song length (min)',
    sMaxDurHint: '0 = unlimited.', sPerUser: 'Songs per person', sPerUserHint: 'How many songs one person can have waiting in the queue. 0 = no limit. DJs and admins aren\'t limited.', 'err.user-limit': 'You already have as many songs waiting as allowed. Add more when one has played.',
    save: 'Save', reconnect: 'Reconnect bot',
    sCookies: 'YouTube cookies', sCookiesHelp: 'If YouTube says "confirm you\'re not a bot": open a private/incognito window, log in to YouTube, export cookies with a "cookies.txt" browser extension, paste them here, then close that window.',
    chooseFile: 'Choose file', saveCookies: 'Save cookies', removeCookies: 'Remove cookies', cookiesOn: 'Cookies set ✓', cookiesOff: 'No cookies',
    pwRuleLen: n => `At least ${n} characters`, sCmds: 'Commands', sCmdsHint: 'Every chat command of this bot and who may use it. Admins can always use all of them.', sCmdsFilter: 'Find a command', findPh: 'Search settings', findNone: q => `Nothing found for “${q}”.`, httpWarn: 'This connection is not encrypted (HTTP) — your password is sent in plain text. Set up HTTPS or a reverse proxy.', sPanelPw: 'Panel password', pwCurrent: 'Current password', pwNew: 'New password', pwChange: 'Change password',
    cancel: 'Cancel', ok: 'OK', saved: 'Settings saved', reconnecting: 'Saved — the bot is reconnecting…', reconnectSent: 'Reconnecting the bot…',
    cookiesSaved: 'Cookies saved 🍪', cookiesRemoved: 'Cookies removed', cookiesEmpty: 'Paste or choose a cookies.txt first', pwChanged: 'Password changed',
    confirmStop: 'Stop playback and clear the queue?', confirmClear: 'Clear the whole queue?', confirmCookies: 'Remove the saved YouTube cookies?',
    nothing: 'Nothing to do right now', invalid: 'Please check the highlighted fields', netError: 'Network error — is Panda running?',
    'err.not-found': 'No song found for that search.', 'err.empty': 'Type a song name or paste a link.',
    'err.playlist-empty': 'That playlist is empty.', 'err.not-youtube': 'Only YouTube links work.',
    'err.too-long': 'That song is too long.', 'err.bot-check': 'YouTube wants a bot check — add cookies in Settings.',
    'err.unavailable': 'That video is unavailable.', 'err.age': 'That video is age-restricted — add cookies in Settings.',
    'err.queue-full': 'The queue is full.', 'err.wrong-password': 'Wrong password.', 'err.too-many-attempts': 'Too many attempts — wait a few minutes.',
    'err.password-too-short': 'The new password needs at least 12 characters.', 'err.password-too-long': 'That password is too long (at most 256 characters).', 'err.password-too-common': 'That password is too common — choose a different one.', 'err.cookies-invalid': 'That doesn\'t look like a YouTube cookies.txt.',
    'err.too-large': 'That file is too large.', 'err.missing': 'Missing tool on the server: ',
    'err.timeout': 'No answer in time — try again.', 'err.no-bot': 'That bot no longer exists.',
    library: 'Library', savedBadge: 'saved', fromLibrary: 'From your library', libFilter: 'Filter saved songs',
    usage: (a, b) => `${a} of ${b}`, libOff: 'Saving is off — turn it on in Settings.', libEmpty: 'No saved songs yet. Songs are saved as they are requested.',
    libNoMatch: 'No saved songs match.', libCapped: 'Showing the 500 most played songs — use the filter to find others.', showMore: 'Show more',
    plays: n => n === 1 ? '1 play' : `${n} plays`, requests: n => n === 1 ? '1 song' : `${n} songs`, delete: 'Delete', deleted: 'Deleted', confirmLibDelete: x => `Delete "${x}" from the library?`,
    sLib: 'Library', sLibOn: 'Save every requested song', sLibOnHint: 'When off, only the next two songs are downloaded ahead of time.',
    sLibMax: 'Size limit (GB)', sLibMaxHint: 'When full, the least played songs are deleted first. 0 = no limit.', sLibMaxBad: 'Use 0 (no limit) or at least 0.1 GB.',
    sNorm: 'Play songs equally loud', sNormHint: 'Every song is brought to the same loudness (-14 LUFS, like YouTube and Spotify): saved songs from their first second, new ones and radio within a few seconds as they play. A limiter keeps raised songs from distorting.',
    bots: 'Bots', addBot: 'Add a bot', botAdded: 'Bot added — now set its channel', idle: 'Idle',
    sPrefixHint: 'Bots in the same channel need different prefixes, or they all answer.', sShared: 'Shared by all bots.',
    gSearch: 'Search', gLinks: 'Links and services', gRadio: 'Radio', gLocal: 'Local network', gPlayback: 'Playback', gRetry: 'When YouTube refuses a song', gThisBot: 'This bot', gAllBots: 'All bots', gPanel: 'Panel', setSections: 'Settings sections', sNameDesc: 'Name and description', sChatQueue: 'Chat and queue', sAccess: 'Access', unsaved: 'Unsaved changes', sRemoveBot: 'Remove this bot', sRemoveBotHint: 'Disconnects it and deletes its TeamSpeak identity and play history.', removeBot: 'Remove bot',
    confirmBotRemove: x => `Remove "${x}"? Its identity and play history are deleted.`, botRemoved: 'Bot removed',
    roleOwner: "Bot owner", sBotOwners: "Whoever makes a bot with !create can run it in the panel", sBotOwnersHint: "They type !panel in TeamSpeak for a private sign-up link (needs panel.publicUrl), or an admin adds them below by TeamSpeak unique id. They see only their own bots: music, volume, name and description (also !name, !description). For all bots.", sOwner: "Owner (TeamSpeak unique id)", ownerHintNone: "Nobody: made in the panel, or the owner was taken away.", ownerHintName: n => "Made by " + n + " with !create. Empty this to take it away from them.", sDescription: "Description", sDescriptionHint: "Shown on TeamSpeak under the bot's name. With \"Show song in bot description\" on, the song takes its place while one plays. In the chat: !description <text>.", userUid: "TeamSpeak unique id", userUidHint: "The bots whose owner it is (Settings of a bot, Owner) are theirs. They can play, steer and change the volume of them, and change their name and description.", "err.bad-uid": "Write the person's TeamSpeak unique id.", "err.uid-taken": "That TeamSpeak id has an account already.", "err.not-owner": "That account isn't a bot owner's.", ownerTitle: "Your panel account", ownerIntro: "Choose a name and a password. You'll see only your own bots: you can play music, steer it, change the volume and the bot's name and description.", ownerHas: n => "You have an account already (" + n + "): choose a new password.", passwordAgain: "Password again", ownerGo: "Save and log in", ownerMismatch: "The two passwords aren't the same.", noBots: "You have no bot right now. Make one in TeamSpeak with !create.", "err.link-expired": "This link has run out or was used already. Type !panel in TeamSpeak for a new one.", "err.name-taken": "That name is taken; choose another.", "err.owners-off": "The panel isn't open to bot owners right now.", 
    userName: 'User name', role: 'Role', roleAdmin: 'Admin', roleDj: 'Can only add songs', sUsers2: 'Panel users',
    sUsersHint2: 'Admins can do everything. "Can only add songs" users can watch and add songs, nothing else.',
    addUser: 'Add user', userAdded: 'User added', userRemoved: 'User removed', roleChanged: 'Role changed', you: '(you)',
    confirmUserRemove: x => `Remove the user "${x}"?`, resetPw: 'Set a new password', resetPwFor: x => `New password for "${x}" (min 12):`, pwReset: 'Password set',
    forbidden: 'You are not allowed to do that.', 'err.bad-name': 'User names are 2–32 letters, digits, ".", "_" or "-".',
    'err.user-exists': 'That user name is taken.', 'err.bad-role': 'Unknown role.', 'err.last-admin': 'There must be at least one admin.',
    'err.self': 'You can\'t remove yourself.',
    system: 'System', health: 'Status', logs: 'Logs', logLevel: 'Level', lvlAll: 'All', lvlWarn: 'Warnings and errors', lvlError: 'Errors only',
    logSearch: 'Search the log', logFollow: 'Follow', download: 'Download', logNote: 'The latest 2000 lines since Panda started.', logEmpty: 'No log lines match.',
    hPanda: 'Panda', hVersion: 'Version', hUptime: 'Running for', hRuntime: 'Runtime', hOs: 'System', hTs: 'TeamSpeak', hCpu: 'CPU', hRam: 'Memory',
    hDisk: 'Disk', hThis: 'Panda', hMachine: 'Whole server', hPlan: 'Your plan', hHost: 'Host', hFree: 'free', hLib: 'Library',
    hUsed: (a, b) => `${a} of ${b} used`, hLibUsed: a => `${a} on disk`, hLibOff: 'Saving is off', hLimit: 'Limit', hNoLimit: 'none', missingTool: 'not found',
    updates: 'Updates', updCheck: 'Check', updChecked: x => `Last checked: ${x}`, updNotes: 'What\'s new',
    updUnreachable: 'GitHub could not be reached; try again later.', updRelease: 'Release page',
    updInstalled: 'Installed', updNewest: 'Newest', updOk: 'Up to date', updNew: 'New version',
    updPandaWhat: 'The bot itself. Your songs, history, playlists and settings stay; the queue carries on after the restart.',
    updYtWhat: 'The tool that fetches songs from YouTube. YouTube changes often; the server also updates it daily.',
    updAuto: 'Install updates by themselves', updAutoHint: 'When a new version is out, Panda installs it at a moment when no bot is playing, and picks up where it left off.', updAutoOn: 'Panda installs updates by itself now.', updAutoOff: 'Updates are only installed when you click.',
    updNow: 'Update Panda', updStarted: 'Updating… Panda restarts in a minute or two.', updDone: x => `Panda was updated to v${x}. Reloading…`,
    updSlow: 'Panda hasn\'t come back yet; see the logs on the server.',
    updFailed: 'The update didn\'t go through (GitHub may have had a hiccup). Panda keeps running as it was; try again in a minute.',
    'updHow.docker': 'Docker: in the Panda folder run "git pull && docker compose up -d --build".',
    'updHow.systemd-old': 'Run the installer on the server once more (the command in the README); after that you can update from here.',
    'updHow.manual': 'Download the new release from GitHub and replace the program (Panda can do it itself when its folder can be written to).',
    ytUpdate: 'Update yt-dlp', ytBusy: 'Updating… this can take a minute.', ytDone: (a, b) => `Updated: ${a || '?'} → ${b || '?'}`,
    ytCurrent: x => `Already the newest version (${x || '?'}).`, ytPending: 'The server is still updating it; press Check in a minute.',
    'err.ytdlp-update-failed': 'yt-dlp could not be updated; see the logs.',
    'err.cannot-update': 'This install can\'t update itself.',
    threads: (n, s = n) => n === 1 ? '1 thread' : `${s} threads`, uptime: (d, h, m) => d ? `${d}d ${h}h` : h ? `${h}h ${m}m` : `${m}m`, unsavedBody: n => n === 1 ? 'One change isn’t saved yet.' : `${n} changes aren’t saved yet.`, saveClose: 'Save and close', discardClose: 'Discard and close', keepEditing: 'Keep editing',
    discard: 'Discard', discarded: n => n === 1 ? 'One change discarded' : `${n} changes discarded`, closeSearch: 'Close search',
    reconnectNow: 'Reconnect now', reconnectHint: 'Disconnects the bot for a moment and connects it again with the saved details. Helps when it hangs or can’t be heard.',
    sysOk: 'All good', sysOkSub: v => `Panda v${v} is up to date`, sysUpd: 'Update available', sysUpdSub: (n, c) => `v${n} is out, v${c} is installed`,
    sysTsDown: 'TeamSpeak unreachable', sysTsDownSub: n => `${n} isn’t connected right now`, sysBusy: 'Host under heavy load', sysBusyOwn: 'This computer is under heavy load',
    sysBusySub: p => `${p} CPU. Dropouts are possible; Panda itself needs little.`, hPandaCpu: 'Panda CPU', hPandaRam: 'Panda memory',
    cpuSrcPlan: n => `Your plan’s limit, spread over the host’s ${n} threads`, cpuSrcAll: n => `No limit: all ${n} threads of the host`, cpuSrcOwn: n => `This computer has ${n} threads`,
    ramSrcPlan: 'Your plan’s limit', ramSrcAll: b => `No limit set; the host has ${b}`, ramSrcOwn: b => `This computer has ${b}`, sysDetails: 'Details and logs', sysReconnect: 'Reconnect now',
    stats: 'Statistics', statsRange: 'Period', last7: 'Last 7 days', last30: 'Last 30 days', last365: 'Last year', allTime: 'All time',
    thisBot: 'This bot', allBots: 'All bots', statsEmpty: 'Nothing was played in this period.', sPlays: 'plays', sListened: 'listened',
    sSongs: 'different songs', sPeople: 'people', topSongs: 'Most played', topPeople: 'Who asked the most', activity: 'Activity', byHour: 'By hour of day',
    sPerm: "Chat permissions", sEveryone: "Everyone on the server can use the bot", sEveryoneHint: "When off, only the people below, DJs and admins can.", sMembers: "Who may use the bot", sAdmins: "Admins (can do everything)", sDjs: "DJs", sBlocked: "Blocked", sPeopleHint: "Pick people or server groups from the server, or paste a unique ID. Chat admins and DJs are not the panel's users.", addPerson: "Add", pickTitle: "Add from the server", pickSearch: "Search people and groups", pickGroups: "Server groups", pickPeople: "Online now", pickUid: "Or paste a unique ID", pickOffline: "The bot isn't connected; you can still paste a unique ID.", pickNoGroups: "The bot can't see the server groups (b_virtualserver_servergroup_list).", noOne: "Nobody yet", sOthers: "Who may skip, remove or move other people's songs", lvlEveryone: "Everyone", lvlDj: "DJs and admins", lvlAdmin: "Admins only", sVoteSkip: "The others can vote to skip", sVoteSkipHint: "People who may not skip someone else's song vote with !skip; it's skipped when half of the bot's channel voted. Whoever asked for a song can always skip it, and the panel skips at once.", sOnlyChannel: "Only people in the bot's channel can give commands", sOnlyChannelHint: "Admins can from anywhere; questions like !np are always answered.", sCmdLevels: "Who may use each command", sRecommended: "Use the recommended setup", sRecommendedHint: "Adding songs and voting for everyone; pausing, volume, the queue and the rest for DJs. Save to keep it.", sChecks: "The bot's permissions on the server", sChecksHint: "What the bot can do with its server group's permissions. \"Not tried yet\" fills in as the bot is used.", pcOk: "Works", pcUnknown: "Not tried yet", pcOffline: "The bot isn't connected.", refresh: "Refresh", sKeys: "API keys", sKeysHint: "For programs that use Panda without logging in (a script, a management panel). They send the key as \"Authorization: Bearer <key>\" and get the role's rights.", keyName: "Name", addKey: "Make a key", keyShown: "Copy the key now; it won't be shown again.", copy: "Copy", copied: "Copied", keyMade: "Key made", keyRevoked: "Key revoked", keyNever: "Never used", revoke: "Revoke", "err.bad-key-name": "Key names are 1–40 characters, without brackets.", "err.too-many-keys": "There are already 50 keys.", "err.key-exists": "There is already a key with that name.", "pc.talk": "Be heard in the channel", "pc.chat": "Write in the chat", "pc.description": "Show the song in its description", "pc.move": "Change channels (!join, !follow)", "pc.groups": "See the server groups", "cmd.play": "Add a song", "cmd.search": "Search and pick", "cmd.playnow": "Play right away", "cmd.skip": "Skip (own song, or vote)", "cmd.remove": "Remove from the queue", "cmd.move": "Move in the queue", "cmd.skipto": "Jump to a song", "cmd.back": "Previous song", "cmd.seek": "Jump within the song", "cmd.pause": "Pause and resume", "cmd.stop": "Stop and clear", "cmd.clear": "Clear the queue", "cmd.shuffle": "Shuffle", "cmd.loop": "Repeat", "cmd.vol": "Volume", "cmd.playlist": "Play a saved playlist", "cmd.fav": "Save to Favorites", "cmd.join": "Come to my channel", "cmd.follow": "Follow me",
    pcMissing: x => `Missing: give the bot's server group ${x}.`, pcTalk: (h, n) => `Talk power ${h}, the channel needs ${n}.`, confirmKeyRevoke: x => `Revoke the key "${x}"? Programs using it stop working.`, keyUsed: x => `Last used ${x}`
  },
  tr: {
    loginHint: 'Sevimli TeamSpeak DJ\'in', password: 'Şifre', login: 'Giriş yap', langName: 'Türkçe', panelLang: 'Panel dili', panelLangHint: (s, c) => `Yalnızca bu panel için. Her botun sohbet dili: ${s} › ${c}.`,
    theme: 'Karanlık modu aç/kapat', settings: 'Ayarlar', logout: 'Çıkış yap', offline: 'Panda ile bağlantı koptu — yeniden bağlanılıyor…',
    nowPlaying: 'Şimdi çalıyor', live: 'CANLI', napping: 'Panda uyukluyor 💤 — bir şarkı ekle!', seek: 'Sar',
    shuffle: 'Sırayı karıştır', stop: 'Durdur', play: 'Oynat', pause: 'Duraklat', skip: 'Geç', mute: 'Sessize al', unmute: 'Sesi aç', volume: 'Ses',
    loopOff: 'Tekrar: kapalı', loopAll: 'Tekrar: tüm sıra', loopOne: 'Tekrar: bu şarkı',
    sTarget: 'Ne kadar yüksek', tNatural: 'Doğal (-18 LUFS)', tStandard: 'Standart (-14 LUFS, YouTube gibi)', tLoud: 'Yüksek (-11 LUFS)', sTargetHint: 'Doğal, müziğin dinamiğini tamamen korur; yüksek, kalabalık kanalda öne çıkar ama tepeleri biraz sıkıştırır. Botun ses düzeyi bunun üstüne çalışır.', gainTip: 'Bu şarkıya uygulanan ses eşitleme',
    plImport: 'Liste aktar', plImportUrl: 'YouTube, Spotify ya da Deezer listesinin linki:', plImportName: 'Kayıtlı listenin adı (boş: kendi adı):', plImported: (x, n) => `"${x}" listesine ${n} şarkı kaydedildi`, plImportComing: (x, n) => `"${x}": ${n} şarkı aranıp tek tek ekleniyor`,
    sSchedule: 'Zamanlayıcı', sScheduleHint: t => `Saatler sunucunun saati (şu an ${t}). Değişiklikler için kaydedin.`, schTime: 'Saat', schDo: 'Yapılacak', schWhat: 'Hangisi', schPlaylist: 'Liste çal', schStation: 'Radyo çal', schStop: 'Dur', schShuffle: 'Karışık', schAdd: 'Ekle', schAdded: 'Eklendi — kalması için kaydedin', schEveryDay: 'her gün', schNone: 'Zamanlanmış bir şey yok.', schOn: 'Açık', 'cmd.myfav': 'Kendi listesi', 'cmd.sleep': 'Uyku zamanlayıcısı',
    sLeave: 'Kimse dinlemezse ayrıl (dk)', sLeaveHint: 'Bot bu kadar süre kanalında yalnız kalır ve bir şey çalmazsa kendini kaldırır (kimliği ve geçmişi de silinir). 0 = hiçbir zaman; son bot hiç ayrılmaz. !create bot ile açılan botlar için kullanışlı.', 'cmd.create': 'Yeni bot oluştur (!create bot)',
    sAvatar: 'TeamSpeak resmi', avatarPick: 'Resim seç', avatarReset: "Panda'nınkini kullan", sAvatarHint: 'PNG, JPG ya da GIF; gönderilmeden önce küçültülür. Hemen kaydedilir. Botun sunucuda i_client_max_avatar_filesize izni olmalı.', avatarSaved: 'Yeni resim TeamSpeak\'te.', avatarOffline: 'Kaydedildi; bot bağlı değil, bağlanınca gönderilir.', avatarFailed: 'Kaydedildi ama sunucu kabul etmedi: ', avatarBack: 'Botta yine Panda\'nın resmi var.', 'err.bad-image': 'Bu bir PNG, JPG ya da GIF resmi değil.', 'pc.avatar': 'Resmini değiştirmek',
    sNickSong: 'Şarkıyı botun adında göster', sNickFormat: 'Çalarken botun adı', sNickSongHint: '{name} botun adı (olmalı), {song} şarkıdır; örn. Panda: Şarkı. TeamSpeak en fazla 30 karaktere izin verir (uzun şarkı kısaltılır). Botu gören herkesin sohbetine her ad değişikliğinde bir satır düşebilir.',
    sTools: 'Sunucu araçları', sToolsHint: 'Müzik dışındaki şeyler. Hepsi sen açana kadar kapalı; her birini sunucu başına tek bir botta aç.', sAfk: 'Uzaktakileri AFK kanalına taşı', sAfkChannel: 'AFK kanalı', sAfkMinutes: 'Kaç dakika sonra', sAfkWhen: 'Kim uzakta sayılır:', sAfkAway: 'TeamSpeak\'te uzakta olan', sAfkMuted: 'Sesi (hoparlörü) kapalı olan', sAfkIdle: 'O kadar süre hiçbir şey söylemeyen ya da yazmayan', sAfkBack: 'Dönünce kendi kanalına geri al', sAfkExempt: 'Hiç taşınmayanlar (sunucu grupları):', sAfkHint: 'Kanal: yolu ya da /numarası. 0 dakika = hemen (boşta: bir dakika sonra). Bot çalarken onun kanalındakiler hiç boşta sayılmaz. Başka müzik botlarının sesi genelde kapalıdır: gruplarını işaretle. Botun sunucuda i_client_move_power izni olmalı (taşıdığı kişilerin gerektirdiği kadar).', 'pc.afk': 'Kişileri taşımak (AFK)',
    sSongChannel: 'Adı şarkı olan kanal', sSongFormat: 'Çalarkenki adı', sSongIdle: 'Bir şey çalmazken', sSongChannelHint: 'Adında çalan şarkının göründüğü kanal (yolu ya da /numarası); {song} şarkıdır. TeamSpeak en fazla 40 karaktere izin verir. Botun orada b_channel_modify_name izni olmalı. Boş = kapalı.', 'pc.channelname': 'Şarkı kanalının adını değiştirmek',
    sPublic: 'Herkese açık "şimdi çalıyor" sayfası', sPublicHint: 'Linki olan herkes botların ne çaldığını ve sırada ne olduğunu görür (isteyenlerin adı yok, kontrol yok). Tüm botlar için:',
    sBackup: 'Yedek', sBackupHint: 'Ayarlar (botlar, kullanıcılar, anahtarlar), her botun TeamSpeak kimliği ve geçmişi, listeler, favori radyolar ve çerezler; kayıtlı şarkılar hariç. Güvenli bir yerde saklayın: şifreler ve kimlikler içerir. Yüklemek bunların yerine geçer ve Panda yeniden başlar (Windows\'ta elle açın).', backupDl: 'Yedek indir', backupRestore: 'Yedekten yükle', backupConfirm: 'Ayarlar, kimlikler ve listeler bu yedekle değiştirilip Panda yeniden başlatılsın mı?', backupDone: 'Yüklendi — Panda yeniden başlıyor…', 'err.bad-backup': 'Bu bir Panda yedeği değil.',
    backupStart: 'Panda kendiliğinden geri gelmedi — yeniden başlatın (Windows’ta panda.exe’yi açın).', 'err.backup-write': 'Yedek Panda’nın veri klasörüne yazılamadı.',
    soundTitle: 'Ses', sEq: 'Ekolayzer', sEqPreset: 'Ayar', sEqHint: 'Bir bandı oynatınca kendi ayarın olur. Her değişiklik anında duyulur ve bu bot için saklanır.', 'eqn.off': 'Kapalı', 'eqn.bass': 'Bas', 'eqn.treble': 'Tiz', 'eqn.vocal': 'Vokal', 'eqn.pop': 'Pop', 'eqn.rock': 'Rock', 'eqn.classical': 'Klasik', 'eqn.electronic': 'Elektronik', 'eqn.jazz': 'Caz', 'eqn.custom': 'Kendi ayarım',
    sFx: 'Efektler', 'fx.off': 'Yok', 'fx.nightcore': 'Nightcore', 'fx.slowed': 'Yavaşlatılmış', fx8d: '8D: ses başının etrafında döner', sSpeed: 'Hız', sFxHint: 'Nightcore daha hızlı ve ince, yavaşlatılmış daha yavaş ve kalın çalar; hız ise sesin inceliğini değil temposunu değiştirir. Şarkı kaldığı yerden sürer.', sCrossfade: 'Geçişte yumuşak ses (crossfade)', sCrossfadeHint: 'Şarkının sonu bir sonrakinin başıyla üst üste çalar. Sadece kütüphanedeki şarkılara geçerken (hemen başladıkları için). 0 = kapalı.', secs: n => n ? `${n} sn` : 'kapalı',
    'err.bad-sound': 'Bu ses ayarı izin verilen aralığın dışında.', 'err.bad-equalizer': 'Bilinmeyen ekolayzer ayarı.', 'err.bad-effect': 'Bilinmeyen efekt.', 'cmd.eq': 'Ekolayzer', 'cmd.fx': 'Efektler (nightcore, yavaş, 8D)', 'cmd.speed': 'Hız',
    autoplayOn: 'Otomatik devam: açık — sıra bitince benzer şarkılar gelir', autoplayOff: 'Otomatik devam: kapalı', autoplayToast: '✨ Otomatik devam açık: sıra bitince benzer şarkılar gelir',
    radio: 'Radyo', radioTitle: 'İnternet radyosu', radioFavs: 'Favori radyolar', radioFavsEmpty: 'Henüz favori radyo yok. Aşağıdan bulup yıldızlayın.', radioFind: 'Radyo bul', radioName: 'Ad', radioCountry: 'Ülke', radioTag: 'Tür', radioAny: 'Hepsi', radioSearch: 'Ara', radioHint: "Radyolar Radio Browser'dan (radio-browser.info) gelir; ücretsiz ve açık bir liste. Panda her radyonun kendi yayınını çalar, hiçbir şey kaydetmez.", radioNone: 'Radyo bulunamadı 🐾', radioFav: 'Favori radyolara ekle', radioUnfav: 'Favori radyolardan çıkar', radioFaved: 'Favori radyolara eklendi', radioUnfaved: 'Favori radyolardan çıkarıldı',
    onAir: x => `Yayında: ${x}`,
    fromSearch: 'Arama sonuçları', listAdding: (n, x) => `"${x}" listesindeki ${n} şarkı daha ekleniyor`, listQueued: (n, x) => `"${x}" listesinden ${n} şarkı daha sırada`,
    sSources: 'Kaynaklar', sSearchIn: 'Arama yeri', sFallback: 'Orada bulamazsa diğerlerinde ara', sSearchWarn: 'SoundCloud şarkıları kütüphaneye kaydedilmez; otomatik devam sadece YouTube şarkılarından devam eder.', sPrefixes: "Sohbette “sc:” SoundCloud'da, “ytm:” YouTube Music'te arar; buradaki seçim ne olursa olsun (!çal sc:lofi).", srcSites: 'Diğer siteler (Bandcamp, Mixcloud, Vimeo, Twitch…) ve ses dosyaları', srcServices: "Spotify, Apple Music, Deezer ve Tidal linkleri (YouTube'da aranır)", srcPages: "Diğer her link: sayfanın başlığını YouTube'da ara", srcRadio: 'İnternet radyosu (yayın linkleri, !fm, radyo listesi)', srcRadioNames: "Şarkı adını göndermeyen istasyonlarda adları radio.net'ten al (Nostalgie, RTL2…)", srcLocal: 'Yerel ağdaki linkler (evdeki bir radyo ya da NAS)', sSourcesHint: "YouTube hep açık. Diğer sitelerin şarkıları doğrudan oradan çalınır; sadece YouTube şarkıları kütüphaneye kaydedilir. Yerel ağdaki linkler izin verilmedikçe reddedilir; böylece kimse Panda'ya modemin sayfasını açtıramaz.",
    sSearchCount: '!ara sonuç sayısı', ytHideLive: 'Canlı yayınları aramalardan çıkar', ytHideShort: 'Bir dakikadan kısa videoları aramalardan çıkar', sQuality: 'Ses kalitesi', qBest: 'En iyi', qSaver: 'Veri tasarrufu (yaklaşık 70 kbps)', sQualityHint: 'Veri tasarrufu kaydedilen şarkıları da küçültür.', ytSponsorBlock: 'Müzik olmayan kısımları atla (SponsorBlock)', sSponsorHint: "İnsanların SponsorBlock'ta (sponsor.ajay.app) işaretlediği kısımlar. Panda hangi videonun çaldığını değil, video kimliğinden üretilen bir kodun ilk karakterlerini gönderir.", 'sb.music_offtopic': 'Klipteki konuşmalar', 'sb.sponsor': 'Sponsorlar', 'sb.selfpromo': 'Kendi tanıtımı', 'sb.intro': 'Girişler', 'sb.outro': 'Kapanışlar',
    sAttempts: 'YouTube şarkıyı reddederse deneme sayısı', sClients: 'Üçüncü denemeden itibaren YouTube istemcileri', sRetryHint: "YouTube arada bir şarkıyı reddeder (403); yeniden denemek çoğu zaman işe yarar. İstemciler yt-dlp'nin player_client adlarıdır; boş = yt-dlp'nin kendi seçimi.", sAutoplay: 'Otomatik devam', sNoRepeat: 'Son … şarkıyı tekrar çalma', ytSameArtist: 'Aynı sanatçı tekrar gelebilir', sAutoplayHint: "Otomatik devam (oynatıcının altındaki ✨) sıra bitince YouTube'un Mix listesinden son şarkıya benzer şarkılar çalmaya devam eder.",
    'err.source-off': "Bu kaynak Ayarlar → Kaynaklar'da kapalı.", 'err.link-private': 'Yerel ağdaki linkler kapalı (Ayarlar → Kaynaklar).', 'err.link-unreachable': 'Bu link açılamadı.', 'err.link-unplayable': 'O linkte çalacak bir şey bulunamadı.', 'err.radio-list-down': 'Radyo listesi (Radio Browser) şu an cevap vermiyor.', 'err.fm-full': 'Zaten 200 favori radyo var.', 'cmd.autoplay': 'Otomatik devam', 'cmd.fm': 'İnternet radyosu',
    playlists: 'Çalma listeleri', plEmpty: 'Henüz kayıtlı liste yok.', plSaveQueue: 'Sırayı liste olarak kaydet', plAdd: 'Listeye ekle', plNew: 'Yeni liste…',
    plName: 'Listenin adı:', plPlay: 'Sıraya ekle', plShuffle: 'Karışık ekle', plRename: 'Adını değiştir', plDelete: 'Listeyi sil',
    confirmPlDelete: x => `"${x}" listesi silinsin mi?`, plQueued: (n, x) => `"${x}" listesinden ${n} şarkı eklendi`, plSaved: x => `"${x}" listesine kaydedildi`,
    plFull: (x, n) => `"${x}" dolu (500 şarkı): ${n} şarkı eklenemedi.`,
    plRenamed: 'Listenin adı değişti', plDeleted: 'Liste silindi', 'err.bad-playlist-name': 'Liste adı 1–40 karakter olmalı, en az bir harf ya da rakam içermeli ve eğik çizgi içermemeli.',
    'err.playlist-exists': 'Bu adda bir liste zaten var.',
    addSong: 'Şarkı ekle', addPh: 'Şarkı adı ya da link', add: 'Ekle', playNow: 'Hemen çal', added: 'Eklendi', results: 'Sonuçlar',
    noResults: 'Sonuç yok 🐾', close: 'Kapat', queue: 'Sıra', clear: 'Temizle', queueEmpty: 'Sıra boş. Yukarıdan bir şey ara!',
    history: 'Son çalınanlar', historyEmpty: 'Henüz bir şey çalınmadı.', today: 'Bugün', yesterday: 'Dün', addAgain: 'Tekrar ekle', remove: 'Kaldır', moveUp: 'Yukarı taşı', moveDown: 'Aşağı taşı',
    requestedBy: 'İsteyen:', songs: n => `${n} şarkı`,
    connected: 'Bağlı', connecting: 'Bağlanıyor…', disconnected: 'Bağlı değil',
    raisingId: n => `Kimlik güvenliği yükseltiliyor (seviye ${n})…`, listeners: n => `${n} dinleyici`,
    sConn: 'Bağlantı', sConnHint: 'Bunları değiştirmek botun yeniden bağlanmasına yol açar.', sAddress: 'Sunucu adresi', sServerPw: 'Sunucu şifresi',
    sChannel: 'Kanal', sChannelHint: '"Müzik/Lounge" gibi bir yol ya da "/5" gibi bir id. Boş = varsayılan kanal.', sChannelPw: 'Kanal şifresi',
    sNick: 'Takma ad', removePw: 'Şifreyi kaldır', unchanged: 'değişmedi', sBot: 'Bot', sLang: 'Sohbet dili', sPrefix: 'Komut öneki',
    sAnnounce: 'Her şarkıyı sohbette duyur', sConfirm: 'Sohbet komutlarını onayla',
    sChatHint: 'Duyuru, her şarkı başlarken kanala yazılır. Onay, !çal ve !geç gibi komutlara verilen kısa cevaptır. Sorular (!şimdi, !sıra, !yardım) ve hatalar her zaman cevaplanır.', sDesc: 'Şarkıyı bot açıklamasında göster', sMaxQueue: 'En fazla sıra uzunluğu', sMaxDur: 'En uzun şarkı (dk)',
    sMaxDurHint: '0 = sınırsız.', sPerUser: 'Kişi başı şarkı', sPerUserHint: 'Bir kişinin sırada aynı anda bekleyebilecek şarkı sayısı. 0 = sınır yok. DJ\'ler ve yöneticiler sınırlanmaz.', 'err.user-limit': 'Sırada izin verilen sayıda bekleyen şarkınız var. Biri çalınca yenisini ekleyebilirsiniz.',
    save: 'Kaydet', reconnect: 'Botu yeniden bağla',
    sCookies: 'YouTube çerezleri', sCookiesHelp: 'YouTube "bot olmadığınızı doğrulayın" derse: gizli/özel bir pencere açın, YouTube\'a giriş yapın, bir "cookies.txt" tarayıcı eklentisiyle çerezleri dışa aktarın, buraya yapıştırın ve o pencereyi kapatın.',
    chooseFile: 'Dosya seç', saveCookies: 'Çerezleri kaydet', removeCookies: 'Çerezleri kaldır', cookiesOn: 'Çerezler var ✓', cookiesOff: 'Çerez yok',
    pwRuleLen: n => `En az ${n} karakter`, sCmds: 'Komutlar', sCmdsHint: 'Bu botun bütün sohbet komutları ve kimin kullanabileceği. Yöneticiler hepsini her zaman kullanabilir.', sCmdsFilter: 'Komut ara', findPh: 'Ayarlarda ara', findNone: q => `“${q}” için bir şey bulunamadı.`, httpWarn: 'Bu bağlantı şifreli değil (HTTP) — şifreniz açık metin olarak gider. HTTPS ya da ters vekil (reverse proxy) kurun.', sPanelPw: 'Panel şifresi', pwCurrent: 'Mevcut şifre', pwNew: 'Yeni şifre', pwChange: 'Şifreyi değiştir',
    cancel: 'Vazgeç', ok: 'Tamam', saved: 'Ayarlar kaydedildi', reconnecting: 'Kaydedildi — bot yeniden bağlanıyor…', reconnectSent: 'Bot yeniden bağlanıyor…',
    cookiesSaved: 'Çerezler kaydedildi 🍪', cookiesRemoved: 'Çerezler kaldırıldı', cookiesEmpty: 'Önce bir cookies.txt yapıştırın ya da seçin', pwChanged: 'Şifre değiştirildi',
    confirmStop: 'Çalma durdurulsun ve sıra temizlensin mi?', confirmClear: 'Tüm sıra temizlensin mi?', confirmCookies: 'Kayıtlı YouTube çerezleri kaldırılsın mı?',
    nothing: 'Şu an yapılacak bir şey yok', invalid: 'Lütfen işaretli alanları kontrol edin', netError: 'Ağ hatası — Panda çalışıyor mu?',
    'err.not-found': 'Bu arama için şarkı bulunamadı.', 'err.empty': 'Bir şarkı adı yazın ya da link yapıştırın.',
    'err.playlist-empty': 'Bu çalma listesi boş.', 'err.not-youtube': 'Sadece YouTube linkleri çalışır.',
    'err.too-long': 'Bu şarkı çok uzun.', 'err.bot-check': 'YouTube bot doğrulaması istiyor — Ayarlar\'dan çerez ekleyin.',
    'err.unavailable': 'Bu video kullanılamıyor.', 'err.age': 'Bu video yaş sınırlı — Ayarlar\'dan çerez ekleyin.',
    'err.queue-full': 'Sıra dolu.', 'err.wrong-password': 'Şifre yanlış.', 'err.too-many-attempts': 'Çok fazla deneme — birkaç dakika bekleyin.',
    'err.password-too-short': 'Yeni şifre en az 12 karakter olmalı.', 'err.password-too-long': 'Bu şifre çok uzun (en fazla 256 karakter).', 'err.password-too-common': 'Bu şifre çok yaygın — başka bir şifre seçin.', 'err.cookies-invalid': 'Bu bir YouTube cookies.txt dosyasına benzemiyor.',
    'err.too-large': 'Dosya çok büyük.', 'err.missing': 'Sunucuda eksik araç: ',
    'err.timeout': 'Zamanında cevap gelmedi — tekrar dene.', 'err.no-bot': 'Bu bot artık yok.',
    library: 'Kütüphane', savedBadge: 'kayıtlı', fromLibrary: 'Kütüphanenden', libFilter: 'Kayıtlı şarkılarda ara',
    usage: (a, b) => `${a} / ${b}`, libOff: 'Kaydetme kapalı — Ayarlar\'dan açabilirsin.', libEmpty: 'Henüz kayıtlı şarkı yok. Şarkılar istendikçe kaydedilir.',
    libNoMatch: 'Eşleşen kayıtlı şarkı yok.', libCapped: 'En çok dinlenen 500 şarkı gösteriliyor — diğerleri için aramayı kullan.', showMore: 'Daha fazla göster',
    plays: n => `${n} kez çalındı`, requests: n => `${n} şarkı`, delete: 'Sil', deleted: 'Silindi', confirmLibDelete: x => `"${x}" kütüphaneden silinsin mi?`,
    sLib: 'Kütüphane', sLibOn: 'İstenen her şarkıyı kaydet', sLibOnHint: 'Kapalıyken sadece sıradaki iki şarkı önceden indirilir.',
    sLibMax: 'Boyut sınırı (GB)', sLibMaxHint: 'Dolduğunda en az dinlenen şarkılar önce silinir. 0 = sınırsız.', sLibMaxBad: '0 (sınırsız) ya da en az 0,1 GB girin.',
    sNorm: 'Şarkıları aynı yükseklikte çal', sNormHint: 'Her şarkı aynı yüksekliğe getirilir (-14 LUFS, YouTube ve Spotify gibi): kayıtlı şarkılar ilk saniyeden, yeni şarkılar ve radyo çalarken birkaç saniyede. Bir sınırlayıcı, yükseltilen şarkıların bozulmasını önler.',
    bots: 'Botlar', addBot: 'Bot ekle', botAdded: 'Bot eklendi — şimdi kanalını ayarla', idle: 'Boşta',
    sPrefixHint: 'Aynı kanaldaki botların önekleri farklı olmalı, yoksa hepsi cevap verir.', sShared: 'Tüm botlar için geçerli.',
    gSearch: 'Arama', gLinks: 'Linkler ve servisler', gRadio: 'Radyo', gLocal: 'Yerel ağ', gPlayback: 'Çalma', gRetry: 'YouTube bir şarkıyı reddedince', gThisBot: 'Bu bot', gAllBots: 'Tüm botlar', gPanel: 'Panel', setSections: 'Ayar bölümleri', sNameDesc: 'Ad ve açıklama', sChatQueue: 'Sohbet ve sıra', sAccess: 'Erişim', unsaved: 'Kaydedilmemiş değişiklikler', sRemoveBot: 'Bu botu kaldır', sRemoveBotHint: 'Bağlantısını keser, TeamSpeak kimliğini ve çalma geçmişini siler.', removeBot: 'Botu kaldır',
    confirmBotRemove: x => `"${x}" kaldırılsın mı? Kimliği ve çalma geçmişi silinir.`, botRemoved: 'Bot kaldırıldı',
    roleOwner: "Bot sahibi", sBotOwners: "!oluştur ile bot yapan, onu panelden yönetebilsin", sBotOwnersHint: "TeamSpeak'te !panel yazar ve özelden hesap linki alır (panel.publicUrl gerekir) ya da bir yönetici aşağıdan TeamSpeak kimliğiyle ekler. Sadece kendi botlarını görür: müzik, ses, botun adı ve açıklaması (!isim, !açıklama ile de). Bütün botlar için.", sOwner: "Sahibi (TeamSpeak kimliği)", ownerHintNone: "Yok: panelden eklendi ya da sahipliği alındı.", ownerHintName: n => "" + n + " tarafından !oluştur ile yapıldı. Sahipliği almak için boşalt.", sDescription: "Açıklama", sDescriptionHint: "TeamSpeak'te botun adının altında görünür. \"Şarkıyı bot açıklamasında göster\" açıksa çalarken yerine şarkı yazar. Sohbette: !açıklama <yazı>.", userUid: "TeamSpeak kimliği", userUidHint: "Sahibi bu kimlik olan botlar (botun ayarları, Sahibi) onundur. Onları çalabilir, yönetebilir, sesini, adını ve açıklamasını değiştirebilir.", "err.bad-uid": "Kişinin TeamSpeak kimliğini yaz.", "err.uid-taken": "Bu TeamSpeak kimliğinin zaten bir hesabı var.", "err.not-owner": "Bu hesap bir bot sahibinin değil.", ownerTitle: "Panel hesabın", ownerIntro: "Bir ad ve şifre seç. Sadece kendi botlarını göreceksin: müzik çalabilir, yönetebilir, sesi ve botun adını, açıklamasını değiştirebilirsin.", ownerHas: n => "Zaten bir hesabın var (" + n + "): yeni bir şifre seç.", passwordAgain: "Şifre (tekrar)", ownerGo: "Kaydet ve giriş yap", ownerMismatch: "İki şifre aynı değil.", noBots: "Şu an hiç botun yok. TeamSpeak'te !oluştur ile bir tane yap.", "err.link-expired": "Bu linkin süresi doldu ya da kullanıldı. Yenisi için TeamSpeak'te !panel yaz.", "err.name-taken": "Bu ad alınmış; başka bir ad seç.", "err.owners-off": "Panel şu an bot sahiplerine açık değil.", 
    userName: 'Kullanıcı adı', role: 'Rol', roleAdmin: 'Yönetici', roleDj: 'Sadece şarkı ekler', sUsers2: 'Panel kullanıcıları',
    sUsersHint2: 'Yöneticiler her şeyi yapabilir. "Sadece şarkı ekler" kullanıcıları izler ve şarkı ekler, başka bir şey yapamaz.',
    addUser: 'Kullanıcı ekle', userAdded: 'Kullanıcı eklendi', userRemoved: 'Kullanıcı silindi', roleChanged: 'Rol değişti', you: '(sen)',
    confirmUserRemove: x => `"${x}" kullanıcısı silinsin mi?`, resetPw: 'Yeni şifre koy', resetPwFor: x => `"${x}" için yeni şifre (en az 12):`, pwReset: 'Şifre ayarlandı',
    forbidden: 'Bunu yapma iznin yok.', 'err.bad-name': 'Kullanıcı adı 2–32 harf, rakam, ".", "_" ya da "-" olmalı.',
    'err.user-exists': 'Bu kullanıcı adı alınmış.', 'err.bad-role': 'Bilinmeyen rol.', 'err.last-admin': 'En az bir yönetici kalmalı.',
    'err.self': 'Kendini silemezsin.',
    system: 'Sistem', health: 'Durum', logs: 'Kayıtlar', logLevel: 'Seviye', lvlAll: 'Hepsi', lvlWarn: 'Uyarı ve hatalar', lvlError: 'Sadece hatalar',
    logSearch: 'Kayıtlarda ara', logFollow: 'Canlı takip', download: 'İndir', logNote: 'Panda açıldığından beri son 2000 satır.', logEmpty: 'Eşleşen kayıt yok.',
    hPanda: 'Panda', hVersion: 'Sürüm', hUptime: 'Çalışma süresi', hRuntime: 'Çalışma ortamı', hOs: 'Sistem', hTs: 'TeamSpeak', hCpu: 'İşlemci', hRam: 'Bellek',
    hDisk: 'Disk', hThis: 'Panda', hMachine: 'Tüm sunucu', hPlan: 'Planın', hHost: 'Ana makine', hFree: 'boş', hLib: 'Kütüphane',
    hUsed: (a, b) => `${a} / ${b} dolu`, hLibUsed: a => `diskte ${a}`, hLibOff: 'Kaydetme kapalı', hLimit: 'Sınır', hNoLimit: 'yok', missingTool: 'bulunamadı',
    updates: 'Güncellemeler', updCheck: 'Denetle', updChecked: x => `Son denetim: ${x}`, updNotes: 'Neler yeni',
    updUnreachable: 'GitHub\'a ulaşılamadı; sonra tekrar dene.', updRelease: 'Sürüm sayfası',
    updInstalled: 'Kurulu', updNewest: 'En son', updOk: 'Güncel', updNew: 'Yeni sürüm var',
    updPandaWhat: 'Botun kendisi. Şarkılar, geçmiş, listeler ve ayarlar silinmez; kuyruk yeniden başlayınca kaldığı yerden sürer.',
    updYtWhat: 'Şarkıları YouTube\'dan çeken araç. YouTube sık değiştiği için sunucu bunu her gün kendisi de günceller.',
    updAuto: 'Güncellemeleri kendisi kursun', updAutoHint: 'Yeni sürüm çıkınca Panda onu hiçbir bot çalmazken kurar ve kaldığı yerden devam eder.', updAutoOn: 'Panda güncellemeleri artık kendisi kuracak.', updAutoOff: 'Güncellemeler sadece sen tıklayınca kurulur.',
    updNow: 'Panda\'yı güncelle', updStarted: 'Güncelleniyor… Panda bir iki dakika içinde yeniden başlayacak.', updDone: x => `Panda v${x} sürümüne güncellendi. Sayfa yenileniyor…`,
    updSlow: 'Panda henüz geri gelmedi; sunucudaki kayıtlara bak.',
    updFailed: 'Güncelleme yapılamadı (GitHub anlık bir hata vermiş olabilir). Panda eskisi gibi çalışıyor; bir dakika sonra tekrar dene.',
    'updHow.docker': 'Docker: Panda klasöründe "git pull && docker compose up -d --build" çalıştır.',
    'updHow.systemd-old': 'Sunucuda kurulum komutunu bir kez daha çalıştır (README\'deki komut); sonra buradan güncelleyebilirsin.',
    'updHow.manual': 'Yeni sürümü GitHub\'dan indirip programı değiştir (Panda\'nın klasörüne yazılabiliyorsa bunu kendisi yapar).',
    ytUpdate: 'yt-dlp\'yi güncelle', ytBusy: 'Güncelleniyor… bir dakika sürebilir.', ytDone: (a, b) => `Güncellendi: ${a || '?'} → ${b || '?'}`,
    ytCurrent: x => `Zaten en son sürüm (${x || '?'}).`, ytPending: 'Sunucu hâlâ güncelliyor; bir dakika sonra Denetle\'ye bas.',
    'err.ytdlp-update-failed': 'yt-dlp güncellenemedi; kayıtlara bak.',
    'err.cannot-update': 'Bu kurulum kendini güncelleyemiyor.',
    threads: (n, s = n) => `${s} iş parçacığı`, uptime: (d, h, m) => d ? `${d} gün ${h} sa` : h ? `${h} sa ${m} dk` : `${m} dk`, unsavedBody: n => n === 1 ? 'Bir değişiklik henüz kaydedilmedi.' : `${n} değişiklik henüz kaydedilmedi.`, saveClose: 'Kaydet ve kapat', discardClose: 'Kaydetmeden kapat', keepEditing: 'Düzenlemeye devam et',
    discard: 'Geri al', discarded: n => n === 1 ? 'Bir değişiklik geri alındı' : `${n} değişiklik geri alındı`, closeSearch: 'Aramayı kapat',
    reconnectNow: 'Şimdi yeniden bağla', reconnectHint: 'Botun bağlantısını kısa süre keser ve kayıtlı bilgilerle yeniden bağlar. Bot takılırsa ya da duyulmazsa işe yarar.',
    sysOk: 'Her şey yolunda', sysOkSub: v => `Panda v${v} güncel`, sysUpd: 'Güncelleme var', sysUpdSub: (n, c) => `v${n} çıktı, v${c} kurulu`,
    sysTsDown: "TeamSpeak'e ulaşılamıyor", sysTsDownSub: n => `${n} şu an bağlı değil`, sysBusy: 'Ana makine çok yoğun', sysBusyOwn: 'Bu bilgisayar çok yoğun',
    sysBusySub: p => `${p} CPU. Kesintiler olabilir; Panda'nın kendisi az kaynak kullanır.`, hPandaCpu: 'Panda CPU', hPandaRam: 'Panda belleği',
    cpuSrcPlan: n => `Planının sınırı, ana makinenin ${n} iş parçacığına dağılmış`, cpuSrcAll: n => `Sınır yok: ana makinenin ${n} iş parçacığının hepsi`, cpuSrcOwn: n => `Bu bilgisayarın ${n} iş parçacığı var`,
    ramSrcPlan: 'Planının sınırı', ramSrcAll: b => `Sınır yok; ana makinede ${b} var`, ramSrcOwn: b => `Bu bilgisayarda ${b} var`, sysDetails: 'Ayrıntılar ve kayıtlar', sysReconnect: 'Şimdi yeniden bağla',
    stats: 'İstatistikler', statsRange: 'Aralık', last7: 'Son 7 gün', last30: 'Son 30 gün', last365: 'Son 1 yıl', allTime: 'Tüm zamanlar',
    thisBot: 'Bu bot', allBots: 'Tüm botlar', statsEmpty: 'Bu aralıkta bir şey çalınmadı.', sPlays: 'çalma', sListened: 'dinlendi',
    sSongs: 'farklı şarkı', sPeople: 'kişi', topSongs: 'En çok çalınanlar', topPeople: 'En çok isteyenler', activity: 'Hareketlilik', byHour: 'Saatlere göre',
    sPerm: "Sohbet yetkileri", sEveryone: "Sunucudaki herkes botu kullanabilir", sEveryoneHint: "Kapalıyken sadece aşağıdakiler, DJ'ler ve yöneticiler kullanabilir.", sMembers: "Botu kullanabilenler", sAdmins: "Yöneticiler (tüm yetkiler)", sDjs: "DJ'ler", sBlocked: "Engellenenler", sPeopleHint: "Sunucudaki kişileri ya da sunucu gruplarını seçin veya benzersiz kimlik yapıştırın. Sohbetteki yöneticiler ve DJ'ler panel kullanıcılarından ayrıdır.", addPerson: "Ekle", pickTitle: "Sunucudan ekle", pickSearch: "Kişi ve grup ara", pickGroups: "Sunucu grupları", pickPeople: "Şu an çevrimiçi", pickUid: "Ya da benzersiz kimlik yapıştırın", pickOffline: "Bot bağlı değil; yine de benzersiz kimlik yapıştırabilirsiniz.", pickNoGroups: "Bot sunucu gruplarını göremiyor (b_virtualserver_servergroup_list).", noOne: "Henüz kimse yok", sOthers: "Başkalarının şarkılarını kim geçebilir, silebilir, taşıyabilir", lvlEveryone: "Herkes", lvlDj: "DJ'ler ve yöneticiler", lvlAdmin: "Sadece yöneticiler", sVoteSkip: "Yetkisi olmayanlar oylamayla geçebilir", sVoteSkipHint: "Başkasının şarkısını geçemeyenler !geç ile oy verir; botun kanalındakilerin yarısı oy verince şarkı geçilir. Şarkıyı isteyen her zaman geçebilir, panel de hemen geçer.", sOnlyChannel: "Komutları sadece botun kanalındakiler verebilir", sOnlyChannelHint: "Yöneticiler her yerden verebilir; !şimdi gibi sorular her zaman cevaplanır.", sCmdLevels: "Hangi komutu kim kullanabilir", sRecommended: "Önerilen ayarı kullan", sRecommendedHint: "Şarkı ekleme ve oylama herkese; duraklatma, ses, sıra ve gerisi DJ'lere. Kalması için kaydedin.", sChecks: "Botun sunucudaki izinleri", sChecksHint: "Botun, sunucu grubunun izinleriyle neler yapabildiği. \"Henüz denenmedi\" yazanlar bot kullanıldıkça dolar.", pcOk: "Çalışıyor", pcUnknown: "Henüz denenmedi", pcOffline: "Bot bağlı değil.", refresh: "Yenile", sKeys: "API anahtarları", sKeysHint: "Panda'yı giriş yapmadan kullanan programlar için (bir betik, bir yönetim paneli). Anahtarı \"Authorization: Bearer <anahtar>\" olarak gönderirler ve rolün yetkilerini alırlar.", keyName: "Ad", addKey: "Anahtar oluştur", keyShown: "Anahtarı şimdi kopyalayın; bir daha gösterilmeyecek.", copy: "Kopyala", copied: "Kopyalandı", keyMade: "Anahtar oluşturuldu", keyRevoked: "Anahtar iptal edildi", keyNever: "Hiç kullanılmadı", revoke: "İptal et", "err.bad-key-name": "Anahtar adı 1–40 karakter olmalı ve köşeli parantez içermemeli.", "err.too-many-keys": "Zaten 50 anahtar var.", "err.key-exists": "Bu adda bir anahtar zaten var.", "pc.talk": "Kanalda duyulmak", "pc.chat": "Sohbete yazmak", "pc.description": "Şarkıyı açıklamasında göstermek", "pc.move": "Kanal değiştirmek (!gel, !takip)", "pc.groups": "Sunucu gruplarını görmek", "cmd.play": "Şarkı ekle", "cmd.search": "Ara ve seç", "cmd.playnow": "Hemen çal", "cmd.skip": "Geç (kendi şarkısını ya da oylayarak)", "cmd.remove": "Sıradan sil", "cmd.move": "Sırada taşı", "cmd.skipto": "Bir şarkıya atla", "cmd.back": "Önceki şarkı", "cmd.seek": "İleri geri sar", "cmd.pause": "Duraklat ve devam ettir", "cmd.stop": "Durdur ve temizle", "cmd.clear": "Sırayı temizle", "cmd.shuffle": "Karıştır", "cmd.loop": "Tekrarla", "cmd.vol": "Ses düzeyi", "cmd.playlist": "Kayıtlı listeyi çal", "cmd.fav": "Favorilere kaydet", "cmd.join": "Kanalıma gel", "cmd.follow": "Beni takip et",
    pcMissing: x => `Eksik: botun sunucu grubuna ${x} iznini verin.`, pcTalk: (h, n) => `Konuşma gücü ${h}, kanal ${n} istiyor.`, confirmKeyRevoke: x => `"${x}" anahtarı iptal edilsin mi? Onu kullanan programlar çalışmayı bırakır.`, keyUsed: x => `Son kullanım: ${x}`
  },
  fr: {
    loginHint: 'Votre DJ TeamSpeak douillet', password: 'Mot de passe', login: 'Se connecter', langName: 'Français', panelLang: 'Langue du panneau', panelLangHint: (s, c) => `Seulement pour ce panneau. Langue du chat par bot : ${s} › ${c}.`,
    theme: 'Activer/désactiver le mode sombre', settings: 'Paramètres', logout: 'Se déconnecter', offline: 'Connexion à Panda perdue — reconnexion…',
    nowPlaying: 'En cours de lecture', live: 'EN DIRECT', napping: 'Panda fait la sieste 💤 — ajoutez un morceau !', seek: 'Position',
    shuffle: 'Mélanger la file', stop: 'Arrêter', play: 'Lecture', pause: 'Pause', skip: 'Passer', mute: 'Couper le son', unmute: 'Rétablir le son', volume: 'Volume',
    loopOff: 'Répétition : désactivée', loopAll: 'Répétition : toute la file', loopOne: 'Répétition : ce morceau',
    sTarget: 'Quel volume', tNatural: 'Naturel (-18 LUFS)', tStandard: 'Standard (-14 LUFS, comme YouTube)', tLoud: 'Fort (-11 LUFS)', sTargetHint: "Naturel garde toute la dynamique de la musique ; fort ressort dans un canal animé mais compresse un peu les crêtes. Le volume du bot s'applique en plus.", gainTip: 'Égalisation du volume pour ce morceau',
    plImport: 'Importer une playlist', plImportUrl: "Lien d'une playlist YouTube, Spotify ou Deezer :", plImportName: 'Nom de la liste enregistrée (vide : son propre nom) :', plImported: (x, n) => `${n} morceaux enregistrés dans « ${x} »`, plImportComing: (x, n) => `« ${x} » : ${n} morceaux sont cherchés et ajoutés un par un`,
    sSchedule: 'Programmation', sScheduleHint: t => `Les heures sont celles du serveur (maintenant ${t}). Enregistrez pour garder les changements.`, schTime: 'Heure', schDo: 'Action', schWhat: 'Laquelle', schPlaylist: 'Lire une playlist', schStation: 'Lire une radio', schStop: 'Arrêter', schShuffle: 'Mélangée', schAdd: 'Ajouter', schAdded: 'Ajouté — enregistrez pour le garder', schEveryDay: 'tous les jours', schNone: 'Rien de programmé.', schOn: 'Activé', 'cmd.myfav': 'Sa propre liste', 'cmd.sleep': 'Minuteur de sommeil',
    sLeave: 'Partir si personne n’écoute pendant (min)', sLeaveHint: "Seul dans son canal sans rien jouer pendant ce temps, le bot se retire (son identité et son historique aussi). 0 = jamais ; le dernier bot ne part jamais. Pratique pour les bots créés avec !create bot.", 'cmd.create': 'Créer un bot (!create bot)',
    sAvatar: 'Image sur TeamSpeak', avatarPick: 'Choisir une image', avatarReset: 'Reprendre celle de Panda', sAvatarHint: "PNG, JPG ou GIF ; elle est réduite avant l'envoi. Enregistrée tout de suite. Le bot a besoin de i_client_max_avatar_filesize sur le serveur.", avatarSaved: 'La nouvelle image est sur TeamSpeak.', avatarOffline: "Enregistrée ; le bot n'est pas connecté, elle sera envoyée à la connexion.", avatarFailed: 'Enregistrée, mais le serveur l’a refusée : ', avatarBack: "Le bot a de nouveau l'image de Panda.", 'err.bad-image': "Ce n'est pas une image PNG, JPG ou GIF.", 'pc.avatar': 'Changer son image',
    sNickSong: 'Afficher le morceau dans le nom du bot', sNickFormat: 'Nom du bot pendant la lecture', sNickSongHint: "{name} est le nom du bot (obligatoire), {song} le morceau, p. ex. Panda : Morceau. TeamSpeak permet 30 caractères (les morceaux plus longs sont coupés). Chaque personne qui voit le bot peut recevoir une ligne dans son chat à chaque changement de nom.",
    sTools: 'Outils du serveur', sToolsHint: "Ce qui va au-delà de la musique. Tout est désactivé tant que vous ne l'activez pas ; activez chaque outil sur un seul bot par serveur.", sAfk: 'Déplacer les absents vers un canal AFK', sAfkChannel: 'Canal AFK', sAfkMinutes: 'Après (min)', sAfkWhen: 'Qui compte comme absent :', sAfkAway: 'Absent dans TeamSpeak', sAfkMuted: 'Son (haut-parleurs) coupé', sAfkIdle: "Rien dit ni écrit pendant ce temps", sAfkBack: 'Le remettre dans son canal à son retour', sAfkExempt: 'Jamais déplacés (groupes du serveur) :', sAfkHint: "Le canal : son chemin ou /id. 0 minute = tout de suite (inactif : après une minute). Les personnes dans le canal du bot pendant qu'il joue ne comptent jamais comme inactives. Les autres bots de musique ont souvent le son coupé : cochez leur groupe. Le bot a besoin de i_client_move_power sur le serveur (autant que les personnes qu'il déplace).", 'pc.afk': 'Déplacer des personnes (AFK)',
    sSongChannel: 'Canal nommé d’après le morceau', sSongFormat: 'Son nom pendant la lecture', sSongIdle: 'Quand rien ne joue', sSongChannelHint: "Un canal (son chemin ou /id) dont le nom montre le morceau en cours ; {song} est le morceau. TeamSpeak permet 40 caractères. Le bot y a besoin de b_channel_modify_name. Vide = désactivé.", 'pc.channelname': 'Renommer le canal du morceau',
    sPublic: 'Page publique « en cours »', sPublicHint: "Quiconque a le lien voit ce que jouent les bots et ce qui suit (sans noms, sans contrôles). Commune à tous les bots :",
    sBackup: 'Sauvegarde', sBackupHint: "Les paramètres (bots, utilisateurs, clés), l'identité TeamSpeak et l'historique de chaque bot, les playlists, les radios favorites et les cookies ; pas les morceaux enregistrés. Gardez-la en lieu sûr : elle contient des mots de passe et des identités. La restaurer les remplace et redémarre Panda (sous Windows, relancez-le).", backupDl: 'Télécharger une sauvegarde', backupRestore: 'Restaurer une sauvegarde', backupConfirm: 'Remplacer les paramètres, identités et listes par cette sauvegarde et redémarrer Panda ?', backupDone: 'Restauré — Panda redémarre…', 'err.bad-backup': "Ce n'est pas une sauvegarde de Panda.",
    backupStart: "Panda n'est pas revenu tout seul — relancez-le (sous Windows : ouvrez panda.exe).", 'err.backup-write': "La sauvegarde n'a pas pu être écrite dans le dossier de données de Panda.",
    soundTitle: 'Son', sEq: 'Égaliseur', sEqPreset: 'Réglage', sEqHint: "Bouger une bande en fait votre propre réglage. Tout s'entend tout de suite et reste pour ce bot.", 'eqn.off': 'Désactivé', 'eqn.bass': 'Basses', 'eqn.treble': 'Aigus', 'eqn.vocal': 'Voix', 'eqn.pop': 'Pop', 'eqn.rock': 'Rock', 'eqn.classical': 'Classique', 'eqn.electronic': 'Électro', 'eqn.jazz': 'Jazz', 'eqn.custom': 'Le mien',
    sFx: 'Effets', 'fx.off': 'Aucun', 'fx.nightcore': 'Nightcore', 'fx.slowed': 'Ralenti', fx8d: '8D : le son tourne autour de votre tête', sSpeed: 'Vitesse', sFxHint: "Nightcore joue plus vite et plus aigu, ralenti plus lent et plus grave ; la vitesse change le tempo, pas la hauteur. Le morceau reprend là où il était.", sCrossfade: 'Fondu enchaîné', sCrossfadeHint: "La fin d'un morceau joue sous le début du suivant. Seulement vers des morceaux de la bibliothèque (ils démarrent tout de suite). 0 = désactivé.", secs: n => n ? `${n} s` : 'désactivé',
    'err.bad-sound': 'Ce réglage du son est hors limites.', 'err.bad-equalizer': "Réglage d'égaliseur inconnu.", 'err.bad-effect': 'Effet inconnu.', 'cmd.eq': 'Égaliseur', 'cmd.fx': 'Effets (nightcore, ralenti, 8D)', 'cmd.speed': 'Vitesse',
    autoplayOn: 'Lecture auto : activée — des morceaux similaires suivent quand la file est finie', autoplayOff: 'Lecture auto : désactivée', autoplayToast: '✨ Lecture auto activée : des morceaux similaires suivent quand la file est finie',
    radio: 'Radio', radioTitle: 'Radio sur Internet', radioFavs: 'Radios favorites', radioFavsEmpty: 'Pas encore de radios favorites. Trouvez-en une ci-dessous et ajoutez une étoile.', radioFind: 'Trouver une radio', radioName: 'Nom', radioCountry: 'Pays', radioTag: 'Genre', radioAny: 'Tous', radioSearch: 'Chercher', radioHint: "Les radios viennent de Radio Browser (radio-browser.info), une liste libre et gratuite. Panda lit le flux de chaque radio et n'enregistre rien.", radioNone: 'Aucune radio trouvée 🐾', radioFav: 'Ajouter aux radios favorites', radioUnfav: 'Retirer des radios favorites', radioFaved: 'Ajoutée aux radios favorites', radioUnfaved: 'Retirée des radios favorites',
    onAir: x => `À l'antenne : ${x}`,
    fromSearch: 'Résultats de la recherche', listAdding: (n, x) => `${n} autres morceaux de « ${x} » arrivent`, listQueued: (n, x) => `${n} autres morceaux de « ${x} » sont dans la file`,
    sSources: 'Sources', sSearchIn: 'Chercher sur', sFallback: "Si rien n'est trouvé, essayer les autres", sSearchWarn: 'Les morceaux de SoundCloud ne sont pas enregistrés dans la bibliothèque, et la lecture auto ne suit que les morceaux YouTube.', sPrefixes: 'Dans le chat, « sc: » cherche sur SoundCloud et « ytm: » sur YouTube Music, quel que soit le choix ici (!jouer sc:lofi).', srcSites: 'Autres sites (Bandcamp, Mixcloud, Vimeo, Twitch…) et fichiers audio', srcServices: 'Liens Spotify, Apple Music, Deezer et Tidal (cherchés sur YouTube)', srcPages: 'Tout autre lien : chercher le titre de la page sur YouTube', srcRadio: 'Radio sur Internet (liens de flux, !fm, la liste des radios)', srcRadioNames: 'Noms des morceaux depuis radio.net pour les stations qui ne les envoient pas (Nostalgie, RTL2…)', srcLocal: 'Liens vers le réseau local (une radio ou un NAS à la maison)', sSourcesHint: "YouTube est toujours activé. Les morceaux des autres sites sont lus directement depuis là-bas ; seuls les morceaux YouTube sont enregistrés dans la bibliothèque. Les liens vers le réseau local sont refusés sauf autorisation, pour que personne ne fasse ouvrir à Panda la page d'un routeur.",
    sSearchCount: 'Résultats de !chercher', ytHideLive: 'Exclure les directs des recherches', ytHideShort: "Exclure les vidéos de moins d'une minute des recherches", sQuality: 'Qualité audio', qBest: 'La meilleure', qSaver: 'Économie de données (environ 70 kbps)', sQualityHint: "L'économie de données rend aussi les morceaux enregistrés plus petits.", ytSponsorBlock: 'Passer les parties qui ne sont pas de la musique (SponsorBlock)', sSponsorHint: "Parties marquées par des gens sur SponsorBlock (sponsor.ajay.app). Panda n'envoie que les premiers caractères d'un code tiré de l'identifiant de la vidéo, pas la vidéo qui joue.", 'sb.music_offtopic': 'Paroles dans les clips', 'sb.sponsor': 'Sponsors', 'sb.selfpromo': 'Autopromotion', 'sb.intro': 'Intros', 'sb.outro': 'Fins',
    sAttempts: 'Essais quand YouTube refuse un morceau', sClients: 'Clients YouTube à partir du troisième essai', sRetryHint: 'YouTube refuse parfois un morceau (403) ; un nouvel essai marche en général. Les clients sont les noms player_client de yt-dlp ; vide = le choix de yt-dlp.', sAutoplay: 'Lecture auto', sNoRepeat: 'Ne pas rejouer les … derniers morceaux', ytSameArtist: 'Le même artiste peut revenir', sAutoplayHint: "La lecture auto (✨ sous le lecteur) continue avec des morceaux proches du dernier quand la file est finie, d'après le Mix de YouTube.",
    'err.source-off': 'Cette source est désactivée dans Paramètres → Sources.', 'err.link-private': 'Les liens vers le réseau local sont désactivés (Paramètres → Sources).', 'err.link-unreachable': "Ce lien n'a pas pu être ouvert.", 'err.link-unplayable': "Rien à lire n'a été trouvé à ce lien.", 'err.radio-list-down': 'La liste des radios (Radio Browser) ne répond pas pour l’instant.', 'err.fm-full': 'Il y a déjà 200 radios favorites.', 'cmd.autoplay': 'Lecture auto', 'cmd.fm': 'Radio sur Internet',
    playlists: 'Playlists', plEmpty: 'Aucune playlist enregistrée pour l\'instant.', plSaveQueue: 'Enregistrer la file comme playlist', plAdd: 'Ajouter à une playlist', plNew: 'Nouvelle playlist…',
    plName: 'Nom de la playlist :', plPlay: 'Ajouter à la file', plShuffle: 'Ajouter dans le désordre', plRename: 'Renommer', plDelete: 'Supprimer la playlist',
    confirmPlDelete: x => `Supprimer la playlist « ${x} » ?`, plQueued: (n, x) => `${n} morceaux de « ${x} » ajoutés`, plSaved: x => `Enregistré dans « ${x} »`,
    plFull: (x, n) => `« ${x} » est pleine (500 morceaux) : ${n <= 1 ? '1 morceau n\'a pas pu être ajouté' : `${n} morceaux n'ont pas pu être ajoutés`}.`,
    plRenamed: 'Playlist renommée', plDeleted: 'Playlist supprimée', 'err.bad-playlist-name': 'Un nom de playlist fait 1 à 40 caractères, avec au moins une lettre ou un chiffre, et sans barre oblique.',
    'err.playlist-exists': 'Une playlist porte déjà ce nom.',
    addSong: 'Ajouter un morceau', addPh: 'Nom du morceau ou lien', add: 'Ajouter', playNow: 'Lire maintenant', added: 'Ajouté', results: 'Résultats',
    noResults: 'Aucun résultat 🐾', close: 'Fermer', queue: 'File d\'attente', clear: 'Vider', queueEmpty: 'La file est vide. Cherchez quelque chose ci-dessus !',
    history: 'Écoutés récemment', historyEmpty: 'Rien n\'a encore été joué.', today: 'Aujourd\'hui', yesterday: 'Hier', addAgain: 'Rajouter', remove: 'Retirer', moveUp: 'Monter', moveDown: 'Descendre',
    requestedBy: 'demandé par', songs: n => n <= 1 ? `${n} morceau` : `${n} morceaux`,
    connected: 'Connecté', connecting: 'Connexion…', disconnected: 'Déconnecté',
    raisingId: n => `Passage de la sécurité de l'identité au niveau ${n}…`, listeners: n => n <= 1 ? `${n} auditeur` : `${n} auditeurs`,
    sConn: 'Connexion', sConnHint: 'Modifier ces champs reconnecte le bot.', sAddress: 'Adresse du serveur', sServerPw: 'Mot de passe du serveur',
    sChannel: 'Canal', sChannelHint: 'Un chemin comme « Musique/Salon » ou un id comme « /5 ». Vide = canal par défaut.', sChannelPw: 'Mot de passe du canal',
    sNick: 'Pseudo', removePw: 'Supprimer le mot de passe', unchanged: 'inchangé', sBot: 'Bot', sLang: 'Langue du chat', sPrefix: 'Préfixe des commandes',
    sAnnounce: 'Annoncer chaque morceau dans le chat', sConfirm: 'Confirmer les commandes du chat',
    sChatHint: 'L\'annonce publie chaque morceau quand il commence. Les confirmations sont les réponses courtes aux commandes comme !jouer et !passer. Les questions (!encours, !file, !aide) et les erreurs reçoivent toujours une réponse.', sDesc: 'Afficher le morceau dans la description du bot', sMaxQueue: 'Longueur max. de la file', sMaxDur: 'Durée max. d\'un morceau (min)',
    sMaxDurHint: '0 = illimitée.', sPerUser: 'Morceaux par personne', sPerUserHint: 'Combien de morceaux une personne peut avoir en attente dans la file. 0 = pas de limite. Les DJ et les admins ne sont pas limités.', 'err.user-limit': 'Vous avez déjà autant de morceaux en attente que permis. Ajoutez-en quand l\'un d\'eux aura été joué.',
    save: 'Enregistrer', reconnect: 'Reconnecter le bot',
    sCookies: 'Cookies YouTube', sCookiesHelp: 'Si YouTube demande de « confirmer que vous n\'êtes pas un robot » : ouvrez une fenêtre de navigation privée, connectez-vous à YouTube, exportez les cookies avec une extension « cookies.txt », collez-les ici, puis fermez cette fenêtre.',
    chooseFile: 'Choisir un fichier', saveCookies: 'Enregistrer les cookies', removeCookies: 'Supprimer les cookies', cookiesOn: 'Cookies présents ✓', cookiesOff: 'Aucun cookie',
    pwRuleLen: n => `Au moins ${n} caractères`, sCmds: 'Commandes', sCmdsHint: 'Toutes les commandes de chat de ce bot et qui peut les utiliser. Les admins peuvent toujours toutes les utiliser.', sCmdsFilter: 'Chercher une commande', findPh: 'Chercher dans les paramètres', findNone: q => `Rien trouvé pour « ${q} ».`, httpWarn: 'Cette connexion n\'est pas chiffrée (HTTP) — votre mot de passe circule en clair. Activez HTTPS ou un proxy inverse.', sPanelPw: 'Mot de passe du panneau', pwCurrent: 'Mot de passe actuel', pwNew: 'Nouveau mot de passe', pwChange: 'Changer le mot de passe',
    cancel: 'Annuler', ok: 'OK', saved: 'Paramètres enregistrés', reconnecting: 'Enregistré — le bot se reconnecte…', reconnectSent: 'Reconnexion du bot…',
    cookiesSaved: 'Cookies enregistrés 🍪', cookiesRemoved: 'Cookies supprimés', cookiesEmpty: 'Collez ou choisissez d\'abord un cookies.txt', pwChanged: 'Mot de passe changé',
    confirmStop: 'Arrêter la lecture et vider la file ?', confirmClear: 'Vider toute la file ?', confirmCookies: 'Supprimer les cookies YouTube enregistrés ?',
    nothing: 'Rien à faire pour le moment', invalid: 'Vérifiez les champs en surbrillance', netError: 'Erreur réseau — Panda est-il lancé ?',
    'err.not-found': 'Aucun morceau trouvé pour cette recherche.', 'err.empty': 'Tapez un nom de morceau ou collez un lien.',
    'err.playlist-empty': 'Cette playlist est vide.', 'err.not-youtube': 'Seuls les liens YouTube fonctionnent.',
    'err.too-long': 'Ce morceau est trop long.', 'err.bot-check': 'YouTube demande une vérification anti-robot — ajoutez des cookies dans les Paramètres.',
    'err.unavailable': 'Cette vidéo n\'est pas disponible.', 'err.age': 'Cette vidéo est soumise à une limite d\'âge — ajoutez des cookies dans les Paramètres.',
    'err.queue-full': 'La file est pleine.', 'err.wrong-password': 'Mot de passe incorrect.', 'err.too-many-attempts': 'Trop de tentatives — patientez quelques minutes.',
    'err.password-too-short': 'Le nouveau mot de passe doit faire au moins 12 caractères.', 'err.password-too-long': 'Ce mot de passe est trop long (256 caractères max.).', 'err.password-too-common': 'Ce mot de passe est trop courant — choisissez-en un autre.', 'err.cookies-invalid': 'Ça ne ressemble pas à un cookies.txt de YouTube.',
    'err.too-large': 'Ce fichier est trop volumineux.', 'err.missing': 'Outil manquant sur le serveur : ',
    'err.timeout': 'Pas de réponse à temps — réessayez.', 'err.no-bot': 'Ce bot n\'existe plus.',
    library: 'Bibliothèque', savedBadge: 'enregistré', fromLibrary: 'Dans votre bibliothèque', libFilter: 'Filtrer les morceaux enregistrés',
    usage: (a, b) => `${a} sur ${b}`, libOff: 'L\'enregistrement est désactivé — activez-le dans les Paramètres.', libEmpty: 'Aucun morceau enregistré pour l\'instant. Les morceaux sont enregistrés à mesure qu\'ils sont demandés.',
    libNoMatch: 'Aucun morceau enregistré ne correspond.', libCapped: 'Affichage des 500 morceaux les plus joués — utilisez le filtre pour trouver les autres.', showMore: 'Afficher plus',
    plays: n => n <= 1 ? `${n} écoute` : `${n} écoutes`, requests: n => n <= 1 ? `${n} morceau` : `${n} morceaux`, delete: 'Supprimer', deleted: 'Supprimé', confirmLibDelete: x => `Supprimer « ${x} » de la bibliothèque ?`,
    sLib: 'Bibliothèque', sLibOn: 'Enregistrer chaque morceau demandé', sLibOnHint: 'Désactivé, seuls les deux prochains morceaux sont téléchargés à l\'avance.',
    sLibMax: 'Taille max. (Go)', sLibMaxHint: 'Une fois pleine, les morceaux les moins joués sont supprimés en premier. 0 = pas de limite.', sLibMaxBad: 'Mettez 0 (pas de limite) ou au moins 0,1 Go.',
    sNorm: 'Jouer les morceaux au même volume', sNormHint: 'Chaque morceau est amené au même volume (-14 LUFS, comme YouTube et Spotify) : les morceaux enregistrés dès la première seconde, les nouveaux et la radio en quelques secondes pendant la lecture. Un limiteur évite que les morceaux remontés saturent.',
    bots: 'Bots', addBot: 'Ajouter un bot', botAdded: 'Bot ajouté — choisissez maintenant son canal', idle: 'Inactif',
    sPrefixHint: 'Les bots d\'un même canal doivent avoir des préfixes différents, sinon ils répondent tous.', sShared: 'Commun à tous les bots.',
    gSearch: 'Recherche', gLinks: 'Liens et services', gRadio: 'Radio', gLocal: 'Réseau local', gPlayback: 'Lecture', gRetry: 'Quand YouTube refuse un morceau', gThisBot: 'Ce bot', gAllBots: 'Tous les bots', gPanel: 'Panneau', setSections: 'Sections des paramètres', sNameDesc: 'Nom et description', sChatQueue: 'Chat et file', sAccess: 'Accès', unsaved: 'Modifications non enregistrées', sRemoveBot: 'Supprimer ce bot', sRemoveBotHint: 'Le déconnecte et supprime son identité TeamSpeak et son historique.', removeBot: 'Supprimer le bot',
    confirmBotRemove: x => `Supprimer « ${x} » ? Son identité et son historique seront effacés.`, botRemoved: 'Bot supprimé',
    roleOwner: "Propriétaire de bot", sBotOwners: "Qui crée un bot avec !créer peut le gérer dans le panneau", sBotOwnersHint: "Il tape !panel dans TeamSpeak et reçoit en privé un lien d'inscription (il faut panel.publicUrl), ou un admin l'ajoute plus bas avec son identifiant TeamSpeak. Il ne voit que ses bots : musique, volume, nom et description (aussi !nom, !description). Pour tous les bots.", sOwner: "Propriétaire (identifiant unique TeamSpeak)", ownerHintNone: "Personne : ajouté dans le panneau, ou on le lui a retiré.", ownerHintName: n => "Créé par " + n + " avec !créer. Vide ce champ pour le lui retirer.", sDescription: "Description", sDescriptionHint: "Affichée sur TeamSpeak sous le nom du bot. Avec « Afficher le morceau dans la description du bot », le morceau prend sa place pendant la lecture. Dans le chat : !description <texte>.", userUid: "Identifiant unique TeamSpeak", userUidHint: "Les bots dont c'est le propriétaire (réglages d'un bot, Propriétaire) sont à lui. Il peut y jouer de la musique, les piloter, changer le volume, leur nom et leur description.", "err.bad-uid": "Écris l'identifiant unique TeamSpeak de la personne.", "err.uid-taken": "Cet identifiant TeamSpeak a déjà un compte.", "err.not-owner": "Ce compte n'est pas celui d'un propriétaire de bot.", ownerTitle: "Ton compte du panneau", ownerIntro: "Choisis un nom et un mot de passe. Tu ne verras que tes propres bots : tu peux jouer de la musique, la piloter, changer le volume et le nom et la description du bot.", ownerHas: n => "Tu as déjà un compte (" + n + ") : choisis un nouveau mot de passe.", passwordAgain: "Mot de passe (encore)", ownerGo: "Enregistrer et se connecter", ownerMismatch: "Les deux mots de passe ne sont pas les mêmes.", noBots: "Tu n'as aucun bot pour l'instant. Crées-en un dans TeamSpeak avec !créer.", "err.link-expired": "Ce lien a expiré ou a déjà servi. Tape !panel dans TeamSpeak pour en avoir un nouveau.", "err.name-taken": "Ce nom est déjà pris ; choisis-en un autre.", "err.owners-off": "Le panneau n'est pas ouvert aux propriétaires de bots pour l'instant.", 
    userName: 'Nom d\'utilisateur', role: 'Rôle', roleAdmin: 'Admin', roleDj: 'Peut seulement ajouter des morceaux', sUsers2: 'Utilisateurs du panneau',
    sUsersHint2: 'Les admins peuvent tout faire. Les utilisateurs « Peut seulement ajouter des morceaux » peuvent regarder et ajouter des morceaux, rien d\'autre.',
    addUser: 'Ajouter un utilisateur', userAdded: 'Utilisateur ajouté', userRemoved: 'Utilisateur supprimé', roleChanged: 'Rôle modifié', you: '(vous)',
    confirmUserRemove: x => `Supprimer l'utilisateur « ${x} » ?`, resetPw: 'Définir un nouveau mot de passe', resetPwFor: x => `Nouveau mot de passe pour « ${x} » (12 caractères min.) :`, pwReset: 'Mot de passe défini',
    forbidden: 'Vous n\'avez pas le droit de faire ça.', 'err.bad-name': 'Un nom d\'utilisateur fait 2 à 32 caractères : lettres, chiffres, « . », « _ » ou « - ».',
    'err.user-exists': 'Ce nom d\'utilisateur est déjà pris.', 'err.bad-role': 'Rôle inconnu.', 'err.last-admin': 'Il doit rester au moins un admin.',
    'err.self': 'Vous ne pouvez pas vous supprimer vous-même.',
    system: 'Système', health: 'État', logs: 'Journaux', logLevel: 'Niveau', lvlAll: 'Tout', lvlWarn: 'Avertissements et erreurs', lvlError: 'Erreurs seulement',
    logSearch: 'Rechercher dans le journal', logFollow: 'Suivre', download: 'Télécharger', logNote: 'Les 2000 dernières lignes depuis le démarrage de Panda.', logEmpty: 'Aucune ligne ne correspond.',
    hPanda: 'Panda', hVersion: 'Version', hUptime: 'En marche depuis', hRuntime: 'Environnement', hOs: 'Système', hTs: 'TeamSpeak', hCpu: 'Processeur', hRam: 'Mémoire',
    hDisk: 'Disque', hThis: 'Panda', hMachine: 'Tout le serveur', hPlan: 'Votre offre', hHost: 'Hôte', hFree: 'libre', hLib: 'Bibliothèque',
    hUsed: (a, b) => `${a} sur ${b} utilisés`, hLibUsed: a => `${a} sur le disque`, hLibOff: 'Enregistrement désactivé', hLimit: 'Limite', hNoLimit: 'aucune', missingTool: 'introuvable',
    updates: 'Mises à jour', updCheck: 'Vérifier', updChecked: x => `Dernière vérification : ${x}`, updNotes: 'Nouveautés',
    updUnreachable: 'Impossible de joindre GitHub ; réessayez plus tard.', updRelease: 'Page de la version',
    updInstalled: 'Installée', updNewest: 'La plus récente', updOk: 'À jour', updNew: 'Nouvelle version',
    updPandaWhat: 'Le bot lui-même. Vos morceaux, l\'historique, les playlists et les paramètres sont conservés ; la file reprend après le redémarrage.',
    updYtWhat: 'L\'outil qui récupère les morceaux sur YouTube. YouTube change souvent ; le serveur le met aussi à jour chaque jour.',
    updAuto: 'Installer les mises à jour tout seul', updAutoHint: "Quand une nouvelle version sort, Panda l'installe à un moment où aucun bot ne joue, puis reprend là où il en était.", updAutoOn: 'Panda installera désormais les mises à jour tout seul.', updAutoOff: 'Les mises à jour ne sont installées que quand vous cliquez.',
    updNow: 'Mettre à jour Panda', updStarted: 'Mise à jour… Panda redémarre dans une ou deux minutes.', updDone: x => `Panda est passé en v${x}. Rechargement…`,
    updSlow: 'Panda n\'est pas encore revenu ; consultez les journaux sur le serveur.',
    updFailed: 'La mise à jour n\'a pas abouti (GitHub a peut-être eu un souci). Panda continue de tourner comme avant ; réessayez dans une minute.',
    'updHow.docker': 'Docker : dans le dossier de Panda, lancez « git pull && docker compose up -d --build ».',
    'updHow.systemd-old': 'Relancez une fois l\'installateur sur le serveur (la commande du README) ; ensuite vous pourrez mettre à jour d\'ici.',
    'updHow.manual': 'Téléchargez la nouvelle version sur GitHub et remplacez le programme (Panda le fait lui-même si son dossier est accessible en écriture).',
    ytUpdate: 'Mettre à jour yt-dlp', ytBusy: 'Mise à jour… cela peut prendre une minute.', ytDone: (a, b) => `Mis à jour : ${a || '?'} → ${b || '?'}`,
    ytCurrent: x => `Déjà la dernière version (${x || '?'}).`, ytPending: 'Le serveur est encore en train de le mettre à jour ; appuyez sur Vérifier dans une minute.',
    'err.ytdlp-update-failed': 'Impossible de mettre à jour yt-dlp ; consultez les journaux.',
    'err.cannot-update': 'Cette installation ne peut pas se mettre à jour elle-même.',
    threads: (n, s = n) => n <= 1 ? `${s} thread` : `${s} threads`, uptime: (d, h, m) => d ? `${d} j ${h} h` : h ? `${h} h ${m} min` : `${m} min`, unsavedBody: n => n === 1 ? 'Une modification n’est pas encore enregistrée.' : `${n} modifications ne sont pas encore enregistrées.`, saveClose: 'Enregistrer et fermer', discardClose: 'Fermer sans enregistrer', keepEditing: 'Continuer à modifier',
    discard: 'Ignorer', discarded: n => n === 1 ? 'Une modification annulée' : `${n} modifications annulées`, closeSearch: 'Fermer la recherche',
    reconnectNow: 'Reconnecter maintenant', reconnectHint: 'Déconnecte le bot un instant puis le reconnecte avec les réglages enregistrés. Utile s’il est bloqué ou inaudible.',
    sysOk: 'Tout va bien', sysOkSub: v => `Panda v${v} est à jour`, sysUpd: 'Mise à jour disponible', sysUpdSub: (n, c) => `v${n} est sortie, v${c} est installée`,
    sysTsDown: 'TeamSpeak injoignable', sysTsDownSub: n => `${n} n’est pas connecté pour l’instant`, sysBusy: 'Hôte très chargé', sysBusyOwn: 'Cet ordinateur est très chargé',
    sysBusySub: p => `${p} de CPU. Des coupures sont possibles ; Panda lui-même consomme peu.`, hPandaCpu: 'CPU de Panda', hPandaRam: 'Mémoire de Panda',
    cpuSrcPlan: n => `Limite de votre offre, répartie sur les ${n} threads de l’hôte`, cpuSrcAll: n => `Aucune limite : les ${n} threads de l’hôte`, cpuSrcOwn: n => `Cet ordinateur a ${n} threads`,
    ramSrcPlan: 'Limite de votre offre', ramSrcAll: b => `Aucune limite ; l’hôte a ${b}`, ramSrcOwn: b => `Cet ordinateur a ${b}`, sysDetails: 'Détails et journaux', sysReconnect: 'Reconnecter maintenant',
    stats: 'Statistiques', statsRange: 'Période', last7: '7 derniers jours', last30: '30 derniers jours', last365: 'Dernière année', allTime: 'Depuis le début',
    thisBot: 'Ce bot', allBots: 'Tous les bots', statsEmpty: 'Rien n\'a été joué sur cette période.', sPlays: 'écoutes', sListened: 'd\'écoute',
    sSongs: 'morceaux différents', sPeople: 'personnes', topSongs: 'Les plus joués', topPeople: 'Ceux qui en demandent le plus', activity: 'Activité', byHour: 'Par heure de la journée',
    sPerm: "Droits dans le chat", sEveryone: "Tout le monde sur le serveur peut utiliser le bot", sEveryoneHint: "Si désactivé, seules les personnes ci-dessous, les DJ et les admins peuvent l'utiliser.", sMembers: "Qui peut utiliser le bot", sAdmins: "Admins (tout)", sDjs: "DJ", sBlocked: "Bloqués", sPeopleHint: "Choisissez des personnes ou des groupes du serveur, ou collez un identifiant unique. Les admins et DJ du chat ne sont pas les utilisateurs du panneau.", addPerson: "Ajouter", pickTitle: "Ajouter depuis le serveur", pickSearch: "Chercher des personnes et des groupes", pickGroups: "Groupes du serveur", pickPeople: "En ligne", pickUid: "Ou collez un identifiant unique", pickOffline: "Le bot n'est pas connecté ; vous pouvez quand même coller un identifiant unique.", pickNoGroups: "Le bot ne voit pas les groupes du serveur (b_virtualserver_servergroup_list).", noOne: "Personne pour l'instant", sOthers: "Qui peut passer, retirer ou déplacer les morceaux des autres", lvlEveryone: "Tout le monde", lvlDj: "DJ et admins", lvlAdmin: "Admins seulement", sVoteSkip: "Les autres peuvent voter pour passer", sVoteSkipHint: "Ceux qui ne peuvent pas passer le morceau d'un autre votent avec !passer ; il est passé quand la moitié du canal du bot a voté. Celui qui l'a demandé peut toujours le passer, et le panneau le passe tout de suite.", sOnlyChannel: "Seules les personnes dans le canal du bot peuvent donner des commandes", sOnlyChannelHint: "Les admins peuvent en donner de partout ; les questions comme !encours ont toujours une réponse.", sCmdLevels: "Qui peut utiliser chaque commande", sRecommended: "Utiliser la configuration recommandée", sRecommendedHint: "Ajouter des morceaux et voter pour tout le monde ; pause, volume, file et le reste pour les DJ. Enregistrez pour la garder.", sChecks: "Droits du bot sur le serveur", sChecksHint: "Ce que le bot peut faire avec les droits de son groupe. « Pas encore essayé » se remplit à l'usage.", pcOk: "Fonctionne", pcUnknown: "Pas encore essayé", pcOffline: "Le bot n'est pas connecté.", refresh: "Actualiser", sKeys: "Clés d'API", sKeysHint: "Pour les programmes qui utilisent Panda sans se connecter (un script, un panneau de gestion). Ils envoient la clé en « Authorization: Bearer <clé> » et ont les droits du rôle.", keyName: "Nom", addKey: "Créer une clé", keyShown: "Copiez la clé maintenant ; elle ne sera plus affichée.", copy: "Copier", copied: "Copié", keyMade: "Clé créée", keyRevoked: "Clé révoquée", keyNever: "Jamais utilisée", revoke: "Révoquer", "err.bad-key-name": "Un nom de clé fait 1 à 40 caractères, sans crochets.", "err.too-many-keys": "Il y a déjà 50 clés.", "err.key-exists": "Une clé porte déjà ce nom.", "pc.talk": "Être entendu dans le canal", "pc.chat": "Écrire dans le chat", "pc.description": "Afficher le morceau dans sa description", "pc.move": "Changer de canal (!viens, !suivre)", "pc.groups": "Voir les groupes du serveur", "cmd.play": "Ajouter un morceau", "cmd.search": "Chercher et choisir", "cmd.playnow": "Lire tout de suite", "cmd.skip": "Passer (son propre morceau, ou par vote)", "cmd.remove": "Retirer de la file", "cmd.move": "Déplacer dans la file", "cmd.skipto": "Aller à un morceau", "cmd.back": "Morceau précédent", "cmd.seek": "Avancer ou reculer", "cmd.pause": "Pause et reprise", "cmd.stop": "Arrêter et vider", "cmd.clear": "Vider la file", "cmd.shuffle": "Mélanger", "cmd.loop": "Répétition", "cmd.vol": "Volume", "cmd.playlist": "Lire une playlist enregistrée", "cmd.fav": "Enregistrer dans les Favoris", "cmd.join": "Viens dans mon canal", "cmd.follow": "Suis-moi",
    pcMissing: x => `Manquant : donnez ${x} au groupe de serveur du bot.`, pcTalk: (h, n) => `Puissance de parole ${h}, le canal demande ${n}.`, confirmKeyRevoke: x => `Révoquer la clé « ${x} » ? Les programmes qui l'utilisent cesseront de fonctionner.`, keyUsed: x => `Dernière utilisation : ${x}`
  },
  de: {
    loginHint: 'Dein gemütlicher TeamSpeak-DJ', password: 'Passwort', login: 'Anmelden', langName: 'Deutsch', panelLang: 'Sprache des Panels', panelLangHint: (s, c) => `Nur für dieses Panel. Chat-Sprache pro Bot: ${s} › ${c}.`,
    theme: 'Dunkelmodus an/aus', settings: 'Einstellungen', logout: 'Abmelden', offline: 'Verbindung zu Panda verloren — verbinde neu…',
    nowPlaying: 'Läuft gerade', live: 'LIVE', napping: 'Panda macht ein Nickerchen 💤 — füg einen Song hinzu!', seek: 'Position',
    shuffle: 'Warteschlange mischen', stop: 'Stopp', play: 'Abspielen', pause: 'Pause', skip: 'Überspringen', mute: 'Stummschalten', unmute: 'Ton an', volume: 'Lautstärke',
    loopOff: 'Wiederholung: aus', loopAll: 'Wiederholung: ganze Warteschlange', loopOne: 'Wiederholung: dieser Song',
    sTarget: 'Wie laut', tNatural: 'Natürlich (-18 LUFS)', tStandard: 'Standard (-14 LUFS, wie YouTube)', tLoud: 'Laut (-11 LUFS)', sTargetHint: 'Natürlich behält die Dynamik der Musik ganz; laut sticht in einem vollen Channel hervor, drückt aber die Spitzen etwas. Die Lautstärke des Bots wirkt zusätzlich.', gainTip: 'Lautheitsausgleich für diesen Song',
    plImport: 'Playlist importieren', plImportUrl: 'Link einer YouTube-, Spotify- oder Deezer-Playlist:', plImportName: 'Name der gespeicherten Liste (leer: ihr eigener Name):', plImported: (x, n) => `${n} Songs in „${x}“ gespeichert`, plImportComing: (x, n) => `„${x}“: ${n} Songs werden gesucht und nach und nach hinzugefügt`,
    sSchedule: 'Zeitplan', sScheduleHint: t => `Die Zeiten sind die des Servers (jetzt ${t}). Zum Behalten speichern.`, schTime: 'Uhrzeit', schDo: 'Aktion', schWhat: 'Welche', schPlaylist: 'Playlist abspielen', schStation: 'Radiosender abspielen', schStop: 'Stoppen', schShuffle: 'Gemischt', schAdd: 'Hinzufügen', schAdded: 'Hinzugefügt — zum Behalten speichern', schEveryDay: 'jeden Tag', schNone: 'Nichts geplant.', schOn: 'An', 'cmd.myfav': 'Eigene Liste', 'cmd.sleep': 'Schlaf-Timer',
    sLeave: 'Gehen, wenn niemand zuhört, nach (Min.)', sLeaveHint: 'Ist der Bot so lange allein in seinem Channel und spielt nichts, entfernt er sich selbst (Identität und Verlauf auch). 0 = nie; der letzte Bot geht nie. Praktisch für Bots aus !create bot.', 'cmd.create': 'Neuen Bot erstellen (!create bot)',
    sAvatar: 'Bild auf TeamSpeak', avatarPick: 'Bild wählen', avatarReset: 'Das von Panda nehmen', sAvatarHint: 'PNG, JPG oder GIF; es wird vor dem Senden verkleinert. Sofort gespeichert. Der Bot braucht auf dem Server i_client_max_avatar_filesize.', avatarSaved: 'Das neue Bild ist auf TeamSpeak.', avatarOffline: 'Gespeichert; der Bot ist nicht verbunden, es wird beim Verbinden gesendet.', avatarFailed: 'Gespeichert, aber der Server hat es abgelehnt: ', avatarBack: 'Der Bot hat wieder das Bild von Panda.', 'err.bad-image': 'Das ist kein PNG-, JPG- oder GIF-Bild.', 'pc.avatar': 'Sein Bild ändern',
    sNickSong: 'Song im Namen des Bots zeigen', sNickFormat: 'Name des Bots beim Abspielen', sNickSongHint: '{name} ist der Name des Bots (muss drin sein), {song} der Song, z. B. Panda: Song. TeamSpeak erlaubt 30 Zeichen (längere Songs werden gekürzt). Alle, die den Bot sehen, können bei jeder Umbenennung eine Zeile im Chat bekommen.',
    sTools: 'Server-Werkzeuge', sToolsHint: 'Dinge über Musik hinaus. Alles ist aus, bis du es einschaltest; schalte jedes nur bei einem Bot pro Server ein.', sAfk: 'Abwesende in einen AFK-Channel verschieben', sAfkChannel: 'AFK-Channel', sAfkMinutes: 'Nach (Min.)', sAfkWhen: 'Wer als abwesend gilt:', sAfkAway: 'In TeamSpeak abwesend', sAfkMuted: 'Ton (Lautsprecher) aus', sAfkIdle: 'So lange nichts gesagt oder geschrieben', sAfkBack: 'Bei Rückkehr in den eigenen Channel zurück', sAfkExempt: 'Nie verschoben (Servergruppen):', sAfkHint: 'Der Channel: Pfad oder /ID. 0 Minuten = sofort (untätig: nach einer Minute). Wer im Channel des Bots ist, während er spielt, gilt nie als untätig. Andere Musikbots haben oft den Ton aus: hake ihre Gruppe an. Der Bot braucht auf dem Server i_client_move_power (so viel, wie die Verschobenen brauchen).', 'pc.afk': 'Leute verschieben (AFK)',
    sSongChannel: 'Channel mit dem Song im Namen', sSongFormat: 'Sein Name beim Abspielen', sSongIdle: 'Wenn nichts läuft', sSongChannelHint: 'Ein Channel (Pfad oder /ID), dessen Name den laufenden Song zeigt; {song} ist der Song. TeamSpeak erlaubt 40 Zeichen. Der Bot braucht dort b_channel_modify_name. Leer = aus.', 'pc.channelname': 'Den Song-Channel umbenennen',
    sPublic: 'Öffentliche „Läuft gerade“-Seite', sPublicHint: 'Wer den Link hat, sieht, was die Bots spielen und was als Nächstes kommt (keine Namen, keine Steuerung). Für alle Bots:',
    sBackup: 'Sicherung', sBackupHint: 'Einstellungen (Bots, Nutzer, Schlüssel), TeamSpeak-Identität und Verlauf jedes Bots, Playlists, Lieblingssender und Cookies; nicht die Songs. Sicher aufbewahren: enthält Passwörter und Identitäten. Wiederherstellen ersetzt alles und startet Panda neu (unter Windows von Hand starten).', backupDl: 'Sicherung herunterladen', backupRestore: 'Sicherung wiederherstellen', backupConfirm: 'Einstellungen, Identitäten und Listen durch diese Sicherung ersetzen und Panda neu starten?', backupDone: 'Wiederhergestellt — Panda startet neu…', 'err.bad-backup': 'Das ist keine Panda-Sicherung.',
    backupStart: 'Panda ist nicht von selbst zurückgekommen — starte es neu (unter Windows: panda.exe öffnen).', 'err.backup-write': 'Die Sicherung konnte nicht in Pandas Datenordner geschrieben werden.',
    soundTitle: 'Klang', sEq: 'Equalizer', sEqPreset: 'Einstellung', sEqHint: 'Ein bewegtes Band macht daraus deine eigene Einstellung. Alles ist sofort zu hören und bleibt für diesen Bot.', 'eqn.off': 'Aus', 'eqn.bass': 'Bass', 'eqn.treble': 'Höhen', 'eqn.vocal': 'Gesang', 'eqn.pop': 'Pop', 'eqn.rock': 'Rock', 'eqn.classical': 'Klassik', 'eqn.electronic': 'Elektro', 'eqn.jazz': 'Jazz', 'eqn.custom': 'Eigene',
    sFx: 'Effekte', 'fx.off': 'Keine', 'fx.nightcore': 'Nightcore', 'fx.slowed': 'Verlangsamt', fx8d: '8D: der Klang kreist um deinen Kopf', sSpeed: 'Tempo', sFxHint: 'Nightcore spielt schneller und höher, verlangsamt langsamer und tiefer; das Tempo ändert die Geschwindigkeit, nicht die Tonhöhe. Der Song geht dort weiter, wo er war.', sCrossfade: 'Überblenden', sCrossfadeHint: 'Das Ende eines Songs läuft unter dem Anfang des nächsten. Nur zu Songs aus der Bibliothek (sie starten sofort). 0 = aus.', secs: n => n ? `${n} s` : 'aus',
    'err.bad-sound': 'Diese Klangeinstellung liegt außerhalb des Bereichs.', 'err.bad-equalizer': 'Unbekannte Equalizer-Einstellung.', 'err.bad-effect': 'Unbekannter Effekt.', 'cmd.eq': 'Equalizer', 'cmd.fx': 'Effekte (Nightcore, langsam, 8D)', 'cmd.speed': 'Tempo',
    autoplayOn: 'Autoplay: an — ähnliche Songs folgen, wenn die Warteschlange leer ist', autoplayOff: 'Autoplay: aus', autoplayToast: '✨ Autoplay an: ähnliche Songs folgen, wenn die Warteschlange leer ist',
    radio: 'Radio', radioTitle: 'Internetradio', radioFavs: 'Lieblingssender', radioFavsEmpty: 'Noch keine Lieblingssender. Such unten einen und gib ihm einen Stern.', radioFind: 'Sender finden', radioName: 'Name', radioCountry: 'Land', radioTag: 'Genre', radioAny: 'Alle', radioSearch: 'Suchen', radioHint: 'Die Sender kommen von Radio Browser (radio-browser.info), einer freien, offenen Liste. Panda spielt den eigenen Stream jedes Senders und speichert nichts.', radioNone: 'Keine Sender gefunden 🐾', radioFav: 'Zu den Lieblingssendern', radioUnfav: 'Aus den Lieblingssendern entfernen', radioFaved: 'Zu den Lieblingssendern hinzugefügt', radioUnfaved: 'Aus den Lieblingssendern entfernt',
    onAir: x => `Läuft gerade: ${x}`,
    fromSearch: 'Suchergebnisse', listAdding: (n, x) => `${n} weitere Songs aus „${x}“ kommen`, listQueued: (n, x) => `${n} weitere Songs aus „${x}“ sind in der Warteschlange`,
    sSources: 'Quellen', sSearchIn: 'Suchen auf', sFallback: 'Wenn dort nichts gefunden wird, die anderen versuchen', sSearchWarn: 'Songs von SoundCloud werden nicht in der Bibliothek gespeichert, und Autoplay folgt nur YouTube-Songs.', sPrefixes: 'Im Chat sucht „sc:“ bei SoundCloud und „ytm:“ bei YouTube Music, egal was hier gewählt ist (!spielen sc:lofi).', srcSites: 'Andere Seiten (Bandcamp, Mixcloud, Vimeo, Twitch…) und Audiodateien', srcServices: 'Links von Spotify, Apple Music, Deezer und Tidal (auf YouTube gesucht)', srcPages: 'Jeder andere Link: den Titel der Seite auf YouTube suchen', srcRadio: 'Internetradio (Stream-Links, !fm, die Senderliste)', srcRadioNames: 'Songnamen von radio.net für Sender, die keine senden (Nostalgie, RTL2…)', srcLocal: 'Links ins lokale Netzwerk (ein Radio oder NAS zu Hause)', sSourcesHint: 'YouTube ist immer an. Songs von anderen Seiten werden direkt von dort gespielt; nur YouTube-Songs werden in der Bibliothek gespeichert. Links ins lokale Netzwerk werden abgelehnt, außer es ist erlaubt – so kann niemand Panda die Seite eines Routers öffnen lassen.',
    sSearchCount: 'Ergebnisse von !suchen', ytHideLive: 'Livestreams aus Suchen weglassen', ytHideShort: 'Videos unter einer Minute aus Suchen weglassen', sQuality: 'Audioqualität', qBest: 'Beste', qSaver: 'Daten sparen (etwa 70 kbps)', sQualityHint: 'Daten sparen macht auch gespeicherte Songs kleiner.', ytSponsorBlock: 'Teile ohne Musik überspringen (SponsorBlock)', sSponsorHint: 'Teile, die Leute bei SponsorBlock (sponsor.ajay.app) markiert haben. Panda schickt nur die ersten Zeichen eines Codes aus der Video-ID, nicht welches Video läuft.', 'sb.music_offtopic': 'Gerede in Musikvideos', 'sb.sponsor': 'Sponsoren', 'sb.selfpromo': 'Eigenwerbung', 'sb.intro': 'Intros', 'sb.outro': 'Abspänne',
    sAttempts: 'Versuche, wenn YouTube einen Song ablehnt', sClients: 'YouTube-Clients ab dem dritten Versuch', sRetryHint: 'YouTube lehnt ab und zu einen Song ab (403); ein neuer Versuch klappt meistens. Die Clients sind die player_client-Namen von yt-dlp; leer = die Wahl von yt-dlp.', sAutoplay: 'Autoplay', sNoRepeat: 'Keinen der letzten … Songs wiederholen', ytSameArtist: 'Derselbe Künstler darf wiederkommen', sAutoplayHint: 'Autoplay (✨ unter dem Player) spielt weiter Songs wie den letzten, wenn die Warteschlange leer ist – aus dem Mix von YouTube.',
    'err.source-off': 'Diese Quelle ist unter Einstellungen → Quellen ausgeschaltet.', 'err.link-private': 'Links ins lokale Netzwerk sind ausgeschaltet (Einstellungen → Quellen).', 'err.link-unreachable': 'Der Link konnte nicht geöffnet werden.', 'err.link-unplayable': 'Unter dem Link wurde nichts zum Abspielen gefunden.', 'err.radio-list-down': 'Die Senderliste (Radio Browser) antwortet gerade nicht.', 'err.fm-full': 'Es gibt schon 200 Lieblingssender.', 'cmd.autoplay': 'Autoplay', 'cmd.fm': 'Internetradio',
    playlists: 'Playlists', plEmpty: 'Noch keine gespeicherten Playlists.', plSaveQueue: 'Warteschlange als Playlist speichern', plAdd: 'Zu Playlist hinzufügen', plNew: 'Neue Playlist…',
    plName: 'Name der Playlist:', plPlay: 'Zur Warteschlange hinzufügen', plShuffle: 'Gemischt hinzufügen', plRename: 'Umbenennen', plDelete: 'Playlist löschen',
    confirmPlDelete: x => `Playlist „${x}“ löschen?`, plQueued: (n, x) => `${n} Songs aus „${x}“ hinzugefügt`, plSaved: x => `In „${x}“ gespeichert`,
    plFull: (x, n) => `„${x}“ ist voll (500 Songs): ${n === 1 ? '1 Song hat' : `${n} Songs haben`} nicht mehr reingepasst.`,
    plRenamed: 'Playlist umbenannt', plDeleted: 'Playlist gelöscht', 'err.bad-playlist-name': 'Playlist-Namen haben 1–40 Zeichen, mindestens einen Buchstaben oder eine Ziffer und keine Schrägstriche.',
    'err.playlist-exists': 'Es gibt schon eine Playlist mit diesem Namen.',
    addSong: 'Song hinzufügen', addPh: 'Songname oder Link', add: 'Hinzufügen', playNow: 'Sofort abspielen', added: 'Hinzugefügt', results: 'Ergebnisse',
    noResults: 'Keine Ergebnisse 🐾', close: 'Schließen', queue: 'Warteschlange', clear: 'Leeren', queueEmpty: 'Die Warteschlange ist leer. Such oben nach etwas!',
    history: 'Zuletzt gespielt', historyEmpty: 'Noch nichts gespielt.', today: 'Heute', yesterday: 'Gestern', addAgain: 'Nochmal hinzufügen', remove: 'Entfernen', moveUp: 'Nach oben', moveDown: 'Nach unten',
    requestedBy: 'gewünscht von', songs: n => n === 1 ? '1 Song' : `${n} Songs`,
    connected: 'Verbunden', connecting: 'Verbinde…', disconnected: 'Getrennt',
    raisingId: n => `Erhöhe die Sicherheitsstufe der Identität auf ${n}…`, listeners: n => n === 1 ? '1 Zuhörer' : `${n} Zuhörer`,
    sConn: 'Verbindung', sConnHint: 'Änderungen hier verbinden den Bot neu.', sAddress: 'Serveradresse', sServerPw: 'Serverpasswort',
    sChannel: 'Channel', sChannelHint: 'Ein Pfad wie „Musik/Lounge“ oder eine ID wie „/5“. Leer = Standard-Channel.', sChannelPw: 'Channel-Passwort',
    sNick: 'Nickname', removePw: 'Passwort entfernen', unchanged: 'unverändert', sBot: 'Bot', sLang: 'Chat-Sprache', sPrefix: 'Befehlspräfix',
    sAnnounce: 'Jeden Song im Chat ankündigen', sConfirm: 'Chat-Befehle bestätigen',
    sChatHint: 'Ankündigungen posten jeden Song, wenn er beginnt. Bestätigungen sind die kurzen Antworten auf Befehle wie !spielen und !überspringen. Fragen (!läuft, !warteschlange, !hilfe) und Fehler werden immer beantwortet.', sDesc: 'Song in der Bot-Beschreibung zeigen', sMaxQueue: 'Max. Länge der Warteschlange', sMaxDur: 'Max. Songlänge (Min.)',
    sMaxDurHint: '0 = unbegrenzt.', sPerUser: 'Songs pro Person', sPerUserHint: 'Wie viele Songs eine Person gleichzeitig in der Warteschlange haben darf. 0 = kein Limit. DJs und Admins sind nicht begrenzt.', 'err.user-limit': 'Du hast schon so viele Songs in der Warteschlange wie erlaubt. Füg neue hinzu, wenn einer gespielt wurde.',
    save: 'Speichern', reconnect: 'Bot neu verbinden',
    sCookies: 'YouTube-Cookies', sCookiesHelp: 'Wenn YouTube „Bestätige, dass du kein Bot bist“ sagt: Öffne ein privates Fenster, melde dich bei YouTube an, exportiere die Cookies mit einer „cookies.txt“-Browsererweiterung, füge sie hier ein und schließ das Fenster.',
    chooseFile: 'Datei wählen', saveCookies: 'Cookies speichern', removeCookies: 'Cookies entfernen', cookiesOn: 'Cookies gesetzt ✓', cookiesOff: 'Keine Cookies',
    pwRuleLen: n => `Mindestens ${n} Zeichen`, sCmds: 'Befehle', sCmdsHint: 'Alle Chatbefehle dieses Bots und wer sie benutzen darf. Admins dürfen immer alle.', sCmdsFilter: 'Befehl suchen', findPh: 'Einstellungen durchsuchen', findNone: q => `Nichts gefunden für „${q}“.`, httpWarn: 'Diese Verbindung ist unverschlüsselt (HTTP) — dein Passwort wird im Klartext übertragen. Richte HTTPS oder einen Reverse Proxy ein.', sPanelPw: 'Panel-Passwort', pwCurrent: 'Aktuelles Passwort', pwNew: 'Neues Passwort', pwChange: 'Passwort ändern',
    cancel: 'Abbrechen', ok: 'OK', saved: 'Einstellungen gespeichert', reconnecting: 'Gespeichert — der Bot verbindet sich neu…', reconnectSent: 'Bot verbindet sich neu…',
    cookiesSaved: 'Cookies gespeichert 🍪', cookiesRemoved: 'Cookies entfernt', cookiesEmpty: 'Füge zuerst eine cookies.txt ein oder wähle eine aus', pwChanged: 'Passwort geändert',
    confirmStop: 'Wiedergabe stoppen und Warteschlange leeren?', confirmClear: 'Die ganze Warteschlange leeren?', confirmCookies: 'Die gespeicherten YouTube-Cookies entfernen?',
    nothing: 'Gerade gibt es nichts zu tun', invalid: 'Bitte prüf die markierten Felder', netError: 'Netzwerkfehler — läuft Panda?',
    'err.not-found': 'Für diese Suche wurde kein Song gefunden.', 'err.empty': 'Gib einen Songnamen ein oder füg einen Link ein.',
    'err.playlist-empty': 'Diese Playlist ist leer.', 'err.not-youtube': 'Nur YouTube-Links funktionieren.',
    'err.too-long': 'Dieser Song ist zu lang.', 'err.bot-check': 'YouTube will eine Bot-Prüfung — füg in den Einstellungen Cookies hinzu.',
    'err.unavailable': 'Dieses Video ist nicht verfügbar.', 'err.age': 'Dieses Video hat eine Altersbeschränkung — füg in den Einstellungen Cookies hinzu.',
    'err.queue-full': 'Die Warteschlange ist voll.', 'err.wrong-password': 'Falsches Passwort.', 'err.too-many-attempts': 'Zu viele Versuche — warte ein paar Minuten.',
    'err.password-too-short': 'Das neue Passwort braucht mindestens 12 Zeichen.', 'err.password-too-long': 'Dieses Passwort ist zu lang (höchstens 256 Zeichen).', 'err.password-too-common': 'Dieses Passwort ist zu häufig — wähle ein anderes.', 'err.cookies-invalid': 'Das sieht nicht nach einer YouTube-cookies.txt aus.',
    'err.too-large': 'Die Datei ist zu groß.', 'err.missing': 'Fehlendes Programm auf dem Server: ',
    'err.timeout': 'Keine rechtzeitige Antwort — versuch es nochmal.', 'err.no-bot': 'Diesen Bot gibt es nicht mehr.',
    library: 'Bibliothek', savedBadge: 'gespeichert', fromLibrary: 'Aus deiner Bibliothek', libFilter: 'Gespeicherte Songs filtern',
    usage: (a, b) => `${a} von ${b}`, libOff: 'Speichern ist aus — schalte es in den Einstellungen ein.', libEmpty: 'Noch keine gespeicherten Songs. Songs werden gespeichert, sobald sie gewünscht werden.',
    libNoMatch: 'Keine gespeicherten Songs passen.', libCapped: 'Die 500 meistgespielten Songs werden gezeigt — nutz den Filter für die anderen.', showMore: 'Mehr zeigen',
    plays: n => n === 1 ? '1-mal gespielt' : `${n}-mal gespielt`, requests: n => n === 1 ? '1 Song' : `${n} Songs`, delete: 'Löschen', deleted: 'Gelöscht', confirmLibDelete: x => `„${x}“ aus der Bibliothek löschen?`,
    sLib: 'Bibliothek', sLibOn: 'Jeden gewünschten Song speichern', sLibOnHint: 'Wenn aus, werden nur die nächsten zwei Songs vorab heruntergeladen.',
    sLibMax: 'Größenlimit (GB)', sLibMaxHint: 'Wenn voll, werden die am wenigsten gespielten Songs zuerst gelöscht. 0 = kein Limit.', sLibMaxBad: 'Gib 0 (kein Limit) oder mindestens 0,1 GB ein.',
    sNorm: 'Songs gleich laut abspielen', sNormHint: 'Jeder Song wird auf dieselbe Lautheit gebracht (-14 LUFS, wie bei YouTube und Spotify): gespeicherte Songs ab der ersten Sekunde, neue und Radio in wenigen Sekunden beim Abspielen. Ein Limiter verhindert, dass angehobene Songs verzerren.',
    bots: 'Bots', addBot: 'Bot hinzufügen', botAdded: 'Bot hinzugefügt — leg jetzt seinen Channel fest', idle: 'Bereit',
    sPrefixHint: 'Bots im selben Channel brauchen verschiedene Präfixe, sonst antworten alle.', sShared: 'Gilt für alle Bots.',
    gSearch: 'Suche', gLinks: 'Links und Dienste', gRadio: 'Radio', gLocal: 'Lokales Netzwerk', gPlayback: 'Wiedergabe', gRetry: 'Wenn YouTube einen Song ablehnt', gThisBot: 'Dieser Bot', gAllBots: 'Alle Bots', gPanel: 'Panel', setSections: 'Bereiche der Einstellungen', sNameDesc: 'Name und Beschreibung', sChatQueue: 'Chat und Warteschlange', sAccess: 'Zugang', unsaved: 'Nicht gespeicherte Änderungen', sRemoveBot: 'Diesen Bot entfernen', sRemoveBotHint: 'Trennt ihn und löscht seine TeamSpeak-Identität und seinen Verlauf.', removeBot: 'Bot entfernen',
    confirmBotRemove: x => `„${x}“ entfernen? Seine Identität und sein Verlauf werden gelöscht.`, botRemoved: 'Bot entfernt',
    roleOwner: "Bot-Besitzer", sBotOwners: "Wer mit !erstellen einen Bot erstellt, kann ihn im Panel verwalten", sBotOwnersHint: "Sie schreiben !panel in TeamSpeak und bekommen privat einen Link fürs Konto (braucht panel.publicUrl), oder ein Admin legt es unten mit der TeamSpeak-ID an. Sie sehen nur ihre eigenen Bots: Musik, Lautstärke, Name und Beschreibung (auch !name, !beschreibung). Für alle Bots.", sOwner: "Besitzer (eindeutige TeamSpeak-ID)", ownerHintNone: "Niemand: im Panel hinzugefügt, oder der Besitz wurde entzogen.", ownerHintName: n => "Von " + n + " mit !erstellen erstellt. Leere das Feld, um ihm den Bot wegzunehmen.", sDescription: "Beschreibung", sDescriptionHint: "Steht in TeamSpeak unter dem Namen des Bots. Mit „Song in der Bot-Beschreibung zeigen“ steht dort beim Abspielen der Song. Im Chat: !beschreibung <Text>.", userUid: "Eindeutige TeamSpeak-ID", userUidHint: "Die Bots, deren Besitzer diese ID ist (Einstellungen eines Bots, Besitzer), gehören ihm. Er kann darauf Musik spielen, sie steuern, die Lautstärke, ihren Namen und ihre Beschreibung ändern.", "err.bad-uid": "Schreib die eindeutige TeamSpeak-ID der Person.", "err.uid-taken": "Diese TeamSpeak-ID hat schon ein Konto.", "err.not-owner": "Dieses Konto ist keins eines Bot-Besitzers.", ownerTitle: "Dein Panel-Konto", ownerIntro: "Wähle einen Namen und ein Passwort. Du siehst nur deine eigenen Bots: du kannst Musik spielen und steuern, die Lautstärke und den Namen und die Beschreibung des Bots ändern.", ownerHas: n => "Du hast schon ein Konto (" + n + "): wähle ein neues Passwort.", passwordAgain: "Passwort (noch einmal)", ownerGo: "Speichern und anmelden", ownerMismatch: "Die beiden Passwörter sind nicht gleich.", noBots: "Du hast gerade keinen Bot. Erstelle einen in TeamSpeak mit !erstellen.", "err.link-expired": "Dieser Link ist abgelaufen oder wurde schon benutzt. Schreib !panel in TeamSpeak für einen neuen.", "err.name-taken": "Dieser Name ist vergeben; wähle einen anderen.", "err.owners-off": "Das Panel ist gerade nicht für Bot-Besitzer offen.", 
    userName: 'Benutzername', role: 'Rolle', roleAdmin: 'Admin', roleDj: 'Darf nur Songs hinzufügen', sUsers2: 'Panel-Nutzer',
    sUsersHint2: 'Admins dürfen alles. Nutzer mit „Darf nur Songs hinzufügen“ können zusehen und Songs hinzufügen, sonst nichts.',
    addUser: 'Nutzer hinzufügen', userAdded: 'Nutzer hinzugefügt', userRemoved: 'Nutzer entfernt', roleChanged: 'Rolle geändert', you: '(du)',
    confirmUserRemove: x => `Den Nutzer „${x}“ entfernen?`, resetPw: 'Neues Passwort setzen', resetPwFor: x => `Neues Passwort für „${x}“ (min. 12):`, pwReset: 'Passwort gesetzt',
    forbidden: 'Das darfst du nicht.', 'err.bad-name': 'Benutzernamen haben 2–32 Buchstaben, Ziffern, „.“, „_“ oder „-“.',
    'err.user-exists': 'Dieser Benutzername ist schon vergeben.', 'err.bad-role': 'Unbekannte Rolle.', 'err.last-admin': 'Es muss mindestens einen Admin geben.',
    'err.self': 'Du kannst dich nicht selbst entfernen.',
    system: 'System', health: 'Status', logs: 'Protokoll', logLevel: 'Stufe', lvlAll: 'Alle', lvlWarn: 'Warnungen und Fehler', lvlError: 'Nur Fehler',
    logSearch: 'Im Protokoll suchen', logFollow: 'Mitlaufen', download: 'Herunterladen', logNote: 'Die letzten 2000 Zeilen seit dem Start von Panda.', logEmpty: 'Keine passenden Zeilen.',
    hPanda: 'Panda', hVersion: 'Version', hUptime: 'Läuft seit', hRuntime: 'Laufzeitumgebung', hOs: 'System', hTs: 'TeamSpeak', hCpu: 'CPU', hRam: 'Arbeitsspeicher',
    hDisk: 'Festplatte', hThis: 'Panda', hMachine: 'Ganzer Server', hPlan: 'Dein Tarif', hHost: 'Host', hFree: 'frei', hLib: 'Bibliothek',
    hUsed: (a, b) => `${a} von ${b} belegt`, hLibUsed: a => `${a} auf der Festplatte`, hLibOff: 'Speichern ist aus', hLimit: 'Limit', hNoLimit: 'keins', missingTool: 'nicht gefunden',
    updates: 'Updates', updCheck: 'Prüfen', updChecked: x => `Zuletzt geprüft: ${x}`, updNotes: 'Was ist neu',
    updUnreachable: 'GitHub war nicht erreichbar; versuch es später nochmal.', updRelease: 'Release-Seite',
    updInstalled: 'Installiert', updNewest: 'Neueste', updOk: 'Aktuell', updNew: 'Neue Version',
    updPandaWhat: 'Der Bot selbst. Deine Songs, der Verlauf, die Playlists und Einstellungen bleiben; die Warteschlange geht nach dem Neustart weiter.',
    updYtWhat: 'Das Programm, das Songs von YouTube holt. YouTube ändert sich oft; der Server aktualisiert es auch täglich selbst.',
    updAuto: 'Updates selbst installieren', updAutoHint: 'Wenn eine neue Version erscheint, installiert Panda sie, wenn gerade kein Bot spielt, und macht dort weiter, wo er war.', updAutoOn: 'Panda installiert Updates jetzt selbst.', updAutoOff: 'Updates werden nur installiert, wenn du klickst.',
    updNow: 'Panda aktualisieren', updStarted: 'Aktualisiere… Panda startet in ein, zwei Minuten neu.', updDone: x => `Panda wurde auf v${x} aktualisiert. Lade neu…`,
    updSlow: 'Panda ist noch nicht zurück; schau dir das Protokoll auf dem Server an.',
    updFailed: 'Das Update hat nicht geklappt (vielleicht hatte GitHub einen Aussetzer). Panda läuft weiter wie vorher; versuch es in einer Minute nochmal.',
    'updHow.docker': 'Docker: Führ im Panda-Ordner „git pull && docker compose up -d --build“ aus.',
    'updHow.systemd-old': 'Führ das Installationsskript einmal erneut auf dem Server aus (der Befehl aus der README); danach kannst du von hier aus aktualisieren.',
    'updHow.manual': 'Lade das neue Release von GitHub herunter und ersetze das Programm (Panda macht das selbst, wenn sein Ordner beschreibbar ist).',
    ytUpdate: 'yt-dlp aktualisieren', ytBusy: 'Aktualisiere… das kann eine Minute dauern.', ytDone: (a, b) => `Aktualisiert: ${a || '?'} → ${b || '?'}`,
    ytCurrent: x => `Schon die neueste Version (${x || '?'}).`, ytPending: 'Der Server aktualisiert es noch; drück in einer Minute auf Prüfen.',
    'err.ytdlp-update-failed': 'yt-dlp konnte nicht aktualisiert werden; schau ins Protokoll.',
    'err.cannot-update': 'Diese Installation kann sich nicht selbst aktualisieren.',
    threads: (n, s = n) => n === 1 ? '1 Thread' : `${s} Threads`, uptime: (d, h, m) => d ? `${d} T. ${h} Std.` : h ? `${h} Std. ${m} Min.` : `${m} Min.`, unsavedBody: n => n === 1 ? 'Eine Änderung ist noch nicht gespeichert.' : `${n} Änderungen sind noch nicht gespeichert.`, saveClose: 'Speichern und schließen', discardClose: 'Verwerfen und schließen', keepEditing: 'Weiter bearbeiten',
    discard: 'Verwerfen', discarded: n => n === 1 ? 'Eine Änderung verworfen' : `${n} Änderungen verworfen`, closeSearch: 'Suche schließen',
    reconnectNow: 'Jetzt neu verbinden', reconnectHint: 'Trennt den Bot kurz und verbindet ihn mit den gespeicherten Daten neu. Hilft, wenn er hängt oder nicht zu hören ist.',
    sysOk: 'Alles in Ordnung', sysOkSub: v => `Panda v${v} ist aktuell`, sysUpd: 'Update verfügbar', sysUpdSub: (n, c) => `v${n} ist da, v${c} ist installiert`,
    sysTsDown: 'TeamSpeak nicht erreichbar', sysTsDownSub: n => `${n} ist gerade nicht verbunden`, sysBusy: 'Host stark ausgelastet', sysBusyOwn: 'Dieser Rechner ist stark ausgelastet',
    sysBusySub: p => `${p} CPU. Aussetzer sind möglich; Panda selbst braucht wenig.`, hPandaCpu: 'Panda-CPU', hPandaRam: 'Panda-Speicher',
    cpuSrcPlan: n => `Grenze deines Tarifs, verteilt auf die ${n} Threads des Hosts`, cpuSrcAll: n => `Keine Grenze: alle ${n} Threads des Hosts`, cpuSrcOwn: n => `Dieser Rechner hat ${n} Threads`,
    ramSrcPlan: 'Grenze deines Tarifs', ramSrcAll: b => `Keine Grenze gesetzt; der Host hat ${b}`, ramSrcOwn: b => `Dieser Rechner hat ${b}`, sysDetails: 'Details und Protokoll', sysReconnect: 'Jetzt neu verbinden',
    stats: 'Statistiken', statsRange: 'Zeitraum', last7: 'Letzte 7 Tage', last30: 'Letzte 30 Tage', last365: 'Letztes Jahr', allTime: 'Gesamte Zeit',
    thisBot: 'Dieser Bot', allBots: 'Alle Bots', statsEmpty: 'In diesem Zeitraum wurde nichts gespielt.', sPlays: 'Wiedergaben', sListened: 'gehört',
    sSongs: 'verschiedene Songs', sPeople: 'Personen', topSongs: 'Meistgespielt', topPeople: 'Wer am meisten gewünscht hat', activity: 'Aktivität', byHour: 'Nach Tageszeit',
    sPerm: "Rechte im Chat", sEveryone: "Alle auf dem Server können den Bot benutzen", sEveryoneHint: "Wenn aus, können nur die Leute unten, DJs und Admins ihn benutzen.", sMembers: "Wer den Bot benutzen darf", sAdmins: "Admins (alles)", sDjs: "DJs", sBlocked: "Gesperrt", sPeopleHint: "Wähl Leute oder Servergruppen vom Server oder füg eine Unique-ID ein. Admins und DJs im Chat sind nicht die Nutzer des Panels.", addPerson: "Hinzufügen", pickTitle: "Vom Server hinzufügen", pickSearch: "Leute und Gruppen suchen", pickGroups: "Servergruppen", pickPeople: "Gerade online", pickUid: "Oder eine Unique-ID einfügen", pickOffline: "Der Bot ist nicht verbunden; eine Unique-ID kannst du trotzdem einfügen.", pickNoGroups: "Der Bot sieht die Servergruppen nicht (b_virtualserver_servergroup_list).", noOne: "Noch niemand", sOthers: "Wer Songs anderer überspringen, entfernen oder verschieben darf", lvlEveryone: "Alle", lvlDj: "DJs und Admins", lvlAdmin: "Nur Admins", sVoteSkip: "Die anderen können fürs Überspringen abstimmen", sVoteSkipHint: "Wer Songs anderer nicht überspringen darf, stimmt mit !überspringen ab; der Song wird übersprungen, wenn die Hälfte der Leute im Channel des Bots abgestimmt hat. Wer ihn gewünscht hat, kann ihn immer überspringen, und das Panel überspringt sofort.", sOnlyChannel: "Nur Leute im Channel des Bots können Befehle geben", sOnlyChannelHint: "Admins können das von überall; Fragen wie !läuft werden immer beantwortet.", sCmdLevels: "Wer welchen Befehl benutzen darf", sRecommended: "Empfohlene Einstellung verwenden", sRecommendedHint: "Songs hinzufügen und abstimmen für alle; Pause, Lautstärke, Warteschlange und der Rest für DJs. Zum Behalten speichern.", sChecks: "Rechte des Bots auf dem Server", sChecksHint: "Was der Bot mit den Rechten seiner Servergruppe kann. „Noch nicht versucht“ füllt sich, während der Bot benutzt wird.", pcOk: "Funktioniert", pcUnknown: "Noch nicht versucht", pcOffline: "Der Bot ist nicht verbunden.", refresh: "Aktualisieren", sKeys: "API-Schlüssel", sKeysHint: "Für Programme, die Panda ohne Anmeldung benutzen (ein Skript, ein Verwaltungspanel). Sie senden den Schlüssel als „Authorization: Bearer <Schlüssel>“ und bekommen die Rechte der Rolle.", keyName: "Name", addKey: "Schlüssel erstellen", keyShown: "Kopier den Schlüssel jetzt; er wird nicht noch einmal gezeigt.", copy: "Kopieren", copied: "Kopiert", keyMade: "Schlüssel erstellt", keyRevoked: "Schlüssel widerrufen", keyNever: "Noch nie benutzt", revoke: "Widerrufen", "err.bad-key-name": "Schlüsselnamen haben 1–40 Zeichen, ohne eckige Klammern.", "err.too-many-keys": "Es gibt schon 50 Schlüssel.", "err.key-exists": "Es gibt schon einen Schlüssel mit diesem Namen.", "pc.talk": "Im Channel zu hören sein", "pc.chat": "Im Chat schreiben", "pc.description": "Den Song in der Beschreibung zeigen", "pc.move": "Den Channel wechseln (!komm, !folgen)", "pc.groups": "Die Servergruppen sehen", "cmd.play": "Song hinzufügen", "cmd.search": "Suchen und wählen", "cmd.playnow": "Sofort abspielen", "cmd.skip": "Überspringen (eigener Song oder abstimmen)", "cmd.remove": "Aus der Warteschlange entfernen", "cmd.move": "In der Warteschlange verschieben", "cmd.skipto": "Zu einem Song springen", "cmd.back": "Vorheriger Song", "cmd.seek": "Spulen", "cmd.pause": "Pausieren und fortsetzen", "cmd.stop": "Stoppen und leeren", "cmd.clear": "Warteschlange leeren", "cmd.shuffle": "Mischen", "cmd.loop": "Wiederholen", "cmd.vol": "Lautstärke", "cmd.playlist": "Gespeicherte Playlist abspielen", "cmd.fav": "In Favoriten speichern", "cmd.join": "Komm in meinen Channel", "cmd.follow": "Folge mir",
    pcMissing: x => `Fehlt: gib der Servergruppe des Bots ${x}.`, pcTalk: (h, n) => `Talk Power ${h}, der Channel braucht ${n}.`, confirmKeyRevoke: x => `Den Schlüssel „${x}“ widerrufen? Programme, die ihn benutzen, funktionieren dann nicht mehr.`, keyUsed: x => `Zuletzt benutzt: ${x}`
  },
  pt: {
    loginHint: 'Seu DJ aconchegante do TeamSpeak', password: 'Senha', login: 'Entrar', langName: 'Português (BR)', panelLang: 'Idioma do painel', panelLangHint: (s, c) => `Só para este painel. Idioma do chat por bot: ${s} › ${c}.`,
    theme: 'Alternar modo escuro', settings: 'Configurações', logout: 'Sair', offline: 'Conexão com o Panda perdida — reconectando…',
    nowPlaying: 'Tocando agora', live: 'AO VIVO', napping: 'O Panda está tirando um cochilo 💤 — adicione uma música!', seek: 'Avançar/voltar',
    shuffle: 'Embaralhar fila', stop: 'Parar', play: 'Tocar', pause: 'Pausar', skip: 'Pular', mute: 'Silenciar', unmute: 'Ativar som', volume: 'Volume',
    loopOff: 'Repetir: desativado', loopAll: 'Repetir: fila inteira', loopOne: 'Repetir: esta música',
    sTarget: 'Nível de volume', tNatural: 'Natural (-18 LUFS)', tStandard: 'Padrão (-14 LUFS, como o YouTube)', tLoud: 'Alto (-11 LUFS)', sTargetHint: 'Natural preserva toda a dinâmica da música; alto se destaca em canais movimentados, mas comprime um pouco os picos. O volume do bot atua sobre isso.', gainTip: 'Nivelamento de volume desta música',
    plImport: 'Importar playlist', plImportUrl: 'Link de uma playlist do YouTube, Spotify ou Deezer:', plImportName: 'Nome da lista salva (vazio: usar o nome original):', plImported: (x, n) => `${n} músicas salvas em "${x}"`, plImportComing: (x, n) => `"${x}": ${n} músicas estão sendo buscadas e adicionadas uma a uma`,
    sSchedule: 'Agendamento', sScheduleHint: t => `Os horários são os do servidor (agora ${t}). Salve para manter as alterações.`, schTime: 'Horário', schDo: 'Ação', schWhat: 'Qual', schPlaylist: 'Tocar uma playlist', schStation: 'Tocar uma rádio', schStop: 'Parar', schShuffle: 'Aleatório', schAdd: 'Adicionar', schAdded: 'Adicionado — salve para manter', schEveryDay: 'todos os dias', schNone: 'Nada agendado.', schOn: 'Ativo', 'cmd.myfav': 'Lista pessoal', 'cmd.sleep': 'Temporizador',
    sLeave: 'Sair quando ninguém estiver ouvindo por (min)', sLeaveHint: 'Se ficar sozinho no canal sem tocar nada por esse tempo, o bot se remove automaticamente (a identidade e o histórico também são apagados). 0 = nunca; o último bot nunca sai. Útil para bots criados com !criar.', 'cmd.create': 'Criar um novo bot (!criar)',
    sAvatar: 'Foto no TeamSpeak', avatarPick: 'Escolher imagem', avatarReset: 'Usar a do Panda', sAvatarHint: 'PNG, JPG ou GIF; é reduzida antes do envio e salva na hora. O bot precisa de i_client_max_avatar_filesize no servidor.', avatarSaved: 'A nova foto já está no TeamSpeak.', avatarOffline: 'Salva; o bot não está conectado, será enviada quando conectar.', avatarFailed: 'Salva, mas o servidor recusou: ', avatarBack: 'O bot voltou a usar a foto do Panda.', 'err.bad-image': 'Isso não é uma imagem PNG, JPG ou GIF.', 'pc.avatar': 'Alterar sua foto',
    sNickSong: 'Mostrar música no nome do bot', sNickFormat: 'Nome do bot enquanto toca', sNickSongHint: '{name} é o nome do bot (obrigatório), {song} é a música, ex.: Panda: Música. O TeamSpeak permite 30 caracteres (músicas maiores são cortadas). Quem vê o bot pode receber uma linha no chat a cada troca de nome.',
    sTools: 'Ferramentas do servidor', sToolsHint: 'Recursos além de música. Todos ficam desativados até você ligar; ative cada um em apenas um bot por servidor.', sAfk: 'Mover pessoas ausentes para um canal AFK', sAfkChannel: 'Canal AFK', sAfkMinutes: 'Após (min)', sAfkWhen: 'Quem conta como ausente:', sAfkAway: 'Marcado como ausente no TeamSpeak', sAfkMuted: 'Som (alto-falantes) desativado', sAfkIdle: 'Sem falar ou digitar por esse tempo', sAfkBack: 'Trazer de volta ao canal quando retornar', sAfkExempt: 'Nunca mover (grupos do servidor):', sAfkHint: 'O canal: caminho ou /id. 0 minutos = imediatamente (inativo: após um minuto). Pessoas no canal do bot enquanto ele toca nunca contam como inativas. Outros bots de música costumam ficar com som desativado: marque o grupo deles. O bot precisa de i_client_move_power no servidor (tanto quanto as pessoas movidas exigem).', 'pc.afk': 'Mover pessoas (AFK)',
    sSongChannel: 'Canal com o nome da música', sSongFormat: 'Nome enquanto toca', sSongIdle: 'Quando nada toca', sSongChannelHint: 'Um canal (caminho ou /id) cujo nome exibe a música atual; {song} é a música. O TeamSpeak permite 40 caracteres. O bot precisa de b_channel_modify_name lá. Vazio = desativado.', 'pc.channelname': 'Renomear o canal da música',
    sPublic: 'Página pública "tocando agora"', sPublicHint: 'Qualquer pessoa com o link vê o que os bots estão tocando e o que vem a seguir (sem nomes de quem pediu, sem controles). Compartilhada por todos os bots:',
    sBackup: 'Backup', sBackupHint: 'As configurações (bots, usuários, chaves), a identidade TeamSpeak e o histórico de cada bot, playlists, rádios favoritas e cookies; não inclui as músicas salvas. Guarde em local seguro: contém senhas e identidades. Restaurar substitui tudo e reinicia o Panda (no Windows, inicie novamente).', backupDl: 'Baixar backup', backupRestore: 'Restaurar backup', backupConfirm: 'Substituir configurações, identidades e listas por este backup e reiniciar o Panda?', backupDone: 'Restaurado — o Panda está reiniciando…', 'err.bad-backup': 'Isso não é um backup do Panda.',
    backupStart: 'O Panda não voltou sozinho — inicie novamente (no Windows: abra o panda.exe).', 'err.backup-write': 'Não foi possível gravar o backup na pasta de dados do Panda.',
    soundTitle: 'Som', sEq: 'Equalizador', sEqPreset: 'Predefinição', sEqHint: 'Mover qualquer faixa cria sua própria configuração. Tudo é ouvido na hora e salvo para este bot.', 'eqn.off': 'Desativado', 'eqn.bass': 'Graves', 'eqn.treble': 'Agudos', 'eqn.vocal': 'Vocal', 'eqn.pop': 'Pop', 'eqn.rock': 'Rock', 'eqn.classical': 'Clássica', 'eqn.electronic': 'Eletrônica', 'eqn.jazz': 'Jazz', 'eqn.custom': 'Personalizado',
    sFx: 'Efeitos', 'fx.off': 'Nenhum', 'fx.nightcore': 'Nightcore', 'fx.slowed': 'Lento', fx8d: '8D: o som gira ao redor da sua cabeça', sSpeed: 'Velocidade', sFxHint: 'Nightcore toca mais rápido e agudo, lento mais devagar e grave; a velocidade muda o ritmo sem alterar o tom. A música continua de onde estava.', sCrossfade: 'Crossfade', sCrossfadeHint: 'O fim de uma música toca junto com o início da próxima. Só funciona para músicas salvas na biblioteca (que começam na hora). 0 = desativado.', secs: n => n ? `${n} s` : 'desativado',
    'err.bad-sound': 'Essa configuração de som está fora do intervalo.', 'err.bad-equalizer': 'Configuração de equalizador desconhecida.', 'err.bad-effect': 'Efeito desconhecido.', 'cmd.eq': 'Equalizador', 'cmd.fx': 'Efeitos (nightcore, lento, 8D)', 'cmd.speed': 'Velocidade',
    autoplayOn: 'Reprodução automática: ativada — músicas parecidas tocam quando a fila acabar', autoplayOff: 'Reprodução automática: desativada', autoplayToast: '✨ Reprodução automática ativada: músicas parecidas tocam quando a fila acabar',
    radio: 'Rádio', radioTitle: 'Rádio da internet', radioFavs: 'Rádios favoritas', radioFavsEmpty: 'Nenhuma rádio favorita ainda. Encontre uma abaixo e marque com estrela.', radioFind: 'Encontrar uma rádio', radioName: 'Nome', radioCountry: 'País', radioTag: 'Gênero', radioAny: 'Qualquer', radioSearch: 'Buscar', radioHint: 'As estações vêm do Radio Browser (radio-browser.info), uma lista aberta e gratuita. O Panda toca o stream direto da rádio e não salva nada.', radioNone: 'Nenhuma rádio encontrada 🐾', radioFav: 'Adicionar às rádios favoritas', radioUnfav: 'Remover das rádios favoritas', radioFaved: 'Adicionada às rádios favoritas', radioUnfaved: 'Removida das rádios favoritas',
    onAir: x => `No ar: ${x}`,
    fromSearch: 'Resultados da busca', listAdding: (n, x) => `Mais ${n} músicas de "${x}" estão a caminho`, listQueued: (n, x) => `Mais ${n} músicas de "${x}" entraram na fila`,
    sSources: 'Fontes', sSearchIn: 'Buscar em', sFallback: 'Se não encontrar nada lá, tentar as outras', sSearchWarn: 'Músicas do SoundCloud não são salvas na biblioteca, e a reprodução automática só segue músicas do YouTube.', sPrefixes: 'No chat, “sc:” busca no SoundCloud e “ytm:” no YouTube Music, independente da opção escolhida aqui (!tocar sc:lofi).', srcSites: 'Outros sites (Bandcamp, Mixcloud, Vimeo, Twitch…) e arquivos de áudio', srcServices: 'Links do Spotify, Apple Music, Deezer e Tidal (buscados no YouTube)', srcPages: 'Qualquer outro link: buscar o título da página no YouTube', srcRadio: 'Rádio da internet (links de stream, !fm, lista de rádios)', srcRadioNames: 'Nomes das músicas via radio.net para rádios que não os enviam (Nostalgie, RTL2…)', srcLocal: 'Links da rede local (uma rádio ou NAS em casa)', sSourcesHint: 'O YouTube está sempre ativo. Músicas de outros sites tocam direto de lá; apenas músicas do YouTube são salvas na biblioteca. Links da rede local são recusados por padrão para que ninguém faça o Panda abrir a página de um roteador.',
    sSearchCount: 'Resultados de !buscar', ytHideLive: 'Ocultar transmissões ao vivo das buscas', ytHideShort: 'Ocultar vídeos com menos de 1 minuto das buscas', sQuality: 'Qualidade do áudio', qBest: 'Melhor', qSaver: 'Economizar dados (cerca de 70 kbps)', sQualityHint: 'Economizar dados também faz as músicas salvas ocuparem menos espaço.', ytSponsorBlock: 'Pular partes que não são música (SponsorBlock)', sSponsorHint: 'Trechos marcados pela comunidade no SponsorBlock (sponsor.ajay.app). O Panda envia apenas os primeiros caracteres de um código do ID do vídeo, nunca qual vídeo está tocando.', 'sb.music_offtopic': 'Fala em videoclipes', 'sb.sponsor': 'Patrocinadores', 'sb.selfpromo': 'Autopromoção', 'sb.intro': 'Intros', 'sb.outro': 'Encerramentos',
    sAttempts: 'Tentativas quando o YouTube recusa uma música', sClients: 'Clientes do YouTube a partir da terceira tentativa', sRetryHint: 'O YouTube às vezes recusa uma música (403); tentar novamente costuma resolver. Os clientes são os nomes player_client do yt-dlp; vazio = escolha automática do yt-dlp.', sAutoplay: 'Reprodução automática', sNoRepeat: 'Não repetir nenhuma das últimas … músicas', ytSameArtist: 'O mesmo artista pode tocar novamente', sAutoplayHint: 'A reprodução automática (✨ abaixo do player) continua tocando músicas parecidas com a última quando a fila acaba, usando o Mix do YouTube.',
    'err.source-off': 'Essa fonte está desativada em Configurações → Fontes.', 'err.link-private': 'Links da rede local estão desativados (Configurações → Fontes).', 'err.link-unreachable': 'Não foi possível abrir esse link.', 'err.link-unplayable': 'Nada reproduzível foi encontrado nesse link.', 'err.radio-list-down': 'A lista de rádios (Radio Browser) não está respondendo agora.', 'err.fm-full': 'Já existem 200 rádios favoritas.', 'cmd.autoplay': 'Reprodução automática', 'cmd.fm': 'Rádio da internet',
    playlists: 'Playlists', plEmpty: 'Nenhuma playlist salva ainda.', plSaveQueue: 'Salvar fila como playlist', plAdd: 'Adicionar à playlist', plNew: 'Nova playlist…',
    plName: 'Nome da playlist:', plPlay: 'Adicionar à fila', plShuffle: 'Adicionar embaralhada', plRename: 'Renomear', plDelete: 'Excluir playlist',
    confirmPlDelete: x => `Excluir a playlist "${x}"?`, plQueued: (n, x) => `${n} músicas de "${x}" adicionadas`, plSaved: x => `Salva em "${x}"`,
    plFull: (x, n) => `"${x}" está cheia (500 músicas): ${n === 1 ? '1 música não coube' : `${n} músicas não couberam`}.`,
    plRenamed: 'Playlist renomeada', plDeleted: 'Playlist excluída', 'err.bad-playlist-name': 'Nomes de playlist devem ter de 1 a 40 caracteres, com pelo menos uma letra ou número e sem barras.',
    'err.playlist-exists': 'Já existe uma playlist com esse nome.',
    addSong: 'Adicionar música', addPh: 'Nome da música ou link', add: 'Adicionar', playNow: 'Tocar agora', added: 'Adicionada', results: 'Resultados',
    noResults: 'Nenhum resultado 🐾', close: 'Fechar', queue: 'Fila', clear: 'Limpar', queueEmpty: 'A fila está vazia. Busque algo acima!',
    history: 'Tocadas recentemente', historyEmpty: 'Nada foi tocado ainda.', today: 'Hoje', yesterday: 'Ontem', addAgain: 'Adicionar novamente', remove: 'Remover', moveUp: 'Mover para cima', moveDown: 'Mover para baixo',
    requestedBy: 'pedido por', songs: n => n === 1 ? '1 música' : `${n} músicas`,
    connected: 'Conectado', connecting: 'Conectando…', disconnected: 'Desconectado',
    raisingId: n => `Aumentando o nível de segurança da identidade para ${n}…`, listeners: n => n === 1 ? '1 ouvinte' : `${n} ouvintes`,
    sConn: 'Conexão', sConnHint: 'Alterar estes campos faz o bot reconectar.', sAddress: 'Endereço do servidor', sServerPw: 'Senha do servidor',
    sChannel: 'Canal', sChannelHint: 'Caminho como "Música/Sala" ou ID como "/5". Vazio = canal padrão.', sChannelPw: 'Senha do canal',
    sNick: 'Apelido', removePw: 'Remover senha', unchanged: 'inalterada', sBot: 'Bot', sLang: 'Idioma do chat', sPrefix: 'Prefixo dos comandos',
    sAnnounce: 'Anunciar cada música no chat', sConfirm: 'Confirmar comandos no chat',
    sChatHint: 'Os anúncios enviam cada música quando ela começa. As confirmações são respostas curtas a comandos como !tocar e !pular. Perguntas (!tocando, !fila, !ajuda) e erros são sempre respondidos.', sDesc: 'Mostrar música na descrição do bot', sMaxQueue: 'Tamanho máx. da fila', sMaxDur: 'Duração máx. da música (min)',
    sMaxDurHint: '0 = ilimitado.', sPerUser: 'Músicas por pessoa', sPerUserHint: 'Quantas músicas cada pessoa pode deixar aguardando na fila. 0 = sem limite. DJs e admins não têm limite.', 'err.user-limit': 'Você já tem o máximo de músicas permitidas na fila. Adicione mais quando uma terminar.',
    save: 'Salvar', reconnect: 'Reconectar bot',
    sCookies: 'Cookies do YouTube', sCookiesHelp: 'Se o YouTube pedir "confirme que você não é um robô": abra uma janela anônima, faça login no YouTube, exporte os cookies com uma extensão "cookies.txt", cole aqui e feche a janela.',
    chooseFile: 'Escolher arquivo', saveCookies: 'Salvar cookies', removeCookies: 'Remover cookies', cookiesOn: 'Cookies salvos ✓', cookiesOff: 'Sem cookies',
    pwRuleLen: n => `Pelo menos ${n} caracteres`, sCmds: 'Comandos', sCmdsHint: 'Todos os comandos de chat deste bot e quem pode usá-los. Admins sempre podem usar todos.', sCmdsFilter: 'Buscar comando', findPh: 'Pesquisar configurações', findNone: q => `Nada encontrado para “${q}”.`, httpWarn: 'Esta conexão não é criptografada (HTTP) — sua senha é enviada em texto simples. Configure HTTPS ou um proxy reverso.', sPanelPw: 'Senha do painel', pwCurrent: 'Senha atual', pwNew: 'Nova senha', pwChange: 'Alterar senha',
    cancel: 'Cancelar', ok: 'OK', saved: 'Configurações salvas', reconnecting: 'Salvo — o bot está reconectando…', reconnectSent: 'Reconectando o bot…',
    cookiesSaved: 'Cookies salvos 🍪', cookiesRemoved: 'Cookies removidos', cookiesEmpty: 'Cole ou escolha um arquivo cookies.txt primeiro', pwChanged: 'Senha alterada',
    confirmStop: 'Parar a reprodução e limpar a fila?', confirmClear: 'Limpar toda a fila?', confirmCookies: 'Remover os cookies do YouTube salvos?',
    nothing: 'Nada para fazer agora', invalid: 'Verifique os campos destacados', netError: 'Erro de rede — o Panda está rodando?',
    'err.not-found': 'Nenhuma música encontrada para essa busca.', 'err.empty': 'Digite o nome de uma música ou cole um link.',
    'err.playlist-empty': 'Essa playlist está vazia.', 'err.not-youtube': 'Apenas links do YouTube funcionam.',
    'err.too-long': 'Essa música é longa demais.', 'err.bot-check': 'O YouTube pediu verificação — adicione cookies em Configurações.',
    'err.unavailable': 'Esse vídeo não está disponível.', 'err.age': 'Esse vídeo tem restrição de idade — adicione cookies em Configurações.',
    'err.queue-full': 'A fila está cheia.', 'err.wrong-password': 'Senha incorreta.', 'err.too-many-attempts': 'Muitas tentativas — aguarde alguns minutos.',
    'err.password-too-short': 'A nova senha precisa ter pelo menos 12 caracteres.', 'err.password-too-long': 'Essa senha é longa demais (máximo 256 caracteres).', 'err.password-too-common': 'Essa senha é muito comum — escolha outra.', 'err.cookies-invalid': 'Isso não parece um arquivo cookies.txt do YouTube.',
    'err.too-large': 'Esse arquivo é grande demais.', 'err.missing': 'Ferramenta ausente no servidor: ',
    'err.timeout': 'Sem resposta a tempo — tente novamente.', 'err.no-bot': 'Esse bot não existe mais.',
    library: 'Biblioteca', savedBadge: 'salva', fromLibrary: 'Da sua biblioteca', libFilter: 'Filtrar músicas salvas',
    usage: (a, b) => `${a} de ${b}`, libOff: 'O salvamento está desativado — ative em Configurações.', libEmpty: 'Nenhuma música salva ainda. As músicas são salvas conforme são pedidas.',
    libNoMatch: 'Nenhuma música salva corresponde.', libCapped: 'Mostrando as 500 músicas mais tocadas — use o filtro para encontrar outras.', showMore: 'Mostrar mais',
    plays: n => n === 1 ? '1 reprodução' : `${n} reproduções`, requests: n => n === 1 ? '1 música' : `${n} músicas`, delete: 'Excluir', deleted: 'Excluída', confirmLibDelete: x => `Excluir "${x}" da biblioteca?`,
    sLib: 'Biblioteca', sLibOn: 'Salvar cada música pedida', sLibOnHint: 'Quando desativado, apenas as próximas duas músicas são baixadas com antecedência.',
    sLibMax: 'Limite de espaço (GB)', sLibMaxHint: 'Quando encher, as músicas menos tocadas são apagadas primeiro. 0 = sem limite.', sLibMaxBad: 'Use 0 (sem limite) ou pelo menos 0,1 GB.',
    sNorm: 'Tocar músicas no mesmo volume', sNormHint: 'Todas as músicas são ajustadas para o mesmo volume (-14 LUFS, como YouTube e Spotify): músicas salvas desde o primeiro segundo, novas e rádios em poucos segundos enquanto tocam. Um limitador evita distorção.',
    bots: 'Bots', addBot: 'Adicionar bot', botAdded: 'Bot adicionado — agora defina o canal dele', idle: 'Livre',
    sPrefixHint: 'Bots no mesmo canal precisam de prefixos diferentes, senão todos respondem.', sShared: 'Compartilhado por todos os bots.',
    gSearch: 'Busca', gLinks: 'Links e serviços', gRadio: 'Rádio', gLocal: 'Rede local', gPlayback: 'Reprodução', gRetry: 'Quando o YouTube recusa uma música', gThisBot: 'Este bot', gAllBots: 'Todos os bots', gPanel: 'Painel', setSections: 'Seções das configurações', sNameDesc: 'Nome e descrição', sChatQueue: 'Chat e fila', sAccess: 'Acesso', unsaved: 'Alterações não salvas', sRemoveBot: 'Remover este bot', sRemoveBotHint: 'Desconecta o bot e apaga sua identidade TeamSpeak e histórico.', removeBot: 'Remover bot',
    confirmBotRemove: x => `Remover "${x}"? A identidade e o histórico dele serão apagados.`, botRemoved: 'Bot removido',
    roleOwner: 'Dono do bot', sBotOwners: 'Quem cria um bot com !criar pode gerenciá-lo no painel', sBotOwnersHint: "A pessoa digita !painel no TeamSpeak e recebe um link privado de cadastro (precisa de panel.publicUrl), ou um admin a adiciona abaixo pelo ID do TeamSpeak. Ela vê só os próprios bots: música, volume, nome e descrição (também !nome, !descrição). Vale para todos os bots.", sOwner: 'Dono (ID único do TeamSpeak)', ownerHintNone: 'Ninguém: criado no painel, ou o dono foi removido.', ownerHintName: n => 'Criado por ' + n + ' com !criar. Deixe vazio para remover a posse.', sDescription: 'Descrição', sDescriptionHint: 'Mostrada no TeamSpeak abaixo do nome do bot. Com "Mostrar música na descrição do bot" ativo, a música aparece no lugar enquanto toca. No chat: !descrição <texto>.', userUid: 'ID único do TeamSpeak', userUidHint: 'Os bots que tiverem este dono (Configurações do bot, Dono) pertencem a esta conta. Ela pode tocar, controlar, mudar o volume e alterar nome e descrição.', 'err.bad-uid': 'Informe o ID único do TeamSpeak da pessoa.', 'err.uid-taken': 'Esse ID do TeamSpeak já possui uma conta.', 'err.not-owner': 'Essa conta não é de um dono de bot.', ownerTitle: 'Sua conta do painel', ownerIntro: 'Escolha um nome e uma senha. Você verá apenas seus próprios bots: pode tocar e controlar músicas, ajustar o volume e mudar o nome e a descrição do bot.', ownerHas: n => 'Você já tem uma conta (' + n + '): escolha uma nova senha.', passwordAgain: 'Repetir senha', ownerGo: 'Salvar e entrar', ownerMismatch: 'As duas senhas não são iguais.', noBots: 'Você não tem nenhum bot agora. Crie um no TeamSpeak com !criar.', 'err.link-expired': 'Este link expirou ou já foi usado. Digite !painel no TeamSpeak para receber um novo.', 'err.name-taken': 'Esse nome já está em uso; escolha outro.', 'err.owners-off': 'O painel não está aberto para donos de bot no momento.',
    userName: 'Usuário', role: 'Função', roleAdmin: 'Admin', roleDj: 'Só pode adicionar músicas', sUsers2: 'Usuários do painel',
    sUsersHint2: 'Admins podem fazer tudo. Usuários "Só pode adicionar músicas" podem acompanhar e adicionar músicas, nada mais.',
    addUser: 'Adicionar usuário', userAdded: 'Usuário adicionado', userRemoved: 'Usuário removido', roleChanged: 'Função alterada', you: '(você)',
    confirmUserRemove: x => `Remover o usuário "${x}"?`, resetPw: 'Definir nova senha', resetPwFor: x => `Nova senha para "${x}" (mín. 12):`, pwReset: 'Senha definida',
    forbidden: 'Você não tem permissão para fazer isso.', 'err.bad-name': 'Nomes de usuário devem ter 2–32 letras, números, ".", "_" ou "-".',
    'err.user-exists': 'Esse nome de usuário já está em uso.', 'err.bad-role': 'Função desconhecida.', 'err.last-admin': 'É preciso ter pelo menos um admin.',
    'err.self': 'Você não pode remover a si mesmo.',
    system: 'Sistema', health: 'Status', logs: 'Logs', logLevel: 'Nível', lvlAll: 'Todos', lvlWarn: 'Avisos e erros', lvlError: 'Somente erros',
    logSearch: 'Pesquisar nos logs', logFollow: 'Acompanhar', download: 'Baixar', logNote: 'As últimas 2000 linhas desde que o Panda iniciou.', logEmpty: 'Nenhuma linha de log corresponde.',
    hPanda: 'Panda', hVersion: 'Versão', hUptime: 'Ativo há', hRuntime: 'Runtime', hOs: 'Sistema', hTs: 'TeamSpeak', hCpu: 'CPU', hRam: 'Memória',
    hDisk: 'Disco', hThis: 'Panda', hMachine: 'Servidor inteiro', hPlan: 'Seu plano', hHost: 'Host', hFree: 'livre', hLib: 'Biblioteca',
    hUsed: (a, b) => `${a} de ${b} usados`, hLibUsed: a => `${a} em disco`, hLibOff: 'Salvamento desativado', hLimit: 'Limite', hNoLimit: 'nenhum', missingTool: 'não encontrado',
    updates: 'Atualizações', updCheck: 'Verificar', updChecked: x => `Última verificação: ${x}`, updNotes: 'Novidades',
    updUnreachable: 'Não foi possível acessar o GitHub; tente mais tarde.', updRelease: 'Página da versão',
    updInstalled: 'Instalada', updNewest: 'Mais recente', updOk: 'Atualizado', updNew: 'Nova versão',
    updPandaWhat: 'O próprio bot. Suas músicas, histórico, playlists e configurações são mantidos; a fila continua após reiniciar.',
    updYtWhat: 'A ferramenta que busca músicas no YouTube. O YouTube muda com frequência; o servidor também atualiza diariamente.',
    updAuto: 'Instalar atualizações automaticamente', updAutoHint: 'Quando sair uma nova versão, o Panda instala em um momento sem música tocando e retoma de onde parou.', updAutoOn: 'O Panda agora instala atualizações automaticamente.', updAutoOff: 'As atualizações só serão instaladas quando você clicar.',
    updNow: 'Atualizar Panda', updStarted: 'Atualizando… o Panda reinicia em um ou dois minutos.', updDone: x => `Panda atualizado para v${x}. Recarregando…`,
    updSlow: 'O Panda ainda não voltou; verifique os logs no servidor.',
    updFailed: 'A atualização falhou (o GitHub pode ter oscilado). O Panda continua rodando normalmente; tente em um minuto.',
    'updHow.docker': 'Docker: na pasta do Panda execute "git pull && docker compose up -d --build".',
    'updHow.systemd-old': 'Execute o instalador no servidor mais uma vez (comando no README); depois disso você poderá atualizar por aqui.',
    'updHow.manual': 'Baixe a nova versão no GitHub e substitua o executável (o Panda faz sozinho se tiver permissão de escrita na pasta).',
    ytUpdate: 'Atualizar yt-dlp', ytBusy: 'Atualizando… isso pode levar um minuto.', ytDone: (a, b) => `Atualizado: ${a || '?'} → ${b || '?'}`,
    ytCurrent: x => `Já está na versão mais recente (${x || '?'}).`, ytPending: 'O servidor ainda está atualizando; clique em Verificar em um minuto.',
    'err.ytdlp-update-failed': 'Não foi possível atualizar o yt-dlp; verifique os logs.',
    'err.cannot-update': 'Esta instalação não pode se atualizar sozinha.',
    threads: (n, s = n) => n === 1 ? '1 thread' : `${s} threads`, uptime: (d, h, m) => d ? `${d}d ${h}h` : h ? `${h}h ${m}m` : `${m}m`, unsavedBody: n => n === 1 ? 'Uma alteração ainda não foi salva.' : `${n} alterações ainda não foram salvas.`, saveClose: 'Salvar e fechar', discardClose: 'Descartar e fechar', keepEditing: 'Continuar editando',
    discard: 'Descartar', discarded: n => n === 1 ? 'Uma alteração descartada' : `${n} alterações descartadas`, closeSearch: 'Fechar busca',
    reconnectNow: 'Reconectar agora', reconnectHint: 'Desconecta o bot por um instante e conecta de novo com os dados salvos. Ajuda quando ele trava ou não dá para ouvir.',
    sysOk: 'Tudo certo', sysOkSub: v => `Panda v${v} está atualizado`, sysUpd: 'Atualização disponível', sysUpdSub: (n, c) => `v${n} saiu, v${c} está instalada`,
    sysTsDown: 'TeamSpeak inacessível', sysTsDownSub: n => `${n} não está conectado agora`, sysBusy: 'Host muito carregado', sysBusyOwn: 'Este computador está muito carregado',
    sysBusySub: p => `${p} de CPU. Pode haver falhas; o Panda em si usa pouco.`, hPandaCpu: 'CPU do Panda', hPandaRam: 'Memória do Panda',
    cpuSrcPlan: n => `Limite do seu plano, distribuído pelas ${n} threads do host`, cpuSrcAll: n => `Sem limite: todas as ${n} threads do host`, cpuSrcOwn: n => `Este computador tem ${n} threads`,
    ramSrcPlan: 'Limite do seu plano', ramSrcAll: b => `Sem limite; o host tem ${b}`, ramSrcOwn: b => `Este computador tem ${b}`, sysDetails: 'Detalhes e logs', sysReconnect: 'Reconectar agora',
    stats: 'Estatísticas', statsRange: 'Período', last7: 'Últimos 7 dias', last30: 'Últimos 30 dias', last365: 'Último ano', allTime: 'Todo o período',
    thisBot: 'Este bot', allBots: 'Todos os bots', statsEmpty: 'Nada foi tocado neste período.', sPlays: 'reproduções', sListened: 'ouvidos',
    sSongs: 'músicas diferentes', sPeople: 'pessoas', topSongs: 'Mais tocadas', topPeople: 'Quem mais pediu', activity: 'Atividade', byHour: 'Por hora do dia',
    sPerm: 'Permissões do chat', sEveryone: 'Todos no servidor podem usar o bot', sEveryoneHint: 'Quando desativado, apenas as pessoas abaixo, DJs e admins podem usar.', sMembers: 'Quem pode usar o bot', sAdmins: 'Admins (podem fazer tudo)', sDjs: 'DJs', sBlocked: 'Bloqueados', sPeopleHint: 'Escolha pessoas ou grupos do servidor, ou cole um ID único. Admins e DJs do chat não são usuários do painel.', addPerson: 'Adicionar', pickTitle: 'Adicionar do servidor', pickSearch: 'Buscar pessoas e grupos', pickGroups: 'Grupos do servidor', pickPeople: 'Online agora', pickUid: 'Ou cole um ID único', pickOffline: 'O bot não está conectado; você ainda pode colar um ID único.', pickNoGroups: 'O bot não consegue ver os grupos do servidor (b_virtualserver_servergroup_list).', noOne: 'Ninguém ainda', sOthers: 'Quem pode pular, remover ou mover músicas de outras pessoas', lvlEveryone: 'Todos', lvlDj: 'DJs e admins', lvlAdmin: 'Somente admins', sVoteSkip: 'Os outros podem votar para pular', sVoteSkipHint: 'Quem não pode pular músicas de outros vota com !pular; a música é pulada quando metade do canal do bot votar. Quem pediu a música sempre pode pular, e o painel pula imediatamente.', sOnlyChannel: 'Apenas pessoas no canal do bot podem enviar comandos', sOnlyChannelHint: 'Admins podem de qualquer lugar; perguntas como !tocando são sempre respondidas.', sCmdLevels: 'Quem pode usar cada comando', sRecommended: 'Usar configuração recomendada', sRecommendedHint: 'Adicionar músicas e votar para todos; pausar, volume, fila e o resto para DJs. Salve para manter.', sChecks: 'Permissões do bot no servidor', sChecksHint: 'O que o bot consegue fazer com as permissões do grupo dele. "Ainda não testado" se preenche conforme o uso.', pcOk: 'Funciona', pcUnknown: 'Ainda não testado', pcOffline: 'O bot não está conectado.', refresh: 'Atualizar', sKeys: 'Chaves de API', sKeysHint: 'Para programas que usam o Panda sem login (scripts, painéis de administração). Eles enviam a chave em "Authorization: Bearer <chave>" e recebem os direitos da função.', keyName: 'Nome', addKey: 'Criar chave', keyShown: 'Copie a chave agora; ela não será exibida novamente.', copy: 'Copiar', copied: 'Copiado', keyMade: 'Chave criada', keyRevoked: 'Chave revogada', keyNever: 'Nunca usada', revoke: 'Revogar', 'err.bad-key-name': 'Nomes de chave devem ter 1–40 caracteres, sem colchetes.', 'err.too-many-keys': 'Já existem 50 chaves.', 'err.key-exists': 'Já existe uma chave com esse nome.', 'pc.talk': 'Ser ouvido no canal', 'pc.chat': 'Escrever no chat', 'pc.description': 'Mostrar a música na descrição', 'pc.move': 'Mudar de canal (!entrar, !seguir)', 'pc.groups': 'Ver os grupos do servidor', 'cmd.play': 'Adicionar música', 'cmd.search': 'Buscar e escolher', 'cmd.playnow': 'Tocar agora', 'cmd.skip': 'Pular (própria música ou votar)', 'cmd.remove': 'Remover da fila', 'cmd.move': 'Mover na fila', 'cmd.skipto': 'Ir para uma música', 'cmd.back': 'Música anterior', 'cmd.seek': 'Avançar ou voltar na música', 'cmd.pause': 'Pausar e continuar', 'cmd.stop': 'Parar e limpar', 'cmd.clear': 'Limpar a fila', 'cmd.shuffle': 'Embaralhar', 'cmd.loop': 'Repetir', 'cmd.vol': 'Volume', 'cmd.playlist': 'Tocar playlist salva', 'cmd.fav': 'Salvar nas Favoritas', 'cmd.join': 'Entrar no meu canal', 'cmd.follow': 'Me seguir',
    pcMissing: x => `Faltando: conceda ${x} ao grupo de servidor do bot.`, pcTalk: (h, n) => `Poder de fala ${h}, o canal exige ${n}.`, confirmKeyRevoke: x => `Revogar a chave "${x}"? Programas que a utilizam deixarão de funcionar.`, keyUsed: x => `Último uso: ${x}`
  },
};

/* ---------------- helpers ---------------- */
const $ = id => document.getElementById(id);
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } },
                set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const LANGS = Object.keys(I18N);
const savedLang = store.get('panda.lang');
let lang = LANGS.includes(savedLang) ? savedLang : LANGS.find(l => (navigator.language || '').toLowerCase().startsWith(l)) || 'en';
const locale = () => lang === 'pt' ? 'pt-BR' : lang;
const t = (k, ...a) => { const v = I18N[lang][k] ?? I18N.en[k] ?? k; return typeof v === 'function' ? v(...a) : v; };

/** Only http(s) URLs are allowed into href/src. */
function safeUrl(u) {
  if (!u) return null;   // songs from elsewhere may have no picture
  try { const x = new URL(u, location.href); return /^https?:$/.test(x.protocol) ? x.href : null; } catch { return null; }
}
function fmt(sec) {
  sec = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, s = String(sec % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
}
/** Tiny element builder: el('div', {class: 'x', text: 'y'}, child...). Text always goes through textContent. */
function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'text') e.textContent = v;
    else if (k === 'class') e.className = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids) if (c) e.append(c);
  return e;
}
function icon(name, cls = 'ic') {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('class', cls); s.setAttribute('aria-hidden', 'true');
  const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  u.setAttribute('href', '#i-' + name); s.append(u);
  return s;
}
function setIcon(btn, name) { btn.querySelector('use').setAttribute('href', '#i-' + name); }
function setLabel(btn, text) { btn.setAttribute('aria-label', text); btn.title = text; }
function thumb(track, cls = 'thumb') {
  const img = el('img', { class: cls, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer', width: 96, height: 54 });
  const src = safeUrl(track.thumbnail);
  img.src = src || 'img/avatar.png';
  img.onerror = () => { img.onerror = null; img.src = 'img/avatar.png'; };
  return img;
}
function debounce(fn, ms) { let h; return (...a) => { clearTimeout(h); h = setTimeout(() => fn(...a), ms); }; }

/* ---------------- API ---------------- */
let botId = store.get('panda.bot') || '';
/** URL of an endpoint of the bot shown in the panel. */
const B = path => `/api/bots/${encodeURIComponent(botId)}${path}`;

class ApiError extends Error { constructor(code, status) { super(code); this.code = code; this.status = status; } }

async function api(method, path, body) {
  const opt = { method, headers: {}, credentials: 'same-origin' };
  if (typeof body === 'string') { opt.body = body; opt.headers['Content-Type'] = 'text/plain'; }
  else if (body !== undefined) { opt.body = JSON.stringify(body); opt.headers['Content-Type'] = 'application/json'; }
  let res;
  try { res = await fetch(path, opt); } catch { throw new ApiError('network', 0); }
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (res.status === 401 && path !== '/api/login') { showLogin(); throw new ApiError('unauthorized', 401); }
  if (!res.ok) throw new ApiError((data && data.error) || (typeof data === 'string' && data) || `HTTP ${res.status}`, res.status);
  return data;
}

function errText(e) {
  if (!(e instanceof ApiError)) return String(e && e.message || e);
  if (e.status === 0) return t('netError');
  if (e.status === 403) return t('forbidden');
  if (e.status === 409) return t('nothing');
  if (I18N.en['err.' + e.code]) return t('err.' + e.code);
  if (e.code.startsWith('missing:')) return t('err.missing') + e.code.slice(8);
  return e.code;
}
/** Runs an action; toasts errors (except 401, which shows the login screen). */
async function act(fn, okMsg) {
  try { const r = await fn(); if (okMsg) toast(typeof okMsg === 'function' ? okMsg(r) : okMsg); return r; }
  catch (e) { if (e.status !== 401) toast(errText(e), 'err'); return undefined; }
}
/** Shows a spinner in a button while an async action runs. */
async function busy(btn, fn) {
  if (btn.disabled) return;
  btn.disabled = true; btn.classList.add('busy');
  const sp = el('span', { class: 'spin', 'aria-hidden': 'true' }); btn.prepend(sp);
  try { return await fn(); } finally { sp.remove(); btn.disabled = false; btn.classList.remove('busy'); }
}

/* ---------------- toasts & confirm ---------------- */
function toast(msg, kind = 'ok') {
  const box = el('div', { class: 'toast ' + kind, role: kind === 'err' ? 'alert' : 'status' },
    icon(kind === 'err' ? 'alert' : 'check'), el('span', { text: msg }));
  box.addEventListener('click', () => box.remove());
  $('toasts').append(box);
  raiseToasts();
  while ($('toasts').children.length > 3) $('toasts').firstElementChild.remove();   // keep the stack short
  setTimeout(() => { box.classList.add('out'); setTimeout(() => box.remove(), 300); }, kind === 'err' ? 6000 : 3200);
}
/** A modal sheet sits in the top layer, above everything else; showing the toasts as a popover again puts them above it. */
function raiseToasts() {
  const box = $('toasts');
  if (!box.showPopover) return;
  try { if (box.matches(':popover-open')) box.hidePopover(); box.showPopover(); } catch {}
}
function confirmBox(msg) {
  const d = $('confirm');
  $('confirm-msg').textContent = msg;
  d.returnValue = '';
  d.showModal();
  // Resolve on the button's submit (synchronous) or on close (Esc); the first one wins.
  return new Promise(res => {
    const ac = new AbortController(), done = v => { ac.abort(); res(v); };
    d.querySelector('form').addEventListener('submit', e => done(e.submitter?.value === 'yes'), { signal: ac.signal });
    d.addEventListener('close', () => done(d.returnValue === 'yes'), { signal: ac.signal });
  });
}
/** confirmBox with a field (a password unless told otherwise); resolves to what was typed, or null when cancelled. */
async function promptBox(msg, { type = 'password', value = '' } = {}) {
  const inp = $('confirm-input');
  inp.type = type; inp.value = value; inp.hidden = false;
  setTimeout(() => { inp.focus(); inp.select(); });
  try { return (await confirmBox(msg)) ? inp.value : null; }
  finally { inp.hidden = true; inp.value = ''; }
}
// Enter in the field means OK (the form's default button would be Cancel).
$('confirm-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') { e.preventDefault(); $('confirm').querySelector('button[value=yes]').click(); }
});

/* ---------------- theme & language ---------------- */
const darkMq = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const th = store.get('panda.theme') || (darkMq.matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = th;
  document.querySelectorAll('.js-theme').forEach(b => setIcon(b, th === 'dark' ? 'sun' : 'moon'));
}
darkMq.addEventListener?.('change', applyTheme);

function applyLang() {
  document.documentElement.lang = locale();
  updatePwRules();
  document.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(e => { e.placeholder = t(e.dataset.i18nPh); });
  document.querySelectorAll('[data-i18n-aria]').forEach(e => setLabel(e, t(e.dataset.i18nAria)));
  document.querySelectorAll('.js-lang-label').forEach(e => { e.textContent = lang === 'pt' ? 'PT-BR' : lang.toUpperCase(); });
  document.querySelectorAll('.js-lang').forEach(b => setLabel(b, `${t('panelLang')}: ${t('langName')}`));
  renderLangMenu();
  if (me.name) applyRole();
  lastQueueSig = lastHistorySig = '';
  if (S) { render(); if (libBox.open) loadLib(); if (statsBox.open) loadStats(); }
  if (settings) fillSettings(settings);
  if (shownResults[0]) showResults(...shownResults);
  if ($('system').open) renderUpdate();
  if (openMenu?.menu === $('sys-pop')) renderPop();
}

document.querySelectorAll('.js-theme').forEach(b => b.addEventListener('click', () => {
  store.set('panda.theme', document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); applyTheme();
}));
/* Menus that drop from a button: placed under it (by the button's start or end), or a sheet from the bottom on a phone.
   They sit in the top layer (popover), so the sticky, blurred top bar doesn't cut them off. Arrow keys move between
   the items; Esc, Tab or a click elsewhere closes them. */
const phoneMq = matchMedia('(max-width: 760px)');
const canPop = typeof HTMLElement.prototype.showPopover === 'function';
let openMenu = null;   // { menu, anchor }
function openPop(menu, anchor, align = 'end') {
  if (openMenu) closePop();
  openMenu = { menu, anchor, align };
  menu.hidden = false;
  if (canPop) menu.showPopover();
  anchor.setAttribute('aria-expanded', 'true');
  placePop();
  (menu.querySelector('.menu-item[aria-checked="true"]') || menu.querySelector('.menu-item'))?.focus({ preventScroll: true });
}
function placePop() {
  if (!openMenu) return;
  const { menu, anchor, align } = openMenu;
  if (phoneMq.matches) { menu.style.left = menu.style.top = menu.style.maxHeight = menu.style.overflowY = ''; return; }
  const r = anchor.getBoundingClientRect(), w = menu.offsetWidth;
  menu.style.left = Math.max(8, Math.min(align === 'start' ? r.left : r.right - w, innerWidth - w - 8)) + 'px';
  const top = r.bottom + 8;
  menu.style.top = top + 'px';
  // A low window: the menu gets shorter and scrolls instead of running off the bottom.
  menu.style.maxHeight = Math.max(160, innerHeight - top - 8) + 'px';
  menu.style.overflowY = 'auto';
}
function closePop(focusBack = false) {
  if (!openMenu) return;
  const { menu, anchor } = openMenu;
  openMenu = null;
  if (canPop && menu.matches(':popover-open')) menu.hidePopover();
  menu.hidden = true;
  anchor.setAttribute('aria-expanded', 'false');
  if (focusBack) anchor.focus();
}
const togglePop = (menu, anchor, align) => openMenu?.menu === menu && openMenu.anchor === anchor ? closePop() : openPop(menu, anchor, align);
addEventListener('resize', placePop);
phoneMq.addEventListener?.('change', placePop);
// A click outside the menu closes it. A button inside may redraw the menu, so a target that is gone counts as inside.
// On a phone the page under the sheet is dimmed: that tap only closes the sheet. The popover's backdrop lets clicks
// through, so without stopping it here the tap would also press what lies under the dim (Log out, Skip …).
const outsidePop = e => openMenu && e.target.isConnected && !openMenu.menu.contains(e.target) && !openMenu.anchor.contains(e.target);
document.addEventListener('pointerdown', e => { if (phoneMq.matches && outsidePop(e)) e.preventDefault(); }, true);
document.addEventListener('click', e => {
  if (!outsidePop(e) || e.detail === 0) return;   // detail 0: Enter or Space on a button, not a click outside
  if (phoneMq.matches) { e.preventDefault(); e.stopPropagation(); }
  closePop();
}, true);
document.addEventListener('keydown', e => {
  if (!openMenu) return;
  if (e.key === 'Escape') { e.preventDefault(); closePop(true); return; }
  // Tab leaves a menu: back to its button, so the next Tab goes on from there (the menu itself sits at the end of the page).
  // In the system popover Tab moves between its buttons and only past the first or last one goes back to the button.
  if (e.key === 'Tab') {
    const f = [...openMenu.menu.querySelectorAll('button, a[href]')].filter(x => !x.disabled && x.offsetParent !== null);
    const edge = e.shiftKey ? f[0] : f[f.length - 1];
    if (openMenu.menu.getAttribute('role') === 'menu' || !f.length || document.activeElement === edge || !openMenu.menu.contains(document.activeElement)) { e.preventDefault(); closePop(true); }
    return;
  }
  if (!openMenu.menu.contains(document.activeElement)) return;
  const items = [...openMenu.menu.querySelectorAll('.menu-item')].filter(x => !x.hidden && !x.disabled && x.offsetParent !== null);
  const i = items.indexOf(document.activeElement);
  // A letter jumps to the next entry that starts with it ("p" twice: Português, then Panda 2 …).
  if (e.key.length === 1 && e.key.trim() && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const k = e.key.toLocaleLowerCase();
    const hit = [...items.slice(i + 1), ...items.slice(0, i + 1)].find(x => x.textContent.trim().toLocaleLowerCase().startsWith(k));
    if (hit) { e.preventDefault(); hit.focus(); }
    return;
  }
  const to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 }[e.key];
  if (to === undefined || !items.length) return;
  e.preventDefault();
  items[(to + items.length) % items.length].focus();
});

/* The panel's language: every language in its own spelling, sorted by that, the current one ticked. */
function renderLangMenu() {
  const names = LANGS.map(l => [l, I18N[l].langName || l]).sort((a, b) => a[1].localeCompare(b[1]));
  $('lang-list').replaceChildren(...names.map(([l, name]) => {
    const b = el('button', { class: 'menu-item', type: 'button', role: 'menuitemradio', 'aria-checked': String(l === lang), lang: l === 'pt' ? 'pt-BR' : l },
      el('span', { class: 'nm', text: name }), icon('check', 'ic sm tick'));
    b.addEventListener('click', () => {
      closePop(true);
      if (l === lang) return;
      lang = l; store.set('panda.lang', lang); applyLang();
    });
    return el('li', { role: 'none' }, b);
  }));
  $('lang-hint').textContent = t('panelLangHint', t('settings'), t('sChatQueue'));
}
document.querySelectorAll('.js-lang').forEach(b => b.addEventListener('click', () => {
  // The hint points to a page only admins can open; on the login page nobody is signed in yet.
  $('lang-hint').hidden = !($('login').hidden && isAdmin());
  togglePop($('lang-menu'), b);
}));

/* ---------------- login / logout ---------------- */
function showLogin() {
  stopStream();
  searchSeq++; showResults(null);
  $('app').hidden = true; $('login').hidden = false;
  if ($('settings').open) $('settings').close();
  if ($('system').open) $('system').close();
  closePop();
  $('login-name').value ||= store.get('panda.user') || '';
  ($('login-name').value ? $('login-pw') : $('login-name')).focus();
}
function showApp() { $('login').hidden = true; $('app').hidden = false; }

$('login-form').addEventListener('submit', async e => {
  e.preventDefault();
  const btn = e.submitter || $('login-form').querySelector('button[type=submit]');
  $('login-err').textContent = '';
  await busy(btn, async () => {
    try {
      const name = $('login-name').value.trim();
      await api('POST', '/api/login', { name, password: $('login-pw').value });
      store.set('panda.user', name);
      $('login-pw').value = '';
      await boot();
    } catch (err) { $('login-err').textContent = errText(err); $('login-pw').select(); }
  });
});
$('logout').addEventListener('click', async () => { await act(() => api('POST', '/api/logout')); showLogin(); });

/* ---------------- state & live stream ---------------- */
let S = null, recvAt = 0;           // last state + when it arrived
let es = null, backoff = 1000, retryTimer = 0, lastMsg = 0;

function setState(s) { S = s; recvAt = Date.now(); lastMsg = recvAt; $('offline').hidden = true; render(); }

function startStream() {
  stopStream();
  es = new EventSource(B('/events'));
  es.onmessage = ev => { backoff = 1000; try { setState(JSON.parse(ev.data)); } catch {} };
  es.onerror = () => { stopStream(); retryTimer = setTimeout(recover, backoff); backoff = Math.min(backoff * 2, 30000); };
}
function stopStream() { if (es) { es.close(); es = null; } clearTimeout(retryTimer); }

/** Keeps the chosen bot when it still exists, otherwise takes the first one. */
async function pickBot() {
  const list = await api('GET', '/api/bots');
  if (!list.some(b => b.id === botId)) botId = list[0]?.id || '';
  store.set('panda.bot', botId);
}
/* Who is logged in. "dj" users only watch and add songs; the server enforces it, the page hides the rest. */
let me = { name: '', role: 'admin' };
const isAdmin = () => me.role === 'admin';
/** Runs the bot shown: an admin, or its owner (an owner only ever sees their own bots). */
const canManage = () => me.role === 'admin' || me.role === 'owner';
function applyRole() {
  document.body.dataset.role = me.role;
  $('pw-user').textContent = me.name;
  $('pw-form').elements.username.value = me.name;
  setLabel($('logout'), `${t('logout')} (${me.name})`);
}

/** Loads the chosen bot's state and follows its live updates. */
const pageVersion = new URL(document.currentScript?.src || location.href).searchParams.get('v');
async function loadBot() {
  // Updated meanwhile (from another tab, or on the server): load the new panel once.
  const v = await api('GET', '/api/version').catch(() => null);
  if (v && pageVersion && v.version !== pageVersion && store.get('panda.reloadedFor') !== v.version) {
    store.set('panda.reloadedFor', v.version);
    location.reload();
    return new Promise(() => {});
  }
  const m = await api('GET', '/api/me');
  if (m.role !== me.role) lastQueueSig = lastHistorySig = lastBotsSig = '';   // rows have role-specific buttons
  me = m; applyRole();
  // A bot owner whose bots are all gone (one that nobody listened to leaves after a while).
  $('no-bots').hidden = !!botId;
  if (!botId) { stopStream(); return; }
  try { setState(await api('GET', B('/state'))); }
  catch (e) {
    if (e.status !== 404) throw e;
    await pickBot();
    $('no-bots').hidden = !!botId;
    if (!botId) { stopStream(); $('offline').hidden = true; if ($('settings').open) $('settings').close(); return; }
    setState(await api('GET', B('/state')));
  }   // it was removed
  if ($('settings').open && settings && settingsBot !== botId) $('settings').close();
  startStream();
  if (statsBox.open) loadStats();   // open since the last visit: its "toggle" came before there was a state
}
/** After a stream error: check the session (401 → login), then reopen the stream. */
async function recover() {
  try { await loadBot(); }
  catch (e) { if (e.status !== 401) { $('offline').hidden = false; retryTimer = setTimeout(recover, backoff); backoff = Math.min(backoff * 2, 30000); } }
}
// Watchdog: the server sends at least every 15 s; reconnect if it has gone quiet.
setInterval(() => { if (es && Date.now() - lastMsg > 40000) { lastMsg = Date.now(); stopStream(); recover(); } }, 5000);

async function boot() {
  try { await pickBot(); await loadBot(); showApp(); if (isAdmin()) checkUpdate(false); }
  catch (e) { if (e.status !== 401) { showApp(); $('offline').hidden = false; retryTimer = setTimeout(recover, backoff); } }
}

function selectBot(id) {
  if (openMenu?.menu === $('bot-menu')) closePop();
  if (id === botId) return;
  botId = id; store.set('panda.bot', id);
  if ($('settings').open) $('settings').close();
  lastQueueSig = lastHistorySig = ''; shownTrackId = null;
  stopStream(); backoff = 1000; recover();
  if (statsBox.open) loadStats();
}

/* ---------------- rendering ---------------- */
function render() { renderBot(); renderNow(); renderQueue(); renderPlaylists(); renderHistory(); renderLib(); watchPlays(); }

/** "All bots" statistics change when any bot finishes a song, not only the one on screen. */
let lastPlaysSig = '';
function watchPlays() {
  const s = JSON.stringify(S.bots.map(b => [b.id, b.played]));
  if (lastPlaysSig && s !== lastPlaysSig && manyBots() && $('stats-bot').value === 'all') reloadStats();
  lastPlaysSig = s;
}

const stateText = st => t(st === 'connected' ? 'connected' : st === 'connecting' ? 'connecting' : 'disconnected');
const manyBots = () => !!S && S.bots.length > 1;
const botName = () => S?.bots.find(x => x.id === botId)?.nickname || '';

function renderBot() {
  const b = S.bot, st = $('status');
  st.dataset.state = b.state;
  let text;
  if (b.state === 'connected') text = [b.serverName, b.channelName, t('listeners', b.listeners), b.following && '🐾 ' + b.following].filter(Boolean).join(' · ');
  else text = b.raisingLevel ? t('raisingId', b.raisingLevel) : stateText(b.state);
  // With several bots the pill also says which one is shown.
  $('status-name').hidden = !manyBots();
  $('status-name').textContent = botName();
  $('status-text').textContent = text;
  st.title = b.error || text;
  $('status-err').hidden = !(b.error && b.state !== 'connected');
  $('status-err').textContent = b.error || '';
  document.querySelectorAll('.js-many').forEach(x => { x.hidden = !manyBots(); });
  renderBotMenu();
}

/* ---------------- bot picker ---------------- */
let lastBotsSig = '';
function renderBotMenu() {
  const s = lang + botId + JSON.stringify(S.bots);
  if (s === lastBotsSig) return;
  lastBotsSig = s;
  // Each bot: its lamp (the connection), its name, the song or what it's doing; the one shown is ticked.
  const focused = [...$('bot-list').querySelectorAll('.menu-item')].indexOf(document.activeElement);
  $('bot-count').textContent = S.bots.length;
  $('bot-list').replaceChildren(...S.bots.map(b => {
    const item = el('button', { class: 'menu-item', type: 'button', role: 'menuitemradio', 'data-state': b.state, 'aria-checked': String(b.id === botId) },
      el('span', { class: 'dot' }),
      el('span', { class: 'tx' }, el('span', { class: 'nm', text: b.nickname }),
        el('span', { class: 'song', text: b.song ? '♪ ' + b.song : b.state === 'connected' ? t('idle') : stateText(b.state) })),
      icon('check', 'ic sm tick'));
    item.addEventListener('click', () => { closePop(true); selectBot(b.id); });
    return el('li', { role: 'none' }, item);
  }));
  if (focused >= 0) $('bot-list').querySelectorAll('.menu-item')[focused]?.focus();   // a new song while the menu is open
}
$('status').addEventListener('click', () => togglePop($('bot-menu'), $('status'), 'start'));
$('bot-add').addEventListener('click', e => busy(e.currentTarget, async () => {
  closePop(true);   // focus back on the pill; on success it moves on to the new bot's channel field
  const b = await act(() => api('POST', '/api/bots', { like: botId }));
  if (!b) return;
  selectBot(b.id);
  // Straight to where the new bot needs something, and the toast after the sheet, or the sheet covers it.
  await openSettings('conn');
  toast(t('botAdded'));
  $('settings').querySelector('[name="channel"]')?.focus();
}));

let shownTrackId = null;
function renderNow() {
  const cur = S.player.current, p = S.player;
  const playing = !!cur && !cur.paused;
  document.body.classList.toggle('playing', playing);
  $('np-empty').hidden = !!cur; $('np-track').hidden = !cur;
  $('np-live').hidden = !(cur && cur.track.isLive);
  const tg = $('btn-toggle'); setIcon(tg, playing ? 'pause' : 'play'); setLabel(tg, t(playing ? 'pause' : 'play'));
  tg.classList.toggle('on', playing);

  if (cur) {
    const tr = cur.track;
    if (shownTrackId !== tr.id + tr.requestedBy) {
      shownTrackId = tr.id + tr.requestedBy;
      const src = safeUrl(tr.thumbnail);
      for (const img of [$('np-thumb'), $('np-bg')]) { img.hidden = !src; if (src) img.src = src; }
      const a = $('np-title'); a.textContent = tr.title;
      const href = safeUrl(tr.url); if (href) a.href = href; else a.removeAttribute('href');
      $('np-channel').textContent = tr.channel;
    }
    $('np-req').textContent = `${t('requestedBy')} ${tr.requestedBy}`;
    // What leveling does to this song, when it does something.
    const g = cur.gain;
    $('np-gain').hidden = g == null || Math.abs(g) < 0.5;
    if (g != null) { $('np-gain').textContent = `🔊 ${g > 0 ? '+' : ''}${g.toFixed(1)} dB`; $('np-gain').title = t('gainTip'); }
    // A radio station names the song it plays.
    $('np-stream').hidden = !cur.streamTitle; $('np-stream-title').textContent = cur.streamTitle || '';
    setLabel($('np-save'), t(isStation(tr) ? 'radioFav' : 'plAdd'));
    $('seek').hidden = tr.isLive;
    $('seek').disabled = !canManage();
    $('seek').max = Math.max(1, tr.duration);
    $('t-dur').textContent = tr.isLive ? t('live') : fmt(tr.duration);
    document.title = `${playing ? '▶' : '⏸'} ${cur.streamTitle ? cur.streamTitle + ' · ' : ''}${tr.title} — Panda 🐼`;
  } else {
    shownTrackId = null; $('np-bg').hidden = true; document.title = 'Panda 🐼';
  }

  const loop = p.loop || 'Off', lb = $('btn-loop');
  setIcon(lb, loop === 'One' ? 'repeat1' : 'repeat');
  lb.classList.toggle('on', loop !== 'Off');
  setLabel(lb, t('loop' + loop)); lb.setAttribute('aria-pressed', String(loop !== 'Off'));
  const snd = p.sound || {};
  $('open-sound').classList.toggle('on', (snd.equalizer && snd.equalizer !== 'off') || (snd.effect && snd.effect !== 'off') || !!snd.eightD || (snd.speed && snd.speed !== 1));
  if ($('sound').open) renderSound();
  const ab = $('btn-autoplay');
  ab.classList.toggle('on', !!p.autoplay); ab.setAttribute('aria-pressed', String(!!p.autoplay));
  setLabel(ab, t(p.autoplay ? 'autoplayOn' : 'autoplayOff'));

  if (!volDragging) showVolume(p.volume);
  tick();
}

/** Smoothly interpolated position. */
function position() {
  const cur = S && S.player.current;
  if (!cur) return 0;
  // Nightcore and the speed move through the song faster (or slower) than the clock; live streams don't.
  const rate = cur.track.isLive ? 1 : (S.player.sound?.rate || 1);
  let pos = cur.position + (cur.paused ? 0 : (Date.now() - recvAt) / 1000 * rate);
  if (cur.track.duration > 0) pos = Math.min(pos, cur.track.duration);
  return pos;
}
function tick() {
  const cur = S && S.player.current;
  if (!cur) return;
  const seek = $('seek');
  if (!seekDragging) {
    const pos = position();
    seek.value = Math.floor(pos);
    $('t-pos').textContent = fmt(pos);
  }
  const d = cur.track.duration;
  seek.style.setProperty('--p', d > 0 ? (seek.value / d * 100) + '%' : '100%');
  seek.setAttribute('aria-valuetext', `${fmt(seek.value)} / ${fmt(d)}`);
}
(function loop() { tick(); setTimeout(() => requestAnimationFrame(loop), 200); })();

/* ---------------- controls ---------------- */
const ctl = (name, msg) => act(() => api('POST', B('/control/' + name)), msg);
$('btn-toggle').addEventListener('click', () => ctl('toggle'));
$('btn-skip').addEventListener('click', () => ctl('skip'));
$('btn-shuffle').addEventListener('click', () => ctl('shuffle', '🔀'));
$('btn-stop').addEventListener('click', async () => { if (await confirmBox(t('confirmStop'))) ctl('stop'); });
$('btn-clear').addEventListener('click', async () => { if (await confirmBox(t('confirmClear'))) ctl('clear'); });
$('btn-loop').addEventListener('click', () => {
  const next = { Off: 'All', All: 'One', One: 'Off' }[S.player.loop] || 'All';
  S.player.loop = next; renderNow();                       // optimistic
  act(() => api('POST', B('/loop'), { mode: next })).then(r => { if (r === undefined) resync(); });
});
$('btn-autoplay').addEventListener('click', () => {
  const on = !S.player.autoplay;
  S.player.autoplay = on; renderNow();                      // optimistic
  act(() => api('POST', B('/autoplay'), { on }), on ? t('autoplayToast') : null).then(r => { if (r === undefined) resync(); });
});

// Seek bar: preview while dragging, commit on change.
let seekDragging = false, seekPending = false;
const commitSeek = debounce(async v => {
  const cur = S.player.current;
  if (cur) { cur.position = v; recvAt = Date.now(); }       // optimistic
  await act(() => api('POST', B('/seek'), { seconds: v }));
  seekPending = seekDragging = false;
}, 250);
const seek = $('seek');
seek.addEventListener('input', () => { seekDragging = true; $('t-pos').textContent = fmt(seek.value); tick(); });
seek.addEventListener('change', () => { seekPending = true; commitSeek(+seek.value); });
// Released without changing the value: resume following the playback position.
for (const ev of ['pointerup', 'keyup', 'blur']) seek.addEventListener(ev, () => setTimeout(() => { if (!seekPending) seekDragging = false; }, 300));

// Volume: debounced; incoming state is ignored while the user is moving the slider.
let volDragging = false, volIdle = 0, lastVol = 50;
function showVolume(v) {
  const r = $('vol'); r.value = v; r.style.setProperty('--p', v + '%'); $('vol-val').textContent = v;
  setIcon($('btn-mute'), v == 0 ? 'mute' : 'vol'); setLabel($('btn-mute'), t(v == 0 ? 'unmute' : 'mute'));
  if (v > 0) lastVol = v;
}
const sendVolume = debounce(v => act(() => api('POST', B('/volume'), { volume: v })), 200);
function setVolume(v) {
  volDragging = true; clearTimeout(volIdle);
  volIdle = setTimeout(() => { volDragging = false; }, 1200);
  showVolume(v); sendVolume(v);
}
$('vol').addEventListener('input', e => setVolume(+e.target.value));
$('btn-mute').addEventListener('click', () => setVolume(+$('vol').value === 0 ? (lastVol || 50) : 0));

/* ---------------- add / search ---------------- */
const looksLikeUrl = q => /^(https?:\/\/|www\.)|(^|\.)youtu(\.be|be\.com)\/|^([a-z0-9-]+\.)+[a-z]{2,}\/\S*$/i.test(q);
/** "Added: song", and for an album or playlist how many more are on the way. */
const addedMsg = (r, label) => `${label}: ${r.title}` + (r.more ? ` — ${t('listAdding', r.more, r.list || '')}` : '') + (r.queued ? ` — ${t('listQueued', r.queued, r.list || '')}` : '');
let searchSeq = 0;

$('add-form').addEventListener('submit', async e => {
  e.preventDefault();
  const q = $('add-q').value.trim();
  if (!q) return $('add-q').focus();
  await busy($('add-go'), async () => {
    if (looksLikeUrl(q)) {
      const tr = await act(() => api('POST', B('/play'), { query: q }), r => addedMsg(r, t('added')));
      if (tr) $('add-q').value = '';
      return;
    }
    const seq = ++searchSeq;
    showResults(null);
    // Saved songs answer instantly; YouTube takes a few seconds.
    const saved = api('GET', '/api/library?q=' + encodeURIComponent(q)).then(r => r.items.slice(0, 5)).catch(() => []);
    saved.then(items => { if (seq === searchSeq && items.length) showResults(items); });
    const list = await act(() => api('GET', '/api/search?q=' + encodeURIComponent(q)));
    if (seq === searchSeq) showResults(await saved, list ? list.slice(0, 10) : []);
  });
});
$('results-close').addEventListener('click', () => { searchSeq++; showResults(null); });

/** saved: library hits (shown first, null = reset), yt: YouTube results (undefined = still loading). */
let shownResults = [null];
function showResults(saved, yt) {
  shownResults = [saved, yt];
  $('results-wrap').hidden = !saved;
  if (!saved) { $('lib-results').replaceChildren(); $('results').replaceChildren(); return; }
  const ids = new Set(saved.map(x => x.id));
  $('lib-results').replaceChildren(...saved.map(tr => resultRow(tr, true)));
  $('lib-res-h').hidden = !saved.length;
  $('yt-res-h').hidden = yt === undefined || !saved.length;
  if (yt === undefined) return;
  const rest = yt.filter(x => !ids.has(x.id));
  $('results').replaceChildren(...rest.map(tr => resultRow(tr, false)));
  if (!rest.length && !saved.length) $('results').append(el('li', { class: 'empty muted', text: t('noResults') }));
}
function resultRow(tr, saved) {
  const extra = saved ? [el('span', { class: 'badge saved sm', text: t('savedBadge') })] : [];
  return el('li', { class: 'track' }, thumb(tr), trackText(tr, { req: false, extra }), playButtons(tr, true));
}
/** "Add" and "Play now" buttons (plus extra buttons) for anything with a url. */
function playButtons(tr, labelled, ...more) {
  const add = el('button', { class: labelled ? 'btn soft sm' : 'icon-btn sm', type: 'button', title: t('add'), 'aria-label': `${t('add')}: ${tr.title}` },
    icon('plus'), labelled && el('span', { class: 'lbl', text: t('add') }));
  const now = el('button', { class: 'icon-btn sm manage-only', type: 'button', title: t('playNow'), 'aria-label': `${t('playNow')}: ${tr.title}` }, icon('play'));
  add.addEventListener('click', () => addTrack(add, tr, false));
  now.addEventListener('click', () => addTrack(now, tr, true));
  return el('div', { class: 'acts' }, add, now, ...more);
}
async function addTrack(btn, tr, now) {
  await busy(btn, async () => {
    const r = await act(() => api('POST', B('/play'), { query: tr.url, now }), r => addedMsg(r, now ? t('playNow') : t('added')));
    // A short tick on the row (the toast says the rest); a lasting one stuck on lists that rarely redraw.
    const li = btn.closest('li');
    if (r && li) { li.classList.add('done'); setTimeout(() => li.classList.remove('done'), 2500); }
  });
}

/** Title (linked), channel · duration · requester · extra nodes. */
function trackText(tr, { req = true, extra = [] } = {}) {
  const href = safeUrl(tr.url);
  const title = el(href ? 'a' : 'span', { class: 'tt', text: tr.title, title: tr.title, href, target: href && '_blank', rel: href && 'noopener noreferrer' });
  const meta = el('span', { class: 'tm' }, srcBadge(tr), el('span', { text: tr.channel }),
    el('span', { class: tr.isLive ? 'badge live sm' : '', text: tr.isLive ? t('live') : fmt(tr.duration) }), ...extra);
  if (req && tr.requestedBy) meta.append(el('span', { class: 'req' }, icon('user', 'ic sm'), document.createTextNode(tr.requestedBy)));
  return el('div', { class: 'tx' }, title, meta);
}

/** A radio station (playing, in the queue or the history). */
const isStation = tr => !!tr && !!tr.isLive && String(tr.id || '').startsWith('radio:');
/** "📻" for a station, the site's name for a song from elsewhere, nothing for YouTube. */
function srcBadge(tr) {
  if (!tr.source) return null;
  if (isStation(tr)) return el('span', { class: 'badge src sm', text: '📻' });
  let host = '';
  try { host = new URL(tr.url).hostname.replace(/^(www|m|on|open)\./, ''); } catch { }
  return host ? el('span', { class: 'badge src sm', text: host }) : null;
}

/* ---------------- library ---------------- */
const LIB_PAGE = 100;
let libItems = [], libShown = 0, libSeq = 0, libKey = '';
const libBox = $('lib-box');

function fmtBytes(n) {
  const u = ['B', 'KB', 'MB', 'GB', 'TB']; let i = 0;
  while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
  return `${n.toLocaleString(locale(), { maximumFractionDigits: n < 10 && i > 1 ? 1 : 0 })} ${u[i]}`;
}
/** Count, usage bar and hints come straight from state.library; the list reloads when it changed. */
function renderLib() {
  const L = S.library;
  libBox.hidden = !L;
  if (!L) return;
  $('lib-sum').textContent = `(${L.count})`;
  const limited = L.limitBytes > 0, pct = limited ? Math.min(100, L.usedBytes / L.limitBytes * 100) : 0;
  $('lib-usage').textContent = limited ? t('usage', fmtBytes(L.usedBytes), fmtBytes(L.limitBytes)) : fmtBytes(L.usedBytes);
  $('lib-meter').hidden = !limited;
  $('lib-meter').firstElementChild.style.width = pct + '%';
  $('lib-meter').classList.toggle('full', pct >= 90);
  $('lib-off').hidden = L.enabled;
  const key = `${L.count}|${L.usedBytes}|${L.plays}`;   // plays: the counts and the order change
  if (key !== libKey) { libKey = key; if (libBox.open) reloadLib(); }
}

async function loadLib() {
  const seq = ++libSeq, q = $('lib-q').value.trim();
  const r = await act(() => api('GET', '/api/library?q=' + encodeURIComponent(q)));
  if (!r || seq !== libSeq) return;
  libItems = r.items; libShown = 0;
  $('lib-list').replaceChildren();
  renderLibPage();
  $('lib-empty').hidden = libItems.length > 0;
  $('lib-empty').textContent = t(q ? 'libNoMatch' : 'libEmpty');
  $('lib-capped').hidden = !!q || libItems.length >= r.count;   // the API returns at most 500 songs
}
const reloadLib = debounce(loadLib, 300);

/** Renders the next page of rows; keeps the DOM small with big libraries. */
function renderLibPage() {
  const frag = document.createDocumentFragment();
  for (const it of libItems.slice(libShown, libShown + LIB_PAGE)) frag.append(libRow(it));
  libShown = Math.min(libItems.length, libShown + LIB_PAGE);
  $('lib-list').append(frag);
  $('lib-more').hidden = libShown >= libItems.length;
}
function libRow(it) {
  const del = el('button', { class: 'icon-btn sm del admin-only', type: 'button', title: t('delete'), 'aria-label': `${t('delete')}: ${it.title}` }, icon('trash'));
  const li = el('li', { class: 'track' }, thumb(it),
    trackText(it, { req: false, extra: [el('span', { text: t('plays', it.plays) }), el('span', { text: fmtBytes(it.size) })] }),
    playButtons(it, false, starButton(it), del));
  del.addEventListener('click', async () => {
    if (!(await confirmBox(t('confirmLibDelete', it.title)))) return;
    busy(del, async () => {
      const ok = await act(() => api('DELETE', '/api/library/' + encodeURIComponent(it.id)).then(() => true), `${t('deleted')}: ${it.title}`);
      if (ok) { li.remove(); libItems.splice(libItems.indexOf(it), 1); libShown--; }
    });
  });
  return li;
}

libBox.open = store.get('panda.libOpen') !== '0';
libBox.addEventListener('toggle', () => { store.set('panda.libOpen', libBox.open ? '1' : '0'); if (libBox.open && S) loadLib(); });
$('lib-q').addEventListener('input', reloadLib);
$('lib-more').addEventListener('click', renderLibPage);

/* ---------------- queue ---------------- */
let lastQueueSig = '', lastHistorySig = '', dragFrom = -1;
const sig = list => JSON.stringify(list.map(x => [x.id, x.requestedBy]));

function renderQueue() {
  const q = S.player.queue;
  const total = q.reduce((s, x) => s + (x.duration || 0), 0);
  $('queue-sum').textContent = q.length ? `· ${t('songs', q.length)} · ${fmt(total)}${q.some(x => x.isLive) ? '+' : ''}` : '';
  $('queue-empty').hidden = q.length > 0;
  $('btn-clear').hidden = q.length === 0;
  if (dragFrom >= 0) return;                                // don't rebuild under the user's finger
  const s = sig(q);
  if (s === lastQueueSig) return;
  lastQueueSig = s;
  const ol = $('queue');
  const focusKey = document.activeElement?.dataset?.key;    // keep keyboard focus after reorder
  ol.replaceChildren(...q.map((tr, i) => queueItem(tr, i, q.length)));
  if (focusKey) ol.querySelector(`[data-key="${CSS.escape(focusKey)}"]`)?.focus();
}

function queueItem(tr, i, n) {
  const key = tr.id + '|' + tr.requestedBy;
  const btn = (name, label, fn, dis) => {
    const b = el('button', { class: 'icon-btn sm', type: 'button', title: label, 'aria-label': `${label}: ${tr.title}`, disabled: dis, 'data-key': `${name}:${key}` }, icon(name));
    b.addEventListener('click', fn); return b;
  };
  const li = el('li', { class: 'track', draggable: canManage() ? 'true' : null },
    el('span', { class: 'grip manage-only', 'aria-hidden': 'true' }, icon('grip')),
    el('span', { class: 'num', text: i + 1 }),
    thumb(tr), trackText(tr),
    el('div', { class: 'acts manage-only' },
      btn('up', t('moveUp'), () => move(i, i - 1), i === 0),
      btn('down', t('moveDown'), () => move(i, i + 1), i === n - 1),
      btn('x', t('remove'), () => remove(i, tr.id))));
  li.dataset.index = i;
  li.addEventListener('dragstart', e => { dragFrom = i; li.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(i)); });
  li.addEventListener('dragend', () => { dragFrom = -1; li.classList.remove('dragging'); clearDropMarks(); renderQueue(); });
  li.addEventListener('dragover', e => {
    if (dragFrom < 0) return;
    e.preventDefault(); clearDropMarks();
    if (i !== dragFrom) li.classList.add(i < dragFrom ? 'drop-before' : 'drop-after');
  });
  li.addEventListener('drop', e => { e.preventDefault(); const from = dragFrom; dragFrom = -1; clearDropMarks(); if (from >= 0 && from !== i) move(from, i); });
  return li;
}
function clearDropMarks() { document.querySelectorAll('.drop-before,.drop-after').forEach(x => x.classList.remove('drop-before', 'drop-after')); }

function move(from, to) {
  const q = S.player.queue;
  if (to < 0 || to >= q.length) return;
  const id = q[from].id;
  q.splice(to, 0, q.splice(from, 1)[0]); renderQueue();   // optimistic
  queueEdit(() => api('POST', B('/queue/move'), { from, to, id }));
}
function remove(i, id) {
  S.player.queue.splice(i, 1); renderQueue();              // optimistic
  queueEdit(() => api('DELETE', B(`/queue/${i}?id=${encodeURIComponent(id)}`)));
}
/** The server refuses (409) when the queue moved on in the meantime; then show its real state. */
async function queueEdit(fn) {
  try { await fn(); }
  catch (e) {
    if (e.status !== 409 && e.status !== 401) toast(errText(e), 'err');
    resync();   // the queue changed meanwhile (409) or the edit failed: show what is really there
  }
}
/** Takes the server's state again, after an optimistic change it didn't accept. */
async function resync() { const s = await api('GET', B('/state')).catch(() => null); if (s) setState(s); }

/* ---------------- history ---------------- */
/** "Today 21:14", "Yesterday 23:02", "10 Oct 18:30" (+ year when not this year), in the viewer's time zone. */
function playedAt(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return '';
  const time = d.toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' });
  const day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const days = Math.round((day(new Date()) - day(d)) / 86400000);
  if (days === 0) return `${t('today')} ${time}`;
  if (days === 1) return `${t('yesterday')} ${time}`;
  const sameYear = d.getFullYear() === new Date().getFullYear();
  return `${d.toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: sameYear ? undefined : 'numeric' })} ${time}`;
}

function renderHistory() {
  const h = S.player.history;
  $('history-sum').textContent = h.length ? `(${h.length})` : '';
  $('history-empty').hidden = h.length > 0;
  // The date is part of the signature so "Today" turns into "Yesterday" after midnight.
  const s = new Date().toDateString() + JSON.stringify(h.map(x => [x.id, x.requestedBy, x.playedAt]));
  if (s === lastHistorySig) return;
  if (lastHistorySig) reloadStats();   // a song finished
  lastHistorySig = s;
  $('history').replaceChildren(...h.map(tr => {
    const b = el('button', { class: 'icon-btn sm', type: 'button', title: t('addAgain'), 'aria-label': `${t('addAgain')}: ${tr.title}` }, icon('plus'));
    b.addEventListener('click', () => busy(b, () => act(() => api('POST', B('/play'), { query: tr.url }), r => `${t('added')}: ${r.title}`)));
    const when = el('span', { class: 'when', title: new Date(tr.playedAt).toLocaleString(locale()) }, icon('clock', 'ic sm'), document.createTextNode(playedAt(tr.playedAt)));
    return el('li', { class: 'track' }, thumb(tr), trackText(tr, { extra: [when] }), el('div', { class: 'acts' }, starButton(tr), b));
  }));
}

/* ---------------- settings ---------------- */
let settings = null, pwTouched = {};
// The bot the sheet was opened for: saving, reconnecting and removing go to it, even if the panel
// meanwhile switched to another bot (say, because another admin removed this one).
let settingsBot = '';
const SB = path => `/api/bots/${encodeURIComponent(settingsBot)}${path}`;
const F = () => $('set-form').elements;

/** Settings of the bot shown in the panel (plus the shared ones). Others only get their password. */
async function openSettings(pane = store.get('panda.setPane')) {
  if (!$('settings').open) $('settings').showModal();
  $('set-find').value = ''; findSettings();
  $('settings').classList.remove('find-open');
  showPane(pane);
  updatePwRules();
  $('set-bot').textContent = canManage() ? botName() : '';
  const v = api('GET', '/api/version').then(v => { $('version').textContent = 'v' + v.version; }).catch(() => {});
  if (canManage()) {
    settingsBot = botId; settings = null; perm = null; tsPeople = null;   // nothing to save until this bot's settings are in
    const s = await act(() => api('GET', SB('/settings')));
    if (s && settingsBot === botId) fillSettings(s);
  }
  if (isAdmin()) {
    loadUsers();
    loadKeys();
  }
  await v;
}
$('open-settings').addEventListener('click', () => openSettings());

/* What a new password needs, under the field, ticked off while it's typed. PW_MIN is what the server checks
   (PanelApi: password-too-short). */
const PW_MIN = 12;
const pwRuleUpdates = [];
const updatePwRules = () => { for (const f of pwRuleUpdates) f(); };
function pwRules(input) {
  const list = el('ul', { class: 'pw-rules', 'aria-live': 'polite' });
  const rule = (ok, text) => el('li', { class: ok ? 'ok' : null }, icon(ok ? 'check' : 'dot', 'ic sm'), el('span', { text }));
  const update = () => list.replaceChildren(rule(input.value.length >= PW_MIN, t('pwRuleLen', PW_MIN)));
  input.addEventListener('input', update);
  (input.closest('.row2') || input.closest('label')).after(list);
  pwRuleUpdates.push(update);
  update();
}
pwRules($('pw-form').elements.new);
pwRules($('user-form').elements.password);
pwRules($('owner-pw'));

/* The settings show one section at a time, picked in the side menu (the last one comes back next time).
   A section is every element in the settings with its data-pane; the menu shows only what the role may see. */
const SHARED_PANES = new Set(['sources', 'youtube', 'library', 'users']);
// A menu item the role may see. Not offsetParent: on a phone the whole row is hidden while searching or editing.
const navShown = b => !b.hidden && getComputedStyle(b).display !== 'none';
function showPane(name) {
  const items = [...$('set-nav').querySelectorAll('[data-pane]')];
  const shown = items.filter(navShown);
  const item = shown.find(b => b.dataset.pane === name) || shown[0];
  if (!item) return;
  const pane = item.dataset.pane;
  for (const b of items) { if (b === item) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }
  for (const e of $('set-body').querySelectorAll('[data-pane]')) e.classList.toggle('pane-off', e.dataset.pane !== pane);
  // Save belongs to the bot's settings form; Reconnect only to the bot's own sections.
  $('set-actions').classList.toggle('pane-off', !$('set-form').querySelector(`[data-pane="${pane}"]`));
  $('set-reconnect').classList.toggle('pane-off', SHARED_PANES.has(pane));
  $('set-body').scrollTop = 0;
  // On a phone the menu is a row of tabs: the picked one scrolls into sight.
  if (item.offsetParent !== null) item.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  if (name !== pane || store.get('panda.setPane') !== pane) store.set('panda.setPane', pane);
}
$('set-nav').addEventListener('click', e => {
  const b = e.target.closest('[data-pane]');
  if (b) { showPane(b.dataset.pane); b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
});
/* Changed but not saved yet: compared with the settings as last loaded or saved, so a value set back by hand is no
   change. Said next to the title; on a phone, Discard and Save take the place of the tabs until it's saved or discarded.
   Inputs that don't save with the form (the command filter, the avatar upload, the schedule draft) don't count. */
let settingsDirty = false, dirtyCount = 0, savedForm = null, closingSettings = false;
function formState() {
  const st = {};
  for (const e of $('set-form').elements) {
    if (!e.name || e.closest('#cmd-filter, #avatar-file, .sch-add')) continue;
    st[e.name] = e.type === 'checkbox' ? e.checked : e.value;
  }
  // Edited outside the fields: people and command levels, the schedule, AFK's groups, SponsorBlock's parts.
  st.$perm = JSON.stringify(perm); st.$sched = JSON.stringify(sched); st.$afk = JSON.stringify(afkExempt);
  st.$sb = [...$('sb-cats').querySelectorAll('input:checked')].map(x => x.value).join();
  return st;
}
function markDirty() {
  const now = settings && savedForm ? formState() : null;
  dirtyCount = now ? Object.keys(now).filter(k => now[k] !== savedForm[k]).length : 0;
  settingsDirty = dirtyCount > 0;
  $('set-dirty').hidden = !settingsDirty;
  $('settings').classList.toggle('dirty', settingsDirty);
}
/** What's in the form now is the saved state (after loading, saving or discarding). */
const keepAsSaved = () => { savedForm = settings ? formState() : null; markDirty(); };

/* Closing with unsaved changes asks: save and close, discard and close, or keep editing (Esc = keep editing). */
async function tryCloseSettings() {
  if (closingSettings) return;
  if (!settingsDirty) { $('settings').close(); return; }
  closingSettings = true;
  try {
    const d = $('unsaved');
    $('unsaved-msg').textContent = t('unsavedBody', dirtyCount);
    d.returnValue = '';
    d.showModal();
    const choice = await new Promise(res => d.addEventListener('close', () => res(d.returnValue), { once: true }));
    if (choice === 'save') { if (await saveSettings()) $('settings').close(); }
    else if (choice === 'discard') { discardSettings(); $('settings').close(); }
  } finally { closingSettings = false; }
}
/** Back to the saved settings. */
function discardSettings() {
  if (!settings || !settingsDirty) return;
  const n = dirtyCount;
  schedFor = null;   // the schedule comes back from the saved settings too
  fillSettings(settings);
  toast(t('discarded', n));
}
$('set-discard').addEventListener('click', discardSettings);
for (const ev of ['input', 'change']) $('set-form').addEventListener(ev, e => {
  if (!settings || e.target.closest('#cmd-filter, #avatar-file, .sch-add')) return;
  markDirty();
});
// A close event can arrive after the settings were opened again (a busy page): then there's nothing to reset.
$('settings').addEventListener('close', () => { if (!$('settings').open) { savedForm = null; markDirty(); } });
$('settings').addEventListener('cancel', e => {
  if (!settingsDirty) return;
  e.preventDefault();
  tryCloseSettings();
});

/* ---------------- panel users (admins) ---------------- */
async function loadUsers() {
  const list = await act(() => api('GET', '/api/users'));
  if (!list) return;
  // Bot owners' ids, offered in a bot's Owner field.
  $('owner-list').replaceChildren(...list.filter(u => u.role === 'owner' && u.uid).map(u => el('option', { value: u.uid, label: u.name })));
  $('user-list').replaceChildren(...list.map(u => {
    const self = u.name.toLowerCase() === me.name.toLowerCase();
    const role = el('select', { 'aria-label': `${t('role')}: ${u.name}` },
      el('option', { value: 'admin', text: t('roleAdmin') }), el('option', { value: 'dj', text: t('roleDj') }),
      // A bot owner's account comes from TeamSpeak (!panel); it can only be made admin or dj here.
      u.role === 'owner' && el('option', { value: 'owner', text: t('roleOwner'), disabled: '' }));
    role.value = u.role;
    role.addEventListener('change', async () => {
      const ok = await act(() => api('PUT', '/api/users/' + encodeURIComponent(u.name), { role: role.value }).then(() => true), t('roleChanged'));
      if (!ok) role.value = u.role; else u.role = role.value;
      if (ok && self) loadBot().catch(() => {});   // demoted yourself: the page follows
    });
    const pw = el('button', { class: 'icon-btn sm', type: 'button', title: t('resetPw'), 'aria-label': `${t('resetPw')}: ${u.name}` }, icon('key'));
    pw.addEventListener('click', async () => {
      const v = await promptBox(t('resetPwFor', u.name));
      if (v == null) return;
      if (v.length < PW_MIN) return toast(t('err.password-too-short'), 'err');
      await act(() => api('PUT', '/api/users/' + encodeURIComponent(u.name), { password: v }), t('pwReset'));
    });
    const del = el('button', { class: 'icon-btn sm del', type: 'button', title: t('delete'), 'aria-label': `${t('delete')}: ${u.name}`, disabled: self }, icon('trash'));
    del.addEventListener('click', async () => {
      if (!(await confirmBox(t('confirmUserRemove', u.name)))) return;
      const ok = await act(() => api('DELETE', '/api/users/' + encodeURIComponent(u.name)).then(() => true), t('userRemoved'));
      if (ok) loadUsers();
    });
    return el('li', {}, el('span', { class: 'nm', text: u.name, title: u.uid || null }, self && el('span', { class: 'you', text: ' ' + t('you') })), role, pw, del);
  }));
}
async function loadKeys() {
  const list = await act(() => api('GET', '/api/apikeys'));
  if (!list) return;
  $('key-list').replaceChildren(...list.map(k => {
    const del = el('button', { class: 'btn ghost sm danger', type: 'button' }, el('span', { text: t('revoke') }));
    del.addEventListener('click', async () => {
      if (!(await confirmBox(t('confirmKeyRevoke', k.name)))) return;
      const ok = await act(() => api('DELETE', '/api/apikeys/' + encodeURIComponent(k.id)).then(() => true), t('keyRevoked'));
      if (ok) loadKeys();
    });
    return el('li', {}, el('span', { class: 'nm', text: k.name }),
      el('span', { class: 'when', text: k.lastUsed ? t('keyUsed', playedAt(k.lastUsed)) : t('keyNever') }),
      el('span', { class: 'chip', text: t(k.role === 'admin' ? 'roleAdmin' : 'roleDj') }), del);
  }));
}
$('key-form').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target.elements;
  await busy(e.submitter || e.target.querySelector('[type=submit]'), async () => {
    const k = await act(() => api('POST', '/api/apikeys', { name: f.name.value.trim(), role: f.role.value }), t('keyMade'));
    if (!k) return;
    e.target.reset();
    $('key-secret').textContent = k.secret;
    $('key-new').hidden = false;
    loadKeys();
  });
});
$('key-copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('key-secret').textContent); toast(t('copied')); }
  catch { getSelection().selectAllChildren($('key-secret')); }
});

function showUserUid() { document.querySelectorAll('.js-user-uid').forEach(x => { x.hidden = $('user-form').elements.role.value !== 'owner'; }); }
$('user-form').elements.role.addEventListener('change', showUserUid);
$('user-form').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target.elements;
  await busy(e.submitter || e.target.querySelector('[type=submit]'), async () => {
    const ok = await act(() => api('POST', '/api/users', { name: f.name.value.trim(), password: f.password.value, role: f.role.value, uid: f.uid.value.trim() }).then(() => true), t('userAdded'));
    if (ok) { e.target.reset(); updatePwRules(); showUserUid(); loadUsers(); }
  });
});

$('bot-remove').addEventListener('click', async e => {
  const btn = e.currentTarget, name = settings?.nickname || botName();
  if (!(await confirmBox(t('confirmBotRemove', name)))) return;
  busy(btn, async () => {
    const ok = await act(() => api('DELETE', SB('')).then(() => true), `${t('botRemoved')}: ${name}`);
    if (!ok) return;
    $('settings').close();
    stopStream(); lastQueueSig = lastHistorySig = ''; shownTrackId = null;
    await act(pickBot);
    recover();
  });
});
// Typed passwords and cookies don't stay in the form for the next opening (or the next user).
$('settings').addEventListener('close', () => {
  if ($('settings').open) return;   // opened again already
  const pw = $('pw-form').elements;
  pw.current.value = pw.new.value = '';
  $('user-form').reset();
  $('cookie-text').value = '';
  // A new API key is shown once.
  $('key-secret').textContent = ''; $('key-new').hidden = true; $('key-form').reset();
  if ($('picker').open) $('picker').close();
  perm = null; tsPeople = null;
});
$('settings').addEventListener('click', e => {
  if (e.target === $('settings') || e.target.closest('[data-close]')) tryCloseSettings();   // backdrop / close button
});

// The name's format only matters when the song goes into the name.
function showNickSong() {
  const on = F().songInNickname.checked;
  for (const e of document.querySelectorAll('.js-nick-song')) e.hidden = !on;
}

// Server tools: AFK move. The exempt groups are picked from the server's groups (when the bot is connected).
let afkExempt = [];
function fillAfk(s) {
  const a = s.afk || {}, f = F();
  f.afkEnabled.checked = !!a.enabled; f.afkChannel.value = a.channel || ''; f.afkMinutes.value = a.minutes ?? 15;
  f.afkAway.checked = a.away !== false; f.afkMuted.checked = a.muted !== false; f.afkIdle.checked = a.idle === true; f.afkMoveBack.checked = a.moveBack !== false;
  afkExempt = [...(a.exemptGroups || [])];
  showAfk(); renderAfkGroups();
}
function showAfk() { document.querySelector('.js-afk').hidden = !F().afkEnabled.checked; }
function renderAfkGroups() {
  const groups = tsPeople?.groups || [];
  // Groups picked before but not on the server (now): still listed, by number.
  const all = [...groups, ...afkExempt.filter(id => !groups.some(g => g.id === id)).map(id => ({ id, name: `#${id}` }))];
  $('afk-groups').replaceChildren(...(all.length ? all.map(g => {
    const box = el('input', { type: 'checkbox' });
    box.checked = afkExempt.includes(g.id);
    box.addEventListener('change', () => { afkExempt = box.checked ? [...afkExempt, g.id] : afkExempt.filter(x => x !== g.id); });
    return el('label', { class: 'check' }, box, el('span', { text: g.name }));
  }) : [el('p', { class: 'empty', text: t('pickOffline') })]));
}

function fillSettings(s) {
  try { fillForm(s); } finally { keepAsSaved(); }
}
function fillForm(s) {
  settings = s; pwTouched = {};
  $('set-bot').textContent = s.nickname;
  const f = F();
  f.description.value = s.description ?? '';
  // A bot's owner changes only its name and description; the rest of the form is the admins'.
  if (!isAdmin()) { f.nickname.value = s.nickname ?? ''; return; }
  loadAvatar();
  for (const k of ['serverAddress', 'channel', 'nickname', 'commandPrefix', 'language', 'maxQueueLength', 'maxDurationMinutes', 'maxSongsPerUser', 'leaveWhenEmpty', 'songChannel', 'songChannelFormat', 'songChannelIdle', 'songNicknameFormat']) f[k].value = s[k] ?? '';
  f.announce.checked = !!s.announce; f.confirmCommands.checked = s.confirmCommands !== false; f.voteSkip.checked = !!s.voteSkip;
  f.showSongInDescription.checked = !!s.showSongInDescription;
  f.songInNickname.checked = !!s.songInNickname;
  fillAfk(s);
  showNickSong();
  f.everyoneCanUse.checked = s.everyoneCanUse !== false; f.onlyFromChannel.checked = !!s.onlyFromChannel;
  f.othersSongs.value = s.othersSongs || 'everyone';
  fillPerm(s);
  fillSchedule(s);
  f.publicPage.checked = !!s.publicPage;
  f.botOwners.checked = !!s.botOwners;
  f.owner.value = s.owner || '';
  $('owner-hint').textContent = s.owner ? t('ownerHintName', s.ownerName || s.owner) : t('ownerHintNone');
  f.libraryEnabled.checked = !!s.libraryEnabled; f.normalizeVolume.checked = !!s.normalizeVolume;
  // Another value from config.json shows as the nearest choice.
  f.targetLufs.value = [-18, -14, -11].reduce((a, b) => Math.abs(b - s.targetLufs) < Math.abs(a - s.targetLufs) ? b : a, -14);
  f.targetLufs.disabled = !s.normalizeVolume;
  f.libraryMaxGb.value = Math.round((s.libraryMaxSizeMb || 0) / 1024 * 100) / 100;
  for (const k of ['serverPassword', 'channelPassword']) {
    const has = s['has' + k[0].toUpperCase() + k.slice(1)];
    f[k].value = ''; f[k].disabled = false; f[k].placeholder = has ? t('unchanged') : '';
    f[k + 'Remove'].checked = false;
    f[k + 'Remove'].closest('label').hidden = !has;
  }
  const so = s.sources || {}, yt = s.youTube || {};
  f.srcSearch.value = so.search || 'youtube'; f.srcFallback.checked = so.fallback !== false;
  f.srcYouTubeMusic.checked = so.youTubeMusic !== false; f.srcSoundCloud.checked = so.soundCloud !== false;
  f.srcSites.checked = so.sites !== false; f.srcServices.checked = so.services !== false; f.srcPages.checked = so.pages !== false;
  f.srcRadio.checked = so.radio !== false; f.srcRadioNames.checked = so.radioNames !== false; f.srcLocal.checked = !!so.localLinks;
  f.ytQuality.value = yt.quality || 'best'; f.ytSearchResults.value = yt.searchResults ?? 5;
  f.ytHideLive.checked = !!yt.hideLive; f.ytHideShort.checked = !!yt.hideShort; f.ytSponsorBlock.checked = !!yt.sponsorBlock;
  f.ytPlayAttempts.value = yt.playAttempts ?? 3; f.ytRetryClients.value = yt.retryPlayerClients ?? '';
  f.ytNoRepeat.value = yt.autoplayNoRepeat ?? 30; f.ytSameArtist.checked = yt.autoplaySameArtist !== false;
  renderSbCats(yt.sponsorBlockCategories || []);
  srcWarn();
  renderCookieStatus(s.hasCookies);
}
function renderCookieStatus(on) {
  const c = $('cookie-status');
  c.textContent = t(on ? 'cookiesOn' : 'cookiesOff'); c.classList.toggle('on', !!on);
  $('cookie-remove').hidden = !on;
}
for (const k of ['serverPassword', 'channelPassword']) {
  F()[k].addEventListener('input', () => { pwTouched[k] = true; });
  F()[k + 'Remove'].addEventListener('change', e => { F()[k].disabled = e.target.checked; if (e.target.checked) F()[k].value = ''; });
}
const SB_CATS = ['music_offtopic', 'sponsor', 'selfpromo', 'intro', 'outro'];
function renderSbCats(on) {
  $('sb-cats').replaceChildren(...SB_CATS.map(c => el('label', { class: 'check' },
    el('input', { type: 'checkbox', value: c, checked: on.includes(c) }), el('span', { 'data-i18n': 'sb.' + c, text: t('sb.' + c) }))));
  sbEnable();
}
function sbEnable() { for (const i of $('sb-cats').querySelectorAll('input')) i.disabled = !F().ytSponsorBlock.checked; }
F().ytSponsorBlock.addEventListener('change', sbEnable);
F().songInNickname.addEventListener('change', showNickSong);
F().afkEnabled.addEventListener('change', showAfk);
F().normalizeVolume.addEventListener('change', e => { F().targetLufs.disabled = !e.target.checked; });
// Searching SoundCloud first: its songs aren't saved and autoplay can't follow them.
function srcWarn() { $('src-warn').hidden = F().srcSearch.value !== 'soundcloud'; }
F().srcSearch.addEventListener('change', srcWarn);

/** Password fields: null = keep, "" = remove (only via the checkbox), otherwise the new value. */
function pwValue(k) {
  const f = F();
  if (f[k + 'Remove'].checked) return '';
  return pwTouched[k] && f[k].value ? f[k].value : null;
}

$('set-form').addEventListener('submit', e => { e.preventDefault(); saveSettings(); });
/** Saves the form; true when it was saved. */
async function saveSettings() {
  const form = $('set-form'), f = form.elements;
  if (!settings) return false;
  const saveAs = (body, reconnects) => busy($('set-save'), async () => {
    const s = await act(() => api('PUT', SB('/settings'), body), t(reconnects ? 'reconnecting' : 'saved'));
    if (s) fillSettings(s);
    return !!s;
  });
  if (!isAdmin()) {
    if (!f.nickname.checkValidity()) { showPane('name'); f.nickname.reportValidity(); toast(t('invalid'), 'err'); return false; }
    const body = { nickname: f.nickname.value.trim(), description: f.description.value.trim() };
    return !!(await saveAs(body, body.nickname !== settings.nickname));
  }
  const gb = +f.libraryMaxGb.value;
  f.libraryMaxGb.setCustomValidity(gb === 0 || gb >= 0.1 ? '' : t('sLibMaxBad'));
  if (!form.checkValidity()) {
    const bad = form.querySelector(':invalid');
    if (bad) {
      if ($('settings').classList.contains('searching')) { $('set-find').value = ''; findSettings(); }
      $('settings').classList.remove('find-open');
      const pane = bad.closest('[data-pane]')?.dataset.pane;
      if (pane) showPane(pane);
      bad.reportValidity();
    } else form.reportValidity();
    toast(t('invalid'), 'err');
    return false;
  }
  const body = {
    ...settings,
    serverAddress: f.serverAddress.value.trim(), serverPassword: pwValue('serverPassword'),
    channel: f.channel.value.trim(), channelPassword: pwValue('channelPassword'),
    nickname: f.nickname.value.trim(), description: f.description.value.trim(), commandPrefix: f.commandPrefix.value.trim(), language: f.language.value,
    announce: f.announce.checked, confirmCommands: f.confirmCommands.checked, voteSkip: f.voteSkip.checked, showSongInDescription: f.showSongInDescription.checked, songInNickname: f.songInNickname.checked, songNicknameFormat: f.songNicknameFormat.value.trim(),
    maxQueueLength: +f.maxQueueLength.value, maxDurationMinutes: +f.maxDurationMinutes.value, maxSongsPerUser: +f.maxSongsPerUser.value, leaveWhenEmpty: +f.leaveWhenEmpty.value,
    songChannel: f.songChannel.value.trim(), songChannelFormat: f.songChannelFormat.value.trim(), songChannelIdle: f.songChannelIdle.value.trim(),
    everyoneCanUse: f.everyoneCanUse.checked, onlyFromChannel: f.onlyFromChannel.checked, othersSongs: f.othersSongs.value,
    members: perm.members, memberGroups: perm.memberGroups, admins: perm.admins, adminGroups: perm.adminGroups, djs: perm.djs, djGroups: perm.djGroups, blocked: perm.blocked,
    commandLevels: perm.commandLevels,
    schedule: sched, publicPage: f.publicPage.checked, botOwners: f.botOwners.checked, owner: f.owner.value.trim(),
    afk: { enabled: f.afkEnabled.checked, channel: f.afkChannel.value.trim(), minutes: +f.afkMinutes.value, away: f.afkAway.checked,
      muted: f.afkMuted.checked, idle: f.afkIdle.checked, moveBack: f.afkMoveBack.checked, exemptGroups: [...afkExempt] },
    libraryEnabled: f.libraryEnabled.checked, libraryMaxSizeMb: Math.round(gb * 1024), normalizeVolume: f.normalizeVolume.checked, targetLufs: +f.targetLufs.value,
    sources: {
      search: f.srcSearch.value, fallback: f.srcFallback.checked, youTubeMusic: f.srcYouTubeMusic.checked, soundCloud: f.srcSoundCloud.checked,
      sites: f.srcSites.checked, services: f.srcServices.checked, pages: f.srcPages.checked, radio: f.srcRadio.checked, radioNames: f.srcRadioNames.checked, localLinks: f.srcLocal.checked,
    },
    youTube: {
      quality: f.ytQuality.value, searchResults: +f.ytSearchResults.value, hideLive: f.ytHideLive.checked, hideShort: f.ytHideShort.checked,
      sponsorBlock: f.ytSponsorBlock.checked, sponsorBlockCategories: [...$('sb-cats').querySelectorAll('input:checked')].map(x => x.value),
      playAttempts: +f.ytPlayAttempts.value, retryPlayerClients: f.ytRetryClients.value.trim(),
      autoplayNoRepeat: +f.ytNoRepeat.value, autoplaySameArtist: f.ytSameArtist.checked,
    },
  };
  const old = settings;
  const reconnects = body.serverAddress !== old.serverAddress || body.channel !== old.channel || body.nickname !== old.nickname ||
    body.serverPassword !== null || body.channelPassword !== null;
  return !!(await saveAs(body, reconnects));
}
const reconnectBot = e => busy(e.currentTarget, () => act(() => api('POST', SB('/reconnect')), t('reconnectSent')));
$('set-reconnect').addEventListener('click', reconnectBot);
$('set-reconnect-phone').addEventListener('click', reconnectBot);

/* ---------------- the bot's picture ---------------- */
let avatarUrl = null;
async function loadAvatar() {
  const bot = settingsBot;
  const r = await fetch(SB('/avatar'), { cache: 'no-store' }).catch(() => null);
  if (!r || !r.ok || bot !== settingsBot) return;
  const blob = await r.blob();
  if (avatarUrl) URL.revokeObjectURL(avatarUrl);
  avatarUrl = URL.createObjectURL(blob);
  $('avatar-img').src = avatarUrl;
  $('avatar-reset').hidden = r.headers.get('X-Avatar') !== 'custom';
}

// Pictures are made at most 256 px and small (TeamSpeak servers often allow little); a small GIF stays as it is (it may move).
async function shrinkAvatar(file) {
  if (file.type === 'image/gif' && file.size <= 200 * 1024) return file;
  const img = await createImageBitmap(file);
  const scale = Math.min(1, 256 / Math.max(img.width, img.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(img.width * scale));
  canvas.height = Math.max(1, Math.round(img.height * scale));
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
  const png = await new Promise(res => canvas.toBlob(res, 'image/png'));
  if (png && png.size <= 150 * 1024) return png;
  return await new Promise(res => canvas.toBlob(res, 'image/jpeg', 0.88));
}

function avatarDone(r, saved) {
  if (r.applied) toast(saved);
  else if (r.offline) toast(t('avatarOffline'));
  else toast(t('avatarFailed') + (r.error || ''), 'err');
  loadAvatar();
}

$('avatar-file').addEventListener('change', async e => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  let blob;
  try { blob = await shrinkAvatar(file); } catch { return toast(t('err.bad-image'), 'err'); }
  e.target.disabled = true;
  const r = await fetch(SB('/avatar'), { method: 'PUT', body: blob, headers: { 'Content-Type': blob.type || 'application/octet-stream' } }).catch(() => null);
  e.target.disabled = false;
  if (!r || !r.ok) {
    const code = r ? (await r.json().catch(() => ({}))).error : null;
    return toast(code && I18N.en['err.' + code] ? t('err.' + code) : t('netError'), 'err');
  }
  avatarDone(await r.json(), t('avatarSaved'));
});
$('avatar-reset').addEventListener('click', e => busy(e.currentTarget, async () => {
  try { avatarDone(await api('DELETE', SB('/avatar')), t('avatarBack')); }
  catch (err) { toast(errText(err), 'err'); }
}));

/* ---------------- backup ---------------- */
$('restore-file').addEventListener('change', async e => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file || !(await confirmBox(t('backupConfirm')))) return;
  const r = await fetch('api/restore', { method: 'POST', body: file, headers: { 'Content-Type': 'application/zip' } }).catch(() => null);
  if (!r || !r.ok) {
    const code = r ? (await r.json().catch(() => ({}))).error : null;
    return toast(code && I18N.en['err.' + code] ? t('err.' + code) : t('netError'), 'err');
  }
  toast(t('backupDone'));
  // Panda restarts: wait for it, then load the panel again (the restored users may differ).
  for (let i = 0; i < 60; i++) {
    await new Promise(res => setTimeout(res, 2000));
    if (await fetch('api/me', { cache: 'no-store' }).then(x => x.ok || x.status === 401).catch(() => false)) { location.reload(); return; }
  }
  toast(t('backupStart'), 'err');
});

/* ---------------- app on the home screen ---------------- */
// Browsers only install pages served over HTTPS (or localhost) as apps.
if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});

/* ---------------- schedule ---------------- */
let sched = [];          // the entries being edited; saved with the other settings
let schStations = [];    // favorite stations to choose from
const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];   // Monday first
const dayName = d => new Date(2024, 0, 7 + d).toLocaleDateString(locale(), { weekday: 'short' });   // 2024-01-07 was a Sunday

let schedFor = null;      // the settings the edited schedule came from
function fillSchedule(s) {
  // The same settings shown again (a language switch): unsaved changes stay.
  if (s !== schedFor) { sched = (s.schedule || []).map(e => ({ ...e, days: [...(e.days || [])] })); schedFor = s; }
  $('sch-hint').textContent = t('sScheduleHint', s.serverTime || '');
  const ticked = $('sch-days').children.length ? new Set([...$('sch-days').querySelectorAll('input:checked')].map(x => +x.value)) : new Set(DAY_ORDER);
  $('sch-days').replaceChildren(...DAY_ORDER.map(d => el('label', { class: 'check' }, el('input', { type: 'checkbox', value: d, checked: ticked.has(d) }), el('span', { text: dayName(d) }))));
  api('GET', '/api/radio/favorites').then(r => { schStations = r; schTargets(); }).catch(() => {});
  schTargets();
  renderSchedule();
}
function schTargets() {
  const action = $('sch-action').value;
  const opts = action === 'playlist' ? (S?.playlists || []).map(p => el('option', { value: p.name, text: p.name }))
    : action === 'station' ? schStations.map(st => el('option', { value: st.uuid, text: st.name })) : [];
  $('sch-target').replaceChildren(...opts);
  $('sch-target-f').hidden = action === 'stop';
  $('sch-shuffle-f').hidden = action !== 'playlist';
  $('sch-add').disabled = action !== 'stop' && !opts.length;
}
function schText(e) {
  const days = !e.days.length || e.days.length === 7 ? t('schEveryDay') : DAY_ORDER.filter(d => e.days.includes(d)).map(dayName).join(', ');
  const what = e.action === 'stop' ? t('schStop')
    : e.action === 'playlist' ? `${t('schPlaylist')}: ${e.target}${e.shuffle ? ` (${t('schShuffle').toLowerCase()})` : ''}`
    : `${t('schStation')}: ${schStations.find(s => s.uuid === e.target)?.name || e.target}`;
  return `${e.time} · ${days} · ${what}`;
}
function renderSchedule() {
  $('sch-list').replaceChildren(...(sched.length ? sched.map((e, i) => {
    const on = el('input', { type: 'checkbox', checked: e.enabled !== false, 'aria-label': t('schOn') });
    on.addEventListener('change', () => { e.enabled = on.checked; });
    const del = el('button', { class: 'icon-btn sm del', type: 'button', title: t('remove'), 'aria-label': t('remove') }, icon('trash'));
    del.addEventListener('click', () => { sched.splice(i, 1); renderSchedule(); markDirty(); });
    return el('li', {}, el('label', { class: 'check' }, on, el('span', { text: schText(e) })), del);
  }) : [el('li', { class: 'empty muted', text: t('schNone') })]));
}
$('sch-action').addEventListener('change', schTargets);
$('sch-add').addEventListener('click', () => {
  const days = [...$('sch-days').querySelectorAll('input:checked')].map(x => +x.value);
  const action = $('sch-action').value;
  if (!$('sch-time').value || !days.length) return toast(t('invalid'), 'err');
  sched.push({ time: $('sch-time').value, days: days.length === 7 ? [] : days, action, target: action === 'stop' ? '' : $('sch-target').value,
    shuffle: action === 'playlist' && $('sch-shuffle').checked, enabled: true });
  renderSchedule();
  markDirty();
  toast(t('schAdded'));
});

/* ---------------- chat permissions ---------------- */
let perm = null;       // the lists being edited in the sheet; saved with the other settings
let tsPeople = null;   // who is on the bot's server, for the picker and the group names
const PERM_LISTS = { members: 'memberGroups', admins: 'adminGroups', djs: 'djGroups', blocked: null };
const CHAT_LEVELS = ['everyone', 'dj', 'admin'];
const lvlKey = v => ({ everyone: 'lvlEveryone', dj: 'lvlDj', admin: 'lvlAdmin' })[v];

function fillPerm(s) {
  tsPeople = null;   // another bot may be on another server
  perm = {
    members: [...(s.members || [])], memberGroups: [...(s.memberGroups || [])],
    admins: [...(s.admins || [])], adminGroups: [...(s.adminGroups || [])], djs: [...(s.djs || [])], djGroups: [...(s.djGroups || [])],
    blocked: [...(s.blocked || [])], commandLevels: { ...(s.commandLevels || {}) }, recommended: s.recommendedLevels || {},
  };
  renderPerm();
  loadPeople();
  loadChecks();
}
async function loadPeople() {
  const bot = settingsBot;
  const p = await api('GET', SB('/ts/people')).catch(() => null);
  if (bot !== settingsBot) return;
  tsPeople = p;
  renderPerm();
  renderAfkGroups();
}
const groupName = id => tsPeople?.groups?.find(g => g.id === id)?.name || `#${id}`;

function renderPerm() {
  if (!perm) return;
  document.querySelector('.js-members').hidden = F().everyoneCanUse.checked;
  for (const [list, groups] of Object.entries(PERM_LISTS)) {
    const items = [...perm[list].map(p => ({ p })), ...(groups ? perm[groups].map(id => ({ id })) : [])];
    // Nobody yet: one "+ Add" pill; else a small "+" right after the last one.
    const box = document.querySelector(`.people[data-list="${list}"]`);
    const add = el('button', { class: 'add' + (items.length ? ' small' : ''), type: 'button', title: t('addPerson'), 'aria-label': t('addPerson') },
      icon('plus'), !items.length && el('span', { text: t('addPerson') }));
    add.addEventListener('click', () => openPicker(box));
    box.querySelector('.pchips').replaceChildren(...items.map(it => permChip(list, groups, it)), el('li', { class: 'add-li' }, add));
  }
  $('cmd-levels').replaceChildren(...Object.keys(perm.commandLevels).map(cmd => {
    const sel = el('select', { 'aria-label': `!${cmd}` }, ...CHAT_LEVELS.map(v => el('option', { value: v, text: t(lvlKey(v)) })));
    sel.value = perm.commandLevels[cmd];
    sel.addEventListener('change', () => { perm.commandLevels[cmd] = sel.value; });
    return el('label', { class: 'cmd-row', 'data-find': `${cmd} ${t('cmd.' + cmd)}`.toLowerCase() },
      el('code', { 'data-cmd': cmd, text: cmdPrefix() + cmd }), el('span', { class: 'desc', text: t('cmd.' + cmd) }), sel);
  }));
  filterCmds();
}
// Typing in the filter shows only the commands whose name or description has the text.
function filterCmds() {
  const q = $('cmd-filter').value.trim().toLowerCase();
  for (const r of $('cmd-levels').children) r.hidden = !!q && !r.dataset.find.includes(q.replace(/^\W+/, ''));
}
$('cmd-filter').addEventListener('input', filterCmds);
const cmdPrefix = () => F().commandPrefix.value.trim() || settings?.commandPrefix || '!';
F().commandPrefix.addEventListener('input', () => {
  for (const c of $('cmd-levels').querySelectorAll('code[data-cmd]')) c.textContent = cmdPrefix() + c.dataset.cmd;
});

/* Search over every setting: the matching rows show in their sections, outlined in green with the matching words
   marked, each section says where it is, and the menu says how many each section has. A click in the menu ends the
   search and goes to that section's first match. */
const FIND_UNITS = 'legend, h3.legend, .switch, .check, .field, .people-head, .cmd-row, p.hint';
function unmark() {
  const body = $('set-body');
  for (const m of body.querySelectorAll('mark.hl')) { const p = m.parentNode; m.replaceWith(...m.childNodes); p.normalize(); }
  for (const e of body.querySelectorAll('.hit')) e.classList.remove('hit');
  for (const e of body.querySelectorAll('.find-off')) e.classList.remove('find-off');
  $('set-reconnect').classList.remove('hit');
  for (const e of body.querySelectorAll('.find-where')) e.remove();
  for (const b of $('set-nav').querySelectorAll('[data-pane]')) { b.removeAttribute('data-count'); b.classList.remove('nohit'); }
}
function markText(node, q) {
  const walk = document.createTreeWalker(node, NodeFilter.SHOW_TEXT,
    { acceptNode: n => n.parentElement.closest('select, option, textarea, mark') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  const found = [];
  for (let n; (n = walk.nextNode());) if (n.data.toLowerCase().includes(q)) found.push(n);
  for (const n of found) {
    const low = n.data.toLowerCase(), frag = document.createDocumentFragment();
    let i = 0, j;
    while ((j = low.indexOf(q, i)) >= 0) { frag.append(n.data.slice(i, j), el('mark', { class: 'hl', text: n.data.slice(j, j + q.length) })); i = j + q.length; }
    frag.append(n.data.slice(i));
    n.replaceWith(frag);
  }
}
/** What a search can match: the text that is written there, plus data-find; not the choices of a menu
   (every command offers "DJs and admins", so "dj" would find them all). */
function findText(u) {
  let s = u.dataset.find || '';
  const walk = document.createTreeWalker(u, NodeFilter.SHOW_TEXT,
    { acceptNode: n => n.parentElement.closest('select, option, textarea') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  for (let n; (n = walk.nextNode());) s += ' ' + n.data;
  return s.toLowerCase();
}
/** Only what matches stays in a card, so every letter makes the list shorter: a row with its hint, and a hint with
   the row it explains. A heading that matches keeps the whole card. So does the hint right under it, which is about
   the whole card rather than one row, when nothing else in the card matches; otherwise it stays with the rows that do. Buttons and lists without a label of their own
   stay, so what is shown can still be used; in the command list only the matching commands stay. */
function trimCard(g, head) {
  const kids = [...g.children].filter(c => c !== head && !c.matches('.find-where') && !c.hidden);
  const labelled = c => c.matches(FIND_UNITS) || !!c.querySelector(FIND_UNITS);
  const matched = c => c.matches('.hit') || !!c.querySelector('.hit, mark.hl');
  const intro = kids[0]?.matches('p.hint') && matched(kids[0]);
  if (head?.classList.contains('hit') || (intro && !kids.slice(1).some(c => labelled(c) && matched(c)))) return;
  const keep = new Set();
  kids.forEach((c, i) => {
    if (!labelled(c) || !matched(c)) return;
    keep.add(c);
    if (c.matches('p.hint')) { const prev = kids[i - 1]; if (prev && !prev.matches('p.hint')) keep.add(prev); }
    else for (let j = i + 1; kids[j]?.matches('p.hint'); j++) keep.add(kids[j]);
  });
  for (const c of kids) if (labelled(c) && !keep.has(c)) c.classList.add('find-off');
  for (const c of keep) if (c.matches('.cmd-grid')) for (const r of c.children) if (!matched(r)) r.classList.add('find-off');
}
function findSettings() {
  const q = $('set-find').value.trim().toLowerCase();
  unmark();
  const none = $('find-none');
  if (q.length < 2) {
    if ($('settings').classList.contains('searching')) { $('settings').classList.remove('searching'); showPane(store.get('panda.setPane')); }
    none.hidden = true;
    return;
  }
  $('settings').classList.add('searching');
  for (const b of $('set-nav').querySelectorAll('[data-pane]')) b.removeAttribute('aria-current');
  // Every word on its own, in any order: "name show" finds "Show the song in the bot's name".
  const words = q.split(/\s+/).filter(Boolean);
  const hasAll = text => words.every(w => text.includes(w));
  const counts = {};
  let total = 0;
  for (const g of $('set-body').querySelectorAll('[data-pane]')) {
    const pane = g.dataset.pane, item = $('set-nav').querySelector(`[data-pane="${pane}"]`);
    let n = 0;
    if (item && navShown(item))
      for (const u of g.querySelectorAll(FIND_UNITS)) {
        if (u.closest('[hidden]')) continue;
        // A row and the hints under it count as one, when neither has every word alone:
        // "loud bot" finds "How loud" with "…the bot's volume…" under it.
        const hints = [];
        if (!u.matches('p.hint, legend, h3.legend'))
          for (let h = u.nextElementSibling; h?.matches('p.hint') && !h.hidden; h = h.nextElementSibling) hints.push(h);
        const own = hasAll(findText(u));
        if (!own && (hints.some(h => hasAll(findText(h))) || !hasAll([u, ...hints].map(findText).join(' ')))) continue;
        // A hint explains the row above it: that row is outlined too.
        const prev = u.matches('p.hint') ? u.previousElementSibling : null;
        (prev?.matches('.switch, .check, .field') ? prev : u).classList.add('hit');
        for (const w of words) for (const x of own ? [u] : [u, ...hints]) markText(x, w);
        n++;
      }
    g.classList.toggle('pane-off', n === 0);
    if (n && g.offsetParent !== null) {
      counts[pane] = (counts[pane] || 0) + n; total += n;
      const head = g.querySelector(':scope > legend, :scope > h3.legend');
      // Where it is; a click goes there (on a phone the menu is out of sight while searching).
      const where = el('button', { class: 'find-where', type: 'button', 'data-go': pane }, icon(item.querySelector('use').getAttribute('href').slice(3), 'ic sm'), el('span', { text: item.textContent.trim() }));
      if (head) head.after(where); else g.prepend(where);
      trimCard(g, head);
    }
  }
  for (const b of $('set-nav').querySelectorAll('[data-pane]')) {
    if (counts[b.dataset.pane]) b.dataset.count = counts[b.dataset.pane]; else b.classList.add('nohit');
  }
  $('set-actions').classList.remove('pane-off');
  $('set-reconnect').classList.remove('pane-off');
  // The bar's own button is no card, but a search for it should still show where it is.
  const rc = $('set-reconnect');
  if (rc.offsetParent !== null && hasAll(findText(rc))) { rc.classList.add('hit'); total++; }
  none.hidden = total > 0;
  none.textContent = total ? '' : t('findNone', $('set-find').value.trim());
  $('set-body').scrollTop = 0;
  // The first section with hits in view in the list on the left, even when it was scrolled down before.
  $('set-nav').querySelector('[data-count]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
$('set-find').addEventListener('input', findSettings);
$('set-find').addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (e.target.value) { e.preventDefault(); e.stopPropagation(); e.target.value = ''; findSettings(); }
  else if ($('settings').classList.contains('find-open')) { e.preventDefault(); e.stopPropagation(); closeFind(); }
});
// On a phone the search sits behind a magnifier next to the tabs and takes their row while it's open.
$('set-find-open').addEventListener('click', () => { $('settings').classList.add('find-open'); $('set-find').focus(); });
function closeFind() {
  $('settings').classList.remove('find-open');
  if ($('set-find').value) { $('set-find').value = ''; findSettings(); }
}
$('set-find-close').addEventListener('click', closeFind);
$('set-body').addEventListener('click', e => {
  const b = e.target.closest('.find-where[data-go]');
  if (!b) return;
  $('settings').classList.remove('find-open');   // first, so the menu item can be shown
  $('set-nav').querySelector(`[data-pane="${b.dataset.go}"]`)?.click();
});
// While searching, a section in the menu opens at its first match, which lights up for a moment.
$('set-nav').addEventListener('click', e => {
  const b = e.target.closest('[data-pane]');
  if (!b || !$('settings').classList.contains('searching')) return;
  e.stopPropagation();   // the menu's own handler would scroll back to the top
  const hits = [...$('set-body').querySelectorAll(`[data-pane="${b.dataset.pane}"] .hit`)];
  $('set-find').value = '';
  findSettings();
  showPane(b.dataset.pane);
  for (const h of hits) { h.classList.remove('flash'); void h.offsetWidth; h.classList.add('flash'); }
  hits[0]?.scrollIntoView({ block: 'center' });
}, true);
function permChip(list, groups, it) {
  const label = it.id != null ? `👥 ${groupName(it.id)}` : `👤 ${it.p.name || it.p.uid}`;
  const x = el('button', { class: 'x', type: 'button', title: t('remove'), 'aria-label': `${t('remove')}: ${label}` }, icon('x'));
  x.addEventListener('click', () => {
    if (it.id != null) perm[groups] = perm[groups].filter(g => g !== it.id);
    else perm[list] = perm[list].filter(p => p.uid !== it.p.uid);
    renderPerm();
    markDirty();
  });
  return el('li', { title: it.id != null ? `#${it.id}` : it.p.uid }, el('span', { text: label }), x);
}

// The picker: people online and server groups of the bot's server, or a unique id typed in.
let pickFor = null;
async function openPicker(box) {
  if (!perm) return;   // this bot's settings aren't in yet
  pickFor = { list: box.dataset.list, groups: box.dataset.groups || null };
  $('picker-search').value = ''; $('picker-uid').value = '';
  renderPicker();
  $('picker').showModal();
  await loadPeople();
  if ($('picker').open) renderPicker();
}
function addPicked(item) {
  if (!pickFor || !perm || !$('picker').open) return;
  let added = false;
  if (item.id != null) { if (!perm[pickFor.groups].includes(item.id)) { perm[pickFor.groups].push(item.id); added = true; } }
  else if (!perm[pickFor.list].some(p => p.uid === item.uid)) { perm[pickFor.list].push({ uid: item.uid, name: item.name || '' }); added = true; }
  if (added) markDirty();
  renderPerm();
  renderPicker();
}
function renderPicker() {
  if (!perm || !pickFor) return;
  const q = $('picker-search').value.trim().toLowerCase();
  const match = s => !q || s.toLowerCase().includes(q);
  const out = [];
  if (!tsPeople?.connected) out.push(el('p', { class: 'empty', text: t('pickOffline') }));
  else {
    if (pickFor?.groups) {
      out.push(el('h4', { text: t('pickGroups') }));
      const gs = (tsPeople.groups || []).filter(g => match(g.name) && !perm[pickFor.groups].includes(g.id));
      if (!tsPeople.groups?.length) out.push(el('p', { class: 'empty', text: t('pickNoGroups') }));
      for (const g of gs) {
        const b = el('button', { type: 'button' }, el('span', { text: `👥 ${g.name}` }), el('small', { text: `#${g.id}` }));
        b.addEventListener('click', () => addPicked({ id: g.id }));
        out.push(b);
      }
    }
    out.push(el('h4', { text: t('pickPeople') }));
    const ps = (tsPeople.people || []).filter(p => (match(p.name) || match(p.uid)) && !perm[pickFor.list].some(x => x.uid === p.uid));
    if (!ps.length) out.push(el('p', { class: 'empty', text: t('noOne') }));
    for (const p of ps) {
      const b = el('button', { type: 'button' }, el('span', { text: `👤 ${p.name}` }), el('small', { text: p.channel || p.uid }));
      b.addEventListener('click', () => addPicked({ uid: p.uid, name: p.name }));
      out.push(b);
    }
  }
  $('picker-list').replaceChildren(...out);
}
$('picker-search').addEventListener('input', renderPicker);
// Enter searches; the form's default button would close the picker.
$('picker-search').addEventListener('keydown', e => { if (e.key === 'Enter') e.preventDefault(); });
F().everyoneCanUse.addEventListener('change', renderPerm);
$('picker-uid-add').addEventListener('click', () => {
  const uid = $('picker-uid').value.trim();
  if (uid.length < 4 || uid.length > 100) return;
  addPicked({ uid, name: tsPeople?.people?.find(p => p.uid === uid)?.name || '' });
  $('picker-uid').value = '';
});
$('picker-uid').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('picker-uid-add').click(); } });
$('cmd-recommended').addEventListener('click', () => {
  if (!perm) return;
  Object.assign(perm.commandLevels, perm.recommended);
  F().othersSongs.value = 'dj'; F().voteSkip.checked = true;
  renderPerm();
  markDirty();
  toast(t('sRecommendedHint'));
});
// A vote is for the people below "other people's songs"; with everyone allowed there'd be nobody to vote.
F().voteSkip.addEventListener('change', e => { if (e.target.checked && F().othersSongs.value === 'everyone') F().othersSongs.value = 'dj'; });
F().othersSongs.addEventListener('change', e => { if (e.target.value === 'everyone') F().voteSkip.checked = false; });

// What the bot may do on the server.
async function loadChecks() {
  const bot = settingsBot;
  const list = await api('GET', SB('/ts/permissions')).catch(() => null);
  if (bot !== settingsBot) return;
  if (!list?.length) return $('perm-checks').replaceChildren(el('li', {}, el('span', { class: 'mark', text: '⚪' }), el('span', { class: 'what', text: t('pcOffline') })));
  $('perm-checks').replaceChildren(...list.map(c => {
    const [have, need] = (c.detail || '').split('/');
    const why = c.ok === true ? (c.key === 'talk' && +need > 0 ? t('pcTalk', have, need) : t('pcOk'))
      : c.ok === false ? (c.key === 'talk' ? `${t('pcTalk', have, need)} ${t('pcMissing', c.permission)}` : t('pcMissing', c.permission))
      : t('pcUnknown');
    return el('li', { class: c.ok === false ? 'bad' : '' },
      el('span', { class: 'mark', text: c.ok === true ? '✅' : c.ok === false ? '⛔' : '⚪' }),
      el('span', { class: 'what', text: t('pc.' + c.key) }), el('span', { class: 'why', text: why }));
  }));
}
$('checks-refresh').addEventListener('click', e => busy(e.currentTarget, loadChecks));

// Cookies
$('cookie-file').addEventListener('change', async e => {
  const file = e.target.files[0];
  if (file) $('cookie-text').value = await file.text();
  e.target.value = '';
});
$('cookie-save').addEventListener('click', e => {
  const text = $('cookie-text').value;
  if (!text.trim()) return toast(t('cookiesEmpty'), 'err');
  busy(e.currentTarget, async () => {
    const r = await act(() => api('POST', '/api/cookies', text), t('cookiesSaved'));
    if (r) { $('cookie-text').value = ''; if (settings) settings.hasCookies = !!r.hasCookies; renderCookieStatus(r.hasCookies); }
  });
});
$('cookie-remove').addEventListener('click', async e => {
  const btn = e.currentTarget;
  if (!(await confirmBox(t('confirmCookies')))) return;
  busy(btn, async () => {
    const r = await act(() => api('POST', '/api/cookies', ''), t('cookiesRemoved'));
    if (r) { if (settings) settings.hasCookies = !!r.hasCookies; renderCookieStatus(r.hasCookies); }
  });
});

// Panel password
$('pw-form').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target.elements;
  if (f.new.value.length < PW_MIN) return toast(t('err.password-too-short'), 'err');
  await busy(e.submitter || e.target.querySelector('[type=submit]'), async () => {
    const ok = await act(() => api('POST', '/api/password', { current: f.current.value, new: f.new.value }).then(() => true), t('pwChanged'));
    if (ok) { e.target.reset(); updatePwRules(); }
  });
});

/* ---------------- playlists ---------------- */
const plBox = $('pl-box');
let lastPlSig = '', openPl = null;
const asSong = tr => ({ id: tr.id, title: tr.title, channel: tr.channel, duration: tr.duration, source: tr.source || null, link: tr.source ? tr.link : null, art: tr.source ? tr.art : null });
const plUrl = name => '/api/playlists/' + encodeURIComponent(name);

plBox.open = store.get('panda.plOpen') === '1';
plBox.addEventListener('toggle', () => store.set('panda.plOpen', plBox.open ? '1' : '0'));

/** The list of playlists comes with every state update; a playlist's songs load when it is opened. */
function renderPlaylists() {
  const P = S.playlists || [];
  $('pl-sum').textContent = P.length ? `(${P.length})` : '';
  $('pl-empty').hidden = P.length > 0;
  const s = lang + me.role + JSON.stringify(P);
  if (s === lastPlSig) return;
  lastPlSig = s;
  if (openPl && !P.some(p => p.name === openPl)) openPl = null;
  $('pl-list').replaceChildren(...P.map(p => {
    const btn = (icon_, label, fn, cls = '') => {
      const b = el('button', { class: 'icon-btn sm ' + cls, type: 'button', title: label, 'aria-label': `${label}: ${p.name}` }, icon(icon_));
      b.addEventListener('click', () => fn(b)); return b;
    };
    const open = el('button', { class: 'open', type: 'button', 'aria-expanded': String(openPl === p.name) },
      el('span', { class: 'nm', text: p.name }), el('span', { class: 'meta', text: `${t('songs', p.count)} · ${fmt(p.duration)}` }));
    open.addEventListener('click', () => { openPl = openPl === p.name ? null : p.name; lastPlSig = ''; renderPlaylists(); });
    const li = el('li', {}, el('div', { class: 'pl-row' }, open,
      btn('plus', t('plPlay'), b => playPlaylist(b, p.name, false)),
      btn('shuffle', t('plShuffle'), b => playPlaylist(b, p.name, true)),
      btn('pencil', t('plRename'), () => renamePlaylist(p.name), 'admin-only'),
      btn('trash', t('plDelete'), () => deletePlaylist(p.name), 'del admin-only')));
    if (openPl === p.name) loadPlaylistSongs(p.name, li);
    return li;
  }));
}

async function loadPlaylistSongs(name, li) {
  const p = await api('GET', plUrl(name)).catch(() => null);
  if (!p || openPl !== name) return;
  li.append(el('ul', { class: 'tracks pl-songs' }, ...p.songs.map((s, i) => {
    const rm = el('button', { class: 'icon-btn sm admin-only', type: 'button', title: t('remove'), 'aria-label': `${t('remove')}: ${s.title}` }, icon('x'));
    rm.addEventListener('click', () => act(() => api('DELETE', `${plUrl(name)}/songs/${i}?id=${encodeURIComponent(s.id)}`)));
    return el('li', { class: 'track' }, thumb(s), trackText(s, { req: false }), playButtons(s, false, rm));
  })));
}

function playPlaylist(btn, name, shuffle) {
  busy(btn, () => act(() => api('POST', B('/playlist'), { name, shuffle }), r => t('plQueued', r.added, name) + (r.limited ? ' — ' + t('err.user-limit') : '')));
}
async function renamePlaylist(name) {
  const v = await promptBox(t('plName'), { type: 'text', value: name });
  if (v == null || v.trim() === name) return;
  const ok = await act(() => api('PUT', plUrl(name), { name: v.trim() }).then(() => true), t('plRenamed'));
  if (ok && openPl === name) openPl = v.trim();
}
async function deletePlaylist(name) {
  if (await confirmBox(t('confirmPlDelete', name))) act(() => api('DELETE', plUrl(name)), t('plDeleted'));
}
/** Adds songs to a playlist (made when it doesn't exist yet). */
const saveToPlaylist = (name, body) => act(() => api('POST', '/api/playlists', { name, ...body }), r => r.left ? t('plFull', r.name, r.left) : t('plSaved', r.name));

// A playlist from YouTube, Spotify or Deezer into a saved list (its own name, unless one is given).
$('pl-import').addEventListener('click', async e => {
  const btn = e.currentTarget;
  const url = await promptBox(t('plImportUrl'), { type: 'text' });
  if (!url?.trim()) return;
  const name = await promptBox(t('plImportName'), { type: 'text' });
  if (name == null) return;
  await busy(btn, () => act(() => api('POST', '/api/playlists/import', { url: url.trim(), name: name.trim() || null }),
    r => r.coming ? t('plImportComing', r.name, r.coming) : t('plImported', r.name, r.added)));
});
$('pl-save-queue').addEventListener('click', async () => {
  const name = await promptBox(t('plName'), { type: 'text' });
  if (name?.trim()) saveToPlaylist(name.trim(), { fromBot: botId });
});

/* "Add to playlist" menu next to a star button */
let plMenuSongs = [];
function openPlMenu(anchor, songs) {
  plMenuSongs = songs.map(asSong);
  const m = $('pl-menu');
  $('pl-menu-list').replaceChildren(...(S.playlists || []).map(p => {
    const b = el('button', { class: 'menu-item', type: 'button' }, icon('list'),
      el('span', { class: 'tx' }, el('span', { class: 'nm', text: p.name }), el('span', { class: 'song', text: t('songs', p.count) })));
    b.addEventListener('click', () => { closePlMenu(); saveToPlaylist(p.name, { songs: plMenuSongs }); });
    return el('li', {}, b);
  }));
  m.hidden = false;
  const r = anchor.getBoundingClientRect(), w = m.offsetWidth, h = m.offsetHeight;
  m.style.left = Math.max(8, Math.min(r.right - w, innerWidth - w - 8)) + 'px';
  m.style.top = (r.bottom + h + 8 < innerHeight ? r.bottom + 6 : Math.max(8, r.top - h - 6)) + 'px';
}
function closePlMenu() { $('pl-menu').hidden = true; }
$('pl-menu-new').addEventListener('click', async () => {
  closePlMenu();
  const name = await promptBox(t('plName'), { type: 'text' });
  if (name?.trim()) saveToPlaylist(name.trim(), { songs: plMenuSongs });
});
document.addEventListener('click', e => { if (!e.target.closest('#pl-menu, .js-star, #np-save')) closePlMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('pl-menu').hidden) { e.preventDefault(); closePlMenu(); } });   // only this menu, not the system panel too
addEventListener('scroll', closePlMenu, { passive: true });
$('np-save').addEventListener('click', e => {
  const cur = S?.player.current;
  if (!cur) return;
  // A station goes to the favorite stations, a song to a playlist.
  if (isStation(cur.track)) act(() => api('POST', '/api/radio/favorites', { fromBot: botId }), t('radioFaved')).then(() => { if ($('radio').open) loadFavs(); });
  else openPlMenu(e.currentTarget, [cur.track]);
});
/** Star button for a track row (admins). */
function starButton(tr) {
  if (isStation(tr)) return null;   // stations are favorite stations (the radio list), not playlist songs
  const b = el('button', { class: 'icon-btn sm admin-only js-star', type: 'button', title: t('plAdd'), 'aria-label': `${t('plAdd')}: ${tr.title}` }, icon('star'));
  b.addEventListener('click', () => openPlMenu(b, [tr]));
  return b;
}

/* ---------------- sound: equalizer, effects, speed, crossfade ---------------- */
const EQS = ['off', 'bass', 'treble', 'vocal', 'pop', 'rock', 'classical', 'electronic', 'jazz', 'custom'];
const FREQS = ['32', '64', '125', '250', '500', '1k', '2k', '4k', '8k', '16k'];
const FXS = ['off', 'nightcore', 'slowed'];
let soundTouched = 0;   // while the user moves something, incoming state doesn't move it back

function openSound() {
  if (!$('sound').open) $('sound').showModal();
  $('sound-bot').textContent = manyBots() ? botName() : '';
  soundTouched = 0;
  renderSound(true);
}
$('open-sound').addEventListener('click', openSound);
$('sound').addEventListener('click', e => {
  if (e.target === $('sound') || e.target.closest('[data-close]')) $('sound').close();
});

function renderSound(full = false) {
  const s = S?.player.sound;
  if (!s || (!full && Date.now() - soundTouched < 1500)) return;
  const sel = $('eq-preset');
  if (full || sel.options.length !== EQS.length) sel.replaceChildren(...EQS.map(e => el('option', { value: e, text: t('eqn.' + e) })));
  sel.value = s.equalizer;
  const gains = s.gains || [];
  if (full || !$('eq-bands').children.length) {
    $('eq-bands').replaceChildren(...FREQS.map((f, i) => {
      const r = el('input', { type: 'range', min: -12, max: 12, step: 0.5, 'aria-label': `${f} Hz` });
      r.addEventListener('input', () => { soundTouched = Date.now(); bandLabel(i, +r.value); pushBands(); });
      return el('label', { class: 'eq-band' }, el('b', { text: '' }), r, el('span', { text: f }));
    }));
  }
  [...$('eq-bands').querySelectorAll('input')].forEach((r, i) => { r.value = gains[i] ?? 0; bandLabel(i, gains[i] ?? 0); });
  $('fx-seg').replaceChildren(...FXS.map(f => {
    const b = el('button', { type: 'button', role: 'radio', 'aria-checked': String(s.effect === f), text: t('fx.' + f) });
    b.addEventListener('click', () => { soundTouched = Date.now(); for (const x of $('fx-seg').children) x.setAttribute('aria-checked', String(x === b)); pushSound({ effect: f }); });
    return b;
  }));
  $('fx-8d').checked = !!s.eightD;
  $('speed').value = s.speed; $('speed-val').textContent = `${(+s.speed).toFixed(2)}×`;
  $('crossfade').value = s.crossfade; $('crossfade-val').textContent = t('secs', s.crossfade);
}
function bandLabel(i, v) {
  const b = $('eq-bands').children[i]?.querySelector('b');
  if (b) b.textContent = v ? (v > 0 ? '+' : '') + v : '0';
}
// Changes made close together go out together.
let soundPending = {};
const sendSound = debounce(() => { const body = soundPending; soundPending = {}; act(() => api('PUT', B('/sound'), body)); }, 200);
const pushSound = body => { Object.assign(soundPending, body); sendSound(); };
// Moving a band: the whole setting becomes the bot's own.
const pushBands = debounce(() => {
  const bands = [...$('eq-bands').querySelectorAll('input')].map(r => +r.value);
  $('eq-preset').value = 'custom';
  act(() => api('PUT', B('/sound'), { equalizer: 'custom', bands }));
}, 250);
$('eq-preset').addEventListener('change', e => { soundTouched = 0; act(() => api('PUT', B('/sound'), { equalizer: e.target.value })); });
$('fx-8d').addEventListener('change', e => { soundTouched = Date.now(); pushSound({ eightD: e.target.checked }); });
// A new speed starts the song again where it is: sent once the slider is let go.
$('speed').addEventListener('input', e => { soundTouched = Date.now(); $('speed-val').textContent = `${(+e.target.value).toFixed(2)}×`; });
$('speed').addEventListener('change', e => { soundTouched = Date.now(); pushSound({ speed: +e.target.value }); });
$('speed-reset').addEventListener('click', () => { $('speed').value = 1; $('speed-val').textContent = '1.00×'; soundTouched = Date.now(); pushSound({ speed: 1 }); });
$('crossfade').addEventListener('input', e => { soundTouched = Date.now(); $('crossfade-val').textContent = t('secs', +e.target.value); pushSound({ crossfade: +e.target.value }); });

/* ---------------- internet radio ---------------- */
let radioFavs = [], radioSeq = 0, radioMeta = false;

async function openRadio() {
  if (!$('radio').open) $('radio').showModal();
  loadFavs();
  if (!radioMeta) { radioMeta = true; loadRadioMeta(); }
}
$('open-radio').addEventListener('click', openRadio);
$('radio').addEventListener('click', e => {
  if (e.target === $('radio') || e.target.closest('[data-close]')) $('radio').close();   // backdrop / close button
});

async function loadFavs() {
  const r = await act(() => api('GET', '/api/radio/favorites'));
  if (!r) return;
  radioFavs = r;
  $('radio-favs').replaceChildren(...radioFavs.map(s => stationRow(s, true)));
  showOnAir();
  loadOnAir();
  $('radio-favs-empty').hidden = radioFavs.length > 0;
  for (const b of document.querySelectorAll('#radio-results .js-fav')) favState(b, b.dataset.uuid);
}

// Countries (by name) and the common genres, once.
async function loadRadioMeta() {
  const [countries, tags] = await Promise.all([api('GET', '/api/radio/countries').catch(() => []), api('GET', '/api/radio/tags').catch(() => [])]);
  const sel = $('radio-form').elements.country;
  sel.append(...[...countries].sort((a, b) => a.name.localeCompare(b.name)).map(c => el('option', { value: c.code, text: c.name })));
  $('radio-tags').replaceChildren(...tags.map(x => el('option', { value: x.name })));
  if (!countries.length && !tags.length) radioMeta = false;   // ask again next time
}

// What the saved stations play right now, asked every 30 s while the list is open.
let onAir = {}, onAirTimer = 0, onAirSeq = 0;
async function loadOnAir() {
  clearTimeout(onAirTimer);
  const seq = ++onAirSeq;   // a newer ask (the list changed) takes over: one loop at a time
  if (!$('radio').open || !radioFavs.length) return;
  const r = await api('GET', '/api/radio/onair').catch(() => null);
  if (seq !== onAirSeq) return;
  if (r) { Object.assign(onAir, r); showOnAir(); }
  if ($('radio').open) onAirTimer = setTimeout(loadOnAir, 30000);
}
function showOnAir() {
  for (const e of document.querySelectorAll('#radio-favs .onair')) {
    const song = onAir[e.dataset.uuid];
    e.hidden = !song;
    e.textContent = song ? '🎵 ' + t('onAir', song) : '';
  }
}
$('radio').addEventListener('close', () => clearTimeout(onAirTimer));

function stationRow(s, saved) {
  const tags = (s.tags || '').split(',').map(x => x.trim()).filter(Boolean).slice(0, 3).join(', ');
  const tr = { title: s.name, channel: [s.country, tags].filter(Boolean).join(' · '), isLive: true, thumbnail: s.favicon, url: s.homepage || '' };
  const add = el('button', { class: 'btn soft sm', type: 'button', title: t('add'), 'aria-label': `${t('add')}: ${s.name}` }, icon('plus'), el('span', { class: 'lbl', text: t('add') }));
  add.addEventListener('click', () => playStation(add, s, false));
  const now = el('button', { class: 'icon-btn sm manage-only', type: 'button', title: t('playNow'), 'aria-label': `${t('playNow')}: ${s.name}` }, icon('play'));
  now.addEventListener('click', () => playStation(now, s, true));
  const fav = el('button', { class: 'icon-btn sm admin-only js-fav', type: 'button', 'data-uuid': s.uuid }, icon('star'));
  favState(fav, s.uuid);
  fav.addEventListener('click', () => toggleFav(fav, s));
  const extra = s.bitrate ? [el('span', { text: `${s.bitrate} kbps` })] : [];
  const text = trackText(tr, { req: false, extra });
  if (saved) text.append(el('div', { class: 'onair', 'data-uuid': s.uuid, hidden: '' }));
  return el('li', { class: 'track' }, thumb(tr), text, el('div', { class: 'acts' }, add, now, fav));
}
function favState(b, uuid) {
  const on = radioFavs.some(f => f.uuid === uuid);
  b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on));
  setLabel(b, t(on ? 'radioUnfav' : 'radioFav'));
}
async function toggleFav(b, s) {
  const on = radioFavs.some(f => f.uuid === s.uuid);
  await busy(b, () => act(() => on ? api('DELETE', '/api/radio/favorites/' + encodeURIComponent(s.uuid)) : api('POST', '/api/radio/favorites', { uuid: s.uuid }),
    t(on ? 'radioUnfaved' : 'radioFaved')));
  loadFavs();
}
function playStation(btn, s, now) {
  busy(btn, () => act(() => api('POST', B('/fm'), { uuid: s.uuid, now }), r => `${now ? t('playNow') : t('added')}: ${r.title}`));
}

$('radio-form').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target.elements, q = { name: f.name.value.trim(), country: f.country.value, tag: f.tag.value.trim() };
  if (!q.name && !q.country && !q.tag) return f.name.focus();
  const seq = ++radioSeq;
  await busy($('radio-go'), async () => {
    const r = await act(() => api('GET', '/api/radio/search?' + new URLSearchParams(q)));
    if (!r || seq !== radioSeq) return;
    $('radio-results').replaceChildren(...(r.length ? r.map(s => stationRow(s)) : [el('li', { class: 'empty muted', text: t('radioNone') })]));
  });
});

/* ---------------- statistics ---------------- */
const statsBox = $('stats-box');
let statsSeq = 0;

async function loadStats() {
  const seq = ++statsSeq;
  const bot = me.role !== 'owner' && manyBots() && $('stats-bot').value === 'all' ? 'all' : botId;
  const r = await act(() => api('GET', `/api/stats?bot=${encodeURIComponent(bot)}&days=${$('stats-days').value}&tz=${new Date().getTimezoneOffset()}`));
  if (r && seq === statsSeq) renderStats(r);
}
/** A song finished: refresh the numbers, but not on every little change. */
const reloadStats = debounce(() => { if (statsBox.open) loadStats(); }, 1500);
const fmtListened = sec => t('uptime', Math.floor(sec / 86400), Math.floor(sec / 3600) % 24, Math.floor(sec / 60) % 60);

statsBox.open = store.get('panda.statsOpen') === '1';
statsBox.addEventListener('toggle', () => { store.set('panda.statsOpen', statsBox.open ? '1' : '0'); if (statsBox.open && S) loadStats(); });
$('stats-days').value = store.get('panda.statsDays') || '30';
$('stats-days').addEventListener('change', () => { store.set('panda.statsDays', $('stats-days').value); loadStats(); });
$('stats-bot').addEventListener('change', loadStats);

function renderStats(r) {
  if (!r.plays) return $('stats').replaceChildren(el('p', { class: 'empty muted', text: t('statsEmpty') }));
  const num = n => n.toLocaleString(locale());
  const tile = (v, k) => el('div', { class: 'tile' }, el('b', { text: v }), el('span', { text: k }));
  /** Bar chart: items → bars as tall as their plays, a tooltip each and a few labels under it. */
  const chart = (title, items, tip, labels) => {
    const max = Math.max(1, ...items.map(x => x.plays));
    return el('section', { class: 'chart' }, el('h4', { class: 'eyebrow', text: title }),
      el('div', { class: 'bars', role: 'img', 'aria-label': title },
        ...items.map(x => el('i', { class: x.plays ? '' : 'zero', style: { height: `${Math.max(2, x.plays / max * 100)}%` }, title: `${tip(x)}: ${t('plays', x.plays)}` }))),
      el('div', { class: 'bar-labels' }, ...labels.map(l => el('span', { text: l }))));
  };
  const dayLabel = k => new Date(k + 'T12:00').toLocaleDateString(locale(), { day: 'numeric', month: 'short' });
  const monthLabel = k => new Date(k + '-15T12:00').toLocaleDateString(locale(), { month: 'short', year: '2-digit' });
  const label = r.bucket === 'day' ? dayLabel : monthLabel;
  const tl = r.timeline;
  const pick = [...new Set([0, Math.floor((tl.length - 1) / 2), tl.length - 1])].filter(i => i >= 0 && i < tl.length);

  const maxPerson = Math.max(1, ...r.topPeople.map(p => p.plays));
  $('stats').replaceChildren(
    el('div', { class: 'tiles' },
      tile(num(r.plays), t('sPlays')), tile(fmtListened(r.listened), t('sListened')),
      tile(num(r.songs), t('sSongs')), tile(num(r.people), t('sPeople'))),
    tl.length > 1 ? chart(t('activity'), tl, x => label(x.key), pick.map(i => label(tl[i].key))) : null,
    chart(t('byHour'), r.hours.map((plays, h) => ({ plays, h })), x => `${x.h}:00–${x.h}:59`, ['0:00', '6:00', '12:00', '18:00', '23:00']),
    el('section', {}, el('h4', { class: 'eyebrow', text: t('topSongs') }),
      el('ol', { class: 'tracks queue' }, ...r.topSongs.map((s, i) => el('li', { class: 'track' },
        el('span', { class: 'num', text: i + 1 }), thumb(s),
        trackText(s, { req: false, extra: [el('span', { text: t('plays', s.plays) }), el('span', { text: fmtListened(s.listened) })] }),
        playButtons(s, false))))),
    el('section', {}, el('h4', { class: 'eyebrow', text: t('topPeople') }),
      el('ol', { class: 'people' }, ...r.topPeople.map((p, i) => el('li', {},
        el('span', { class: 'num', text: i + 1 }), el('span', { class: 'nm', text: p.name, title: p.name }),
        el('span', { class: 'val', text: `${t('requests', p.plays)} · ${fmtListened(p.listened)}` }),
        el('div', { class: 'meter' }, el('span', { style: { width: `${p.plays / maxPerson * 100}%` } })))))));
}

/* ---------------- system: health + logs (admins) ---------------- */
let healthTimer = 0, logEs = null, logLines = [], logLast = 0;
const LEVELS = { debug: 0, info: 1, warn: 2, error: 3 };
const pct = n => n == null ? '—' : new Intl.NumberFormat(locale(), { style: 'percent', maximumFractionDigits: 1 }).format(n / 100);

/* The pulse in the top bar opens the system at a glance (a popover; a sheet on a phone). "Details and logs" opens the
   full status and the logs in a panel on the right that leaves the page usable and undimmed (full screen on a phone);
   it closes with its X, Esc or the pulse again, not with a click beside it. */
let popTimer = 0, popNotes = false;
$('open-system').addEventListener('click', () => {
  if ($('system').open) { $('system').close(); return; }
  togglePop($('sys-pop'), $('open-system'));
  if (openMenu?.menu === $('sys-pop')) { popNotes = false; loadPop(); }
});
$('sys-details').addEventListener('click', () => {
  closePop();
  $('system').show();
  $('app').inert = phoneMq.matches;   // on a phone the panel fills the screen: Tab and screen readers stay in it
  $('open-system').setAttribute('aria-controls', 'system');
  $('open-system').setAttribute('aria-expanded', 'true');
  showSysTab(store.get('panda.sysTab') || 'health');
  $('system').querySelector('[data-close]').focus();
});
phoneMq.addEventListener?.('change', () => { if ($('system').open) $('app').inert = phoneMq.matches; });
$('system').addEventListener('click', e => { if (e.target.closest('[data-close]')) $('system').close(); });
$('system').addEventListener('close', () => {
  clearTimeout(healthTimer); stopLogs();
  $('app').inert = false;
  $('open-system').setAttribute('aria-controls', 'sys-pop');
  $('open-system').setAttribute('aria-expanded', 'false');
  if ($('system').contains(document.activeElement) || document.activeElement === document.body) $('open-system').focus();
});
// Esc closes the panel, but not when it only empties a search field (the log filter) or closes something else first.
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || e.defaultPrevented || !$('system').open || openMenu || document.querySelector('dialog[open]:modal')) return;
  if (e.target.matches?.('input[type="search"]') && e.target.value) return;
  $('system').close();
});

/** Every 3 s while the popover is open. */
async function loadPop() {
  clearTimeout(popTimer);
  if (openMenu?.menu !== $('sys-pop')) return;
  const h = await api('GET', '/api/system').catch(() => null);
  if (openMenu?.menu !== $('sys-pop')) return;
  if (h) renderPop(h);
  if (!updateInfo) checkUpdate(false).then(() => { if (h && openMenu?.menu === $('sys-pop')) renderPop(h); });
  popTimer = setTimeout(loadPop, 3000);
}
let lastPop = null;
const popRunning = new Set();   // keys of popover buttons whose action hasn't finished
function renderPop(h = lastPop) {
  if (!h) return;
  lastPop = h;
  const u = updateInfo, m = h.machine, c = h.container, p = h.process;
  const whole = n => new Intl.NumberFormat(locale(), { style: 'percent', maximumFractionDigits: 0 }).format((n || 0) / 100);
  // Panda's CPU with 100 % per thread, against what it may use: the plan's quota, else every thread there is.
  const inContainer = !!c || /Docker|Container/.test(h.os || '');
  const cpuMax = (c?.cpuCores ?? m.cores) * 100;
  const cpuSrc = c?.cpuCores != null ? t('cpuSrcPlan', m.cores) : inContainer ? t('cpuSrcAll', m.cores) : t('cpuSrcOwn', m.cores);
  const ramMax = c?.memoryLimitBytes ?? m.memoryTotalBytes;
  const ramSrc = c?.memoryLimitBytes != null ? t('ramSrcPlan') : m.memoryTotalBytes ? t(inContainer ? 'ramSrcAll' : 'ramSrcOwn', fmtBytes(m.memoryTotalBytes)) : '';
  const bot = h.bots.find(b => b.id === botId) || h.bots[0];
  const tsDown = bot && bot.state === 'disconnected';
  const busyHost = m.cpuPercent >= 90;
  const newer = !!u?.newer;
  const canUpdate = u && (u.install === 'systemd' || u.install === 'self');

  const [kind, iconName, title, sub] = tsDown ? ['bad', 'alert', t('sysTsDown'), t('sysTsDownSub', bot.nickname)]
    : newer ? ['warn', 'download', t('sysUpd'), t('sysUpdSub', u.latest, u.current)]
    : busyHost ? ['warn', 'pulse', t(inContainer ? 'sysBusy' : 'sysBusyOwn'), t('sysBusySub', whole(m.cpuPercent))]
    : ['ok', 'check', t('sysOk'), u && !u.error ? t('sysOkSub', h.version) : 'Panda v' + h.version];   // "up to date" only once the check worked
  const bar = (k, val, max, sub2) => el('div', { class: 'sp-res' },
    el('div', { class: 'sp-line' }, el('span', { class: 'k', text: k }), el('span', { class: 'v', text: val })),
    el('div', { class: 'meter' }, el('span', { style: { width: `${Math.min(100, Math.max(1.5, max))}%` } })),
    sub2 ? el('span', { class: 'sp-sub', text: sub2 }) : null);
  const row = (k, v, cls) => el('div', { class: 'sp-row' }, el('span', { class: 'k', text: k }), el('span', { class: 'v' + (cls ? ' ' + cls : ''), text: v }));
  const btn = (key, cls, iconN, label, fn) => {
    const b = el('button', { class: 'btn ' + cls, type: 'button', 'data-f': key }, iconN && icon(iconN), el('span', { text: label }));
    // The popover redraws every 3 s: a button whose action still runs stays disabled in the new drawing too.
    if (popRunning.has(key)) b.disabled = true;
    b.addEventListener('click', () => { popRunning.add(key); busy(b, fn).finally(() => popRunning.delete(key)); }); return b;
  };

  const acts = [];
  if (tsDown) acts.push(el('div', { class: 'sp-acts' }, btn('reconnect', 'ghost', 'refresh', t('sysReconnect'),
    () => act(() => api('POST', `/api/bots/${encodeURIComponent(bot.id)}/reconnect`), t('reconnectSent')))));
  if (newer) {
    // TeamSpeak has the head then, so the update still needs to say what it is.
    if (tsDown) acts.push(el('p', { class: 'sp-warn' }, icon('download', 'ic sm'), el('span', { text: `${t('sysUpd')}: ${t('sysUpdSub', u.latest, u.current)}` })));
    const msg = updMsg.panda;
    if (msg) acts.push(el('p', { class: 'upd-msg ' + msg.kind, role: 'status' },
      msg.kind === 'busy' ? el('span', { class: 'spin', 'aria-hidden': 'true' }) : icon(msg.kind === 'err' ? 'alert' : 'check'),
      el('span', { text: typeof msg.text === 'function' ? msg.text() : msg.text })));
    if (!canUpdate) acts.push(el('p', { class: 'hint', text: t('updHow.' + u.install) }));
    // Only opens or closes the notes: no busy state, or the redrawn button would come out disabled and lose the focus.
    const notesBtn = u.notes ? el('button', { class: 'btn ghost', type: 'button', 'data-f': 'notes', 'aria-expanded': String(popNotes) }, el('span', { text: t('updNotes') })) : null;
    notesBtn?.addEventListener('click', () => { popNotes = !popNotes; renderPop(); });
    if (msg?.kind !== 'busy') acts.push(el('div', { class: 'sp-acts' }, canUpdate ? btn('update', 'primary', 'download', t('updNow'), async () => { await startUpgrade(); renderPop(); }) : null, notesBtn));
    if (popNotes && u.notes) acts.push(el('pre', { class: 'notes sp-notes', text: u.notes }));
  }

  const focus = document.activeElement?.dataset?.f;
  $('sys-pop-body').removeAttribute('aria-busy');
  $('sys-pop-body').replaceChildren(...[
    el('div', { class: 'sp-head ' + kind }, el('span', { class: 'sp-icon', 'aria-hidden': 'true' }, icon(iconName)),
      el('div', {}, el('strong', { id: 'sys-pop-title', text: title }), el('span', { class: 'sp-sub', text: sub }))),
    busyHost && (tsDown || newer) ? el('p', { class: 'sp-warn' }, icon('pulse', 'ic sm'), el('span', { text: t('sysBusySub', whole(m.cpuPercent)) })) : null,
    el('div', { class: 'sp-box' },
      bar(t('hPandaCpu'), t('usage', whole(p.cpuCorePercent), whole(cpuMax)), (p.cpuCorePercent || 0) / cpuMax * 100, cpuSrc),
      bar(t('hPandaRam'), ramMax ? t('usage', fmtBytes(p.memoryBytes), fmtBytes(ramMax)) : fmtBytes(p.memoryBytes), ramMax ? p.memoryBytes / ramMax * 100 : 0, ramSrc)),
    el('div', { class: 'sp-box rows' },
      bot ? row(t('hTs'), bot.state === 'connected' ? `${t('connected')} · ${t('listeners', bot.listeners)}` : stateText(bot.state), bot.state === 'connected' ? 'good' : bot.state === 'disconnected' ? 'bad' : '') : null,
      row(t('hUptime'), t('uptime', Math.floor(h.uptimeSeconds / 86400), Math.floor(h.uptimeSeconds / 3600) % 24, Math.floor(h.uptimeSeconds / 60) % 60)),
      row(t('hVersion'), 'v' + h.version)),
    ...acts].filter(Boolean));
  // The button that had the focus may be gone in the new drawing (Reconnect once the bot is back): keep it in the popover.
  if (focus) ($('sys-pop-body').querySelector(`[data-f="${focus}"]`) || $('sys-details')).focus();
}
$('tab-health').addEventListener('click', () => showSysTab('health'));
$('tab-logs').addEventListener('click', () => showSysTab('logs'));

function showSysTab(name) {
  store.set('panda.sysTab', name);
  for (const n of ['health', 'logs']) {
    $('tab-' + n).setAttribute('aria-selected', String(n === name));
    $('sys-' + n).hidden = n !== name;
  }
  clearTimeout(healthTimer);
  if (name === 'health') { stopLogs(); loadHealth(); renderUpdate(); checkUpdate(false); } else startLogs();
}

/* Updates: one row for Panda, one for yt-dlp, each with what is installed, what is newest and what
   an update did. GitHub is asked at most hourly by the server; "Check" asks right away. */
let updateInfo = null, updChecking = false, upgradeWatch = false;
const updMsg = { panda: null, yt: null };   // { kind: 'busy' | 'ok' | 'err', text }

async function checkUpdate(fresh, follow = true) {
  if (fresh) {
    updChecking = true;
    for (const k of ['panda', 'yt']) if (updMsg[k]?.kind !== 'busy') updMsg[k] = null;   // a running update stays
    renderUpdate();
  }
  const u = await api('GET', '/api/update' + (fresh ? '?fresh=true' : '')).catch(() => null);
  updChecking = false;
  if (u) { updateInfo = u; $('open-system').classList.toggle('badge-dot', !!u.newer); }
  renderUpdate();
  // An update started earlier (before a reload, or from another tab) is still running: follow it.
  if (!follow) return;
  if (u?.upgrading) waitForUpgrade(u.current);
  if (u?.ytDlpUpdating && updMsg.yt?.kind !== 'busy') updateYtDlp();
}

function renderUpdate() {
  const u = updateInfo;
  const button = (label, iconName, fn, primary) => {
    const b = el('button', { class: `btn sm ${primary ? 'primary' : 'ghost'}`, type: 'button' }, icon(iconName), el('span', { text: label }));
    b.addEventListener('click', () => busy(b, fn)); return b;
  };
  const check = button(t('updCheck'), 'refresh', () => checkUpdate(true));
  if (updChecking) { check.disabled = true; check.prepend(el('span', { class: 'spin', 'aria-hidden': 'true' })); }
  const when = u?.checkedAt && !u.error ? el('span', { class: 'hint', text: t('updChecked', playedAt(u.checkedAt)) }) : null;
  const sub = u?.error ? el('p', { class: 'hint bad', text: t('updUnreachable') }) : null;

  const item = ({ name, what, installed, newest, newer, msg, actions = [], hint }) => {
    const pill = msg?.kind === 'busy' ? null
      : !newest ? null
      : newer ? el('span', { class: 'upd-pill new', text: t('updNew') })
      : el('span', { class: 'upd-pill ok' }, icon('check'), el('span', { text: t('updOk') }));
    const status = msg && el('p', { class: 'upd-msg ' + msg.kind, role: 'status' },
      msg.kind === 'busy' ? el('span', { class: 'spin', 'aria-hidden': 'true' }) : icon(msg.kind === 'err' ? 'alert' : 'check'),
      el('span', { text: typeof msg.text === 'function' ? msg.text() : msg.text }));
    return el('div', { class: 'upd-item' },
      el('div', { class: 'upd-top' }, el('strong', { text: name }), pill),
      el('p', { class: 'hint', text: what }),
      el('div', { class: 'upd-versions' },
        el('span', {}, el('span', { class: 'k', text: t('updInstalled') }), el('b', { text: installed || t('missingTool') })),
        el('span', {}, el('span', { class: 'k', text: t('updNewest') }), el('b', { class: newer ? 'new' : '', text: newest || '—' }))),
      status, hint ? el('p', { class: 'hint', text: hint }) : null,
      actions.length && msg?.kind !== 'busy' ? el('div', { class: 'save-row' }, ...actions) : null);
  };

  const pandaActions = [];
  const canUpdate = u && (u.install === 'systemd' || u.install === 'self');
  if (u?.newer && canUpdate) pandaActions.push(button(t('updNow'), 'download', startUpgrade, true));
  if (u?.newer && u.notes) pandaActions.push(el('details', { class: 'upd-notes' }, el('summary', { text: t('updNotes') }), el('pre', { class: 'notes', text: u.notes })));
  if (u?.newer && u.url && safeUrl(u.url)) pandaActions.push(el('a', { class: 'btn ghost sm', href: safeUrl(u.url), target: '_blank', rel: 'noopener noreferrer' }, icon('ext'), el('span', { text: t('updRelease') })));
  // Unknown newest version (GitHub unreachable) or a missing yt-dlp: let them try anyway.
  const ytActions = u && (u.ytDlpNewer || !u.ytDlpLatest || !u.ytDlp) ? [button(t('ytUpdate'), 'download', updateYtDlp, !!u.ytDlpNewer)] : [];

  $('update').replaceChildren(
    el('div', { class: 'upd-head' }, el('h3', { text: t('updates') }), el('div', { class: 'upd-check' }, when, check)), sub ?? '',
    item({ name: 'Panda', what: t('updPandaWhat'), installed: u && 'v' + u.current, newest: u?.latest && 'v' + u.latest,
      newer: u?.newer, msg: updMsg.panda, actions: pandaActions,
      hint: u?.newer && !canUpdate ? t('updHow.' + u.install) : null }),
    canUpdate ? autoUpdateSwitch(u) : '',
    item({ name: 'yt-dlp', what: t('updYtWhat'), installed: u?.ytDlp, newest: u?.ytDlpLatest,
      newer: u?.ytDlpNewer, msg: updMsg.yt, actions: ytActions }));
  if (openMenu?.menu === $('sys-pop')) renderPop();   // an update's progress shows there too
}

// "Install updates by themselves": saved at once; Panda does it when no bot plays anything.
function autoUpdateSwitch(u) {
  const box = el('input', { type: 'checkbox' });
  box.checked = !!u.auto;
  box.addEventListener('change', async () => {
    try { await api('PUT', '/api/update/auto', { on: box.checked }); updateInfo.auto = box.checked; toast(t(box.checked ? 'updAutoOn' : 'updAutoOff')); }
    catch (e) { box.checked = !box.checked; toast(errText(e), 'err'); }
  });
  return el('div', { class: 'upd-auto' },
    el('label', { class: 'switch' }, box, el('span', { class: 'track', 'aria-hidden': 'true' }), el('span', { text: t('updAuto') })),
    el('p', { class: 'hint', text: t('updAutoHint') }));
}

async function startUpgrade() {
  if (upgradeWatch) return;
  updMsg.panda = { kind: 'busy', text: () => t('updStarted') }; renderUpdate();
  try { await api('POST', '/api/update'); }
  catch (e) { updMsg.panda = { kind: 'err', text: () => errText(e) }; return renderUpdate(); }
  await waitForUpgrade(updateInfo?.current);
}

/** The installer replaces Panda and restarts it; waits for the new version, then loads the new panel. */
async function waitForUpgrade(from) {
  if (upgradeWatch) return;
  upgradeWatch = true;
  updMsg.panda = { kind: 'busy', text: () => t('updStarted') }; renderUpdate();
  try {
    // Up to 16 minutes while the installer runs (systemd stops it after 15), 5 without any answer.
    for (let i = 0, idle = 0, gone = 0; i < 192 && gone < 60; i++) {
      await new Promise(r => setTimeout(r, 5000));
      // Fails while Panda restarts; the new Panda answers with its version.
      const p = await api('GET', '/api/update/progress').catch(() => null);
      if (!p) { gone++; continue; }
      gone = 0;
      if (p.version !== from) {
        updMsg.panda = { kind: 'ok', text: () => t('updDone', p.version) }; renderUpdate();
        setTimeout(() => location.reload(), 2000); return;
      }
      // "idle" twice in a row: the installer finished without bringing a new Panda.
      idle = p.state === 'idle' ? idle + 1 : 0;
      if (p.state === 'failed' || idle >= 2) {
        updMsg.panda = { kind: 'err', text: () => t('updFailed') }; renderUpdate(); return;
      }
    }
    updMsg.panda = { kind: 'err', text: () => t('updSlow') }; renderUpdate();
  } finally { upgradeWatch = false; }
}

async function updateYtDlp() {
  if (updMsg.yt?.kind === 'busy') return;
  updMsg.yt = { kind: 'busy', text: () => t('ytBusy') }; renderUpdate();
  try {
    const r = await api('POST', '/api/update/yt-dlp');
    updMsg.yt = r.result === 'updated' || r.result === 'installed' ? { kind: 'ok', text: () => t('ytDone', r.from, r.to) }
      : r.result === 'current' ? { kind: 'ok', text: () => t('ytCurrent', r.to) }
      : r.result === 'pending' ? { kind: 'busy', text: () => t('ytPending') }
      : r.result === 'reinstall' ? { kind: 'err', text: () => t('updHow.systemd-old') }
      : { kind: 'err', text: () => t('err.ytdlp-update-failed') };
  } catch (e) { updMsg.yt = { kind: 'err', text: () => errText(e) }; }
  if (updMsg.yt.kind === 'busy') updMsg.yt.kind = 'ok';   // nothing runs here any more; just a note
  await checkUpdate(false, false);   // following again would start the update again if systemd never picked it up
}

/** Refreshes every 3 s while the status tab is open. */
async function loadHealth(freshTools) {
  clearTimeout(healthTimer);
  try { renderHealth(await api('GET', '/api/system' + (freshTools === true ? '?fresh=true' : ''))); }
  catch (e) { if (e.status === 401) return; }
  if ($('system').open && !$('sys-health').hidden) healthTimer = setTimeout(loadHealth, 3000);
}

function renderHealth(h) {
  const box = $('health');
  // Rings and bars move from their last value instead of jumping (the view is rebuilt every 3 s).
  const was = {}, moves = [];
  for (const e of box.querySelectorAll('[data-k]')) was[e.dataset.k] = e.dataset.to;
  const clamp = p => Math.min(100, Math.max(0, p || 0));
  const level = p => p >= 90 ? ' bad' : p >= 75 ? ' warn' : '';
  const grow = (e, k, p, set) => {
    e.dataset.k = k; e.dataset.to = clamp(p);
    set(e, was[k] ?? 0); moves.push(() => set(e, e.dataset.to));
    return e;
  };
  const whole = new Intl.NumberFormat(locale(), { style: 'percent', maximumFractionDigits: 0 });
  const kv = (k, v, bad) => el('div', { class: 'kv' }, el('span', { class: 'k', text: k }), el('span', { class: 'v' + (bad ? ' bad' : ''), text: v }));
  const meter = (k, p) => el('div', { class: 'meter' + level(p) }, grow(el('span'), k, p, (e, v) => { e.style.width = v + '%'; }));
  /** p = null: nothing to measure against; text is shown instead of a percentage. */
  const ring = (k, p, text) => {
    const label = text ?? whole.format(p / 100);
    return grow(el('div', { class: 'ring' + (p == null ? '' : level(p)), role: 'img', 'aria-label': label }, el('span', { text: label })),
      k, p, (e, v) => e.style.setProperty('--p', v));
  };
  const title = (emoji, text) => el('h3', {}, el('span', { 'aria-hidden': 'true', text: emoji }), document.createTextNode(text));
  const card = (emoji, name, ...kids) => el('section', { class: 'hcard' }, title(emoji, name), ...kids);
  const gauge = (emoji, name, r, big, cap, ...foot) => el('section', { class: 'hcard gauge' }, title(emoji, name), r,
    el('div', { class: 'gauge-main' }, el('strong', { text: big }), el('span', { class: 'muted', text: cap })),
    el('div', { class: 'gauge-foot' }, ...foot));
  const up = h.uptimeSeconds, m = h.machine, c = h.container, d = h.disk, L = h.library;
  const fmtThreads = n => t('threads', n, n.toLocaleString(locale(), { maximumFractionDigits: 2 }));
  // When running in a container with cgroup limits, show the plan's CPU/RAM as the gauge and keep the host on its own line.
  const hasCpuPlan = c?.cpuCores != null;
  const cpuRingPct = hasCpuPlan ? (c.cpuPercent ?? h.process.cpuPercent) : m.cpuPercent;
  const cpuMain = fmtThreads(hasCpuPlan ? c.cpuCores : m.cores);
  const cpuCap = hasCpuPlan ? t('hPlan') : t('hMachine');
  const cpuHostRow = hasCpuPlan
    ? kv(t('hHost'), m.cpuPercent != null ? `${pct(m.cpuPercent)} · ${fmtThreads(m.cores)}` : fmtThreads(m.cores))
    : null;

  const hasMemPlan = c?.memoryLimitBytes != null;
  const memTotal = hasMemPlan ? c.memoryLimitBytes : m.memoryTotalBytes;
  const memUsed = hasMemPlan ? (c.memoryUsedBytes ?? h.process.memoryBytes) : m.memoryUsedBytes;
  const ram = memUsed != null && memTotal ? memUsed / memTotal * 100 : null;
  const ramCap = hasMemPlan ? t('hPlan') : t('hMachine');
  const ramHostRow = hasMemPlan && m.memoryTotalBytes
    ? kv(t('hHost'), m.memoryUsedBytes != null ? t('usage', fmtBytes(m.memoryUsedBytes), fmtBytes(m.memoryTotalBytes)) : fmtBytes(m.memoryTotalBytes))
    : null;

  const disk = d ? (1 - d.freeBytes / d.totalBytes) * 100 : null;
  const lib = L.limitBytes > 0 ? L.usedBytes / L.limitBytes * 100 : null;

  const bots = h.bots.map(b => el('div', { class: 'hbot', 'data-state': b.state },
    el('span', { class: 'nm', 'data-state': b.state }, el('span', { class: 'dot' }), document.createTextNode(b.nickname)),
    el('span', { class: 'muted', text: b.state === 'connected'
      ? [b.server, b.channel, t('listeners', b.listeners)].filter(Boolean).join(' · ')
      : `${stateText(b.state)} · ${b.address}` }),
    b.error && b.state !== 'connected' ? el('span', { class: 'err', text: b.error }) : null));

  box.replaceChildren(
    el('div', { class: 'gauges' },
      gauge('⚡', t('hCpu'), ring('cpu', cpuRingPct, cpuRingPct == null ? '—' : null), cpuMain, cpuCap,
        kv(t('hThis'), pct(h.process.cpuPercent)), meter('cpu-panda', h.process.cpuPercent), cpuHostRow),
      gauge('🧠', t('hRam'), ring('ram', ram, ram == null ? '—' : null),
        memTotal ? (ram != null ? t('usage', fmtBytes(memUsed), fmtBytes(memTotal)) : fmtBytes(memTotal)) : '—',
        ramCap, kv(t('hThis'), fmtBytes(h.process.memoryBytes)),
        memTotal ? meter('ram-panda', h.process.memoryBytes / memTotal * 100) : null, ramHostRow),
      gauge('💾', t('hDisk'), ring('disk', disk, d ? null : '—'),
        d ? `${fmtBytes(d.freeBytes)} ${t('hFree')}` : '—',
        d ? t('hUsed', fmtBytes(d.totalBytes - d.freeBytes), fmtBytes(d.totalBytes)) : '',
        d ? kv(d.path, fmtBytes(d.totalBytes)) : null),
      gauge('📚', t('hLib'), ring('lib', lib, lib == null ? '∞' : null),
        t('requests', L.count), L.enabled ? t('hLibUsed', fmtBytes(L.usedBytes)) : t('hLibOff'),
        kv(t('hLimit'), L.limitBytes > 0 ? fmtBytes(L.limitBytes) : t('hNoLimit')))),
    el('div', { class: 'infos' },
      card('🎧', t('hTs'), ...bots),
      card('🐼', t('hPanda'),
        kv(t('hVersion'), 'v' + h.version),
        kv(t('hUptime'), t('uptime', Math.floor(up / 86400), Math.floor(up / 3600) % 24, Math.floor(up / 60) % 60)),
        kv(t('hRuntime'), h.runtime), kv(t('hOs'), h.os),
        kv('ffmpeg', h.tools.ffmpeg || t('missingTool'), !h.tools.ffmpeg))));
  void box.offsetWidth;   // lay out the old values first so the change animates
  moves.forEach(f => f());
}

/* Logs: the server sends what it has, then new lines in batches. */
function startLogs() {
  stopLogs();
  logEs = new EventSource('/api/system/logs?after=' + logLast);
  logEs.onmessage = ev => { try { addLogs(JSON.parse(ev.data)); } catch {} };
  // The browser retries by itself, but not after an error page (a proxy's 502 while Panda restarts).
  const mine = logEs;
  logEs.onerror = () => { if (mine.readyState === EventSource.CLOSED) setTimeout(() => { if (logEs === mine) startLogs(); }, 3000); };
  renderLogs();
}
function stopLogs() { if (logEs) { logEs.close(); logEs = null; } }

function logVisible(e) {
  const q = $('log-q').value.trim().toLowerCase();
  return LEVELS[e.level] >= LEVELS[$('log-level').value] && (!q || `${e.source} ${e.message}`.toLowerCase().includes(q));
}
function logRow(e) {
  const d = new Date(e.time);
  const row = el('div', { class: 'll ' + e.level },
    el('time', { datetime: e.time, title: d.toLocaleString(locale()), text: d.toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit', second: '2-digit' }) }),
    // Upper case in code: CSS would make "info" "İNFO" on a Turkish page.
    el('span', { class: 'lv', text: e.level.toUpperCase() }), el('span', { class: 'src', text: e.source }), el('span', { class: 'msg', text: e.message }));
  row.dataset.seq = e.seq;
  return row;
}
function addLogs(batch) {
  const fresh = batch.filter(e => e.seq > logLast);   // a reconnect sends some lines again
  if (!fresh.length) return;
  logLast = fresh.at(-1).seq;
  logLines.push(...fresh);
  const list = $('log-list');
  if (logLines.length > 2000) {
    logLines.splice(0, logLines.length - 2000);
    while (list.firstElementChild && +list.firstElementChild.dataset.seq < logLines[0].seq) list.firstElementChild.remove();
  }
  list.append(...fresh.filter(logVisible).map(logRow));
  $('log-empty').hidden = list.childElementCount > 0;
  if ($('log-follow').checked) list.scrollTop = list.scrollHeight;
}
function renderLogs() {
  const list = $('log-list');
  list.replaceChildren(...logLines.filter(logVisible).map(logRow));
  $('log-empty').hidden = list.childElementCount > 0 || !logLines.length;
  if ($('log-follow').checked) list.scrollTop = list.scrollHeight;
}
$('log-level').addEventListener('change', renderLogs);
$('log-q').addEventListener('input', debounce(renderLogs, 200));
$('log-follow').addEventListener('change', e => { if (e.target.checked) $('log-list').scrollTop = $('log-list').scrollHeight; });
// Scrolling up to read stops following; scrolling back to the end follows again.
$('log-list').addEventListener('scroll', () => {
  const l = $('log-list');
  $('log-follow').checked = l.scrollHeight - l.scrollTop - l.clientHeight < 30;
}, { passive: true });

/* ---------------- keyboard nicety & start ---------------- */
document.addEventListener('keydown', e => {
  if (e.key === '/' && !$('app').hidden && !e.target.closest('input,textarea,select,dialog')) { e.preventDefault(); $('add-q').focus(); }
});

/* ---------------- a bot owner's account (#owner=… from !panel) ---------------- */
const ownerToken = (location.hash.match(/^#owner=([A-Za-z0-9_-]{20,100})$/) || [])[1];
// A TeamSpeak name as a panel user name: letters, digits, ".", "_" and "-", 2 to 32 of them.
const asUserName = n => { const s = (n || '').normalize('NFKC').replace(/[^\p{L}\p{N}._-]+/gu, '_').replace(/^_+|_+$/g, '').slice(0, 32); return s.length >= 2 ? s : ''; };
async function showOwner() {
  $('app').hidden = true; $('login').hidden = false; $('login-form').hidden = true; $('owner-form').hidden = false;
  let r = null;
  try { r = await api('POST', '/api/owner/check', { token: ownerToken }); } catch (e) { $('owner-err').textContent = errText(e); }
  $('owner-go').disabled = !r;
  if (!r) return;
  $('owner-intro').textContent = r.account ? t('ownerHas', r.account) : t('ownerIntro');
  $('owner-name').value = r.account || asUserName(r.name);
  $('owner-name').readOnly = !!r.account;
  ($('owner-name').value ? $('owner-pw') : $('owner-name')).focus();
}
$('owner-form').addEventListener('submit', async e => {
  e.preventDefault();
  $('owner-err').textContent = '';
  if ($('owner-pw').value !== $('owner-pw2').value) { $('owner-err').textContent = t('ownerMismatch'); return; }
  await busy($('owner-go'), async () => {
    try {
      const name = $('owner-name').value.trim();
      await api('POST', '/api/owner', { token: ownerToken, name, password: $('owner-pw').value });
      store.set('panda.user', name);
      // The link is used up: it leaves the address (and the history).
      history.replaceState(null, '', location.pathname + location.search);
      $('owner-pw').value = $('owner-pw2').value = '';
      updatePwRules();
      $('owner-form').hidden = true; $('login-form').hidden = false;
      await boot();
    } catch (err) { $('owner-err').textContent = errText(err); }
  });
});

// Plain HTTP over the network: passwords travel unencrypted unless HTTPS or a proxy is in front.
const plainHttp = location.protocol === 'http:' && !/^(localhost|127\.0\.0\.1|\[::1\]|.*\.localhost)$/i.test(location.hostname);
document.querySelectorAll('.js-http-warn').forEach(e => { e.hidden = !plainHttp; });

applyTheme();
applyLang();
if (ownerToken) showOwner(); else boot();
