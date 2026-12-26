# CfUImium

[English](README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [العربية](README.ar.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · **Türkçe**

Yalnızca yerel kullanım için 1.1.10-local.1 sürümü. Değişiklikler © 2332, yapay zekâ desteğiyle. Masaüstü telemetrisi, sunucuda barındırılan oturumlar ve yerleşik bulut oturumu açma özelliği devre dışıdır.

CfUImium, Comfy Desktop v1.1.10’un bağımsız olarak değiştirilmiş bir sürümüdür. Değişiklik tarihi: 29 Kasım 2026.
Özgün projenin telif hakkı © Comfy Org’a aittir. Ürün ve hizmet markaları ilgili hak sahiplerine aittir.
CfUImium, herhangi bir garanti olmaksızın AGPL-3.0-or-later lisansıyla dağıtılır. Bu lisans uyarınca değiştirebilir ve yeniden dağıtabilirsiniz.
Kurulumdaki kaynak dizini `LICENSE.txt` ve `CfUImium-source.zip` dosyalarını içerir.

## Windows yükleyicisini derleme

Node 22 ve pnpm 10.28.1 kullanın. PowerShell'i kaynak kod dizininde açın. Aşağıdaki komutları çalıştırın. Git arşivi bu sürümün kaynak kodunu içermelidir. Sağlanan ZIP'i kullanıyorsanız dosyayı `resources/CfUImium-source.zip` konumuna kopyalayın. Bu durumda `git archive` komutunu çalıştırmayın.

```powershell
git archive --format=zip -o resources/CfUImium-source.zip HEAD
pnpm install --frozen-lockfile
pnpm run bootstrap
pnpm run build
pnpm exec electron-builder --win --x64 --publish never --config.npmRebuild=false
```

## Özgün proje belgeleri • Comfy Desktop v1.1.10

<div align="center">

<img src="assets/Comfy_Logo_x512.png" alt="Comfy Desktop" width="128" />

# Comfy Desktop

**Bağımlılıklarla uğraşmadan [ComfyUI](https://github.com/Comfy-Org/ComfyUI) kurun, çalıştırın ve yönetin; hepsi tek uygulamada.**

[![Release](https://img.shields.io/github/v/release/Comfy-Org/Comfy-Desktop?display_name=tag&style=flat&label=release&color=4f46e5)](https://github.com/Comfy-Org/Comfy-Desktop/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/Comfy-Org/Comfy-Desktop/ci.yml?branch=main&style=flat&label=CI)](https://github.com/Comfy-Org/Comfy-Desktop/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/Comfy-Org/Comfy-Desktop?style=flat&color=blue)](LICENSE.md)
[![Stars](https://img.shields.io/github/stars/Comfy-Org/Comfy-Desktop?style=flat&logo=github&color=f5c518)](https://github.com/Comfy-Org/Comfy-Desktop/stargazers)
[![Discord](https://img.shields.io/badge/Discord-comfy.org-5865F2?style=flat&logo=discord&logoColor=white)](https://www.comfy.org/discord)
![Platforms](https://img.shields.io/badge/platforms-Windows%20·%20macOS-555?style=flat)

[**İndir**](#download) · [**Başlarken**](#getting-started) · [**Katkıda bulunma**](#development) · [**Discord**](https://www.comfy.org/discord)

</div>

---

Comfy Desktop, düğüm tabanlı üretken yapay zekâ motoru **ComfyUI** için resmî masaüstü uygulamasıdır. ComfyUI’yi kendi kendine yeterli, GPU’ya hazır bir ortama kurar; **birden fazla bağımsız kurulumu yan yana çalıştırmanıza** olanak tanır ve bunları güncel tutar. Böylece Python, CUDA ve pip ile uğraşmak yerine iş akışları oluşturabilirsiniz.

<div align="center">
  
</div>

## Özellikler

- 🧩 **Yan yana birden fazla kurulum** — her biri kendi sürümüne, modellerine ve özel düğümlerine sahip, dilediğiniz sayıda bağımsız ComfyUI kurulumu çalıştırın. Çakışma olmadan aralarında geçiş yapın.
- 📦 **Yalıtılmış, GPU’ya hazır ortamlar** — her kurulum taşınabilir bir Python ve önceden derlenmiş PyTorch ve GPU wheel paketleriyle gelir. Kurulum sırasında pip/uv hatası veya CUDA belirsizliği yaşamazsınız.
- 🔄 **Tek tıklamayla güncelleme** — ComfyUI’yi ve özel düğümleri yerinde, en son sürüme güncelleyin. Terminal, Git veya birkaç gigabaytlık ortamın yeniden indirilmesi gerekmez.
- 📸 **Anlık görüntü ve geri alma** — kurulumu yedekleyin; güncelleme veya özel düğüm sorun çıkarırsa geri yükleyin.
- 📥 **Mevcut kurulumunuzu kullanın** — taşınabilir, Git ile yapılmış veya önceki masaüstü sürümünden kalmış ComfyUI kurulumlarını yerinde içe aktarın ve taşıyın.
- 🖥️ **Çoklu platform desteği** — Windows, macOS ve Linux.
- ⬆️ **Yerleşik otomatik güncellemeler** — uygulama kendini güncel tutar.
- 🛠️ **Sistem Git’i olmadan çalışır** — küçük bir Python ve `pygit2` önyüklemesi içerir; böylece temiz bir makinede de klonlama yapılabilir.

<a name="download"></a>

## İndirme

<div align="center">

[![Download Comfy Desktop](https://img.shields.io/badge/⬇%20Download%20Comfy%20Desktop-Windows%20·%20macOS-4f46e5?style=for-the-badge)](https://dl.todesktop.com/241130tqe9q3y)

**[dl.todesktop.com/241130tqe9q3y](https://dl.todesktop.com/241130tqe9q3y)** — tek bağlantı, platformunuzu otomatik algılar.

</div>

> **ComfyUI’yi ilk kez mi kullanıyorsunuz?** Uygulamayı indirin, yükleyin ve açın. İlk kurulumunuzun adımlarını gösterir; terminal gerekmez.

**Gereksinimler:** Windows, macOS (Apple Silicon) veya Linux. İyi performans için ayrı bir GPU (NVIDIA/AMD) ya da Apple Silicon önerilir, ancak zorunlu değildir.

<details>
<summary><b>Platforma göre kurulum yönergeleri</b></summary>

**Windows** — NSIS yükleyicisini (`.exe`) çalıştırın ve uygulamayı Başlat menüsünden veya masaüstü kısayolundan açın.

**macOS** — `.dmg` dosyasını açın, **Comfy Desktop** uygulamasını Uygulamalar klasörüne sürükleyin ve oradan başlatın.

**Linux** — `.deb` (Debian/Ubuntu) için indirdiğiniz dizinde aşağıdaki komutu çalıştırın:

```bash
sudo apt install ./*.deb
```

AppImage:

```bash
chmod +x ./*.AppImage
./*.AppImage --no-sandbox
```

Ardından uygulamayı uygulama menünüzden açın.

</details>

<a name="getting-started"></a>

## Başlarken

1. İşletim sisteminize uygun Comfy Desktop’ı **indirin ve kurun** (yukarıya bakın).
2. **Uygulamayı açın.**
3. **Yeni kurulum oluşturun** — bağımsız ve GPU’ya hazır bir ortam seçin; Comfy Desktop ortamı sizin için indirip hazırlar. Zaten bir ComfyUI kurulumunuz varsa onu içe aktarın.
4. **Launch’a tıklayın** — uygulama ComfyUI’yi başlatıp açar ve çalışmaya hazır hâle getirir.

Artık yeni kurulumlar ekleyebilir, riskli değişikliklerden önce anlık görüntü alabilir ve ComfyUI’yi ya da özel düğümlerini her kurulum için ayrı ayrı güncelleyebilirsiniz.

<a name="development"></a>

## Geliştirme

Katkılar memnuniyetle karşılanır. Uygulama [electron-vite](https://electron-vite.org/) ile derlenen bir [Electron](https://www.electronjs.org/) + [Vue 3](https://vuejs.org/) + [TypeScript](https://www.typescriptlang.org/) projesidir.

### Ön koşullar

- [**Node.js**](https://nodejs.org/) v22 LTS veya üzeri
- [**pnpm**](https://pnpm.io/) v10 veya üzeri (Corepack aracılığıyla)

```bash
nvm install 22 && nvm use 22   # recommended — https://github.com/nvm-sh/nvm
corepack enable                # enables pnpm (bundled with Node)
```

### Kurulum

```bash
git clone https://github.com/Comfy-Org/Comfy-Desktop.git
cd Comfy-Desktop
pnpm run init
```

Yeni bir klon için tek başına `pnpm run init` yeterlidir: önce `pnpm install` komutunu (`postinstall` ve Husky kancalarıyla), ardından paketlenen önyükleme Python’unu derlemek için `pnpm run bootstrap` komutunu çalıştırır (aşağıya bakın).

### Geliştirme modunda çalıştırma

```bash
pnpm run dev               # Windows / macOS
./linux-dev.sh             # Linux
```

Windows/macOS’ta yeni bir klonu hazırlamak ve uygulamayı başlatmak için tek komut yeterlidir: `pnpm run init:dev`.

### Sık kullanılan işlemler

| Komut | Açıklama |
| -------------------------------- | --------------------------------------------------------------------- |
| `pnpm run init:dev` | Bağımlılıkları yükle, önyükleme Python’unu derle, ardından `pnpm run dev` komutunu çalıştır |
| `pnpm run dev` | Uygulamayı geliştirme modunda başlat |
| `pnpm test` | Birim testleri ([Vitest](https://vitest.dev/)) |
| `pnpm run test:integration` | Entegrasyon testi paketi |
| `pnpm run test:e2e` | Uçtan uca testler ([Playwright](https://playwright.dev/)) |
| `pnpm run test:e2e:lifecycle` | Playwright yaşam döngüsü projesi (gerçek kurulumlar ve indirmeler; bkz. `e2e/README.md`) |
| `pnpm run typecheck` | Tür denetimi (node + web + e2e + entegrasyon) |
| `pnpm run lint` / `lint:fix` | Kod denetimi (ESLint) |
| `pnpm run format` | Kod biçimlendirme (Prettier) |
| `pnpm run build:{win,mac,linux}` | Yerel dağıtım paketlerini derle → `dist/` |

Test kategorileri, bunları çalıştırma yöntemleri ve yeni bir testin hangi kategoriye girdiği hakkında [`TESTING.md`](TESTING.md) dosyasına bakın.

### Proje yapısı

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
<summary><b>Önyükleme Python’u</b> (paketlenen Git arka ucu)</summary>

Uygulama `bootstrap-python/<platform>/` altında `pygit2` içeren küçük ve bağımsız bir Python (yaklaşık 15–20 MB) sunar. Bağımsız ComfyUI ortamı henüz oluşturulmamışken Git işlemlerini (clone, fetch, ls-remote) sağlar. Böylece uygulama, sistem `git` kurulmamış makinelerde çalışır.

| Komut | İşlevi |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm run bootstrap` | `scripts/build-bootstrap-python.mjs` ile yerel olarak derler (sistem Python’u gerekmez). Ana makinenin platformunu ve mimarisini otomatik algılar; farklı bir hedef için `--platform win-x64\|win-arm64\|mac-arm64\|linux-x64` kullanın. |
| `pnpm run bootstrap:fetch` | [`bootstrap-v3`](https://github.com/Comfy-Org/Comfy-Desktop/releases/tag/bootstrap-v3) sürümünden önceden derlenmiş bir arşiv indirir (daha hızlıdır). Kimlik doğrulamak için `GITHUB_TOKEN` ayarlayın. |

İki komut da dosyaları Git’in yok saydığı `bootstrap-python/{win-x64,win-arm64,mac-arm64,linux-x64}/` dizinine yazar. `pnpm run dev` veya `pnpm run build:*` çalıştırılmadan önce bu dizin bulunmalıdır. `win-arm64`, Windows on Arm için yerel derlemedir (NVIDIA RTX Spark, Snapdragon X). Uygulama geliştirme modunda `win-<process.arch>` seçer; arm64 yükleyicisi için bunu ToDesktop’un `targetOverrides` ayarları seçer.

Çalışma zamanında ana süreç Git arka ucunu şu sırayla seçer ([`src/main/lib/ipc/index.ts`](src/main/lib/ipc/index.ts)): önyüklemenin pygit2’si → bağımsız kurulumun pygit2’si → sistem `git`. Git’siz kullanıcılara gönderilen paketli yolu doğrulamak için `COMFY_FORCE_BOOTSTRAP_GIT=1` ayarlayın veya `pnpm run dev:bootstrap` çalıştırın.

</details>

## Sürüm yayımlama

> Üretim derlemeleri CI içinde [ToDesktop](https://www.todesktop.com/) aracılığıyla hazırlanır; yerel derleme yapılmaz. Her bakımcı bir iş akışı çalıştırıp bir PR birleştirerek sürüm yayımlayabilir.

**Bir sürüm yayımlamak için:**

1. **[Version Bump](../../actions/workflows/version-bump.yml)** iş akışını açın → **Run workflow** ve seçenekleri belirleyin:
   - **`channel`** — resmî sürüm için `stable` (**Latest** olarak işaretlenir), test ön sürümü için `rc`.
   - **`bump`** — `patch` / `minor` / `major`.
2. İş akışı, **`cloud-code-bot`** tarafından oluşturulan ve **`Release`** etiketli **`chore: bump version to vX.Y.Z`** PR’sini açar.
3. PR’yi **inceleyin, onaylayın ve birleştirin**.
4. Gerisi otomatiktir. Birleştirme `vX.Y.Z` etiketini oluşturur; bu, ToDesktop derlemesini tetikler ve yeni sürümü masaüstü kullanıcılarına ulaştırır. Elle etiketlemek veya taslak yayımlamak gerekmez.

<details>
<summary><b>İşlem hattı ve yapılandırma</b></summary>

[`.github/workflows/`](.github/workflows/) konumundaki üç iş akışı:

| İş akışı | Tetikleyici | İşlev |
| --------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `version-bump.yml` | Elle (**Run workflow**) | Botun oluşturduğu sürüm artırma PR’sini açar ve `Release` etiketi ekler. |
| `release-from-pr-label.yml` | `pull_request_target: closed` | `Release` etiketli bir PR birleştirildiğinde `vX.Y.Z` etiketi oluşturur ve derlemeyi başlatır. |
| `build-release.yml` | `v*` etiketinin push edilmesi | `pnpm run build` çalıştırır, Datadog kaynak eşlemelerini yükler, `todesktop build` çalıştırır ve GitHub Release’i yayımlar (`stable` → Latest, `-rc` → ön sürüm). |

İlk adımın CLI karşılığı:

```bash
gh workflow run version-bump.yml -f channel=stable -f bump=patch
```

**GitHub Actions yapılandırması:**

- `APP_ID` değişkeni ve `CLOUD_CODE_BOT_PRIVATE_KEY` gizli değeri — sürüm artırma PR’sini `cloud-code-bot` GitHub uygulaması açar. Böylece bakımcılar kişisel belirteç kullanmadan sürüm yayımlayabilir.
- Gizli değerler: `TODESKTOP_ACCESS_TOKEN`, `TODESKTOP_EMAIL` (ToDesktop CLI) ve `DATADOG_API_KEY` (RUM kaynak eşlemeleri).

</details>

## Veriler ve sorun giderme

<details>
<summary><b>Veri konumları</b></summary>

Windows/macOS’ta uygulama verileri standart Electron `userData` yolunda bulunur. Geliştirme ve üretim **ayrı** dizinler kullanır: Electron adı geliştirmede `package.json` dosyasının `name` alanından (`comfyui-desktop-2`), paketli derlemelerde ise `productName` alanından (`Comfy Desktop`) alır:

| | Windows | macOS | Linux |
| -------------- | ----------------------------- | ------------------------------------------------- | ----------------------------- |
| **Geliştirme** | `%APPDATA%\comfyui-desktop-2` | `~/Library/Application Support/comfyui-desktop-2` | `~/.config/comfyui-desktop-2` |
| **Üretim** | `%APPDATA%\Comfy Desktop` | `~/Library/Application Support/Comfy Desktop` | `~/.config/Comfy Desktop` |

Linux’ta yapılandırma, veri, önbellek ve durum için [XDG Temel Dizin Belirtimi](https://specifications.freedesktop.org/basedir-spec/latest/) izlenir. Varsayılan kurulum dizini `~/ComfyUI-Installs` yoludur.

</details>

<details>
<summary><b>Sıfırlama / temiz kurulum</b></summary>

Elle güncellemeden sonra arayüz bozulursa (stiller yoksa veya açılır listeler çalışmıyorsa; genellikle eski Chromium profili nedeniyle), [`scripts/reset-*`](scripts/) yardımcıları bilinen tüm veri konumlarını temizler. **Silmeden önce onay isterler** ve `~/ComfyUI-Installs` dizinine **dokunmazlar**.

Önce uygulamadan çıkın, ardından:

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

Onay sorusunu atlamak için `--yes` (Windows’ta `-Yes`) kullanın. Temizlikten sonra en son sürümü yeniden kurun. `installations.json` dosyası da silindiğinden, kurulumları **“Add existing installation”** ile yeniden eklemeniz gerekebilir.

</details>

## Katkıda bulunma

Sorun bildirimleri ve pull request’ler memnuniyetle karşılanır. PR açmadan önce `pnpm run typecheck`, `pnpm run lint` ve `pnpm test` komutlarını yerel olarak çalıştırın; bkz. [Geliştirme](#development). Kodlama kuralları için [`AGENTS.md`](AGENTS.md) dosyasına bakın.

## Topluluk

- 💬 **Discord** — [comfy.org/discord](https://www.comfy.org/discord)
- 🌐 **Web sitesi** — [comfy.org](https://www.comfy.org)
- 🐛 **Sorun bildirimleri** — [GitHub Issues](https://github.com/Comfy-Org/Comfy-Desktop/issues)
- 🧠 **ComfyUI** — [github.com/Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)
- 📦 **Bağımsız ortamlar** — [ComfyUI-Standalone-Environments](https://github.com/Comfy-Org/ComfyUI-Standalone-Environments)

## Lisans

Comfy Desktop iki lisans seçeneğiyle sunulur:

- **[GNU Affero Genel Kamu Lisansı v3.0 veya üzeri](LICENSE.md)** — ağ üzerinden kullanımda kaynak kodunu açıklama yükümlülüğü dâhil, AGPL koşullarına bağlı olarak ücretsiz kullanım.
- **Ticari lisans** — AGPL yükümlülükleri olmadan tescilli ürünlerde veya barındırılan hizmetlerde kullanım için. İletişim: **[licensing@comfy.org](mailto:licensing@comfy.org)**.

İstisna: barındırılan ön yüz köprüsünün TypeScript arayüzü olan [`@comfyorg/comfyui-desktop-bridge-types`](packages/comfyui-desktop-bridge-types) paketi [MIT Lisansı](packages/comfyui-desktop-bridge-types/LICENSE) kapsamında kalır. Bu istisna yalnızca bu paket için geçerlidir; deponun diğer bileşenlerinin veya birleşik dağıtımların lisans yükümlülüklerini belirlemez.

© Comfy Org.
