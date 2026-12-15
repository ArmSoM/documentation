---
title: "Manual Avançado"
description: "Explore a inicialização do sistema, aplicativos de câmera, inferência de IA, processamento multimídia e implantação de aplicativos em placas ArmSoM. Escolha um guia abaixo para configuração do ambiente, comandos e exemplos."
image: /img/armsom-social-card.png
slug: /advanced-manual
toc_max_heading_level: 2
directory:
  rknn-llm: {label: "Executar modelos de linguagem na NPU", summary: "RKLLM"}
  rknn: {label: "Converter um modelo e executar a inferência na placa", summary: "RKNN SDK"}
  armsom-camera: {label: "Visualizar, fotografar e gravar vídeos", summary: "Câmera ArmSoM"}
  ffmpeg: {label: "Configurar a aceleração de vídeo", summary: "FFmpeg · MPP"}
  opencv-mpp-preview: {label: "Visualizar vídeo e detectar movimento", summary: "OpenCV"}
  rockchip-video-codec: {label: "Codificar e decodificar H.264 e H.265 por hardware", summary: "GStreamer · MPP"}
  docker-compose: {label: "Implantar serviços Python e Redis", summary: "Docker Compose"}
  jellyfin: {label: "Criar uma biblioteca com transcodificação por hardware", summary: "Jellyfin"}
  rockchip-boot: {label: "Analisar a inicialização e os registros", summary: "BootROM · U-Boot"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# Manual Avançado {#advanced-manual}

Escolha um exemplo para ver as ferramentas e as etapas necessárias.

## Inferência de IA {#2-ai-inference}

<CategoryDocCards section="advanced-manual" group="ai" />

## Câmeras e multimídia {#3-multimedia-development}

<CategoryDocCards section="advanced-manual" group="multimedia" />

## Aplicativos e serviços {#4-applications-and-services}

<CategoryDocCards section="advanced-manual" group="applications" />

## Inicialização do sistema {#1-system-boot-and-cameras}

<CategoryDocCards section="advanced-manual" group="system" />
