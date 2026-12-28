---
title: 快速入门
description: "了解 ArmSoM OS Debian 12 和 ArmSoM OS Ubuntu 22.04 LTS，从镜像烧录、首次启动到网络连接、系统配置和应用开发，快速开始使用开发板。"
image: /img/armsom-social-card.png
slug: /getting-start
toc_max_heading_level: 2
directory:
  cloud-disk: {label: "下载镜像", summary: "按板型查找镜像"}
  flash-img: {label: "烧录系统", summary: "写入 SD 卡或 eMMC"}
  name: {label: "查看账号", summary: "确认用户名和密码"}
  board-startup: {label: "启动与登录", summary: "上电并登录系统"}
  startup-network: {label: "连接网络", summary: "连接 Wi-Fi 并配置静态 IP"}
  vnc-connect: {label: "VNC 远程桌面", summary: "远程访问开发板桌面"}
  file-cross-trans: {label: "文件传输", summary: "使用 SSH 或 NFS 传输文件"}
  apt-update-sourcelist: {label: "更新软件源", summary: "刷新 APT 软件源并排查错误"}
  apt-update-kernel-packet: {label: "更新内核包", summary: "在线或离线安装内核包"}
  armbian-config-tool: {label: "系统配置工具", summary: "使用 armbian-config 调整配置"}
  config-file_and_device-tree: {label: "配置文件与设备树", summary: "了解启动参数与设备树的关系"}
  check-board-information: {label: "查看系统信息", summary: "检查 CPU、温度和存储信息"}
  overlay: {label: "配置 Overlay", summary: "按需启用板载外设"}
  ubuntu-rockchip: {label: "Ubuntu Rockchip", summary: "编译和烧录 Ubuntu 固件"}
  gcc-compile: {label: "GCC 编译", summary: "编译 C 程序并配置远程开发"}
  windows-on-arm-cm5-io: {label: "Windows on Arm", summary: "在 CM5-IO 上安装 Windows 11"}
  sige-family-started: {label: "Sige 系列手册", summary: "查看供电、烧录与接口说明"}
  aim-family-started: {label: "AIM 系列手册", summary: "查看供电、烧录与接口说明"}
  allegro-to-altium: {label: "导入 PCB 文件", summary: "从 Allegro 导入 Altium Designer"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 快速入门

首次使用时，请先确认板卡型号，参考 [ArmSoM 官方镜像与更新日志](./Getting%20Started/armsom-os.md) 选择系统版本，再按下面四步完成安装与登录。

## 首次启动 {#1-准备与启动}

<CategoryDocCards section="getting-start" group="setup" />

<details className="directory-os">
<summary>了解 ArmSoM OS 与桌面环境</summary>

**ArmSoM OS** 是 ArmSoM 团队为旗下开发板和核心板定制、维护的 Linux 操作系统，集成了板级驱动、多媒体组件和[ArmSoM 相机](./Advanced%20Manual/2.armsom-camera.md)等应用。**ArmSoM OS Debian 12** 和 **ArmSoM OS Ubuntu 22.04 LTS** 均支持通过 [armsom-overlay](./Getting%20Started/14.overlay.md#menu-config) 图形化配置外设。

根据产品提供的镜像，可选择 GNOME、XFCE 桌面或 Server 版本，通过 APT 安装软件，满足学习、嵌入式开发、多媒体应用和服务部署需求。开发者还可使用开源的 [ArmSoM Linux SDK](./build_and_deploy/armsom-sdk.md) 定制内核、设备树与文件系统。

<figure>
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="SiGE5 上的 ArmSoM OS GNOME 桌面" width="1920" height="1080" loading="lazy" />
  <figcaption className="armsom-image-caption">ArmSoM OS Debian 12 · GNOME</figcaption>
</figure>

</details>

## 连接与文件传输 {#2-连接与文件传输}

<CategoryDocCards section="getting-start" group="connection" />

## 系统配置与更新 {#3-系统配置与更新}

<CategoryDocCards section="getting-start" group="system" />

## 开发与系列指南 {#4-开发与系列指南}

<CategoryDocCards section="getting-start" group="development" />
