---
description: "Escolha a imagem do ArmSoM OS Debian 12 ou do ArmSoM OS Ubuntu 22.04 LTS para sua placa. Conheça as ferramentas para periféricos e câmeras e veja o histórico de alterações."
keywords: [ArmSoM OS, imagens oficiais, histórico de alterações, Debian 12, Ubuntu 22.04 LTS, armsom-overlay, armsom-camera]
image: /img/armsom-social-card.png
sidebar_label: "Imagens e versões"
sidebar_position: 1
slug: /getting-start/armsom-os
toc_max_heading_level: 3
---

import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Imagens oficiais da ArmSoM e histórico de alterações

As imagens oficiais da ArmSoM contêm o sistema operacional compilado para cada modelo de placa. Baixe e grave a imagem do seu modelo para iniciar o sistema, configurar periféricos e desenvolver aplicativos. A ArmSoM planeja lançar a primeira geração de imagens do ArmSoM OS em **dezembro de 2026**. As atualizações seguintes serão registradas nesta página.

<nav className="armsom-doc-shortcuts" aria-label="Atalhos da página"><a href="#choose">Escolher e baixar a imagem</a><a href="#tools">Periféricos e câmeras</a><a href="#schedule">Plano de lançamentos</a><a href="#changelog">Histórico de alterações</a></nav>

## Conheça o ArmSoM OS {#armsom-os}

O **ArmSoM OS** é um sistema operacional Linux que a ArmSoM adapta às suas placas de desenvolvimento e aos seus módulos de computação. Inclui drivers específicos de cada placa, componentes multimídia e ferramentas de uso frequente. A equipe da ArmSoM usa principalmente o [ArmSoM Linux SDK](../build_and_deploy/armsom-sdk.md) para compilar e publicar as imagens oficiais.

Atualmente, as principais distribuições compatíveis com o ArmSoM OS são o **Debian 12** e o **Ubuntu 22.04 LTS**. Em ambas as versões, é possível configurar periféricos pelo menu gráfico do `armsom-overlay`. A ArmSoM planeja adicionar suporte ao **Debian 13** e ao **Ubuntu 24.04 LTS**.

<figure className="armsom-doc-figure">
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="Área de trabalho GNOME do ArmSoM OS Debian 12 em uma SiGE5" width="1920" height="1080" style={{height: 'auto'}} />
  <figcaption>ArmSoM OS Debian 12 · Área de trabalho GNOME · SiGE5</figcaption>
</figure>

### Escolher e baixar a imagem {#choose}

Localize o modelo da placa na [documentação do produto](../products.md) e abra “Recursos → Imagem Oficial”. Se usar um módulo de computação, confira também o modelo da placa base. Escolha a versão do sistema de acordo com os pacotes exigidos pelo projeto. O codinome da distribuição no nome do arquivo ajuda a identificar a imagem correta.

| Versão do sistema | Codinome | armsom-overlay |
| --- | :---: | :---: |
| **ArmSoM OS Debian 12** | `bookworm` | Configuração gráfica |
| **ArmSoM OS Ubuntu 22.04 LTS** | `jammy` | Configuração gráfica |

- Use a **edição com ambiente gráfico (GNOME / XFCE)** para conectar um monitor e usar aplicativos gráficos. Para alternar os modos da câmera no Cheese ou no guvcview, escolha a edição do ArmSoM OS Debian 12 com ambiente gráfico.
- Use a **edição de linha de comando (Server / CLI)** para administrar a placa por SSH, executar serviços em segundo plano ou coletar dados da câmera.

Consulte a [pasta de downloads do produto](./1.cloud-disk.md#doc-section-1) para saber quais sistemas e ambientes gráficos estão disponíveis para a placa. Após o download, confira o [nome do arquivo de imagem](./1.cloud-disk.md#doc-section-4) e siga as instruções para [gravar a imagem](./2.flash-img.md) e [acessar o sistema pela primeira vez](./4.board-startup.md).

### Configuração de periféricos e aplicativos de câmera {#tools}

Execute `sudo armsom-overlay` em um terminal do ambiente gráfico, em uma sessão SSH ou no console serial para abrir o menu gráfico. O menu também funciona na edição Server. As interfaces e os periféricos disponíveis variam de acordo com o modelo da placa.

<div className="cards">
  <Link className="card card-link" to="/advanced-manual/overlay#menu-config">
    <img src={useBaseUrl('/img/getting-started/armsom-overlay-menu.webp')} alt="Menu de configuração de periféricos do armsom-overlay no CM5" width="1575" height="836" loading="lazy" style={{width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'contain', borderRadius: '6px'}} />
    <strong style={{margin: '0.75rem 0 0.35rem'}}>armsom-overlay · Periféricos</strong>
    <p>Selecione a câmera, a tela ou as funções do conector de 40 pinos no menu do terminal. Salve as alterações e reinicie a placa para aplicá-las.</p>
    <span className="preview-text-link">Guia de configuração de periféricos →</span>
  </Link>
  <Link className="card card-link" to="/advanced-manual/armsom-camera">
    <img src={useBaseUrl('/img/advanced_manual/armsom-camera/cheese-fullscreen.webp')} alt="Prévia da câmera no Cheese na área de trabalho do Debian 12 em um CM7S" width="1152" height="632" loading="lazy" style={{width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'contain', borderRadius: '6px'}} />
    <strong style={{margin: '0.75rem 0 0.35rem'}}>armsom-camera · Câmera</strong>
    <p>Selecione a câmera, alterne os modos, tire fotos e grave vídeos pela linha de comando. A imagem mostra a prévia da câmera no Cheese no Debian 12.</p>
    <span className="preview-text-link">Guia de uso da câmera →</span>
  </Link>
</div>

Para configurar uma câmera MIPI, selecione a interface e o módulo correspondentes no menu, salve as alterações e reinicie a placa. Nas placas com RK3576, RK3588 ou RK3588S e os componentes de câmera instalados, execute [`armsom-camera list`](../Advanced%20Manual/2.armsom-camera.md#server-list) para consultar as câmeras detectadas, as resoluções e as taxas de quadros disponíveis.

## Plano de lançamentos {#schedule}

A partir de **dezembro de 2026**, a ArmSoM planeja lançar as imagens oficiais por geração. Esta página registrará as atualizações da mais recente à mais antiga, com as placas compatíveis, os novos recursos, as correções, os problemas conhecidos e as instruções de atualização.

- A ArmSoM planeja lançar uma **versão principal** por ano. A primeira geração começará com a **V1.0** e a próxima, com a **V2.0**.
- Ao longo do ano, a ArmSoM poderá lançar **versões secundárias**, como a **V1.1** e a **V1.2**, para ampliar o suporte a hardware, aprimorar as ferramentas ou corrigir erros.

A numeração das imagens independe da versão da distribuição Linux. Por exemplo, tanto a primeira imagem do ArmSoM OS Debian 12 quanto a do ArmSoM OS Ubuntu 22.04 LTS terão o número de versão **V1.0**.

## Histórico de alterações {#changelog}

### V1.0 · Primeira geração de imagens oficiais {#v1-0}

**Lançamento previsto para dezembro de 2026**

| Componente | Recursos previstos para a primeira versão |
| --- | --- |
| Sistema base | ArmSoM OS Debian 12 e ArmSoM OS Ubuntu 22.04 LTS |
| Periféricos | O [armsom-overlay](./14.overlay.md#menu-config) permitirá configurar periféricos pelo terminal do ambiente gráfico, por SSH ou pelo console serial sem editar manualmente os arquivos de inicialização. |
| Câmera | O [armsom-camera](../Advanced%20Manual/2.armsom-camera.md#server-cli) permitirá tirar fotos e gravar vídeos sem conectar um monitor. |
| Desenvolvimento e personalização | O [ArmSoM Linux SDK](../build_and_deploy/armsom-sdk.md) permite personalizar o kernel, a árvore de dispositivos e o sistema de arquivos raiz. |

No lançamento, a ArmSoM publicará a lista de placas compatíveis, as respectivas versões do kernel e as instruções de atualização. Se precisar instalar o sistema agora, baixe uma das imagens disponíveis na pasta do seu modelo no [Google Drive da ArmSoM](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56?usp=drive_link).
