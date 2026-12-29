---
title: "ArmSoM KVM |リモート KVM 開発プラットフォームのドキュメント"
description: "ArmSoM-KVM KVM over IP Rockchip RK3568 を備えた産業用制御ゲートウェイ設計。 ArmSoM-KVM は、産業用デバイスのリモート監視および制御用に設計された IP KVM デバイスです。生産ライン機械の産業用制御コンピュータのビデオ、マウス、キーボードをネットワーク経由でリモートコンソールに接続し、機械の遠隔管理を実現します。このデバイスは、ローカル コンソールに接続するためのポートも提供します。マシンのローカル管理をサポートします。"
keywords: [ArmSoM, armsom-kvm, PIKVM, Rockchip, RK3568]
sidebar_label: "KVM"
sidebar_position: 11
slug: /armsom-kvm
image: /img/link/armsom-kvm-interface.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';
import ProductAccessories from '@site/src/components/ProductAccessories';
import SdkSourceCards from '@site/src/components/SdkSourceCards';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

<ProductIntro model="kvm" title="製品紹介" />
ArmSoM-KVM について 5 分で理解しましょう。

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## 概要 {#overview}
ArmSoM-KVM KVM over IP Rockchip RK3568 を備えた産業用制御ゲートウェイ設計。 ArmSoM-KVM は、産業用デバイスのリモート監視および制御用に設計された IP KVM デバイスです。生産ライン機械の産業用制御コンピュータのビデオ、マウス、キーボードをネットワーク経由でリモートコンソールに接続し、機械の遠隔管理を実現します。このデバイスは、ローカル コンソールに接続するためのポートも提供します。マシンのローカル管理をサポートします。

接続の可用性を向上させるために、ArmSoM-KVM はデュアル ネットワーク ポートを使用してシステムを効果的に使用します。ArmSoM-KVM はオプションのワイヤレス アクセスも提供し、最新の Wi-Fi 6 通信プロトコルをサポートします。

ArmSoM-KVM は、VGA、HDMI、DVI、DP、USB や従来の PS/2 マウスおよびキーボード インターフェースを含むさまざまなビデオ インターフェース仕様をサポートしています。これにより、さまざまなタイプのワークステーションや産業用コンピューターに簡単に接続でき、さまざまな周辺プロトコル変換アクセサリや接続ケーブルの必要性が減り、設置とメンテナンスの複雑さが軽減されます。サイトがすっきりし、システム全体の安定性が向上します。

ArmSoM-KVM は、2 つの RS-232 と 2 つの RS-485 シリアル通信インターフェイスを提供します。インターフェイス通信プロトコルのサポートにより、RS485/RS232 シリアル ポートに接続されたデバイスを通じて、より多くの外部デバイスを柔軟に制御できます。さらに、iKVM は、4 デジタル入力および1 デジタル出力インターフェースも提供します。これらを使用して製品マシンの 3 色ランプ回路にアクセスし、マシンのステータス情報を同時に取得できます。アクセス許可制御 (インターロック) ボタン インターフェイスも利用可能で、有効または無効にする際の近接およびリモート制御許可をサポートします。

:::tip
 塗布方向
- スマート製造: スマート装置、スマート製造、スマート歩留まり
- スマートエネルギー：データ資産管理(DAM)、設備健全性管理(EHM)、運転安全管理

:::


<span id="doc-section-2" className="armsom-section-anchor" />

## 主要なパラメータ {#key-parameters}

- スペースを節約するコンパクトで軽量な設計。
- VGA、HDMI、DVI、DP、USB、従来の PS/2 マウスおよびキーボード インターフェースなど、さまざまなビデオ インターフェース仕様をサポートし、マシンのさまざまなインターフェースと互換性があります。
- 強力なビデオ コーデック機能、動的なビット レート調整のサポート、fps (フレーム/秒) の強化、高品質のビデオ表示、よりスムーズなビデオ伝送を提供します。
- 内蔵の独立したコンピューティング モジュールは、エッジ検出、障害識別などの軽量計算をエッジで実行でき、AI インテリジェント アルゴリズムのアプリケーションを拡張します。
- ユニバーサル アプリケーション プロセッサ。他のアプリケーションを柔軟に装備できます。
- 高信頼性設計、DDR および CPU キャッシュフルリンク ECC をサポート。
- 高速RS-232インターフェースとRS-485インターフェースを提供します。
- ローカル制御端末は、USB キーボードとマウス操作をサポートします。
- 2 つの内蔵 10/100/1000 Mbps ネットワーク アダプターにより、LAN 冗長性またはデュアル IP 操作が提供されます
- 複数のプラットフォームのサーバー環境をサポート: Windows、Mac、Sun、Linux、および VT100 シリアル デバイス

<span id="doc-section-3" className="armsom-section-anchor" />

## 製品イメージ {#product-image}
![armsom-kvm-interface](/img/link/armsom-kvm-interface.jpg)

<div className="armsom-image-caption">armsom-kvm-インターフェイス</div>


:::tip

ビデオサポート HDMI、VGA、DP および DVI、サポート 4 拡張ボード
![armsom-kvm-video-interface](/img/link/armsom-kvm-video-interface.png)

<div className="armsom-image-caption">armsom-kvm-ビデオ-インターフェイス</div>

:::

<span id="product-hardware" className="armsom-section-anchor" />

### ハードウェア仕様 {#hardware-spec}

|モデル|ArmSoM-KVM|
| :--------: | :----------:|
|SoC	|Rockchip RK3568 クアッドコア ARM Cortex-A55 CPU 2GHz |
|CPU	|Mali-G52 1-Core-2EE OpenGL ES3.2 Vu1kn 1.1 OpenCL 2.0 |
|RAM	|2G DDR4|
|フラッシュ|16G eMMC フラッシュ|
|KVMポート	|1*ビデオ (HDMI/VGA/DVI/DP) 1*USB3.0 TypeA|
|ローカルコントローラーポート|1*ビデオ (HDMI/VGA/DVI/DP) 2*USB2.0 タイプA 2*PS/2 |
|ネットワーク|2*ギガRJ45ポート|
|シリアルポート|2 * RS232、RS485|
|仮想メディア|1*USB3.0 タイプA|
|デジタルIOポート |デジタルIO入力*4 デジタル IO 出力*1|
|コントロール	|1*PS/2|
|DC |1*DC スロット|
|マウス/キーボード|USB,PS/2|
|オペレーティングシステム |Debian10|
|サイズ |16.00 x 12.50 x 3.15 cm|
|重量 |600g|
|動作温度	| 0℃ ~ 80℃|

### インターフェイストポロジ {#interface-topology}
![armsom-kvm_5](/img/link/armsom-kvm_5.png)

<div className="armsom-image-caption">アームサム-kvm_5</div>


### ArmSoM-KVM製品 {#armsom-kvm-product}

ArmSoMはikasinfoと緊密に連携し、お客様にトータルソリューションを提供します。 IKASinfo は、重慶を拠点とする国営ハイテク企業で、製造業を産業 4.0 に向けて推進することに取り組んでいます。中国および海外の主要都市に支社を構える IKAS は、「ROPN + AI」テクノロジーに基づくインテリジェントな意思決定アルゴリズムなどの最先端テクノロジーを開発してきました。これらのテクノロジーは半導体業界に力を与え、他の分野でも徐々に採用されています。

![armsom-kvm_1](/img/link/armsom-kvm_1.jpg)

<div className="armsom-image-caption">アームサム-kvm_1</div>


### ArmSoM-KVMトータルソリューション {#armsom-kvm-total-solutions}

![armsom-kvm_5](/img/link/armsom-kvm_2.png)

<div className="armsom-image-caption">アームサム-kvm_5</div>


<span id="doc-section-4" className="armsom-section-anchor" />

### 協力 {#cooperation}

1. IKASinfo と緊密に連携して、お客様にトータルソリューションを提供します
2. OEM&ODMをご希望の場合は、ご連絡ください: sales@armsom.org


<span id="doc-section-5" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## 開発資料 {#resources}

### SDK ソースコード {#sdk-source-code}

<SdkSourceCards model="kvm" />

## システムイメージ {#system-image}

ArmSoM チームは、公式オペレーティング システムとして Debian bullseye を使用しています。[画像をフラッシュする方法](/getting-start/flash-img)📤

### 公式画像 {#official-image}

#### ダウンロード {#download}

以下のシステムは、ArmSoM 公式によってテストおよび検証されています。

ネットワークディスクアドレス: [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

**デバイン・ブルズアイ**  

ファームウェアの場所: 3。 Linux 画像/debian/ArmSoM-P2pro  


<span id="product-manual" className="armsom-section-anchor" />

## ユーザーマニュアル {#user-manual}

ボードを接続する前に[ハードウェアインターフェース](#interface-topology)を確認してください。

[システムの起動](./getting-start/startup#doc-section-1) · [ログイン](./getting-start/startup#doc-section-3)

### 付属品 {#accessories}

<ProductAccessories model="kvm" />

<span id="doc-section-6" className="armsom-section-anchor" />

## サンプルを購入する {#purchase-samples}

<PurchaseLinks product="kvm" />

OEM・ODM に関するお問い合わせは [sales@armsom.org](mailto:sales@armsom.org) までお寄せください。
