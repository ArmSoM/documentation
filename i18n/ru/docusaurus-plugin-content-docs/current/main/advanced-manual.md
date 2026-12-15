---
title: "Расширенное руководство"
description: "Изучите загрузку системы, приложения камеры, выводы искусственного интеллекта, обработку мультимедиа и развертывание приложений на платах ArmSoM. Выберите руководство ниже для настройки среды, команд и примеров."
image: /img/armsom-social-card.png
slug: /advanced-manual
toc_max_heading_level: 2
directory:
  rknn-llm: {label: "Запуск больших языковых моделей на NPU", summary: "RKLLM"}
  rknn: {label: "Преобразование модели и запуск на плате", summary: "RKNN SDK"}
  armsom-camera: {label: "Предпросмотр, фото и запись видео", summary: "Камера ArmSoM"}
  ffmpeg: {label: "Настройка аппаратного ускорения видео", summary: "FFmpeg · MPP"}
  opencv-mpp-preview: {label: "Просмотр видео и обнаружение движения", summary: "OpenCV"}
  rockchip-video-codec: {label: "Аппаратное кодирование и декодирование H.264 и H.265", summary: "GStreamer · MPP"}
  docker-compose: {label: "Развёртывание Python и Redis", summary: "Docker Compose"}
  jellyfin: {label: "Медиатека с аппаратным перекодированием", summary: "Jellyfin"}
  rockchip-boot: {label: "Анализ загрузки и журналов", summary: "BootROM · U-Boot"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# Расширенное руководство {#advanced-manual}

Выберите задачу, чтобы узнать, какие инструменты и шаги понадобятся.

## Запуск моделей ИИ {#2-ai-inference}

<CategoryDocCards section="advanced-manual" group="ai" />

## Камеры и мультимедиа {#3-multimedia-development}

<CategoryDocCards section="advanced-manual" group="multimedia" />

## Приложения и службы {#4-applications-and-services}

<CategoryDocCards section="advanced-manual" group="applications" />

## Загрузка системы {#1-system-boot-and-cameras}

<CategoryDocCards section="advanced-manual" group="system" />
