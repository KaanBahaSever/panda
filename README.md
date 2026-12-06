<p align="center">
  <img src="assets/logo.svg" width="132" alt="Panda logo">
</p>

<h1 align="center">Panda 🐼</h1>

<p align="center">
  A lightweight, open-source music bot for <b>TeamSpeak 6</b> — with a clean web panel.<br>
  <a href="https://kaanbahasever.github.io/panda/">Website</a> ·
  <a href="AGENT_SETUP.md">AI Agent Setup</a> ·
  <a href="docs/GUIDE.md">Full Guide</a> ·
  <a href="CONTRIBUTING.md">Contributing</a> ·
  <a href="README.tr.md">Türkçe</a>
</p>

<p align="center">
  <a href="https://github.com/KaanBahaSever/panda/releases"><img src="https://img.shields.io/github/v/release/KaanBahaSever/panda?color=2bbf6f&label=release" alt="release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-OSL--3.0-2bbf6f" alt="license"></a>
  <img src="https://img.shields.io/badge/TeamSpeak-6%20%26%203-26262e" alt="TeamSpeak 6 & 3">
  <img src="https://img.shields.io/badge/.NET-10%20LTS-512bd4" alt=".NET 10 LTS">
</p>

---

**Panda** connects directly to your **TeamSpeak 6** (or TS3) server and plays music from YouTube, SoundCloud, Spotify/Apple/Deezer links, and internet radio — controlled from chat or a modern web panel. No TeamSpeak client, no plugins, no YouTube API key, and only **~130 MB RAM**.

![Panda web panel — Now Playing](docs/now-playing.png)

## Highlights

- **Native TeamSpeak 6 support** — talks the protocol directly (no desktop client or X server), supports multiple bots from one panel.
- **Play from anywhere** — YouTube, YouTube Music, SoundCloud, Bandcamp, Spotify/Apple/Deezer/Tidal links, direct audio files, and thousands of internet radio stations (`!fm`).
- **Instant Song Library** — caches requested songs locally (5 GB default) so favorites play immediately; prefetches upcoming tracks so there is zero gap between songs.
- **Equalizer, Effects & Loudness** — 10-band EQ, Nightcore, Slowed, 8D, pitch-preserving speed, crossfade, SponsorBlock, and automatic `-14 LUFS` loudness leveling.
- **Modern Web Panel & Mobile PWA** — drag-and-drop queue, playlists, statistics, live logs, one-click updates, light/dark themes, and EN / TR / FR / DE / PT-BR languages.
- **Roles, Permissions & REST API** — panel users (`Admin`, `DJ`, `Bot Owner`), per-command TeamSpeak permissions, built-in HTTPS/Cloudflare support, and cookie-free API keys (`pk_...`).

---

## Quick Install

### 1. Install with an AI Coding Agent *(Easiest)*

Paste this prompt into **Claude Code, Cursor, Codex, Antigravity, or Gemini CLI**:

```text
Install and set up Panda (TeamSpeak 6 Music Bot) on this machine by following:
https://raw.githubusercontent.com/KaanBahaSever/panda/main/AGENT_SETUP.md
```

### 2. Linux — One-Line Installer *(Recommended)*

Works on Ubuntu, Debian, Fedora, and Arch (`x86_64` & `arm64`). Installs `ffmpeg`, `yt-dlp`, `deno`, and a `systemd` service with auto `yt-dlp` updates and one-click panel updates:

```bash
curl -fsSL https://raw.githubusercontent.com/KaanBahaSever/panda/main/scripts/install.sh | sudo bash
```

> Non-interactive install: add `-s -- --server "ts.example.com:9987" --port 8080`.  
> Useful commands: `journalctl -u panda -f` · `sudo systemctl restart panda`

### 3. Docker Compose

```bash
git clone https://github.com/KaanBahaSever/panda.git && cd panda
docker compose up -d
docker compose logs panda   # shows the initial admin password
```

### 4. Windows / macOS

Download the latest archive from [**GitHub Releases**](https://github.com/KaanBahaSever/panda/releases/latest), make sure [`ffmpeg`](https://ffmpeg.org/download.html), [`yt-dlp`](https://github.com/yt-dlp/yt-dlp#installation), and [`deno`](https://deno.com/) are on your `PATH`, and run `panda` (`panda.exe`).

---

## First 60 Seconds

1. Open the panel at `http://<your-server>:8080` and log in as `admin` with the printed password.
2. Go to **Settings → Connection**, enter your TeamSpeak server address/password/channel, and click **Save**.
3. Type `!play <song name or link>` in TeamSpeak (or add songs from the web panel). 🎶

### Essential Chat Commands

Commands work in the bot's channel or via private message — in **English, Turkish, French, German, and Brazilian Portuguese**:

| Command | Turkish | What it does |
|---|---|---|
| `!play <song or link>` | `!çal` | Play now or add to queue |
| `!skip` / `!stop` | `!geç` / `!dur` | Skip track / stop & clear queue |
| `!pause` / `!resume` | `!duraklat` / `!devam` | Pause or resume playback |
| `!queue` / `!np` | `!sıra` / `!şimdi` | Show queue / now playing |
| `!vol <0-100>` | `!ses` | Change volume |
| `!fm <station>` | `!fm` | Play an internet radio station |
| `!eq <preset>` / `!fx <mode>` | `!eq` / `!efekt` | Equalizer & effects (`nightcore`, `slowed`, `8d`) |
| `!join` / `!follow` | `!gel` / `!takip` | Join your channel / follow you |
| `!autoplay` / `!fav` | `!otomatik` / `!fav` | Toggle YouTube Mix autoplay / save favorite |

> See all 35+ commands (EN / TR / FR / DE / PT-BR), configuration, HTTPS/Cloudflare setup, YouTube cookies, and API docs in [**docs/GUIDE.md**](docs/GUIDE.md).

---

## Screenshots

| Dark Mode & Song Library | Redesigned Settings |
| :---: | :---: |
| ![Song library in dark mode](docs/library.png) | ![Settings overlay](docs/settings.png) |

| Listening Statistics | System Health & Updates |
| :---: | :---: |
| ![Statistics](docs/statistics.png) | ![System screen](docs/system.png) |

---

## Documentation & Contributing

- 🌐 **Project Website:** [kaanbahasever.github.io/panda](https://kaanbahasever.github.io/panda/)
- 🤖 **AI Agent Setup Runbook:** [`AGENT_SETUP.md`](AGENT_SETUP.md)
- 📖 **Full Reference (Commands, Config, HTTPS, API):** [`docs/GUIDE.md`](docs/GUIDE.md)
- 🛠️ **Contributing & Local Dev (`.NET 10`):** [`CONTRIBUTING.md`](CONTRIBUTING.md)

```bash
dotnet build src/Panda                  # build locally (.NET 10 SDK)
node tests/i18n-check.mjs               # verify EN / TR / FR / DE / PT-BR translations
```

---

## Credits & License

Licensed under [**OSL-3.0**](LICENSE). Built in C# (`.NET 10`) on top of [TSLib](https://github.com/Splamy/TS3AudioBot) (with a TeamSpeak 6 handshake patch — see [`lib/README.md`](lib/README.md)), [yt-dlp](https://github.com/yt-dlp/yt-dlp), [Concentus](https://github.com/lostromb/concentus), and [ffmpeg](https://ffmpeg.org/).

Special thanks to [Florian Kierski (@NennMichSchinken)](https://github.com/NennMichSchinken) for the Settings UI redesign and security review, and to [Claude](https://claude.ai) for development assistance. Panda is not affiliated with TeamSpeak or YouTube.
