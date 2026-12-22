using System.Diagnostics;
using System.Globalization;
using System.Runtime.InteropServices;
using System.Text.RegularExpressions;

namespace Panda;

public sealed record HealthInfo(
	string Version, long UptimeSeconds, string Os, string Runtime,
	ProcessHealth Process, MachineHealth Machine, ContainerHealth? Container,
	DiskHealth? Disk, LibrarySummary Library,
	ToolVersions Tools, IReadOnlyList<BotHealth> Bots);

/// <param name="CpuPercent">Share of the container's CPU quota (when limited) or of the whole machine — matching the CPU ring.</param>
/// <param name="CpuCorePercent">Single-core CPU percentage (e.g. 150 = 1.5 cores busy), useful against a plan quota like 300%.</param>
public sealed record ProcessHealth(double? CpuPercent, double? CpuCorePercent, long MemoryBytes, long ManagedBytes, int Threads);
public sealed record MachineHealth(int Cores, double? CpuPercent, long? MemoryTotalBytes, long? MemoryUsedBytes);
/// <summary>Present when running inside a Linux cgroup with a CPU quota or memory limit (Docker, game-server panels, etc.).</summary>
public sealed record ContainerHealth(double? CpuCores, double? CpuPercent, long? MemoryLimitBytes, long? MemoryUsedBytes);
public sealed record DiskHealth(string Path, long TotalBytes, long FreeBytes);
/// <summary>null = the program could not be run.</summary>
public sealed record ToolVersions(string? YtDlp, string? Ffmpeg);
public sealed record BotHealth(string Id, string Nickname, string State, string? Error, string Address, string? Server, string? Channel, int Listeners);

/// <summary>What the panel's health screen shows: resources, versions and the bots' connections.</summary>
public sealed partial class SystemInfo(PandaConfig config, Library library, BotManager bots)
{
	readonly object gate = new();
	(long At, TimeSpan Process, (ulong Busy, ulong Total)? Machine, ulong? CgroupUsec)? lastCpu;
	double? processCpu, processCoreCpu, machineCpu, containerCpu;
	ToolVersions? tools;
	DateTime toolsAt;

	/// <param name="freshTools">Ask yt-dlp and ffmpeg for their versions again (after an update).</param>
	public async Task<HealthInfo> GetAsync(bool freshTools = false)
	{
		var hostCores = HostCpuCores();
		var (memTotal, memUsed) = MachineMemory();
		var cgroup = CgroupProbe.Read(memTotal);

		// CPU use is the difference between two readings; the first time, take two.
		if (lastCpu is null)
		{
			SampleCpu(hostCores, cgroup.CpuCores, cgroup.CpuUsageUsec);
			await Task.Delay(300);
			cgroup = CgroupProbe.Read(memTotal);
		}
		var (procCpu, procCoreCpu, sysCpu, cgCpu) = SampleCpu(hostCores, cgroup.CpuCores, cgroup.CpuUsageUsec);

		using var self = Process.GetCurrentProcess();
		var botHealth = new List<BotHealth>();
		foreach (var b in bots.All)
		{
			var s = await b.Ts.GetStatusAsync();
			botHealth.Add(new(b.Id, b.Config.Bot.Nickname, s.State, s.Error, b.Config.Server.Address, s.ServerName, s.ChannelName, s.Listeners));
		}

		ContainerHealth? container = cgroup.CpuCores is not null || cgroup.MemoryLimitBytes is not null
			? new ContainerHealth(cgroup.CpuCores, cgCpu, cgroup.MemoryLimitBytes, cgroup.MemoryUsedBytes)
			: null;

		var osSuffix = File.Exists("/.dockerenv") ? ", Docker" : File.Exists("/run/.containerenv") ? ", Container" : "";

		return new HealthInfo(
			PanelApi.Version,
			(long)(DateTime.Now - self.StartTime).TotalSeconds,
			$"{RuntimeInformation.OSDescription} ({RuntimeInformation.OSArchitecture}){osSuffix}",
			RuntimeInformation.FrameworkDescription,
			new ProcessHealth(procCpu, procCoreCpu, self.WorkingSet64, GC.GetTotalMemory(false), self.Threads.Count),
			new MachineHealth(hostCores, sysCpu, memTotal, memUsed),
			container,
			Disk(library.Folder),
			library.GetSummary(),
			await ToolsAsync(freshTools),
			botHealth);
	}

	/// <summary>yt-dlp and ffmpeg versions, asked at most every 10 minutes (yt-dlp updates itself daily).</summary>
	public async Task<ToolVersions> ToolsAsync(bool fresh = false)
	{
		lock (gate)
			if (!fresh && tools != null && DateTime.UtcNow - toolsAt < TimeSpan.FromMinutes(10)) return tools;
		var yt = FirstLineAsync(config.YouTube.YtDlpPath, "--version");
		var ff = FirstLineAsync(config.YouTube.FfmpegPath, "-version");
		var ffLine = await ff;
		var result = new ToolVersions(await yt, ffLine is null ? null : FfmpegVersion().Match(ffLine) is { Success: true } m ? m.Groups[1].Value : ffLine);
		lock (gate) { tools = result; toolsAt = DateTime.UtcNow; }
		return result;
	}

	[GeneratedRegex(@"version\s+(\S+)")]
	private static partial Regex FfmpegVersion();

	static async Task<string?> FirstLineAsync(string file, string arg)
	{
		try
		{
			var psi = new ProcessStartInfo(file, arg)
			{
				RedirectStandardOutput = true, RedirectStandardError = true, UseShellExecute = false,
			};
			var isYtDlp = Path.GetFileName(file).Contains("yt-dlp", StringComparison.OrdinalIgnoreCase);
			if (isYtDlp) YtDlpTemp.ApplyEnvironment(psi);
			using var guard = isYtDlp ? YtDlpTemp.TrackProcess() : null;
			using var p = Process.Start(psi);
			if (p is null) return null;
			using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(10));
			_ = p.StandardError.ReadToEndAsync(cts.Token);
			var output = await p.StandardOutput.ReadToEndAsync(cts.Token);
			await p.WaitForExitAsync(cts.Token);
			return output.Split('\n', StringSplitOptions.RemoveEmptyEntries).FirstOrDefault()?.Trim();
		}
		catch { return null; }
	}

	(double? Process, double? ProcessCore, double? Machine, double? Container) SampleCpu(int hostCores, double? cgroupCores, ulong? cgroupUsec)
	{
		using var self = Process.GetCurrentProcess();
		var now = Stopwatch.GetTimestamp();
		var proc = self.TotalProcessorTime;
		var machine = MachineCpuTicks();
		// Scale Panda's % to the same denominator as the CPU ring: the container's exact quota (if any), else the host's threads.
		var scaleCores = cgroupCores is > 0 ? cgroupCores.Value : Math.Max(1, hostCores);
		lock (gate)
		{
			if (lastCpu is { } last)
			{
				var wall = Stopwatch.GetElapsedTime(last.At, now).TotalSeconds;
				if (wall < 0.2) return (processCpu, processCoreCpu, machineCpu, containerCpu); // too close to the last reading
				var procSec = Math.Max(0, (proc - last.Process).TotalSeconds);
				processCoreCpu = procSec / wall * 100;
				processCpu = Math.Clamp(procSec / (wall * scaleCores) * 100, 0, 100);
				if (machine is { } m && last.Machine is { } lm && m.Total > lm.Total)
					machineCpu = Math.Clamp((double)(m.Busy - lm.Busy) / (m.Total - lm.Total) * 100, 0, 100);
				if (cgroupUsec is { } cg && last.CgroupUsec is { } lcg && cg >= lcg)
				{
					var cgSec = (cg - lcg) / 1_000_000.0;
					containerCpu = Math.Clamp(cgSec / (wall * scaleCores) * 100, 0, 100);
				}
			}
			lastCpu = (now, proc, machine, cgroupUsec);
			return (processCpu, processCoreCpu, machineCpu, containerCpu);
		}
	}

	// On Linux, Environment.ProcessorCount is clamped (and rounded up) to the container's cgroup quota.
	// Counting cpuN lines in /proc/stat gives the actual host thread count matching /proc/stat CPU %.
	static int HostCpuCores()
	{
		try
		{
			if (OperatingSystem.IsLinux())
			{
				var n = CgroupProbe.ParseHostCpuCount(File.ReadLines("/proc/stat"));
				if (n > 0) return n;
			}
		}
		catch { }
		return Environment.ProcessorCount;
	}

	// Busy and total CPU time of the whole machine since boot, in the OS's own units.
	static (ulong Busy, ulong Total)? MachineCpuTicks()
	{
		try
		{
			if (OperatingSystem.IsLinux())
			{
				// "cpu  user nice system idle iowait irq softirq steal ..."
				var f = File.ReadLines("/proc/stat").First().Split(' ', StringSplitOptions.RemoveEmptyEntries).Skip(1).Take(8).Select(ulong.Parse).ToArray();
				var total = f.Aggregate(0UL, (a, b) => a + b);
				return (total - f[3] - f[4], total);
			}
			if (OperatingSystem.IsWindows() && GetSystemTimes(out var idle, out var kernel, out var user))
				return ((ulong)(kernel + user - idle), (ulong)(kernel + user)); // kernel time includes idle
		}
		catch { }
		return null;
	}

	static (long? Total, long? Used) MachineMemory()
	{
		try
		{
			if (OperatingSystem.IsLinux())
			{
				long Kb(string key) => long.Parse(File.ReadLines("/proc/meminfo").First(l => l.StartsWith(key + ":"))
					.Split(' ', StringSplitOptions.RemoveEmptyEntries)[1]) * 1024;
				var total = Kb("MemTotal");
				return (total, total - Kb("MemAvailable"));
			}
			if (OperatingSystem.IsWindows())
			{
				var m = new MemoryStatusEx { Length = (uint)Marshal.SizeOf<MemoryStatusEx>() };
				if (GlobalMemoryStatusEx(ref m))
					return ((long)m.TotalPhys, (long)(m.TotalPhys - m.AvailPhys));
			}
		}
		catch { }
		return (GC.GetGCMemoryInfo().TotalAvailableMemoryBytes, null);
	}

	// The mount the folder is on: the drive whose root is the longest prefix of its path.
	static DiskHealth? Disk(string folder)
	{
		try
		{
			var full = Path.GetFullPath(folder);
			var drive = DriveInfo.GetDrives()
				.Where(d => d.IsReady && full.StartsWith(d.RootDirectory.FullName, OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal))
				.MaxBy(d => d.RootDirectory.FullName.Length);
			return drive is null ? null : new DiskHealth(drive.RootDirectory.FullName, drive.TotalSize, drive.AvailableFreeSpace);
		}
		catch { return null; }
	}

	[DllImport("kernel32.dll", SetLastError = true)]
	static extern bool GetSystemTimes(out long idle, out long kernel, out long user);

	[DllImport("kernel32.dll", SetLastError = true)]
	static extern bool GlobalMemoryStatusEx(ref MemoryStatusEx status);

	[StructLayout(LayoutKind.Sequential)]
	struct MemoryStatusEx
	{
		public uint Length, MemoryLoad;
		public ulong TotalPhys, AvailPhys, TotalPageFile, AvailPageFile, TotalVirtual, AvailVirtual, AvailExtendedVirtual;
	}
}

/// <summary>Reads Linux cgroup v2 (or v1) CPU quota, CPU usage, and memory limit/working set.</summary>
public static class CgroupProbe
{
	public readonly record struct Snapshot(double? CpuCores, ulong? CpuUsageUsec, long? MemoryLimitBytes, long? MemoryUsedBytes);

	// Unlimited cgroup v1 memory.limit_in_bytes is often near LONG_MAX (e.g. 9223372036854771712).
	const long UnlimitedSentinel = 1L << 60;

	public static Snapshot Read(long? hostMemoryTotalBytes)
	{
		if (!OperatingSystem.IsLinux()) return default;
		try
		{
			if (File.Exists("/sys/fs/cgroup/cgroup.controllers"))
				return ReadV2(hostMemoryTotalBytes);
			return ReadV1(hostMemoryTotalBytes);
		}
		catch
		{
			return default;
		}
	}

	static Snapshot ReadV2(long? hostMemoryTotalBytes)
	{
		var root = "/sys/fs/cgroup";
		var rel = TryReadLines("/proc/self/cgroup") is { } lines ? ResolveCgroupV2Path(lines) : null;
		var dirs = AncestorDirs(root, rel).ToList();

		// Walk from the process's own cgroup up to /sys/fs/cgroup and take the tightest (smallest) limit.
		double? cpuCores = null;
		long? memLimit = null;
		string? cpuStatDir = null;
		string? memCurDir = null;

		foreach (var dir in dirs)
		{
			if (TryReadText(Path.Combine(dir, "cpu.max")) is { } cm && ParseCgroupV2CpuMax(cm) is { } q)
				if (cpuCores is null || q < cpuCores.Value) { cpuCores = q; cpuStatDir = dir; }
			if (TryReadText(Path.Combine(dir, "memory.max")) is { } mm && ParseCgroupMemoryLimit(mm, hostMemoryTotalBytes) is { } lim)
				if (memLimit is null || lim < memLimit.Value) { memLimit = lim; memCurDir = dir; }
		}

		// Use the process's own cgroup (dirs[0]) for current usage if readable, else the limiting directory.
		ulong? cpuUsec = null;
		if (cpuCores is not null)
		{
			foreach (var d in new[] { dirs.FirstOrDefault(), cpuStatDir }.Where(x => x is not null).Distinct())
				if (TryReadLines(Path.Combine(d!, "cpu.stat")) is { } st && ParseCgroupV2CpuUsageUsec(st) is { } u)
				{ cpuUsec = u; break; }
		}

		long? memUsed = null;
		if (memLimit is not null)
		{
			foreach (var d in new[] { dirs.FirstOrDefault(), memCurDir }.Where(x => x is not null).Distinct())
				if (TryReadText(Path.Combine(d!, "memory.current")) is { } cur)
				{
					var stat = TryReadLines(Path.Combine(d!, "memory.stat"));
					memUsed = ParseCgroupV2MemoryUsed(cur, stat);
					if (memUsed is not null) break;
				}
		}

		return new Snapshot(cpuCores, cpuUsec, memLimit, memUsed);
	}

	static Snapshot ReadV1(long? hostMemoryTotalBytes)
	{
		var cgroupLines = TryReadLines("/proc/self/cgroup")?.ToArray();
		var cpuDir = FindV1Dir("/sys/fs/cgroup/cpu", cgroupLines, "cpu");
		var cpuacctDir = FindV1Dir("/sys/fs/cgroup/cpuacct", cgroupLines, "cpuacct");
		var memDir = FindV1Dir("/sys/fs/cgroup/memory", cgroupLines, "memory");

		double? cpuCores = null;
		if (cpuDir is not null)
		{
			var q = TryReadText(Path.Combine(cpuDir, "cpu.cfs_quota_us"));
			var p = TryReadText(Path.Combine(cpuDir, "cpu.cfs_period_us"));
			if (q is not null && p is not null) cpuCores = ParseCgroupV1CpuQuota(q, p);
		}

		ulong? cpuUsec = null;
		if (cpuCores is not null && cpuacctDir is not null && TryReadText(Path.Combine(cpuacctDir, "cpuacct.usage")) is { } ns
			&& ulong.TryParse(ns.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out var nanos))
			cpuUsec = nanos / 1000UL;

		long? memLimit = null;
		long? memUsed = null;
		if (memDir is not null && TryReadText(Path.Combine(memDir, "memory.limit_in_bytes")) is { } limTxt)
		{
			memLimit = ParseCgroupMemoryLimit(limTxt, hostMemoryTotalBytes);
			if (memLimit is not null && TryReadText(Path.Combine(memDir, "memory.usage_in_bytes")) is { } curTxt)
				memUsed = ParseCgroupV1MemoryUsed(curTxt, TryReadLines(Path.Combine(memDir, "memory.stat")));
		}

		return new Snapshot(cpuCores, cpuUsec, memLimit, memUsed);
	}

	static string? FindV1Dir(string mountRoot, string[]? procLines, string subsystem)
	{
		if (!Directory.Exists(mountRoot)) return null;
		if (procLines is not null)
		{
			foreach (var line in procLines)
			{
				var parts = line.Split(':', 3);
				if (parts.Length == 3 && parts[1].Split(',').Contains(subsystem, StringComparer.Ordinal))
				{
					var cand = Path.Combine(mountRoot, parts[2].TrimStart('/'));
					if (Directory.Exists(cand)) return cand;
				}
			}
		}
		return mountRoot;
	}

	static IEnumerable<string> AncestorDirs(string root, string? rel)
	{
		if (!string.IsNullOrEmpty(rel) && rel != "/")
		{
			var cur = Path.Combine(root, rel.TrimStart('/'));
			while (cur.Length > root.Length && cur.StartsWith(root, StringComparison.Ordinal))
			{
				if (Directory.Exists(cur)) yield return cur;
				var parent = Path.GetDirectoryName(cur);
				if (string.IsNullOrEmpty(parent) || parent == cur) break;
				cur = parent;
			}
		}
		if (Directory.Exists(root)) yield return root;
	}

	static string? TryReadText(string path)
	{
		try { return File.Exists(path) ? File.ReadAllText(path) : null; }
		catch { return null; }
	}

	static IEnumerable<string>? TryReadLines(string path)
	{
		try { return File.Exists(path) ? File.ReadAllLines(path) : null; }
		catch { return null; }
	}

	public static int ParseHostCpuCount(IEnumerable<string> procStatLines)
	{
		var count = 0;
		foreach (var line in procStatLines)
			if (line.Length > 3 && line.StartsWith("cpu", StringComparison.Ordinal) && char.IsAsciiDigit(line[3]))
				count++;
		return count;
	}

	public static string? ResolveCgroupV2Path(IEnumerable<string> procSelfCgroupLines)
	{
		foreach (var line in procSelfCgroupLines)
			if (line.StartsWith("0::", StringComparison.Ordinal))
				return line[3..].Trim();
		return null;
	}

	public static double? ParseCgroupV2CpuMax(string content)
	{
		var parts = content.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries);
		if (parts.Length < 2 || parts[0].Equals("max", StringComparison.OrdinalIgnoreCase)) return null;
		if (!long.TryParse(parts[0], NumberStyles.Integer, CultureInfo.InvariantCulture, out var quota) || quota <= 0) return null;
		if (!long.TryParse(parts[1], NumberStyles.Integer, CultureInfo.InvariantCulture, out var period) || period <= 0) return null;
		return Math.Round((double)quota / period, 2);
	}

	public static double? ParseCgroupV1CpuQuota(string quotaContent, string periodContent)
	{
		if (!long.TryParse(quotaContent.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out var quota) || quota <= 0) return null;
		if (!long.TryParse(periodContent.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out var period) || period <= 0) return null;
		return Math.Round((double)quota / period, 2);
	}

	public static ulong? ParseCgroupV2CpuUsageUsec(IEnumerable<string> statLines)
	{
		foreach (var line in statLines)
		{
			if (!line.StartsWith("usage_usec", StringComparison.Ordinal)) continue;
			var parts = line.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries);
			if (parts.Length >= 2 && ulong.TryParse(parts[1], NumberStyles.Integer, CultureInfo.InvariantCulture, out var usec))
				return usec;
		}
		return null;
	}

	public static long? ParseCgroupMemoryLimit(string content, long? hostMemoryTotalBytes)
	{
		var trimmed = content.Trim();
		if (trimmed.Equals("max", StringComparison.OrdinalIgnoreCase)) return null;
		if (!long.TryParse(trimmed, NumberStyles.Integer, CultureInfo.InvariantCulture, out var limit) || limit <= 0) return null;
		if (limit >= UnlimitedSentinel) return null;
		if (hostMemoryTotalBytes is > 0 && limit >= hostMemoryTotalBytes.Value) return null;
		return limit;
	}

	public static long? ParseCgroupV2MemoryUsed(string currentContent, IEnumerable<string>? statLines)
	{
		if (!long.TryParse(currentContent.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out var current) || current < 0)
			return null;
		// Match docker stats: exclude reclaimable inactive file cache so cached library reads don't look like OOM.
		var inactiveFile = ReadStatField(statLines, "inactive_file") ?? 0;
		return Math.Max(0, current - inactiveFile);
	}

	public static long? ParseCgroupV1MemoryUsed(string usageContent, IEnumerable<string>? statLines)
	{
		if (!long.TryParse(usageContent.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out var usage) || usage < 0)
			return null;
		var reclaimable = ReadStatField(statLines, "total_inactive_file") ?? ReadStatField(statLines, "inactive_file") ?? 0;
		return Math.Max(0, usage - reclaimable);
	}

	static long? ReadStatField(IEnumerable<string>? lines, string key)
	{
		if (lines is null) return null;
		foreach (var line in lines)
		{
			if (!line.StartsWith(key + " ", StringComparison.Ordinal)) continue;
			var parts = line.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries);
			if (parts.Length >= 2 && long.TryParse(parts[1], NumberStyles.Integer, CultureInfo.InvariantCulture, out var v) && v >= 0)
				return v;
		}
		return null;
	}
}
