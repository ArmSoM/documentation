---
title: "Начало работы"
description: "Встречайте ОС ArmSoM, систему Linux на базе Debian, настроенную командой ArmSoM. Начните с прошивки образа, первой загрузки, настройки сети, настройки системы и разработки приложений."
image: /img/armsom-social-card.png
slug: /getting-start
toc_max_heading_level: 2
directory:
  cloud-disk: {label: "Скачать образ", summary: "Выберите модель платы"}
  flash-img: {label: "Записать образ", summary: "На SD или eMMC"}
  name: {label: "Данные входа", summary: "Проверьте логин и пароль"}
  board-startup: {label: "Первый вход", summary: "Включите плату и войдите"}
  startup-network: {label: "Сеть", summary: "Настроить Wi-Fi и статический IP"}
  vnc-connect: {label: "Рабочий стол VNC", summary: "Подключиться к рабочему столу платы"}
  file-cross-trans: {label: "Передача файлов", summary: "Передать файлы по SSH или NFS"}
  apt-update-sourcelist: {label: "Источники APT", summary: "Обновить списки пакетов и устранить ошибки"}
  apt-update-kernel-packet: {label: "Обновление ядра", summary: "Установить пакеты ядра с сетью или без неё"}
  armbian-config-tool: {label: "Настройки платы", summary: "Настроить плату через armbian-config"}
  config-file_and_device-tree: {label: "Дерево устройств", summary: "Связать параметры загрузки с деревом устройств"}
  check-board-information: {label: "Сведения о системе", summary: "Проверить процессор, температуру и накопители"}
  overlay: {label: "Оверлеи", summary: "Включить нужные периферийные устройства"}
  ubuntu-rockchip: {label: "Ubuntu Rockchip", summary: "Собрать и записать прошивку Ubuntu"}
  gcc-compile: {label: "GCC", summary: "Скомпилировать код на C и настроить удалённую разработку"}
  windows-on-arm-cm5-io: {label: "Windows on Arm", summary: "Установить Windows 11 на CM5-IO"}
  sige-family-started: {label: "Серия Sige", summary: "Питание, прошивка и интерфейсы"}
  aim-family-started: {label: "Серия AIM", summary: "Питание, прошивка и интерфейсы"}
  allegro-to-altium: {label: "Импорт плат", summary: "Открыть файлы Allegro в Altium Designer"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Начало работы {#getting-started}

Уточните модель платы. Затем выполните четыре шага, чтобы установить систему и войти в неё.

## Первый запуск {#1-preparation-and-first-boot}

<CategoryDocCards section="getting-start" group="setup" />

<details className="directory-os">
<summary>Об ArmSoM OS и рабочем столе</summary>

**ArmSoM OS** — система на базе Debian, которую ArmSoM поддерживает для своих одноплатных компьютеров и вычислительных модулей. В неё входят драйверы для конкретной платы, мультимедийные компоненты и приложение [Камера ArmSoM](./Advanced%20Manual/2.armsom-camera.md). В новых образах **Debian 12** и **Ubuntu 22.04**, собранных с помощью ArmSoM SDK, предустановлена утилита [armsom-overlay](./Getting%20Started/14.overlay.md) для настройки периферии в терминале.

В зависимости от доступных образов вашего продукта выберите рабочий стол GNOME или XFCE или версию Server и установите программное обеспечение с APT для обучения, разработки встроенных систем, мультимедийных приложений и развертывания сервисов. Разработчики также могут настраивать ядро, дерево устройств и корневую файловую систему, используя открытый исходный код. [ArmSoM SDK](./build_and_deploy/armsom-sdk.md).

<figure>
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="Рабочий стол GNOME в ArmSoM OS на SiGE5" width="1920" height="1080" loading="lazy" />
  <figcaption className="armsom-image-caption">ArmSoM OS · Debian 12 · GNOME</figcaption>
</figure>

</details>

## Подключение и передача файлов {#2-connection-and-file-transfer}

<CategoryDocCards section="getting-start" group="connection" />

## Настройка и обновление системы {#3-system-configuration-and-updates}

<CategoryDocCards section="getting-start" group="system" />

## Разработка и руководства по сериям {#4-development-and-series-guides}

<CategoryDocCards section="getting-start" group="development" />
