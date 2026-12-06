# Panda — Full Guide & Reference

Complete reference for chat commands, music sources, sound effects, permissions, configuration, HTTPS/Cloudflare setup, and the REST/SSE API.

> Looking for quick installation? See [`README.md`](../README.md) or [`AGENT_SETUP.md`](../AGENT_SETUP.md).

---

## Table of Contents
1. [Chat Commands (EN / TR / FR / DE / PT-BR)](#chat-commands)
2. [Music Sources & Internet Radio](#music-sources--internet-radio)
3. [Song Library](#song-library)
4. [Sound: Equalizer, Effects & Loudness](#sound-equalizer-effects--loudness)
5. [Playlists, Schedule & Sleep Timer](#playlists-schedule--sleep-timer)
6. [Multi-Bot, Bot Owners, Channels & Backups](#multi-bot-bot-owners-channels--backups)
7. [Chat Permissions & Roles](#chat-permissions--roles)
8. [YouTube Bot Check (Cookies)](#youtube-bot-check-cookies)
9. [Configuration (`config.json`)](#configuration-configjson)
10. [HTTPS, Reverse Proxy & Cloudflare](#https-reverse-proxy--cloudflare)
11. [REST & SSE API](#rest--sse-api)

---

## Chat Commands

Send commands in the bot's channel or in a private message to the bot from any channel (`!join` brings the bot to your channel).

| Command | Turkish | French | German | Portuguese (BR) | Description |
|---|---|---|---|---|---|
| `!play <name or link>` / `!p` | `!çal` | `!jouer` | `!spielen` | `!tocar` | Play now or add to the queue |
| `!playnow <name or link>` | `!şimdiçal` | `!jouermaintenant` | `!jetztspielen` | `!tocaragora` | Skip queue and play immediately |
| `!skip` / `!next` | `!geç` | `!passer` / `!suivant` | `!überspringen` | `!pular` / `!próximo` | Skip to next song |
| `!stop` | `!dur` | `!arrêt` | `!stopp` | `!parar` | Stop playback and clear queue |
| `!pause` / `!resume` | `!duraklat` / `!devam` | `!pause` / `!reprendre` | `!pause` / `!fortsetzen` | `!pausar` / `!continuar` | Pause or resume |
| `!queue` / `!q` | `!sıra` | `!file` | `!warteschlange` | `!fila` | Show the queue |
| `!np` | `!şimdi` | `!encours` | `!läuft` | `!tocando` / `!agora` | Show what is playing |
| `!vol <0-100>` | `!ses` | `!volume` | `!lautstärke` | `!volume` | Set volume |
| `!loop <off\|one\|all>` | `!tekrar <kapalı\|şarkı\|hepsi>` | `!boucle <non\|un\|tout>` | `!wiederholen <aus\|eins\|alle>` | `!repetir <desligado\|uma\|todas>` | Repeat one song or queue |
| `!shuffle` | `!karıştır` | `!mélanger` | `!mischen` | `!embaralhar` / `!misturar` | Shuffle the queue |
| `!remove <#>` / `!clear` | `!sil` / `!temizle` | `!retirer` / `!vider` | `!entfernen` / `!leeren` | `!remover` / `!limpar` | Remove a track or clear queue |
| `!join` | `!gel` | `!viens` | `!komm` | `!entrar` / `!vem` | Move bot to your channel |
| `!follow` | `!takip` | `!suivre` | `!folgen` | `!seguir` | Follow you across channels (run again to stop) |
| `!autoplay <on\|off>` | `!otomatik <aç\|kapat>` | `!auto <oui\|non>` | `!autoplay <an\|aus>` | `!automático <ligar\|desligar>` | Keep playing similar tracks after queue ends |
| `!fm <name or #>` | `!fm` / `!istasyon` | `!fm` / `!station` | `!fm` / `!sender` | `!fm` / `!estação` | Play an internet radio station (or list favorites) |
| `!eq <name\|off>` | `!eq <bas\|vokal…\|kapat>` | `!eq <basses\|voix…\|non>` | `!eq <bass\|gesang…\|aus>` | `!eq <graves\|voz…\|desligar>` | Equalizer preset (`bass`, `treble`, `vocal`, `pop`, `rock`, `classical`, `electronic`, `jazz`) |
| `!fx <nightcore\|slowed\|8d\|off>` | `!efekt <nightcore\|yavaş\|8d\|kapat>` | `!effet <nightcore\|ralenti\|8d\|non>` | `!effekt <nightcore\|langsam\|8d\|aus>` | `!efeito <nightcore\|lento\|8d\|desligar>` | Toggle audio effects |
| `!speed <0.5–2>` | `!hız` | `!vitesse` | `!tempo` | `!velocidade` | Change playback speed without shifting pitch |
| `!myfav [play\|shuffle\|list\|remove <#>]` | `!favorim` | `!mesfavoris` | `!meinefavs` | `!meusfavs` | Manage your personal favorites list |
| `!sleep <min\|HH:mm\|off>` | `!uyku` | `!dormir` | `!schlafen` | `!soneca` / `!dormir` | Stop playback after a timer |
| `!create bot` | `!oluştur` | `!créer` | `!erstellen` | `!criar` | Spawn a new bot in your channel (admins) |
| `!panel` | `!panel` | `!panneau` | `!panel` | `!painel` | Get a private one-time panel link (when bot owners are enabled) |
| `!name <name>` | `!isim` | `!nom` | `!name` | `!nome` | Rename the bot (admins & bot owner) |
| `!description <text\|off>` | `!açıklama` | `!description` | `!beschreibung` | `!descrição` | Set bot TeamSpeak description |
| `!playlist <name>` / `!pl` | `!liste <ad>` | `!playlist` | `!playlist` | `!playlist` | Queue a saved playlist |
| `!playlists` | `!listeler` | `!playlists` | `!playlists` | `!listas` | List saved playlists |
| `!fav` | `!fav` | `!fav` | `!fav` | `!favorito` / `!fav` | Save current track/station to Favorites |
| `!search <name>` | `!ara` | `!chercher` | `!suchen` | `!buscar` / `!pesquisar` | Show search results (`!1`, `!2`… picks one) |
| `!seek <1:30 \| +10 \| -10>` | `!sar` | `!aller` | `!spulen` | `!avançar` / `!ir` | Jump to a timestamp or offset |
| `!back` | `!önceki` | `!précédent` | `!zurück` | `!anterior` / `!voltar` | Replay the previous song |
| `!skipto <#>` | `!git` | `!allerà` | `!springen` | `!irpara` / `!pularpara` | Jump to a position in the queue |
| `!move <#> <#>` | `!taşı` | `!déplacer` | `!verschieben` | `!mover` | Move a song in the queue |
| `!voteskip` | `!oyla` | `!voter` | `!abstimmen` | `!votar` | Vote to skip someone else's song |
| `!help` | `!yardım` | `!aide` | `!hilfe` | `!ajuda` | Show command help |

> Tip: Prefix a search with `sc:` for SoundCloud or `ytm:` for YouTube Music (e.g. `!play sc:lofi`, `!search ytm:blinding lights`).

---

## Music Sources & Internet Radio

Configure search priority and allowed sources in **Settings → Sources**.

| Input | What Panda Plays |
|---|---|
| Search terms | Best matching saved library track, otherwise top search result |
| YouTube / YouTube Music link | That track (playlists queue up to 200 songs; Mix `list=RD…` plays one song) |
| SoundCloud, Bandcamp, Mixcloud, Vimeo, Twitch… | Direct stream via [yt-dlp](https://github.com/yt-dlp/yt-dlp/blob/master/supportedsites.md) |
| Direct audio URL (`.mp3`, `.ogg`, `.flac`…) | Direct audio file |
| Spotify, Apple Music, Deezer, Tidal | Matched on YouTube (Spotify & Deezer albums/playlists import song by song) |
| Radio stream (Icecast/Shoutcast, `.m3u`, `.pls`, HLS) | Live internet radio stream |
| Any other webpage | Page title looked up on YouTube |

- **Local network links** (`192.168.x.x`, `127.0.0.1`, etc.) are blocked by default unless **Links into the local network** is enabled.
- **Internet Radio:** Browse thousands of stations by name, country, and genre via [Radio Browser](https://www.radio-browser.info/) (📻 button in the panel or `!fm`). Starred favorites show live "On air" titles, with optional fallback lookup via `radio.net` for stations that omit stream metadata (configurable in **Settings → Sources**).
- **YouTube options** (**Settings → YouTube**): max duration, search result count, skip live/short videos, audio quality (`best` or ~70 kbps `saver`), **SponsorBlock** segment skipping, retry attempts, and autoplay anti-repeat settings.

---

## Song Library

Every requested YouTube song is cached in `/var/lib/panda/library` (or `data/library`), up to your chosen size limit (**5 GB** by default).
- Saved tracks start **instantly** without hitting YouTube again.
- `!play` matches saved songs by name first (e.g. `!play bohemian`).
- When the limit is reached, the **least-played** songs are evicted first so favorites always remain.
- Disable saving in **Settings → Library** if you only want temporary 2-track prefetching.

---

## Sound: Equalizer, Effects & Loudness

Click the **🎛️** button next to the volume slider (or use `!eq`, `!fx`, `!speed`):
- **Equalizer:** Presets (`bass`, `treble`, `vocal`, `pop`, `rock`, `classical`, `electronic`, `jazz`) or custom 10-band EQ (`32 Hz – 16 kHz`, `±12 dB`), applied live.
- **Effects:** `nightcore`, `slowed`, `8D` spatial rotation, and pitch-preserving playback speed (`0.5× – 2×`).
- **Crossfade (`0–12 s`):** Smooth transition into cached library songs.
- **Equal Loudness:** Measures tracks once and normalizes playback to `-14 LUFS` (configurable: `-18`, `-14`, or `-11 LUFS`) with a limiter to prevent clipping.

---

## Playlists, Schedule & Sleep Timer

- **Personal favorites (`!myfav`):** Every TeamSpeak user gets their own list (`!myfav`, `!myfav play`, `!myfav shuffle`, `!myfav list`, `!myfav remove 3`).
- **Playlist import:** Under **Playlists → Import a playlist**, paste a YouTube, Spotify, or Deezer playlist/album link.
- **Schedule (**Settings → Schedule**):** Start a playlist (optionally shuffled), tune into a favorite radio station, or stop playback at scheduled days/times (uses server time zone `TZ`).
- **Sleep timer:** `!sleep 30`, `!sleep 02:00`, or `!sleep off`.

---

## Multi-Bot, Bot Owners, Channels & Backups

- **Multiple bots:** Run separate bots per server or channel from one panel and one shared song library. Admins can spawn new bots with `!create bot` (capped by `panel.maxBots`, default `10`) and configure auto-leave when empty.
- **Bot Owners (opt-in):** Enable in bot settings so users who run `!create bot` can run `!panel` in TeamSpeak to receive a 10-minute one-time link (requires `panel.publicUrl`) and manage *only* their own bot(s).
- **Song in channel name / bot nickname:** Display the current song in a designated channel (requires `b_channel_modify_name`) or in the bot's own nickname (`{name}`, `{song}`).
- **Custom bot avatar:** Upload a PNG/JPG/GIF in bot settings (requires `i_client_max_avatar_filesize`).
- **Public "Now Playing" page:** Enable in settings to expose `http://your-server:8080/now.html` (read-only track & queue display, no usernames or controls).
- **Mobile PWA:** Over HTTPS, use "Add to Home Screen" on iOS/Android.
- **Backups (**Settings → Backup**):** Download/restore a ZIP containing settings, users, API keys, TeamSpeak identities, history, playlists, favorite stations, and cookies (excludes cached audio files and TLS keys). Store backups securely.
- **AFK Move (**Settings → Server tools**):** Automatically move away/muted/idle users to an AFK channel and move them back when they return (requires `i_client_move_power`).

---

## Chat Permissions & Roles

Configure in **Settings → Chat permissions** and **Settings → Commands**:
- Assign **Admins**, **DJs**, **Allowed Members**, and **Blocked** users by TeamSpeak UID or server group.
- Click **Use the recommended setup** to let everyone add songs & vote-skip while reserving volume, pause, stop, and queue edits for DJs.
- Enable **Vote to skip** (skips when half the channel votes via `!voteskip`), **Songs per person** limits, or **Only from bot's channel** restrictions.
- Quiet mode: disable **Announce each song in chat** and **Confirm chat commands** under **Settings → Chat and queue**.

---

## YouTube Bot Check (Cookies)

If YouTube responds with *"Sign in to confirm you're not a bot"* on your server IP:
1. Open an **incognito / private** browser window and sign in to YouTube (a secondary account is recommended).
2. Export cookies using a `cookies.txt` extension (e.g. *Get cookies.txt LOCALLY*).
3. Close the private window immediately so the session stays valid.
4. Paste the contents under **Settings → YouTube → YouTube cookies**.

---

## Configuration (`config.json`)

Everything is editable in the web panel; settings are stored in `/var/lib/panda/config.json` (Linux) or `data/config.json` (Docker/Windows/macOS).

```jsonc
{
  "bots": [
    {
      "id": "1",
      "server": { "address": "127.0.0.1:9987", "password": "", "channel": "Music", "channelPassword": "" },
      "bot": {
        "nickname": "Panda 🐼", "commandPrefix": "!", "language": "en",
        "volume": 50, "showSongInDescription": true, "autoplay": false,
        "equalizer": "off", "equalizerBands": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        "effect": "off", "speed": 1, "eightD": false, "crossfade": 0,
        "schedule": [ { "time": "09:00", "days": [1, 2, 3, 4, 5], "action": "playlist", "target": "Morning", "shuffle": true } ],
        "announce": true, "confirmCommands": true,
        "maxQueueLength": 100, "maxSongsPerUser": 0,
        "everyoneCanUse": true, "members": [], "memberGroups": [],
        "admins": [], "adminGroups": [], "djs": [], "djGroups": [], "blocked": [],
        "commandLevels": { "vol": "dj" }, "othersSongs": "everyone",
        "voteSkip": false, "onlyFromChannel": false
      }
    }
  ],
  "panel": {
    "listen": "0.0.0.0", "port": 8080, "users": [],
    "autoUpdate": false, "publicUrl": "", "botOwners": false,
    "trustedProxies": [], "trustCloudflare": false,
    "https": { "enabled": false, "certFile": "cert.pem", "keyFile": "key.pem", "hsts": false }
  },
  "youTube": {
    "ytDlpPath": "yt-dlp", "ffmpegPath": "ffmpeg", "cookiesFile": "", "maxDurationMinutes": 60,
    "playAttempts": 3, "retryPlayerClients": "android_vr,tv,web_safari", "quality": "best",
    "searchResults": 5, "hideLive": false, "hideShort": false,
    "sponsorBlock": false, "sponsorBlockCategories": ["music_offtopic"],
    "autoplayNoRepeat": 30, "autoplaySameArtist": true
  },
  "sources": {
    "search": "youtube", "fallback": true, "youTubeMusic": true, "soundCloud": true,
    "sites": true, "services": true, "pages": true, "radio": true,
    "radioNames": true, "localLinks": false
  },
  "library": { "enabled": true, "maxSizeMb": 5120, "path": "" },
  "audio": { "normalize": true, "targetLufs": -14 }
}
```

Reset a panel password (or create an admin if locked out):

```bash
sudo -u panda /opt/panda/panda --data /var/lib/panda set-password "<new-password>" admin
```

---

## HTTPS, Reverse Proxy & Cloudflare

The panel listens on plain HTTP by default. For internet-facing servers, always use HTTPS:

- **Behind Caddy / nginx (same machine):** Set `panel.listen` to `"127.0.0.1"` and `panel.publicUrl` to `"https://panda.example.com"`. With Docker, publish `"127.0.0.1:8080:8080"`. If your proxy is on another host, add its exact IP to `panel.trustedProxies`.
- **Built-in HTTPS (no proxy):** Set `panel.https.enabled: true` and place `cert.pem` + `key.pem` (Let's Encrypt or Cloudflare Origin cert) in the data folder. Panda automatically reloads renewed certificates within a minute. If default files are absent, Panda generates a self-signed cert and logs its SHA-256 fingerprint. Only set `hsts: true` if this hostname exclusively serves HTTPS.
- **Behind Cloudflare:** Set `panel.trustCloudflare: true` so login rate-limiting tracks each visitor via `CF-Connecting-IP` (IPv6 grouped by `/64`). Use Cloudflare SSL mode **Full (strict)** with a Cloudflare Origin Certificate.

---

## REST & SSE API

Create an API key under **Settings → API keys** (`admin` or `dj` role). Keys are shown once and can be revoked immediately (closing active SSE streams too).

Authenticate with `Authorization: Bearer pk_...` (or `X-Api-Key: pk_...`):

```bash
curl -H "Authorization: Bearer pk_..." http://your-server:8080/api/bots
```

| Method & Endpoint | Body / Params | Description |
|---|---|---|
| `GET /api/version` | — | Panda version (requires auth as of v1.7.0) |
| `GET /api/bots` | — | List visible bots (`id`, `nickname`, `state`, `song`, `played`) |
| `GET /api/bots/{bot}/state` | — | Current track, position, queue, history, volume, loop, autoplay, sound |
| `GET /api/bots/{bot}/events` | — | Server-Sent Events (SSE) live state stream |
| `POST /api/bots/{bot}/play` | `{"query": "song or URL", "now": false}` | Play or enqueue a track/playlist |
| `POST /api/bots/{bot}/fm` | `{"uuid": "<Radio Browser UUID>"}` | Play an internet radio station |
| `POST /api/bots/{bot}/control/{action}` | `pause` · `resume` · `skip` · `stop` · `back` · `shuffle` | Playback controls |
| `POST /api/bots/{bot}/autoplay` | `{"on": true}` | Toggle YouTube Mix autoplay |
| `PUT /api/bots/{bot}/sound` | `{"equalizer": "bass", "effect": "nightcore", "speed": 1.25, "eightD": true, "crossfade": 5}` | Update sound settings (omitted fields stay unchanged) |
| `GET /api/radio/search` | `?name=&country=&tag=` | Search Radio Browser stations |
| `GET /api/public/now` | — | Public read-only now playing JSON (only when enabled in settings) |
