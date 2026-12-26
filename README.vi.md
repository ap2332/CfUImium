# CfUImium

[English](README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [العربية](README.ar.md) · [Bahasa Indonesia](README.id.md) · **Tiếng Việt** · [Türkçe](README.tr.md)

Bản 1.1.10-local.1 chỉ chạy cục bộ. Các thay đổi © 2332, có AI hỗ trợ. Tính năng thu thập dữ liệu đo từ xa của ứng dụng máy tính, phiên lưu trữ trên máy chủ và đăng nhập đám mây tích hợp đều đã tắt.

CfUImium là bản sửa đổi độc lập từ Comfy Desktop v1.1.10. Ngày sửa đổi: 29 tháng 11 năm 2026.
Bản quyền dự án gốc: © Comfy Org. Nhãn hiệu sản phẩm và dịch vụ của dự án gốc thuộc về các chủ sở hữu tương ứng.
CfUImium được phân phối theo giấy phép AGPL-3.0-or-later, không kèm bảo đảm. Bạn có thể sửa đổi và phân phối lại theo các điều khoản của giấy phép đó.
Thư mục tài nguyên sau khi cài đặt có `LICENSE.txt` và `CfUImium-source.zip`.

## Tạo bộ cài đặt cho Windows

Dùng Node 22 và pnpm 10.28.1. Mở PowerShell trong thư mục mã nguồn. Chạy các lệnh sau. Tệp lưu trữ Git phải chứa mã nguồn của phiên bản này. Nếu dùng tệp ZIP được cung cấp, hãy chép tệp đó vào `resources/CfUImium-source.zip`. Trong trường hợp này, không chạy `git archive`.

```powershell
git archive --format=zip -o resources/CfUImium-source.zip HEAD
pnpm install --frozen-lockfile
pnpm run bootstrap
pnpm run build
pnpm exec electron-builder --win --x64 --publish never --config.npmRebuild=false
```

## Tài liệu dự án gốc • Comfy Desktop v1.1.10

<div align="center">

<img src="assets/Comfy_Logo_x512.png" alt="Comfy Desktop" width="128" />

# Comfy Desktop

**Cài đặt, chạy và quản lý [ComfyUI](https://github.com/Comfy-Org/ComfyUI) trong một ứng dụng duy nhất, không còn phải loay hoay với các phần phụ thuộc.**

[![Release](https://img.shields.io/github/v/release/Comfy-Org/Comfy-Desktop?display_name=tag&style=flat&label=release&color=4f46e5)](https://github.com/Comfy-Org/Comfy-Desktop/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/Comfy-Org/Comfy-Desktop/ci.yml?branch=main&style=flat&label=CI)](https://github.com/Comfy-Org/Comfy-Desktop/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/Comfy-Org/Comfy-Desktop?style=flat&color=blue)](LICENSE.md)
[![Stars](https://img.shields.io/github/stars/Comfy-Org/Comfy-Desktop?style=flat&logo=github&color=f5c518)](https://github.com/Comfy-Org/Comfy-Desktop/stargazers)
[![Discord](https://img.shields.io/badge/Discord-comfy.org-5865F2?style=flat&logo=discord&logoColor=white)](https://www.comfy.org/discord)
![Platforms](https://img.shields.io/badge/platforms-Windows%20·%20macOS-555?style=flat)

[**Tải xuống**](#download) · [**Bắt đầu**](#getting-started) · [**Đóng góp**](#development) · [**Discord**](https://www.comfy.org/discord)

</div>

---

Comfy Desktop là ứng dụng máy tính chính thức của **ComfyUI**, công cụ AI tạo sinh dựa trên các nút. Ứng dụng cài ComfyUI vào một môi trường độc lập sẵn sàng dùng GPU, cho phép **chạy song song nhiều bản cài đặt độc lập**, đồng thời giữ chúng luôn cập nhật. Bạn có thể tập trung xây dựng quy trình làm việc thay vì xử lý rắc rối với Python, CUDA và pip.

<div align="center">
  
</div>

## Tính năng

- 🧩 **Nhiều bản cài đặt chạy song song** — chạy bao nhiêu bản ComfyUI độc lập tùy ý, mỗi bản có phiên bản, mô hình và nút tùy chỉnh riêng. Chuyển đổi giữa các bản mà không bị xung đột.
- 📦 **Môi trường riêng biệt, sẵn sàng dùng GPU** — mỗi bản cài có Python có thể di chuyển cùng các gói wheel dựng sẵn của PyTorch và GPU. Không còn lỗi pip/uv hay phải đoán xem CUDA có hoạt động khi cài đặt không.
- 🔄 **Cập nhật bằng một cú nhấp** — cập nhật trực tiếp ComfyUI và nút tùy chỉnh lên bản mới nhất. Không cần trình dòng lệnh, Git hay tải lại môi trường nặng hàng gigabyte.
- 📸 **Ảnh chụp trạng thái và hoàn nguyên** — sao lưu một bản cài đặt và khôi phục nếu bản cập nhật hay nút tùy chỉnh gây lỗi.
- 📥 **Dùng bản cài đặt hiện có** — tiếp nhận và chuyển đổi ngay tại chỗ các bản ComfyUI hiện có (bản di động, bản Git hoặc bản từ ứng dụng máy tính trước đó).
- 🖥️ **Đa nền tảng** — Windows, macOS và Linux.
- ⬆️ **Tích hợp cập nhật tự động** — ứng dụng tự duy trì ở bản mới nhất.
- 🛠️ **Hoạt động không cần Git hệ thống** — kèm bản Python gọn nhẹ và trình khởi tạo `pygit2` để có thể nhân bản kho ngay cả trên máy chưa thiết lập.

<a name="download"></a>

## Tải xuống

<div align="center">

[![Download Comfy Desktop](https://img.shields.io/badge/⬇%20Download%20Comfy%20Desktop-Windows%20·%20macOS-4f46e5?style=for-the-badge)](https://dl.todesktop.com/241130tqe9q3y)

**[dl.todesktop.com/241130tqe9q3y](https://dl.todesktop.com/241130tqe9q3y)** — một liên kết tự nhận diện nền tảng của bạn.

</div>

> **Mới dùng ComfyUI?** Hãy tải xuống, cài đặt và mở ứng dụng. Ứng dụng sẽ hướng dẫn bạn tạo bản cài đặt đầu tiên mà không cần trình dòng lệnh.

**Yêu cầu:** Windows, macOS (Apple Silicon) hoặc Linux. Nên dùng GPU rời (NVIDIA/AMD) hoặc Apple Silicon để có hiệu năng tốt, nhưng không bắt buộc.

<details>
<summary><b>Hướng dẫn cài đặt theo nền tảng</b></summary>

**Windows** — chạy bộ cài NSIS (`.exe`), rồi mở ứng dụng từ menu Start hoặc lối tắt trên màn hình nền.

**macOS** — mở `.dmg`, kéo **Comfy Desktop** vào thư mục Applications, rồi mở ứng dụng từ đó.

**Linux** — với gói `.deb` (Debian/Ubuntu), chạy lệnh sau từ thư mục tải xuống:

```bash
sudo apt install ./*.deb
```

AppImage:

```bash
chmod +x ./*.AppImage
./*.AppImage --no-sandbox
```

Sau đó, mở ứng dụng từ menu ứng dụng.

</details>

<a name="getting-started"></a>

## Bắt đầu

1. **Tải xuống và cài** Comfy Desktop cho hệ điều hành của bạn (xem ở trên).
2. **Mở ứng dụng.**
3. **Tạo bản cài đặt mới** — chọn môi trường độc lập sẵn sàng dùng GPU để Comfy Desktop tải xuống và thiết lập. Nếu đã có một bản ComfyUI, hãy nhập bản đó.
4. **Nhấn Launch** — ứng dụng khởi động và mở ComfyUI để bạn bắt đầu làm việc.

Sau đó, bạn có thể thêm các bản cài đặt, chụp trạng thái trước những thay đổi có rủi ro, và cập nhật ComfyUI hoặc nút tùy chỉnh riêng cho từng bản cài.

<a name="development"></a>

## Phát triển

Hoan nghênh mọi đóng góp. Ứng dụng là dự án [Electron](https://www.electronjs.org/) + [Vue 3](https://vuejs.org/) + [TypeScript](https://www.typescriptlang.org/) được tạo bằng [electron-vite](https://electron-vite.org/).

### Điều kiện tiên quyết

- [**Node.js**](https://nodejs.org/) v22 LTS trở lên
- [**pnpm**](https://pnpm.io/) v10 trở lên (qua Corepack)

```bash
nvm install 22 && nvm use 22   # recommended — https://github.com/nvm-sh/nvm
corepack enable                # enables pnpm (bundled with Node)
```

### Thiết lập

```bash
git clone https://github.com/Comfy-Org/Comfy-Desktop.git
cd Comfy-Desktop
pnpm run init
```

Với kho vừa nhân bản, chỉ cần chạy `pnpm run init`. Lệnh này chạy `pnpm install` (cùng các hook `postinstall` và Husky) và `pnpm run bootstrap` để dựng bộ Python khởi tạo tích hợp (xem bên dưới).

### Chạy ở chế độ phát triển

```bash
pnpm run dev               # Windows / macOS
./linux-dev.sh             # Linux
```

Trên Windows/macOS, hãy dùng `pnpm run init:dev` để thiết lập kho vừa nhân bản và khởi chạy ứng dụng bằng một lệnh.

### Tác vụ thường dùng

| Lệnh | Mô tả |
| -------------------------------- | --------------------------------------------------------------------- |
| `pnpm run init:dev` | Cài phần phụ thuộc, dựng bộ Python khởi tạo rồi chạy `pnpm run dev` |
| `pnpm run dev` | Mở ứng dụng ở chế độ phát triển |
| `pnpm test` | Kiểm thử đơn vị ([Vitest](https://vitest.dev/)) |
| `pnpm run test:integration` | Bộ kiểm thử tích hợp |
| `pnpm run test:e2e` | Kiểm thử đầu cuối ([Playwright](https://playwright.dev/)) |
| `pnpm run test:e2e:lifecycle` | Dự án kiểm thử vòng đời Playwright (cài đặt/tải xuống thật; xem `e2e/README.md`) |
| `pnpm run typecheck` | Kiểm tra kiểu dữ liệu (node + web + e2e + tích hợp) |
| `pnpm run lint` / `lint:fix` | Kiểm tra quy cách mã (ESLint) |
| `pnpm run format` | Định dạng mã (Prettier) |
| `pnpm run build:{win,mac,linux}` | Dựng các gói phân phối cục bộ → `dist/` |

Xem [`TESTING.md`](TESTING.md) để biết các nhóm kiểm thử, cách chạy từng nhóm và cách phân loại kiểm thử mới.

### Cấu trúc dự án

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
<summary><b>Bộ Python khởi tạo</b> (backend Git đi kèm)</summary>

Ứng dụng kèm một bản Python độc lập tối giản (khoảng 15–20 MB), có sẵn `pygit2` tại `bootstrap-python/<platform>/`. Thành phần này thực hiện các thao tác Git (clone, fetch, ls-remote) ngay cả trước khi thiết lập môi trường ComfyUI độc lập, nhờ đó ứng dụng hoạt động được trên máy không có `git` hệ thống.

| Lệnh | Chức năng |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm run bootstrap` | Dựng cục bộ qua `scripts/build-bootstrap-python.mjs` (không cần Python hệ thống). Tự phát hiện nền tảng và kiến trúc máy chủ; truyền `--platform win-x64\|win-arm64\|mac-arm64\|linux-x64` để chọn mục tiêu khác. |
| `pnpm run bootstrap:fetch` | Tải xuống tệp lưu trữ dựng sẵn từ bản phát hành [`bootstrap-v3`](https://github.com/Comfy-Org/Comfy-Desktop/releases/tag/bootstrap-v3) (nhanh hơn). Đặt `GITHUB_TOKEN` để xác thực. |

Cả hai lệnh ghi vào `bootstrap-python/{win-x64,win-arm64,mac-arm64,linux-x64}/`, được Git bỏ qua. Thư mục phải tồn tại trước khi chạy `pnpm run dev` hoặc `pnpm run build:*`. `win-arm64` là bản Windows gốc cho Arm (NVIDIA RTX Spark, Snapdragon X). Ở chế độ phát triển, ứng dụng chọn `win-<process.arch>`; khi tạo bộ cài arm64, cấu hình `targetOverrides` của ToDesktop sẽ chọn bản này.

Khi chạy, tiến trình chính chọn backend Git theo thứ tự ưu tiên ([`src/main/lib/ipc/index.ts`](src/main/lib/ipc/index.ts)): pygit2 của trình khởi tạo → pygit2 của bản cài độc lập → `git` của hệ thống. Đặt `COMFY_FORCE_BOOTSTRAP_GIT=1` (hoặc chạy `pnpm run dev:bootstrap`) để kiểm tra đường dẫn đóng gói dành cho người dùng không có Git.

</details>

## Phát hành

> Bản dựng sản xuất được thực hiện qua [ToDesktop](https://www.todesktop.com/) trong CI, không dựng cục bộ. Bất kỳ người bảo trì nào cũng có thể phát hành bản mới bằng một lần chạy quy trình và một lần hợp nhất PR.

**Để phát hành phiên bản:**

1. Mở quy trình **[Version Bump](../../actions/workflows/version-bump.yml)** → **Run workflow**, rồi chọn:
   - **`channel`** — `stable` cho bản phát hành chính thức (được đặt thành **Latest**) hoặc `rc` cho bản thử nghiệm trước phát hành.
   - **`bump`** — `patch` / `minor` / `major`.
2. Quy trình mở PR **`chore: bump version to vX.Y.Z`**, do **`cloud-code-bot`** tạo và gắn nhãn **`Release`**.
3. **Xem xét, phê duyệt và hợp nhất** PR.
4. Phần còn lại diễn ra tự động. Khi hợp nhất, quy trình gắn thẻ `vX.Y.Z`, kích hoạt bản dựng ToDesktop và đưa phiên bản mới đến người dùng Desktop. Không cần tự gắn thẻ hay xuất bản bản nháp.

<details>
<summary><b>Quy trình dựng và cấu hình</b></summary>

Ba quy trình trong [`.github/workflows/`](.github/workflows/):

| Quy trình | Kích hoạt | Vai trò |
| --------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `version-bump.yml` | Thủ công (**Run workflow**) | Mở PR nâng phiên bản (do bot tạo) và gắn nhãn `Release`. |
| `release-from-pr-label.yml` | `pull_request_target: closed` | Khi hợp nhất PR mang nhãn `Release`, gắn thẻ `vX.Y.Z` và bắt đầu bản dựng. |
| `build-release.yml` | Đẩy thẻ `v*` | Chạy `pnpm run build`, tải sourcemap lên Datadog, chạy `todesktop build` và xuất bản GitHub Release (`stable` → Latest, `-rc` → bản trước phát hành). |

Lệnh CLI tương đương bước 1:

```bash
gh workflow run version-bump.yml -f channel=stable -f bump=patch
```

**Cấu hình GitHub Actions:**

- Biến `APP_ID` và giá trị bí mật `CLOUD_CODE_BOT_PRIVATE_KEY` — ứng dụng GitHub `cloud-code-bot` mở PR nâng phiên bản, nên mọi người bảo trì đều có thể phát hành mà không cần token cá nhân.
- Các giá trị bí mật `TODESKTOP_ACCESS_TOKEN`, `TODESKTOP_EMAIL` (ToDesktop CLI) và `DATADOG_API_KEY` (sourcemap RUM).

</details>

## Dữ liệu và khắc phục sự cố

<details>
<summary><b>Vị trí dữ liệu</b></summary>

Trên Windows/macOS, dữ liệu ứng dụng nằm trong đường dẫn `userData` tiêu chuẩn của Electron. Chế độ phát triển và bản sản xuất dùng thư mục **riêng biệt** vì Electron lấy tên từ trường `name` (`comfyui-desktop-2`) trong `package.json` ở chế độ phát triển, còn bản đóng gói dùng trường `productName` (`Comfy Desktop`):

| | Windows | macOS | Linux |
| -------------- | ----------------------------- | ------------------------------------------------- | ----------------------------- |
| **Phát triển** | `%APPDATA%\comfyui-desktop-2` | `~/Library/Application Support/comfyui-desktop-2` | `~/.config/comfyui-desktop-2` |
| **Sản xuất** | `%APPDATA%\Comfy Desktop` | `~/Library/Application Support/Comfy Desktop` | `~/.config/Comfy Desktop` |

Trên Linux, ứng dụng tuân theo [Đặc tả thư mục cơ sở XDG](https://specifications.freedesktop.org/basedir-spec/latest/) đối với cấu hình, dữ liệu, bộ nhớ đệm và trạng thái. Thư mục cài đặt mặc định là `~/ComfyUI-Installs`.

</details>

<details>
<summary><b>Đặt lại / cài sạch</b></summary>

Nếu cập nhật thủ công làm ứng dụng lỗi (mất giao diện định dạng, menu thả xuống không hoạt động, thường do hồ sơ Chromium cũ), các tập lệnh [`scripts/reset-*`](scripts/) sẽ xóa dữ liệu ở mọi vị trí đã biết. Các tập lệnh **hỏi xác nhận trước khi xóa** và **không đụng đến** `~/ComfyUI-Installs`.

Trước hết hãy thoát ứng dụng, rồi:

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

Truyền `--yes` (hoặc `-Yes` trên Windows) để bỏ qua bước xác nhận. Sau khi dọn dẹp, cài lại từ bản mới nhất. Có thể bạn sẽ cần thêm lại các bản cài qua **“Add existing installation”**, vì `installations.json` cũng bị xóa.

</details>

## Đóng góp

Hoan nghênh báo cáo sự cố và pull request. Trước khi mở PR, hãy chạy `pnpm run typecheck`, `pnpm run lint` và `pnpm test` cục bộ; xem [Phát triển](#development). Quy ước viết mã có tại [`AGENTS.md`](AGENTS.md).

## Cộng đồng

- 💬 **Discord** — [comfy.org/discord](https://www.comfy.org/discord)
- 🌐 **Trang web** — [comfy.org](https://www.comfy.org)
- 🐛 **Báo cáo sự cố** — [GitHub Issues](https://github.com/Comfy-Org/Comfy-Desktop/issues)
- 🧠 **ComfyUI** — [github.com/Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)
- 📦 **Môi trường độc lập** — [ComfyUI-Standalone-Environments](https://github.com/Comfy-Org/ComfyUI-Standalone-Environments)

## Giấy phép

Comfy Desktop được phân phối theo hai loại giấy phép:

- **[Giấy phép Công cộng Affero GNU v3.0 trở lên](LICENSE.md)** — được sử dụng miễn phí theo điều khoản AGPL, bao gồm nghĩa vụ công khai mã nguồn khi sử dụng qua mạng.
- **Giấy phép thương mại** — dùng cho sản phẩm độc quyền hoặc dịch vụ lưu trữ mà không chịu nghĩa vụ AGPL. Liên hệ **[licensing@comfy.org](mailto:licensing@comfy.org)**.

Ngoại lệ: gói [`@comfyorg/comfyui-desktop-bridge-types`](packages/comfyui-desktop-bridge-types) (giao diện TypeScript cho cầu nối giao diện người dùng được lưu trữ) vẫn dùng [Giấy phép MIT](packages/comfyui-desktop-bridge-types/LICENSE). Ngoại lệ chỉ áp dụng cho gói này, không quyết định nghĩa vụ giấy phép của các thành phần khác trong kho hoặc của các bản phân phối kết hợp.

© Comfy Org.
