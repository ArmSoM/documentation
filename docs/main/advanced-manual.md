---
title: Advanced Manual
description: "Explore system boot, camera applications, AI inference, multimedia processing and application deployment on ArmSoM boards. Choose a guide below for environment setup, commands and examples."
image: /img/armsom-social-card.png
slug: /advanced-manual
toc_max_heading_level: 2
directory:
  rknn-llm: {label: "Run large language models on the NPU", summary: "RKLLM"}
  rknn: {label: "Convert a model and run inference on the board", summary: "RKNN SDK"}
  armsom-camera: {label: "Preview, take photos and record video", summary: "ArmSoM Camera"}
  ffmpeg: {label: "Set up hardware-accelerated video", summary: "FFmpeg · MPP"}
  opencv-mpp-preview: {label: "Preview video and detect motion", summary: "OpenCV"}
  rockchip-video-codec: {label: "Encode and decode H.264 and H.265 in hardware", summary: "GStreamer · MPP"}
  docker-compose: {label: "Deploy Python and Redis services", summary: "Docker Compose"}
  jellyfin: {label: "Build a media library with hardware transcoding", summary: "Jellyfin"}
  rockchip-boot: {label: "Analyze the boot process and logs", summary: "BootROM · U-Boot"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# Advanced Manual

Choose a task to see the tools and steps you need.

## AI inference {#2-ai-inference}

<CategoryDocCards section="advanced-manual" group="ai" />

## Cameras and multimedia {#3-multimedia-development}

<CategoryDocCards section="advanced-manual" group="multimedia" />

## Applications and services {#4-applications-and-services}

<CategoryDocCards section="advanced-manual" group="applications" />

## System boot {#1-system-boot-and-cameras}

<CategoryDocCards section="advanced-manual" group="system" />
