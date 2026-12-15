---
title: "Manuel avancé"
description: "Explorez le démarrage du système, les applications de caméra, l'inférence AI, le traitement multimédia et le déploiement d'applications sur les cartes ArmSoM. Choisissez un guide ci-dessous pour la configuration de l'environnement, les commandes et les exemples."
image: /img/armsom-social-card.png
slug: /advanced-manual
toc_max_heading_level: 2
directory:
  rknn-llm: {label: "Exécuter un grand modèle de langage sur le NPU", summary: "RKLLM"}
  rknn: {label: "Convertir un modèle et lancer l’inférence sur la carte", summary: "RKNN SDK"}
  armsom-camera: {label: "Prévisualiser, photographier et filmer", summary: "Caméra ArmSoM"}
  ffmpeg: {label: "Configurer l’accélération vidéo matérielle", summary: "FFmpeg · MPP"}
  opencv-mpp-preview: {label: "Prévisualiser la vidéo et détecter les mouvements", summary: "OpenCV"}
  rockchip-video-codec: {label: "Encoder et décoder H.264 et H.265 par matériel", summary: "GStreamer · MPP"}
  docker-compose: {label: "Déployer des services Python et Redis", summary: "Docker Compose"}
  jellyfin: {label: "Créer une médiathèque avec transcodage matériel", summary: "Jellyfin"}
  rockchip-boot: {label: "Analyser le démarrage et ses journaux", summary: "BootROM · U-Boot"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# Manuel avancé {#advanced-manual}

Choisissez un cas pratique pour consulter les outils et les étapes nécessaires.

## Inférence IA {#2-ai-inference}

<CategoryDocCards section="advanced-manual" group="ai" />

## Caméras et multimédia {#3-multimedia-development}

<CategoryDocCards section="advanced-manual" group="multimedia" />

## Applications et services {#4-applications-and-services}

<CategoryDocCards section="advanced-manual" group="applications" />

## Démarrage du système {#1-system-boot-and-cameras}

<CategoryDocCards section="advanced-manual" group="system" />
