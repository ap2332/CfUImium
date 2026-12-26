# CfUImium

[English](README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · **日本語** · [한국어](README.ko.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [العربية](README.ar.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md)

ローカル専用版 1.1.10-local.1。変更部分 © 2332（AI を使用）。デスクトップのテレメトリー、ホスト型セッション、組み込みのクラウドサインインを無効にしています。

CfUImium は Comfy Desktop v1.1.10 を独立して改変したものです。改変日：2026 年 11 月 29 日。
上流の著作権は Comfy Org に帰属します。上流の製品およびサービスの商標は、それぞれの権利者に帰属します。
CfUImium は AGPL-3.0-or-later に基づき、無保証で配布されます。このライセンスに従って改変や再配布ができます。
インストール先のリソースディレクトリには `LICENSE.txt` と `CfUImium-source.zip` が含まれます。

## Windows 用インストーラーをビルドする

Node 22 と pnpm 10.28.1 を使用してください。ソースディレクトリで PowerShell を開きます。以下のコマンドを実行してください。Git アーカイブには、このバージョンのソースコードが必要です。提供された ZIP を使う場合は、その ZIP を `resources/CfUImium-source.zip` にコピーしてください。この場合、`git archive` は実行しないでください。

```powershell
git archive --format=zip -o resources/CfUImium-source.zip HEAD
pnpm install --frozen-lockfile
pnpm run bootstrap
pnpm run build
pnpm exec electron-builder --win --x64 --publish never --config.npmRebuild=false
```

## 上流のドキュメント • Comfy Desktop v1.1.10

<div align="center">

<img src="assets/Comfy_Logo_x512.png" alt="Comfy Desktop" width="128" />

# Comfy Desktop

**一つのアプリで [ComfyUI](https://github.com/Comfy-Org/ComfyUI) のインストール、実行、管理ができ、依存関係の設定に悩まずに済みます。**

[![リリース](https://img.shields.io/github/v/release/Comfy-Org/Comfy-Desktop?display_name=tag&style=flat&label=release&color=4f46e5)](https://github.com/Comfy-Org/Comfy-Desktop/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/Comfy-Org/Comfy-Desktop/ci.yml?branch=main&style=flat&label=CI)](https://github.com/Comfy-Org/Comfy-Desktop/actions/workflows/ci.yml)
[![ライセンス](https://img.shields.io/github/license/Comfy-Org/Comfy-Desktop?style=flat&color=blue)](LICENSE.md)
[![スター](https://img.shields.io/github/stars/Comfy-Org/Comfy-Desktop?style=flat&logo=github&color=f5c518)](https://github.com/Comfy-Org/Comfy-Desktop/stargazers)
[![Discord](https://img.shields.io/badge/Discord-comfy.org-5865F2?style=flat&logo=discord&logoColor=white)](https://www.comfy.org/discord)
![対応プラットフォーム](https://img.shields.io/badge/platforms-Windows%20·%20macOS-555?style=flat)

[**ダウンロード**](#download) · [**はじめに**](#getting-started) · [**開発への参加**](#development) · [**Discord**](https://www.comfy.org/discord)

</div>

---

Comfy Desktop は、ノードベースの生成 AI エンジン **ComfyUI** の公式デスクトップアプリです。GPU に対応した自己完結型の環境へ ComfyUI をインストールし、**複数の独立した環境を並行して運用**できます。環境を最新に保つ機能も備えているため、Python、CUDA、pip の設定ではなくワークフローの作成に集中できます。

<div align="center">
  
</div>

## 機能

- 🧩 **複数環境を並行運用**：独立した ComfyUI 環境を必要なだけ作成できます。それぞれで異なるバージョン、モデル、カスタムノードを使い、競合なく切り替えられます。
- 📦 **分離された GPU 対応環境**：各環境には移設可能な Python と、ビルド済みの PyTorch および GPU 向け wheel が含まれます。インストール時に pip や uv のエラー、CUDA の組み合わせに悩む必要がありません。
- 🔄 **ワンクリック更新**：ComfyUI とカスタムノードを、その場で最新版に更新できます。ターミナルや Git は不要で、数 GB の環境をダウンロードし直す必要もありません。
- 📸 **スナップショットとロールバック**：環境をバックアップし、更新やカスタムノードで問題が発生したら復元できます。
- 📥 **既存環境の取り込み**：ポータブル版、Git 版、旧デスクトップ版の ComfyUI 環境をそのまま取り込み、移行できます。
- 🖥️ **マルチプラットフォーム**：Windows、macOS、Linux に対応します。
- ⬆️ **自動更新を内蔵**：アプリ本体を最新に保ちます。
- 🛠️ **システム Git 不要**：小型の Python と `pygit2` を同梱しているため、Git をインストールしていない環境でもクローンできます。

<a name="download"></a>

## ダウンロード

<div align="center">

[![Comfy Desktop をダウンロード](https://img.shields.io/badge/⬇%20Download%20Comfy%20Desktop-Windows%20·%20macOS-4f46e5?style=for-the-badge)](https://dl.todesktop.com/241130tqe9q3y)

**[dl.todesktop.com/241130tqe9q3y](https://dl.todesktop.com/241130tqe9q3y)**：このリンクがプラットフォームを自動で判別します。

</div>

> **ComfyUI を初めて使う方へ**：アプリをダウンロードしてインストールし、起動してください。最初の環境の作成手順が表示されます。ターミナルは不要です。

**動作要件：** Windows、macOS（Apple Silicon）、または Linux。快適な動作には専用 GPU（NVIDIA / AMD）または Apple Silicon を推奨しますが、必須ではありません。

<details>
<summary><b>プラットフォーム別のインストール手順</b></summary>

**Windows**：NSIS インストーラー（`.exe`）を実行し、スタートメニューまたはデスクトップのショートカットから起動します。

**macOS**：`.dmg` を開き、**Comfy Desktop** を「アプリケーション」にドラッグして、そこから起動します。

**Linux**：`.deb`（Debian/Ubuntu）の場合は、ダウンロードしたディレクトリで次を実行します。

```bash
sudo apt install ./*.deb
```

AppImage の場合：

```bash
chmod +x ./*.AppImage
./*.AppImage --no-sandbox
```

その後、アプリケーションメニューから起動します。

</details>

<a name="getting-started"></a>

## はじめに

1. お使いの OS 向けの Comfy Desktop を上のリンクから **ダウンロードしてインストール**します。
2. **アプリを起動**します。
3. **新しい環境を作成**します。スタンドアロンの GPU 対応環境を選ぶと、Comfy Desktop がダウンロードしてセットアップします。既存の ComfyUI 環境を使う場合は、代わりにインポートしてください。
4. **起動をクリック**します。アプリが ComfyUI を起動して開き、すぐにワークフローを作成できます。

必要に応じて環境を追加し、問題が起きそうな変更の前にスナップショットを作成できます。ComfyUI とカスタムノードの更新は環境ごとに行えます。

<a name="development"></a>

## 開発

コントリビューションを歓迎します。アプリは [Electron](https://www.electronjs.org/)、[Vue 3](https://vuejs.org/)、[TypeScript](https://www.typescriptlang.org/) を使い、[electron-vite](https://electron-vite.org/) でビルドしています。

### 前提条件

- [**Node.js**](https://nodejs.org/) v22 LTS 以降
- [**pnpm**](https://pnpm.io/) v10 以降（Corepack 経由）

```bash
nvm install 22 && nvm use 22   # recommended — https://github.com/nvm-sh/nvm
corepack enable                # enables pnpm (bundled with Node)
```

### セットアップ

```bash
git clone https://github.com/Comfy-Org/Comfy-Desktop.git
cd Comfy-Desktop
pnpm run init
```

新しくクローンした環境では `pnpm run init` 一つで初期化できます。`pnpm install`（`postinstall` と husky のフックを含む）を実行し、その後 `pnpm run bootstrap` で同梱のブートストラップ用 Python をビルドします（下記参照）。

### 開発モードで実行

```bash
pnpm run dev               # Windows / macOS
./linux-dev.sh             # Linux
```

Windows/macOS では `pnpm run init:dev` 一つで、新しくクローンした環境のセットアップとアプリの起動をまとめて実行できます。

### よく使うコマンド

| コマンド | 説明 |
| -------------------------------- | --------------------------------------------------------------------- |
| `pnpm run init:dev` | 依存関係をインストールしてブートストラップ用 Python をビルドし、`pnpm run dev` を実行します |
| `pnpm run dev` | アプリを開発モードで起動します |
| `pnpm test` | ユニットテスト（[Vitest](https://vitest.dev/)） |
| `pnpm run test:integration` | 結合テスト一式 |
| `pnpm run test:e2e` | エンドツーエンドテスト（[Playwright](https://playwright.dev/)） |
| `pnpm run test:e2e:lifecycle` | Playwright によるライフサイクルテスト（実際にインストールやダウンロードを実行。詳しくは `e2e/README.md` を参照） |
| `pnpm run typecheck` | 型チェック（Node、Web、E2E、結合テスト） |
| `pnpm run lint` / `lint:fix` | リント（ESLint） |
| `pnpm run format` | フォーマット（Prettier） |
| `pnpm run build:{win,mac,linux}` | 配布用ファイルをローカルでビルドし、`dist/` に出力 |

テストの種類、実行方法、新しいテストの分類は、[`TESTING.md`](TESTING.md) を参照してください。

### プロジェクト構成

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
<summary><b>ブートストラップ用 Python</b>（同梱の Git バックエンド）</summary>

アプリには `pygit2` を組み込んだ最小構成（約 15～20 MB）のスタンドアロン Python が `bootstrap-python/<platform>/` に同梱されています。スタンドアロンの ComfyUI 環境をセットアップする前から Git 操作（clone、fetch、ls-remote）を行えるため、システムに `git` がなくても動作します。

| コマンド | 説明 |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm run bootstrap` | `scripts/build-bootstrap-python.mjs` を使ってローカルでビルド（システムの Python は不要）。ホストのプラットフォームとアーキテクチャを自動検出します。別の環境を指定する場合は `--platform win-x64\|win-arm64\|mac-arm64\|linux-x64` を渡します。 |
| `pnpm run bootstrap:fetch` | [`bootstrap-v3`](https://github.com/Comfy-Org/Comfy-Desktop/releases/tag/bootstrap-v3) リリースからビルド済みアーカイブをダウンロードします（より高速）。認証には `GITHUB_TOKEN` を設定します。 |

どちらも Git の追跡対象外の `bootstrap-python/{win-x64,win-arm64,mac-arm64,linux-x64}/` に出力します。`pnpm run dev` または `pnpm run build:*` を実行する前に、このディレクトリが必要です。`win-arm64` は Windows on Arm 向けネイティブビルド（NVIDIA RTX Spark、Snapdragon X）です。開発時はアプリが `win-<process.arch>` を選び、arm64 インストーラーのビルドでは ToDesktop の `targetOverrides` がこれを指定します。

実行時、メインプロセスは Git バックエンドを次の優先順で選びます（[`src/main/lib/ipc/index.ts`](src/main/lib/ipc/index.ts)）。ブートストラップの pygit2、スタンドアロン環境の pygit2、システムの `git` の順です。`COMFY_FORCE_BOOTSTRAP_GIT=1` を設定するか `pnpm run dev:bootstrap` を使うと、Git を導入していない利用者向けの同梱経路を確認できます。

</details>

## リリース

> 本番ビルドは CI 上の [ToDesktop](https://www.todesktop.com/) で行い、ローカルではビルドしません。メンテナーであれば誰でも、ワークフローを一度実行して PR をマージするだけでリリースできます。

**リリースを公開するには：**

1. **[Version Bump](../../actions/workflows/version-bump.yml)** ワークフローを開いて **Run workflow** を選択し、次を指定します。
   - **`channel`**：正式リリースは `stable`（**Latest** に昇格）、テスト用のプレリリースは `rc`。
   - **`bump`**：`patch` / `minor` / `major`。
2. **`cloud-code-bot`** が **`chore: bump version to vX.Y.Z`** PR を作成し、**`Release`** ラベルを付けます。
3. PR を **レビューして承認し、マージ**します。
4. 以降は自動です。マージによって `vX.Y.Z` タグが作成され、ToDesktop のビルドが起動し、新バージョンが Desktop 利用者に配信されます。タグを手動で付けたり、下書きを公開したりする必要はありません。

<details>
<summary><b>パイプラインと設定</b></summary>

[`.github/workflows/`](.github/workflows/) には次の三つのワークフローがあります。

| ワークフロー | トリガー | 役割 |
| --------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `version-bump.yml` | 手動（**Run workflow**） | ボットがバージョン更新 PR を作成し、`Release` ラベルを付けます。 |
| `release-from-pr-label.yml` | `pull_request_target: closed` | `Release` ラベル付き PR がマージされると `vX.Y.Z` をタグ付けし、ビルドを起動します。 |
| `build-release.yml` | `v*` タグのプッシュ | `pnpm run build` を実行し、Datadog のソースマップをアップロードし、`todesktop build` を実行して GitHub リリースを公開します（`stable` は Latest、`-rc` はプレリリース）。 |

手順 1 を CLI で実行する場合：

```bash
gh workflow run version-bump.yml -f channel=stable -f bump=patch
```

**GitHub Actions の設定：**

- 変数 `APP_ID` とシークレット `CLOUD_CODE_BOT_PRIVATE_KEY`：GitHub App `cloud-code-bot` がバージョン更新 PR を作成するための設定です。メンテナーは個人トークンなしでリリースできます。
- シークレット `TODESKTOP_ACCESS_TOKEN` と `TODESKTOP_EMAIL`（ToDesktop CLI）、および `DATADOG_API_KEY`（RUM のソースマップ）。

</details>

## データとトラブルシューティング

<details>
<summary><b>データの保存場所</b></summary>

Windows/macOS ではアプリデータが Electron 標準の `userData` パスに置かれます。開発版は `package.json` の `name`（`comfyui-desktop-2`）、パッケージ版は `productName`（`Comfy Desktop`）から名前が決まるため、**異なる**ディレクトリを使います。

|                | Windows                       | macOS                                             | Linux                         |
| -------------- | ----------------------------- | ------------------------------------------------- | ----------------------------- |
| **開発版** | `%APPDATA%\comfyui-desktop-2` | `~/Library/Application Support/comfyui-desktop-2` | `~/.config/comfyui-desktop-2` |
| **本番版** | `%APPDATA%\Comfy Desktop` | `~/Library/Application Support/Comfy Desktop` | `~/.config/Comfy Desktop` |

Linux では設定、データ、キャッシュ、状態の保存に [XDG Base Directory 仕様](https://specifications.freedesktop.org/basedir-spec/latest/) に従います。既定のインストール先は `~/ComfyUI-Installs` です。

</details>

<details>
<summary><b>リセット／クリーンインストール</b></summary>

手動更新後に表示が崩れる、ドロップダウンが反応しないなどの問題（多くは古い Chromium プロファイルが原因）が発生した場合、[`scripts/reset-*`](scripts/) の補助スクリプトで既知のデータ保存先をすべて消去できます。**削除前に確認**を求め、`~/ComfyUI-Installs` **には触れません**。

まずアプリを終了し、次を実行します。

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

確認を省略するには `--yes`（Windows では `-Yes`）を指定します。クリーンアップ後は最新リリースから再インストールしてください。`installations.json` も消去されるため、**「Add existing installation」**（既存のインストールを追加）から環境を再登録する必要がある場合があります。

</details>

## コントリビューション

Issue やプルリクエストを歓迎します。PR を作る前に、ローカルで `pnpm run typecheck`、`pnpm run lint`、`pnpm test` を実行してください。詳しくは[開発](#development)を、コーディング規約は [`AGENTS.md`](AGENTS.md) を参照してください。

## コミュニティ

- 💬 **Discord** — [comfy.org/discord](https://www.comfy.org/discord)
- 🌐 **ウェブサイト**：[comfy.org](https://www.comfy.org)
- 🐛 **問題報告**：[GitHub Issues](https://github.com/Comfy-Org/Comfy-Desktop/issues)
- 🧠 **ComfyUI** — [github.com/Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)
- 📦 **スタンドアロン環境**：[ComfyUI-Standalone-Environments](https://github.com/Comfy-Org/ComfyUI-Standalone-Environments)

## ライセンス

Comfy Desktop は二つのライセンスで提供されます。

- **[GNU Affero General Public License バージョン 3.0 以降](LICENSE.md)**：ネットワーク経由で利用させる場合のソース公開義務を含む、AGPL の条件で無償利用できます。
- **商用ライセンス**：AGPL の義務を負わずにプロプライエタリ製品やホスティング型サービスで利用できます。**[licensing@comfy.org](mailto:licensing@comfy.org)** にお問い合わせください。

例外：ホスティング型フロントエンドブリッジ向けの TypeScript インターフェースである [`@comfyorg/comfyui-desktop-bridge-types`](packages/comfyui-desktop-bridge-types) パッケージには、引き続き [MIT ライセンス](packages/comfyui-desktop-bridge-types/LICENSE) が適用されます。この例外は当該パッケージのみに適用され、リポジトリの他の構成要素や組み合わせた配布物に対するライセンス上の義務を定めるものではありません。

© Comfy Org.
