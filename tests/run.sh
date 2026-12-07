#!/bin/bash
# Builds Panda and the chat test client for Linux, then runs the tests: translations, chat (WSL TS6
# server), stop time, the panel's HTTPS, and with "all" also the panel update test (installs Panda in WSL as root).
# Runs from Git Bash on Windows (tests in WSL) or on Linux.
# usage: tests/run.sh            translations, chat, stop time, HTTPS
#        tests/run.sh all        and the panel update test, and the self update test
#        tests/run.sh long       failure cases and a long run (SOAK_MIN minutes, default 30)
#        tests/run.sh chat 12 13 only these chat scenarios (by number)
set -u
R=$(cd "$(dirname "$0")/.." && pwd)
B=$R/build/test
results=()
run() { local name=$1; shift; echo; echo "##### $name"; if "$@"; then results+=("PASS $name"); else results+=("FAIL $name"); fi; }

# On Windows the tests run in WSL; paths become /mnt/c/...
if command -v wsl.exe >/dev/null; then
	in_linux() { MSYS_NO_PATHCONV=1 wsl.exe "$@"; }
	lp() { printf '/mnt/%s' "$(echo "$1" | sed -E 's#^/([a-zA-Z])/#\L\1/#')"; }
else
	in_linux() { "$@"; }
	lp() { printf '%s' "$1"; }
fi

MODE=${1:-}
SCENARIOS=()
if [ "$MODE" = chat ]; then
	shift
	for n in "$@"; do for f in "$R"/tests/chat/scenarios/"$n"-*.txt; do SCENARIOS+=("$(lp "$f")"); done; done
fi

run "translations" node "$R/tests/i18n-check.mjs"
run "ui checks" node "$R/tests/ui-check.mjs"
run "unit tests" dotnet run --project "$R/tests/unit/UnitTests.csproj" -v q

echo; echo "##### build"
rm -rf "$B"
dotnet publish "$R/src/Panda/Panda.csproj" -c Release -r linux-x64 --self-contained -p:PublishSingleFile=true \
	-p:IncludeNativeLibrariesForSelfExtract=true -p:DebugType=none -o "$B/panda" -nologo -v q || exit 1
dotnet publish "$R/tests/chat/ChatTest.csproj" -c Release -r linux-x64 --self-contained -p:PublishSingleFile=true \
	-p:DebugType=none -o "$B/chat" -nologo -v q || exit 1

run "chat" in_linux bash "$(lp "$R/tests/wsl/chat.sh")" "$(lp "$B/panda/panda")" "$(lp "$B/chat/chattest")" ${SCENARIOS[@]+"${SCENARIOS[@]}"}
[ "$MODE" = chat ] || run "stop time" in_linux bash "$(lp "$R/tests/wsl/stoptime.sh")" "$(lp "$B/panda/panda")"
[ "$MODE" = chat ] || run "https" in_linux bash "$(lp "$R/tests/wsl/https.sh")" "$(lp "$B/panda/panda")"

if [ "$MODE" = long ]; then
	run "failure cases and long run" in_linux env SOAK_MIN="${SOAK_MIN:-30}" bash "$(lp "$R/tests/wsl/resilience.sh")" "$(lp "$B/panda/panda")"
fi

if [ "$MODE" = all ]; then
	# The release archive, as build-release.sh makes it.
	mkdir -p "$B/tar"; cp "$B/panda/panda" "$R/deploy/panda.service" "$R/scripts/install.sh" "$R/LICENSE" "$B/tar/"
	tar -czf "$B/panda-linux-x64.tar.gz" -C "$B/tar" panda panda.service install.sh LICENSE
	in_linux bash "$(lp "$R/tests/wsl/env.sh")" ts
	if command -v wsl.exe >/dev/null; then
		run "panel update" in_linux -u root bash "$(lp "$R/tests/wsl/upgrade.sh")" "$(lp "$B/panda-linux-x64.tar.gz")" "${UPGRADE_FROM:-latest}"
	else
		run "panel update" sudo bash "$R/tests/wsl/upgrade.sh" "$B/panda-linux-x64.tar.gz" "${UPGRADE_FROM:-latest}"
	fi
	in_linux bash "$(lp "$R/tests/wsl/env.sh")" stop
	# Two "newer" releases for the self update test (a Panda not installed by install.sh: Windows, macOS).
	for v in 9.0.1 9.0.2; do
		dotnet publish "$R/src/Panda/Panda.csproj" -c Release -r linux-x64 --self-contained -p:PublishSingleFile=true \
			-p:IncludeNativeLibrariesForSelfExtract=true -p:DebugType=none -p:Version=$v -o "$B/v$v" -nologo -v q || exit 1
		mkdir -p "$B/releases/v$v"; cp "$R/deploy/panda.service" "$R/scripts/install.sh" "$R/LICENSE" "$B/v$v/"
	done
	in_linux bash "$(lp "$R/tests/wsl/pack-releases.sh")" "$(lp "$B")" 9.0.1 9.0.2
	run "self update" in_linux bash "$(lp "$R/tests/wsl/selfupdate.sh")" "$(lp "$B/panda/panda")" "$(lp "$B/releases")"
fi

echo; echo "##### results"
printf '%s\n' "${results[@]}"
! printf '%s\n' "${results[@]}" | grep -q '^FAIL'
