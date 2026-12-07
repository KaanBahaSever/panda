# Contributing to Panda 🐼

Thanks for your interest in contributing to **Panda**! Bug reports, feature ideas, UI/UX improvements, translations, documentation fixes, and pull requests are all welcome.

## Ways to Contribute

- **Report a bug or request a feature:** Open an issue on [GitHub Issues](https://github.com/KaanBahaSever/panda/issues) with your OS/install method, Panda version, and relevant logs (`System → Logs` or `journalctl -u panda`).
- **Improve the Web Panel UI/UX:** The panel lives in `src/Panda/wwwroot/` as clean, zero-build vanilla HTML, CSS, and JavaScript.
- **Add or refine translations:** Panel and chat translations currently cover **English (`en`)**, **Turkish (`tr`)**, **French (`fr`)**, **German (`de`)**, and **Brazilian Portuguese (`pt-BR`)**.
- **Fix bugs or add backend features:** Backend code is C# on **.NET 10 LTS** (`src/Panda/`).

---

## Local Development Setup

### Prerequisites
- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)
- [Node.js](https://nodejs.org/) (optional, for running the translation check `tests/i18n-check.mjs`)
- `ffmpeg`, `yt-dlp`, and `deno` on `PATH` (only needed if running the live bot locally)

### Clone, Build & Run

```bash
git clone https://github.com/KaanBahaSever/panda.git
cd panda

# Build the project
dotnet build src/Panda

# Run locally (stores config & data in ./data)
dotnet run --project src/Panda
```

### Build a Single-File Release Binary

```bash
bash scripts/build-release.sh linux-x64
# Output: dist/panda-linux-x64.tar.gz
```

---

## Repository Structure

| Path | What lives here |
|---|---|
| `src/Panda/` | C# (.NET 10) backend — TeamSpeak client, audio pipeline, YouTube/Radio sources, REST/SSE API, security |
| `src/Panda/wwwroot/` | Web panel (zero-dependency vanilla HTML, CSS, JS, PWA assets, light/dark theme) |
| `lib/TSLib/` | Patched TSLib TeamSpeak client library with TeamSpeak 6 handshake support (see [`lib/README.md`](lib/README.md)) |
| `scripts/` | Linux one-line installer (`install.sh`) and release packaging (`build-release.sh`) |
| `site/` | Static project website deployed to GitHub Pages (EN/TR, light/dark, zero build step) |
| `docs/` | Screenshots and full documentation ([`docs/GUIDE.md`](docs/GUIDE.md)) |
| `tests/` | Translation checks, chat command scenarios, HTTPS/API/resilience end-to-end tests |

---

## Running Tests

### Fast Check (Works on Any OS)

```bash
# 1. Verify C# builds cleanly & run unit tests
dotnet build src/Panda
dotnet run --project tests/unit/UnitTests.csproj

# 2. Verify all panel & chat translations + UI layout/CSP invariants
node tests/i18n-check.mjs
node tests/ui-check.mjs
```

### Full End-to-End Suite (Linux or Windows + WSL)

Requires a local TeamSpeak 6 test server (see [`tests/README.md`](tests/README.md) for one-time setup):

```bash
tests/run.sh          # translations, chat scenarios, stop time, HTTPS & security checks
tests/run.sh chat 12  # run a single chat scenario
```

---

## Pull Request Guidelines

- **Keep the frontend dependency-free and CSP-safe:** Do not add npm build pipelines, external CDN scripts/fonts, inline `<script>` tags, or inline `style="..."` attributes (`Content-Security-Policy` blocks them).
- **Keep translations in sync:** If you add or rename UI strings in `src/Panda/wwwroot/app.js` or chat commands in `src/Panda/Strings.cs`, update all languages and run `node tests/i18n-check.mjs`.
- **Keep PRs focused:** One feature or fix per PR makes review fast and easy.
- **Security issues:** If you find a vulnerability, please report it privately via GitHub Security Advisories or contact the maintainer directly before opening a public issue.

---

## License

By contributing to Panda, you agree that your contributions will be licensed under the [Open Software License 3.0](LICENSE).
