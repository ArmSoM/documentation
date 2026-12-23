---
title: "Primeiros passos"
description: "Conheça o ArmSoM OS, um sistema Linux baseado em Debian e personalizado pela equipe ArmSoM. Comece com atualização de imagem, primeira inicialização, rede, configuração do sistema e desenvolvimento de aplicativos."
image: /img/armsom-social-card.png
slug: /getting-start
toc_max_heading_level: 2
directory:
  cloud-disk: {label: "Baixar imagem", summary: "Escolha o modelo"}
  flash-img: {label: "Gravar imagem", summary: "Em SD ou eMMC"}
  name: {label: "Credenciais", summary: "Confira o usuário e a senha"}
  board-startup: {label: "Acessar o sistema", summary: "Ligue a placa e entre"}
  startup-network: {label: "Rede", summary: "Conectar ao Wi-Fi e definir IP fixo"}
  vnc-connect: {label: "Área de trabalho VNC", summary: "Acessar a placa remotamente"}
  file-cross-trans: {label: "Transferir arquivos", summary: "Usar SSH ou NFS"}
  apt-update-sourcelist: {label: "Fontes do APT", summary: "Atualizar listas e corrigir erros"}
  apt-update-kernel-packet: {label: "Atualizar o kernel", summary: "Instalar pacotes com ou sem internet"}
  armbian-config-tool: {label: "Configuração", summary: "Usar armbian-config"}
  config-file_and_device-tree: {label: "Árvore de dispositivos", summary: "Relacionar a árvore aos parâmetros de boot"}
  check-board-information: {label: "Informações do sistema", summary: "Ver CPU, temperatura e armazenamento"}
  overlay: {label: "Overlays", summary: "Ativar os periféricos necessários"}
  ubuntu-rockchip: {label: "Ubuntu Rockchip", summary: "Compilar e gravar o firmware Ubuntu"}
  gcc-compile: {label: "GCC", summary: "Compilar em C e configurar o desenvolvimento remoto"}
  windows-on-arm-cm5-io: {label: "Windows on Arm", summary: "Instalar Windows 11 na CM5-IO"}
  sige-family-started: {label: "Manual Sige", summary: "Alimentação, gravação e interfaces"}
  aim-family-started: {label: "Manual AIM", summary: "Alimentação, gravação e interfaces"}
  allegro-to-altium: {label: "Importar PCB", summary: "Importar do Allegro para o Altium Designer"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Primeiros passos {#getting-started}

Confira o modelo da placa. Siga estas quatro etapas para instalar o sistema e iniciar a sessão.

## Primeira inicialização {#1-preparation-and-first-boot}

<CategoryDocCards section="getting-start" group="setup" />

<details className="directory-os">
<summary>Sobre o ArmSoM OS e o ambiente gráfico</summary>

O **ArmSoM OS** é um sistema baseado no Debian que a ArmSoM mantém para seus computadores de placa única e sistemas em módulo. Ele inclui drivers específicos de cada placa, componentes multimídia e o aplicativo [Câmera ArmSoM](./Advanced%20Manual/2.armsom-camera.md). As imagens recentes do **Debian 12** e do **Ubuntu 22.04** geradas com o SDK da ArmSoM incluem o [armsom-overlay](./Getting%20Started/14.overlay.md) para configurar periféricos pelo terminal.

Dependendo das imagens disponíveis do seu produto, escolha um desktop GNOME ou XFCE, ou uma edição Server, e instale software com APT para aprendizagem, desenvolvimento embarcado, aplicativos multimídia e implantação de serviços. Os desenvolvedores também podem personalizar o kernel, a árvore de dispositivos e o sistema de arquivos raiz usando o código aberto [ArmSoM SDK](./build_and_deploy/armsom-sdk.md).

<figure>
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="Área de trabalho GNOME do ArmSoM OS na SiGE5" width="1920" height="1080" loading="lazy" />
  <figcaption className="armsom-image-caption">ArmSoM OS · Debian 12 · GNOME</figcaption>
</figure>

</details>

## Conexão e transferência de arquivos {#2-connection-and-file-transfer}

<CategoryDocCards section="getting-start" group="connection" />

## Configuração e atualizações {#3-system-configuration-and-updates}

<CategoryDocCards section="getting-start" group="system" />

## Desenvolvimento e guias por série {#4-development-and-series-guides}

<CategoryDocCards section="getting-start" group="development" />
