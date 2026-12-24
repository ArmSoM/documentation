---
title: "ArmSoM CM3 | RK3568 コンピューティングモジュールのドキュメント"
image: /img/armsom-social-card.png
description: "ArmSoM ～ CM3 は、クアッドコア Cortex-A55 CPU、Mali-G52 GPU、最大 8GB LPDDR4X および 128GB eMMC を搭載したRockchip RK3568 システムオンモジュールです。組み込み Linux および Android キャリアボード プロジェクト向けに設計されています。"
keywords: [ArmSoM, armsom-cm3, RK3568  Development Boards, RK3568 Core board, Rockchip]
sidebar_label: "CM3"
sidebar_position: 5
slug: /armsom-cm3
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';
import ProductAccessories from '@site/src/components/ProductAccessories';
import SdkSourceCards from '@site/src/components/SdkSourceCards';

<span id="product-introduction-armsom-cm3" className="armsom-section-anchor" />

<ProductIntro model="cm3" title="製品紹介: ArmSoM-CM3" />

<span id="product-introduction" className="armsom-section-anchor" />

ArmSoM-CM3 はコンピューターモジュールです。 Rockchip RK3568 クアッドコア ARM Cortex-A55 CPU、Mali-G52 1-Core-2EE GPU、2GB LPDDR4/LPDDR4x (8GB まで)、および16GB eMMC フラッシュメモリ (128GB まで)。 Raspberry PiCM4と同様に安定性を高める基板対基板コネクタ設計を採用しています。これは、Raspberry Pi CM4 用に設計されたキャリアボードで動作できる必要があることを意味します。

### 主要なパラメータ {#key-parameters}
- Rockchip RK3568 クアッドコア ARM Cortex-A55 CPU
- Mali-G52 1-コア-2EE GPU
- 2GB LPDDR4/LPDDR4x (8GBまで)
- 16GB eMMC フラッシュメモリ（128GBまで）
- Android および Linux システムをサポートします。
- 寸法: 55 x 40 mm

<span id="product-hardware" className="armsom-section-anchor" />

## ハードウェア情報 {#hardware-information}
### ハードウェアインターフェース {#hardware-interfaces}

![ArmSoM-CM3-front & back](/img/cm/armsom-cm3-front&back1.jpg)

<div className="armsom-image-caption">ArmSoM-CM3-前 &amp; 後</div>


<span id="product-resources" className="armsom-section-anchor" />

## 開発資料 {#resources}

### SDK ソースコード {#sdk-source-code}

<SdkSourceCards model="cm3" />

[ダウンロード](/getting-start/cloud-disk)

<span id="product-manual" className="armsom-section-anchor" />

## ユーザーマニュアル {#user-manual}

ボードを接続する前に[ハードウェアインターフェース](#hardware-interfaces)を確認してください。

[システムの起動](./getting-start/startup#doc-section-1) · [ログイン](./getting-start/startup#doc-section-3)

### 付属品 {#accessories}

<ProductAccessories model="cm3" />
