using System.Diagnostics;
using System.Runtime.InteropServices;

namespace Panda;

/// <summary>Summary of an orphan yt-dlp <c>_MEI*</c> cleanup pass.</summary>
public sealed record SweepReport(int RemovedDirs, long ReclaimedBytes);

/// <summary>
/// Prevents and auto-heals PyInstaller <c>yt-dlp</c> <c>_MEI*</c> RAM/temp leaks with zero user setup:
/// <list type="number">
/// <item>Routes <c>TMPDIR</c>/<c>TEMP</c>/<c>TMP</c> for <c>yt-dlp</c> children to a disk folder under Panda's data directory (unless mounted <c>noexec</c> on Linux).</item>
/// <item>Stops <c>yt-dlp</c> gracefully (closing pipes and sending <c>SIGTERM</c> on Unix) so PyInstaller deletes its own <c>_MEI*</c> directory before any hard-kill fallback.</item>
/// <item>Auto-detects and removes orphaned <c>yt-dlp</c> <c>_MEI*</c> folders in both Panda's disk temp folder and system <c>/tmp</c> (including systemd <c>PrivateTmp</c> across in-place updates) while never touching live processes or unrelated PyInstaller apps.</item>
/// </list>
/// </summary>
public static class YtDlpTemp
{
	/// <summary>Grace window after pipe close / <c>SIGTERM</c> before falling back to hard kill.</summary>
	public static readonly TimeSpan GracefulStopTimeout = TimeSpan.FromMilliseconds(2500);

	/// <summary>Minimum age before sweeping orphaned <c>yt-dlp</c> <c>_MEI*</c> dirs in shared system temp on non-Linux hosts.</summary>
	public static readonly TimeSpan SystemTempMinAge = TimeSpan.FromMinutes(5);

	static readonly TimeSpan LinuxSystemTempMinAge = TimeSpan.FromSeconds(10);

	static int activeYtDlp;
	static string? configuredDataDir;

	/// <summary>Number of <c>yt-dlp</c> child processes currently tracked by Panda.</summary>
	public static int ActiveCount => Volatile.Read(ref activeYtDlp);

	sealed class ActiveGuard : IDisposable
	{
		int disposed;
		public ActiveGuard() => Interlocked.Increment(ref activeYtDlp);
		public void Dispose()
		{
			if (Interlocked.Exchange(ref disposed, 1) == 0)
				Interlocked.Decrement(ref activeYtDlp);
		}
	}

	/// <summary>Tracks a running <c>yt-dlp</c> child process until disposed.</summary>
	public static IDisposable TrackProcess() => new ActiveGuard();

	/// <summary>
	/// Records Panda's data directory, prepares disk temp folders, and immediately sweeps any orphaned
	/// <c>yt-dlp</c> <c>_MEI*</c> folders (including RAM-backed <c>/tmp</c> left over from older versions).
	/// </summary>
	public static SweepReport Initialize(string dataDirectory, ILogger? log = null)
	{
		configuredDataDir = Path.GetFullPath(dataDirectory);
		_ = GetDiskTempDir(configuredDataDir);
		return SweepAndLog(includeSystemTemp: true, log);
	}

	/// <summary>
	/// Returns a disk-backed temporary directory inside Panda's data folder, or <c>null</c> if unavailable
	/// or mounted <c>noexec</c> on Linux (where PyInstaller cannot <c>dlopen</c> extracted libraries).
	/// </summary>
	public static string? GetDiskTempDir(string? explicitDataDir = null)
	{
		var baseDir = explicitDataDir ?? configuredDataDir;
		if (string.IsNullOrWhiteSpace(baseDir)) return null;
		var dir = Path.Combine(baseDir, "ytdlp-tmp");
		try
		{
			Directory.CreateDirectory(dir);
			if (!OperatingSystem.IsWindows())
				File.SetUnixFileMode(dir, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
			if (OperatingSystem.IsLinux() && File.Exists("/proc/self/mountinfo"))
			{
				var mountinfo = File.ReadAllText("/proc/self/mountinfo");
				if (IsMountNoExec(Path.GetFullPath(dir), mountinfo))
					return null;
			}
			return dir;
		}
		catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
		{
			return null;
		}
	}

	/// <summary>
	/// Working directory for <c>yt-dlp</c> HLS fragments (<c>--Frag*</c>), kept on disk under Panda's data
	/// directory instead of RAM-backed <c>/tmp</c>.
	/// </summary>
	public static string GetWorkDir(string? explicitDataDir = null)
	{
		var baseDir = explicitDataDir ?? configuredDataDir;
		var dir = string.IsNullOrWhiteSpace(baseDir)
			? Path.Combine(Path.GetTempPath(), $"panda-ytdlp-{Environment.UserName}-{Environment.ProcessId}")
			: Path.Combine(baseDir, "ytdlp-work");
		try
		{
			if (Directory.Exists(dir) && new DirectoryInfo(dir).LinkTarget is null)
			{
				// Empty stale HLS fragments from earlier runs without removing the folder itself.
				foreach (var entry in Directory.EnumerateFileSystemEntries(dir))
				{
					try
					{
						if (Directory.Exists(entry) && new DirectoryInfo(entry).LinkTarget is null)
							Directory.Delete(entry, recursive: true);
						else
							File.Delete(entry);
					}
					catch { }
				}
			}
			else
			{
				Directory.CreateDirectory(dir);
			}
			if (!OperatingSystem.IsWindows())
				File.SetUnixFileMode(dir, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
		}
		catch (Exception ex) when (ex is IOException or UnauthorizedAccessException) { }
		return dir;
	}

	/// <summary>Routes <c>TMPDIR</c>/<c>TEMP</c>/<c>TMP</c> of a <c>yt-dlp</c> child process to disk.</summary>
	public static void ApplyEnvironment(ProcessStartInfo psi, string? explicitDataDir = null)
	{
		if (GetDiskTempDir(explicitDataDir) is not { } dir) return;
		psi.Environment["TMPDIR"] = dir;
		psi.Environment["TEMP"] = dir;
		psi.Environment["TMP"] = dir;
	}

	/// <summary>Parses Linux <c>/proc/self/mountinfo</c> to check if the mount covering <paramref name="path"/> is <c>noexec</c>.</summary>
	public static bool IsMountNoExec(string path, string mountinfo)
	{
		var bestLen = 0;
		var bestNoExec = false;
		foreach (var rawLine in mountinfo.Split('\n', StringSplitOptions.RemoveEmptyEntries))
		{
			var sep = rawLine.IndexOf(" - ", StringComparison.Ordinal);
			if (sep < 0) continue;
			var left = rawLine[..sep].Split(' ');
			if (left.Length < 6) continue;
			var mountPoint = UnescapeMountPath(left[4]);
			var mountOpts = left[5];
			var right = rawLine[(sep + 3)..].Split(' ');
			var superOpts = right.Length >= 3 ? right[2] : "";

			var matches = mountPoint == "/"
				? path.StartsWith('/')
				: path == mountPoint || (path.StartsWith(mountPoint, StringComparison.Ordinal) && path.Length > mountPoint.Length && path[mountPoint.Length] == '/');
			if (!matches || mountPoint.Length < bestLen) continue;
			bestLen = mountPoint.Length;
			bestNoExec = HasOption(mountOpts, "noexec") || HasOption(superOpts, "noexec");
		}
		return bestNoExec;
	}

	static bool HasOption(string csv, string flag)
	{
		foreach (var part in csv.Split(','))
			if (part == flag) return true;
		return false;
	}

	static string UnescapeMountPath(string raw)
	{
		if (!raw.Contains('\\')) return raw;
		var bytes = new List<byte>(raw.Length);
		for (var i = 0; i < raw.Length;)
		{
			if (raw[i] == '\\' && i + 3 < raw.Length
				&& raw[i + 1] is >= '0' and <= '7'
				&& raw[i + 2] is >= '0' and <= '7'
				&& raw[i + 3] is >= '0' and <= '7')
			{
				bytes.Add((byte)((raw[i + 1] - '0') * 64 + (raw[i + 2] - '0') * 8 + (raw[i + 3] - '0')));
				i += 4;
			}
			else
			{
				bytes.Add((byte)raw[i]);
				i++;
			}
		}
		return System.Text.Encoding.UTF8.GetString(bytes.ToArray());
	}

	/// <summary>
	/// Returns <c>true</c> if <paramref name="dirPath"/> is a non-symlink <c>_MEI*</c> directory whose
	/// extracted contents match standalone PyInstaller <c>yt-dlp</c> (including partial extractions).
	/// </summary>
	public static bool IsYtDlpMeiDir(string dirPath)
	{
		var name = Path.GetFileName(dirPath.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar));
		if (!name.StartsWith("_MEI", StringComparison.Ordinal)) return false;
		try
		{
			var info = new DirectoryInfo(dirPath);
			if (!info.Exists || info.LinkTarget is not null) return false;
			var hasCryptodome = false;
			var hasCompanion = false;
			foreach (var entry in Directory.EnumerateFileSystemEntries(dirPath))
			{
				var item = Path.GetFileName(entry);
				if (item is "yt_dlp_ejs" or "yt_dlp"
					|| item.StartsWith("yt_dlp-", StringComparison.Ordinal)
					|| item.StartsWith("yt_dlp_", StringComparison.Ordinal))
					return true;
				if (item is "Cryptodome" or "Crypto")
					hasCryptodome = true;
				else if (item is "base_library.zip" or "curl_cffi" or "websockets" or "mutagen" or "charset_normalizer"
					|| item.StartsWith("_brotli", StringComparison.Ordinal)
					|| item.StartsWith("brotli", StringComparison.Ordinal))
					hasCompanion = true;
			}
			return hasCryptodome && hasCompanion;
		}
		catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
		{
			return false;
		}
	}

	/// <summary>Extracts every <c>_MEI*</c> directory name appearing in Linux <c>/proc/*/maps</c> or fd targets.</summary>
	public static HashSet<string> ParseActiveMeiNames(string text)
	{
		var names = new HashSet<string>(StringComparer.Ordinal);
		CollectMeiNames(text, names);
		return names;
	}

	static void CollectMeiNames(string text, HashSet<string> into)
	{
		var idx = 0;
		while ((idx = text.IndexOf("/_MEI", idx, StringComparison.Ordinal)) >= 0)
		{
			var start = idx + 1;
			var end = start;
			while (end < text.Length && text[end] != '/' && !char.IsWhiteSpace(text[end]) && text[end] != '\0')
				end++;
			if (end - start > 4)
				into.Add(text[start..end]);
			idx = end;
		}
	}

	static HashSet<string> ActiveMeiNamesFromProc()
	{
		var active = new HashSet<string>(StringComparer.Ordinal);
		if (!OperatingSystem.IsLinux()) return active;
		try
		{
			foreach (var pidDir in Directory.EnumerateDirectories("/proc"))
			{
				var name = Path.GetFileName(pidDir);
				if (name.Length == 0 || !name.All(char.IsAsciiDigit)) continue;
				try
				{
					var mapsPath = Path.Combine(pidDir, "maps");
					if (File.Exists(mapsPath))
						CollectMeiNames(File.ReadAllText(mapsPath), active);
				}
				catch { }
				try
				{
					var fdDir = Path.Combine(pidDir, "fd");
					if (Directory.Exists(fdDir))
					{
						foreach (var fd in Directory.EnumerateFileSystemEntries(fdDir))
						{
							try
							{
								if (File.ResolveLinkTarget(fd, returnFinalTarget: false)?.FullName is { } target)
									CollectMeiNames(target, active);
							}
							catch { }
						}
					}
				}
				catch { }
			}
		}
		catch { }
		return active;
	}

	/// <summary>Auto-detects and removes orphaned <c>yt-dlp</c> <c>_MEI*</c> directories.</summary>
	public static SweepReport SweepOrphaned(string? explicitDataDir = null, bool includeSystemTemp = true)
	{
		var removed = 0;
		var bytes = 0L;
		var liveNames = ActiveMeiNamesFromProc();
		var baseDir = explicitDataDir ?? configuredDataDir;
		var ownDir = string.IsNullOrWhiteSpace(baseDir) ? null : Path.Combine(baseDir, "ytdlp-tmp");

		// 1. Panda's own disk temp directory (sweep only when Panda has no active yt-dlp child).
		if (ownDir is not null && ActiveCount == 0 && Directory.Exists(ownDir))
		{
			var r = SweepDirectory(ownDir, requireYtDlpMarker: false, minAge: null, liveNames, checkOwner: true);
			removed += r.RemovedDirs;
			bytes += r.ReclaimedBytes;
		}

		// 2. System temp (e.g. Linux tmpfs /tmp or systemd PrivateTmp holding leaks from older versions).
		if (includeSystemTemp)
		{
			var sysTmp = Path.GetTempPath();
			var sameAsOwn = ownDir is not null
				&& string.Equals(
					Path.GetFullPath(sysTmp).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar),
					Path.GetFullPath(ownDir).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar),
					OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal);
			if (!sameAsOwn && Directory.Exists(sysTmp))
			{
				var minAge = OperatingSystem.IsLinux() ? LinuxSystemTempMinAge : SystemTempMinAge;
				var r = SweepDirectory(sysTmp, requireYtDlpMarker: true, minAge, liveNames, checkOwner: true);
				removed += r.RemovedDirs;
				bytes += r.ReclaimedBytes;
			}
		}

		return new SweepReport(removed, bytes);
	}

	/// <summary>Sweeps one directory according to explicit safety rules (exposed for unit tests).</summary>
	public static SweepReport SweepDirectory(
		string rootDir,
		bool requireYtDlpMarker,
		TimeSpan? minAge,
		HashSet<string> liveMeiNames,
		bool checkOwner)
	{
		var removed = 0;
		var bytes = 0L;
		var now = DateTime.UtcNow;
		uint? myUid = checkOwner && OperatingSystem.IsLinux() ? SafeGetEuid() : null;

		IEnumerable<string> dirs;
		try { dirs = Directory.EnumerateDirectories(rootDir, "_MEI*"); }
		catch { return new SweepReport(0, 0); }

		foreach (var path in dirs)
		{
			var name = Path.GetFileName(path);
			if (!name.StartsWith("_MEI", StringComparison.Ordinal)) continue;
			if (liveMeiNames.Contains(name)) continue;
			try
			{
				var info = new DirectoryInfo(path);
				if (!info.Exists || info.LinkTarget is not null) continue;
				if (myUid is { } uid && TryGetUnixOwnerUid(path) is { } owner && owner != uid) continue;
				if (minAge is { } age && now - info.LastWriteTimeUtc < age) continue;
				if (requireYtDlpMarker && !IsYtDlpMeiDir(path)) continue;
				var size = DirSizeBytes(path);
				Directory.Delete(path, recursive: true);
				removed++;
				bytes += size;
			}
			catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
			{
				// Locked by a running process or owned by another user: skip safely.
			}
		}

		return new SweepReport(removed, bytes);
	}

	/// <summary>Sweeps orphaned <c>_MEI*</c> directories and logs reclaimed space when anything was freed.</summary>
	public static SweepReport SweepAndLog(bool includeSystemTemp = true, ILogger? log = null)
	{
		var report = SweepOrphaned(includeSystemTemp: includeSystemTemp);
		if (report.RemovedDirs > 0)
			log?.LogInformation(
				"yt-dlp cleanup: removed {Count} orphaned _MEI temp folder(s), reclaimed {MiB:0.0} MiB",
				report.RemovedDirs,
				report.ReclaimedBytes / (1024.0 * 1024.0));
		return report;
	}

	static long DirSizeBytes(string root)
	{
		var total = 0L;
		var stack = new Stack<string>();
		stack.Push(root);
		while (stack.Count > 0)
		{
			var dir = stack.Pop();
			try
			{
				foreach (var entry in Directory.EnumerateFileSystemEntries(dir))
				{
					try
					{
						var attr = File.GetAttributes(entry);
						if ((attr & FileAttributes.ReparsePoint) != 0) continue;
						if ((attr & FileAttributes.Directory) != 0) stack.Push(entry);
						else total += new FileInfo(entry).Length;
					}
					catch { }
				}
			}
			catch { }
		}
		return total;
	}

	/// <summary>
	/// Stops a <c>yt-dlp</c> child process gracefully so PyInstaller cleans up its <c>_MEI*</c> folder
	/// before falling back to a forced <see cref="Process.Kill(bool)"/>. Never blocks the calling thread.
	/// </summary>
	public static void StopGracefully(
		Process proc,
		IDisposable? activeGuard = null,
		bool disposeWhenDone = false,
		ILogger? log = null)
	{
		var pid = 0;
		try
		{
			if (proc.HasExited)
			{
				activeGuard?.Dispose();
				if (disposeWhenDone) proc.Dispose();
				return;
			}
			pid = proc.Id;
		}
		catch
		{
			activeGuard?.Dispose();
			if (disposeWhenDone) { try { proc.Dispose(); } catch { } }
			return;
		}

		// Signal SIGTERM immediately on Unix so PyInstaller's bootloader deletes _MEI* cleanly.
		if (!OperatingSystem.IsWindows() && pid > 0)
			SendSigTerm(pid);

		_ = Task.Run(async () =>
		{
			var hardKilled = false;
			try
			{
				using var cts = new CancellationTokenSource(GracefulStopTimeout);
				try { await proc.WaitForExitAsync(cts.Token); }
				catch (OperationCanceledException)
				{
					hardKilled = true;
					try { if (!proc.HasExited) proc.Kill(entireProcessTree: true); } catch { }
					try
					{
						using var killWait = new CancellationTokenSource(TimeSpan.FromSeconds(2));
						await proc.WaitForExitAsync(killWait.Token);
					}
					catch { }
				}
			}
			catch { }
			finally
			{
				activeGuard?.Dispose();
				if (disposeWhenDone) { try { proc.Dispose(); } catch { } }
			}
			if (hardKilled && ActiveCount == 0)
				SweepAndLog(includeSystemTemp: false, log);
		});
	}

	static void SendSigTerm(int pid)
	{
		const int SigTerm = 15;
		try { _ = NativeKill(pid, SigTerm); } catch { }
	}

	static uint? SafeGetEuid()
	{
		try { return NativeGetEuid(); } catch { return null; }
	}

	static uint? TryGetUnixOwnerUid(string path)
	{
		if (!OperatingSystem.IsLinux()) return null;
		try
		{
			// On Linux /proc-less stat without struct layout fragility: rely on /bin/stat only if needed?
			// Better: use standard libc statx? No — in .NET on Linux, FileSystem entries in our own
			// PrivateTmp or /tmp owned by another user fail Directory.Delete anyway, and checking
			// UnixFileMode / owner via standard Linux statx is unnecessary when checking writability,
			// EXCEPT root could delete another user's dir! Let's check owner cleanly via /proc/self/status
			// when euid == 0 (or skip non-owned dirs via POSIX lstat).
			// We only ever need owner check when running as root (euid == 0) on shared /tmp; non-root
			// users cannot remove other users' directories inside sticky /tmp (01777).
			if (SafeGetEuid() != 0) return null;
			return TryReadLinuxOwnerUid(path);
		}
		catch { return null; }
	}

	static uint? TryReadLinuxOwnerUid(string path)
	{
		// Only runs when Panda is run as root on Linux; fast `stat -c %u` check avoids touching other users' /tmp dirs.
		try
		{
			using var p = Process.Start(new ProcessStartInfo("stat")
			{
				RedirectStandardOutput = true,
				RedirectStandardError = true,
				UseShellExecute = false,
				ArgumentList = { "-c", "%u", path },
			});
			if (p is null) return null;
			var outText = p.StandardOutput.ReadToEnd().Trim();
			p.WaitForExit(1000);
			return p.ExitCode == 0 && uint.TryParse(outText, out var uid) ? uid : null;
		}
		catch { return null; }
	}

	[DllImport("libc", EntryPoint = "kill")]
	static extern int NativeKill(int pid, int sig);

	[DllImport("libc", EntryPoint = "geteuid")]
	static extern uint NativeGetEuid();
}
