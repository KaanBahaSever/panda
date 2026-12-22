using Panda;

// Zero-dependency unit tests for pure Panda helpers (cgroup parsing, host CPU count, etc.).
var passed = 0;
var failed = 0;

void Check<T>(string name, T expected, T actual)
{
	if (EqualityComparer<T>.Default.Equals(expected, actual))
	{
		passed++;
	}
	else
	{
		failed++;
		Console.Error.WriteLine($"FAIL {name}: expected <{expected}>, got <{actual}>");
	}
}

// 1. Host CPU count from /proc/stat (must count cpuN lines, not the summary "cpu " line)
var procStat = new[]
{
	"cpu  1234 0 567 89000 10 0 2 0 0 0",
	"cpu0 100 0 50 5000 1 0 0 0 0 0",
	"cpu1 110 0 50 5000 1 0 0 0 0 0",
	"cpu2 120 0 50 5000 1 0 0 0 0 0",
	"cpu31 130 0 50 5000 1 0 0 0 0 0",
	"intr 99999",
	"ctxt 88888",
};
Check("ParseHostCpuCount", 4, CgroupProbe.ParseHostCpuCount(procStat));

// 2. cgroup v2 cpu.max: integer, fractional (2.5 cores NOT rounded to 3!), and unlimited ("max")
Check<double?>("v2 cpu.max 300000/100000", 3.0, CgroupProbe.ParseCgroupV2CpuMax("300000 100000\n"));
Check<double?>("v2 cpu.max 250000/100000", 2.5, CgroupProbe.ParseCgroupV2CpuMax("250000 100000\n"));
Check<double?>("v2 cpu.max 50000/100000", 0.5, CgroupProbe.ParseCgroupV2CpuMax("50000 100000"));
Check<double?>("v2 cpu.max unlimited", null, CgroupProbe.ParseCgroupV2CpuMax("max 100000\n"));
Check<double?>("v2 cpu.max malformed", null, CgroupProbe.ParseCgroupV2CpuMax("garbage"));

// 3. cgroup v2 cpu.stat usage_usec
Check<ulong?>("v2 cpu.stat usage_usec", 42_500_000UL, CgroupProbe.ParseCgroupV2CpuUsageUsec([
	"usage_usec 42500000",
	"user_usec 30000000",
	"system_usec 12500000",
]));
Check<ulong?>("v2 cpu.stat missing", null, CgroupProbe.ParseCgroupV2CpuUsageUsec(["nr_periods 10"]));

// 4. cgroup memory limit (v2 & v1): real limit, "max", v1 sentinel, >= host total
const long host188Gb = 188L * 1024 * 1024 * 1024;
const long plan2Gb = 2L * 1024 * 1024 * 1024;
Check<long?>("memory.max 2GB on 188GB host", plan2Gb, CgroupProbe.ParseCgroupMemoryLimit(plan2Gb.ToString(), host188Gb));
Check<long?>("memory.max unlimited", null, CgroupProbe.ParseCgroupMemoryLimit("max\n", host188Gb));
Check<long?>("v1 sentinel unlimited", null, CgroupProbe.ParseCgroupMemoryLimit("9223372036854771712\n", host188Gb));
Check<long?>("limit >= host total ignored", null, CgroupProbe.ParseCgroupMemoryLimit((host188Gb + 4096).ToString(), host188Gb));

// 5. cgroup v2 memory working set (memory.current - inactive_file)
Check<long?>("v2 memory working set", 238_000_000L, CgroupProbe.ParseCgroupV2MemoryUsed(
	"300000000\n",
	["anon 220000000", "file 80000000", "inactive_file 62000000"]));
Check<long?>("v2 memory clamped >= 0", 0L, CgroupProbe.ParseCgroupV2MemoryUsed(
	"1000",
	["inactive_file 5000"]));
Check<long?>("v2 memory without stat", 250_000_000L, CgroupProbe.ParseCgroupV2MemoryUsed("250000000", null));

// 6. cgroup v1 CPU quota & memory working set
Check<double?>("v1 cpu quota 2.5", 2.5, CgroupProbe.ParseCgroupV1CpuQuota("250000\n", "100000\n"));
Check<double?>("v1 cpu quota -1 unlimited", null, CgroupProbe.ParseCgroupV1CpuQuota("-1\n", "100000\n"));
Check<long?>("v1 memory working set", 180_000_000L, CgroupProbe.ParseCgroupV1MemoryUsed(
	"250000000\n",
	["cache 90000000", "total_inactive_file 70000000"]));

// 7. /proc/self/cgroup v2 path resolution
Check<string?>("cgroup v2 path", "/docker/abcdef1234", CgroupProbe.ResolveCgroupV2Path([
	"0::/docker/abcdef1234",
]));
Check<string?>("cgroup v2 root path", "/", CgroupProbe.ResolveCgroupV2Path(["0::/"]));
Check<string?>("cgroup v1 only -> null", null, CgroupProbe.ResolveCgroupV2Path(["2:memory:/docker/abc"]));

// 8. Autoplay empty-channel pause & resume policy
Check("autoplay empty pauses active autoplay track", AutoplayEmptyAction.PauseCurrent,
	AutoplayChannelPolicy.OnOccupancyChanged(empty: true, autoplayEnabled: true, currentIsAutoplay: true, hasCurrent: true, hasQueue: false, isPaused: false, pausedForEmpty: false));
Check("autoplay empty does NOT pause user-requested track", AutoplayEmptyAction.None,
	AutoplayChannelPolicy.OnOccupancyChanged(empty: true, autoplayEnabled: true, currentIsAutoplay: false, hasCurrent: true, hasQueue: false, isPaused: false, pausedForEmpty: false));
Check("autoplay empty does NOT override manual pause", AutoplayEmptyAction.None,
	AutoplayChannelPolicy.OnOccupancyChanged(empty: true, autoplayEnabled: true, currentIsAutoplay: true, hasCurrent: true, hasQueue: false, isPaused: true, pausedForEmpty: false));
Check("autoplay disabled ignores empty channel", AutoplayEmptyAction.None,
	AutoplayChannelPolicy.OnOccupancyChanged(empty: true, autoplayEnabled: false, currentIsAutoplay: true, hasCurrent: true, hasQueue: false, isPaused: false, pausedForEmpty: false));
Check("listener returning resumes auto-paused autoplay track", AutoplayEmptyAction.ResumeCurrent,
	AutoplayChannelPolicy.OnOccupancyChanged(empty: false, autoplayEnabled: true, currentIsAutoplay: true, hasCurrent: true, hasQueue: false, isPaused: true, pausedForEmpty: true));
Check("listener returning does NOT resume manual pause", AutoplayEmptyAction.None,
	AutoplayChannelPolicy.OnOccupancyChanged(empty: false, autoplayEnabled: true, currentIsAutoplay: true, hasCurrent: true, hasQueue: false, isPaused: true, pausedForEmpty: false));
Check("listener returning resumes from history when idle after user track ended", AutoplayEmptyAction.ResumeFromHistory,
	AutoplayChannelPolicy.OnOccupancyChanged(empty: false, autoplayEnabled: true, currentIsAutoplay: false, hasCurrent: false, hasQueue: false, isPaused: false, pausedForEmpty: true));
Check("listener returning clears pending if autoplay was turned off", AutoplayEmptyAction.ClearPending,
	AutoplayChannelPolicy.OnOccupancyChanged(empty: false, autoplayEnabled: false, currentIsAutoplay: true, hasCurrent: true, hasQueue: false, isPaused: true, pausedForEmpty: true));
Check("listener returning clears pending if user track already playing", AutoplayEmptyAction.ClearPending,
	AutoplayChannelPolicy.OnOccupancyChanged(empty: false, autoplayEnabled: true, currentIsAutoplay: false, hasCurrent: true, hasQueue: false, isPaused: false, pausedForEmpty: true));

// 9. yt-dlp temp leak protection, mount noexec detection, /proc parsing, and safe orphan _MEI* sweeping
var mountSample = """
28 1 259:2 / / rw,relatime shared:1 - ext4 /dev/nvme0n1p2 rw
35 28 0:25 / /var/lib/data rw,nosuid,nodev,noexec shared:2 - ext4 /dev/sdb1 rw
36 35 0:26 / /var/lib/data/execok rw,relatime shared:3 - ext4 /dev/sdc1 rw
""";
Check("noexec false on normal root mount", false, YtDlpTemp.IsMountNoExec("/var/lib/panda/ytdlp-tmp", mountSample));
Check("noexec true on noexec mount", true, YtDlpTemp.IsMountNoExec("/var/lib/data/ytdlp-tmp", mountSample));
Check("noexec false on nested exec mount", false, YtDlpTemp.IsMountNoExec("/var/lib/data/execok/ytdlp-tmp", mountSample));

var procMaps = """
7f1234000000-7f1234200000 r-xp 00000000 00:22 12345 /tmp/_MEI001807e5fP61xo/libpython3.14.so.1.0
7f1234300000-7f1234400000 r--p 00000000 00:22 12346 /var/lib/panda/ytdlp-tmp/_MEI999abc/Cryptodome/Util/_cpuid.so
""";
var activeMei = YtDlpTemp.ParseActiveMeiNames(procMaps);
Check("proc maps finds 2 active _MEI dirs", 2, activeMei.Count);
Check("proc maps contains /tmp _MEI", true, activeMei.Contains("_MEI001807e5fP61xo"));
Check("proc maps contains disk _MEI", true, activeMei.Contains("_MEI999abc"));

var tempRoot = Path.Combine(Path.GetTempPath(), $"panda-ytdlp-unit-{Environment.ProcessId}-{Guid.NewGuid():N}");
Directory.CreateDirectory(tempRoot);
try
{
	// Modern yt-dlp extraction
	var modern = Path.Combine(tempRoot, "_MEImodern1");
	Directory.CreateDirectory(Path.Combine(modern, "yt_dlp_ejs"));
	File.WriteAllBytes(Path.Combine(modern, "payload.bin"), new byte[4096]);
	Check("IsYtDlpMeiDir modern yt_dlp_ejs", true, YtDlpTemp.IsYtDlpMeiDir(modern));

	// Partial/older yt-dlp extraction (Cryptodome + _brotli)
	var partial = Path.Combine(tempRoot, "_MEIpartial2");
	Directory.CreateDirectory(Path.Combine(partial, "Cryptodome"));
	File.WriteAllBytes(Path.Combine(partial, "_brotli.cpython-314-x86_64.so"), new byte[2048]);
	Check("IsYtDlpMeiDir partial Cryptodome+_brotli", true, YtDlpTemp.IsYtDlpMeiDir(partial));

	// Live yt-dlp dir (referenced by /proc)
	var liveDir = Path.Combine(tempRoot, "_MEIlive3");
	Directory.CreateDirectory(Path.Combine(liveDir, "yt_dlp_ejs"));
	File.WriteAllBytes(Path.Combine(liveDir, "lib.so"), new byte[1024]);

	// Unrelated PyInstaller app (must NOT be matched or removed!)
	var otherApp = Path.Combine(tempRoot, "_MEIother4");
	Directory.CreateDirectory(otherApp);
	File.WriteAllBytes(Path.Combine(otherApp, "base_library.zip"), new byte[512]);
	Check("IsYtDlpMeiDir rejects unrelated PyInstaller app", false, YtDlpTemp.IsYtDlpMeiDir(otherApp));

	// Non-_MEI dir is never touched
	var regular = Path.Combine(tempRoot, "normal_dir");
	Directory.CreateDirectory(Path.Combine(regular, "yt_dlp_ejs"));
	Check("IsYtDlpMeiDir rejects non-_MEI name", false, YtDlpTemp.IsYtDlpMeiDir(regular));

	var sweep = YtDlpTemp.SweepDirectory(
		tempRoot,
		requireYtDlpMarker: true,
		minAge: null,
		liveMeiNames: ["_MEIlive3"],
		checkOwner: false);
	Check("SweepDirectory removed 2 orphaned yt-dlp dirs", 2, sweep.RemovedDirs);
	Check("SweepDirectory reclaimed exact 6144 bytes", 6144L, sweep.ReclaimedBytes);
	Check("orphan modern removed", false, Directory.Exists(modern));
	Check("orphan partial removed", false, Directory.Exists(partial));
	Check("live _MEI preserved", true, Directory.Exists(liveDir));
	Check("unrelated PyInstaller app preserved", true, Directory.Exists(otherApp));
	Check("regular dir preserved", true, Directory.Exists(regular));

	// Bot-owned dataDir/ytdlp-tmp sweeps all inactive _MEI* dirs
	var botData = Path.Combine(tempRoot, "botdata");
	var ownMei = Path.Combine(botData, "ytdlp-tmp", "_MEIown5");
	Directory.CreateDirectory(ownMei);
	File.WriteAllBytes(Path.Combine(ownMei, "chunk.bin"), new byte[8192]);
	var ownSweep = YtDlpTemp.SweepOrphaned(explicitDataDir: botData, includeSystemTemp: false);
	Check("SweepOrphaned bot own dir count", 1, ownSweep.RemovedDirs);
	Check("SweepOrphaned bot own dir bytes", 8192L, ownSweep.ReclaimedBytes);
	Check("own _MEI removed", false, Directory.Exists(ownMei));

	// Graceful stop terminates a running child process and releases ActiveCount
	var psi = OperatingSystem.IsWindows()
		? new System.Diagnostics.ProcessStartInfo("cmd.exe", "/C ping -n 30 127.0.0.1 >nul") { UseShellExecute = false, CreateNoWindow = true }
		: new System.Diagnostics.ProcessStartInfo("sh", "-c \"sleep 30\"") { UseShellExecute = false };
	var guard = YtDlpTemp.TrackProcess();
	var proc = System.Diagnostics.Process.Start(psi)!;
	Check("ActiveCount incremented", 1, YtDlpTemp.ActiveCount);
	YtDlpTemp.StopGracefully(proc, guard, disposeWhenDone: true);
	var deadline = DateTime.UtcNow.AddSeconds(6);
	while (YtDlpTemp.ActiveCount > 0 && DateTime.UtcNow < deadline)
		Thread.Sleep(50);
	Check("ActiveCount returns to 0 after graceful stop", 0, YtDlpTemp.ActiveCount);
}
finally
{
	try { Directory.Delete(tempRoot, recursive: true); } catch { }
}

if (failed > 0)
{
	Console.Error.WriteLine($"unit tests failed: {failed} failed, {passed} passed");
	return 1;
}
Console.WriteLine($"unit tests ok: {passed} checks passed");
return 0;
