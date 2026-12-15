---
sidebar_label: "メインページ"
title: "ArmSoM オープンソースハードウェア開発者センター"
description: "Rockchip シングルボード コンピューターおよびシステムオンモジュールの公式 ArmSoM 開発者ドキュメント。製品仕様、Linux イメージ、ハードウェア リソース、組み込み開発チュートリアルを検索します。"
keywords: [ArmSoM, Rockchip SBC, system on module, RK3588, RK3576, embedded Linux, RKNN]
image: /img/armsom-docs-social-v2.png
sidebar_position: 1
slug: /
---

import useBaseUrl from "@docusaurus/useBaseUrl";

<div className="armsom-design-preview" data-page="home" />

<section class="armsom-hero">
  <div class="armsom-hero__copy">
    <p class="armsom-eyebrow">オープンハードウェア・組み込みAI・ROCKCHIP</p>
    <h1>次の組み込み製品をより迅速に構築します。</h1>
    <p class="armsom-hero__lead">最初の起動から実稼働ハードウェアに至るまで、Rockchip シングルボード コンピューター、システムオンモジュール、Linux イメージ、実践的なエンジニアリング ドキュメントを探索してください。</p>
    <div class="armsom-hero__actions">
      <a class="armsom-button armsom-button--primary" href="#choose-your-platform">プラットフォームを選択してください <span>→</span></a>
      <a class="armsom-button armsom-button--secondary" href="./getting-start/cloud-disk">構築を開始する</a>
    </div>
    <div class="armsom-proof"><span><strong>6 TOPS</strong> エッジAI</span><span><strong>8K</strong> マルチメディア</span><span><strong>開く</strong> ハードウェアリソース</span></div>
  </div>
  <div class="armsom-hero__visual"><img src={useBaseUrl("/img/banana.jpg")} alt="ArmSoM open-source hardware platforms" width="1362" height="451" loading="eager" fetchpriority="high" /></div>
</section>

<nav className="preview-resources" aria-label="Quick resources"><a href="/ja/getting-start/cloud-disk"><strong>システムイメージ <span>↗</span></strong><small>ダウンロードして始めましょう</small></a><a href="/ja/getting-start/flash-img"><strong>書き込みガイド <span>↗</span></strong><small>最初のブートを準備する</small></a><a href="/ja/armsom-faqs"><strong>技術サポート <span>↗</span></strong><small>よくある質問に対する答えを見つける</small></a></nav>


## プラットフォームを選択してください {#choose-your-platform}

<p class="armsom-section-lead">望む結果から始めましょう。すべてのプラットフォームには、仕様、インターフェイスのリファレンス、ソフトウェア リソース、セットアップ ガイダンスが含まれています。</p>

<div class="armsom-choice-grid">
  <a class="armsom-choice-card" href="./armsom-sige7"><span class="armsom-choice-card__icon">✦</span><small>高性能</small><h3>Sige7 · RK3588</h3><p>エッジ AI、8K マルチメディア、NAS、および高性能 Linux。</p><strong>6 TOPS · デュアル 2.5GbE →</strong></a>
  <a class="armsom-choice-card" href="./armsom-sige5"><span class="armsom-choice-card__icon">◈</span><small>バランスの取れた AI</small><h3>Sige5 · RK3576</h3><p>AI、ネットワーキング、ラピッドプロトタイプのための実用的なプラットフォーム。</p><strong>6 TOPS · Wi-Fi 6 →</strong></a>
  <a class="armsom-choice-card" href="./armsom-cm5"><span class="armsom-choice-card__icon">▣</span><small>カスタムハードウェア</small><h3>CM5 · RK3576</h3><p>量産製品向けのコンピューティングモジュールとキャリアボードの設計。</p><strong>SoM・キャリア設計→</strong></a>
  <a class="armsom-choice-card" href="./armsom-forge1"><span class="armsom-choice-card__icon">⌁</span><small>産業制御</small><h3>Forge1 · RK3506J</h3><p>産業用 HMI、ゲートウェイ、長時間稼働の制御システム。</p><strong>工業用グレード →</strong></a>
</div>

<div class="armsom-paths"><a href="#product-series"><strong>どの ArmSoM ファミリがあなたのプロジェクトに適合しますか?</strong><span>シリーズと統合オプションの比較 →</span></a><a href="#product-catalog-table"><strong>完全な比較が必要ですか?</strong><span>製品カタログを見る→</span></a></div>

## 製品シリーズ比較 {#product-series}

まず開発アプローチを選択し、次にコンピューティングと接続を選択します。以下のシングルボード コンピューター、コンピューティング モジュール、産業用プラットフォームを比較してください。

| 家族 | フォームファクタ | 主な特徴 | 典型的なニーズ |
| --- | --- | --- | --- |
| **シゲ** | シングルボードコンピュータ (SBC) | コンピューティングおよび共通周辺機器インターフェイスを 1 つのボード上に搭載 | 学習、ラピッドプロトタイプ、ネットワーキング、マルチメディア、エッジ AI |
| **CM** | ボードツーボードコンピューティングモジュール | カスタムインターフェースと寸法に対応するキャリアを備えたコンパクトなモジュール | 組み込み端末、カスタム ハードウェア、および生産デバイス |
| **AIM** | ソケットベースのコンピューティングモジュール | モジュールソケットはキャリアに接続します。 AI とマルチメディアを志向しており、機能はモデルによって異なります | モジュラーシステム、スマートターミナル、マシンビジョン |
| **LM** | はんだ付けされた LGA コンピューティング モジュール | 固定ハードウェア設計のためのキャリアにはんだ付け | 高度な統合と組み込み生産デバイス |
| **Forge** | 産業用制御開発ボード | 産業用通信、制御、HMIに焦点を当てる | 産業用ゲートウェイ、HMI、データ収集 |

これらは選択の優先順位であり、排他的な使用例ではありません。温度定格、インターフェイス数、ソフトウェア サポートについては、特定のモデルとハードウェア リビジョンを確認してください。


<details>
<summary>CM、AIM、LM のいずれかを選択する</summary>

3 つはすべて、主要なコンピューティング機能を提供します。主な違いは次のとおりです。 **キャリアボードに接続する方法と、完成したデバイスがどのように製造および保守されるか**.

| 考察 | CM | AIM | LM |
| --- | --- | --- | --- |
| 接続 | 基板対基板コネクタ | モジュールソケット。 AIM7 は 260 ピン SO-DIMM を使用します | LGAはんだ付け。 LM7 は 506 ピンを使用します |
| 統合の優先順位 | コンパクトな寸法とカスタムキャリア | 機械的保持を備えた取り外し可能なモジュール | 固定設計へのはんだ付けによる統合 |
| 交換 | 電源をオフにして取り外します。ハードウェアの取り付けを考慮する | 電源をオフにして取り外します。ソケットと保持を考慮する | はんだ付けのやり直しが必要 |
| 例 | [CM1](./armsom-cm1), [CM3](./armsom-cm3), [CM5](./armsom-cm5), [CM7S](./armsom-cm7s) | [AIM3](./armsom-aim3), [AIM5](./armsom-aim5), [AIM7](./armsom-aim7) | [LM7](./armsom-lm7) |

:::note
 互換性を確認する
コネクタ形状が一致しても互換性は保証されません。モジュールを交換したり、サードパーティのキャリアを使用したりする前に、ピンの割り当て、電力要件、寸法、インターフェイスの多重化、およびソフトウェアのサポートを確認してください。 AI capability also depends on the model, not just the family name.

:::

</details>

<details>
<summary>モジュール、キャリア、開発キット</summary>

- **コンピューティングモジュール**: モデルと構成に応じて、プロセッサ、メモリ、ストレージ機能が統合されています。
- **キャリアボード**: 電力供給、インターフェイス ブレークアウト、周辺機器接続を提供します。
- **開発プラットフォームまたはキット**: 評価、ソフトウェア開発、プロトタイピング用のモジュールとキャリアを組み合わせます。ご注文の際にはどのような部品が含まれているかをご確認ください。

| モジュール | マッチング開発プラットフォーム | 目的 |
| --- | --- | --- |
| [CM1](./armsom-cm1) | [CM1-IO](./armsom-cm1#cm1-io-hardware-interface) | 産業用制御およびインターフェースの評価 |
| [CM5](./armsom-cm5) | [CM5-IO](./armsom-cm5#cm5-io) | 組み込み開発およびキャリア設計のリファレンス |
| [AIM7](./armsom-aim7) | [AIM-IO](./armsom-aim7#aim-io) | AI、マルチメディア、周辺機器の評価 |
| [LM7](./armsom-lm7) | [W3](./armsom-w3) | LM7をベースとした開発プラットフォーム |

**W3 は、LM7 ベースの開発プラットフォームです。 An IO carrier is not another computing performance tier.** After evaluation, you can design a dedicated carrier for your product.

</details>

<details>
<summary>Sige ファミリー内での選択</summary>

| モデル | プロセッサー | 選択の優先順位 |
| --- | --- | --- |
| [Sige1](./armsom-sige1) | Rockchip RK3528 | Entry-level Linux, basic networking and lightweight applications |
| [Sige3](./armsom-sige3) | Rockchip RK3568B2 | General embedded development, networking and peripheral expansion |
| [Sige5](./armsom-sige5) | Rockchip RK3576 | General computing and edge AI with a 6 TOPS NPU |
| [Sige6](./armsom-sige6) | オールウィナー A733 | An Allwinner platform, selected with its software ecosystem in mind |
| [Sige7S](./armsom-sige7s) | Rockchip RK3588S | ハイパフォーマンス コンピューティングと AI をコンパクトな形式で実現 |
| [Sige7](./armsom-sige7) | Rockchip RK3588 | デュアル 2.5GbE および PCIe 3.0 ストレージを含むパフォーマンスと高速拡張 |

**Model numbers are not a cross-platform performance ranking.** Sige6 uses Allwinner silicon and is not simply a performance tier between Sige5 and Sige7. Compare dimensions, networking and expansion when choosing between Sige7S and Sige7. TOPS describes theoretical compute at a specified precision; real AI performance depends on the model, supported operators, memory and deployment.

</details>

<details>
<summary>産業用および特殊な用途</summary>

- **[Forge1](./armsom-forge1)**: RK3506J-based platform for HMI, industrial gateways and control terminals. RS485 および CAN インターフェースを含む。そのドキュメントでは、動作範囲が -40°C ～ 85°C と指定されています。
- **[P2プロ](./armsom-p2pro)**: RK3308-based platform focused on audio interfaces, voice and IoT applications.
- **[KVM](./armsom-kvm)**: designed for network-based keyboard, mouse and video access and remote equipment management.

</details>

<details>
<summary>要件から始めましょう</summary>

1. **アプリケーションをすぐに実行できるようにする**: シゲから始めます。 consider Forge or KVM for industrial control or remote management.
2. **寸法、インターフェース、エンクロージャをカスタマイズする**: choose CM, AIM or LM and evaluate a matching carrier.
3. **コンピューティングのニーズを定義する**: check CPU, memory, AI model support and video processing.
4. **物理的な接続を確認する**: verify Ethernet speeds, USB counts, cameras, displays, PCIe and industrial interfaces.
5. **生産要件を確認する**: confirm system images, drivers, power, cooling, temperature, mechanical design and available configurations.

</details>

## ArmSoM プラットフォームのロードマップ {#armsom-platform-roadmap}

<figure className="armsom-roadmap">
  <a href="/img/armsom-platform-roadmap.png" target="_blank" rel="noopener noreferrer">
    <img src={useBaseUrl("/img/armsom-platform-roadmap.png")} alt="ArmSoM Platform Roadmap" width="1373" height="676" loading="lazy" />
  </a>
  <figcaption><a href="/img/armsom-platform-roadmap.png" target="_blank" rel="noopener noreferrer">フル解像度のロードマップを表示 ↗</a></figcaption>
</figure>

## ArmSoM 製品概要   {#armsom-product-overview}

### Sige シリーズ シングルボード コンピュータ {#sige-series-single-board-computers}

**ソフトウェア開発とアプリケーション評価を 1 つのボードで始められます。** Sige は、システムを起動し、ハードウェアを接続し、アプリケーションを迅速に実行したい開発者向けに、プロセッサ、メモリ、および共通の周辺機器インターフェイスを統合します。

- **学習とプロトタイピング**: Linux 開発、プログラミング教育、センサー、アプリケーション評価。
- **ネットワーキングとマルチメディア**: ゲートウェイ、ホーム サーバー、またはデジタル サイネージ用のイーサネット、ストレージ、およびディスプレイ インターフェイスを選択します。
- **エッジAI**: ワークロードに合わせて NPU 搭載モデルを選択し、オペレーターのサポートと導入ツールを確認します。

Sige1 と Sige3 は、エントリーレベルおよび一般的な組み込み開発をカバーしています。 Sige5 は一般的なコンピューティングと AI を組み合わせ、Sige6 は Allwinner A733 プラットフォームを提供します。 Sige7S はコンパクトな寸法を強調します。 Sige7 は、より高速なネットワークとストレージの拡張を提供します。

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-Sige1](/armsom-sige1)<br/>Rockchip RK3528 | [ArmSoM-Sige3](/armsom-sige3)<br/>Rockchip RK3568B2 | [ArmSoM-Sige5](/armsom-sige5)<br/>Rockchip RK3576 |
| --- | --- | --- |
| ![ArmSoM Sige1](/img/sige/armsom-sige1.png) | ![ArmSoM Sige3](/img/sige/armsom-sige3.png) | ![ArmSoM Sige5](/img/sige/armsom-sige5.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-Sige6](/armsom-sige6)<br/>オールウィナー A733 | [ArmSoM-Sige7](/armsom-sige7)<br/>Rockchip RK3588 | [ArmSoM-Sige7S](/armsom-sige7s)<br/>Rockchip RK3588S |
| --- | --- | --- |
| ![ArmSoM Sige6](/img/sige/armsom-sige6.png) | ![ArmSoM Sige7](/img/sige/armsom-sige7.png) | ![ArmSoM Sige7S](/img/sige/armsom-sige7s.png) |

</div>

<details>
    <summary>
       Sige7s/7/6/5/3/1の仕様比較
    </summary>

|        | Sige7s |Sige7  | Sige6 |  Sige5 | Sige3 |Sige1 |
| --------- | --- | --- |--- | --- |  --- | --- |
| SoCプロセス | 8nm | 8nm | 12nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588s <br/> Cortex-A76 x4 @ 2.4GHz および Cortex-A55 x4 @ 1.8GHz |  Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz および Cortex-A55 x4 @1.8GHz | オールウィナー A733 <br/> Cortex-A76 x2 @ 2.0GHz および Cortex-A55 x6 @ 1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz および Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 最大 2.0GHz | Rockchip RK3528 <br/> Cortex-A53 x4 最大 2.0GHz | 
| GPU | ARM マリ-G610 MP4 |  ARM マリ-G610 MP4  | イマジネーション BXM-4-64 MC1 |ARM マリ G52 MC3 GPU | アームマリ‑G52‑2EE | ARM マリ-450 GPU |
| NPU | 6 TOPS@INT8(3 NPUコア) | 6TOPS@INT8(3 NPUコア)  | 3 TOPS |6TOPS@INT8(2 NPUコア) | 1TOP@INT8 | - |
| RAM |  2GB/4GB/8GB/16GB/32GB 64ビット LPDDR4x | 4GB/8GB/16GB/32GB 64ビット LPDDR4x | 2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 | 4/8/16GB 32ビット LPDDR4x | 2/4GB 32ビット LPDDR4x |  2/4GB 32ビット LPDDR4x|
| eMMC| 32GB/64GB/128GB eMMC | 64GB/128GB eMMC | 32GB/64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| TFカード | Molex スロット、仕様バージョン 2.x/3.x/4.x(SDSC/SDHC/SDXC) |  はい| はい| はい| はい |   はい|
| 出力 | 1x HDMI 2.1、8K@60fps をサポート <br/> 1x MIPI DSI 最大 1280×800 <br/> 1x DP 1.4 〜 4K@60fps |  1x HDMI 2.1、8K@60fps をサポート <br/> 1x MIPI DSI 最大 4K@60fps <br/> 1x DP 1.4 〜 8K@30fps | 1x HDMI 2.0、4K@60fps をサポート <br/> 1x MIPI DSI、最大 4K@60fps <br/> | 1x HDMI 2.1、4K@120fps をサポート <br/> 1x MIPI DSI、最大 2K@60fps <br/>  1x DP1.4、最大4K@120fps | 1x MIPI DSI 最大 2K@60fps <br/> 1x HDMI OUT2.0、4K@60fps をサポート |  1x HDMI OUT2.0b、4K@60fps をサポート|
| デコーダ | 8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1、1080P@60fps MPEG-2/-1/VC-1/VP8| 8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8| H.265/VP9/AVS24K@60fps <br/> H.264 4K@30fps | H.264、H.265、VP9、AV1、AVS2 8K@30fps または 4K@120fps | 4Kp60 H.265/H.264/VP9 | H.265、H.264、AVS2 4K@60fps |
| エンコーダ | 8K@30fps H.265 / H.264 |  8K@30fps H.265 / H.264| 4K@30fps H264/H265  |H.264 および H.265 から 4K@60fps| 1080P60 H.264/H.265 | H.264 および H.265 to1080@60fps|
| Wi-Fi | AIC8800 Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax | AP6275P Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax、2T2R MIMO (RSDB 付き) |  AIC8800 Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax |SYN43752 Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax、2T2R MIMO (RSDB 付き) |   SYN43752 Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax、2T2R MIMO (RSDB 付き) | SYN43752 Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax、2T2R MIMO (RSDB 付き)|
| PCIE | - | PCIe 3.0 4 レーン <br/> M.2 キー M 2280 NVMe SSD 対応 | PCIe 3.0 2 レーン <br/> M.2 キー M 2280 NVMe SSD 対応 | PCIe 2.1 1 レーン <br/> M.2 キー M 2280 NVMe SSD 対応 | PCIe 3.0 2 レーン <br/> M.2 キー M 2280 NVMe SSD 対応 |  -  |
| イーサネット |  1x ギガビット イーサネット | 2x 2.5G イーサネット |  1x ギガビット イーサネット |  2x ギガビット イーサネット| ギガビット イーサネット & 2.5G イーサネット| ギガビット イーサネット & 2.5G イーサネット|
| USB ホスト |  2x USB 3.0 & 2x USB 2.0 | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 3x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C |  1x USB-C 電源ジャック | 1x USB-C 電源ジャック & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C (電源/OTG) | 1x USB-C 電源ジャック & 1x USB Type-C 3.0（DP1.4/OTG）| 1x USB-C 電源ジャック & 1x USB3.0 OTG |  1x USB-C 電源ジャック & 1x USB2.0 OTG|
| MIPI CSI/DSI | 1x 2 レーン MIPI CSI <br/> 1x 2 レーン MIPI DSI | 2x 4 レーン MIPI CSI <br/> 1x 4 レーン MIPI DSI | 1x 4 レーンおよび 1x 2 レーン MIPI CSI <br/> 1x 4 レーン MIPI DSI | 2x 4 レーン MIPI CSI <br/> 1x 4 レーン MIPI DSI | 1x 4 レーン MIPI CSI <br/> 1x 4 レーン MIPI DSI  |  -  |
| 40-PIN ヘッダー|  はい | はい |  はい |はい | はい | はい |
| LED | 2x LED | 2x LED | 2x LED | 2x LED |2x LED |  2x LED|
|基板寸法|  85 mm × 56 mm × 17 mm | 92mm × 62mm x 14.6mm | 89mm x 56mm x 21.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

### システムオンモジュールおよびキャリアボード {#system-on-module-and-carrier-boards}

**確立されたコンピューティング モジュールを中心にカスタム インターフェイスを構築します。** このモジュールは、メインプロセッサ、メモリ、ストレージ機能を提供します。キャリアは電力と周辺機器の接続を提供します。適合する開発プラットフォームでアプリケーションを評価し、寸法、コネクタ、取り付け要件に合わせて専用のキャリアを設計します。

- **CM / コンパクトな基板間接続**: カスタム端末および組み込みデバイス向け。さまざまなコンピューティング ニーズに対応する CM1、CM3、CM5、CM7S のオプションがあります。
- **AIM / ソケットベースのモジュール**: AIM3、AIM5、AIM7 などのプラットフォームを備えたモジュラースマートデバイス、AI、マルチメディアアプリケーション向け。
- **LM / はんだ付け LGA 統合**: LM7 で表され、適切な組み立て、テスト、および再加工プロセスを備えた固定モジュール設計の場合。

CM5-IO、AIM-IO、およびLM7 ベースの W3 は、対応する開発およびインターフェイス評価プラットフォームを提供します。ペアリングする前に、特定のモジュールとキャリアのピン割り当て、電力要件、およびソフトウェアのサポートを確認してください。

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-CM5](/armsom-cm5)<br/>Rockchip RK3576 | [ArmSoM-CM7S](/armsom-cm7s)<br/>Rockchip RK3588S | [ArmSoM-AIM5](/armsom-aim5)<br/>Rockchip RK3576 |
| --- | --- | --- |
| ![ArmSoM-CM5](/img/cm/armsom-cm5.png) | ![ArmSoM-CM7S](/img/cm/armsom-cm7s.png) | ![ArmSoM-AIM5](/img/aim/armsom-aim5.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-AIM7](/armsom-aim7)<br/>Rockchip RK3588 | [ArmSoM-LM7](/armsom-lm7)<br/>Rockchip RK3588 | [CM7S + CM7S-IO](/armsom-cm7s)<br/>Rockchip RK3588S |
| --- | --- | --- |
| ![ArmSoM-AIM7](/img/aim/armsom-aim7.png) | ![ArmSoM-LM7](/img/lm/armsom-lm7.png) | ![CM7S + CM7S-IO](/img/cm/cm7s-with-carrier.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-CM5-IO](/armsom-cm5#cm5-io)<br/>CM5 メーカーキット | [ArmSoM-AIM-IO](/armsom-aim7#aim-io)<br/>AIMメーカーキット | [ArmSoM-W3](/armsom-w3)<br/>LM7 メーカーキット |
| --- | --- | --- |
| ![ArmSoM-CM5-IO](/img/cm/armsom-cm5-io.png) | ![ArmSoM-AIM-IO](/img/aim/armsom-aim-io.png) | ![ArmSoM-W3](/img/lm/armsom-w3.png) |

</div>

#### 産業用制御モジュール {#industrial-control-modules}

[CM1](/armsom-cm1) HMI、機器制御、産業用通信に RK3506J を使用します。使用する [CM1-IO](/armsom-cm1#cm1-io-hardware-interface) インターフェース評価用にモジュールを自社の機器に組み込む際には、専用のキャリアを開発してください。

<div class="armsom-product-gallery armsom-product-gallery--2">

| [ArmSoM-CM1](/armsom-cm1)<br/>RK3506J 計算モジュール | [ArmSoM-CM1-IO](/armsom-cm1#cm1-io-hardware-interface)<br/>キャリアはCM1で表示されます |
| --- | --- |
| ![ArmSoM CM1 front and back](/img/cm/armsom-cm1-front&back1.jpg) | ![ArmSoM CM1-IO with CM1](/img/cm/armsom-cm1-io.png) |

</div>

### Forge シリーズ産業用開発ボード {#forge-series-industrial-development-boards}

**機器の接続、制御、HMI を中心に開発します。** Forge は、産業用ゲートウェイ、オペレーター インターフェイス、データ収集をターゲットとしています。通信インターフェイス、動作温度、ターゲット システムのソフトウェア サポートに基づいて選択してください。

[Forge1](/armsom-forge1) はRK3506Jを使用し、RS485やCANなどの産業用通信インターフェースを提供します。そのドキュメントでは、動作範囲が -40°C ～ 85°C と指定されています。これを使用して、デバイス プロトコルを評価し、対話を表示し、アプリケーションを制御します。カスタム ハードウェア フォーマットが必要な場合は、同じプロセッサ プラットフォーム上の CM1 モジュールを検討してください。

<div class="armsom-product-gallery armsom-product-gallery--1">

| [ArmSoM-Forge1](/armsom-forge1) |
|---------|  
|![armsom-forge1](/img/forge/armsom-forge1.png)|

</div>


### 付属品 {#accessories}

**ディスプレイ、カメラ、ストレージ、冷却、エンクロージャを備えたプラットフォームを完成させます。** ボードとアプリケーションのアクセサリを選択して、実用的なプロトタイプを構築します。

アクセサリを接続する前に、サポートされているボード、ピン割り当て、ケーブル、電源、ドライバーを確認してください。一致する 40 ピン ヘッダーは、すべての周辺機器との互換性を保証するものではありません。

<div class="armsom-accessory-pairs">

<div class="armsom-product-gallery">

| [ArmSoM ディスプレイ 10 HD](/armsom-display-10-hd) | [ArmSoM ディスプレイ 7 HD](/armsom-display-7-hd) |
| --- | --- |
| ![ArmSoM Display 10 HD](/img/accessories/armsom-display-10hd.png) | ![ArmSoM Display 7 HD](/img/accessories/armsom-display-7hd.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--cameras">

| [ArmSoM カメラモジュール 1](/armsom-camera-module1) | [ArmSoM カメラモジュール 2](/armsom-camera-module2) |
| --- | --- |
| ![ArmSoM カメラモジュール 1](/img/accessories/camera-module1-front.webp) | ![ArmSoM カメラモジュール 2](/img/accessories/camera-module2-views.webp) |

</div>

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM アクティブ冷却キット](/sige-active-cooling-kit) | [Sige DIY ケース 1](/sige-diy-case1) | [64GB eMMC モジュール](/armsom-emmc-module)<br/>Sige7Sの場合 |
| --- | --- | --- |
| ![ArmSoM Active Cooling Kit](/img/accessories/sige-active-cooling-fan-real.png) | ![Sige DIY Case 1](/img/accessories/sige-diy-case.png) | ![ArmSoM eMMC Module](/img/accessories/armsom-emmc-module-optimized.webp) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3 armsom-product-gallery--heatsinks">

| [AIM7 ヒートシンク](/sige-active-cooling-kit#aim7) | [CM5/CM7S ヒートシンク](/sige-active-cooling-kit#cm5-cm7s) | [Sige6 ヒートシンク](/sige-active-cooling-kit#sige6) |
| --- | --- | --- |
| ![AIM7 Heatsink](/img/accessories/heatsinks/aim7-front-optimized.webp) | ![CM5/CM7S Heatsink](/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp) | ![Sige6 Heatsink](/img/accessories/heatsinks/sige6-front-optimized.webp) |

</div>

### 製品カタログ表   {#product-catalog-table}
| **Sige シリーズ シングルボード コンピュータ** | **システムオンモジュールおよびキャリアボード** | **IoT/産業制御** | **付属品** |  
|---------|--------------|--------------|---------|  
|[ArmSoM-Sige1](/armsom-sige1)  [Rockchip RK3528]|[ArmSoM-CM5](/armsom-cm5)  [Rockchip RK3576] <br/> [ArmSoM-CM5-IO](/armsom-cm5#cm5-io)  [CM5 メーカーキット]|[ArmSoM-Forge1](/armsom-forge1)  [Rockchip RK3506J] | [ディスプレイ-10-hd](/armsom-display-10-hd)|
|[ArmSoM-Sige3](/armsom-sige3)  [Rockchip RK3568B2]|[ArmSoM-AIM5](/armsom-aim5)  [Rockchip RK3576] <br/> [ArmSoM-AIM-IO](/armsom-aim7#aim-io)  [AIMメーカーキット]|[ArmSoM-P2プロ](/armsom-p2pro)  [Rockchip RK3308] | [ArmSoM カメラモジュール 1](/armsom-camera-module1) |
|[ArmSoM-Sige5](/armsom-sige5)  [Rockchip RK3576]|[ArmSoM-AIM7](/armsom-aim7)  [Rockchip RK3588] <br/> [ArmSoM-AIM-IO](/armsom-aim7#aim-io)  [AIMメーカーキット]| [ArmSoM-KVM](/armsom-kvm)  [Rockchip RK3568B2] | [ArmSoM アクティブ冷却キット](/sige-active-cooling-kit) |
|[ArmSoM-Sige6](/armsom-sige6)  [オールウィナー A733]|[ArmSoM-LM7](/armsom-lm7)  [Rockchip RK3588]<br/> [ArmSoM-W3](/armsom-w3)  [LM7 メーカーキット]| ---- | [ArmSoM カメラモジュール 2](/armsom-camera-module2) |
|[ArmSoM-Sige7](/armsom-sige7)  [Rockchip RK3588]|[ArmSoM-CM7s](/armsom-cm7s)  [Rockchip RK3588s]| ---- |  [Sige DIY ケース 1](/sige-diy-case1)  |
|[ArmSoM-Sige7s](/armsom-sige7s)  [Rockchip RK3588s]| ---- | ---- | [64GB eMMC モジュール](/armsom-emmc-module) |
## ドキュメントセンター   {#documentation-center}

このドキュメントの使用中に問題が発生した場合は、次のメールアドレスまでご連絡ください。 [フォーラム](http://forum.armsom.org/) または [Discord](https://discord.gg/THfTEatpfK)、迅速に対応させていただきます。  

### コミュニティに参加する   {#join-the-community}

- **公式フォーラム**: [ArmSoM フォーラム](http://forum.armsom.org/) - 英語と中国語の両方をサポートする主要なテクニカル サポート チャネル。  
- **Discord コミュニティ**: [ArmSoM Discord](https://discord.gg/THfTEatpfK) - 経験豊富なユーザーとArmSoM チームがいつでもお手伝いできる場所です。  
- **公式GitHub**: [ArmSoM GitHub](https://github.com/armsom)  

### お問い合わせ   {#contact-us}

**公式メール**: sales@armsom.org  

### 貢献する   {#contribute}

フィードバックを提供したり、修正を送信したり、コンテンツを充実させたり、作品を紹介したりして、ArmSoM ドキュメントに貢献していただくことを心より歓迎いたします。  

### 私たちについて   {#about-us}

ArmSoM は、オープンソースのイノベーションと自由に対する共通の熱意に突き動かされた、情熱的な若い開発者のチームによって 2021 に設立されました。  

同社は当初深センで設立されましたが、志を同じくする世界中の人材を引き付けるために、今後 3 年以内に本社をシンガポールに移転する予定です。  

### サンプル購入   {#sample-purchase}

- [ArmSoM 公式サイト](https://www.armsom.org/category/all-products)  
- [ArmSoM AliExpress公式ストア](https://www.aliexpress.com/store/1102800175)  
- [ArmSoM タオバオ公式ストア](https://armsom.taobao.com/)
