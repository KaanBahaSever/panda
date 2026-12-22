// Panda 🐼 — a tiny music bot for TeamSpeak 6.
// Licensed under the Open Software License version 3.0.
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.DataProtection;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.Extensions.FileProviders;
using Panda;

Console.OutputEncoding = System.Text.Encoding.UTF8; // emoji in logs on Windows consoles

const string Usage = "usage: panda [--data <dir>] [version | set-password <password> [user]]";
// Anything unknown stops here: it must not start a full Panda (with a new data folder) by accident.
string? afterPid = null;   // set by an update on Windows (SelfUpdate.cs), before any command
var command = false;
for (int i = 0; i < args.Length; i++)
{
	if (args[i] == "--data" && i + 1 < args.Length) i++;
	else if (args[i] == "--after" && i + 1 < args.Length) afterPid = args[++i];
	else if (args[i] is "version" or "--version" or "-v")
	{
		Console.WriteLine(PanelApi.Version);
		return 0;
	}
	else if (args[i] is "-h" or "--help")
	{
		Console.WriteLine(Usage);
		return 0;
	}
	else if (args[i] == "set-password") { command = true; break; }   // what follows is its own (a password may start with "-")
	else
	{
		Console.Error.WriteLine(Usage);
		return 1;
	}
}

if (!command)
{
	// Started by an update (SelfUpdate.cs): the Panda it replaces finishes stopping first.
	Updates.AfterUpdate(afterPid);
	// A new version that didn't get going twice: the previous one comes back.
	if (Updates.TrialFailedBefore()) { Updates.StartAgain(); return 1; }
}
var dataDir = Path.GetFullPath(
	ArgValue(args, "--data") ?? Environment.GetEnvironmentVariable("PANDA_DATA") ?? "data");
Directory.CreateDirectory(dataDir);
// A backup restored from the panel waits here until Panda starts again, before anything is loaded.
if (Backup.ApplyPending(dataDir)) Console.WriteLine("Restored a backup from the panel.");
var configPath = Path.Combine(dataDir, "config.json");
var config = PandaConfig.Load(configPath);

switch (command ? "set-password" : null)
{
case "set-password":
{
	// panda set-password <password> [user]: also creates the user (as an admin) when it doesn't exist,
	// so it doubles as the way back in when every admin password is lost.
	var rest = args.SkipWhile(a => a != "set-password").Skip(1).ToArray();
	var pw = rest.FirstOrDefault();
	var name = rest.ElementAtOrDefault(1) ?? config.Panel.Users.FirstOrDefault(u => u.Role == Roles.Admin)?.Name ?? "admin";
	if (!PanelUser.IsValidName(name) || PasswordPolicy.Validate(pw, name) is { } pwErr)
	{
		var why = !PanelUser.IsValidName(name) ? "invalid user name"
			: pw is null || pw.Length < PasswordPolicy.MinLength ? $"at least {PasswordPolicy.MinLength} characters"
			: pw.Length > PasswordPolicy.MaxLength ? $"at most {PasswordPolicy.MaxLength} characters"
			: "that password is too common";
		Console.Error.WriteLine($"usage: panda set-password <password> [user]   ({why}; default user: the first admin)");
		return 1;
	}
	var user = config.SetUser(name, pw!);
	Console.WriteLine($"Panel password of \"{user.Name}\" updated.");
	return 0;
}
case null:
	break;
default:
	Console.Error.WriteLine(Usage);
	return 1;
}

// First start: write a config with defaults and an "admin" user with a random password.
if (config.Panel.Users.Count == 0)
{
	var pw = PasswordHasher.Generate();
	config.SetUser("admin", pw, Roles.Admin);
	Console.WriteLine($"""

		  🐼  Panda is starting for the first time.
		      Panel login: admin / {pw}
		      (change it in the panel under Settings)

		""");
}
// Links people send may point into the local network only when the settings say so.
Web.AllowLocalLinks = () => config.Sources.LocalLinks;
if (Web.Rewriting) Console.WriteLine("PANDA_TEST_REWRITE is set: music service requests go to a test server.");
var cookies = Path.Combine(dataDir, "cookies.txt");
if (config.YouTube.CookiesFile.Length == 0 && File.Exists(cookies))
	config.YouTube.CookiesFile = cookies;
config.Save();

// panel.https: the panel's own certificate, or a self-signed one made now.
PanelCertificate? certificate = null;
var madeCertificate = false;
if (config.Panel.Https.Enabled)
{
	try { certificate = PanelCertificate.Load(config.Panel.Https, dataDir, config.Panel, out madeCertificate); }
	catch (InvalidOperationException ex)
	{
		Console.Error.WriteLine(ex.Message);
		return 1;
	}
}
var scheme = certificate != null ? "https" : "http";

// The latest log lines also stay in memory for the panel's log screen.
var logBuffer = new LogBuffer();
TSLibLogging.Configure(logBuffer);

var builder = WebApplication.CreateSlimBuilder(new WebApplicationOptions { Args = [], ContentRootPath = dataDir });
builder.Logging.ClearProviders();
builder.Logging.AddSimpleConsole(o => { o.SingleLine = true; o.TimestampFormat = "HH:mm:ss "; });
builder.Logging.AddProvider(logBuffer);
builder.Logging.AddFilter("Microsoft", LogLevel.Warning);
// Keys live in the data folder, which is already private to the panda user.
builder.Logging.AddFilter("Microsoft.AspNetCore.DataProtection", LogLevel.Error);
if (certificate == null)
	builder.WebHost.UseUrls($"http://{config.Panel.Listen}:{config.Panel.Port}");
else
	builder.WebHost.ConfigureKestrel(k =>
	{
		// Each connection takes the certificate as it is now (renewed files are read again) with its chain.
		var tls = new Microsoft.AspNetCore.Server.Kestrel.Https.TlsHandshakeCallbackOptions
		{
			OnConnection = _ => ValueTask.FromResult(new System.Net.Security.SslServerAuthenticationOptions
			{
				ServerCertificateContext = certificate.Context,
				ApplicationProtocols = [System.Net.Security.SslApplicationProtocol.Http11],
			}),
		};
		void Https(Microsoft.AspNetCore.Server.Kestrel.Core.ListenOptions o)
		{
			o.Protocols = Microsoft.AspNetCore.Server.Kestrel.Core.HttpProtocols.Http1;
			o.UseHttps(tls);
		}
		var listen = config.Panel.Listen.Trim();
		if (System.Net.IPAddress.TryParse(listen.Trim('[', ']'), out var ip)) k.Listen(ip, config.Panel.Port, Https);
		else if (listen.Equals("localhost", StringComparison.OrdinalIgnoreCase)) k.ListenLocalhost(config.Panel.Port, Https);
		else k.ListenAnyIP(config.Panel.Port, Https);   // "*", "+" or a name, as with plain HTTP
	});

builder.Services.ConfigureHttpJsonOptions(o =>
	o.SerializerOptions.Encoder = System.Text.Encodings.Web.JavaScriptEncoder.UnsafeRelaxedJsonEscaping);
builder.Services.AddSingleton(config);
builder.Services.AddSingleton(new DataPaths(dataDir));
builder.Services.AddSingleton<YouTube>();
builder.Services.AddSingleton<Library>();
builder.Services.AddSingleton<Playlists>();
builder.Services.AddSingleton<SponsorBlock>();
builder.Services.AddSingleton<RadioBrowser>();
builder.Services.AddSingleton<RadioFavorites>();
builder.Services.AddSingleton<RadioNames>();
builder.Services.AddSingleton<OnAir>();
builder.Services.AddSingleton<OwnerLinks>();
builder.Services.AddSingleton<SessionRevocation>();
builder.Services.AddSingleton<Sources>();
builder.Services.AddSingleton<BotShared>();
builder.Services.AddSingleton(logBuffer);
builder.Services.AddSingleton<BotManager>();
builder.Services.AddSingleton<SystemInfo>();
builder.Services.AddSingleton<Stats>();
builder.Services.AddSingleton<Updates>();
builder.Services.AddHostedService(sp => sp.GetRequiredService<BotManager>());
builder.Services.AddHostedService<Scheduler>();

var keysDir = new DirectoryInfo(Path.Combine(dataDir, "keys"));
keysDir.Create();
if (!OperatingSystem.IsWindows())
	File.SetUnixFileMode(keysDir.FullName, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
builder.Services.AddDataProtection()
	.PersistKeysToFileSystem(keysDir)
	.SetApplicationName("panda");
builder.Services.AddAuthentication("panda")
	.AddPolicyScheme("panda", "cookie or API key", o =>
		o.ForwardDefaultSelector = ctx => ApiKeyAuth.KeyOf(ctx.Request) != null ? ApiKeyAuth.Name : CookieAuthenticationDefaults.AuthenticationScheme)
	.AddScheme<Microsoft.AspNetCore.Authentication.AuthenticationSchemeOptions, ApiKeyAuth>(ApiKeyAuth.Name, null)
	.AddCookie(o =>
	{
		o.Cookie.Name = "panda_session";
		o.Cookie.HttpOnly = true;
		o.Cookie.SameSite = SameSiteMode.Strict;
		if (certificate != null) o.Cookie.SecurePolicy = CookieSecurePolicy.Always;
		o.ExpireTimeSpan = TimeSpan.FromDays(30);
		o.SlidingExpiration = true;
		o.Events.OnRedirectToLogin = ctx => { ctx.Response.StatusCode = 401; return Task.CompletedTask; };
		o.Events.OnRedirectToAccessDenied = ctx => { ctx.Response.StatusCode = 403; return Task.CompletedTask; };
		o.Events.OnValidatePrincipal = PanelApi.ValidateSession;
	});
builder.Services.AddAuthorizationBuilder()
	.AddPolicy(Roles.Admin, p => p.RequireRole(Roles.Admin))
	// Running one bot: admins, and owners for their own bots (PanelApi checks which bot).
	.AddPolicy(PanelApi.ManageBot, p => p.RequireRole(Roles.Admin, Roles.Owner));

var app = builder.Build();
// Route yt-dlp temp extraction to disk and immediately reclaim any orphaned _MEI* RAM/temp folders
// left behind by earlier runs or versions (including systemd PrivateTmp across in-place self-updates).
YtDlpTemp.Initialize(dataDir, app.Logger);

// Behind a proxy (Caddy, nginx) every request comes from it: the visitor's own address is in X-Forwarded-For,
// believed only from the proxy (this machine, or one named in panel.trustedProxies). The login guard counts
// wrong passwords per visitor, and the session cookie is Secure on HTTPS.
var forwarded = new ForwardedHeadersOptions { ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto };
foreach (var proxy in config.Panel.TrustedProxies)
{
	var parts = proxy.Trim().Split('/');
	if (!System.Net.IPAddress.TryParse(parts[0], out var address))
		app.Logger.LogWarning("panel.trustedProxies: {Proxy} is not an address", proxy);
	else if (parts.Length == 1) forwarded.KnownProxies.Add(address);
	else if (parts.Length == 2 && int.TryParse(parts[1], out var bits) && bits >= 0 && bits <= (address.AddressFamily == System.Net.Sockets.AddressFamily.InterNetwork ? 32 : 128))
		forwarded.KnownIPNetworks.Add(new System.Net.IPNetwork(address, bits));
	else app.Logger.LogWarning("panel.trustedProxies: {Proxy} is not an address", proxy);
}
app.UseForwardedHeaders(forwarded);
// Then Cloudflare (panel.trustCloudflare), straight or through the proxy above: the visitor from CF-Connecting-IP.
if (config.Panel.TrustCloudflare)
	app.Use((ctx, next) =>
	{
		if (Cloudflare.Visitor(ctx.Connection.RemoteIpAddress, ctx.Request.Headers["CF-Connecting-IP"]) is { } visitor)
		{
			ctx.Connection.RemoteIpAddress = visitor;
			var proto = ctx.Request.Headers["X-Forwarded-Proto"].ToString();
			if (proto is "https" or "http") ctx.Request.Scheme = proto;
		}
		return next();
	});
if (certificate != null)
{
	certificate.Log = app.Logger;
	if (madeCertificate)
		app.Logger.LogWarning("panel.https: made a self-signed certificate ({Cert}); browsers warn about it once. SHA-256 {Fingerprint}",
			Path.GetFullPath(config.Panel.Https.CertFile, dataDir), PanelCertificate.Fingerprint(certificate.Current));
	else
		app.Logger.LogInformation("panel.https: {Subject}, valid until {Until:yyyy-MM-dd}, SHA-256 {Fingerprint}",
			certificate.Current.Subject, certificate.Current.NotAfter, PanelCertificate.Fingerprint(certificate.Current));
	// panel.https.hsts: browsers keep to HTTPS on this name for a year, on every port (not its subdomains).
	if (config.Panel.Https.Hsts)
		app.Use((ctx, next) =>
		{
			ctx.Response.Headers.StrictTransportSecurity = "max-age=31536000";
			return next();
		});
}

app.Use((ctx, next) =>
{
	SecurityHeaders.Apply(ctx.Response.Headers);
	return next();
});

var panelFiles = new ManifestEmbeddedFileProvider(typeof(PanelApi).Assembly, "wwwroot");
// The page asks for its script and styles by version, so a browser holding an older panel gets the
// new one right after an update.
string indexHtml;
using (var reader = new StreamReader(panelFiles.GetFileInfo("index.html").CreateReadStream()))
	indexHtml = reader.ReadToEnd()
		.Replace("href=\"style.css\"", $"href=\"style.css?v={PanelApi.Version}\"")
		.Replace("src=\"theme.js\"", $"src=\"theme.js?v={PanelApi.Version}\"")
		.Replace("src=\"app.js\"", $"src=\"app.js?v={PanelApi.Version}\"");
app.Use(async (ctx, next) =>
{
	if (ctx.Request.Path.Value is "/" or "/index.html" && (HttpMethods.IsGet(ctx.Request.Method) || HttpMethods.IsHead(ctx.Request.Method)))
	{
		ctx.Response.ContentType = "text/html; charset=utf-8";
		ctx.Response.Headers.CacheControl = "no-cache";
		await ctx.Response.WriteAsync(indexHtml);
		return;
	}
	await next();
});
// Always asked again (answered "not modified" when unchanged), so an updated Panda shows its new panel.
app.UseStaticFiles(new StaticFileOptions
{
	FileProvider = panelFiles,
	OnPrepareResponse = c => c.Context.Response.Headers.CacheControl = "no-cache",
});
app.UseAuthentication();
app.UseAuthorization();
PanelApi.Map(app);

if (config.Panel.PublicUrl.Length > 0)
	app.Logger.LogInformation("🐼 Panda {Version} — panel on {Url} ({Scheme}://{Listen}:{Port}), data in {Data}",
		PanelApi.Version, config.Panel.PublicUrl, scheme, config.Panel.Listen, config.Panel.Port, dataDir);
else
	app.Logger.LogInformation("🐼 Panda {Version} — panel on {Scheme}://{Listen}:{Port}, data in {Data}",
		PanelApi.Version, scheme, config.Panel.Listen, config.Panel.Port, dataDir);
// A console window closed on Windows (SIGHUP there) or the terminal gone on Linux: stop properly, so the
// queue is saved for the next start. Windows ends the process ~5 s after the window closes, so this waits.
using var hangUp = System.Runtime.InteropServices.PosixSignalRegistration.Create(System.Runtime.InteropServices.PosixSignal.SIGHUP, ctx =>
{
	ctx.Cancel = true;
	app.Lifetime.StopApplication();
	app.Lifetime.ApplicationStopped.WaitHandle.WaitOne(TimeSpan.FromSeconds(4));
});
if (Updates.TestReleases != null) Console.WriteLine($"PANDA_TEST_RELEASES is set: updates come from {Updates.TestReleases}.");
// A Panda put in place by an update has passed once it has run two minutes.
app.Lifetime.ApplicationStarted.Register(() => _ = Task.Delay(TimeSpan.FromMinutes(2), app.Lifetime.ApplicationStopping)
	.ContinueWith(t => { if (!t.IsCanceled) Updates.TrialPassed(); }));
try { await app.RunAsync(); }
catch (Exception ex) when (Updates.RollBackIfOnTrial(ex.Message))
{
	// The new version can't start (a port, a setting it doesn't take): the previous one runs again.
	Console.Error.WriteLine(ex);
	Updates.StartAgain();
	return 1;
}
// An update on Linux or macOS: this process turns into the new program, now that the queue is saved.
if (Updates.ExecAfterStop is { } next) Updates.ExecNow(next);
// 3 after a restore: the service manager starts Panda again (systemd Restart=on-failure).
return Environment.ExitCode;

static string? ArgValue(string[] args, string name)
{
	var i = Array.IndexOf(args, name);
	return i >= 0 && i + 1 < args.Length ? args[i + 1] : null;
}
