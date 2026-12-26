# CfUImium

[English](README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · **Deutsch** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [العربية](README.ar.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md)

Rein lokale Ausgabe 1.1.10-local.1. Änderungen © 2332 mit Unterstützung von KI. Desktop-Telemetrie, gehostete Sitzungen und die integrierte Cloud-Anmeldung sind deaktiviert.

CfUImium ist eine unabhängige Abwandlung von Comfy Desktop v1.1.10. Sie wurde am 29. November 2026 geändert.
Urheberrecht am Originalprojekt: © Comfy Org. Die Produkt- und Dienstleistungsmarken des Originalprojekts gehören ihren jeweiligen Inhabern.
CfUImium wird unter AGPL-3.0-or-later ohne Gewährleistung verbreitet. Du darfst es gemäß dieser Lizenz ändern und weitergeben.
Das installierte Ressourcenverzeichnis enthält `LICENSE.txt` und `CfUImium-source.zip`.

## Windows-Installationsprogramm erstellen

Verwende Node 22 und pnpm 10.28.1. Öffne PowerShell im Quellcodeverzeichnis. Führe die folgenden Befehle aus. Das Git-Archiv muss den Quellcode dieser Version enthalten. Wenn du die bereitgestellte ZIP-Datei verwendest, kopiere sie nach `resources/CfUImium-source.zip`. Führe in diesem Fall `git archive` nicht aus.

```powershell
git archive --format=zip -o resources/CfUImium-source.zip HEAD
pnpm install --frozen-lockfile
pnpm run bootstrap
pnpm run build
pnpm exec electron-builder --win --x64 --publish never --config.npmRebuild=false
```

## Dokumentation des Originalprojekts • Comfy Desktop v1.1.10

<div align="center">

<img src="assets/Comfy_Logo_x512.png" alt="Comfy Desktop" width="128" />

# Comfy Desktop

**[ComfyUI](https://github.com/Comfy-Org/ComfyUI) installieren, starten und verwalten, alles in einer App und ohne Ärger mit Abhängigkeiten.**

[![Release](https://img.shields.io/github/v/release/Comfy-Org/Comfy-Desktop?display_name=tag&style=flat&label=release&color=4f46e5)](https://github.com/Comfy-Org/Comfy-Desktop/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/Comfy-Org/Comfy-Desktop/ci.yml?branch=main&style=flat&label=CI)](https://github.com/Comfy-Org/Comfy-Desktop/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/Comfy-Org/Comfy-Desktop?style=flat&color=blue)](LICENSE.md)
[![Stars](https://img.shields.io/github/stars/Comfy-Org/Comfy-Desktop?style=flat&logo=github&color=f5c518)](https://github.com/Comfy-Org/Comfy-Desktop/stargazers)
[![Discord](https://img.shields.io/badge/Discord-comfy.org-5865F2?style=flat&logo=discord&logoColor=white)](https://www.comfy.org/discord)
![Platforms](https://img.shields.io/badge/platforms-Windows%20·%20macOS-555?style=flat)

[**Download**](#download) · [**Erste Schritte**](#getting-started) · [**Mitwirken**](#development) · [**Discord**](https://www.comfy.org/discord)

</div>

---

Comfy Desktop ist die offizielle Desktopanwendung für **ComfyUI**, die knotenbasierte Engine für generative KI. Sie installiert ComfyUI in einer eigenständigen, GPU-fähigen Umgebung, kann **mehrere unabhängige Installationen parallel** ausführen und hält sie auf dem neuesten Stand. So kannst du Workflows erstellen, statt dich mit Python, CUDA und pip herumzuschlagen.

<div align="center">
  
</div>

## Funktionen

- 🧩 **Mehrere parallele Installationen**: Betreibe beliebig viele unabhängige ComfyUI-Installationen mit jeweils eigener Version, eigenen Modellen und eigenen benutzerdefinierten Knoten. Wechsle konfliktfrei zwischen ihnen.
- 📦 **Isolierte, GPU-fähige Umgebungen**: Jede Installation enthält eine verschiebbare Python-Umgebung mit PyTorch und vorkompilierten GPU-Wheels. Keine pip/uv-Fehler und kein Rätselraten um CUDA bei der Installation.
- 🔄 **Updates mit einem Klick**: Aktualisiere ComfyUI und benutzerdefinierte Knoten direkt in ihrer Installation. Kein Terminal, kein Git und kein erneuter Download der mehrere Gigabyte großen Umgebung.
- 📸 **Snapshots und Wiederherstellung**: Sichere eine Installation und stelle sie wieder her, wenn ein Update oder ein benutzerdefinierter Knoten Probleme verursacht.
- 📥 **Bestehende Installation übernehmen**: Binde vorhandene ComfyUI-Installationen direkt am bestehenden Speicherort ein und migriere sie, ob portabel, über Git eingerichtet oder aus einer früheren Desktopinstallation.
- 🖥️ **Plattformübergreifend**: Windows, macOS und Linux.
- ⬆️ **Integrierte automatische Updates**: Die Anwendung hält sich selbst auf dem neuesten Stand.
- 🛠️ **Funktioniert ohne systemweites Git**: Eine kleine Bootstrap-Umgebung mit Python und `pygit2` ermöglicht das Klonen auf einem frisch eingerichteten Rechner.

<a name="download"></a>

## Download

<div align="center">

[![Download Comfy Desktop](https://img.shields.io/badge/⬇%20Download%20Comfy%20Desktop-Windows%20·%20macOS-4f46e5?style=for-the-badge)](https://dl.todesktop.com/241130tqe9q3y)

**[dl.todesktop.com/241130tqe9q3y](https://dl.todesktop.com/241130tqe9q3y)**: Ein Link erkennt deine Plattform automatisch.

</div>

> **Neu bei ComfyUI?** Lade die App herunter, installiere und öffne sie. Sie führt dich durch das Einrichten deiner ersten Installation. Dafür brauchst du kein Terminal.

**Voraussetzungen:** Windows, macOS (Apple Silicon) oder Linux. Für gute Leistung wird eine dedizierte GPU (NVIDIA oder AMD) oder Apple Silicon empfohlen, ist aber nicht zwingend erforderlich.

<details>
<summary><b>Installationsanleitung nach Plattform</b></summary>

**Windows**: Führe das NSIS-Installationsprogramm (`.exe`) aus und starte die Anwendung über das Startmenü oder die Desktopverknüpfung.

**macOS**: Öffne die `.dmg`-Datei, ziehe **Comfy Desktop** in den Ordner „Programme“ und starte die Anwendung von dort aus.

**Linux**: Führe für das `.deb`-Paket (Debian/Ubuntu) im Downloadverzeichnis Folgendes aus:

```bash
sudo apt install ./*.deb
```

AppImage:

```bash
chmod +x ./*.AppImage
./*.AppImage --no-sandbox
```

Starte die Anwendung anschließend über dein Anwendungsmenü.

</details>

<a name="getting-started"></a>

## Erste Schritte

1. **Lade Comfy Desktop herunter und installiere es** für dein Betriebssystem (siehe oben).
2. **Starte die Anwendung.**
3. **Erstelle eine neue Installation**: Wähle eine eigenständige, GPU-fähige Umgebung. Comfy Desktop lädt sie herunter und richtet sie ein. Wenn du bereits eine ComfyUI-Installation hast, kannst du sie stattdessen importieren.
4. **Starte ComfyUI**: Die App führt ComfyUI aus und öffnet es, damit du sofort Workflows erstellen kannst.

Danach kannst du weitere Installationen hinzufügen, vor riskanten Änderungen Snapshots erstellen und ComfyUI oder benutzerdefinierte Knoten je Installation aktualisieren.

<a name="development"></a>

## Entwicklung

Beiträge sind willkommen. Die App basiert auf [Electron](https://www.electronjs.org/), [Vue 3](https://vuejs.org/) und [TypeScript](https://www.typescriptlang.org/) und wird mit [electron-vite](https://electron-vite.org/) gebaut.

### Voraussetzungen

- [**Node.js**](https://nodejs.org/) ab v22 LTS
- [**pnpm**](https://pnpm.io/) ab v10 (über Corepack)

```bash
nvm install 22 && nvm use 22   # recommended — https://github.com/nvm-sh/nvm
corepack enable                # enables pnpm (bundled with Node)
```

### Einrichtung

```bash
git clone https://github.com/Comfy-Org/Comfy-Desktop.git
cd Comfy-Desktop
pnpm run init
```

`pnpm run init` richtet einen frischen Klon in einem Schritt ein: Es führt `pnpm install` (mit den `postinstall`- und Husky-Hooks) und `pnpm run bootstrap` aus, um das mitgelieferte Bootstrap-Python zu bauen (siehe unten).

### Im Entwicklungsmodus starten

```bash
pnpm run dev               # Windows / macOS
./linux-dev.sh             # Linux
```

Unter Windows und macOS kannst du einen frischen Klon einrichten und die Anwendung mit einem Befehl starten: `pnpm run init:dev`.

### Häufige Aufgaben

| Befehl | Beschreibung |
| -------------------------------- | --------------------------------------------------------------------- |
| `pnpm run init:dev` | Abhängigkeiten installieren, Bootstrap-Python bauen und dann `pnpm run dev` ausführen. |
| `pnpm run dev` | Die App im Entwicklungsmodus starten. |
| `pnpm test` | Unit-Tests ([Vitest](https://vitest.dev/)). |
| `pnpm run test:integration` | Integrationssuite. |
| `pnpm run test:e2e` | End-to-End-Tests ([Playwright](https://playwright.dev/)). |
| `pnpm run test:e2e:lifecycle` | Playwright-Lebenszyklusprojekt (echte Installationen und Downloads; siehe `e2e/README.md`). |
| `pnpm run typecheck` | Typprüfung für Node, Web, E2E und Integration. |
| `pnpm run lint` / `lint:fix` | Lint-Prüfung (ESLint). |
| `pnpm run format` | Formatieren (Prettier). |
| `pnpm run build:{win,mac,linux}` | Lokale Distributionspakete unter `dist/` erstellen. |

Die Testkategorien, ihre Ausführung und die Zuordnung neuer Tests findest du in [`TESTING.md`](TESTING.md).

### Projektstruktur

```
src/
  main/          # Electron main process (TypeScript)
    sources/     # Install-method plugins (standalone, portable, git, …)
    lib/         # Shared main-process logic + IPC
  preload/       # Context-bridge preload scripts
  renderer/src/  # Vue 3 renderer (components, composables, stores, views)
  types/         # Shared IPC types (single source of truth)
locales/         # i18n translations
```

<details>
<summary><b>Bootstrap-Python</b> (mitgeliefertes Git-Backend)</summary>

Die App enthält unter `bootstrap-python/<platform>/` ein minimales, eigenständiges Python (ca. 15–20 MB) mit integriertem `pygit2`. Es stellt Git-Operationen (clone, fetch, ls-remote) bereit, bevor eine eigenständige ComfyUI-Umgebung eingerichtet ist. Dadurch läuft die App auf Rechnern ohne systemweites `git`.

| Befehl | Funktion |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm run bootstrap` | Baut lokal über `scripts/build-bootstrap-python.mjs` (kein systemweites Python nötig). Plattform und Architektur des Hosts werden automatisch erkannt. Für ein anderes Ziel verwende `--platform win-x64\|win-arm64\|mac-arm64\|linux-x64`. |
| `pnpm run bootstrap:fetch` | Lädt schneller ein vorgefertigtes Archiv aus dem Release [`bootstrap-v3`](https://github.com/Comfy-Org/Comfy-Desktop/releases/tag/bootstrap-v3) herunter. Setze `GITHUB_TOKEN` zur Authentifizierung. |

Beides schreibt nach `bootstrap-python/{win-x64,win-arm64,mac-arm64,linux-x64}/` (von Git ignoriert). Das Verzeichnis muss vor `pnpm run dev` oder `pnpm run build:*` vorhanden sein. `win-arm64` ist der native Build für Windows auf Arm (NVIDIA RTX Spark, Snapdragon X). Im Entwicklungsmodus wählt die App `win-<process.arch>`; für das arm64-Installationsprogramm übernimmt dies ToDesktops `targetOverrides`.

Zur Laufzeit wählt der Hauptprozess das Git-Backend in dieser Reihenfolge ([`src/main/lib/ipc/index.ts`](src/main/lib/ipc/index.ts)): Bootstrap-pygit2 → pygit2 der eigenständigen Installation → systemweites `git`. Setze `COMFY_FORCE_BOOTSTRAP_GIT=1` (oder verwende `pnpm run dev:bootstrap`), um den mitgelieferten Pfad für Benutzer ohne Git zu überprüfen.

</details>

## Releases veröffentlichen

> Produktions-Builds laufen in CI über [ToDesktop](https://www.todesktop.com/); nichts wird lokal gebaut. Alle Maintainer können mit einem Workflow-Lauf und dem Zusammenführen eines Pull Requests (PR) ein Release veröffentlichen.

**So veröffentlichst du ein Release:**

1. Öffne den Workflow **[Version Bump](../../actions/workflows/version-bump.yml)**, wähle **Run workflow** und dann:
   - **`channel`**: `stable` für ein reguläres Release (als **Latest** markiert) oder `rc` für einen Vorab-Build zum Testen.
   - **`bump`**: `patch` / `minor` / `major`.
2. Der Workflow öffnet einen PR namens **`chore: bump version to vX.Y.Z`** von **`cloud-code-bot`** mit dem Label **`Release`**.
3. **Prüfe den PR, genehmige ihn und führe ihn zusammen.**
4. Der Rest läuft automatisch: Das Zusammenführen erstellt das Tag `vX.Y.Z`, löst den ToDesktop-Build aus und verteilt die neue Version an Desktopbenutzer. Du musst weder ein Tag setzen noch einen Entwurf veröffentlichen.

<details>
<summary><b>Pipeline und Konfiguration</b></summary>

Drei Workflows unter [`.github/workflows/`](.github/workflows/):

| Workflow | Auslöser | Aufgabe |
| --------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `version-bump.yml` | Manuell (**Run workflow**) | Der Bot öffnet den PR zur Versionsanhebung und markiert ihn mit `Release`. |
| `release-from-pr-label.yml` | `pull_request_target: closed` | Beim Zusammenführen eines PR mit Label `Release` wird `vX.Y.Z` getaggt und der Build gestartet. |
| `build-release.yml` | Push eines `v*`-Tags | Führt `pnpm run build` aus, lädt Sourcemaps zu Datadog hoch, führt `todesktop build` aus und veröffentlicht das GitHub-Release (`stable` → Latest, `-rc` → Vorabversion). |

Schritt 1 auf der Kommandozeile:

```bash
gh workflow run version-bump.yml -f channel=stable -f bump=patch
```

**Konfiguration von GitHub Actions:**

- Variable `APP_ID` und Secret `CLOUD_CODE_BOT_PRIVATE_KEY` für die GitHub-App `cloud-code-bot`, die den PR zur Versionsanhebung öffnet. So können alle Maintainer Releases ohne persönliches Token veröffentlichen.
- Secrets `TODESKTOP_ACCESS_TOKEN`, `TODESKTOP_EMAIL` (ToDesktop CLI) und `DATADOG_API_KEY` (RUM-Sourcemaps).

</details>

## Daten und Fehlerbehebung

<details>
<summary><b>Speicherorte der Daten</b></summary>

Unter Windows und macOS liegen die Anwendungsdaten im standardmäßigen Electron-Pfad `userData`. Entwicklung und Produktion nutzen **getrennte** Verzeichnisse: Electron verwendet aus `package.json` in der Entwicklung `name` (`comfyui-desktop-2`), in paketierten Builds dagegen `productName` (`Comfy Desktop`):

| | Windows | macOS | Linux |
| -------------- | ----------------------------- | ------------------------------------------------- | ----------------------------- |
| **Entwicklung** | `%APPDATA%\comfyui-desktop-2` | `~/Library/Application Support/comfyui-desktop-2` | `~/.config/comfyui-desktop-2` |
| **Produktion** | `%APPDATA%\Comfy Desktop` | `~/Library/Application Support/Comfy Desktop` | `~/.config/Comfy Desktop` |

Unter Linux befolgt die App für Konfiguration, Daten, Cache und Zustand die [XDG Base Directory Specification](https://specifications.freedesktop.org/basedir-spec/latest/). Das Standardinstallationsverzeichnis ist `~/ComfyUI-Installs`.

</details>

<details>
<summary><b>Zurücksetzen oder sauber neu installieren</b></summary>

Wenn nach einem manuellen Update Formatierungen fehlen oder Auswahlmenüs nicht mehr reagieren, liegt das meist an einem veralteten Chromium-Profil. Die Hilfsskripte [`scripts/reset-*`](scripts/) leeren alle bekannten Datenspeicherorte. Sie **fragen vor dem Löschen nach** und **lassen `~/ComfyUI-Installs` unverändert**.

Beende zuerst die App und führe dann Folgendes aus:

```powershell
# Windows (PowerShell)
iwr -useb https://raw.githubusercontent.com/Comfy-Org/Comfy-Desktop/main/scripts/reset-windows.ps1 -OutFile reset-windows.ps1
powershell -ExecutionPolicy Bypass -File .\reset-windows.ps1
```

```sh
# macOS
curl -fsSLO https://raw.githubusercontent.com/Comfy-Org/Comfy-Desktop/main/scripts/reset-mac.sh && bash reset-mac.sh
# Linux
curl -fsSLO https://raw.githubusercontent.com/Comfy-Org/Comfy-Desktop/main/scripts/reset-linux.sh && bash reset-linux.sh
```

Verwende `--yes` (oder `-Yes` unter Windows), um die Nachfrage zu überspringen. Installiere nach der Bereinigung das neueste Release. Installationen müssen gegebenenfalls über **„Add existing installation“** erneut hinzugefügt werden, weil auch `installations.json` gelöscht wird.

</details>

## Mitwirken

Issues und Pull Requests sind willkommen. Führe vor dem Öffnen eines PR lokal `pnpm run typecheck`, `pnpm run lint` und `pnpm test` aus (siehe [Entwicklung](#development)). Die Regeln für den Code stehen in [`AGENTS.md`](AGENTS.md).

## Community

- 💬 **Discord** — [comfy.org/discord](https://www.comfy.org/discord)
- 🌐 **Website**: [comfy.org](https://www.comfy.org)
- 🐛 **Fehlermeldungen**: [GitHub Issues](https://github.com/Comfy-Org/Comfy-Desktop/issues)
- 🧠 **ComfyUI**: [github.com/Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)
- 📦 **Eigenständige Umgebungen**: [ComfyUI-Standalone-Environments](https://github.com/Comfy-Org/ComfyUI-Standalone-Environments)

## Lizenz

Comfy Desktop ist doppelt lizenziert:

- **[GNU Affero General Public License v3.0 oder neuer](LICENSE.md)**: kostenlose Nutzung unter den Bedingungen der AGPL, einschließlich der Pflicht zur Offenlegung des Quellcodes bei Netzwerknutzung.
- **Kommerzielle Lizenz**: für proprietäre Produkte oder gehostete Dienste ohne AGPL-Pflichten. Kontakt: **[licensing@comfy.org](mailto:licensing@comfy.org)**.

Ausnahme: Das Paket [`@comfyorg/comfyui-desktop-bridge-types`](packages/comfyui-desktop-bridge-types), die TypeScript-Schnittstelle für die Bridge zum gehosteten Frontend, bleibt unter der [MIT-Lizenz](packages/comfyui-desktop-bridge-types/LICENSE) lizenziert. Diese Ausnahme gilt nur für dieses Paket und bestimmt nicht die Lizenzpflichten anderer Repository-Komponenten oder kombinierter Distributionen.

© Comfy Org.
