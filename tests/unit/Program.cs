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

if (failed > 0)
{
	Console.Error.WriteLine($"unit tests failed: {failed} failed, {passed} passed");
	return 1;
}
Console.WriteLine($"unit tests ok: {passed} checks passed");
return 0;
