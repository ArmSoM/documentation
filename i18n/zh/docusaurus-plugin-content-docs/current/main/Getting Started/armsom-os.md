---
description: "了解 ArmSoM OS Debian 12 和 ArmSoM OS Ubuntu 22.04 LTS，按板卡型号选择官方镜像，查看外设配置、相机应用和各代镜像的更新记录。"
keywords: [ArmSoM OS, 官方镜像, 更新日志, Debian 12, Ubuntu 22.04 LTS, armsom-overlay, armsom-camera]
image: /img/armsom-social-card.png
sidebar_label: "官方镜像与更新日志"
sidebar_position: 1
slug: /getting-start/armsom-os
toc_max_heading_level: 3
---

import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM 官方镜像与更新日志

ArmSoM 官方镜像是为各款板卡预先编译好的系统文件。下载对应型号的镜像并完成烧录后，就可以启动系统、配置外设和开发应用。ArmSoM 计划于 **2026 年 12 月** 发布第一代 ArmSoM OS 镜像，并在本页记录后续更新。

<nav className="armsom-doc-shortcuts" aria-label="镜像快速导航"><a href="#choose">选择与下载镜像</a><a href="#tools">外设与相机</a><a href="#schedule">发布计划</a><a href="#changelog">更新日志</a></nav>

## 认识 ArmSoM OS {#armsom-os}

**ArmSoM OS** 是 ArmSoM 为旗下开发板和核心板定制的 Linux 操作系统，集成了板级驱动、多媒体组件和常用工具。ArmSoM 团队主要使用 [ArmSoM Linux SDK](../build_and_deploy/armsom-sdk.md) 编译并发布官方镜像。

ArmSoM OS 目前主要适配 **Debian 12** 和 **Ubuntu 22.04 LTS**，两个版本均支持通过 `armsom-overlay` 图形化配置外设。后续计划新增对 **Debian 13** 和 **Ubuntu 24.04 LTS** 的支持。

<figure className="armsom-doc-figure">
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="SiGE5 运行 ArmSoM OS Debian 12 时的 GNOME 桌面" width="1920" height="1080" style={{height: 'auto'}} />
  <figcaption>ArmSoM OS Debian 12 · GNOME 桌面 · SiGE5</figcaption>
</figure>

### 选择与下载镜像 {#choose}

在[产品文档](../products.md)中找到板卡型号，进入「开发资料 → 官方镜像」。使用核心板时，还要核对配套底板的型号。根据项目依赖的软件包选择系统版本，下载时可通过文件名中的发行版代号识别。

| 系统版本 | 发行版代号 | armsom-overlay |
| --- | :---: | :---: |
| **ArmSoM OS Debian 12** | `bookworm` | 支持图形化配置 |
| **ArmSoM OS Ubuntu 22.04 LTS** | `jammy` | 支持图形化配置 |

- **桌面版（GNOME / XFCE）** 适合连接显示器使用图形应用。如果需要在 Cheese 或 guvcview 中切换摄像头模式，请选择 ArmSoM OS Debian 12 桌面版。
- **命令行版（Server / CLI）** 适合通过 SSH 管理设备、部署后台服务或采集相机数据。

各板卡可选的系统和桌面环境以[产品下载目录](./1.cloud-disk.md#doc-section-1)为准。下载后请核对[镜像文件名](./1.cloud-disk.md#doc-section-4)，再按教程完成[系统烧录](./2.flash-img.md)和[首次登录](./4.board-startup.md)。

### 外设配置与相机应用 {#tools}

在桌面终端、SSH 或串口终端中运行 `sudo armsom-overlay` 即可打开图形化菜单，Server 版也能使用。可选的接口和外设取决于板卡型号。

<div className="cards">
  <Link className="card card-link" to="/advanced-manual/overlay#menu-config">
    <img src={useBaseUrl('/img/getting-started/armsom-overlay-menu.webp')} alt="CM5 的 armsom-overlay 外设配置菜单" width="1575" height="836" loading="lazy" style={{width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'contain', borderRadius: '6px'}} />
    <strong style={{margin: '0.75rem 0 0.35rem'}}>armsom-overlay · 外设配置</strong>
    <p>在终端图形化菜单中选择摄像头、显示屏或 40-PIN 接口功能，保存后重启生效。</p>
    <span className="preview-text-link">查看外设配置教程 →</span>
  </Link>
  <Link className="card card-link" to="/advanced-manual/armsom-camera">
    <img src={useBaseUrl('/img/advanced_manual/armsom-camera/cheese-fullscreen.webp')} alt="CM7S 在 Debian 12 桌面上使用 Cheese 预览摄像头画面" width="1152" height="632" loading="lazy" style={{width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'contain', borderRadius: '6px'}} />
    <strong style={{margin: '0.75rem 0 0.35rem'}}>armsom-camera · 相机应用</strong>
    <p>用命令行选择摄像头、切换模式、拍照和录像。图中是 Debian 12 桌面上的 Cheese 预览。</p>
    <span className="preview-text-link">查看相机使用教程 →</span>
  </Link>
</div>

以 MIPI 摄像头为例，在菜单里选中对应的接口和模组，保存并重启。在配有相机组件的 RK3576、RK3588 和 RK3588S 板卡上，运行 [`armsom-camera list`](../Advanced%20Manual/2.armsom-camera.md#server-list) 即可查看识别到的摄像头、分辨率和帧率。

## 镜像发布计划 {#schedule}

从 **2026 年 12 月**起，ArmSoM 计划按代发布官方镜像。每次更新后，本页会按时间倒序记录适用板卡、新增功能、问题修复、已知问题和升级方式。

- **大版本**计划每年发布一次。第一代从 **V1.0** 开始，下一代从 **V2.0** 开始。
- **小版本**根据需要在年内发布，例如 **V1.1**、**V1.2**，用于补充硬件支持、优化工具或修复问题。

镜像版本号与发行版版本号相互独立。例如，ArmSoM OS Debian 12 和 ArmSoM OS Ubuntu 22.04 LTS 的第一代首版都记为 **V1.0**。

## 镜像更新日志 {#changelog}

### V1.0 · 第一代官方镜像 {#v1-0}

**计划发布于 2026 年 12 月**

| 项目 | 首版计划 |
| --- | --- |
| 基础系统 | ArmSoM OS Debian 12、ArmSoM OS Ubuntu 22.04 LTS |
| 外设配置 | 集成 [armsom-overlay](./14.overlay.md#menu-config)，支持从桌面终端、SSH 或串口配置外设，无需手动编辑启动配置文件 |
| 相机应用 | 集成 [armsom-camera](../Advanced%20Manual/2.armsom-camera.md#server-cli)，支持在没有显示器的情况下抓图和录像 |
| 开发与定制 | 可使用 [ArmSoM Linux SDK](../build_and_deploy/armsom-sdk.md) 定制内核、设备树和根文件系统 |

正式发布时将列出支持的板卡、对应内核版本和升级方式。现在需要安装系统，可到 [ArmSoM 百度网盘](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms) 下载对应型号的现有镜像，提取码为 `arms`。
