# CfUImium

[English](README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · **Português (Brasil)** · [Русский](README.ru.md) · [Italiano](README.it.md) · [العربية](README.ar.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md)

Edição somente local 1.1.10-local.1. Alterações © 2332 com auxílio de IA. A telemetria do aplicativo, as sessões hospedadas e o login integrado na nuvem estão desativados.

CfUImium é uma modificação independente do Comfy Desktop v1.1.10, realizada em 29 de novembro de 2026.
Direitos autorais do projeto original: © Comfy Org. As marcas de seus produtos e serviços pertencem a seus respectivos titulares.
O CfUImium é distribuído sem garantia sob a licença AGPL-3.0-or-later. Você pode modificá-lo e redistribuí-lo segundo os termos dessa licença.
O diretório de recursos da instalação inclui `LICENSE.txt` e `CfUImium-source.zip`.

## Compilar o instalador do Windows

Use Node 22 e pnpm 10.28.1. Execute os comandos abaixo no PowerShell, no diretório do código-fonte. O arquivo gerado pelo Git precisa conter o código-fonte desta versão. Se estiver usando o ZIP fornecido, copie-o para `resources/CfUImium-source.zip` em vez de executar `git archive`.

```powershell
git archive --format=zip -o resources/CfUImium-source.zip HEAD
pnpm install --frozen-lockfile
pnpm run bootstrap
pnpm run build
pnpm exec electron-builder --win --x64 --publish never --config.npmRebuild=false
```

## Documentação do projeto original • Comfy Desktop v1.1.10

<div align="center">

<img src="assets/Comfy_Logo_x512.png" alt="Comfy Desktop" width="128" />

# Comfy Desktop

**Instale, execute e gerencie o [ComfyUI](https://github.com/Comfy-Org/ComfyUI) em um só aplicativo, sem complicações com dependências.**

[![Versão](https://img.shields.io/github/v/release/Comfy-Org/Comfy-Desktop?display_name=tag&style=flat&label=release&color=4f46e5)](https://github.com/Comfy-Org/Comfy-Desktop/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/Comfy-Org/Comfy-Desktop/ci.yml?branch=main&style=flat&label=CI)](https://github.com/Comfy-Org/Comfy-Desktop/actions/workflows/ci.yml)
[![Licença](https://img.shields.io/github/license/Comfy-Org/Comfy-Desktop?style=flat&color=blue)](LICENSE.md)
[![Estrelas](https://img.shields.io/github/stars/Comfy-Org/Comfy-Desktop?style=flat&logo=github&color=f5c518)](https://github.com/Comfy-Org/Comfy-Desktop/stargazers)
[![Discord](https://img.shields.io/badge/Discord-comfy.org-5865F2?style=flat&logo=discord&logoColor=white)](https://www.comfy.org/discord)
![Plataformas](https://img.shields.io/badge/platforms-Windows%20·%20macOS-555?style=flat)

[**Baixar**](#download) · [**Primeiros passos**](#getting-started) · [**Contribuir**](#development) · [**Discord**](https://www.comfy.org/discord)

</div>

---

O Comfy Desktop é o aplicativo oficial para computadores do **ComfyUI**, o mecanismo de IA generativa baseado em nós. Ele instala o ComfyUI em um ambiente autônomo com suporte a GPU, permite usar **várias instalações independentes em paralelo** e mantém tudo atualizado. Assim você pode criar fluxos de trabalho em vez de resolver problemas com Python, CUDA e pip.

<div align="center">
  
</div>

## Recursos

- 🧩 **Várias instalações em paralelo**: execute quantas instalações independentes do ComfyUI quiser, cada uma com sua própria versão, modelos e nós personalizados. Alterne entre elas sem conflitos.
- 📦 **Ambientes isolados com suporte a GPU**: cada instalação inclui um Python que pode ser movido, além de PyTorch e pacotes wheel de GPU pré-compilados. Sem falhas de pip/uv ou surpresas com CUDA na instalação.
- 🔄 **Atualizações com um clique**: atualize o ComfyUI e os nós personalizados para a última versão na própria instalação. Não é preciso usar o terminal, chamar o git nem baixar novamente vários gigabytes do ambiente.
- 📸 **Snapshots e restauração**: faça uma cópia de segurança de uma instalação e restaure-a se uma atualização ou um nó personalizado causar problemas.
- 📥 **Aproveite uma instalação existente**: importe e migre no próprio local suas instalações do ComfyUI, sejam elas portáteis, feitas via git ou criadas por uma versão anterior do Desktop.
- 🖥️ **Multiplataforma**: Windows, macOS e Linux.
- ⬆️ **Atualizações automáticas integradas**: o aplicativo se mantém atualizado.
- 🛠️ **Funciona sem o Git do sistema**: inclui um ambiente mínimo de inicialização com Python e `pygit2`, permitindo clonar em um computador recém-configurado.

<a name="download"></a>

## Baixar 

<div align="center">

[![Baixar o Comfy Desktop](https://img.shields.io/badge/⬇%20Download%20Comfy%20Desktop-Windows%20·%20macOS-4f46e5?style=for-the-badge)](https://dl.todesktop.com/241130tqe9q3y)

**[dl.todesktop.com/241130tqe9q3y](https://dl.todesktop.com/241130tqe9q3y)**: um único link que detecta sua plataforma automaticamente.

</div>

> **É sua primeira vez no ComfyUI?** Basta baixar, instalar e abrir o aplicativo. Ele guia você na criação do primeiro ambiente. Não é preciso usar o terminal.

**Requisitos:** Windows, macOS (Apple Silicon) ou Linux. Para ter melhor desempenho, recomenda-se uma GPU dedicada NVIDIA ou AMD ou Apple Silicon, mas não é obrigatório.

<details>
<summary><b>Instruções de instalação por plataforma</b></summary>

**Windows**: execute o instalador NSIS (`.exe`) e abra o aplicativo pelo menu Iniciar ou pelo atalho da área de trabalho.

**macOS**: abra o `.dmg`, arraste o **Comfy Desktop** para Aplicativos e abra-o por lá.

**Linux**: para o pacote `.deb` (Debian/Ubuntu), execute no diretório em que o arquivo foi baixado:

```bash
sudo apt install ./*.deb
```

AppImage:

```bash
chmod +x ./*.AppImage
./*.AppImage --no-sandbox
```

Depois, abra o aplicativo pelo menu de aplicativos.

</details>

<a name="getting-started"></a>

## Primeiros passos 

1. **Baixe e instale** o Comfy Desktop para o seu sistema operacional (veja acima).
2. **Abra o aplicativo.**
3. **Crie uma instalação**: escolha um ambiente autônomo com suporte a GPU. O Comfy Desktop baixa e configura o ambiente para você. Se já tem o ComfyUI instalado, você pode importar essa instalação.
4. **Clique para iniciar**: o aplicativo inicia e abre o ComfyUI. Você já pode criar seus fluxos de trabalho.

Depois, você pode adicionar instalações, criar snapshots antes de mudanças arriscadas e atualizar o ComfyUI ou seus nós personalizados separadamente em cada instalação.

<a name="development"></a>

## Desenvolvimento 

Contribuições são bem-vindas. O aplicativo usa [Electron](https://www.electronjs.org/), [Vue 3](https://vuejs.org/) e [TypeScript](https://www.typescriptlang.org/), com build feito pelo [electron-vite](https://electron-vite.org/).

### Pré-requisitos

- [**Node.js**](https://nodejs.org/) v22 LTS ou superior
- [**pnpm**](https://pnpm.io/) v10 ou superior (via Corepack)

```bash
nvm install 22 && nvm use 22   # recommended — https://github.com/nvm-sh/nvm
corepack enable                # enables pnpm (bundled with Node)
```

### Configuração

```bash
git clone https://github.com/Comfy-Org/Comfy-Desktop.git
cd Comfy-Desktop
pnpm run init
```

Após clonar o repositório, basta executar `pnpm run init` uma vez. O comando executa `pnpm install` (incluindo `postinstall` e os hooks do husky) e `pnpm run bootstrap` para compilar o Python de inicialização incluído (veja abaixo).

### Executar em modo de desenvolvimento

```bash
pnpm run dev               # Windows / macOS
./linux-dev.sh             # Linux
```

No Windows/macOS, após clonar o repositório, configure e inicie o aplicativo com um único comando: `pnpm run init:dev`.

### Tarefas comuns

| Comando | Descrição |
| -------------------------------- | --------------------------------------------------------------------- |
| `pnpm run init:dev` | Instala as dependências, compila o Python de inicialização e executa `pnpm run dev` |
| `pnpm run dev` | Inicia o aplicativo em modo de desenvolvimento |
| `pnpm test` | Testes de unidade ([Vitest](https://vitest.dev/)) |
| `pnpm run test:integration` | Suíte de testes de integração |
| `pnpm run test:e2e` | Testes de ponta a ponta ([Playwright](https://playwright.dev/)) |
| `pnpm run test:e2e:lifecycle` | Projeto Playwright para o ciclo de vida (instalações e downloads reais; veja `e2e/README.md`) |
| `pnpm run typecheck` | Verificação de tipos (node, web, e2e e integração) |
| `pnpm run lint` / `lint:fix` | Análise estática (ESLint) |
| `pnpm run format` | Formatação (Prettier) |
| `pnpm run build:{win,mac,linux}` | Gera pacotes locais para distribuição em `dist/` |

Para entender as categorias de teste, como executar cada uma e onde colocar um teste novo, consulte [`TESTING.md`](TESTING.md).

### Estrutura do projeto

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
<summary><b>Python de inicialização</b> (o backend Git incluído)</summary>

O aplicativo inclui um Python autônomo mínimo (cerca de 15–20 MB) com `pygit2` integrado em `bootstrap-python/<platform>/`. Ele disponibiliza as operações git (clone, fetch, ls-remote) antes que qualquer ambiente autônomo do ComfyUI seja configurado, permitindo usar o aplicativo sem o `git` do sistema.

| Comando | O que faz |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm run bootstrap` | Compila localmente com `scripts/build-bootstrap-python.mjs` (não é necessário ter o Python do sistema). A plataforma e a arquitetura são detectadas automaticamente; para escolher outro destino, informe `--platform win-x64\|win-arm64\|mac-arm64\|linux-x64`. |
| `pnpm run bootstrap:fetch` | Baixa um pacote pré-compilado da versão [`bootstrap-v3`](https://github.com/Comfy-Org/Comfy-Desktop/releases/tag/bootstrap-v3), o que é mais rápido. Defina `GITHUB_TOKEN` para autenticar. |

Os dois comandos gravam em `bootstrap-python/{win-x64,win-arm64,mac-arm64,linux-x64}/` (diretórios ignorados pelo Git). O diretório deve existir antes de `pnpm run dev` ou `pnpm run build:*`. `win-arm64` é o build nativo para Windows em Arm (NVIDIA RTX Spark, Snapdragon X). O aplicativo escolhe `win-<process.arch>` no modo de desenvolvimento; no instalador arm64, essa escolha é feita pelo `targetOverrides` do ToDesktop.

Durante a execução, o processo principal escolhe o backend git na seguinte ordem ([`src/main/lib/ipc/index.ts`](src/main/lib/ipc/index.ts)): pygit2 de inicialização → pygit2 da instalação autônoma → `git` do sistema. Defina `COMFY_FORCE_BOOTSTRAP_GIT=1` (ou execute `pnpm run dev:bootstrap`) para verificar o backend incluído para usuários sem git.

</details>

## Lançar versões

> Os builds de produção são feitos pelo [ToDesktop](https://www.todesktop.com/) no CI, não localmente. Qualquer mantenedor pode lançar uma versão, basta executar um fluxo de trabalho e mesclar um PR.

**Para lançar uma versão:**

1. Abra o fluxo de trabalho **[Version Bump](../../actions/workflows/version-bump.yml)**, selecione **Run workflow** e escolha:
   - **`channel`**: `stable` para lançamento oficial (promovido a **Latest**) ou `rc` para uma versão de pré-lançamento destinada a testes.
   - **`bump`**: `patch`, `minor` ou `major`.
2. O fluxo abre um PR **`chore: bump version to vX.Y.Z`**, criado por **`cloud-code-bot`** e marcado com **`Release`**.
3. **Revise, aprove e mescle** esse PR.
4. O restante é automático: a mesclagem cria a tag `vX.Y.Z`, que aciona o build do ToDesktop e entrega a nova versão aos usuários do Desktop. Não é necessário criar uma tag manualmente nem publicar um rascunho.

<details>
<summary><b>Pipeline e configuração</b></summary>

Há três fluxos de trabalho em [`.github/workflows/`](.github/workflows/):

| Fluxo de trabalho | Gatilho | Função |
| --------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `version-bump.yml` | Manual (**Run workflow**) | O bot abre o PR de atualização de versão e aplica o rótulo `Release`. |
| `release-from-pr-label.yml` | `pull_request_target: closed` | Quando um PR com rótulo `Release` é mesclado, cria a tag `vX.Y.Z` e dispara o build. |
| `build-release.yml` | Envio de uma tag `v*` | Executa `pnpm run build`, envia os mapas de código-fonte ao Datadog, executa `todesktop build` e publica o GitHub Release (`stable` → Latest; `-rc` → pré-lançamento). |

Equivalente do passo 1 na linha de comando:

```bash
gh workflow run version-bump.yml -f channel=stable -f bump=patch
```

**Configuração do GitHub Actions:**

- A variável `APP_ID` e o segredo `CLOUD_CODE_BOT_PRIVATE_KEY` são usados pelo GitHub App `cloud-code-bot`, que abre o PR de atualização da versão. Assim, qualquer mantenedor pode lançar uma versão sem token pessoal.
- Segredos `TODESKTOP_ACCESS_TOKEN`, `TODESKTOP_EMAIL` (ToDesktop CLI) e `DATADOG_API_KEY` (mapas de código-fonte do RUM).

</details>

## Dados e solução de problemas

<details>
<summary><b>Localização dos dados</b></summary>

No Windows/macOS, os dados do aplicativo ficam no caminho padrão `userData` do Electron. Desenvolvimento e produção usam diretórios **separados**, pois o Electron deriva o nome de `name` em `package.json` (`comfyui-desktop-2`) no desenvolvimento e de `productName` (`Comfy Desktop`) nos builds empacotados:

|                | Windows                       | macOS                                             | Linux                         |
| -------------- | ----------------------------- | ------------------------------------------------- | ----------------------------- |
| **Desenvolvimento** | `%APPDATA%\comfyui-desktop-2` | `~/Library/Application Support/comfyui-desktop-2` | `~/.config/comfyui-desktop-2` |
| **Produção** | `%APPDATA%\Comfy Desktop` | `~/Library/Application Support/Comfy Desktop` | `~/.config/Comfy Desktop` |

No Linux, o aplicativo segue a [especificação de diretórios-base XDG](https://specifications.freedesktop.org/basedir-spec/latest/) para configuração, dados, cache e estado. O diretório padrão de instalações é `~/ComfyUI-Installs`.

</details>

<details>
<summary><b>Redefinição / instalação limpa</b></summary>

Se uma atualização manual fizer o aplicativo parar de funcionar corretamente (por exemplo, estilos ausentes ou menus suspensos inativos, normalmente por causa de um perfil antigo do Chromium), os utilitários [`scripts/reset-*`](scripts/) apagam todos os locais de dados conhecidos. Eles **pedem confirmação antes de apagar** e **não mexem em** `~/ComfyUI-Installs`.

Feche o aplicativo e, em seguida, execute:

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

Use `--yes` (ou `-Yes` no Windows) para pular a confirmação. Após a limpeza, reinstale a versão mais recente. Talvez seja preciso adicionar novamente as instalações com **“Add existing installation” (“Adicionar instalação existente”)**, pois `installations.json` também é apagado.

</details>

## Contribuir

Issues e pull requests são bem-vindos. Antes de abrir um PR, execute localmente `pnpm run typecheck`, `pnpm run lint` e `pnpm test`. Veja [Desenvolvimento](#development). Para as convenções de código, consulte [`AGENTS.md`](AGENTS.md).

## Comunidade

- 💬 **Discord** — [comfy.org/discord](https://www.comfy.org/discord)
- 🌐 **Site**: [comfy.org](https://www.comfy.org)
- 🐛 **Relatar problemas**: [GitHub Issues](https://github.com/Comfy-Org/Comfy-Desktop/issues)
- 🧠 **ComfyUI** — [github.com/Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)
- 📦 **Ambientes autônomos**: [ComfyUI-Standalone-Environments](https://github.com/Comfy-Org/ComfyUI-Standalone-Environments)

## Licença

O Comfy Desktop é distribuído sob duas modalidades de licença:

- **[GNU Affero General Public License v3.0 ou posterior](LICENSE.md)**: uso gratuito nos termos da AGPL, incluindo a obrigação de disponibilizar o código-fonte no caso de uso pela rede.
- **Licença comercial**: para uso em produtos proprietários ou serviços hospedados sem as obrigações da AGPL. Entre em contato pelo endereço **[licensing@comfy.org](mailto:licensing@comfy.org)**.

Exceção: o pacote [`@comfyorg/comfyui-desktop-bridge-types`](packages/comfyui-desktop-bridge-types) (a interface TypeScript da ponte para o frontend hospedado) continua sob a [Licença MIT](packages/comfyui-desktop-bridge-types/LICENSE). Essa exceção se aplica somente ao pacote e não determina as obrigações de licenciamento de outros componentes do repositório nem de distribuições combinadas.

© Comfy Org.
