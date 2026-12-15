---
title: 进阶手册
description: "围绕 ArmSoM 开发板的系统启动、摄像头应用、AI 推理、多媒体处理与应用部署，提供环境准备、操作命令和开发案例。选择下方文档，开始对应主题的开发。"
image: /img/armsom-social-card.png
slug: /advanced-manual
toc_max_heading_level: 2
directory:
  rknn-llm: {label: "在 NPU 上运行大语言模型", summary: "RKLLM"}
  rknn: {label: "转换模型并完成板端推理", summary: "RKNN SDK"}
  armsom-camera: {label: "预览、拍照和录制视频", summary: "ArmSoM 相机"}
  ffmpeg: {label: "安装视频硬件加速环境", summary: "FFmpeg · MPP"}
  opencv-mpp-preview: {label: "实现视频预览和运动检测", summary: "OpenCV"}
  rockchip-video-codec: {label: "实现 H.264 和 H.265 硬件编解码", summary: "GStreamer · MPP"}
  docker-compose: {label: "部署 Python 与 Redis 服务", summary: "Docker Compose"}
  jellyfin: {label: "搭建媒体库并启用硬件转码", summary: "Jellyfin"}
  rockchip-boot: {label: "分析系统启动与引导日志", summary: "BootROM · U-Boot"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# 进阶手册

按想要实现的功能选择案例，查看所需工具和操作步骤。

## AI 推理 {#2-ai-推理}

<CategoryDocCards section="advanced-manual" group="ai" />

## 相机与多媒体 {#3-多媒体开发}

<CategoryDocCards section="advanced-manual" group="multimedia" />

## 应用与服务 {#4-应用与服务}

<CategoryDocCards section="advanced-manual" group="applications" />

## 系统启动 {#1-系统启动与摄像头}

<CategoryDocCards section="advanced-manual" group="system" />
