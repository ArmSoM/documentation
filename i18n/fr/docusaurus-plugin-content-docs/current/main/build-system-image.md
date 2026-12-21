---
title: "Construire et déployer"
description: "Construisez des images Linux et Android avec les SDK ArmSoM, puis sauvegardez les systèmes et déployez des applications. Sélectionnez un guide pour le système et le flux de travail de déploiement dont vous avez besoin."
image: /img/armsom-social-card.png
slug: /build-system-image
toc_max_heading_level: 2
directory:
  armsom-sdk: {label: "Manuel d’utilisation de armsom-sdk", summary: "Configurez la carte et compilez l’image avec le SDK ArmSoM."}
  android-sdk: {label: "Manuel d’utilisation de android-sdk", summary: "Compilez Android 14 pour le RK3576."}
  backup: {label: "Sauvegarder le système", summary: "Enregistrez Debian dans une image de restauration."}
  Deploy_application: {label: "Déployer une application", summary: "Configurez le lancement automatique ou créez un paquet deb."}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# Construire et déployer {#build-and-deploy}

Compilez une image, sauvegardez le système en service ou déployez une application.

## SDK et compilation d’images {#1-sdks-and-image-builds}

<CategoryDocCards section="build-system-image" group="sdk" />

## Sauvegarde et déploiement {#2-backup-and-application-deployment}

<CategoryDocCards section="build-system-image" group="deployment" />
