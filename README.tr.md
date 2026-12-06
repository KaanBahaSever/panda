<p align="center">
  <img src="assets/logo.svg" width="132" alt="Panda logosu">
</p>

<h1 align="center">Panda 🐼</h1>

<p align="center">
  <b>TeamSpeak 6</b> için hafif, açık kaynaklı müzik botu — modern web paneliyle.<br>
  <a href="https://kaanbahasever.github.io/panda/">Web Sitesi</a> ·
  <a href="AGENT_SETUP.md">AI Agent Kurulumu</a> ·
  <a href="docs/GUIDE.md">Detaylı Rehber</a> ·
  <a href="CONTRIBUTING.md">Katkıda Bulun</a> ·
  <a href="README.md">English</a>
</p>

<p align="center">
  <a href="https://github.com/KaanBahaSever/panda/releases"><img src="https://img.shields.io/github/v/release/KaanBahaSever/panda?color=2bbf6f&label=sürüm" alt="sürüm"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/lisans-OSL--3.0-2bbf6f" alt="lisans"></a>
  <img src="https://img.shields.io/badge/TeamSpeak-6%20%26%203-26262e" alt="TeamSpeak 6 & 3">
  <img src="https://img.shields.io/badge/.NET-10%20LTS-512bd4" alt=".NET 10 LTS">
</p>

---

**Panda**, doğrudan **TeamSpeak 6** (ve TS3) sunucuna bağlanır; YouTube, SoundCloud, Spotify/Apple/Deezer linkleri ve internet radyolarından müzik çalar. TeamSpeak masaüstü istemcisi, eklenti veya YouTube API anahtarı gerektirmez — yalnızca **~130 MB RAM** kullanır.

![Panda web paneli — Şimdi Çalan](docs/now-playing.png)

## Öne Çıkan Özellikler

- **Doğrudan TeamSpeak 6 desteği** — sunucuyla kendi protokolü üzerinden konuşur; tek panelden birden fazla bot çalıştırabilirsin.
- **Her yerden müzik ve radyo** — YouTube, YouTube Music, SoundCloud, Bandcamp, Spotify/Apple/Deezer/Tidal linkleri, ses dosyaları ve binlerce internet radyosu (`!fm`).
- **Anında Şarkı Kütüphanesi** — istenen şarkıları diske kaydeder (varsayılan 5 GB), favoriler beklemeden başlar; sıradaki şarkılar önceden indirilir.
- **Ekolayzer, Efektler ve Eşit Ses** — 10 bant EQ, Nightcore, Slowed, 8D, hız ayarı, crossfade, SponsorBlock ve otomatik `-14 LUFS` ses dengeleme.
- **Modern Web Paneli ve Mobil PWA** — sürükle-bırak sıra, çalma listeleri, dinleme istatistikleri, canlı loglar, tek tık güncelleme, açık/koyu tema ve TR / EN / FR / DE / PT-BR dil desteği.
- **Yetkiler, Güvenlik ve REST API** — panel kullanıcıları (`Yönetici`, `DJ`, `Bot Sahibi`), komut bazlı TeamSpeak yetkileri, yerleşik HTTPS/Cloudflare desteği ve API anahtarları (`pk_...`).

---

## Hızlı Kurulum

### 1. AI Coding Agent ile Kurulum *(En Kolay Yol)*

Aşağıdaki komutu **Claude Code, Cursor, Codex, Antigravity veya Gemini CLI** içine yapıştırman yeterli:

```text
Install and set up Panda (TeamSpeak 6 Music Bot) on this machine by following:
https://raw.githubusercontent.com/KaanBahaSever/panda/main/AGENT_SETUP.md
```

### 2. Linux — Tek Satır Kurulum *(Önerilen)*

Ubuntu, Debian, Fedora ve Arch (`x86_64` & `arm64`) üzerinde `ffmpeg`, `yt-dlp`, `deno` ve `systemd` servisini otomatik kurar:

```bash
curl -fsSL https://raw.githubusercontent.com/KaanBahaSever/panda/main/scripts/install.sh | sudo bash
```

> Etkileşimsiz kurulum için: `-s -- --server "ts.ornek.com:9987" --port 8080` ekle.  
> Faydalı komutlar: `journalctl -u panda -f` · `sudo systemctl restart panda`

### 3. Docker Compose

```bash
git clone https://github.com/KaanBahaSever/panda.git && cd panda
docker compose up -d
docker compose logs panda   # ilk açılışta admin şifresini gösterir
```

### 4. Windows / macOS

[**GitHub Releases**](https://github.com/KaanBahaSever/panda/releases/latest) sayfasından güncel paketi indir; [`ffmpeg`](https://ffmpeg.org/download.html), [`yt-dlp`](https://github.com/yt-dlp/yt-dlp#installation) ve [`deno`](https://deno.com/) `PATH`'teyken `panda` (`panda.exe`) dosyasını çalıştır.

---

## İlk 60 Saniye

1. Web panelini aç (`http://<sunucu-ip>:8080`) ve ekranda yazan şifreyle `admin` olarak giriş yap.
2. **Ayarlar → Bağlantı** kısmından TeamSpeak sunucu adresini/şifresini/kanalını girip **Kaydet**'e bas.
3. TeamSpeak sohbetine `!çal <şarkı adı veya link>` yaz (veya doğrudan web panelden ekle). 🎶

### Temel Sohbet Komutları

Botun kanalında veya özel mesajla çalışır — **Türkçe, İngilizce, Fransızca, Almanca ve Brezilya Portekizcesi** destekler:

| Türkçe | İngilizce | Ne yapar? |
|---|---|---|
| `!çal <şarkı veya link>` | `!play` | Şarkıyı çalar veya sıraya ekler |
| `!geç` / `!dur` | `!skip` / `!stop` | Sonraki şarkıya geçer / durdurup sırayı temizler |
| `!duraklat` / `!devam` | `!pause` / `!resume` | Duraklatır / devam ettirir |
| `!sıra` / `!şimdi` | `!queue` / `!np` | Sırayı / şu an çalanı gösterir |
| `!ses <0-100>` | `!vol` | Ses seviyesini ayarlar |
| `!fm <radyo>` | `!fm` | İnternet radyosu çalar |
| `!eq <ayar>` / `!efekt <mod>` | `!eq` / `!fx` | Ekolayzer ve efektler (`nightcore`, `yavaş`, `8d`) |
| `!gel` / `!takip` | `!join` / `!follow` | Kanalına gelir / seni takip eder |
| `!otomatik` / `!fav` | `!autoplay` / `!fav` | Otomatik devamı açar / favoriye ekler |

> 35+ komutun tamamı, `config.json` referansı, HTTPS/Cloudflare kurulumu, YouTube cookies ve API dökümanı için: [**docs/GUIDE.md**](docs/GUIDE.md).

---

## Ekran Görüntüleri

| Koyu Tema ve Şarkı Kütüphanesi | Yenilenen Ayarlar Ekranı |
| :---: | :---: |
| ![Koyu temada şarkı kütüphanesi](docs/library.png) | ![Ayarlar ekranı](docs/settings.png) |

| Dinleme İstatistikleri | Sistem Durumu ve Güncellemeler |
| :---: | :---: |
| ![İstatistikler](docs/statistics.png) | ![Sistem ekranı](docs/system.png) |

---

## Dökümantasyon ve Katkıda Bulunma

- 🌐 **Web Sitesi:** [kaanbahasever.github.io/panda](https://kaanbahasever.github.io/panda/)
- 🤖 **AI Agent Kurulum Rehberi:** [`AGENT_SETUP.md`](AGENT_SETUP.md)
- 📖 **Detaylı Rehber (Komutlar, Ayarlar, HTTPS, API):** [`docs/GUIDE.md`](docs/GUIDE.md)
- 🛠️ **Katkı Rehberi & Yerel Geliştirme (`.NET 10`):** [`CONTRIBUTING.md`](CONTRIBUTING.md)

```bash
dotnet build src/Panda                  # yerel derleme (.NET 10 SDK)
node tests/i18n-check.mjs               # EN / TR / FR / DE / PT-BR çeviri kontrolü
```

---

## Teşekkürler ve Lisans

[**OSL-3.0**](LICENSE) lisanslıdır. C# (`.NET 10`) ile [TSLib](https://github.com/Splamy/TS3AudioBot) (TeamSpeak 6 el sıkışma yaması — bkz. [`lib/README.md`](lib/README.md)), [yt-dlp](https://github.com/yt-dlp/yt-dlp), [Concentus](https://github.com/lostromb/concentus) ve [ffmpeg](https://ffmpeg.org/) üzerine geliştirilmiştir.

Ayarlar arayüzü yeniden tasarımı ve güvenlik incelemesi için [Florian Kierski (@NennMichSchinken)](https://github.com/NennMichSchinken)'ye, geliştirme desteği için [Claude](https://claude.ai)'a teşekkürler. Panda'nın TeamSpeak veya YouTube ile bir bağlantısı yoktur.
