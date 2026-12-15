---
title: "応用マニュアル"
description: "ArmSoM ボードでのシステム起動、カメラ アプリケーション、AI 推論、マルチメディア処理、およびアプリケーション展開を探索します。環境セットアップ、コマンド、例については、以下のガイドを選択してください。"
image: /img/armsom-social-card.png
slug: /advanced-manual
toc_max_heading_level: 2
directory:
  rknn-llm: {label: "NPU で大規模言語モデルを実行", summary: "RKLLM"}
  rknn: {label: "モデル変換とボード上での推論", summary: "RKNN SDK"}
  armsom-camera: {label: "プレビュー・写真撮影・動画録画", summary: "ArmSoM カメラ"}
  ffmpeg: {label: "動画のハードウェアアクセラレーションを設定", summary: "FFmpeg · MPP"}
  opencv-mpp-preview: {label: "映像のプレビューと動体検出", summary: "OpenCV"}
  rockchip-video-codec: {label: "H.264・H.265 のハードウェア処理", summary: "GStreamer · MPP"}
  docker-compose: {label: "Python と Redis をデプロイ", summary: "Docker Compose"}
  jellyfin: {label: "メディアライブラリとハードウェア変換を設定", summary: "Jellyfin"}
  rockchip-boot: {label: "起動フローとログを解析", summary: "BootROM · U-Boot"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# 応用マニュアル {#advanced-manual}

目的に合う事例を選び、必要なツールと手順を確認できます。

## AI 推論 {#2-ai-inference}

<CategoryDocCards section="advanced-manual" group="ai" />

## カメラとマルチメディア {#3-multimedia-development}

<CategoryDocCards section="advanced-manual" group="multimedia" />

## アプリとサービス {#4-applications-and-services}

<CategoryDocCards section="advanced-manual" group="applications" />

## システム起動 {#1-system-boot-and-cameras}

<CategoryDocCards section="advanced-manual" group="system" />
