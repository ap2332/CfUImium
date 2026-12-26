# CfUImium

[English](README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Français** · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [العربية](README.ar.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md)

Édition exclusivement locale 1.1.10-local.1. Modifications © 2332 avec l’aide de l’IA. La télémétrie de l’application de bureau, les sessions hébergées et la connexion intégrée au cloud sont désactivées.

CfUImium est une modification indépendante de Comfy Desktop v1.1.10, réalisée le 29 novembre 2026.
Droits d’auteur du projet d’origine : © Comfy Org. Les marques de ses produits et services appartiennent à leurs titulaires.
CfUImium est distribué sous licence AGPL-3.0-or-later, sans garantie. Vous pouvez le modifier et le redistribuer selon les conditions de cette licence.
Le dossier des ressources de l’installation contient `LICENSE.txt` et `CfUImium-source.zip`.

## Compiler le programme d’installation Windows

Utilisez Node 22 et pnpm 10.28.1. Ouvrez PowerShell dans le dossier du code source. Exécutez les commandes suivantes. L’archive Git doit contenir le code source de cette version. Si vous partez du ZIP fourni, copiez-le vers `resources/CfUImium-source.zip`. Dans ce cas, n’exécutez pas `git archive`.

```powershell
git archive --format=zip -o resources/CfUImium-source.zip HEAD
pnpm install --frozen-lockfile
pnpm run bootstrap
pnpm run build
pnpm exec electron-builder --win --x64 --publish never --config.npmRebuild=false
```

## Documentation du projet d’origine • Comfy Desktop v1.1.10

<div align="center">

<img src="assets/Comfy_Logo_x512.png" alt="Comfy Desktop" width="128" />

# Comfy Desktop

**Installez, lancez et gérez [ComfyUI](https://github.com/Comfy-Org/ComfyUI) depuis une seule application, sans tracas liés aux dépendances.**

[![Release](https://img.shields.io/github/v/release/Comfy-Org/Comfy-Desktop?display_name=tag&style=flat&label=release&color=4f46e5)](https://github.com/Comfy-Org/Comfy-Desktop/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/Comfy-Org/Comfy-Desktop/ci.yml?branch=main&style=flat&label=CI)](https://github.com/Comfy-Org/Comfy-Desktop/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/Comfy-Org/Comfy-Desktop?style=flat&color=blue)](LICENSE.md)
[![Stars](https://img.shields.io/github/stars/Comfy-Org/Comfy-Desktop?style=flat&logo=github&color=f5c518)](https://github.com/Comfy-Org/Comfy-Desktop/stargazers)
[![Discord](https://img.shields.io/badge/Discord-comfy.org-5865F2?style=flat&logo=discord&logoColor=white)](https://www.comfy.org/discord)
![Platforms](https://img.shields.io/badge/platforms-Windows%20·%20macOS-555?style=flat)

[**Télécharger**](#download) · [**Premiers pas**](#getting-started) · [**Contribuer**](#development) · [**Discord**](https://www.comfy.org/discord)

</div>

---

Comfy Desktop est l’application de bureau officielle de **ComfyUI**, le moteur d’IA générative à base de nœuds. Elle installe ComfyUI dans un environnement autonome prêt à utiliser le GPU, permet d’exécuter **plusieurs installations indépendantes en parallèle** et les tient à jour. Vous pouvez ainsi créer vos workflows au lieu de vous débattre avec Python, CUDA et pip.

<div align="center">
  
</div>

## Fonctionnalités

- 🧩 **Plusieurs installations en parallèle** : exécutez autant d’installations ComfyUI indépendantes que vous le souhaitez, chacune avec sa propre version, ses modèles et ses nœuds personnalisés. Passez de l’une à l’autre sans conflit.
- 📦 **Environnements isolés prêts pour le GPU** : chaque installation comprend un Python déplaçable avec PyTorch et des paquets wheel précompilés pour le GPU. Pas de panne de pip/uv ni d’incertitude liée à CUDA lors de l’installation.
- 🔄 **Mises à jour en un clic** : mettez ComfyUI et les nœuds personnalisés à jour dans leur installation actuelle, sans terminal, sans Git et sans retélécharger plusieurs gigaoctets.
- 📸 **Instantanés et restauration** : sauvegardez une installation et restaurez-la si une mise à jour ou un nœud personnalisé pose problème.
- 📥 **Reprise d’une installation existante** : importez et migrez sur place une installation ComfyUI portable, issue de Git ou d’une ancienne version de Desktop.
- 🖥️ **Multiplateforme** : Windows, macOS et Linux.
- ⬆️ **Mises à jour automatiques intégrées** : l’application se maintient à jour.
- 🛠️ **Fonctionne sans Git système** : un petit environnement d’amorçage avec Python et `pygit2` permet le clonage sur une machine fraîchement configurée.

<a name="download"></a>

## Téléchargement

<div align="center">

[![Download Comfy Desktop](https://img.shields.io/badge/⬇%20Download%20Comfy%20Desktop-Windows%20·%20macOS-4f46e5?style=for-the-badge)](https://dl.todesktop.com/241130tqe9q3y)

**[dl.todesktop.com/241130tqe9q3y](https://dl.todesktop.com/241130tqe9q3y)** : un lien unique qui détecte automatiquement votre plateforme.

</div>

> **Vous découvrez ComfyUI ?** Téléchargez, installez et ouvrez simplement l’application. Elle vous guide dans votre première installation, sans avoir besoin d’un terminal.

**Prérequis :** Windows, macOS (Apple Silicon) ou Linux. Un GPU dédié (NVIDIA ou AMD) ou une puce Apple Silicon est recommandé pour de bonnes performances, sans être obligatoire.

<details>
<summary><b>Instructions d’installation par plateforme</b></summary>

**Windows** : lancez l’installateur NSIS (`.exe`), puis ouvrez l’application depuis le menu Démarrer ou le raccourci du bureau.

**macOS** : ouvrez le fichier `.dmg`, glissez **Comfy Desktop** dans Applications et lancez-le depuis ce dossier.

**Linux** : pour le paquet `.deb` (Debian/Ubuntu), lancez la commande depuis le dossier où vous l’avez téléchargé :

```bash
sudo apt install ./*.deb
```

AppImage:

```bash
chmod +x ./*.AppImage
./*.AppImage --no-sandbox
```

Ouvrez ensuite l’application depuis le menu des applications.

</details>

<a name="getting-started"></a>

## Premiers pas

1. **Téléchargez et installez** Comfy Desktop pour votre système d’exploitation (voir ci-dessus).
2. **Ouvrez l’application.**
3. **Créez une installation** : sélectionnez un environnement autonome prêt à utiliser le GPU. Comfy Desktop le téléchargera et le configurera. Si vous avez déjà une installation ComfyUI, vous pouvez l’importer à la place.
4. **Lancez ComfyUI** : l’application démarre et ouvre ComfyUI pour que vous puissiez créer vos workflows.

Vous pourrez ensuite ajouter des installations, créer des instantanés avant les modifications risquées et mettre à jour ComfyUI ou ses nœuds personnalisés dans chaque installation.

<a name="development"></a>

## Développement

Les contributions sont les bienvenues. L’application repose sur [Electron](https://www.electronjs.org/), [Vue 3](https://vuejs.org/) et [TypeScript](https://www.typescriptlang.org/), et est compilée avec [electron-vite](https://electron-vite.org/).

### Prérequis

- [**Node.js**](https://nodejs.org/) v22 LTS ou ultérieur
- [**pnpm**](https://pnpm.io/) v10 ou ultérieur (via Corepack)

```bash
nvm install 22 && nvm use 22   # recommended — https://github.com/nvm-sh/nvm
corepack enable                # enables pnpm (bundled with Node)
```

### Configuration

```bash
git clone https://github.com/Comfy-Org/Comfy-Desktop.git
cd Comfy-Desktop
pnpm run init
```

`pnpm run init` configure un nouveau clone en une seule commande : il exécute `pnpm install` (avec les hooks `postinstall` et Husky) et `pnpm run bootstrap` pour compiler le Python d’amorçage fourni (voir ci-dessous).

### Lancer en mode développement

```bash
pnpm run dev               # Windows / macOS
./linux-dev.sh             # Linux
```

Sous Windows et macOS, configurez un nouveau clone et lancez l’application avec une seule commande : `pnpm run init:dev`.

### Tâches courantes

| Commande | Description |
| -------------------------------- | --------------------------------------------------------------------- |
| `pnpm run init:dev` | Installe les dépendances, compile le Python d’amorçage, puis exécute `pnpm run dev`. |
| `pnpm run dev` | Lance l’application en mode développement. |
| `pnpm test` | Tests unitaires ([Vitest](https://vitest.dev/)). |
| `pnpm run test:integration` | Suite de tests d’intégration. |
| `pnpm run test:e2e` | Tests de bout en bout ([Playwright](https://playwright.dev/)). |
| `pnpm run test:e2e:lifecycle` | Projet Playwright de cycle de vie (installations et téléchargements réels ; voir `e2e/README.md`). |
| `pnpm run typecheck` | Vérifie les types (Node, web, E2E et intégration). |
| `pnpm run lint` / `lint:fix` | Analyse statique (ESLint). |
| `pnpm run format` | Met en forme le code (Prettier). |
| `pnpm run build:{win,mac,linux}` | Génère les paquets de distribution locaux dans `dist/`. |

Voir [`TESTING.md`](TESTING.md) pour les catégories de tests, leur exécution et le classement des nouveaux tests.

### Structure du projet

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
<summary><b>Python d’amorçage</b> (moteur Git inclus)</summary>

L’application fournit dans `bootstrap-python/<platform>/` un Python autonome minimal (environ 15–20 Mo) qui intègre `pygit2`. Il permet les opérations Git (clone, fetch, ls-remote) avant qu’un environnement ComfyUI autonome ne soit configuré. L’application fonctionne donc sans commande `git` installée sur le système.

| Commande | Fonction |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm run bootstrap` | Compile localement via `scripts/build-bootstrap-python.mjs` (sans Python système). Détecte la plateforme et l’architecture hôtes ; pour une autre cible, utilisez `--platform win-x64\|win-arm64\|mac-arm64\|linux-x64`. |
| `pnpm run bootstrap:fetch` | Télécharge une archive précompilée depuis la version [`bootstrap-v3`](https://github.com/Comfy-Org/Comfy-Desktop/releases/tag/bootstrap-v3) (plus rapide). Définissez `GITHUB_TOKEN` pour vous authentifier. |

Les deux commandes écrivent dans `bootstrap-python/{win-x64,win-arm64,mac-arm64,linux-x64}/` (ignoré par Git). Ce dossier doit exister avant `pnpm run dev` ou `pnpm run build:*`. `win-arm64` est la compilation native de Windows sur Arm (NVIDIA RTX Spark, Snapdragon X). En mode développement, l’application sélectionne `win-<process.arch>` ; pour l’installateur arm64, cette sélection est faite par `targetOverrides` de ToDesktop.

Lors de l’exécution, le processus principal choisit le moteur Git dans cet ordre ([`src/main/lib/ipc/index.ts`](src/main/lib/ipc/index.ts)) : pygit2 d’amorçage → pygit2 de l’installation autonome → `git` système. Définissez `COMFY_FORCE_BOOTSTRAP_GIT=1` (ou utilisez `pnpm run dev:bootstrap`) pour vérifier le chemin intégré livré aux utilisateurs sans Git.

</details>

## Publication des versions

> Les compilations de production sont exécutées par [ToDesktop](https://www.todesktop.com/) dans la CI ; rien n’est compilé localement. Toute personne chargée de la maintenance peut publier une version en lançant un workflow et en fusionnant une pull request (PR).

**Pour publier une version :**

1. Ouvrez le workflow **[Version Bump](../../actions/workflows/version-bump.yml)** → **Run workflow**, puis choisissez :
   - **`channel`** : `stable` pour une version définitive (marquée **Latest**) ou `rc` pour une préversion de test.
   - **`bump`** : `patch` / `minor` / `major`.
2. Le workflow ouvre une PR **`chore: bump version to vX.Y.Z`**, créée par **`cloud-code-bot`** et étiquetée **`Release`**.
3. **Examinez, approuvez et fusionnez** cette PR.
4. Le reste est automatique : la fusion crée le tag `vX.Y.Z`, déclenche la compilation ToDesktop et fournit la nouvelle version aux utilisateurs de Desktop. Aucun tag à créer et aucun brouillon à publier manuellement.

<details>
<summary><b>Pipeline et configuration</b></summary>

Trois workflows se trouvent dans [`.github/workflows/`](.github/workflows/) :

| Workflow | Déclencheur | Rôle |
| --------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `version-bump.yml` | Manuel (**Run workflow**) | Le bot ouvre la PR de changement de version et lui applique l’étiquette `Release`. |
| `release-from-pr-label.yml` | `pull_request_target: closed` | À la fusion d’une PR étiquetée `Release`, crée le tag `vX.Y.Z` et déclenche la compilation. |
| `build-release.yml` | Push d’un tag `v*` | Exécute `pnpm run build`, envoie les fichiers de correspondance des sources à Datadog, exécute `todesktop build` et publie la version GitHub (`stable` → Latest, `-rc` → préversion). |

Équivalent de l’étape 1 en ligne de commande :

```bash
gh workflow run version-bump.yml -f channel=stable -f bump=patch
```

**Configuration de GitHub Actions :**

- Variable `APP_ID` et secret `CLOUD_CODE_BOT_PRIVATE_KEY` pour l’application GitHub `cloud-code-bot`, qui ouvre la PR de changement de version. Toute personne chargée de la maintenance peut ainsi publier sans jeton personnel.
- Secrets `TODESKTOP_ACCESS_TOKEN`, `TODESKTOP_EMAIL` (CLI ToDesktop) et `DATADOG_API_KEY` (fichiers de correspondance des sources RUM).

</details>

## Données et dépannage

<details>
<summary><b>Emplacement des données</b></summary>

Sous Windows et macOS, les données résident dans le chemin Electron standard `userData`. Le développement et la production utilisent des dossiers **distincts** : Electron prend dans `package.json` le champ `name` (`comfyui-desktop-2`) en développement et `productName` (`Comfy Desktop`) pour les applications empaquetées :

| | Windows | macOS | Linux |
| -------------- | ----------------------------- | ------------------------------------------------- | ----------------------------- |
| **Développement** | `%APPDATA%\comfyui-desktop-2` | `~/Library/Application Support/comfyui-desktop-2` | `~/.config/comfyui-desktop-2` |
| **Production** | `%APPDATA%\Comfy Desktop` | `~/Library/Application Support/Comfy Desktop` | `~/.config/Comfy Desktop` |

Sous Linux, l’application suit la [spécification des répertoires de base XDG](https://specifications.freedesktop.org/basedir-spec/latest/) pour la configuration, les données, le cache et l’état. Le dossier d’installation par défaut est `~/ComfyUI-Installs`.

</details>

<details>
<summary><b>Réinitialisation ou installation propre</b></summary>

Si une mise à jour manuelle casse la mise en forme ou les menus déroulants, généralement à cause d’un ancien profil Chromium, les scripts [`scripts/reset-*`](scripts/) effacent les données à tous les emplacements connus. Ils **demandent confirmation avant l’effacement** et **ne touchent pas** à `~/ComfyUI-Installs`.

Quittez d’abord l’application, puis exécutez :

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

Utilisez `--yes` (ou `-Yes` sous Windows) pour passer la confirmation. Après le nettoyage, réinstallez la dernière version. Vous devrez peut-être rajouter les installations avec **« Add existing installation »**, car `installations.json` est également supprimé.

</details>

## Contribuer

Les signalements et pull requests sont les bienvenus. Avant d’ouvrir une PR, exécutez localement `pnpm run typecheck`, `pnpm run lint` et `pnpm test` (voir [Développement](#development)). Pour les conventions de code, consultez [`AGENTS.md`](AGENTS.md).

## Communauté

- 💬 **Discord** — [comfy.org/discord](https://www.comfy.org/discord)
- 🌐 **Site web** : [comfy.org](https://www.comfy.org)
- 🐛 **Signalements** : [GitHub Issues](https://github.com/Comfy-Org/Comfy-Desktop/issues)
- 🧠 **ComfyUI** : [github.com/Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)
- 📦 **Environnements autonomes** : [ComfyUI-Standalone-Environments](https://github.com/Comfy-Org/ComfyUI-Standalone-Environments)

## Licence

Comfy Desktop est disponible sous deux licences :

- **[GNU Affero General Public License v3.0 ou ultérieure](LICENSE.md)** : utilisation gratuite aux conditions de l’AGPL, dont l’obligation de fournir le code source en cas d’utilisation en réseau.
- **Licence commerciale** : pour utiliser le logiciel dans des produits propriétaires ou des services hébergés sans obligations AGPL. Contact : **[licensing@comfy.org](mailto:licensing@comfy.org)**.

Exception : le paquet [`@comfyorg/comfyui-desktop-bridge-types`](packages/comfyui-desktop-bridge-types), l’interface TypeScript du pont vers le frontend hébergé, reste sous [licence MIT](packages/comfyui-desktop-bridge-types/LICENSE). Cette exception s’applique uniquement à ce paquet et ne détermine pas les obligations de licence des autres composants du dépôt ni celles des distributions combinées.

© Comfy Org.
