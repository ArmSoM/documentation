---
title: "Сборка и развертывание"
description: "Создайте образы Linux и Android с помощью SDK ArmSoM, затем создайте резервные копии систем и разверните приложения. Выберите руководство по нужной системе и рабочему процессу развертывания."
image: /img/armsom-social-card.png
slug: /build-system-image
toc_max_heading_level: 2
directory:
  armsom-sdk: {label: "Руководство пользователя armsom-sdk", summary: "Настройте плату и соберите образ с помощью ArmSoM SDK."}
  android-sdk: {label: "Руководство пользователя android-sdk", summary: "Соберите прошивку Android 14 для RK3576."}
  backup: {label: "Резервная копия", summary: "Сохраните Debian в виде образа для восстановления."}
  Deploy_application: {label: "Развёртывание приложений", summary: "Настройте автозапуск или соберите пакет deb."}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# Сборка и развертывание {#build-and-deploy}

Соберите образ для нужной ОС, создайте резервную копию системы или разверните приложение.

## SDK и сборка образов {#1-sdks-and-image-builds}

<CategoryDocCards section="build-system-image" group="sdk" />

## Резервное копирование и развёртывание {#2-backup-and-application-deployment}

<CategoryDocCards section="build-system-image" group="deployment" />
