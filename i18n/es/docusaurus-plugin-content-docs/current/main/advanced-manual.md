---
title: "Manual avanzado"
description: "Explore el arranque del sistema, las aplicaciones de la cámara, la inferencia de IA, el procesamiento multimedia y la implementación de aplicaciones en placas ArmSoM. Elija una guía a continuación para configuración del entorno, comandos y ejemplos."
image: /img/armsom-social-card.png
slug: /advanced-manual
toc_max_heading_level: 2
directory:
  rknn-llm: {label: "Ejecutar modelos de lenguaje en la NPU", summary: "RKLLM"}
  rknn: {label: "Convertir modelos y ejecutar inferencias en la placa", summary: "RKNN SDK"}
  armsom-camera: {label: "Previsualizar, tomar fotos y grabar vídeo", summary: "Cámara ArmSoM"}
  ffmpeg: {label: "Configurar la aceleración de vídeo", summary: "FFmpeg · MPP"}
  opencv-mpp-preview: {label: "Previsualizar vídeo y detectar movimiento", summary: "OpenCV"}
  rockchip-video-codec: {label: "Codificar y decodificar H.264 y H.265 por hardware", summary: "GStreamer · MPP"}
  docker-compose: {label: "Desplegar servicios de Python y Redis", summary: "Docker Compose"}
  jellyfin: {label: "Crear una biblioteca con transcodificación por hardware", summary: "Jellyfin"}
  rockchip-boot: {label: "Analizar el arranque y sus registros", summary: "BootROM · U-Boot"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# Manual avanzado {#advanced-manual}

Elige un caso práctico para ver las herramientas y los pasos necesarios.

## Inferencia de IA {#2-ai-inference}

<CategoryDocCards section="advanced-manual" group="ai" />

## Cámaras y multimedia {#3-multimedia-development}

<CategoryDocCards section="advanced-manual" group="multimedia" />

## Aplicaciones y servicios {#4-applications-and-services}

<CategoryDocCards section="advanced-manual" group="applications" />

## Arranque del sistema {#1-system-boot-and-cameras}

<CategoryDocCards section="advanced-manual" group="system" />
