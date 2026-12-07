---
title: "Primeiros passos"
description: "Conheça o ArmSoM OS, um sistema Linux baseado em Debian e personalizado pela equipe ArmSoM. Comece com atualização de imagem, primeira inicialização, rede, configuração do sistema e desenvolvimento de aplicativos."
image: /img/armsom-social-card.png
slug: /getting-start
toc_max_heading_level: 2
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Primeiros passos {#getting-started}

**ArmSoM SO** é um sistema operacional baseado em Debian personalizado e mantido pela equipe ArmSoM para seus computadores de placa única e sistemas em módulos. Ele integra drivers específicos da placa, componentes multimídia e ferramentas como [sobreposição de braço](./Getting%20Started/14.overlay.md) e [ArmSoM Aplicativos de câmera](./Advanced%20Manual/2.armsom-camera.md) para simplificar a configuração de periféricos e o desenvolvimento de aplicativos.

Dependendo das imagens disponíveis do seu produto, escolha um desktop GNOME ou XFCE, ou uma edição Server, e instale software com APT para aprendizagem, desenvolvimento embarcado, aplicativos multimídia e implantação de serviços. Os desenvolvedores também podem personalizar o kernel, a árvore de dispositivos e o sistema de arquivos raiz usando o código aberto [armsom-sdk](https://github.com/ArmSoM/manifests).

<figure style={{maxWidth: '860px', margin: '1.5rem auto'}}>
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="ArmSoM OS Debian 12 XFCE desktop running on CM7S" width="1920" height="1080" style={{width: '100%', height: 'auto', borderRadius: '12px'}} />
  <figcaption className="armsom-image-caption">ArmSoM Área de trabalho do SO: Debian 12 · XFCE</figcaption>
</figure>

Para sua primeira configuração, escolha uma imagem correspondente na documentação do produto e siga “Preparação e primeira inicialização” abaixo para atualizá-la e fazer login. Consulte os guias de conexão, manutenção e desenvolvimento conforme necessário.

## 1. Preparação e primeira inicialização {#1-preparation-and-first-boot}

<CategoryDocCards section="getting-start" group="setup" />

## 2. Conexão e transferência de arquivos {#2-connection-and-file-transfer}

<CategoryDocCards section="getting-start" group="connection" />

## 3. Configuração e atualizações do sistema {#3-system-configuration-and-updates}

<CategoryDocCards section="getting-start" group="system" />

## 4. Guias de desenvolvimento e séries {#4-development-and-series-guides}

<CategoryDocCards section="getting-start" group="development" />
