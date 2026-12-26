# CfUImium

[English](README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · **العربية** · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md)

الإصدار المحلي فقط 1.1.10-local.1. حقوق التعديلات © 2332 بمساعدة الذكاء الاصطناعي. عُطّل جمع بيانات الاستخدام من تطبيق سطح المكتب والجلسات المستضافة وتسجيل الدخول السحابي المدمج.

CfUImium تعديل مستقل لـ Comfy Desktop v1.1.10، بتاريخ 29 نوفمبر 2026.
حقوق نشر المشروع الأصلي © Comfy Org. العلامات التجارية لمنتجاته وخدماته ملك لأصحابها.
يُوزّع CfUImium بموجب ترخيص AGPL-3.0-or-later من دون ضمان. يمكنك تعديله وإعادة توزيعه وفقًا لهذا الترخيص.
يتضمن مجلد الموارد بعد التثبيت الملفين `LICENSE.txt` و`CfUImium-source.zip`.

## بناء برنامج التثبيت لنظام Windows

استخدم Node 22. استخدم pnpm 10.28.1. افتح PowerShell في مجلد الشيفرة المصدرية. شغّل الأوامر التالية. يجب أن يتضمن أرشيف Git الشيفرة المصدرية لهذا الإصدار. إذا بدأت بملف ZIP المرفق، فانسخه إلى `resources/CfUImium-source.zip`. لا تشغّل `git archive` في هذه الحالة.

```powershell
git archive --format=zip -o resources/CfUImium-source.zip HEAD
pnpm install --frozen-lockfile
pnpm run bootstrap
pnpm run build
pnpm exec electron-builder --win --x64 --publish never --config.npmRebuild=false
```

## توثيق المشروع الأصلي • Comfy Desktop v1.1.10

<div align="center">

<img src="assets/Comfy_Logo_x512.png" alt="Comfy Desktop" width="128" />

# Comfy Desktop

**ثبّت [ComfyUI](https://github.com/Comfy-Org/ComfyUI) وشغّله وأدِره من تطبيق واحد، من دون عناء إعداد التبعيات.**

[![Release](https://img.shields.io/github/v/release/Comfy-Org/Comfy-Desktop?display_name=tag&style=flat&label=release&color=4f46e5)](https://github.com/Comfy-Org/Comfy-Desktop/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/Comfy-Org/Comfy-Desktop/ci.yml?branch=main&style=flat&label=CI)](https://github.com/Comfy-Org/Comfy-Desktop/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/Comfy-Org/Comfy-Desktop?style=flat&color=blue)](LICENSE.md)
[![Stars](https://img.shields.io/github/stars/Comfy-Org/Comfy-Desktop?style=flat&logo=github&color=f5c518)](https://github.com/Comfy-Org/Comfy-Desktop/stargazers)
[![Discord](https://img.shields.io/badge/Discord-comfy.org-5865F2?style=flat&logo=discord&logoColor=white)](https://www.comfy.org/discord)
![Platforms](https://img.shields.io/badge/platforms-Windows%20·%20macOS-555?style=flat)

[**التنزيل**](#download) · [**البدء**](#getting-started) · [**المساهمة**](#development) · [**Discord**](https://www.comfy.org/discord)

</div>

---

‏Comfy Desktop هو تطبيق سطح المكتب الرسمي لـ **ComfyUI**، محرك الذكاء الاصطناعي التوليدي القائم على العُقد. يثبّت ComfyUI في بيئة مستقلة جاهزة لاستخدام وحدة معالجة الرسوميات، ويتيح لك **تشغيل عدة إعدادات مستقلة جنبًا إلى جنب**، ويحافظ على حداثتها. وهكذا تتفرغ لبناء سير عملك بدلًا من معالجة مشكلات Python وCUDA وpip.

<div align="center">
  
</div>

## الميزات

- 🧩 **عمليات تثبيت متعددة جنبًا إلى جنب** — شغّل أي عدد من إعدادات ComfyUI المستقلة، لكلٍّ منها إصدارها ونماذجها وعُقدها المخصّصة. انتقل بينها من دون تعارض.
- 📦 **بيئات معزولة جاهزة لاستخدام وحدة معالجة الرسوميات** — يتضمن كل تثبيت نسخة Python قابلة للنقل وحزم wheel مبنية مسبقًا لـ PyTorch ووحدة معالجة الرسوميات. لا مشكلات pip/uv ولا مفاجآت CUDA عند التثبيت.
- 🔄 **تحديث بنقرة واحدة** — حدّث ComfyUI والعُقد المخصّصة إلى أحدث إصدار في مكانها. لا حاجة إلى طرفية أو Git أو إعادة تنزيل البيئة التي يبلغ حجمها عدة غيغابايت.
- 📸 **لقطات واستعادة** — احفظ نسخة احتياطية من التثبيت واستعدها إذا سبّب تحديث أو عقدة مخصصة مشكلة.
- 📥 **استخدم إعدادك الحالي** — اعتمد عمليات تثبيت ComfyUI الموجودة ورحّلها في مكانها، سواء كانت محمولة أو من Git أو من تطبيق سطح مكتب سابق.
- 🖥️ **متعدد المنصات** — Windows وmacOS وLinux.
- ⬆️ **تحديث تلقائي مدمج** — يحافظ التطبيق على حداثة نسخته تلقائيًا.
- 🛠️ **يعمل من دون Git مثبت في النظام** — يتضمن نسخة Python صغيرة ومكوّن `pygit2` للتهيئة الأولية، مما يتيح استنساخ المستودعات على جهاز جديد.

<a name="download"></a>

## التنزيل

<div align="center">

[![Download Comfy Desktop](https://img.shields.io/badge/⬇%20Download%20Comfy%20Desktop-Windows%20·%20macOS-4f46e5?style=for-the-badge)](https://dl.todesktop.com/241130tqe9q3y)

**[dl.todesktop.com/241130tqe9q3y](https://dl.todesktop.com/241130tqe9q3y)** — رابط واحد يكتشف منصتك تلقائيًا.

</div>

> **تستخدم ComfyUI للمرة الأولى؟** نزّل التطبيق وثبّته وافتحه. سيرشدك إلى إنشاء إعدادك الأول، من دون استخدام الطرفية.

**المتطلبات:** Windows أو macOS ‏(Apple Silicon) أو Linux. يُنصح بوحدة معالجة رسوميات منفصلة (NVIDIA أو AMD) أو جهاز Apple Silicon للحصول على أداء جيد، لكن ذلك غير إلزامي.

<details>
<summary><b>تعليمات التثبيت حسب المنصة</b></summary>

**Windows** — شغّل برنامج تثبيت NSIS ‏(`.exe`)، ثم افتح التطبيق من قائمة «ابدأ» أو اختصار سطح المكتب.

**macOS** — افتح `.dmg` واسحب **Comfy Desktop** إلى مجلد Applications، ثم افتحه من هناك.

**Linux** — لحزمة `.deb` ‏(Debian/Ubuntu)، نفّذ الأمر من المجلد الذي نزّلتها إليه:

```bash
sudo apt install ./*.deb
```

AppImage:

```bash
chmod +x ./*.AppImage
./*.AppImage --no-sandbox
```

ثم شغّل التطبيق من قائمة التطبيقات.

</details>

<a name="getting-started"></a>

## البدء

1. **نزّل وثبّت** Comfy Desktop لنظام تشغيلك (راجع أعلاه).
2. **افتح التطبيق.**
3. **أنشئ تثبيتًا جديدًا** — اختر بيئة مستقلة جاهزة لاستخدام وحدة معالجة الرسوميات، وسينزّلها Comfy Desktop ويهيئها لك. وإذا كان ComfyUI مثبتًا لديك بالفعل، فاستورده بدلًا من ذلك.
4. **اضغط Launch** — يبدأ التطبيق تشغيل ComfyUI ويفتحه لتباشر العمل.

بعد ذلك يمكنك إضافة عمليات تثبيت، وأخذ لقطات قبل التغييرات المحفوفة بالمخاطر، وتحديث ComfyUI أو عُقده المخصصة لكل تثبيت على حدة.

<a name="development"></a>

## التطوير

المساهمات مرحّب بها. التطبيق مشروع يستخدم [Electron](https://www.electronjs.org/) و[Vue 3](https://vuejs.org/) و[TypeScript](https://www.typescriptlang.org/) ومبني باستخدام [electron-vite](https://electron-vite.org/).

### المتطلبات المسبقة

- [**Node.js**](https://nodejs.org/) الإصدار v22 LTS أو أحدث
- [**pnpm**](https://pnpm.io/) الإصدار v10 أو أحدث (عبر Corepack)

```bash
nvm install 22 && nvm use 22   # recommended — https://github.com/nvm-sh/nvm
corepack enable                # enables pnpm (bundled with Node)
```

### الإعداد

```bash
git clone https://github.com/Comfy-Org/Comfy-Desktop.git
cd Comfy-Desktop
pnpm run init
```

يكفي تنفيذ `pnpm run init` مرة واحدة عند استنساخ المستودع حديثًا: يشغّل `pnpm install` (مع خطافات `postinstall` وHusky) ثم `pnpm run bootstrap` لبناء نسخة Python المضمّنة للتهيئة الأولية (انظر أدناه).

### التشغيل في وضع التطوير

```bash
pnpm run dev               # Windows / macOS
./linux-dev.sh             # Linux
```

على Windows وmacOS، يمكنك تهيئة نسخة مستنسخة حديثًا وبدء التطبيق بأمر واحد: `pnpm run init:dev`.

### المهام الشائعة

| الأمر | الوصف |
| -------------------------------- | --------------------------------------------------------------------- |
| `pnpm run init:dev` | تثبيت التبعيات وبناء Python للتهيئة الأولية ثم تشغيل `pnpm run dev` |
| `pnpm run dev` | بدء التطبيق في وضع التطوير |
| `pnpm test` | اختبارات الوحدات ([Vitest](https://vitest.dev/)) |
| `pnpm run test:integration` | مجموعة اختبارات التكامل |
| `pnpm run test:e2e` | اختبارات شاملة من البداية إلى النهاية ([Playwright](https://playwright.dev/)) |
| `pnpm run test:e2e:lifecycle` | مشروع Playwright لاختبار دورة الحياة (تثبيت وتنزيل فعليان؛ راجع `e2e/README.md`) |
| `pnpm run typecheck` | فحص الأنواع (node والويب وe2e والتكامل) |
| `pnpm run lint` / `lint:fix` | فحص الشيفرة باستخدام ESLint |
| `pnpm run format` | تنسيق الشيفرة باستخدام Prettier |
| `pnpm run build:{win,mac,linux}` | بناء حزم التوزيع محليًا في `dist/` |

راجع [`TESTING.md`](TESTING.md) للتعرّف على فئات الاختبارات وطريقة تشغيل كل فئة وتحديد الفئة المناسبة لأي اختبار جديد.

### بنية المشروع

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
<summary><b>نسخة Python للتهيئة الأولية</b> (واجهة Git الخلفية المضمّنة)</summary>

يتضمن التطبيق نسخة Python مستقلة وصغيرة (نحو 15–20 ميغابايت) مع `pygit2` في `bootstrap-python/<platform>/`. وتوفر عمليات Git ‏(clone وfetch وls-remote) قبل إنشاء أي بيئة ComfyUI مستقلة، ليعمل التطبيق على أجهزة لا تحتوي على `git` مثبت في النظام.

| الأمر | الوظيفة |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm run bootstrap` | البناء محليًا بواسطة `scripts/build-bootstrap-python.mjs` (لا حاجة إلى Python مثبت في النظام). يكتشف منصة المضيف ومعماريته تلقائيًا؛ لاختيار هدف آخر، مرّر `--platform win-x64\|win-arm64\|mac-arm64\|linux-x64`. |
| `pnpm run bootstrap:fetch` | تنزيل أرشيف جاهز من الإصدار [`bootstrap-v3`](https://github.com/Comfy-Org/Comfy-Desktop/releases/tag/bootstrap-v3) (أسرع). اضبط `GITHUB_TOKEN` للمصادقة. |

يكتب الأمران الملفات في `bootstrap-python/{win-x64,win-arm64,mac-arm64,linux-x64}/` (يتجاهله Git). يجب أن يكون المجلد موجودًا قبل تشغيل `pnpm run dev` أو `pnpm run build:*`. ‏`win-arm64` هو البناء الأصلي لنظام Windows on Arm ‏(NVIDIA RTX Spark وSnapdragon X). يختار التطبيق `win-<process.arch>` في وضع التطوير، وتختاره إعدادات `targetOverrides` الخاصة بـ ToDesktop لبرنامج تثبيت arm64.

أثناء التشغيل، تختار العملية الرئيسية واجهة Git الخلفية بهذا الترتيب ([`src/main/lib/ipc/index.ts`](src/main/lib/ipc/index.ts)): ‏pygit2 للتهيئة الأولية ← ‏pygit2 للتثبيت المستقل ← ‏`git` المثبت في النظام. اضبط `COMFY_FORCE_BOOTSTRAP_GIT=1` (أو شغّل `pnpm run dev:bootstrap`) للتحقق من المسار المضمّن الذي يُشحن للمستخدمين الذين ليس لديهم Git.

</details>

## إصدار النسخ

> تُنشأ إصدارات الإنتاج عبر [ToDesktop](https://www.todesktop.com/) في نظام CI، ولا يُبنى شيء محليًا. يستطيع أي مسؤول صيانة إصدار نسخة بتشغيل سير عمل واحد ودمج طلب سحب واحد.

**لنشر إصدار:**

1. افتح سير العمل **[Version Bump](../../actions/workflows/version-bump.yml)** ثم اختر **Run workflow** وحدّد الخيارات:
   - **`channel`** — ‏`stable` لإصدار رسمي (يصبح **Latest**) أو `rc` لبناء اختباري قبل الإصدار.
   - **`bump`** — ‏`patch` أو `minor` أو `major`.
2. يفتح سير العمل طلب السحب **`chore: bump version to vX.Y.Z`** باسم **`cloud-code-bot`** وبوسم **`Release`**.
3. **راجِع طلب السحب ووافق عليه ثم ادمجه**.
4. تتم بقية الخطوات تلقائيًا. ينشئ الدمج الوسم `vX.Y.Z`، فيشغّل بناء ToDesktop ويوصل الإصدار الجديد إلى مستخدمي تطبيق سطح المكتب. لا تحتاج إلى وضع وسم يدويًا أو نشر مسودة.

<details>
<summary><b>مسار البناء والإعداد</b></summary>

توجد ثلاثة مسارات عمل في [`.github/workflows/`](.github/workflows/):

| سير العمل | المُشغّل | الدور |
| --------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `version-bump.yml` | يدوي (**Run workflow**) | يفتح طلب السحب لرفع رقم الإصدار (ينشئه البوت) ويضع عليه الوسم `Release`. |
| `release-from-pr-label.yml` | `pull_request_target: closed` | عند دمج طلب سحب موسوم بـ `Release`، ينشئ الوسم `vX.Y.Z` ويشغّل عملية البناء. |
| `build-release.yml` | دفع وسم `v*` | يشغّل `pnpm run build`، ويرفع خرائط المصدر إلى Datadog، ويشغّل `todesktop build`، وينشر إصدار GitHub ‏(`stable` بوصفه Latest، و`-rc` بوصفه إصدارًا تمهيديًا). |

ما يعادل الخطوة الأولى في سطر الأوامر:

```bash
gh workflow run version-bump.yml -f channel=stable -f bump=patch
```

**إعداد GitHub Actions:**

- المتغيّر `APP_ID` والسر `CLOUD_CODE_BOT_PRIVATE_KEY` — يفتح تطبيق GitHub ‏`cloud-code-bot` طلب السحب لرفع رقم الإصدار ليتمكن أي مسؤول صيانة من نشر إصدار من دون رمز شخصي.
- الأسرار `TODESKTOP_ACCESS_TOKEN` و`TODESKTOP_EMAIL` (لسطر أوامر ToDesktop) و`DATADOG_API_KEY` (لخرائط مصدر RUM).

</details>

## البيانات واستكشاف الأخطاء وإصلاحها

<details>
<summary><b>مواقع البيانات</b></summary>

على Windows وmacOS، توجد بيانات التطبيق تحت مسار Electron القياسي `userData`. يستخدم وضع التطوير والإصدار الإنتاجي مجلدات **منفصلة** لأن Electron يستمد الاسم في التطوير من حقل `name` ‏(`comfyui-desktop-2`) في `package.json`، وفي الحزم المبنية من `productName` ‏(`Comfy Desktop`):

| | Windows | macOS | Linux |
| -------------- | ----------------------------- | ------------------------------------------------- | ----------------------------- |
| **التطوير** | `%APPDATA%\comfyui-desktop-2` | `~/Library/Application Support/comfyui-desktop-2` | `~/.config/comfyui-desktop-2` |
| **الإنتاج** | `%APPDATA%\Comfy Desktop` | `~/Library/Application Support/Comfy Desktop` | `~/.config/Comfy Desktop` |

على Linux، يتّبع التطبيق [مواصفة الدليل الأساسي XDG](https://specifications.freedesktop.org/basedir-spec/latest/) للإعدادات والبيانات والذاكرة المؤقتة والحالة. مجلد التثبيت الافتراضي هو `~/ComfyUI-Installs`.

</details>

<details>
<summary><b>إعادة الضبط أو التثبيت النظيف</b></summary>

إذا تعطّل التطبيق بعد تحديث يدوي (اختفاء التنسيق أو تعطّل القوائم المنسدلة، غالبًا بسبب ملف مستخدم Chromium قديم)، تمسح الأدوات [`scripts/reset-*`](scripts/) كل مواقع البيانات المعروفة. وهي **تطلب تأكيدًا قبل الحذف** و**لا تمسّ** المجلد `~/ComfyUI-Installs`.

اخرج من التطبيق أولًا، ثم:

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

مرّر `--yes` (أو `-Yes` على Windows) لتخطّي طلب التأكيد. بعد التنظيف أعد التثبيت من أحدث إصدار. قد تحتاج إلى إضافة عمليات التثبيت مجددًا من خلال **«Add existing installation»** لأن `installations.json` يُمسح أيضًا.

</details>

## المساهمة

نرحّب ببلاغات المشكلات وطلبات السحب. قبل فتح طلب سحب، شغّل `pnpm run typecheck` و`pnpm run lint` و`pnpm test` محليًا؛ راجع [التطوير](#development). ولمعرفة قواعد كتابة الشيفرة، راجع [`AGENTS.md`](AGENTS.md).

## المجتمع

- 💬 **Discord** — [comfy.org/discord](https://www.comfy.org/discord)
- 🌐 **الموقع** — [comfy.org](https://www.comfy.org)
- 🐛 **بلاغات المشكلات** — [مشكلات GitHub](https://github.com/Comfy-Org/Comfy-Desktop/issues)
- 🧠 **ComfyUI** — [github.com/Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)
- 📦 **البيئات المستقلة** — [ComfyUI-Standalone-Environments](https://github.com/Comfy-Org/ComfyUI-Standalone-Environments)

## الترخيص

يتوفر Comfy Desktop بترخيصين:

- **[رخصة GNU أفيرو العمومية الإصدار 3.0 أو أحدث](LICENSE.md)** — استخدام مجاني وفق شروط AGPL، بما فيها وجوب إتاحة الشيفرة المصدرية عند الاستخدام عبر الشبكة.
- **ترخيص تجاري** — للاستخدام في المنتجات مملوكة المصدر أو الخدمات المستضافة من دون التزامات AGPL. للتواصل: **[licensing@comfy.org](mailto:licensing@comfy.org)**.

استثناء: تبقى حزمة [`@comfyorg/comfyui-desktop-bridge-types`](packages/comfyui-desktop-bridge-types)، وهي واجهة TypeScript لجسر الواجهة الأمامية المستضافة، خاضعة لـ [ترخيص MIT](packages/comfyui-desktop-bridge-types/LICENSE). يخصّ هذا الاستثناء الحزمة وحدها ولا يحدد التزامات الترخيص لمكوّنات المستودع الأخرى أو للتوزيعات المجمّعة.

© Comfy Org.
