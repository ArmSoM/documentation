---
title: "Начало работы"
description: "Встречайте ОС ArmSoM, систему Linux на базе Debian, настроенную командой ArmSoM. Начните с прошивки образа, первой загрузки, настройки сети, настройки системы и разработки приложений."
image: /img/armsom-social-card.png
slug: /getting-start
toc_max_heading_level: 2
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Начало работы {#getting-started}

**ArmSoM ОС** — это операционная система на базе Debian, настроенная и поддерживаемая командой ArmSoM для одноплатных компьютеров и систем-на-модулях. Он объединяет драйверы для конкретной платы, мультимедийные компоненты и инструменты, такие как [оружие-оверлей](./Getting%20Started/14.overlay.md) и [ArmSoM Приложения для камеры](./Advanced%20Manual/2.armsom-camera.md) для упрощения настройки периферийных устройств и разработки приложений.

В зависимости от доступных образов вашего продукта выберите рабочий стол GNOME или XFCE или версию Server и установите программное обеспечение с APT для обучения, разработки встроенных систем, мультимедийных приложений и развертывания сервисов. Разработчики также могут настраивать ядро, дерево устройств и корневую файловую систему, используя открытый исходный код. [арсом-СДК](https://github.com/ArmSoM/manifests).

<figure style={{maxWidth: '860px', margin: '1.5rem auto'}}>
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="ArmSoM OS Debian 12 XFCE desktop running on CM7S" width="1920" height="1080" style={{width: '100%', height: 'auto', borderRadius: '12px'}} />
  <figcaption className="armsom-image-caption">ArmSoM Рабочий стол ОС: Debian 12 · XFCE</figcaption>
</figure>

Для первой настройки выберите соответствующий образ из документации продукта, затем следуйте инструкциям ниже в разделе «Подготовка и первая загрузка», чтобы прошить его и войти в систему. При необходимости обратитесь к руководствам по подключению, обслуживанию и разработке.

## 1. Подготовка и первая загрузка {#1-preparation-and-first-boot}

<CategoryDocCards section="getting-start" group="setup" />

## 2. Подключение и передача файлов {#2-connection-and-file-transfer}

<CategoryDocCards section="getting-start" group="connection" />

## 3. Конфигурация системы и обновления {#3-system-configuration-and-updates}

<CategoryDocCards section="getting-start" group="system" />

## 4. Руководства по разработке и сериям {#4-development-and-series-guides}

<CategoryDocCards section="getting-start" group="development" />
