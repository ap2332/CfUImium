# CfUImium

[English](README.md) · [繁體中文（台灣）](README.zh-TW.md) · **简体中文（中国）** · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [العربية](README.ar.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md)

仅限本地的 1.1.10-local.1 版。修改内容 © 2332，由 AI 协助。已停用桌面遥测、托管会话和内置云端登录。

CfUImium 是 Comfy Desktop v1.1.10 的独立修改版，修改日期为 2026 年 11 月 29 日。
上游著作权 © Comfy Org。上游产品和服务的商标归各权利人所有。
CfUImium 按 AGPL-3.0-or-later 分发，不提供任何保证。你可以按该许可证修改和再分发。
安装后的资源目录包含 `LICENSE.txt` 和 `CfUImium-source.zip`。

## 构建 Windows 安装程序

请使用 Node 22 和 pnpm 10.28.1。在源代码目录下使用 PowerShell 执行以下命令。Git 归档必须包含此版本的源代码。如果从附带的 ZIP 开始，请将该 ZIP 复制到 `resources/CfUImium-source.zip`，不要运行 `git archive`。

```powershell
git archive --format=zip -o resources/CfUImium-source.zip HEAD
pnpm install --frozen-lockfile
pnpm run bootstrap
pnpm run build
pnpm exec electron-builder --win --x64 --publish never --config.npmRebuild=false
```

## 上游文档 • Comfy Desktop v1.1.10

<div align="center">

<img src="assets/Comfy_Logo_x512.png" alt="Comfy Desktop" width="128" />

# Comfy Desktop

**在同一个应用程序中安装、运行和管理 [ComfyUI](https://github.com/Comfy-Org/ComfyUI)，不必再为依赖问题发愁。**

[![发行版本](https://img.shields.io/github/v/release/Comfy-Org/Comfy-Desktop?display_name=tag&style=flat&label=release&color=4f46e5)](https://github.com/Comfy-Org/Comfy-Desktop/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/Comfy-Org/Comfy-Desktop/ci.yml?branch=main&style=flat&label=CI)](https://github.com/Comfy-Org/Comfy-Desktop/actions/workflows/ci.yml)
[![许可证](https://img.shields.io/github/license/Comfy-Org/Comfy-Desktop?style=flat&color=blue)](LICENSE.md)
[![星标](https://img.shields.io/github/stars/Comfy-Org/Comfy-Desktop?style=flat&logo=github&color=f5c518)](https://github.com/Comfy-Org/Comfy-Desktop/stargazers)
[![Discord](https://img.shields.io/badge/Discord-comfy.org-5865F2?style=flat&logo=discord&logoColor=white)](https://www.comfy.org/discord)
![支持平台](https://img.shields.io/badge/platforms-Windows%20·%20macOS-555?style=flat)

[**下载**](#download) · [**快速入门**](#getting-started) · [**参与贡献**](#development) · [**Discord**](https://www.comfy.org/discord)

</div>

---

Comfy Desktop 是 **ComfyUI** 的官方桌面应用程序。ComfyUI 是基于节点的生成式 AI 引擎。Comfy Desktop 可把 ComfyUI 安装在独立、预先配置好 GPU 支持的环境中，让你**并行运行多个独立环境**并保持更新。你可以专注于构建工作流，不必花时间解决 Python、CUDA 和 pip 的问题。

<div align="center">
  
</div>

## 功能

- 🧩 **并行运行多个安装环境**：可以创建任意数量的独立 ComfyUI 环境，各自使用不同的版本、模型和自定义节点，切换时互不冲突。
- 📦 **隔离且预先配置好 GPU 支持的环境**：每个安装环境都附带可迁移的 Python，以及预构建的 PyTorch 和 GPU wheel 包。不必担心安装过程中 pip 或 uv 报错，也不用碰运气选 CUDA 版本。
- 🔄 **一键更新**：就地将 ComfyUI 和自定义节点更新到最新版本。不需要使用终端或 Git，也不必重新下载数 GB 的环境。
- 📸 **快照与回滚**：备份安装环境。如果更新或自定义节点导致问题，可以还原环境。
- 📥 **导入现有环境**：可就地接管并迁移现有 ComfyUI 环境，包括便携版、Git 安装版和先前的桌面版。
- 🖥️ **跨平台**：支持 Windows、macOS 和 Linux。
- ⬆️ **内置自动更新**：应用程序会自动保持最新。
- 🛠️ **无需系统 Git**：内置精简的 Python 和 `pygit2` 引导环境，即使是刚配置好的计算机也能克隆仓库。

<a name="download"></a>

## 下载 

<div align="center">

[![下载 Comfy Desktop](https://img.shields.io/badge/⬇%20Download%20Comfy%20Desktop-Windows%20·%20macOS-4f46e5?style=for-the-badge)](https://dl.todesktop.com/241130tqe9q3y)

**[dl.todesktop.com/241130tqe9q3y](https://dl.todesktop.com/241130tqe9q3y)**：同一个链接会自动检测你的平台。

</div>

> **第一次使用 ComfyUI？** 下载、安装并打开应用程序，它会引导你创建第一个环境，无需使用终端。

**系统要求：** Windows、macOS（Apple 芯片）或 Linux。为了获得更好的性能，建议使用 NVIDIA 或 AMD 独立显卡，或者使用 Apple 芯片，但这不是必需的。

<details>
<summary><b>各平台安装方式</b></summary>

**Windows**：运行 NSIS 安装程序（`.exe`），然后从开始菜单或桌面快捷方式启动应用程序。

**macOS**：打开 `.dmg`，将 **Comfy Desktop** 拖入“应用程序”文件夹，再从该文件夹启动。

**Linux**：若使用 `.deb`（Debian／Ubuntu），请在下载文件所在的目录运行：

```bash
sudo apt install ./*.deb
```

AppImage:

```bash
chmod +x ./*.AppImage
./*.AppImage --no-sandbox
```

接着从应用程序菜单打开。

</details>

<a name="getting-started"></a>

## 快速入门 

1. **下载并安装**上方适用于你操作系统的 Comfy Desktop。
2. **打开应用程序。**
3. **创建新的安装环境**：选择独立且支持 GPU 的环境，Comfy Desktop 会自动下载并配置。如果已经装过 ComfyUI，也可以直接导入。
4. **点击启动**：应用程序会启动并打开 ComfyUI，接下来就可以创建工作流。

之后还可以添加更多安装环境、在可能影响运行的更改前创建快照，并为每个环境分别更新 ComfyUI 或其自定义节点。

<a name="development"></a>

## 开发 

欢迎贡献。此应用程序使用 [Electron](https://www.electronjs.org/)、[Vue 3](https://vuejs.org/) 和 [TypeScript](https://www.typescriptlang.org/) 开发，并通过 [electron-vite](https://electron-vite.org/) 构建。

### 先决条件

- [**Node.js**](https://nodejs.org/) v22 LTS 或更新版本
- [**pnpm**](https://pnpm.io/) v10 或更新版本（通过 Corepack 激活）

```bash
nvm install 22 && nvm use 22   # recommended — https://github.com/nvm-sh/nvm
corepack enable                # enables pnpm (bundled with Node)
```

### 设置

```bash
git clone https://github.com/Comfy-Org/Comfy-Desktop.git
cd Comfy-Desktop
pnpm run init
```

刚克隆仓库后只需运行一次 `pnpm run init`。它会执行 `pnpm install`（包括 `postinstall` 和 husky 钩子），并通过 `pnpm run bootstrap` 构建内置的引导用 Python（见下文）。

### 启动开发模式

```bash
pnpm run dev               # Windows / macOS
./linux-dev.sh             # Linux
```

在 Windows/macOS 上，刚克隆仓库后，可用 `pnpm run init:dev` 一次完成配置并启动应用程序。

### 常用命令

| 命令 | 说明 |
| -------------------------------- | --------------------------------------------------------------------- |
| `pnpm run init:dev` | 安装依赖、构建引导用 Python，再运行 `pnpm run dev` |
| `pnpm run dev` | 以开发模式启动应用程序 |
| `pnpm test` | 单元测试（[Vitest](https://vitest.dev/)） |
| `pnpm run test:integration` | 集成测试套件 |
| `pnpm run test:e2e` | 端到端测试（[Playwright](https://playwright.dev/)） |
| `pnpm run test:e2e:lifecycle` | Playwright 生命周期测试项目（执行实际安装和下载，见 `e2e/README.md`） |
| `pnpm run typecheck` | 类型检查（node、web、e2e 和集成测试） |
| `pnpm run lint` / `lint:fix` | 静态代码检查（ESLint） |
| `pnpm run format` | 格式化（Prettier） |
| `pnpm run build:{win,mac,linux}` | 在本地构建分发包，输出到 `dist/` |

如需测试分类、各类测试的运行方式，或确认新测试应归在哪一类，请参阅 [`TESTING.md`](TESTING.md)。

### 项目结构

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
<summary><b>引导用 Python</b>（内置 Git 后端）</summary>

应用在 `bootstrap-python/<platform>/` 目录中附带了集成 `pygit2` 的最小化独立 Python 环境（约 15–20 MB）。它在配置任何独立 ComfyUI 环境之前就能执行 Git 操作（clone、fetch、ls-remote），因此在没有系统 `git` 的计算机上也能运行。

| 命令 | 用途 |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm run bootstrap` | 使用 `scripts/build-bootstrap-python.mjs` 在本地构建（无需系统 Python）。自动检测主机平台和架构；构建其他目标时请传入 `--platform win-x64\|win-arm64\|mac-arm64\|linux-x64`。 |
| `pnpm run bootstrap:fetch` | 从 [`bootstrap-v3`](https://github.com/Comfy-Org/Comfy-Desktop/releases/tag/bootstrap-v3) 发布页下载预构建的归档包（速度更快）。设置 `GITHUB_TOKEN` 以进行身份验证。 |

两个命令都会写入 `bootstrap-python/{win-x64,win-arm64,mac-arm64,linux-x64}/`（不纳入 Git 版本控制）。运行 `pnpm run dev` 或 `pnpm run build:*` 前，该目录必须已存在。`win-arm64` 是 Windows on Arm 的原生构建（NVIDIA RTX Spark、Snapdragon X）。开发模式下应用程序会选用 `win-<process.arch>`；构建 arm64 安装程序时则由 ToDesktop 的 `targetOverrides` 选择。

运行时，主进程按以下优先顺序选用 Git 后端（[`src/main/lib/ipc/index.ts`](src/main/lib/ipc/index.ts)）：引导环境的 pygit2 → 独立安装环境的 pygit2 → 系统 `git`。设置 `COMFY_FORCE_BOOTSTRAP_GIT=1`（或运行 `pnpm run dev:bootstrap`），即可验证为没有安装 Git 的用户提供的内置方案。

</details>

## 发布

> 正式版通过 CI 中的 [ToDesktop](https://www.todesktop.com/) 构建，不在本地构建。任何维护者都可发布版本，只需运行一次工作流并合并一个 PR。

**发布新版本：**

1. 打开 **[Version Bump](../../actions/workflows/version-bump.yml)** 工作流，点击 **Run workflow**，然后选择：
   - **`channel`**：正式发布用 `stable`（标为 **Latest**），测试用的预发布构建用 `rc`。
   - **`bump`**：`patch`、`minor` 或 `major`。
2. 它会打开 **`chore: bump version to vX.Y.Z`** PR，作者为 **`cloud-code-bot`**，并加上 **`Release`** 标签。
3. **审核、批准并合并**该 PR。
4. 后续步骤自动完成：合并后创建 `vX.Y.Z` 标签，触发 ToDesktop 构建并将新版本分发给桌面端用户。无需手动打标签或发布草稿。

<details>
<summary><b>流水线与配置</b></summary>

[`.github/workflows/`](.github/workflows/) 中有三个工作流：

| 工作流 | 触发方式 | 用途 |
| --------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `version-bump.yml` | 手动（**Run workflow**） | 由机器人创建更新版本号的 PR，并加上 `Release` 标签。 |
| `release-from-pr-label.yml` | `pull_request_target: closed` | 合并带有 `Release` 标签的 PR 后，创建 `vX.Y.Z` 标签并触发构建。 |
| `build-release.yml` | 推送 `v*` 标签 | 运行 `pnpm run build`，上传 Datadog 源映射，再运行 `todesktop build`，并发布 GitHub Release（`stable` → Latest，`-rc` → 预发布版）。 |

步骤 1 的等效 CLI 命令：

```bash
gh workflow run version-bump.yml -f channel=stable -f bump=patch
```

**GitHub Actions 配置：**

- 变量 `APP_ID` 和机密 `CLOUD_CODE_BOT_PRIVATE_KEY`：供 GitHub App `cloud-code-bot` 创建版本更新 PR，维护者无需个人令牌即可发布版本。
- 机密 `TODESKTOP_ACCESS_TOKEN`、`TODESKTOP_EMAIL`（ToDesktop CLI）和 `DATADOG_API_KEY`（RUM 源映射）。

</details>

## 数据与故障排查

<details>
<summary><b>数据位置</b></summary>

在 Windows/macOS 上，应用程序的数据保存在 Electron 的标准 `userData` 路径下。开发版与生产版使用**不同**的目录，因为 Electron 在开发模式下根据 `package.json` 的 `name`（`comfyui-desktop-2`）生成目录名，而打包构建则使用 `productName`（`Comfy Desktop`）：

|                | Windows                       | macOS                                             | Linux                         |
| -------------- | ----------------------------- | ------------------------------------------------- | ----------------------------- |
| **开发版** | `%APPDATA%\comfyui-desktop-2` | `~/Library/Application Support/comfyui-desktop-2` | `~/.config/comfyui-desktop-2` |
| **正式版** | `%APPDATA%\Comfy Desktop` | `~/Library/Application Support/Comfy Desktop` | `~/.config/Comfy Desktop` |

在 Linux 上，应用程序遵循 [XDG 基础目录规范](https://specifications.freedesktop.org/basedir-spec/latest/) 保存配置、数据、缓存和状态。默认安装目录是 `~/ComfyUI-Installs`。

</details>

<details>
<summary><b>重置或全新安装</b></summary>

如果手动更新后应用程序无法正常运行，例如样式消失或下拉列表无响应，通常是旧的 Chromium 配置文件所致。可用 [`scripts/reset-*`](scripts/) 脚本清除所有已知存储位置的数据。脚本**会在删除前请你确认**，并且**不会触及** `~/ComfyUI-Installs`。

请先关闭应用程序，再运行：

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

传入 `--yes`（Windows 使用 `-Yes`）可跳过确认。清理后请重新安装最新版本。`installations.json` 也会被删除，因此可能需要通过 **“Add existing installation”（添加现有安装）** 重新添加原有环境。

</details>

## 参与贡献

欢迎提交 Issue 或 Pull Request。打开 PR 前，请在本地运行 `pnpm run typecheck`、`pnpm run lint` 和 `pnpm test`，详见[开发](#development)。编码规范请参阅 [`AGENTS.md`](AGENTS.md)。

## 社区

- 💬 **Discord** — [comfy.org/discord](https://www.comfy.org/discord)
- 🌐 **网站**：[comfy.org](https://www.comfy.org)
- 🐛 **问题反馈**：[GitHub Issues](https://github.com/Comfy-Org/Comfy-Desktop/issues)
- 🧠 **ComfyUI** — [github.com/Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)
- 📦 **独立环境**：[ComfyUI-Standalone-Environments](https://github.com/Comfy-Org/ComfyUI-Standalone-Environments)

## 许可证

Comfy Desktop 采用双重许可：

- **[GNU Affero 通用公共许可证第 3.0 版或更新版本](LICENSE.md)**：可在遵守 AGPL 条款的前提下免费使用，包括通过网络提供使用时公开源代码的义务。
- **商业许可证**：可在专有产品或托管服务中使用，无需承担 AGPL 义务。请联系 **[licensing@comfy.org](mailto:licensing@comfy.org)**。

例外：[`@comfyorg/comfyui-desktop-bridge-types`](packages/comfyui-desktop-bridge-types) 包（用于托管前端桥接的 TypeScript 接口）仍采用 [MIT 许可证](packages/comfyui-desktop-bridge-types/LICENSE)。本例外仅适用于该包，不决定仓库其他组件或组合分发版本的许可义务。

© Comfy Org.
