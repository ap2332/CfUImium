# CfUImium

[English](README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [العربية](README.ar.md) · **Bahasa Indonesia** · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md)

Edisi khusus lokal 1.1.10-local.1. Perubahan © 2332 dengan bantuan AI. Telemetri aplikasi desktop, sesi yang dihosting, dan fitur masuk ke cloud bawaan dinonaktifkan.

CfUImium adalah modifikasi independen dari Comfy Desktop v1.1.10. Dimodifikasi pada 29 November 2026.
Hak cipta proyek asal: © Comfy Org. Merek produk dan layanan proyek asal adalah milik pemegang hak masing-masing.
CfUImium didistribusikan tanpa jaminan berdasarkan lisensi AGPL-3.0-or-later. Anda boleh mengubah dan mendistribusikannya kembali sesuai dengan lisensi tersebut.
Direktori sumber daya setelah pemasangan berisi `LICENSE.txt` dan `CfUImium-source.zip`.

## Membangun penginstal Windows

Gunakan Node 22 dan pnpm 10.28.1. Jalankan perintah berikut dengan PowerShell dari direktori kode sumber. Arsip Git harus berisi kode sumber untuk versi ini. Jika menggunakan ZIP yang disediakan, salin ZIP tersebut ke `resources/CfUImium-source.zip` alih-alih menjalankan `git archive`.

```powershell
git archive --format=zip -o resources/CfUImium-source.zip HEAD
pnpm install --frozen-lockfile
pnpm run bootstrap
pnpm run build
pnpm exec electron-builder --win --x64 --publish never --config.npmRebuild=false
```

## Dokumentasi proyek asal • Comfy Desktop v1.1.10

<div align="center">

<img src="assets/Comfy_Logo_x512.png" alt="Comfy Desktop" width="128" />

# Comfy Desktop

**Pasang, jalankan, dan kelola [ComfyUI](https://github.com/Comfy-Org/ComfyUI) dari satu aplikasi, tanpa kerepotan mengurus dependensi.**

[![Release](https://img.shields.io/github/v/release/Comfy-Org/Comfy-Desktop?display_name=tag&style=flat&label=release&color=4f46e5)](https://github.com/Comfy-Org/Comfy-Desktop/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/Comfy-Org/Comfy-Desktop/ci.yml?branch=main&style=flat&label=CI)](https://github.com/Comfy-Org/Comfy-Desktop/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/Comfy-Org/Comfy-Desktop?style=flat&color=blue)](LICENSE.md)
[![Stars](https://img.shields.io/github/stars/Comfy-Org/Comfy-Desktop?style=flat&logo=github&color=f5c518)](https://github.com/Comfy-Org/Comfy-Desktop/stargazers)
[![Discord](https://img.shields.io/badge/Discord-comfy.org-5865F2?style=flat&logo=discord&logoColor=white)](https://www.comfy.org/discord)
![Platforms](https://img.shields.io/badge/platforms-Windows%20·%20macOS-555?style=flat)

[**Unduh**](#download) · [**Memulai**](#getting-started) · [**Berkontribusi**](#development) · [**Discord**](https://www.comfy.org/discord)

</div>

---

Comfy Desktop adalah aplikasi desktop resmi untuk **ComfyUI**, mesin AI generatif berbasis node. Aplikasi ini memasang ComfyUI di lingkungan mandiri yang siap memakai GPU, memungkinkan Anda menjalankan **beberapa instalasi independen secara berdampingan**, dan menjaganya tetap mutakhir. Anda dapat fokus membuat alur kerja tanpa repot mengurus Python, CUDA, dan pip.

<div align="center">
  
</div>

## Fitur

- 🧩 **Beberapa instalasi berdampingan** — jalankan sebanyak mungkin instalasi ComfyUI independen, masing-masing dengan versi, model, dan node kustom tersendiri. Beralih antarinstalasi tanpa konflik.
- 📦 **Lingkungan terisolasi yang siap memakai GPU** — setiap instalasi menyertakan Python yang dapat dipindahkan, dengan paket wheel PyTorch dan GPU siap pakai. Tidak ada kegagalan pip/uv atau ketidakpastian CUDA saat pemasangan.
- 🔄 **Pembaruan sekali klik** — perbarui ComfyUI dan node kustom langsung ke versi terbaru. Tanpa terminal, Git, atau mengunduh ulang lingkungan berukuran beberapa gigabita.
- 📸 **Snapshot dan pemulihan** — cadangkan instalasi dan pulihkan jika pembaruan atau node kustom bermasalah.
- 📥 **Gunakan instalasi yang sudah ada** — adopsi dan migrasikan instalasi ComfyUI yang sudah ada langsung di tempatnya, baik instalasi portabel, Git, maupun dari aplikasi desktop sebelumnya.
- 🖥️ **Lintas platform** — Windows, macOS, dan Linux.
- ⬆️ **Pembaruan otomatis bawaan** — aplikasi memperbarui dirinya sendiri.
- 🛠️ **Berfungsi tanpa Git sistem** — menyertakan Python ringkas dan bootstrap `pygit2` sehingga pengklonan berhasil di komputer yang belum disiapkan.

<a name="download"></a>

## Unduh

<div align="center">

[![Download Comfy Desktop](https://img.shields.io/badge/⬇%20Download%20Comfy%20Desktop-Windows%20·%20macOS-4f46e5?style=for-the-badge)](https://dl.todesktop.com/241130tqe9q3y)

**[dl.todesktop.com/241130tqe9q3y](https://dl.todesktop.com/241130tqe9q3y)** — satu tautan yang mendeteksi platform Anda secara otomatis.

</div>

> **Baru menggunakan ComfyUI?** Unduh, pasang, lalu buka aplikasinya. Aplikasi akan memandu Anda menyiapkan instalasi pertama, tanpa terminal.

**Persyaratan:** Windows, macOS (Apple Silicon), atau Linux. GPU diskret (NVIDIA/AMD) atau Apple Silicon disarankan untuk kinerja yang baik, tetapi tidak wajib.

<details>
<summary><b>Petunjuk pemasangan menurut platform</b></summary>

**Windows** — jalankan penginstal NSIS (`.exe`), lalu buka aplikasi dari menu Mulai atau pintasan desktop.

**macOS** — buka `.dmg`, seret **Comfy Desktop** ke Applications, lalu jalankan dari folder tersebut.

**Linux** — untuk `.deb` (Debian/Ubuntu), jalankan perintah dari direktori unduhan:

```bash
sudo apt install ./*.deb
```

AppImage:

```bash
chmod +x ./*.AppImage
./*.AppImage --no-sandbox
```

Kemudian buka aplikasi dari menu aplikasi.

</details>

<a name="getting-started"></a>

## Memulai

1. **Unduh dan pasang** Comfy Desktop untuk sistem operasi Anda (lihat di atas).
2. **Buka aplikasinya.**
3. **Buat instalasi baru** — pilih lingkungan mandiri yang siap memakai GPU. Comfy Desktop akan mengunduh dan menyiapkannya. Jika sudah punya instalasi ComfyUI, impor saja.
4. **Klik Launch** — aplikasi akan memulai dan membuka ComfyUI sehingga Anda siap bekerja.

Setelah itu Anda dapat menambah instalasi, membuat snapshot sebelum perubahan berisiko, dan memperbarui ComfyUI atau node kustomnya per instalasi.

<a name="development"></a>

## Pengembangan

Kontribusi dipersilakan. Aplikasi ini menggunakan [Electron](https://www.electronjs.org/), [Vue 3](https://vuejs.org/), dan [TypeScript](https://www.typescriptlang.org/), serta dibangun dengan [electron-vite](https://electron-vite.org/).

### Prasyarat

- [**Node.js**](https://nodejs.org/) v22 LTS atau lebih baru
- [**pnpm**](https://pnpm.io/) v10 atau lebih baru (melalui Corepack)

```bash
nvm install 22 && nvm use 22   # recommended — https://github.com/nvm-sh/nvm
corepack enable                # enables pnpm (bundled with Node)
```

### Penyiapan

```bash
git clone https://github.com/Comfy-Org/Comfy-Desktop.git
cd Comfy-Desktop
pnpm run init
```

Untuk hasil kloning baru, cukup jalankan `pnpm run init`. Perintah ini menjalankan `pnpm install` (dengan hook `postinstall` dan Husky), lalu `pnpm run bootstrap` untuk membangun Python bootstrap yang disertakan (lihat di bawah).

### Menjalankan dalam mode pengembangan

```bash
pnpm run dev               # Windows / macOS
./linux-dev.sh             # Linux
```

Di Windows/macOS, siapkan hasil kloning baru sekaligus jalankan aplikasi dengan satu perintah: `pnpm run init:dev`.

### Tugas umum

| Perintah | Keterangan |
| -------------------------------- | --------------------------------------------------------------------- |
| `pnpm run init:dev` | Pasang dependensi, bangun Python bootstrap, lalu jalankan `pnpm run dev` |
| `pnpm run dev` | Mulai aplikasi dalam mode pengembangan |
| `pnpm test` | Uji unit ([Vitest](https://vitest.dev/)) |
| `pnpm run test:integration` | Rangkaian uji integrasi |
| `pnpm run test:e2e` | Uji menyeluruh ([Playwright](https://playwright.dev/)) |
| `pnpm run test:e2e:lifecycle` | Proyek siklus hidup Playwright (pemasangan/unduhan nyata; lihat `e2e/README.md`) |
| `pnpm run typecheck` | Periksa tipe (node + web + e2e + integrasi) |
| `pnpm run lint` / `lint:fix` | Periksa kode dengan linter (ESLint) |
| `pnpm run format` | Format kode (Prettier) |
| `pnpm run build:{win,mac,linux}` | Buat paket distribusi lokal → `dist/` |

Untuk kategori uji, cara menjalankan masing-masing, dan kategori yang sesuai untuk pengujian baru, lihat [`TESTING.md`](TESTING.md).

### Struktur proyek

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
<summary><b>Python bootstrap</b> (backend Git bawaan)</summary>

Aplikasi menyertakan Python mandiri minimal (sekitar 15–20 MB) dengan `pygit2` bawaan, di `bootstrap-python/<platform>/`. Komponen ini menyediakan operasi Git (clone, fetch, ls-remote) sebelum lingkungan ComfyUI mandiri disiapkan. Karena itu aplikasi berfungsi di komputer tanpa `git` sistem.

| Perintah | Fungsi |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm run bootstrap` | Bangun secara lokal melalui `scripts/build-bootstrap-python.mjs` (tidak memerlukan Python sistem). Platform dan arsitektur host dideteksi otomatis; untuk memilih yang lain, berikan `--platform win-x64\|win-arm64\|mac-arm64\|linux-x64`. |
| `pnpm run bootstrap:fetch` | Unduh arsip prabangun dari rilis [`bootstrap-v3`](https://github.com/Comfy-Org/Comfy-Desktop/releases/tag/bootstrap-v3) (lebih cepat). Atur `GITHUB_TOKEN` untuk autentikasi. |

Keduanya menulis ke `bootstrap-python/{win-x64,win-arm64,mac-arm64,linux-x64}/`, yang diabaikan Git. Direktori itu harus ada sebelum menjalankan `pnpm run dev` atau `pnpm run build:*`. `win-arm64` adalah build Windows native pada Arm (NVIDIA RTX Spark, Snapdragon X). Aplikasi memilih `win-<process.arch>` dalam mode pengembangan dan `targetOverrides` milik ToDesktop memilihnya untuk penginstal arm64.

Saat berjalan, proses utama memilih backend Git menurut urutan prioritas ([`src/main/lib/ipc/index.ts`](src/main/lib/ipc/index.ts)): pygit2 bootstrap → pygit2 instalasi mandiri → `git` sistem. Atur `COMFY_FORCE_BOOTSTRAP_GIT=1` (atau jalankan `pnpm run dev:bootstrap`) untuk memeriksa jalur bawaan yang digunakan pada komputer pengguna tanpa Git.

</details>

## Merilis versi

> Build produksi diproses di CI melalui [ToDesktop](https://www.todesktop.com/), bukan dibangun secara lokal. Semua pemelihara dapat merilis versi dengan menjalankan satu alur kerja dan menggabungkan satu PR.

**Untuk menerbitkan rilis:**

1. Buka alur kerja **[Version Bump](../../actions/workflows/version-bump.yml)** → **Run workflow**, lalu pilih:
   - **`channel`** — `stable` untuk rilis resmi (ditetapkan sebagai **Latest**), atau `rc` untuk prarilis pengujian.
   - **`bump`** — `patch` / `minor` / `major`.
2. Alur kerja membuka PR **`chore: bump version to vX.Y.Z`**, dibuat oleh **`cloud-code-bot`** dan diberi label **`Release`**.
3. **Tinjau, setujui, dan gabungkan** PR tersebut.
4. Sisanya otomatis. Penggabungan menambahkan tag `vX.Y.Z`, memicu build ToDesktop, dan mengirim versi baru kepada pengguna Desktop. Tidak perlu membuat tag atau menerbitkan draf secara manual.

<details>
<summary><b>Pipeline dan konfigurasi</b></summary>

Tiga alur kerja di [`.github/workflows/`](.github/workflows/):

| Alur kerja | Pemicu | Peran |
| --------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `version-bump.yml` | Manual (**Run workflow**) | Membuka PR kenaikan versi (dibuat bot) dan memberi label `Release`. |
| `release-from-pr-label.yml` | `pull_request_target: closed` | Setelah PR berlabel `Release` digabungkan, menambahkan tag `vX.Y.Z` dan memicu build. |
| `build-release.yml` | Push tag `v*` | Menjalankan `pnpm run build`, mengunggah sourcemap Datadog, menjalankan `todesktop build`, dan menerbitkan GitHub Release (`stable` → Latest, `-rc` → prarilis). |

Padanan CLI untuk langkah pertama:

```bash
gh workflow run version-bump.yml -f channel=stable -f bump=patch
```

**Konfigurasi GitHub Actions:**

- Variabel `APP_ID` dan rahasia `CLOUD_CODE_BOT_PRIVATE_KEY` — aplikasi GitHub `cloud-code-bot` yang membuka PR kenaikan versi agar semua pemelihara dapat merilis tanpa token pribadi.
- Rahasia `TODESKTOP_ACCESS_TOKEN`, `TODESKTOP_EMAIL` (ToDesktop CLI) dan `DATADOG_API_KEY` (sourcemap RUM).

</details>

## Data dan pemecahan masalah

<details>
<summary><b>Lokasi data</b></summary>

Di Windows/macOS, data aplikasi tersimpan di jalur standar Electron `userData`. Pengembangan dan produksi memakai direktori **terpisah** karena Electron mengambil nama dari `package.json` `name` (`comfyui-desktop-2`) untuk pengembangan, dan dari `productName` (`Comfy Desktop`) pada build yang dipaketkan:

| | Windows | macOS | Linux |
| -------------- | ----------------------------- | ------------------------------------------------- | ----------------------------- |
| **Pengembangan** | `%APPDATA%\comfyui-desktop-2` | `~/Library/Application Support/comfyui-desktop-2` | `~/.config/comfyui-desktop-2` |
| **Produksi** | `%APPDATA%\Comfy Desktop` | `~/Library/Application Support/Comfy Desktop` | `~/.config/Comfy Desktop` |

Pada Linux, aplikasi mengikuti [Spesifikasi Direktori Dasar XDG](https://specifications.freedesktop.org/basedir-spec/latest/) untuk konfigurasi, data, cache, dan status. Direktori pemasangan bawaan adalah `~/ComfyUI-Installs`.

</details>

<details>
<summary><b>Reset / pemasangan bersih</b></summary>

Jika pembaruan manual merusak aplikasi (tampilan polos atau menu tarik-turun tidak berfungsi, biasanya karena profil Chromium lama), skrip [`scripts/reset-*`](scripts/) menghapus seluruh lokasi data yang diketahui. Skrip akan **meminta konfirmasi sebelum menghapus** dan **tidak menyentuh** `~/ComfyUI-Installs`.

Tutup aplikasi terlebih dahulu, lalu:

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

Berikan `--yes` (atau `-Yes` di Windows) untuk melewati permintaan konfirmasi. Setelah pembersihan, pasang ulang dari rilis terbaru. Anda mungkin perlu menambahkan kembali instalasi melalui **“Add existing installation”** karena `installations.json` ikut dihapus.

</details>

## Berkontribusi

Laporan masalah dan pull request dipersilakan. Sebelum membuka PR, jalankan `pnpm run typecheck`, `pnpm run lint`, dan `pnpm test` secara lokal; lihat [Pengembangan](#development). Untuk konvensi pengodean, lihat [`AGENTS.md`](AGENTS.md).

## Komunitas

- 💬 **Discord** — [comfy.org/discord](https://www.comfy.org/discord)
- 🌐 **Situs web** — [comfy.org](https://www.comfy.org)
- 🐛 **Laporan masalah** — [GitHub Issues](https://github.com/Comfy-Org/Comfy-Desktop/issues)
- 🧠 **ComfyUI** — [github.com/Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)
- 📦 **Lingkungan mandiri** — [ComfyUI-Standalone-Environments](https://github.com/Comfy-Org/ComfyUI-Standalone-Environments)

## Lisensi

Comfy Desktop tersedia dengan dua lisensi:

- **[GNU Affero General Public License v3.0 atau lebih baru](LICENSE.md)** — dapat digunakan secara gratis sesuai ketentuan AGPL, termasuk kewajiban membuka kode sumber jika digunakan melalui jaringan.
- **Lisensi komersial** — untuk penggunaan pada produk berpemilik atau layanan yang dihosting, tanpa kewajiban AGPL. Hubungi **[licensing@comfy.org](mailto:licensing@comfy.org)**.

Pengecualian: paket [`@comfyorg/comfyui-desktop-bridge-types`](packages/comfyui-desktop-bridge-types), antarmuka TypeScript untuk bridge antarmuka depan yang dihosting, tetap memakai [Lisensi MIT](packages/comfyui-desktop-bridge-types/LICENSE). Pengecualian hanya berlaku untuk paket ini dan tidak menentukan kewajiban lisensi komponen repositori lain atau distribusi gabungan.

© Comfy Org.
