// Panda landing page — EN/TR switch, Light/Dark theme, screenshot & install tabs, copy buttons.
const tr = {
  "nav.features": "Özellikler",
  "nav.install": "Kurulum",
  "nav.usage": "Nasıl Kullanılır",
  "nav.contribute": "Katkı Ver",
  "nav.faq": "SSS",

  "hero.badge": "v1.7.1 · .NET 10 · TeamSpeak 6 & 3",
  "hero.tagline": "<b>TeamSpeak 6</b> için hafif, açık kaynaklı müzik botu — modern web paneli ve zahmetsiz kurulumla.",
  "chip.ts6": "Doğrudan TeamSpeak 6",
  "chip.ram": "~130 MB RAM",
  "chip.nokey": "YouTube API Anahtarı Yok",
  "chip.oss": "Açık Kaynak (OSL-3.0)",
  "hero.start": "1 Dakikada Kur",
  "hero.agent": "AI Agent ile Kur",
  "hero.download": "Sürümler",

  "shot.np": "Şimdi Çalan",
  "shot.settings": "Ayarlar",
  "shot.library": "Kütüphane (Koyu)",
  "shot.stats": "İstatistikler",
  "shot.system": "Sistem",
  "shot.cap.np": "Sade Şimdi Çalan kartı, sürükle-bırak sıra, radyo tarayıcısı ve önbellekli kütüphane.",
  "shot.cap.settings": "Aranabilir yan menü ve net anahtarlarla yenilenen ayarlar arayüzü.",
  "shot.cap.library": "Koyu temada yerel şarkı kütüphanesi — favoriler anında başlar, boşluk olmadan çalar.",
  "shot.cap.stats": "30 günlük dinleme aktivitesi, saatlere göre dağılım ve en çok çalınan şarkılar.",
  "shot.cap.system": "Canlı CPU, bellek, disk, bağlı botlar ve panelden tek tıkla Panda / yt-dlp güncellemeleri.",

  "features.kicker": "MODERN SUNUCULAR İÇİN",
  "features.title": "İhtiyacın olan her şey, gereksiz yük yok",
  "features.lead": "Masaüstü TeamSpeak istemcisi yok, eklenti yok, X sunucusu yok. Panda TeamSpeak 6 protokolünü doğrudan konuşur.",
  "f1.t": "Doğrudan TeamSpeak 6 & Çoklu Bot",
  "f1.d": "TS6 (ve TS3) sunucularına otomatik kimlik seviyelendirmeyle bağlanır. Tek panelden farklı kanallara veya sunuculara birden fazla bot çalıştır.",
  "f2.t": "Her Yerden Müzik ve Radyo",
  "f2.d": "YouTube, YouTube Music, SoundCloud, Bandcamp, Spotify/Apple/Deezer/Tidal linkleri, ses dosyaları ve binlerce canlı internet radyosu.",
  "f3.t": "Anında Yerel Şarkı Kütüphanesi",
  "f3.d": "İstenen şarkılar diske kaydedilir (varsayılan 5 GB); favoriler anında başlar ve sıradaki parçalar önceden indirilir.",
  "f4.t": "Ekolayzer, Efektler ve Eşit Ses",
  "f4.d": "10 bant EQ hazır ayarları, Nightcore, Slowed, 8D ses, perde korumalı hız, crossfade, SponsorBlock ve otomatik -14 LUFS ses dengeleme.",
  "f5.t": "Modern Panel ve 5 Dil",
  "f5.d": "Açık ve koyu tema, aranabilir ayarlar, istatistikler, canlı loglar, tek tık güncelleme, mobil PWA ve Türkçe, İngilizce, Fransızca, Almanca, Brezilya Portekizcesi arayüz.",
  "f6.t": "Roller, Güvenlik ve REST API",
  "f6.d": "Yönetici, DJ ve Bot Sahibi rolleri, komut bazlı TS yetkileri, yerleşik HTTPS/Cloudflare desteği ve entegrasyonlar için API anahtarları.",

  "install.kicker": "KURULUM",
  "install.title": "Saniyeler içinde kur",
  "install.lead": "Sana en kolay gelen yöntemi seç — ya da AI coding agent'ına tek komutla her şeyi kurdur.",
  "tab.agent": "AI Agent",
  "tab.easiest": "En Kolay",
  "tab.linux": "Linux (Tek Satır)",
  "inst.agent.desc": "Bu komutu <b>Claude Code, Cursor, Codex, Antigravity veya Gemini CLI</b> içine yapıştır. Agent işletim sistemini algılar, Panda'yı etkileşimsiz kurar, paneli doğrular ve giriş bilgisini sana verir:",
  "inst.agent.doc": "AGENT_SETUP.md dosyasını incele →",
  "inst.linux.desc": "Ubuntu, Debian, Fedora veya Arch (<code>x86_64</code> / <code>arm64</code>). <code>ffmpeg</code>, <code>yt-dlp</code>, <code>deno</code>, systemd servisi, günlük yt-dlp güncellemesi ve tek tık panel güncellemesini otomatik kurar:",
  "inst.linux.hint": "Etkileşimsiz kurulum için: <code>-s -- --server \"ts.ornek.com:9987\" --port 8080</code> ekle. Güncellemek için aynı komutu tekrar çalıştır.",
  "inst.docker.desc": "<code>ffmpeg</code>, <code>yt-dlp</code> ve <code>deno</code> dahil <b>.NET 10</b> konteynerinde çalışır. Veriler <code>./data</code> içinde saklanır:",
  "inst.docker.hint": "Güncellemek için: <code>git pull &amp;&amp; docker compose up -d --build</code>.",
  "inst.desk.desc": "<a href=\"https://github.com/KaanBahaSever/panda/releases/latest\" target=\"_blank\" rel=\"noopener\">GitHub Releases</a> sayfasından güncel paketi indir, aşağıdaki üç aracı kur ve <code>panda</code>'yı çalıştır:",
  "inst.desk.hint": "Panelden tek tık güncelleme için Panda'yı yazılabilir bir klasörde tut (<code>C:\\Program Files</code> dışında).",

  "usage.kicker": "NASIL KULLANILIR",
  "usage.title": "4 adımda müziğe başla",
  "usage.lead": "Panda'yı ister web panelinden ister doğrudan TeamSpeak sohbetinden kontrol et.",
  "step1.t": "Paneli Aç",
  "step1.d": "<code>http://sunucu-ip:8080</code> adresini aç ve kurulumda ekrana yazılan şifreyle <code>admin</code> olarak giriş yap.",
  "step2.t": "TeamSpeak'e Bağla",
  "step2.d": "<b>Ayarlar → Bağlantı</b> kısmından TeamSpeak 6 sunucu adresini, şifresini ve kanalı girip <b>Kaydet</b>'e bas.",
  "step3.t": "Müzik Başlat",
  "step3.d": "TeamSpeak sohbetine <code>!çal &lt;şarkı veya link&gt;</code> yaz, panelden ara ya da <b>Radyo</b> ile canlı yayın aç.",
  "step4.t": "Özelleştir",
  "step4.d": "DJ hesapları ekle, 10 bant EQ ayarla, zamanlayıcı kur veya <b>Ayarlar → API anahtarları</b> kısmından entegrasyon anahtarı üret.",

  "cmd.title": "Temel sohbet komutları",
  "cmd.lead": "Botun kanalında veya özel mesajla çalışır — Türkçe, İngilizce, Fransızca, Almanca ve Brezilya Portekizcesi destekler.",
  "cmd.all": "Tüm 35+ komut →",
  "cmd.play": "Şarkı adı veya linkini çal ya da sıraya ekle",
  "cmd.skip": "Sonraki şarkıya geç",
  "cmd.stop": "Durdur ve sırayı temizle",
  "cmd.pause": "Duraklat (devam için <code>!devam</code> / <code>!resume</code>)",
  "cmd.queue": "Güncel sırayı göster",
  "cmd.vol": "Ses seviyesini ayarla (0–100)",
  "cmd.fm": "İnternet radyosu çal",
  "cmd.eq": "Ekolayzer ön ayarını değiştir",
  "cmd.fx": "Nightcore, yavaşlatılmış veya 8D ses efektini aç/kapat",
  "cmd.join": "Botu kanalına çağır (<code>!takip</code> seni kanal kanal takip eder)",

  "contrib.kicker": "AÇIK KAYNAK",
  "contrib.title": "Nasıl katkı verilir?",
  "contrib.lead": "Panda OSL-3.0 lisansıyla tamamen açık kaynaklıdır. Hata bildirimleri, arayüz geliştirmeleri, çeviriler ve PR'lar her zaman memnuniyetle karşılanır.",
  "c1.t": "Hata Bildir & Fikir Paylaş",
  "c1.d": "Bir sorun mu fark ettin ya da yeni bir fikrin mi var? İşletim sistemin, Panda sürümün ve <b>Sistem → Kayıtlar</b> çıktısıyla GitHub'da issue aç.",
  "c1.a": "GitHub Issues'a git →",
  "c2.t": "Kod, Arayüz ve Çeviriler",
  "c2.d": "Backend <b>.NET 10</b> C#; web paneli ise sıfır bağımlılıklı, derleme gerektirmeyen HTML/CSS/JS ve 5 yerleşik dille yazıldı.",
  "c2.a": "CONTRIBUTING.md dosyasını oku →",
  "c3.t": "Entegrasyon Geliştir (API)",
  "c3.d": "Çerezsiz API anahtarları (<code>Authorization: Bearer pk_...</code>) ve canlı SSE akışıyla paneller, admin botları veya script'ler bağla.",
  "c3.a": "API Dökümanını gör →",
  "contrib.dev": "Yerel geliştirme hızlı başlangıç (.NET 10 SDK)",
  "contrib.devHint": "Web paneli için npm veya build aracı gerekmez",

  "faq.title": "Sık sorulan sorular",
  "faq.q1": "YouTube API anahtarı gerekiyor mu?",
  "faq.a1": "Hayır. Panda, Google API projesi veya günlük kota olmadan çalışan yt-dlp'yi kullanır.",
  "faq.q2": "SinusBot çalışmazken Panda TeamSpeak 6'da nasıl çalışıyor?",
  "faq.a2": "TeamSpeak 6 sunucuları eski TeamSpeak 3 istemcilerini reddeder ve yeni bir el sıkışma lisans bloğu gönderir. Panda protokolü doğrudan konuşur ve TS6 bağlantısını yerleşik olarak destekler.",
  "faq.q3": "YouTube \"bot olmadığını doğrula\" hatası verirse?",
  "faq.a3": "Bazı sunucu IP'lerinde YouTube doğrulama isteyebilir. Gizli pencerede YouTube'a giriş yap, <code>cookies.txt</code> eklentisiyle çerezleri dışa aktar, pencereyi kapat ve <b>Ayarlar → YouTube → YouTube cookies</b> alanına yapıştır.",
  "faq.q4": "Ne kadar RAM ve CPU kullanır?",
  "faq.a4": "Çok az — boşta yaklaşık 130 MB RAM tüketir; <code>yt-dlp</code> ve <code>ffmpeg</code> yalnızca şarkı çalarken çalışır. TeamSpeak sunucunun yanındaki küçük bir VPS fazlasıyla yeterlidir.",
  "faq.q6": "Panda nasıl güncellenir?",
  "faq.a6": "Panelde <b>Sistem → Güncellemeler</b> kısmından <b>Panda'yı güncelle</b>'ye tıkla (veya Linux kurulum script'ini tekrar çalıştır). Docker'da <code>git pull &amp;&amp; docker compose up -d --build</code> yeterlidir. Şarkıların, listelerin ve ayarların korunur.",
  "faq.q5": "Tamamen ücretsiz ve açık kaynak mı?",
  "faq.a5": "Evet, Open Software License 3.0 (OSL-3.0) altında tamamen ücretsiz ve açık kaynaklıdır.",

  "copy": "Kopyala",
  "copied": "Kopyalandı!",
  "foot.made": "🎧 ve bambuyla yapıldı.",
  "foot.guide": "Rehber",
  "foot.contrib": "Katkı",
  "foot.credits": "TSLib, yt-dlp, ffmpeg ve Concentus üzerine kurulu. Ayarlar arayüzü tasarımı ve güvenlik incelemesi için <a href=\"https://github.com/NennMichSchinken\" target=\"_blank\" rel=\"noopener\">Florian Kierski</a>'ye teşekkürler.",
  "foot.note": "Panda'nın TeamSpeak veya YouTube ile resmi bir bağlantısı yoktur."
};

const en = {
  "shot.cap.np": "Clean Now Playing card, drag-and-drop queue, radio browser, and cached library.",
  "shot.cap.settings": "Redesigned Settings overlay with searchable sidebar navigation and clean switches.",
  "shot.cap.library": "Local song library in dark mode — cached favorites start instantly with zero gaps.",
  "shot.cap.stats": "30-day listening activity, hourly breakdown, top songs, and top requesters.",
  "shot.cap.system": "Live CPU, memory, disk, connected bots, and one-click Panda / yt-dlp updates.",
  copied: "Copied!"
};

document.querySelectorAll("[data-i18n]").forEach(el => {
  en[el.dataset.i18n] = el.innerHTML;
});

const SHOT_META = {
  "now-playing": { src: "img/now-playing.png", cap: "shot.cap.np" },
  "settings": { src: "img/settings.png", cap: "shot.cap.settings" },
  "library": { src: "img/library.png", cap: "shot.cap.library" },
  "statistics": { src: "img/statistics.png", cap: "shot.cap.stats" },
  "system": { src: "img/system.png", cap: "shot.cap.system" }
};

let activeShot = "now-playing";

// Theme
let savedTheme = null;
try { savedTheme = localStorage.getItem("panda-site-theme"); } catch {}
let theme = savedTheme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

function applyTheme() {
  document.documentElement.dataset.theme = theme;
}

document.getElementById("theme").addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("panda-site-theme", theme); } catch {}
  applyTheme();
});
applyTheme();

// Language
let savedLang = null;
try { savedLang = localStorage.getItem("panda-lang"); } catch {}
let lang = savedLang || ((navigator.language || "").toLowerCase().startsWith("tr") ? "tr" : "en");

function dict() { return lang === "tr" ? tr : en; }

function applyLang() {
  const d = dict();
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const text = d[el.dataset.i18n];
    if (text !== undefined) el.innerHTML = text;
  });
  const capKey = SHOT_META[activeShot].cap;
  document.getElementById("shot-cap").innerHTML = d[capKey] || en[capKey];
  document.getElementById("lang").textContent = lang === "tr" ? "EN" : "TR";
  document.title = lang === "tr"
    ? "Panda 🐼 — TeamSpeak 6 için Hafif Müzik Botu"
    : "Panda 🐼 — Lightweight Music Bot for TeamSpeak 6";
}

document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "tr" ? "en" : "tr";
  try { localStorage.setItem("panda-lang", lang); } catch {}
  applyLang();
});

// Screenshot showcase tabs
document.querySelectorAll(".shot-tab").forEach(btn => {
  btn.addEventListener("click", () => {
    activeShot = btn.dataset.shot;
    document.querySelectorAll(".shot-tab").forEach(b => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });
    const meta = SHOT_META[activeShot];
    const img = document.getElementById("shot-img");
    img.src = meta.src;
    const d = dict();
    document.getElementById("shot-cap").innerHTML = d[meta.cap] || en[meta.cap];
  });
});

// Install tabs
function openInstallTab(name) {
  document.querySelectorAll(".tab").forEach(b => {
    const on = b.dataset.tab === name;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", String(on));
  });
  document.querySelectorAll(".panel").forEach(p => {
    const on = p.dataset.panel === name;
    p.classList.toggle("active", on);
    p.hidden = !on;
  });
}

document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => openInstallTab(btn.dataset.tab));
});

document.querySelectorAll("[data-open-tab]").forEach(link => {
  link.addEventListener("click", () => openInstallTab(link.dataset.openTab));
});

// Mobile menu
const menuBtn = document.getElementById("menu-btn");
const siteNav = document.getElementById("site-nav");
menuBtn.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
siteNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  siteNav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

// Copy buttons
document.querySelectorAll(".copy").forEach(btn => {
  btn.addEventListener("click", async () => {
    const text = document.getElementById(btn.dataset.copy).textContent;
    try { await navigator.clipboard.writeText(text); } catch { return; }
    btn.textContent = dict().copied;
    btn.classList.add("done");
    setTimeout(() => {
      btn.textContent = dict().copy;
      btn.classList.remove("done");
    }, 1600);
  });
});

applyLang();
