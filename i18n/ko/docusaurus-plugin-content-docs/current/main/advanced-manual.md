---
title: "고급 매뉴얼"
description: "ArmSoM 보드에서 시스템 부팅, 카메라 애플리케이션, AI 추론, 멀티미디어 처리 및 애플리케이션 배포를 살펴보세요. 환경 설정, 명령 및 예시를 보려면 아래 가이드를 선택하세요."
image: /img/armsom-social-card.png
slug: /advanced-manual
toc_max_heading_level: 2
directory:
  rknn-llm: {label: "NPU에서 대규모 언어 모델 실행", summary: "RKLLM"}
  rknn: {label: "모델 변환 및 보드에서 추론 실행", summary: "RKNN SDK"}
  armsom-camera: {label: "미리 보기, 사진 촬영 및 동영상 녹화", summary: "ArmSoM 카메라"}
  ffmpeg: {label: "동영상 하드웨어 가속 설정", summary: "FFmpeg · MPP"}
  opencv-mpp-preview: {label: "영상 미리 보기 및 움직임 감지", summary: "OpenCV"}
  rockchip-video-codec: {label: "H.264 및 H.265 하드웨어 인코딩과 디코딩", summary: "GStreamer · MPP"}
  docker-compose: {label: "Python 및 Redis 서비스 배포", summary: "Docker Compose"}
  jellyfin: {label: "미디어 라이브러리 및 하드웨어 트랜스코딩 설정", summary: "Jellyfin"}
  rockchip-boot: {label: "부팅 과정과 로그 분석", summary: "BootROM · U-Boot"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# 고급 매뉴얼 {#advanced-manual}

구현할 기능을 선택하고 필요한 도구와 절차를 확인하세요.

## AI 추론 {#2-ai-inference}

<CategoryDocCards section="advanced-manual" group="ai" />

## 카메라 및 멀티미디어 {#3-multimedia-development}

<CategoryDocCards section="advanced-manual" group="multimedia" />

## 애플리케이션 및 서비스 {#4-applications-and-services}

<CategoryDocCards section="advanced-manual" group="applications" />

## 시스템 부팅 {#1-system-boot-and-cameras}

<CategoryDocCards section="advanced-manual" group="system" />
