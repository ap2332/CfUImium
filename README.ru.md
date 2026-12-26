# CfUImium

[English](README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · **Русский** · [Italiano](README.it.md) · [العربية](README.ar.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md)

Локальная редакция 1.1.10-local.1. Изменения © 2332 при помощи ИИ. Телеметрия настольного приложения, размещённые на сервере сеансы и встроенный вход в облако отключены.

CfUImium — независимая модификация Comfy Desktop v1.1.10. Дата изменения: 29 ноября 2026 года.
Авторские права на исходный проект: © Comfy Org. Товарные знаки его продуктов и сервисов принадлежат соответствующим правообладателям.
CfUImium распространяется по лицензии AGPL-3.0-or-later без гарантий. Вы можете изменять и распространять его согласно этой лицензии.
В каталоге ресурсов установленного приложения находятся `LICENSE.txt` и `CfUImium-source.zip`.

## Сборка установщика для Windows

Используйте Node 22 и pnpm 10.28.1. Откройте PowerShell в каталоге исходного кода. Выполните команды ниже. Архив Git должен содержать исходный код этой версии. Если вы используете предоставленный ZIP-архив, скопируйте его в `resources/CfUImium-source.zip`. В этом случае не выполняйте `git archive`.

```powershell
git archive --format=zip -o resources/CfUImium-source.zip HEAD
pnpm install --frozen-lockfile
pnpm run bootstrap
pnpm run build
pnpm exec electron-builder --win --x64 --publish never --config.npmRebuild=false
```

## Документация исходного проекта • Comfy Desktop v1.1.10

<div align="center">

<img src="assets/Comfy_Logo_x512.png" alt="Comfy Desktop" width="128" />

# Comfy Desktop

**Устанавливайте, запускайте и настраивайте [ComfyUI](https://github.com/Comfy-Org/ComfyUI) в одном приложении, не разбираясь с зависимостями вручную.**

[![Релиз](https://img.shields.io/github/v/release/Comfy-Org/Comfy-Desktop?display_name=tag&style=flat&label=release&color=4f46e5)](https://github.com/Comfy-Org/Comfy-Desktop/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/Comfy-Org/Comfy-Desktop/ci.yml?branch=main&style=flat&label=CI)](https://github.com/Comfy-Org/Comfy-Desktop/actions/workflows/ci.yml)
[![Лицензия](https://img.shields.io/github/license/Comfy-Org/Comfy-Desktop?style=flat&color=blue)](LICENSE.md)
[![Звёзды](https://img.shields.io/github/stars/Comfy-Org/Comfy-Desktop?style=flat&logo=github&color=f5c518)](https://github.com/Comfy-Org/Comfy-Desktop/stargazers)
[![Discord](https://img.shields.io/badge/Discord-comfy.org-5865F2?style=flat&logo=discord&logoColor=white)](https://www.comfy.org/discord)
![Платформы](https://img.shields.io/badge/platforms-Windows%20·%20macOS-555?style=flat)

[**Скачать**](#download) · [**Начало работы**](#getting-started) · [**Участие в проекте**](#development) · [**Discord**](https://www.comfy.org/discord)

</div>

---

Comfy Desktop — официальное настольное приложение для **ComfyUI**, узловой системы генеративного ИИ. Оно устанавливает ComfyUI в автономную среду с поддержкой GPU, позволяет **параллельно использовать несколько независимых установок** и поддерживает их в актуальном состоянии. Вместо устранения проблем с Python, CUDA и pip можно сосредоточиться на создании рабочих процессов.

<div align="center">
  
</div>

## Возможности

- 🧩 **Несколько параллельных установок**: запускайте сколько угодно независимых установок ComfyUI со своими версиями, моделями и пользовательскими узлами. Переключайтесь между ними без конфликтов.
- 📦 **Изолированные среды с готовой поддержкой GPU**: каждая установка включает переносимый Python, PyTorch и готовые wheel-пакеты для GPU. Ошибки pip/uv и проблемы с подбором CUDA больше не мешают установке.
- 🔄 **Обновление в одно нажатие**: обновляйте ComfyUI и пользовательские узлы до последней версии на месте. Терминал, git и повторная загрузка многогигабайтной среды не требуются.
- 📸 **Снимки и откат**: создавайте резервные копии установок и восстанавливайте их, если обновление или пользовательский узел нарушит работу.
- 📥 **Импорт существующей установки**: подключайте и переносите уже установленные экземпляры ComfyUI на месте, будь то переносимая версия, git-копия или прежняя установка Desktop.
- 🖥️ **Поддержка нескольких платформ**: Windows, macOS и Linux.
- ⬆️ **Встроенное автообновление**: приложение обновляется автоматически.
- 🛠️ **Не требует системного Git**: встроенная минимальная среда Python с `pygit2` позволяет клонировать репозитории даже на чистом компьютере.

<a name="download"></a>

## Скачать 

<div align="center">

[![Скачать Comfy Desktop](https://img.shields.io/badge/⬇%20Download%20Comfy%20Desktop-Windows%20·%20macOS-4f46e5?style=for-the-badge)](https://dl.todesktop.com/241130tqe9q3y)

**[dl.todesktop.com/241130tqe9q3y](https://dl.todesktop.com/241130tqe9q3y)**: одна ссылка с автоматическим определением платформы.

</div>

> **Впервые пользуетесь ComfyUI?** Скачайте, установите и откройте приложение. Оно поможет создать первую установку. Терминал не нужен.

**Требования:** Windows, macOS (Apple Silicon) или Linux. Для хорошей производительности рекомендуется дискретная видеокарта NVIDIA или AMD либо Apple Silicon, но это не обязательное условие.

<details>
<summary><b>Установка на разных платформах</b></summary>

**Windows**: запустите установщик NSIS (`.exe`), затем откройте приложение из меню «Пуск» или с помощью ярлыка на рабочем столе.

**macOS**: откройте `.dmg`, перетащите **Comfy Desktop** в папку «Программы» и запустите его оттуда.

**Linux**: для пакета `.deb` (Debian/Ubuntu) выполните команду из папки, в которую скачали файл:

```bash
sudo apt install ./*.deb
```

AppImage:

```bash
chmod +x ./*.AppImage
./*.AppImage --no-sandbox
```

Затем запустите приложение из меню приложений.

</details>

<a name="getting-started"></a>

## Начало работы 

1. **Скачайте и установите** Comfy Desktop для своей ОС (см. выше).
2. **Откройте приложение.**
3. **Создайте новую установку**: выберите автономную среду с поддержкой GPU, и Comfy Desktop скачает и настроит её. Если ComfyUI уже установлен, импортируйте существующую установку.
4. **Нажмите «Запустить»**: приложение запустит и откроет ComfyUI, после чего можно создавать рабочие процессы.

Далее вы можете добавлять установки, делать снимки перед рискованными изменениями и обновлять ComfyUI или пользовательские узлы отдельно для каждой установки.

<a name="development"></a>

## Разработка 

Мы приветствуем вклад в проект. Приложение использует [Electron](https://www.electronjs.org/), [Vue 3](https://vuejs.org/) и [TypeScript](https://www.typescriptlang.org/) и собирается с помощью [electron-vite](https://electron-vite.org/).

### Необходимые компоненты

- [**Node.js**](https://nodejs.org/) v22 LTS или новее
- [**pnpm**](https://pnpm.io/) v10 или новее (через Corepack)

```bash
nvm install 22 && nvm use 22   # recommended — https://github.com/nvm-sh/nvm
corepack enable                # enables pnpm (bundled with Node)
```

### Настройка

```bash
git clone https://github.com/Comfy-Org/Comfy-Desktop.git
cd Comfy-Desktop
pnpm run init
```

После клонирования достаточно один раз выполнить `pnpm run init`: команда запускает `pnpm install` (с обработчиками `postinstall` и husky) и `pnpm run bootstrap` для сборки встроенной загрузочной среды Python (см. ниже).

### Запуск в режиме разработки

```bash
pnpm run dev               # Windows / macOS
./linux-dev.sh             # Linux
```

На Windows и macOS команда `pnpm run init:dev` настраивает только что клонированный репозиторий и сразу запускает приложение.

### Часто используемые команды

| Команда | Описание |
| -------------------------------- | --------------------------------------------------------------------- |
| `pnpm run init:dev` | Установить зависимости, собрать загрузочную среду Python, затем выполнить `pnpm run dev` |
| `pnpm run dev` | Запустить приложение в режиме разработки |
| `pnpm test` | Модульные тесты ([Vitest](https://vitest.dev/)) |
| `pnpm run test:integration` | Набор интеграционных тестов |
| `pnpm run test:e2e` | Сквозные тесты ([Playwright](https://playwright.dev/)) |
| `pnpm run test:e2e:lifecycle` | Проект Playwright для проверки жизненного цикла (реальные установки и загрузки, см. `e2e/README.md`) |
| `pnpm run typecheck` | Проверка типов (node, web, e2e и интеграционные тесты) |
| `pnpm run lint` / `lint:fix` | Статическая проверка (ESLint) |
| `pnpm run format` | Форматирование (Prettier) |
| `pnpm run build:{win,mac,linux}` | Собрать дистрибутивы локально и записать их в `dist/` |

Категории тестов, способы их запуска и правила выбора категории для нового теста описаны в [`TESTING.md`](TESTING.md).

### Структура проекта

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
<summary><b>Загрузочная среда Python</b> (встроенный бэкенд Git)</summary>

В `bootstrap-python/<platform>/` приложение поставляет минимальную автономную среду Python (около 15–20 МБ) со встроенным `pygit2`. Она обеспечивает операции git (clone, fetch, ls-remote) ещё до создания автономной среды ComfyUI, поэтому приложение работает и на компьютерах без системного `git`.

| Команда | Назначение |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm run bootstrap` | Локальная сборка через `scripts/build-bootstrap-python.mjs` (системный Python не нужен). Платформа и архитектура определяются автоматически; для другой цели укажите `--platform win-x64\|win-arm64\|mac-arm64\|linux-x64`. |
| `pnpm run bootstrap:fetch` | Загрузить готовый архив из релиза [`bootstrap-v3`](https://github.com/Comfy-Org/Comfy-Desktop/releases/tag/bootstrap-v3) — это быстрее. Для аутентификации задайте `GITHUB_TOKEN`. |

Обе команды записывают результат в `bootstrap-python/{win-x64,win-arm64,mac-arm64,linux-x64}/` (каталоги не отслеживаются Git). Каталог должен существовать до запуска `pnpm run dev` или `pnpm run build:*`. `win-arm64` — нативная сборка Windows для Arm (NVIDIA RTX Spark, Snapdragon X). В режиме разработки приложение выбирает `win-<process.arch>`, а для установщика arm64 выбор определяет параметр `targetOverrides` в ToDesktop.

При запуске главный процесс выбирает бэкенд git в порядке приоритета ([`src/main/lib/ipc/index.ts`](src/main/lib/ipc/index.ts)): загрузочный pygit2 → pygit2 автономной установки → системный `git`. Задайте `COMFY_FORCE_BOOTSTRAP_GIT=1` (или выполните `pnpm run dev:bootstrap`), чтобы проверить встроенный вариант, предназначенный для пользователей без git.

</details>

## Выпуск версий

> Релизные сборки выполняются через [ToDesktop](https://www.todesktop.com/) в CI, а не локально. Любой сопровождающий проекта может выпустить релиз: нужно запустить один рабочий процесс и слить один PR.

**Как выпустить релиз:**

1. Откройте рабочий процесс **[Version Bump](../../actions/workflows/version-bump.yml)**, нажмите **Run workflow** и выберите:
   - **`channel`** — `stable` для обычного релиза (он помечается как **Latest**) или `rc` для предварительной тестовой сборки.
   - **`bump`** — `patch`, `minor` или `major`.
2. Рабочий процесс создаст PR **`chore: bump version to vX.Y.Z`** от имени **`cloud-code-bot`** с меткой **`Release`**.
3. **Проверьте, одобрите и слейте** этот PR.
4. Остальное происходит автоматически: слияние создаёт тег `vX.Y.Z`, который запускает сборку ToDesktop и доставку новой версии пользователям Desktop. Создавать тег или публиковать черновик вручную не нужно.

<details>
<summary><b>Конвейер сборки и настройки</b></summary>

В [`.github/workflows/`](.github/workflows/) есть три рабочих процесса:

| Рабочий процесс | Условие запуска | Назначение |
| --------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `version-bump.yml` | Вручную (**Run workflow**) | Бот открывает PR для повышения версии и помечает его `Release`. |
| `release-from-pr-label.yml` | `pull_request_target: closed` | При слиянии PR с меткой `Release` создаёт тег `vX.Y.Z` и запускает сборку. |
| `build-release.yml` | Отправка тега `v*` | Выполняет `pnpm run build`, загружает карты исходного кода в Datadog, выполняет `todesktop build` и публикует GitHub Release (`stable` → Latest, `-rc` → предварительный релиз). |

Эквивалент шага 1 в командной строке:

```bash
gh workflow run version-bump.yml -f channel=stable -f bump=patch
```

**Настройки GitHub Actions:**

- Переменная `APP_ID` и секрет `CLOUD_CODE_BOT_PRIVATE_KEY` — для приложения GitHub `cloud-code-bot`, которое открывает PR с новой версией, чтобы сопровождающие могли выпускать релизы без личного токена.
- Секреты `TODESKTOP_ACCESS_TOKEN`, `TODESKTOP_EMAIL` (ToDesktop CLI) и `DATADOG_API_KEY` (карты исходного кода RUM).

</details>

## Данные и устранение неполадок

<details>
<summary><b>Расположение данных</b></summary>

На Windows и macOS данные приложения хранятся по стандартному пути Electron `userData`. Среда разработки и релизная версия используют **разные** каталоги: Electron берёт их имена из поля `name` в `package.json` (`comfyui-desktop-2`) в режиме разработки и из `productName` (`Comfy Desktop`) в упакованных сборках:

|                | Windows                       | macOS                                             | Linux                         |
| -------------- | ----------------------------- | ------------------------------------------------- | ----------------------------- |
| **Разработка** | `%APPDATA%\comfyui-desktop-2` | `~/Library/Application Support/comfyui-desktop-2` | `~/.config/comfyui-desktop-2` |
| **Релиз** | `%APPDATA%\Comfy Desktop` | `~/Library/Application Support/Comfy Desktop` | `~/.config/Comfy Desktop` |

В Linux для конфигурации, данных, кеша и состояния приложение следует [спецификации базовых каталогов XDG](https://specifications.freedesktop.org/basedir-spec/latest/). Каталог установок по умолчанию — `~/ComfyUI-Installs`.

</details>

<details>
<summary><b>Сброс / чистая установка</b></summary>

Если после ручного обновления приложение работает неправильно (не загружается оформление, не открываются списки; чаще всего виноват устаревший профиль Chromium), скрипты [`scripts/reset-*`](scripts/) очищают все известные места хранения данных. Они **запрашивают подтверждение перед удалением** и **не затрагивают** `~/ComfyUI-Installs`.

Сначала закройте приложение, затем выполните команды для своей ОС:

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

Укажите `--yes` (или `-Yes` в Windows), чтобы не запрашивать подтверждение. После очистки заново установите приложение из последнего релиза. Возможно, потребуется снова добавить установки через **«Add existing installation» («Добавить существующую установку»)**, поскольку `installations.json` тоже удаляется.

</details>

## Как помочь проекту

Мы приветствуем сообщения о проблемах и pull request. Прежде чем открыть PR, выполните локально `pnpm run typecheck`, `pnpm run lint` и `pnpm test` (см. [Разработка](#development)). Правила оформления кода приведены в [`AGENTS.md`](AGENTS.md).

## Сообщество

- 💬 **Discord** — [comfy.org/discord](https://www.comfy.org/discord)
- 🌐 **Сайт**: [comfy.org](https://www.comfy.org)
- 🐛 **Сообщения о проблемах**: [GitHub Issues](https://github.com/Comfy-Org/Comfy-Desktop/issues)
- 🧠 **ComfyUI** — [github.com/Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)
- 📦 **Автономные среды**: [ComfyUI-Standalone-Environments](https://github.com/Comfy-Org/ComfyUI-Standalone-Environments)

## Лицензия

Comfy Desktop распространяется по двум лицензиям:

- **[GNU Affero General Public License версии 3.0 или новее](LICENSE.md)** — свободное использование на условиях AGPL, включая обязательство раскрывать исходный код при использовании через сеть.
- **Коммерческая лицензия** — для использования в проприетарных продуктах или размещаемых сервисах без обязательств по AGPL. Обращайтесь по адресу **[licensing@comfy.org](mailto:licensing@comfy.org)**.

Исключение: пакет [`@comfyorg/comfyui-desktop-bridge-types`](packages/comfyui-desktop-bridge-types) (интерфейс TypeScript для моста к размещаемой клиентской части) по-прежнему распространяется по [лицензии MIT](packages/comfyui-desktop-bridge-types/LICENSE). Это исключение относится только к данному пакету и не определяет лицензионные обязательства для других компонентов репозитория или объединённых дистрибутивов.

© Comfy Org.
