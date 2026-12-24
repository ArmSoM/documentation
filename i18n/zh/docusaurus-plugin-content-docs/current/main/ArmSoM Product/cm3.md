---
title: "ArmSoM CM3｜RK3568 核心板文档"
image: /img/armsom-social-card.png
description: "ArmSoM-CM3 是一款基于 Rockchip RK3568 的计算机模块，配备四核 Cortex-A55 CPU、Mali-G52 GPU，最高支持 8GB LPDDR4X 与 128GB eMMC，适用于嵌入式 Linux、Android 及载板开发。"
keywords: [ArmSoM, armsom-cm3, RK3568  Development Boards, RK3568 Core board, Rockchip]
sidebar_label: "CM3"
sidebar_position: 5
slug: /armsom-cm3
hide_title: true
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
---

import ProductIntro from '@site/src/components/ProductIntro';
import ProductAccessories from '@site/src/components/ProductAccessories';
import SdkSourceCards from '@site/src/components/SdkSourceCards';

<ProductIntro model="cm3" />

<span id="简介" className="armsom-section-anchor" />

ArmSoM-CM3 是一款计算机模块，采用Rockchip RK3568四核ARM Cortex-A55 CPU，Mali-G52 1-Core-2EE GPU，2GB LPDDR4/LPDDR 4x，16G eMMC闪存（最大128G），采用板对板连接器设计，与Raspberry Pi CM4一样增强了稳定性，这意味着它应该与为Raspberry Pi CM4设计的载板一起工作。

### 关键参数

- 瑞芯微RK 3568四核ARM Cortex-A55 CPU
- Mali-G52 1-Core-2EE GPU
- 2GB LPDDR4/LPDDR 4x（最大8G）
- 16G eMMC闪存（最大128G）
- 支持Android和Linux系统。
- 尺寸：55x 40 mm

## 硬件信息

### 硬件接口

![ArmSoM-CM3-front & back](/img/cm/armsom-cm3-front&back1.jpg)

<div className="armsom-image-caption">ArmSoM-CM3-front &amp; back</div>

## 开发资料

### SDK 源码 {#sdk源码}

<SdkSourceCards model="cm3" />

[资料下载](/getting-start/cloud-disk)

## 使用手册

使用 CM3 时，先核对[核心板与载板的接口](#硬件接口)。系统启动和登录可参考通用指南中的[启动方式](./getting-start/startup#doc-section-1)和[登录方式](./getting-start/startup#doc-section-3)。

### 配件

<ProductAccessories model="cm3" />
