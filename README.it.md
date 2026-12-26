# CfUImium

[English](README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · **Italiano** · [العربية](README.ar.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md)

Edizione esclusivamente locale 1.1.10-local.1. Modifiche © 2332 con il supporto dell’IA. La telemetria dell’app desktop, le sessioni ospitate e l’accesso integrato al cloud sono disabilitati.

CfUImium è una modifica indipendente di Comfy Desktop v1.1.10, realizzata il 29 novembre 2026.
Copyright del progetto originale: © Comfy Org. I marchi dei suoi prodotti e servizi appartengono ai rispettivi titolari.
CfUImium è distribuito senza garanzie con licenza AGPL-3.0-or-later. Puoi modificarlo e ridistribuirlo nel rispetto di tale licenza.
La directory delle risorse dell’installazione contiene `LICENSE.txt` e `CfUImium-source.zip`.

## Compilare il programma di installazione per Windows

Usa Node 22 e pnpm 10.28.1. Apri PowerShell nella directory del codice sorgente. Esegui i comandi seguenti. L’archivio Git deve contenere il codice sorgente di questa versione. Se usi lo ZIP fornito, copialo in `resources/CfUImium-source.zip`. In questo caso, non eseguire `git archive`.

```powershell
git archive --format=zip -o resources/CfUImium-source.zip HEAD
pnpm install --frozen-lockfile
pnpm run bootstrap
pnpm run build
pnpm exec electron-builder --win --x64 --publish never --config.npmRebuild=false
```

## Documentazione del progetto originale • Comfy Desktop v1.1.10

<div align="center">

<img src="assets/Comfy_Logo_x512.png" alt="Comfy Desktop" width="128" />

# Comfy Desktop

**Installa, avvia e gestisci [ComfyUI](https://github.com/Comfy-Org/ComfyUI) da un’unica applicazione, senza problemi di dipendenze.**

[![Release](https://img.shields.io/github/v/release/Comfy-Org/Comfy-Desktop?display_name=tag&style=flat&label=release&color=4f46e5)](https://github.com/Comfy-Org/Comfy-Desktop/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/Comfy-Org/Comfy-Desktop/ci.yml?branch=main&style=flat&label=CI)](https://github.com/Comfy-Org/Comfy-Desktop/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/Comfy-Org/Comfy-Desktop?style=flat&color=blue)](LICENSE.md)
[![Stars](https://img.shields.io/github/stars/Comfy-Org/Comfy-Desktop?style=flat&logo=github&color=f5c518)](https://github.com/Comfy-Org/Comfy-Desktop/stargazers)
[![Discord](https://img.shields.io/badge/Discord-comfy.org-5865F2?style=flat&logo=discord&logoColor=white)](https://www.comfy.org/discord)
![Platforms](https://img.shields.io/badge/platforms-Windows%20·%20macOS-555?style=flat)

[**Download**](#download) · [**Primi passi**](#getting-started) · [**Contribuire**](#development) · [**Discord**](https://www.comfy.org/discord)

</div>

---

Comfy Desktop è l’applicazione desktop ufficiale di **ComfyUI**, il motore a nodi per l’IA generativa. Installa ComfyUI in un ambiente autonomo predisposto per la GPU, permette di eseguire **più installazioni indipendenti in parallelo** e le mantiene aggiornate. Così puoi creare flussi di lavoro anziché occuparti di Python, CUDA e pip.

<div align="center">
  
</div>

## Funzionalità

- 🧩 **Più installazioni in parallelo**: avvia tutte le installazioni indipendenti di ComfyUI che vuoi, ognuna con la sua versione, i suoi modelli e i suoi nodi personalizzati. Passa da una all’altra senza conflitti.
- 📦 **Ambienti isolati predisposti per la GPU**: ogni installazione include una versione rilocabile di Python, con PyTorch e pacchetti wheel per GPU già compilati. Nessun errore di pip/uv e nessuna incertezza con CUDA durante l’installazione.
- 🔄 **Aggiornamenti con un clic**: aggiorna ComfyUI e i nodi personalizzati alla versione più recente nella stessa installazione, senza terminale, senza Git e senza scaricare nuovamente diversi gigabyte.
- 📸 **Istantanee e ripristino**: salva una copia dell’installazione e ripristinala se un aggiornamento o un nodo personalizzato causa problemi.
- 📥 **Usa l’installazione esistente**: importa e migra sul posto un’installazione di ComfyUI portabile, creata con Git o proveniente da una versione desktop precedente.
- 🖥️ **Multipiattaforma**: Windows, macOS e Linux.
- ⬆️ **Aggiornamenti automatici integrati**: l’app si mantiene aggiornata.
- 🛠️ **Funziona senza Git di sistema**: include un piccolo ambiente di avvio con Python e `pygit2`, che consente di clonare su un computer appena configurato.

<a name="download"></a>

## Download

<div align="center">

[![Download Comfy Desktop](https://img.shields.io/badge/⬇%20Download%20Comfy%20Desktop-Windows%20·%20macOS-4f46e5?style=for-the-badge)](https://dl.todesktop.com/241130tqe9q3y)

**[dl.todesktop.com/241130tqe9q3y](https://dl.todesktop.com/241130tqe9q3y)**: un solo link rileva automaticamente la piattaforma.

</div>

> **È la prima volta che usi ComfyUI?** Scarica, installa e apri l’app. Ti guiderà nella creazione della prima installazione, senza terminale.

**Requisiti:** Windows, macOS (Apple Silicon) o Linux. Per buone prestazioni si consiglia una GPU dedicata (NVIDIA o AMD) oppure Apple Silicon, ma non è obbligatorio.

<details>
<summary><b>Istruzioni di installazione per piattaforma</b></summary>

**Windows**: esegui il programma di installazione NSIS (`.exe`) e avvia l’app dal menu Start o dal collegamento sul desktop.

**macOS**: apri il file `.dmg`, trascina **Comfy Desktop** in Applicazioni e avvialo da lì.

**Linux**: per il pacchetto `.deb` (Debian/Ubuntu), esegui il comando dalla cartella in cui lo hai scaricato:

```bash
sudo apt install ./*.deb
```

AppImage:

```bash
chmod +x ./*.AppImage
./*.AppImage --no-sandbox
```

Poi avvia il programma dal menu delle applicazioni.

</details>

<a name="getting-started"></a>

## Primi passi

1. **Scarica e installa** Comfy Desktop per il tuo sistema operativo (vedi sopra).
2. **Avvia l’app.**
3. **Crea una nuova installazione**: scegli un ambiente autonomo predisposto per la GPU. Comfy Desktop lo scaricherà e configurerà per te. Se hai già installato ComfyUI, puoi invece importarlo.
4. **Avvia ComfyUI**: l’app esegue e apre ComfyUI; puoi subito creare i tuoi flussi di lavoro.

Da qui puoi aggiungere altre installazioni, creare istantanee prima di modifiche rischiose e aggiornare ComfyUI o i suoi nodi personalizzati per singola installazione.

<a name="development"></a>

## Sviluppo

I contributi sono benvenuti. L’app si basa su [Electron](https://www.electronjs.org/), [Vue 3](https://vuejs.org/) e [TypeScript](https://www.typescriptlang.org/) e viene compilata con [electron-vite](https://electron-vite.org/).

### Prerequisiti

- [**Node.js**](https://nodejs.org/) v22 LTS o successivo
- [**pnpm**](https://pnpm.io/) v10 o successivo (tramite Corepack)

```bash
nvm install 22 && nvm use 22   # recommended — https://github.com/nvm-sh/nvm
corepack enable                # enables pnpm (bundled with Node)
```

### Configurazione

```bash
git clone https://github.com/Comfy-Org/Comfy-Desktop.git
cd Comfy-Desktop
pnpm run init
```

`pnpm run init` configura un nuovo clone con un unico comando: esegue `pnpm install` (con gli hook `postinstall` e Husky) e `pnpm run bootstrap` per compilare il Python di avvio incluso (vedi sotto).

### Avvio in modalità sviluppo

```bash
pnpm run dev               # Windows / macOS
./linux-dev.sh             # Linux
```

Su Windows e macOS, configura il nuovo clone e avvia l’app con un unico comando: `pnpm run init:dev`.

### Attività comuni

| Comando | Descrizione |
| -------------------------------- | --------------------------------------------------------------------- |
| `pnpm run init:dev` | Installa le dipendenze, compila il Python di avvio e poi esegue `pnpm run dev`. |
| `pnpm run dev` | Avvia l’app in modalità sviluppo. |
| `pnpm test` | Test unitari ([Vitest](https://vitest.dev/)). |
| `pnpm run test:integration` | Suite dei test di integrazione. |
| `pnpm run test:e2e` | Test end-to-end ([Playwright](https://playwright.dev/)). |
| `pnpm run test:e2e:lifecycle` | Progetto Playwright per il ciclo di vita (installazioni e download reali; vedi `e2e/README.md`). |
| `pnpm run typecheck` | Controlla i tipi (Node, web, E2E e integrazione). |
| `pnpm run lint` / `lint:fix` | Analisi statica (ESLint). |
| `pnpm run format` | Formatta il codice (Prettier). |
| `pnpm run build:{win,mac,linux}` | Genera localmente i pacchetti di distribuzione in `dist/`. |

Consulta [`TESTING.md`](TESTING.md) per le categorie dei test, come eseguirli e dove aggiungerne uno nuovo.

### Struttura del progetto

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
<summary><b>Python di avvio</b> (backend Git incluso)</summary>

L’app include un Python autonomo minimale (circa 15–20 MB) con `pygit2` integrato in `bootstrap-python/<platform>/`. Fornisce le operazioni Git (clone, fetch e ls-remote) prima che venga configurato un ambiente ComfyUI autonomo, così l’app funziona anche senza un comando `git` installato nel sistema.

| Comando | Funzione |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm run bootstrap` | Compila localmente tramite `scripts/build-bootstrap-python.mjs` (non serve Python di sistema). Rileva automaticamente piattaforma e architettura della macchina. Per un’altra destinazione usa `--platform win-x64\|win-arm64\|mac-arm64\|linux-x64`. |
| `pnpm run bootstrap:fetch` | Scarica un archivio precompilato dalla versione [`bootstrap-v3`](https://github.com/Comfy-Org/Comfy-Desktop/releases/tag/bootstrap-v3) (più rapido). Imposta `GITHUB_TOKEN` per autenticarti. |

Entrambi scrivono in `bootstrap-python/{win-x64,win-arm64,mac-arm64,linux-x64}/` (directory ignorata da Git). La directory deve esistere prima di `pnpm run dev` o `pnpm run build:*`. `win-arm64` è la compilazione nativa per Windows su Arm (NVIDIA RTX Spark, Snapdragon X). In sviluppo l’app sceglie `win-<process.arch>`; per il programma d’installazione arm64 lo seleziona `targetOverrides` di ToDesktop.

Durante l’esecuzione, il processo principale sceglie il backend Git in quest’ordine ([`src/main/lib/ipc/index.ts`](src/main/lib/ipc/index.ts)): pygit2 di avvio → pygit2 dell’installazione autonoma → `git` di sistema. Imposta `COMFY_FORCE_BOOTSTRAP_GIT=1` (o esegui `pnpm run dev:bootstrap`) per verificare il percorso incluso per chi non ha Git.

</details>

## Pubblicazione delle versioni

> Le compilazioni di produzione passano per [ToDesktop](https://www.todesktop.com/) nella CI: non si compila nulla in locale. Chiunque si occupi della manutenzione può pubblicare una versione avviando un workflow e integrando una pull request (PR).

**Per pubblicare una versione:**

1. Apri il workflow **[Version Bump](../../actions/workflows/version-bump.yml)** → **Run workflow**, quindi scegli:
   - **`channel`**: `stable` per una versione definitiva (contrassegnata come **Latest**) o `rc` per una versione preliminare di prova.
   - **`bump`**: `patch` / `minor` / `major`.
2. Il workflow apre una PR **`chore: bump version to vX.Y.Z`**, creata da **`cloud-code-bot`** ed etichettata **`Release`**.
3. **Rivedi, approva e integra** la PR.
4. Tutto il resto è automatico: l’integrazione crea il tag `vX.Y.Z`, avvia la compilazione ToDesktop e distribuisce la nuova versione a chi usa Desktop. Non occorre creare il tag a mano né pubblicare una bozza.

<details>
<summary><b>Pipeline e configurazione</b></summary>

Ci sono tre workflow in [`.github/workflows/`](.github/workflows/):

| Workflow | Evento di avvio | Ruolo |
| --------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `version-bump.yml` | Manuale (**Run workflow**) | Il bot apre la PR di aggiornamento della versione e le aggiunge l’etichetta `Release`. |
| `release-from-pr-label.yml` | `pull_request_target: closed` | All’integrazione di una PR con etichetta `Release`, crea il tag `vX.Y.Z` e avvia la compilazione. |
| `build-release.yml` | Push di un tag `v*` | Esegue `pnpm run build`, carica le mappe dei sorgenti su Datadog, esegue `todesktop build` e pubblica la versione su GitHub (`stable` → Latest, `-rc` → versione preliminare). |

Equivalente del passaggio 1 da riga di comando:

```bash
gh workflow run version-bump.yml -f channel=stable -f bump=patch
```

**Configurazione di GitHub Actions:**

- Variabile `APP_ID` e segreto `CLOUD_CODE_BOT_PRIVATE_KEY` per l’app GitHub `cloud-code-bot`, che apre la PR di aggiornamento della versione. Chi si occupa della manutenzione può così pubblicare senza un token personale.
- Segreti `TODESKTOP_ACCESS_TOKEN`, `TODESKTOP_EMAIL` (CLI ToDesktop) e `DATADOG_API_KEY` (mappe dei sorgenti RUM).

</details>

## Dati e risoluzione dei problemi

<details>
<summary><b>Percorsi dei dati</b></summary>

Su Windows e macOS, i dati dell’app risiedono nel percorso Electron standard `userData`. Sviluppo e produzione usano directory **separate**: da `package.json`, Electron ricava il nome da `name` (`comfyui-desktop-2`) in sviluppo e da `productName` (`Comfy Desktop`) nei pacchetti:

| | Windows | macOS | Linux |
| -------------- | ----------------------------- | ------------------------------------------------- | ----------------------------- |
| **Sviluppo** | `%APPDATA%\comfyui-desktop-2` | `~/Library/Application Support/comfyui-desktop-2` | `~/.config/comfyui-desktop-2` |
| **Produzione** | `%APPDATA%\Comfy Desktop` | `~/Library/Application Support/Comfy Desktop` | `~/.config/Comfy Desktop` |

Su Linux l’app segue la [specifica XDG delle directory di base](https://specifications.freedesktop.org/basedir-spec/latest/) per configurazione, dati, cache e stato. La directory di installazione predefinita è `~/ComfyUI-Installs`.

</details>

<details>
<summary><b>Ripristino o installazione pulita</b></summary>

Se dopo un aggiornamento manuale mancano gli stili o i menu a tendina non rispondono, la causa è di solito un profilo Chromium obsoleto. Gli script [`scripts/reset-*`](scripts/) svuotano tutte le posizioni dati note. **Chiedono conferma prima di eliminare** e **non modificano** `~/ComfyUI-Installs`.

Chiudi l’app, poi esegui:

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

Usa `--yes` (o `-Yes` su Windows) per saltare la richiesta di conferma. Dopo la pulizia, reinstalla l’ultima versione. Potrebbe essere necessario aggiungere di nuovo le installazioni con **«Add existing installation»**, perché viene eliminato anche `installations.json`.

</details>

## Contribuire

Segnalazioni e pull request sono benvenute. Prima di aprire una PR, esegui localmente `pnpm run typecheck`, `pnpm run lint` e `pnpm test` (vedi [Sviluppo](#development)). Per le convenzioni di codice, consulta [`AGENTS.md`](AGENTS.md).

## Comunità

- 💬 **Discord** — [comfy.org/discord](https://www.comfy.org/discord)
- 🌐 **Sito web**: [comfy.org](https://www.comfy.org)
- 🐛 **Segnalazioni**: [GitHub Issues](https://github.com/Comfy-Org/Comfy-Desktop/issues)
- 🧠 **ComfyUI**: [github.com/Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)
- 📦 **Ambienti autonomi**: [ComfyUI-Standalone-Environments](https://github.com/Comfy-Org/ComfyUI-Standalone-Environments)

## Licenza

Comfy Desktop è disponibile con due licenze:

- **[GNU Affero General Public License v3.0 o successiva](LICENSE.md)**: utilizzo gratuito secondo i termini dell’AGPL, compreso l’obbligo di rendere disponibile il codice sorgente in caso di uso in rete.
- **Licenza commerciale**: per usare il software in prodotti proprietari o servizi in hosting senza gli obblighi dell’AGPL. Contatto: **[licensing@comfy.org](mailto:licensing@comfy.org)**.

Eccezione: il pacchetto [`@comfyorg/comfyui-desktop-bridge-types`](packages/comfyui-desktop-bridge-types), l’interfaccia TypeScript del bridge verso il frontend ospitato, resta distribuito con [licenza MIT](packages/comfyui-desktop-bridge-types/LICENSE). Questa eccezione riguarda soltanto quel pacchetto e non determina gli obblighi di licenza degli altri componenti del repository né delle distribuzioni combinate.

© Comfy Org.
