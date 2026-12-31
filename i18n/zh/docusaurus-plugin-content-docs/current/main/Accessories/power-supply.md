---
title: 电源
description: "ArmSoM 电源选型指南。对比 Type-C 5 V / 3 A、5 V / 4 A 和 DC 圆孔 12 V / 2 A 三款电源的国标与欧标插头、输出规格和适用板卡。"
keywords: [ArmSoM, 电源适配器, Type-C, USB-C, DC 圆孔, 5V, 12V]
image: /img/accessories/power-supply/usb-c-5v-3a-eu.webp
sidebar_label: "电源"
sidebar_position: 21
slug: /power-supply
---

import PowerSupplyPhotos from '@site/src/components/PowerSupplyPhotos';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# 电源

<nav className="armsom-doc-shortcuts" aria-label="章节快捷导航"><a href="#product-introduction">产品介绍</a><a href="#photos">产品展示</a><a href="#selection">电源选型</a><a href="#connection">连接与使用</a><a href="#purchase">样品购买</a></nav>

## 1. 产品介绍 {#product-introduction}

ArmSoM 提供两款 **5 V Type-C 电源**和一款 **12 V DC 圆孔电源**，均自带电源线。选购时，先根据开发板或载板的供电接口和额定输入选择电源，再根据使用地区的插座选择插头。

| 板端接口 | 直流输出 | 功率 | 最大输入电流 |
| --- | --- | --- | --- |
| [Type-C](#usb-c-3a) | 5 V / 3 A | 15 W | 0.5 A |
| [Type-C](#usb-c-4a) | 5 V / 4 A | 20 W | 0.8 A |
| [DC 圆孔](#dc-12v) | 12 V / 2 A | 24 W | 0.8 A |

三款电源均支持 **100–240 V 交流输入，50/60 Hz**。每款都有国标双扁脚和欧标双圆脚两个版本，同款电源的输出规格相同。

## 2. 产品展示 {#photos}

### 2.1 Type-C · 5 V / 3 A {#usb-c-3a}

<PowerSupplyPhotos model="usb-c-5v-3a" cn="国标双扁脚" eu="欧标双圆脚" />

### 2.2 Type-C · 5 V / 4 A {#usb-c-4a}

<PowerSupplyPhotos model="usb-c-5v-4a" cn="国标双扁脚" eu="欧标双圆脚" />

以下为同型号的尺寸和重量参考值，安装空间有限时请以实物为准。

- **国标款**约 77 × 45 × 33 mm，重约 112 g。
- **欧标款**约 76 × 44 × 32 mm，重约 125 g。输出线长约 1.2 m，线径约 3.5 mm。

### 2.3 DC 圆孔 · 12 V / 2 A {#dc-12v}

<PowerSupplyPhotos model="dc-12v-2a" cn="国标双扁脚" eu="欧标双圆脚" />

## 3. 电源选型 {#selection}

| 供电接口 | 可选电源 | 适用产品 |
| --- | --- | --- |
| Type-C | [5 V / 3 A](#usb-c-3a)<br/>[5 V / 4 A](#usb-c-4a) | [Sige1](/armsom-sige1)、[Sige3](/armsom-sige3)、[Sige5](/armsom-sige5)、[Sige6](/armsom-sige6)、[Sige7](/armsom-sige7)、[Sige7S](/armsom-sige7s)、[CM1](/armsom-cm1)、[Forge1](/armsom-forge1)、[P2pro](/armsom-p2pro) |
| DC 圆孔 | [12 V / 2 A](#dc-12v) | [CM1-IO](/armsom-cm1#cm1-io-硬件接口)、[CM5-IO](/armsom-cm5#cm5-io)、[CM7S-IO](/armsom-cm7s#cm7s-io-简介)、[AIM-IO](/armsom-aim7#aim-io)、[W3](/armsom-w3)、[Forge1](/armsom-forge1)、[KVM](/armsom-kvm) |

## 4. 连接与使用 {#connection}

1. 在断电状态下，按板卡手册找到供电口。例如，[Sige6](/armsom-sige6) 应使用标有 `PWR IN` 的 Type-C 接口。
2. 核对电源铭牌上的「直流输出」或 `OUTPUT`，先将线缆接到板卡供电口，再将电源插入交流插座。
3. 如果接入外设后板卡反复重启，可先断开非必要外设，再核对板卡与外设的总电流需求是否超过电源的额定输出电流。

## 5. 样品购买 {#purchase}

<PurchaseLinks product="power-supply" />

如需 OEM/ODM 服务，请联系 [sales@armsom.org](mailto:sales@armsom.org)。

如需批量采购或确认圆孔插头尺寸，请在邮件中注明开发板或载板型号、输出规格、插头版本和数量。
