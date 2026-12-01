# Panda — AI Agent Setup Guide

> **For users:** Copy and paste this prompt into Claude Code, Cursor, Codex, Antigravity, Gemini CLI, or any AI coding agent:
>
> ```text
> Install and set up Panda (TeamSpeak 6 Music Bot) on this machine by following:
> https://raw.githubusercontent.com/KaanBahaSever/panda/main/AGENT_SETUP.md
> ```

---

## Agent Instructions

Follow these steps in order to install, configure, and verify **Panda** (`https://github.com/KaanBahaSever/panda`) cleanly and safely.

### Safety Rules
- **Never** print, commit, or upload secrets (`config.json`, passwords, `cookies.txt`, API keys `pk_...`, or TLS private keys) to external services or git repos.
- **Never** disable panel authentication or weaken file permissions (`config.json` must remain `0600`).
- **Never** expose plain HTTP (`:8080`) publicly without warning the user to place Panda behind HTTPS (reverse proxy, Cloudflare, or built-in `panel.https`).

---

### Step 1 — Inspect the Environment

Run a read-only check to detect the OS, CPU architecture, existing installation, and available tools:

```bash
uname -a 2>/dev/null || ver
command -v systemctl docker curl ffmpeg yt-dlp deno 2>/dev/null || true
test -f /var/lib/panda/config.json && echo "EXISTING_SYSTEMD_INSTALL=1" || echo "EXISTING_SYSTEMD_INSTALL=0"
```

---

### Step 2 — Gather Missing Inputs (At Most 2 Questions)

If the user did not already specify them in their prompt, ask concisely:
1. **TeamSpeak 6 (or TS3) server address** (e.g. `ts.example.com` or `127.0.0.1:9987`) — and optionally server password / target channel.
2. **Preferred install method** (only if ambiguous):
   - **Linux server with `systemd`:** One-line native installer *(Recommended — includes auto `yt-dlp` updates and one-click panel updates)*.
   - **Docker host:** Docker Compose.
   - **Windows / macOS:** Prebuilt release binary.

---

### Step 3 — Install Panda

Choose the matching path below.

#### Path A — Linux (`systemd`) — Recommended (100% Non-Interactive)

Supported: Ubuntu, Debian, Fedora, Arch (`x86_64` and `arm64`). Passing `--server` and `--port` avoids all interactive prompts:

```bash
curl -fsSL https://raw.githubusercontent.com/KaanBahaSever/panda/main/scripts/install.sh \
  | sudo bash -s -- --server "<TS_SERVER_ADDRESS>" --port 8080
```

What this automatically handles:
- Installs `ffmpeg`, `curl`, `unzip`, `yt-dlp`, and `deno` (YouTube JS solver).
- Downloads the latest `panda-linux-<arch>.tar.gz` release into `/opt/panda`.
- Creates system user `panda`, data directory `/var/lib/panda` (`0750`), and `config.json` (`0600`).
- Generates a strong initial `admin` password and prints it at the end of stdout.
- Enables `panda.service`, daily `panda-update.timer` (`yt-dlp -U`), and one-click panel upgrades.

> **Updating an existing Linux install:** Re-run the same script (settings, songs, playlists, and queue are preserved).

#### Path B — Docker Compose

```bash
git clone https://github.com/KaanBahaSever/panda.git
cd panda
# Optional: edit TZ in docker-compose.yml (default: Europe/Istanbul)
docker compose up -d --build
sleep 5
docker compose logs panda
```

Capture the generated `admin` password printed on first startup. Data persists in `./data` (`PANDA_DATA=/data`).

> **Note:** If deploying behind a local reverse proxy, bind the port to loopback only (`"127.0.0.1:8080:8080"`) in `docker-compose.yml`.

#### Path C — Windows / macOS (Prebuilt Release)

1. Download the latest archive from `https://github.com/KaanBahaSever/panda/releases/latest`:
   - Windows x64: `panda-win-x64.zip`
   - macOS Apple Silicon: `panda-osx-arm64.tar.gz`
   - macOS Intel: `panda-osx-x64.tar.gz`
2. Extract to a user-writable directory (on Windows, avoid `C:\Program Files` so one-click self-updates work).
3. Ensure `ffmpeg`, `yt-dlp`, and `deno` are installed and on `PATH`:
   - Windows (`winget`): `winget install Gyan.FFmpeg yt-dlp.yt-dlp DenoLand.Deno`
   - macOS (`brew`): `brew install ffmpeg yt-dlp deno`
4. Launch `panda.exe` (Windows) or `./panda` (macOS). Data is stored in `./data`, and the initial `admin` password is printed in the console.

---

### Step 4 — Verify the Installation

Run these checks before replying to the user:

1. **Service / process health:**
   - Linux systemd: `systemctl is-active panda` (expect `active`)
   - Docker: `docker compose ps` (expect `Up`)
2. **Web panel HTTP response:**
   ```bash
   curl -fsS -o /dev/null -w "HTTP %{http_code}\n" http://127.0.0.1:8080/
   ```
   Expect `HTTP 200`.
3. **Recent logs (TeamSpeak connection check):**
   - Linux systemd: `journalctl -u panda -n 25 --no-pager`
   - Docker: `docker compose logs --tail 25 panda`

---

### Step 5 — Optional Configuration (Only If Requested)

- **Reset / set admin password (Linux systemd):**
  ```bash
  sudo -u panda /opt/panda/panda --data /var/lib/panda set-password "<NEW_PASSWORD>" admin
  ```
  *(Minimum 12 characters; avoid common passwords or the username.)*
- **HTTPS / Reverse proxy / Cloudflare:** See [`docs/GUIDE.md`](docs/GUIDE.md#https-reverse-proxy--cloudflare).
  - Behind Caddy/nginx on the same host: set `"listen": "127.0.0.1"` and `"publicUrl": "https://panda.example.com"` in `config.json`.
  - Built-in HTTPS: set `panel.https.enabled: true` and place `cert.pem` + `key.pem` in the data folder.
- **YouTube bot check ("Sign in to confirm you're not a bot"):** Guide the user to paste exported incognito YouTube `cookies.txt` under **Settings → YouTube → YouTube cookies**.
- **External integrations (e.g. TS6Hambot, scripts):** Create an API key under **Settings → API keys** (`admin` or `dj` role) and pass `Authorization: Bearer pk_...`. See [`docs/GUIDE.md`](docs/GUIDE.md#rest--sse-api).

---

### Step 6 — Summary to Give the User

Once verified, present a concise summary containing:
1. **Web Panel URL** (`http://<host>:8080` or configured `publicUrl`)
2. **Initial Login** (`admin` + generated password, reminding them to change it in **Settings → Panel users**)
3. **Next Steps** (enter TeamSpeak server password/channel in **Settings → Connection** if needed, then type `!play <song>` in TeamSpeak)
4. **Handy Commands** (`journalctl -u panda -f`, `sudo systemctl restart panda`, or `docker compose logs -f panda`)
