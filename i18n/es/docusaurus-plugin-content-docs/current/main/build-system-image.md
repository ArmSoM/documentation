---
title: "Construir e implementar"
description: "Cree imágenes Linux y Android con los SDK ArmSoM, luego haga copias de seguridad de los sistemas e implemente aplicaciones. Seleccione una guía para el sistema y el flujo de trabajo de implementación que necesita."
image: /img/armsom-social-card.png
slug: /build-system-image
toc_max_heading_level: 2
directory:
  armsom-sdk: {label: "Manual de usuario de armsom-sdk", summary: "Configura la placa y compila una imagen con el SDK de ArmSoM."}
  android-sdk: {label: "Manual de usuario de android-sdk", summary: "Compila el firmware de Android 14 para RK3576."}
  backup: {label: "Crear una copia", summary: "Guarda Debian como imagen de recuperación."}
  Deploy_application: {label: "Desplegar aplicaciones", summary: "Configura el inicio automático o crea un paquete deb."}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# Construir e implementar {#build-and-deploy}

Compila una imagen, crea una copia del sistema en uso o despliega una aplicación.

## SDK y compilación de imágenes {#1-sdks-and-image-builds}

<CategoryDocCards section="build-system-image" group="sdk" />

## Copias de seguridad y despliegue {#2-backup-and-application-deployment}

<CategoryDocCards section="build-system-image" group="deployment" />
