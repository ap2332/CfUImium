# CfUImium

[English](README.md) · **繁體中文（台灣）** · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [العربية](README.ar.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md)

僅限本機的 1.1.10-local.1 版。修改內容 © 2332，由 AI 協助。已停用桌面遙測、託管工作階段和內建雲端登入。

CfUImium 是 Comfy Desktop v1.1.10 的獨立修改版，修改日期為 2026 年 11 月 29 日。
上游著作權 © Comfy Org。上游產品和服務的商標歸各權利人所有。
CfUImium 依 AGPL-3.0-or-later 散布，不提供任何保證。你可以依此授權修改並重新散布。
安裝後的資源目錄含有 `LICENSE.txt` 和 `CfUImium-source.zip`。

## 建置 Windows 安裝程式

使用 Node 22 和 pnpm 10.28.1。請在原始碼目錄中以 PowerShell 執行下列命令。Git 封存檔必須包含此版本的原始碼。如果是從隨附的 ZIP 開始，請將該 ZIP 複製到 `resources/CfUImium-source.zip`，而不要執行 `git archive`。

```powershell
git archive --format=zip -o resources/CfUImium-source.zip HEAD
pnpm install --frozen-lockfile
pnpm run bootstrap
pnpm run build
pnpm exec electron-builder --win --x64 --publish never --config.npmRebuild=false
```

## 上游文件 • Comfy Desktop v1.1.10

<div align="center">

<img src="assets/Comfy_Logo_x512.png" alt="Comfy Desktop" width="128" />

# Comfy Desktop

**在同一個應用程式裡安裝、執行和管理 [ComfyUI](https://github.com/Comfy-Org/ComfyUI)，不用再為相依套件傷腦筋。**

[![發行版本](https://img.shields.io/github/v/release/Comfy-Org/Comfy-Desktop?display_name=tag&style=flat&label=release&color=4f46e5)](https://github.com/Comfy-Org/Comfy-Desktop/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/Comfy-Org/Comfy-Desktop/ci.yml?branch=main&style=flat&label=CI)](https://github.com/Comfy-Org/Comfy-Desktop/actions/workflows/ci.yml)
[![授權](https://img.shields.io/github/license/Comfy-Org/Comfy-Desktop?style=flat&color=blue)](LICENSE.md)
[![星標](https://img.shields.io/github/stars/Comfy-Org/Comfy-Desktop?style=flat&logo=github&color=f5c518)](https://github.com/Comfy-Org/Comfy-Desktop/stargazers)
[![Discord](https://img.shields.io/badge/Discord-comfy.org-5865F2?style=flat&logo=discord&logoColor=white)](https://www.comfy.org/discord)
![支援平台](https://img.shields.io/badge/platforms-Windows%20·%20macOS-555?style=flat)

[**下載**](#download) · [**快速入門**](#getting-started) · [**參與貢獻**](#development) · [**Discord**](https://www.comfy.org/discord)

</div>

---

Comfy Desktop 是 **ComfyUI** 的官方桌面應用程式。ComfyUI 是以節點為基礎的生成式 AI 引擎。Comfy Desktop 會把 ComfyUI 裝在自成一體、已備妥 GPU 支援的環境中，讓你**同時使用多套獨立環境**並保持更新，專心製作工作流程，不必花時間處理 Python、CUDA 和 pip 的問題。

<div align="center">
  
</div>

## 功能

- 🧩 **多套安裝可並存**：可建立任意數量的獨立 ComfyUI 環境，各自使用不同的版本、模型和自訂節點，切換時不會互相衝突。
- 📦 **獨立且備妥 GPU 支援的環境**：每套環境都附有可搬移的 Python、PyTorch 和預先建置的 GPU wheel 套件。安裝時不必擔心 pip／uv 失敗或 CUDA 相容性碰運氣。
- 🔄 **一鍵更新**：就地將 ComfyUI 和自訂節點更新到最新版。不必開終端機、使用 git，或重新下載好幾 GB 的環境。
- 📸 **快照與還原**：備份安裝環境。如果更新或自訂節點造成問題，就能還原。
- 📥 **沿用既有環境**：可直接接管並移轉既有的 ComfyUI 安裝，包括可攜版、用 git 安裝的版本，以及先前的桌面版。
- 🖥️ **跨平台**：支援 Windows、macOS 和 Linux。
- ⬆️ **內建自動更新**：應用程式會自動保持最新。
- 🛠️ **不需要系統版 Git**：內附精簡的 Python 和 `pygit2` 啟動環境，即使是剛設定好的電腦也能複製儲存庫。

<a name="download"></a>

## 下載 

<div align="center">

[![下載 Comfy Desktop](https://img.shields.io/badge/⬇%20Download%20Comfy%20Desktop-Windows%20·%20macOS-4f46e5?style=for-the-badge)](https://dl.todesktop.com/241130tqe9q3y)

**[dl.todesktop.com/241130tqe9q3y](https://dl.todesktop.com/241130tqe9q3y)**：同一個連結會自動偵測你的平台。

</div>

> **第一次使用 ComfyUI？** 下載、安裝並開啟應用程式即可。它會引導你建立第一套環境，不必使用終端機。

**系統需求：**Windows、macOS（Apple 晶片）或 Linux。若要獲得較好的效能，建議使用 NVIDIA／AMD 獨立顯示卡或 Apple 晶片，但並非必要。

<details>
<summary><b>各平台安裝方式</b></summary>

**Windows**：執行 NSIS 安裝程式（`.exe`），然後從「開始」功能表或桌面捷徑開啟。

**macOS**：開啟 `.dmg`，將 **Comfy Desktop** 拖到「應用程式」，再從該資料夾開啟。

**Linux**：若使用 `.deb`（Debian／Ubuntu），請在下載檔案所在的目錄執行：

```bash
sudo apt install ./*.deb
```

AppImage:

```bash
chmod +x ./*.AppImage
./*.AppImage --no-sandbox
```

接著從應用程式選單開啟。

</details>

<a name="getting-started"></a>

## 快速入門 

1. **下載並安裝**上方適用於你作業系統的 Comfy Desktop。
2. **開啟應用程式。**
3. **建立新安裝**：選擇一套獨立且備妥 GPU 支援的環境，Comfy Desktop 會自動下載並設定。若已裝過 ComfyUI，也可以直接匯入。
4. **按下啟動**：應用程式會啟動並開啟 ComfyUI，接著就可以開始建立工作流程。

之後還可以加入更多安裝環境、在可能影響運作的變更前建立快照，並為各套環境分別更新 ComfyUI 或其自訂節點。

<a name="development"></a>

## 開發 

歡迎參與貢獻。此應用程式以 [Electron](https://www.electronjs.org/)、[Vue 3](https://vuejs.org/) 和 [TypeScript](https://www.typescriptlang.org/) 開發，並使用 [electron-vite](https://electron-vite.org/) 建置。

### 先決條件

- [**Node.js**](https://nodejs.org/) v22 LTS 或更新版本
- [**pnpm**](https://pnpm.io/) v10 或更新版本（透過 Corepack 啟用）

```bash
nvm install 22 && nvm use 22   # recommended — https://github.com/nvm-sh/nvm
corepack enable                # enables pnpm (bundled with Node)
```

### 設定

```bash
git clone https://github.com/Comfy-Org/Comfy-Desktop.git
cd Comfy-Desktop
pnpm run init
```

剛複製儲存庫時，只要執行一次 `pnpm run init`。它會執行 `pnpm install`（包括 `postinstall` 與 husky hooks）和 `pnpm run bootstrap`，以建置隨附的啟動用 Python（見下方）。

### 啟動開發模式

```bash
pnpm run dev               # Windows / macOS
./linux-dev.sh             # Linux
```

在 Windows／macOS 上，剛複製儲存庫後，可用 `pnpm run init:dev` 一次完成設定並啟動應用程式。

### 常用指令

| 指令 | 說明 |
| -------------------------------- | --------------------------------------------------------------------- |
| `pnpm run init:dev` | 安裝相依套件、建置啟動用 Python，接著執行 `pnpm run dev` |
| `pnpm run dev` | 以開發模式啟動應用程式 |
| `pnpm test` | 單元測試（[Vitest](https://vitest.dev/)） |
| `pnpm run test:integration` | 整合測試組合 |
| `pnpm run test:e2e` | 端對端測試（[Playwright](https://playwright.dev/)） |
| `pnpm run test:e2e:lifecycle` | 生命週期的 Playwright 測試專案（實際安裝和下載，見 `e2e/README.md`） |
| `pnpm run typecheck` | 型別檢查（node、web、e2e 和整合測試） |
| `pnpm run lint` / `lint:fix` | 靜態程式碼檢查（ESLint） |
| `pnpm run format` | 格式化（Prettier） |
| `pnpm run build:{win,mac,linux}` | 建置本機發行檔，輸出至 `dist/` |

如需測試分類、各類測試的執行方式，或確認新測試應歸在哪一類，請參閱 [`TESTING.md`](TESTING.md)。

### 專案結構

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
<summary><b>啟動用 Python</b>（內建的 Git 後端）</summary>

應用程式在 `bootstrap-python/<platform>/` 隨附最精簡的獨立 Python（約 15–20 MB），內建 `pygit2`。在任何獨立 ComfyUI 環境完成設定之前，它就能提供 git 操作（clone、fetch、ls-remote），因此不必安裝系統版 `git` 也能使用。

| 指令 | 用途 |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm run bootstrap` | 透過 `scripts/build-bootstrap-python.mjs` 在本機建置（不需要系統版 Python）。預設自動偵測平台和處理器架構；要指定其他目標，請傳入 `--platform win-x64\|win-arm64\|mac-arm64\|linux-x64`。 |
| `pnpm run bootstrap:fetch` | 從 [`bootstrap-v3`](https://github.com/Comfy-Org/Comfy-Desktop/releases/tag/bootstrap-v3) 下載預先建置的封存檔（較快）。設定 `GITHUB_TOKEN` 進行驗證。 |

兩個指令都會寫入 `bootstrap-python/{win-x64,win-arm64,mac-arm64,linux-x64}/`（不納入 Git 追蹤）。執行 `pnpm run dev` 或 `pnpm run build:*` 前，該目錄必須存在。`win-arm64` 是原生 Arm 版 Windows 的建置（NVIDIA RTX Spark、Snapdragon X）。在開發模式下，應用程式會選用 `win-<process.arch>`；建立 arm64 安裝程式時，則由 ToDesktop 的 `targetOverrides` 選用。

執行時，主程序依序選用 git 後端（[`src/main/lib/ipc/index.ts`](src/main/lib/ipc/index.ts)）：啟動環境的 pygit2 → 獨立安裝環境的 pygit2 → 系統版 `git`。設定 `COMFY_FORCE_BOOTSTRAP_GIT=1`（或執行 `pnpm run dev:bootstrap`），即可驗證沒有安裝 git 的使用者會使用的內建路徑。

</details>

## 發行

> 正式版透過 CI 中的 [ToDesktop](https://www.todesktop.com/) 建置，不在本機建置。任何維護者都可以發行版本，只需執行一次工作流程並合併一個 PR。

**發行新版本：**

1. 開啟 **[Version Bump](../../actions/workflows/version-bump.yml)** 工作流程，選取 **Run workflow**，然後選擇：
   - **`channel`**：正式發行用 `stable`（標為 **Latest**），預先發行的測試建置用 `rc`。
   - **`bump`**：`patch`、`minor` 或 `major`。
2. 它會開啟 **`chore: bump version to vX.Y.Z`** PR，作者為 **`cloud-code-bot`**，並加上 **`Release`** 標籤。
3. **審查、核准並合併**該 PR。
4. 其餘作業會自動完成：合併時加上 `vX.Y.Z` 標籤，觸發 ToDesktop 建置並將新版發送給桌面版使用者。不必手動加標籤，也沒有要手動發布的草稿。

<details>
<summary><b>建置流程與設定</b></summary>

[`.github/workflows/`](.github/workflows/) 中有三個工作流程：

| 工作流程 | 觸發方式 | 用途 |
| --------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `version-bump.yml` | 手動（**Run workflow**） | 由機器人建立更新版本號的 PR，並加上 `Release` 標籤。 |
| `release-from-pr-label.yml` | `pull_request_target: closed` | 合併加上 `Release` 標籤的 PR 時，標記 `vX.Y.Z` 並派送建置。 |
| `build-release.yml` | 推送 `v*` 標籤 | 執行 `pnpm run build`、上傳 Datadog 原始碼對應檔、執行 `todesktop build`，並發布 GitHub Release（`stable` → Latest，`-rc` → 預先發行版）。 |

步驟 1 的等效 CLI 指令：

```bash
gh workflow run version-bump.yml -f channel=stable -f bump=patch
```

**GitHub Actions 設定：**

- 變數 `APP_ID` 和密鑰 `CLOUD_CODE_BOT_PRIVATE_KEY`：供 `cloud-code-bot` GitHub App 建立更新版本號的 PR，讓維護者不用個人權杖也能發行版本。
- 密鑰 `TODESKTOP_ACCESS_TOKEN`、`TODESKTOP_EMAIL`（ToDesktop CLI）和 `DATADOG_API_KEY`（RUM 原始碼對應檔）。

</details>

## 資料與疑難排解

<details>
<summary><b>資料位置</b></summary>

在 Windows／macOS 上，應用程式會將資料存到 Electron 的標準 `userData` 路徑。開發版與正式版使用**不同**的目錄，因為 Electron 在開發模式下使用 `package.json` 的 `name`（`comfyui-desktop-2`）決定名稱，封裝建置則使用 `productName`（`Comfy Desktop`）：

|                | Windows                       | macOS                                             | Linux                         |
| -------------- | ----------------------------- | ------------------------------------------------- | ----------------------------- |
| **開發版** | `%APPDATA%\comfyui-desktop-2` | `~/Library/Application Support/comfyui-desktop-2` | `~/.config/comfyui-desktop-2` |
| **正式版** | `%APPDATA%\Comfy Desktop` | `~/Library/Application Support/Comfy Desktop` | `~/.config/Comfy Desktop` |

在 Linux 上，應用程式依循 [XDG 基礎目錄規範](https://specifications.freedesktop.org/basedir-spec/latest/) 儲存設定、資料、快取和狀態。預設安裝目錄是 `~/ComfyUI-Installs`。

</details>

<details>
<summary><b>重設／全新安裝</b></summary>

如果手動更新後應用程式無法正常運作，例如樣式消失或下拉選單沒有反應，通常是 Chromium 設定檔過舊。可用 [`scripts/reset-*`](scripts/) 輔助指令清除所有已知位置的資料。指令**會在刪除前詢問**，而且**不會更動** `~/ComfyUI-Installs`。

請先關閉應用程式，再執行：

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

傳入 `--yes`（Windows 使用 `-Yes`）可略過詢問。清除後，請重新安裝最新發行版。由於 `installations.json` 也會被清除，可能需要透過 **「Add existing installation」（新增既有安裝）** 重新加入原本的安裝環境。

</details>

## 參與貢獻

歡迎提交 Issue 或 Pull Request。開啟 PR 前，請在本機執行 `pnpm run typecheck`、`pnpm run lint` 和 `pnpm test`，詳見[開發](#development)。程式碼撰寫慣例請參閱 [`AGENTS.md`](AGENTS.md)。

## 社群

- 💬 **Discord** — [comfy.org/discord](https://www.comfy.org/discord)
- 🌐 **網站**：[comfy.org](https://www.comfy.org)
- 🐛 **問題回報**：[GitHub Issues](https://github.com/Comfy-Org/Comfy-Desktop/issues)
- 🧠 **ComfyUI** — [github.com/Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)
- 📦 **獨立環境**：[ComfyUI-Standalone-Environments](https://github.com/Comfy-Org/ComfyUI-Standalone-Environments)

## 授權

Comfy Desktop 採雙重授權：

- **[GNU Affero 通用公眾授權條款第 3 版或後續版本](LICENSE.md)**：可依 AGPL 的條款免費使用，包括透過網路提供服務時揭露原始碼的義務。
- **商業授權**：可在專有產品或託管服務中使用，不受 AGPL 義務約束。請聯絡 **[licensing@comfy.org](mailto:licensing@comfy.org)**。

例外：[`@comfyorg/comfyui-desktop-bridge-types`](packages/comfyui-desktop-bridge-types) 套件（用於託管前端橋接的 TypeScript 介面）仍採 [MIT 授權](packages/comfyui-desktop-bridge-types/LICENSE)。此例外只適用於該套件，不決定儲存庫其他元件或合併發行版本的授權義務。

© Comfy Org.
