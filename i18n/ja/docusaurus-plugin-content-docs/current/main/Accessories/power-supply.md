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

# ACアダプター

<nav className="armsom-doc-shortcuts" aria-label="セクションへのリンク"><a href="#product-introduction">概要</a><a href="#photos">製品写真</a><a href="#selection">選び方</a><a href="#connection">接続方法</a><a href="#purchase">注文・お問い合わせ</a></nav>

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

- **5 V USB-C**　[Sige6](/armsom-sige6) と [Sige7S](/armsom-sige7s) の指定電源は 5 V / 3 A です。固定 5 V 入力に対応するボードでは、4 A モデルを選ぶと周辺機器用に 1 A の余裕ができます。実際に流れる電流はボードの負荷によって決まります。
- **12 V DCプラグ**　極性はセンタープラス（内側がプラス、外側がマイナス）です。ボードのマニュアルでプラグの外径・内径と極性を確認してください。たとえば [CM1-IO V1.1](/armsom-cm1) の指定電源は 12 V / 2 A で、プラグの外径は 5.5 mm、ジャックのセンターピン径は 2.0 mm です。注文前にプラグが適合することを確認してください。

:::warning ボードの電源仕様をご確認ください
USB-C 端子からの給電に USB Power Delivery（PD）が必要なボードもあります。たとえば [W3](/armsom-w3) は、USB PD では 9 V、12 V、15 V のいずれかで 2 A、DCジャックでは 12 V / 2.5 A の電源が必要です。ここで紹介する3機種はいずれもこの条件を満たしません。
:::

## 4. 接続方法 {#connection}

1. 電源を接続する前に、ボードのマニュアルで電源入力端子の位置を確認します。[Sige6](/armsom-sige6) では、`PWR IN` と表示された USB-C 端子を使用します。
2. ACアダプターの `OUTPUT` 欄で定格出力を確認し、ケーブルをボードに接続してから、電源プラグをコンセントに差し込みます。
3. 周辺機器の接続時にボードが再起動する場合は、不要な機器を取り外し、ボードと周辺機器の合計消費電流がACアダプターの定格出力電流を超えていないか確認します。

## 5. 注文・お問い合わせ {#purchase}

サンプルのご依頼、大口注文、コネクターの適合確認は、ボードまたはキャリアボードの型番、定格出力、電源プラグの種類、数量を明記のうえ、[sales@armsom.org](mailto:sales@armsom.org) までご連絡ください。
