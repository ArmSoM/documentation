---
title: "ACアダプター"
description: "ArmSoM の USB-C（5 V / 3 A、5 V / 4 A）と DCプラグ（12 V / 2 A）の ACアダプターを比較します。中国仕様と欧州仕様のプラグの違い、ボードに合う出力とコネクターの選び方を確認できます。"
keywords: [ArmSoM, ACアダプター, 電源, USB-C, Type-C, DC, 5V, 12V]
image: /img/accessories/power-supply/usb-c-5v-3a-eu.webp
sidebar_label: "ACアダプター"
sidebar_position: 21
slug: /power-supply
---

import PowerSupplyPhotos from '@site/src/components/PowerSupplyPhotos';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ACアダプター

<nav className="armsom-doc-shortcuts" aria-label="セクションへのリンク"><a href="#product-introduction">概要</a><a href="#photos">製品写真</a><a href="#selection">選び方</a><a href="#connection">接続方法</a><a href="#purchase">サンプル購入</a></nav>

## 1. 概要 {#product-introduction}

ArmSoM のACアダプターには、**5 V の USB-C タイプ**が2種類、**12 V の DCプラグタイプ**が1種類あります。いずれも出力ケーブルは本体に固定されています。まずボードに合うコネクターと定格出力を確認し、次にコンセントの形状に合う電源プラグを選んでください。

| ボード側コネクター | 直流出力 | 定格出力電力 | 最大交流入力電流 |
| --- | --- | --- | --- |
| [USB-C](#usb-c-3a) | 5 V / 3 A | 15 W | 0.5 A |
| [USB-C](#usb-c-4a) | 5 V / 4 A | 20 W | 0.8 A |
| [DCプラグ](#dc-12v) | 12 V / 2 A | 24 W | 0.8 A |

全機種が **AC 100–240 V、50/60 Hz** に対応しています。中国仕様の電源プラグは平型の2ピン、欧州仕様は丸型の2ピンです。同じ機種であれば、電源プラグの形状にかかわらず定格出力は同じです。

## 2. 製品写真 {#photos}

### 2.1 USB-C · 5 V / 3 A {#usb-c-3a}

<PowerSupplyPhotos model="usb-c-5v-3a" cn="中国仕様プラグ" eu="欧州仕様プラグ" />

### 2.2 USB-C · 5 V / 4 A {#usb-c-4a}

<PowerSupplyPhotos model="usb-c-5v-4a" cn="中国仕様プラグ" eu="欧州仕様プラグ" />

以下は各型番の参考値です。設置スペースが限られる場合は実物の寸法をご確認ください。

- **中国仕様プラグ**　約 77 × 45 × 33 mm、約 112 g。
- **欧州仕様プラグ**　約 76 × 44 × 32 mm、約 125 g。出力ケーブルの長さは約 1.2 m、直径は約 3.5 mm です。

### 2.3 DCプラグ · 12 V / 2 A {#dc-12v}

<PowerSupplyPhotos model="dc-12v-2a" cn="中国仕様プラグ" eu="欧州仕様プラグ" />

## 3. 選び方 {#selection}

| 電源入力 | 対応電源 | 対応製品 |
| --- | --- | --- |
| USB-C | [5 V / 3 A](#usb-c-3a)<br/>[5 V / 4 A](#usb-c-4a) | [Sige1](/armsom-sige1)、[Sige3](/armsom-sige3)、[Sige5](/armsom-sige5)、[Sige6](/armsom-sige6)、[Sige7](/armsom-sige7)、[Sige7S](/armsom-sige7s)、[CM1](/armsom-cm1)、[Forge1](/armsom-forge1)、[P2pro](/armsom-p2pro) |
| DCジャック | [12 V / 2 A](#dc-12v) | [CM1-IO](/armsom-cm1#cm1-io-hardware-interface)、[CM5-IO](/armsom-cm5#cm5-io)、[CM7S-IO](/armsom-cm7s#cm7s-io-introduction)、[AIM-IO](/armsom-aim7#aim-io)、[W3](/armsom-w3)、[Forge1](/armsom-forge1)、[KVM](/armsom-kvm) |

## 4. 接続方法 {#connection}

1. 電源を接続する前に、ボードのマニュアルで電源入力端子の位置を確認します。[Sige6](/armsom-sige6) では、`PWR IN` と表示された USB-C 端子を使用します。
2. ACアダプターの `OUTPUT` 欄で定格出力を確認し、ケーブルをボードに接続してから、電源プラグをコンセントに差し込みます。
3. 周辺機器の接続時にボードが再起動する場合は、不要な機器を取り外し、ボードと周辺機器の合計消費電流がACアダプターの定格出力電流を超えていないか確認します。

## 5. サンプル購入 {#purchase}

<PurchaseLinks product="power-supply" />

OEM・ODM に関するお問い合わせは [sales@armsom.org](mailto:sales@armsom.org) までお寄せください。

大口注文やコネクターの適合確認の際は、メールにボードまたはキャリアボードの型番、定格出力、電源プラグの種類、数量をご記入ください。
