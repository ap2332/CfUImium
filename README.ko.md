# CfUImium

[English](README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · **한국어** · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [العربية](README.ar.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md)

로컬 전용 버전 1.1.10-local.1. 변경 사항 © 2332(AI 보조). 데스크톱 원격 분석, 호스팅 세션, 내장 클라우드 로그인이 비활성화되어 있습니다.

CfUImium은 Comfy Desktop v1.1.10의 독립 수정판입니다. 수정일: 2026년 11월 29일.
업스트림 저작권은 Comfy Org에 있습니다. 업스트림 제품 및 서비스의 상표는 각각의 권리자에게 귀속됩니다.
CfUImium은 보증 없이 AGPL-3.0-or-later에 따라 배포됩니다. 해당 라이선스에 따라 수정 및 재배포할 수 있습니다.
설치된 리소스 디렉터리에는 `LICENSE.txt`와 `CfUImium-source.zip`이 포함되어 있습니다.

## Windows 설치 프로그램 빌드

Node 22와 pnpm 10.28.1을 사용하세요. 소스 디렉터리에서 PowerShell을 여세요. 다음 명령을 실행하세요. Git 아카이브에는 이 버전의 소스 코드가 들어 있어야 합니다. 제공된 ZIP을 사용하는 경우 `resources/CfUImium-source.zip`에 복사하세요. 이 경우 `git archive`는 실행하지 마세요.

```powershell
git archive --format=zip -o resources/CfUImium-source.zip HEAD
pnpm install --frozen-lockfile
pnpm run bootstrap
pnpm run build
pnpm exec electron-builder --win --x64 --publish never --config.npmRebuild=false
```

## 업스트림 문서 • Comfy Desktop v1.1.10

<div align="center">

<img src="assets/Comfy_Logo_x512.png" alt="Comfy Desktop" width="128" />

# Comfy Desktop

**하나의 앱에서 [ComfyUI](https://github.com/Comfy-Org/ComfyUI)를 설치, 실행, 관리할 수 있습니다. 복잡한 의존성 설정은 필요하지 않습니다.**

[![릴리스](https://img.shields.io/github/v/release/Comfy-Org/Comfy-Desktop?display_name=tag&style=flat&label=release&color=4f46e5)](https://github.com/Comfy-Org/Comfy-Desktop/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/Comfy-Org/Comfy-Desktop/ci.yml?branch=main&style=flat&label=CI)](https://github.com/Comfy-Org/Comfy-Desktop/actions/workflows/ci.yml)
[![라이선스](https://img.shields.io/github/license/Comfy-Org/Comfy-Desktop?style=flat&color=blue)](LICENSE.md)
[![별](https://img.shields.io/github/stars/Comfy-Org/Comfy-Desktop?style=flat&logo=github&color=f5c518)](https://github.com/Comfy-Org/Comfy-Desktop/stargazers)
[![Discord](https://img.shields.io/badge/Discord-comfy.org-5865F2?style=flat&logo=discord&logoColor=white)](https://www.comfy.org/discord)
![지원 플랫폼](https://img.shields.io/badge/platforms-Windows%20·%20macOS-555?style=flat)

[**다운로드**](#download) · [**시작하기**](#getting-started) · [**개발에 기여하기**](#development) · [**Discord**](https://www.comfy.org/discord)

</div>

---

Comfy Desktop은 노드 기반 생성형 AI 엔진인 **ComfyUI**의 공식 데스크톱 앱입니다. GPU를 바로 사용할 수 있는 독립형 환경에 ComfyUI를 설치하고, **서로 독립적인 여러 환경을 나란히 운영**하며 최신 상태로 유지할 수 있습니다. Python, CUDA, pip 설정 대신 워크플로 제작에 집중하세요.

<div align="center">
  
</div>

## 주요 기능

- 🧩 **여러 환경을 나란히 설치**: 독립적인 ComfyUI 환경을 원하는 만큼 만들고 각각 다른 버전, 모델, 사용자 지정 노드를 사용하세요. 충돌 없이 환경을 전환할 수 있습니다.
- 📦 **격리된 GPU 지원 환경**: 각 설치에는 옮겨서 쓸 수 있는 Python과 미리 빌드한 PyTorch 및 GPU wheel이 포함됩니다. 설치 중 pip나 uv 오류, CUDA 버전 호환을 걱정할 필요가 없습니다.
- 🔄 **원클릭 업데이트**: ComfyUI와 사용자 지정 노드를 현재 환경에서 최신 상태로 업데이트합니다. 터미널이나 Git을 열 필요도, 수 GB의 환경을 다시 내려받을 필요도 없습니다.
- 📸 **스냅샷 및 롤백**: 설치 환경을 백업해 두었다가 업데이트나 사용자 지정 노드 때문에 문제가 생기면 복원할 수 있습니다.
- 📥 **기존 환경 가져오기**: 기존 ComfyUI 환경(포터블, Git, 이전 데스크톱 버전)을 현재 위치에서 가져와 마이그레이션할 수 있습니다.
- 🖥️ **크로스 플랫폼**: Windows, macOS, Linux를 지원합니다.
- ⬆️ **기본 제공 자동 업데이트**: 앱이 자체적으로 최신 상태를 유지합니다.
- 🛠️ **시스템 Git 없이 작동**: 가벼운 Python과 `pygit2`가 기본 제공되어 별도로 Git을 설치하지 않은 컴퓨터에서도 복제할 수 있습니다.

<a name="download"></a>

## 다운로드

<div align="center">

[![Comfy Desktop 다운로드](https://img.shields.io/badge/⬇%20Download%20Comfy%20Desktop-Windows%20·%20macOS-4f46e5?style=for-the-badge)](https://dl.todesktop.com/241130tqe9q3y)

**[dl.todesktop.com/241130tqe9q3y](https://dl.todesktop.com/241130tqe9q3y)**: 이 링크는 사용 중인 플랫폼을 자동 감지합니다.

</div>

> **ComfyUI를 처음 사용하시나요?** 앱을 다운로드하여 설치한 뒤 실행하면 첫 환경을 만드는 방법이 안내됩니다. 터미널은 필요하지 않습니다.

**요구 사항:** Windows, macOS(Apple Silicon) 또는 Linux. 원활한 사용을 위해 전용 GPU(NVIDIA / AMD) 또는 Apple Silicon을 권장하지만, 필수는 아닙니다.

<details>
<summary><b>플랫폼별 설치 방법</b></summary>

**Windows**: NSIS 설치 프로그램(`.exe`)을 실행한 뒤 시작 메뉴나 바탕 화면 바로 가기에서 실행하세요.

**macOS**: `.dmg`를 열고 **Comfy Desktop**을 응용 프로그램 폴더로 드래그한 다음 그곳에서 실행하세요.

**Linux**: `.deb`(Debian/Ubuntu)를 사용한다면 내려받은 디렉터리에서 다음을 실행하세요.

```bash
sudo apt install ./*.deb
```

AppImage를 사용하는 경우:

```bash
chmod +x ./*.AppImage
./*.AppImage --no-sandbox
```

그런 다음 애플리케이션 메뉴에서 실행하세요.

</details>

<a name="getting-started"></a>

## 시작하기

1. 위 링크에서 사용 중인 운영체제용 Comfy Desktop을 **내려받아 설치**하세요.
2. **앱을 실행**하세요.
3. **새 설치 환경을 생성**하세요. GPU를 바로 사용할 수 있는 독립형 환경을 선택하면 Comfy Desktop이 내려받아 구성합니다. ComfyUI를 이미 설치했다면 대신 기존 환경을 가져오세요.
4. **실행을 누르면** 앱이 ComfyUI를 시작하고 열어 줍니다. 이제 워크플로를 만들 수 있습니다.

이후에는 새 설치 환경을 추가하거나, 문제가 생길 수 있는 변경 전에 스냅샷을 만들거나, 환경별로 ComfyUI 및 사용자 지정 노드를 업데이트할 수 있습니다.

<a name="development"></a>

## 개발

기여를 환영합니다. 앱은 [Electron](https://www.electronjs.org/), [Vue 3](https://vuejs.org/), [TypeScript](https://www.typescriptlang.org/)를 사용하며 [electron-vite](https://electron-vite.org/)로 빌드합니다.

### 사전 요구 사항

- [**Node.js**](https://nodejs.org/) v22 LTS 이상
- [**pnpm**](https://pnpm.io/) v10 이상(Corepack으로 설치)

```bash
nvm install 22 && nvm use 22   # recommended — https://github.com/nvm-sh/nvm
corepack enable                # enables pnpm (bundled with Node)
```

### 설정

```bash
git clone https://github.com/Comfy-Org/Comfy-Desktop.git
cd Comfy-Desktop
pnpm run init
```

처음 복제한 저장소는 `pnpm run init` 한 번으로 초기화할 수 있습니다. `pnpm install`(`postinstall` 및 husky 훅 포함)을 실행한 후, `pnpm run bootstrap`으로 기본 제공 부트스트랩 Python을 빌드합니다(아래 참고).

### 개발 모드로 실행

```bash
pnpm run dev               # Windows / macOS
./linux-dev.sh             # Linux
```

Windows/macOS에서는 `pnpm run init:dev` 한 번으로 방금 복제한 저장소를 설정하고 앱을 시작할 수 있습니다.

### 자주 사용하는 작업

| 명령 | 설명 |
| -------------------------------- | --------------------------------------------------------------------- |
| `pnpm run init:dev` | 의존성을 설치하고 부트스트랩 Python을 빌드한 뒤 `pnpm run dev`를 실행합니다 |
| `pnpm run dev` | 앱을 개발 모드로 시작합니다 |
| `pnpm test` | 단위 테스트([Vitest](https://vitest.dev/)) |
| `pnpm run test:integration` | 통합 테스트 모음 |
| `pnpm run test:e2e` | 엔드 투 엔드 테스트([Playwright](https://playwright.dev/)) |
| `pnpm run test:e2e:lifecycle` | Playwright 수명 주기 테스트 프로젝트(실제 설치 및 다운로드 수행, 자세한 내용은 `e2e/README.md` 참고) |
| `pnpm run typecheck` | 타입 검사(Node, 웹, E2E, 통합 테스트) |
| `pnpm run lint` / `lint:fix` | 린트(ESLint) |
| `pnpm run format` | 서식 정리(Prettier) |
| `pnpm run build:{win,mac,linux}` | 로컬에서 배포용 파일을 빌드해 `dist/`에 저장합니다 |

테스트 종류와 실행 방법, 새 테스트를 어느 범주에 추가할지는 [`TESTING.md`](TESTING.md)를 참고하세요.

### 프로젝트 구조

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
<summary><b>부트스트랩 Python</b>(기본 제공 Git 백엔드)</summary>

앱에는 `pygit2`를 포함한 최소 구성의 독립형 Python(약 15~20 MB)이 `bootstrap-python/<platform>/`에 기본 제공됩니다. 독립형 ComfyUI 환경을 구성하기 전에도 Git 작업(clone, fetch, ls-remote)을 지원하므로 시스템에 `git`이 설치되지 않은 컴퓨터에서도 앱이 작동합니다.

| 명령 | 수행 작업 |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm run bootstrap` | `scripts/build-bootstrap-python.mjs`를 사용해 로컬에서 빌드합니다(시스템 Python 불필요). 호스트 플랫폼과 아키텍처를 자동 감지합니다. 다른 대상을 지정하려면 `--platform win-x64\|win-arm64\|mac-arm64\|linux-x64`를 전달하세요. |
| `pnpm run bootstrap:fetch` | [`bootstrap-v3`](https://github.com/Comfy-Org/Comfy-Desktop/releases/tag/bootstrap-v3) 릴리스에서 미리 빌드한 아카이브를 내려받습니다(더 빠름). 인증하려면 `GITHUB_TOKEN`을 설정하세요. |

두 명령 모두 Git에서 추적하지 않는 `bootstrap-python/{win-x64,win-arm64,mac-arm64,linux-x64}/`에 결과를 저장합니다. `pnpm run dev` 또는 `pnpm run build:*` 전에 해당 디렉터리가 있어야 합니다. `win-arm64`는 Windows on Arm(NVIDIA RTX Spark, Snapdragon X)용 네이티브 빌드입니다. 개발할 때는 앱이 `win-<process.arch>`를 선택하고, arm64 설치 프로그램을 만들 때는 ToDesktop의 `targetOverrides`가 대상을 선택합니다.

런타임에 메인 프로세스는 부트스트랩 pygit2, 독립형 환경의 pygit2, 시스템 `git` 순으로 백엔드를 선택합니다([`src/main/lib/ipc/index.ts`](src/main/lib/ipc/index.ts)). `COMFY_FORCE_BOOTSTRAP_GIT=1`을 설정하거나 `pnpm run dev:bootstrap`을 실행하면 Git이 없는 사용자에게 기본 제공되는 경로를 확인할 수 있습니다.

</details>

## 릴리스

> 프로덕션 빌드는 CI에서 [ToDesktop](https://www.todesktop.com/)으로 진행하며, 로컬에서는 빌드하지 않습니다. 모든 유지보수자는 워크플로를 한 번 실행하고 PR 한 건을 병합해 릴리스할 수 있습니다.

**릴리스 게시 방법:**

1. **[Version Bump](../../actions/workflows/version-bump.yml)** 워크플로를 열고 **Run workflow**를 선택한 다음 다음 값을 지정합니다.
   - **`channel`**: 정식 릴리스는 `stable`(**Latest**로 승격), 시험용 사전 릴리스는 `rc`를 선택합니다.
   - **`bump`**: `patch` / `minor` / `major` 중에서 선택합니다.
2. **`cloud-code-bot`**이 **`chore: bump version to vX.Y.Z`** PR을 열고 **`Release`** 레이블을 붙입니다.
3. 해당 PR을 **검토하고 승인한 뒤 병합**합니다.
4. 나머지는 자동입니다. 병합하면 `vX.Y.Z` 태그가 생성되어 ToDesktop 빌드가 시작되고 새 버전이 Desktop 사용자에게 배포됩니다. 직접 태그를 만들거나 초안을 게시할 필요가 없습니다.

<details>
<summary><b>파이프라인과 설정</b></summary>

[`.github/workflows/`](.github/workflows/)에는 워크플로 세 개가 있습니다.

| 워크플로 | 트리거 | 역할 |
| --------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `version-bump.yml` | 수동(**Run workflow**) | 봇이 버전 업데이트 PR을 열고 `Release` 레이블을 붙입니다. |
| `release-from-pr-label.yml` | `pull_request_target: closed` | `Release` 레이블이 붙은 PR이 병합되면 `vX.Y.Z` 태그를 생성하고 빌드를 시작합니다. |
| `build-release.yml` | `v*` 태그가 푸시됨 | `pnpm run build`를 실행하고 Datadog 소스맵을 업로드한 뒤 `todesktop build`를 실행하고 GitHub 릴리스를 게시합니다(`stable`은 Latest, `-rc`는 사전 릴리스). |

1단계를 CLI로 실행하는 방법:

```bash
gh workflow run version-bump.yml -f channel=stable -f bump=patch
```

**GitHub Actions 설정:**

- 변수 `APP_ID` 및 시크릿 `CLOUD_CODE_BOT_PRIVATE_KEY`: GitHub App `cloud-code-bot`이 버전 업데이트 PR을 만들게 하는 설정입니다. 유지보수자는 개인 토큰 없이 릴리스할 수 있습니다.
- 시크릿 `TODESKTOP_ACCESS_TOKEN`과 `TODESKTOP_EMAIL`(ToDesktop CLI), `DATADOG_API_KEY`(RUM 소스맵).

</details>

## 데이터 및 문제 해결

<details>
<summary><b>데이터 저장 위치</b></summary>

Windows/macOS에서는 앱 데이터가 Electron 표준 `userData` 경로에 저장됩니다. Electron이 개발 빌드에는 `package.json`의 `name`(`comfyui-desktop-2`), 패키지 빌드에는 `productName`(`Comfy Desktop`)을 사용하므로 개발판과 프로덕션판은 **서로 다른** 디렉터리를 사용합니다.

|                | Windows                       | macOS                                             | Linux                         |
| -------------- | ----------------------------- | ------------------------------------------------- | ----------------------------- |
| **개발** | `%APPDATA%\comfyui-desktop-2` | `~/Library/Application Support/comfyui-desktop-2` | `~/.config/comfyui-desktop-2` |
| **프로덕션** | `%APPDATA%\Comfy Desktop` | `~/Library/Application Support/Comfy Desktop` | `~/.config/Comfy Desktop` |

Linux에서는 설정, 데이터, 캐시 및 상태를 저장할 때 [XDG 기본 디렉터리 규격](https://specifications.freedesktop.org/basedir-spec/latest/)을 따릅니다. 기본 설치 디렉터리는 `~/ComfyUI-Installs`입니다.

</details>

<details>
<summary><b>초기화 및 클린 설치</b></summary>

수동 업데이트 후 스타일이 표시되지 않거나 드롭다운이 작동하지 않는 등 앱에 문제가 생기면(대개 오래된 Chromium 프로필 때문), [`scripts/reset-*`](scripts/) 도우미로 알려진 모든 데이터 저장 위치를 지울 수 있습니다. 도우미는 **삭제하기 전에 확인**하며 `~/ComfyUI-Installs`에는 **영향을 주지 않습니다**.

먼저 앱을 종료한 뒤 다음을 실행하세요.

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

확인을 건너뛰려면 `--yes`(Windows에서는 `-Yes`)를 전달합니다. 정리 후 최신 릴리스를 다시 설치하세요. `installations.json`도 지워지므로 **“Add existing installation”**(기존 설치 추가)에서 환경을 다시 등록해야 할 수 있습니다.

</details>

## 기여

이슈와 풀 리퀘스트를 환영합니다. PR을 열기 전에 로컬에서 `pnpm run typecheck`, `pnpm run lint`, `pnpm test`를 실행하세요. 자세한 내용은 [개발](#development)을, 코딩 규칙은 [`AGENTS.md`](AGENTS.md)를 참고하세요.

## 커뮤니티

- 💬 **Discord** — [comfy.org/discord](https://www.comfy.org/discord)
- 🌐 **웹사이트**: [comfy.org](https://www.comfy.org)
- 🐛 **이슈**: [GitHub Issues](https://github.com/Comfy-Org/Comfy-Desktop/issues)
- 🧠 **ComfyUI** — [github.com/Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)
- 📦 **독립형 환경**: [ComfyUI-Standalone-Environments](https://github.com/Comfy-Org/ComfyUI-Standalone-Environments)

## 라이선스

Comfy Desktop은 두 가지 라이선스로 제공됩니다.

- **[GNU Affero General Public License v3.0 이상](LICENSE.md)**: 네트워크를 통한 사용에 따른 소스 공개 의무를 포함해 AGPL 조건에 따라 무료로 사용할 수 있습니다.
- **상용 라이선스**: AGPL 의무 없이 독점 제품이나 호스팅 서비스에 사용할 수 있습니다. **[licensing@comfy.org](mailto:licensing@comfy.org)**로 문의하세요.

예외: 호스팅된 프런트엔드 브리지용 TypeScript 인터페이스인 [`@comfyorg/comfyui-desktop-bridge-types`](packages/comfyui-desktop-bridge-types) 패키지에는 계속 [MIT 라이선스](packages/comfyui-desktop-bridge-types/LICENSE)가 적용됩니다. 이 예외는 해당 패키지에만 적용되며 저장소의 다른 구성 요소나 결합된 배포물의 라이선스 의무를 결정하지 않습니다.

© Comfy Org.
