---
title: Getting Started
description: "Get started with ArmSoM OS Debian 12 and ArmSoM OS Ubuntu 22.04 LTS. Choose an image, flash your board, sign in and configure networking and peripherals."
image: /img/armsom-social-card.png
slug: /getting-start
toc_max_heading_level: 2
directory:
  cloud-disk: {label: "Download an image", summary: "Match the board model"}
  flash-img: {label: "Flash the image", summary: "Write to SD or eMMC"}
  name: {label: "Check credentials", summary: "Find the username and password"}
  board-startup: {label: "Boot and sign in", summary: "Power on and log in"}
  startup-network: {label: "Networking", summary: "Connect to Wi-Fi and set a static IP"}
  vnc-connect: {label: "VNC desktop", summary: "Access the board’s desktop remotely"}
  file-cross-trans: {label: "File transfer", summary: "Move files over SSH or NFS"}
  apt-update-sourcelist: {label: "APT sources", summary: "Refresh package lists and fix update errors"}
  apt-update-kernel-packet: {label: "Kernel updates", summary: "Install kernel packages online or offline"}
  armbian-config-tool: {label: "System settings", summary: "Configure the board with armbian-config"}
  config-file_and_device-tree: {label: "Device tree", summary: "Relate boot parameters to the device tree"}
  check-board-information: {label: "System information", summary: "Check CPU, temperature and storage"}
  overlay: {label: "Overlays", summary: "Enable peripherals as needed"}
  ubuntu-rockchip: {label: "Ubuntu Rockchip", summary: "Build and flash Ubuntu firmware"}
  gcc-compile: {label: "GCC", summary: "Compile C programs and set up remote development"}
  windows-on-arm-cm5-io: {label: "Windows on Arm", summary: "Install Windows 11 on CM5-IO"}
  sige-family-started: {label: "Sige manual", summary: "Check power, flashing and interfaces"}
  aim-family-started: {label: "AIM manual", summary: "Check power, flashing and interfaces"}
  allegro-to-altium: {label: "PCB import", summary: "Import Allegro files into Altium Designer"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Getting Started

Check your board model and [choose an ArmSoM OS image](./Getting%20Started/armsom-os.md). Then follow these four steps to install the system and sign in.

## First boot {#1-preparation-and-first-boot}

<CategoryDocCards section="getting-start" group="setup" />

<details className="directory-os">
<summary>About ArmSoM OS and the desktop environment</summary>

**ArmSoM OS** is a Linux operating system for ArmSoM single-board computers and system-on-modules. It includes board drivers, multimedia components and [ArmSoM Camera](./Advanced%20Manual/2.armsom-camera.md). Both **ArmSoM OS Debian 12** and **ArmSoM OS Ubuntu 22.04 LTS** support the interactive [armsom-overlay](./Getting%20Started/14.overlay.md#menu-config) menu for configuring peripherals.

Depending on your product's available images, choose a GNOME or XFCE desktop, or a Server edition, and install software with APT for learning, embedded development, multimedia applications and service deployment. Developers can also customize the kernel, device tree and root filesystem using the open-source [ArmSoM Linux SDK](./build_and_deploy/armsom-sdk.md).

<figure>
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="ArmSoM OS GNOME desktop on SiGE5" width="1920" height="1080" loading="lazy" />
  <figcaption className="armsom-image-caption">ArmSoM OS Debian 12 · GNOME</figcaption>
</figure>

</details>

## Connections and file transfers {#2-connection-and-file-transfer}

<CategoryDocCards section="getting-start" group="connection" />

## System settings and updates {#3-system-configuration-and-updates}

<CategoryDocCards section="getting-start" group="system" />

## Development and board guides {#4-development-and-series-guides}

<CategoryDocCards section="getting-start" group="development" />
