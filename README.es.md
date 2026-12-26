# CfUImium

[English](README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · **Español** · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [العربية](README.ar.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md)

Edición exclusivamente local 1.1.10-local.1. Cambios © 2332 con ayuda de IA. La telemetría de escritorio, las sesiones alojadas y el inicio de sesión integrado en la nube están desactivados.

CfUImium es una modificación independiente de Comfy Desktop v1.1.10, realizada el 29 de noviembre de 2026.
Derechos de autor del proyecto original: © Comfy Org. Las marcas de sus productos y servicios pertenecen a sus titulares.
CfUImium se distribuye bajo AGPL-3.0-or-later, sin garantía. Puedes modificarlo y redistribuirlo con arreglo a esa licencia.
El directorio de recursos de la instalación incluye `LICENSE.txt` y `CfUImium-source.zip`.

## Compilar el instalador de Windows

Usa Node 22 y pnpm 10.28.1. Abre PowerShell en el directorio del código fuente. Ejecuta los comandos siguientes. El archivo de Git debe contener esta versión del código fuente. Si partes del ZIP proporcionado, cópialo a `resources/CfUImium-source.zip`. En ese caso, no ejecutes `git archive`.

```powershell
git archive --format=zip -o resources/CfUImium-source.zip HEAD
pnpm install --frozen-lockfile
pnpm run bootstrap
pnpm run build
pnpm exec electron-builder --win --x64 --publish never --config.npmRebuild=false
```

## Documentación del proyecto original • Comfy Desktop v1.1.10

<div align="center">

<img src="assets/Comfy_Logo_x512.png" alt="Comfy Desktop" width="128" />

# Comfy Desktop

**Instala, ejecuta y administra [ComfyUI](https://github.com/Comfy-Org/ComfyUI) desde una sola aplicación, sin problemas de dependencias.**

[![Release](https://img.shields.io/github/v/release/Comfy-Org/Comfy-Desktop?display_name=tag&style=flat&label=release&color=4f46e5)](https://github.com/Comfy-Org/Comfy-Desktop/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/Comfy-Org/Comfy-Desktop/ci.yml?branch=main&style=flat&label=CI)](https://github.com/Comfy-Org/Comfy-Desktop/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/Comfy-Org/Comfy-Desktop?style=flat&color=blue)](LICENSE.md)
[![Stars](https://img.shields.io/github/stars/Comfy-Org/Comfy-Desktop?style=flat&logo=github&color=f5c518)](https://github.com/Comfy-Org/Comfy-Desktop/stargazers)
[![Discord](https://img.shields.io/badge/Discord-comfy.org-5865F2?style=flat&logo=discord&logoColor=white)](https://www.comfy.org/discord)
![Platforms](https://img.shields.io/badge/platforms-Windows%20·%20macOS-555?style=flat)

[**Descarga**](#download) · [**Primeros pasos**](#getting-started) · [**Cómo contribuir**](#development) · [**Discord**](https://www.comfy.org/discord)

</div>

---

Comfy Desktop es la aplicación de escritorio oficial de **ComfyUI**, el motor de IA generativa basado en nodos. Instala ComfyUI en un entorno autónomo preparado para GPU, permite ejecutar **varias instalaciones independientes en paralelo** y las mantiene al día, para que puedas crear flujos de trabajo en vez de lidiar con Python, CUDA y pip.

<div align="center">
  
</div>

## Características

- 🧩 **Varias instalaciones en paralelo**: ejecuta tantas instalaciones independientes de ComfyUI como quieras, cada una con su propia versión, modelos y nodos personalizados. Cambia entre ellas sin conflictos.
- 📦 **Entornos aislados y preparados para GPU**: cada instalación incluye un Python reubicable con PyTorch y paquetes wheel para GPU ya compilados. Sin fallos de pip/uv ni incertidumbre con CUDA al instalar.
- 🔄 **Actualizaciones con un clic**: actualiza ComfyUI y los nodos personalizados a la última versión sin cambiar de instalación. No hace falta usar la terminal, usar Git ni volver a descargar el entorno de varios gigabytes.
- 📸 **Instantáneas y restauración**: guarda una copia de la instalación y restáurala si una actualización o un nodo personalizado causa problemas.
- 📥 **Usa tu instalación existente**: incorpora y migra instalaciones de ComfyUI donde están, ya sean portátiles, de Git o de una versión anterior de escritorio.
- 🖥️ **Multiplataforma**: Windows, macOS y Linux.
- ⬆️ **Actualizaciones automáticas integradas**: la aplicación se mantiene actualizada por sí sola.
- 🛠️ **Funciona sin Git del sistema**: incluye un pequeño entorno de arranque con Python y `pygit2` que permite clonar en un equipo recién configurado.

<a name="download"></a>

## Descarga

<div align="center">

[![Download Comfy Desktop](https://img.shields.io/badge/⬇%20Download%20Comfy%20Desktop-Windows%20·%20macOS-4f46e5?style=for-the-badge)](https://dl.todesktop.com/241130tqe9q3y)

**[dl.todesktop.com/241130tqe9q3y](https://dl.todesktop.com/241130tqe9q3y)**: un solo enlace detecta automáticamente tu plataforma.

</div>

> **¿Usas ComfyUI por primera vez?** Solo tienes que descargar, instalar y abrir la aplicación. Te guiará para crear tu primera instalación sin usar la terminal.

**Requisitos:** Windows, macOS (Apple Silicon) o Linux. Se recomienda una GPU dedicada (NVIDIA o AMD) o Apple Silicon para un buen rendimiento, aunque no es obligatorio.

<details>
<summary><b>Instrucciones de instalación por plataforma</b></summary>

**Windows**: ejecuta el instalador NSIS (`.exe`) y abre la aplicación desde el menú Inicio o el acceso directo del escritorio.

**macOS**: abre el archivo `.dmg`, arrastra **Comfy Desktop** a Aplicaciones y ábrelo desde allí.

**Linux**: para el paquete `.deb` (Debian/Ubuntu), ejecuta el comando desde el directorio donde lo descargaste:

```bash
sudo apt install ./*.deb
```

AppImage:

```bash
chmod +x ./*.AppImage
./*.AppImage --no-sandbox
```

A continuación, abre la aplicación desde el menú de aplicaciones.

</details>

<a name="getting-started"></a>

## Primeros pasos

1. **Descarga e instala** Comfy Desktop para tu sistema operativo (ver arriba).
2. **Abre la aplicación.**
3. **Crea una instalación**: elige un entorno autónomo preparado para GPU y Comfy Desktop lo descargará y configurará. Si ya tienes una instalación de ComfyUI, puedes importarla.
4. **Inicia ComfyUI**: la aplicación lo ejecuta y lo abre para que puedas empezar a crear flujos de trabajo.

Desde allí puedes añadir más instalaciones, crear instantáneas antes de cambios arriesgados y actualizar ComfyUI o sus nodos personalizados por separado en cada instalación.

<a name="development"></a>

## Desarrollo

Las contribuciones son bienvenidas. La aplicación utiliza [Electron](https://www.electronjs.org/), [Vue 3](https://vuejs.org/) y [TypeScript](https://www.typescriptlang.org/), y se compila con [electron-vite](https://electron-vite.org/).

### Requisitos previos

- [**Node.js**](https://nodejs.org/) v22 LTS o posterior
- [**pnpm**](https://pnpm.io/) v10 o posterior (mediante Corepack)

```bash
nvm install 22 && nvm use 22   # recommended — https://github.com/nvm-sh/nvm
corepack enable                # enables pnpm (bundled with Node)
```

### Configuración

```bash
git clone https://github.com/Comfy-Org/Comfy-Desktop.git
cd Comfy-Desktop
pnpm run init
```

`pnpm run init` configura un clon nuevo con un solo comando: ejecuta `pnpm install` (con los ganchos de `postinstall` y Husky) y `pnpm run bootstrap` para compilar el Python de arranque incluido (véase más abajo).

### Ejecutar en modo de desarrollo

```bash
pnpm run dev               # Windows / macOS
./linux-dev.sh             # Linux
```

En Windows y macOS puedes configurar un clon nuevo y arrancar la aplicación con un solo comando: `pnpm run init:dev`.

### Tareas habituales

| Comando | Descripción |
| -------------------------------- | --------------------------------------------------------------------- |
| `pnpm run init:dev` | Instala las dependencias, compila el Python de arranque y ejecuta `pnpm run dev`. |
| `pnpm run dev` | Ejecuta la aplicación en modo de desarrollo. |
| `pnpm test` | Pruebas unitarias ([Vitest](https://vitest.dev/)). |
| `pnpm run test:integration` | Pruebas de integración. |
| `pnpm run test:e2e` | Pruebas de extremo a extremo ([Playwright](https://playwright.dev/)). |
| `pnpm run test:e2e:lifecycle` | Proyecto de ciclo de vida de Playwright (instalaciones y descargas reales; véase `e2e/README.md`). |
| `pnpm run typecheck` | Comprueba los tipos (Node, web, e2e e integración). |
| `pnpm run lint` / `lint:fix` | Análisis estático (ESLint). |
| `pnpm run format` | Aplica el formato (Prettier). |
| `pnpm run build:{win,mac,linux}` | Genera los paquetes de distribución locales en `dist/`. |

Consulta [`TESTING.md`](TESTING.md) para conocer los tipos de pruebas, cómo ejecutar cada uno y dónde incorporar una prueba nueva.

### Estructura del proyecto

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
<summary><b>Python de arranque</b> (backend de Git incluido)</summary>

La aplicación incluye un Python autónomo mínimo (unos 15–20 MB), con `pygit2` integrado, en `bootstrap-python/<platform>/`. Permite ejecutar operaciones de Git (clone, fetch y ls-remote) antes de configurar un entorno autónomo de ComfyUI, por lo que la aplicación funciona en equipos sin `git` del sistema.

| Comando | Función |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm run bootstrap` | Compila localmente con `scripts/build-bootstrap-python.mjs` sin requerir Python del sistema. Detecta automáticamente la plataforma y arquitectura del equipo. Para elegir otra, usa `--platform win-x64\|win-arm64\|mac-arm64\|linux-x64`. |
| `pnpm run bootstrap:fetch` | Descarga un archivo precompilado desde la versión [`bootstrap-v3`](https://github.com/Comfy-Org/Comfy-Desktop/releases/tag/bootstrap-v3) (más rápido). Define `GITHUB_TOKEN` para autenticarte. |

Ambos escriben en `bootstrap-python/{win-x64,win-arm64,mac-arm64,linux-x64}/` (excluido de Git). El directorio debe existir antes de ejecutar `pnpm run dev` o `pnpm run build:*`. `win-arm64` es la compilación nativa para Windows en Arm (NVIDIA RTX Spark, Snapdragon X). En desarrollo, la aplicación selecciona `win-<process.arch>`; para el instalador arm64, lo selecciona `targetOverrides` de ToDesktop.

En tiempo de ejecución, el proceso principal selecciona un backend de Git en este orden ([`src/main/lib/ipc/index.ts`](src/main/lib/ipc/index.ts)): pygit2 de arranque, pygit2 de la instalación autónoma y `git` del sistema. Define `COMFY_FORCE_BOOTSTRAP_GIT=1` (o ejecuta `pnpm run dev:bootstrap`) para comprobar el mecanismo incluido que se distribuye a los usuarios sin Git.

</details>

## Publicación de versiones

> Las compilaciones de producción pasan por [ToDesktop](https://www.todesktop.com/) en CI; no se compila nada localmente. Cualquier mantenedor puede publicar una versión ejecutando un flujo de trabajo y fusionando una pull request (PR).

**Para publicar una versión:**

1. Abre el flujo de trabajo **[Version Bump](../../actions/workflows/version-bump.yml)**, selecciona **Run workflow** y elige:
   - **`channel`**: `stable` para una versión definitiva (marcada como **Latest**) o `rc` para una compilación de prueba previa al lanzamiento.
   - **`bump`** — `patch` / `minor` / `major`.
2. El flujo abre una PR **`chore: bump version to vX.Y.Z`**, creada por **`cloud-code-bot`** y etiquetada como **`Release`**.
3. **Revisa, aprueba y fusiona** esa PR.
4. El resto es automático: al fusionarla se crea la etiqueta `vX.Y.Z`, que activa la compilación de ToDesktop y distribuye la nueva versión a los usuarios de Desktop. No hay que etiquetar nada manualmente ni publicar un borrador.

<details>
<summary><b>Flujo de publicación y configuración</b></summary>

Hay tres flujos de trabajo en [`.github/workflows/`](.github/workflows/):

| Flujo de trabajo | Desencadenante | Función |
| --------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `version-bump.yml` | Manual (**Run workflow**) | El bot abre la PR para incrementar la versión y le añade la etiqueta `Release`. |
| `release-from-pr-label.yml` | `pull_request_target: closed` | Al fusionar una PR con la etiqueta `Release`, crea la etiqueta `vX.Y.Z` y lanza la compilación. |
| `build-release.yml` | Envío de una etiqueta `v*` | Ejecuta `pnpm run build`, sube los mapas de código fuente a Datadog, ejecuta `todesktop build` y publica la versión en GitHub (`stable` → Latest; `-rc` → versión preliminar). |

Equivalente del paso 1 en la línea de comandos:

```bash
gh workflow run version-bump.yml -f channel=stable -f bump=patch
```

**Configuración de GitHub Actions:**

- Variable `APP_ID` y secreto `CLOUD_CODE_BOT_PRIVATE_KEY` para la GitHub App `cloud-code-bot`, que abre la PR de incremento de versión. Cualquier mantenedor puede publicar sin un token personal.
- Secretos `TODESKTOP_ACCESS_TOKEN` y `TODESKTOP_EMAIL` (CLI de ToDesktop) y `DATADOG_API_KEY` (mapas de código fuente para RUM).

</details>

## Datos y solución de problemas

<details>
<summary><b>Ubicación de los datos</b></summary>

En Windows y macOS, los datos de la aplicación están en la ruta estándar `userData` de Electron. Desarrollo y producción usan directorios **distintos**: Electron toma el nombre de `name` en `package.json` (`comfyui-desktop-2`) en desarrollo y de `productName` (`Comfy Desktop`) en las compilaciones empaquetadas:

| | Windows | macOS | Linux |
| -------------- | ----------------------------- | ------------------------------------------------- | ----------------------------- |
| **Desarrollo** | `%APPDATA%\comfyui-desktop-2` | `~/Library/Application Support/comfyui-desktop-2` | `~/.config/comfyui-desktop-2` |
| **Producción** | `%APPDATA%\Comfy Desktop` | `~/Library/Application Support/Comfy Desktop` | `~/.config/Comfy Desktop` |

En Linux, la aplicación sigue la [especificación de directorios base de XDG](https://specifications.freedesktop.org/basedir-spec/latest/) para configuración, datos, caché y estado. El directorio de instalación predeterminado es `~/ComfyUI-Installs`.

</details>

<details>
<summary><b>Restablecimiento o instalación limpia</b></summary>

Si una actualización manual deja la aplicación sin estilos o con menús desplegables inactivos, normalmente por un perfil obsoleto de Chromium, los scripts [`scripts/reset-*`](scripts/) borran todas las ubicaciones de datos conocidas. **Piden confirmación antes de borrar** y **no modifican** la carpeta `~/ComfyUI-Installs`.

Cierra primero la aplicación y luego ejecuta:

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

Usa `--yes` (o `-Yes` en Windows) para omitir la confirmación. Tras limpiar, reinstala desde la última versión. Puede que tengas que volver a añadir las instalaciones mediante **«Añadir instalación existente»**, ya que también se borra `installations.json`.

</details>

## Cómo contribuir

Se agradecen los informes de errores y las pull requests. Antes de abrir una PR, ejecuta `pnpm run typecheck`, `pnpm run lint` y `pnpm test` localmente (véase [Desarrollo](#development)). Para las convenciones de código, consulta [`AGENTS.md`](AGENTS.md).

## Comunidad

- 💬 **Discord** — [comfy.org/discord](https://www.comfy.org/discord)
- 🌐 **Sitio web**: [comfy.org](https://www.comfy.org)
- 🐛 **Incidencias**: [GitHub Issues](https://github.com/Comfy-Org/Comfy-Desktop/issues)
- 🧠 **ComfyUI**: [github.com/Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)
- 📦 **Entornos autónomos**: [ComfyUI-Standalone-Environments](https://github.com/Comfy-Org/ComfyUI-Standalone-Environments)

## Licencia

Comfy Desktop se ofrece con dos licencias:

- **[Licencia Pública General Affero de GNU v3.0 o posterior](LICENSE.md)**: uso gratuito conforme a los términos de la AGPL, incluida la obligación de ofrecer el código fuente cuando se usa a través de una red.
- **Licencia comercial**: para utilizarlo en productos propietarios o servicios alojados sin las obligaciones de la AGPL. Contacto: **[licensing@comfy.org](mailto:licensing@comfy.org)**.

Excepción: el paquete [`@comfyorg/comfyui-desktop-bridge-types`](packages/comfyui-desktop-bridge-types), que proporciona la interfaz TypeScript para el puente con la interfaz web alojada, conserva la [licencia MIT](packages/comfyui-desktop-bridge-types/LICENSE). Esta excepción solo se aplica a ese paquete y no determina las obligaciones de licencia de otros componentes del repositorio ni de distribuciones combinadas.

© Comfy Org.
