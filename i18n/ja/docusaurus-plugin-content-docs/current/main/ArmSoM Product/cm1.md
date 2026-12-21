---
title: "ArmSoM CM1 | RK3506J 産業用コンピューティングモジュールのドキュメント"
image: /img/armsom-social-card.png
description: "ArmSoM-CM1 は、RK3506J トリコア Cortex-A7 アプリケーション プロセッサを搭載した産業グレードの製品です。 -40°C ～ 85°C の温度範囲内で動作し、産業用ゲートウェイ、HMI、PLC、ハンドヘルド POS システム、家電ディスプレイ制御アプリケーション向けに特別に設計されています。"
keywords: [ArmSoM, armsom-CM1, RK3506J Development Boards, RK3506J Core board, Rockchip]
sidebar_label: "CM1"
sidebar_position: 5
slug: /armsom-cm1
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="armsom-cm1-and-cm1-io-development-kit" className="armsom-section-anchor" />

<ProductIntro model="cm1" title="ArmSoM-CM1 および CM1-IO 開発キット" />

<span id="product-introduction" className="armsom-section-anchor" />

## 製品紹介 {#11-product-introduction}

ArmSoM ～ CM1 は、Rockchip RK3506J (トライコア Cortex-A7 + シングルコア Cortex-M0) に基づくコンピューター オン モジュール (COM) です。 SAI、USB2 OTG、RMII、CAN などの豊富な周辺インターフェイスを備えています。このモジュールは最小システム要件を満たしており、オンボード Type-C 電源およびプログラミング ポート、MIPI DSI ディスプレイ インターフェイス、SD カード拡張スロットが含まれています。

ArmSoM-CM1 キットは、CM1-IO キャリアボードとペアになったCM1 モジュールで構成され、さらに豊富な周辺リソースを提供します: デュアル10/100 イーサネットポート、デュアル USB2.0 ホストポート、オンボード Wi-Fi、MIPI DSI ディスプレイ インターフェイス、ヘッドフォン ジャック、マイク入力、およびコア モジュールから配線された 72 GPIOs。

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1.jpg" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1.jpg" alt="CM1 module and development kit" loading="lazy" /></a><figcaption>CM1 モジュールと開発キット · クリックして画像を表示</figcaption></figure>

ArmSoM-CM1 キット開発スイートが提供するもの **フルスタック Linux システム開発ドキュメント** そして **オープンソース ソフトウェア リソース**。企業のお客様は、最終製品開発用のコア モジュールを直接購入できます。 ArmSoM が配達します **完全なシステムソースコード** (カーネル カスタマイズ パッチ、周辺機器ドライバー、ツールチェーンを含む) をオープンソース ハードウェアとして提供し、顧客の製品開発サイクルを大幅に加速します。

企業の開発効率を最大化し、研究開発サイクルを短縮するために、当社は以下を体系的に統合します。 **ライフサイクル全体の開発リソース** コアモジュールユーザー向け:

​1. **ハードウェア設計資産**
- コアモジュール/キャリアボードのリファレンス回路図 (高速シグナルインテグリティ設計ガイドラインを含む)
- 機械構造3Dモデル（STEP形式）
- 主要コンポーネントのフットプリント ライブラリ
- 産業用コネクタの仕様およびインターフェイス定義マニュアル

​2. **ソフトウェア配信スイート**
- 検証済みの工場出荷時のシステムイメージ (Buildroot で構築)
- クロスコンパイルツールチェーン
- ボード サポート パッケージ (BSP) およびデバイス ツリー構成テンプレート
- モジュール式ペリフェラルドライバー開発フレームワーク

## 応用分野 {#12-application-areas}

RK3506J は、産業用制御、スマート アプライアンスのディスプレイ制御、HMI (ヒューマン マシン インターフェイス)、産業用情報およびデータ処理など、さまざまな分野で幅広い用途に使用されています。

<span id="product-hardware" className="armsom-section-anchor" />

## ハードウェア情報 {#hardware-information}

### CM1 ハードウェア インターフェイス {#cm1-hardware-interfaces}

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1-front&back1.jpg" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1-front&back1.jpg" alt="CM1 module interfaces" loading="lazy" /></a><figcaption>CM1 モジュール インターフェイス · クリックして画像を表示</figcaption></figure>

### CM1 ハードウェア仕様 {#cm1-hardware-specifications}

<table className="armsom-spec-table">
    <thead>
        <tr>
            <th>カテゴリ</th>
            <th>仕様</th>
            <th>カテゴリ</th>
            <th>仕様</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th scope="row">SOC</th>
            <td><li>ロックチップ RK3506J</li></td>
            <th scope="row">CPU</th>
            <td><li>RK3506 トライコア Cortex-A7 プロセッサー & シングルコア Cortex-M0</li></td>
        </tr>
        <tr>
            <th scope="row">GPU</th>
            <td><li>2D グラフィックエンジン</li><li>統合された高性能2D アクセラレーション ハードウェア</li></td>
            <th scope="row">記憶</th>
            <td><li>256/512MB DDR3L</li></td>
        </tr>
        <tr >
            <th scope="row">ストレージ</th>
            <td><li>256/512MB NAND フラッシュ</li><li>microSDカード拡張をサポート</li></td>
            <th scope="row">ビデオ出力</th>
            <td><li>1 x MIPI DSI (2レーン、1.5Gbps)</li></td>
        </tr>
        <tr>
            <th scope="row">40-PIN & 44-PIN</th>
            <td><li>RK3506J チップの残りの機能をすべて公開します</li></td>
            <th scope="row">ボタン</th>
            <td><li>1x マスククロム キー (マスククロム プログラミング モードに入る用)</li></td>
        </tr>
        <tr>
            <th scope="row">電源</th>
            <td><li>タイプC 5V</li></td>
            <th scope="row">OSサポート</th>
            <td><li>Rockchip が正式にサポート: Buildroot</li></td>
        </tr>
        <tr>
            <th scope="row">寸法</th>
            <td><li>70 mm x 42mm</li></td>
            <th scope="row">動作温度</th>
            <td><li>-40°C ~ 85°C</li></td>
        </tr>
    </tbody>
</table>

### CM1-IO ハードウェア インターフェイス {#cm1-io-hardware-interface}
![ArmSoM CM1-IO](/img/cm/armsom-cm1-io.jpg)

<div className="armsom-image-caption">ArmSoM CM1-IO</div>


### CM1-IO ハードウェア仕様 {#cm1-io-hardware-specifications}

<table className="armsom-spec-table">
    <thead>
        <tr>
            <th>カテゴリ</th>
            <th>仕様</th>
            <th>カテゴリ</th>
            <th>仕様</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th scope="row">40-PIN & 44-PIN メスヘッダー</th>
            <td><li>残りのコアモジュール機能を拡張します</li></td>
            <th scope="row">40-PIN ヘッダー</th>
            <td><li>Raspberry Pi 40ピンと部分的にピン互換性があり、豊富なアクセサリ周辺機器を接続可能</li><li>UART/SPI/I2C/I2S/PWM/5V 電源/3.3V 電源をサポート</li></td>
        </tr>
        <tr>
            <th scope="row">USB インターフェース</th>
            <td><li>1 × タイプ C (電源およびプログラミングのみ)</li>
            <li>2 × USB2.0 ホスト</li></td>
            <th scope="row">ネットワーキング</th>
            <td><li>2 × 10/100 イーサネット ポート</li><li>1 × WiFi5/BT4.2</li></td>
        </tr>
        <tr>
            <th scope="row">オーディオ</th>
            <td><li>1 × オーディオジャック (ヘッドフォン/マイク)</li></td>
            <th scope="row">12-PIN ヘッダー</th>
            <td><li>RS485/CAN/MICIN/SPKをサポート</li></td>
        </tr>
        <tr>
            <th scope="row">電源</th>
            <td><li>タイプC 5V</li><li>DC 12V ジャック</li></td>
            <th scope="row">OSサポート</th>
            <td><li>Rockchip が正式にサポート: Buildroot</li></td>
        </tr>
        <tr>
            <th scope="row">寸法</th>
            <td><li>100 mm x 70mm</li></td>
            <th scope="row">動作温度</th>
            <td><li>-40°C ~ 85°C</li></td>
        </tr>
    </tbody>
</table>

### RK3506J ブロック図 {#rk3506j-block-diagram}
<details>
    <summary>
      RK3506J ブロック図
    </summary>
        <img
  src="/img/forge/rk3506j.png"
  alt="rk3506j block diagram"
  className="session-details-live-video"/>
</details>

### ピンの定義 {#pin-definitions}

<details>
    <summary>
     40-PIN ヘッダー
    </summary>
       
<div className='gpio_style'>  

| GPIO 番号 |  機能  |   ピン    |  ピン     |  機能  | GPIO 番号 |  
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: |   
|             |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |             |  
|     4     |   RM_IO4/SAI0_SDI0/GPIO0_A4_d| <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |           |             |
|     5     | RM_IO5/SAI0_SDI1/GPIO0_A5_d  |  <div className='green'>5</div>  | <div className='black'>6</div>  |    GND    |           |             |
|59|DSMC_SLV_RDYN/RM_IO31/UART5_RX_M1<br/>FLEXBUS0_D0/DSMC_CSN3/VO_LCDC_D0<br/>GPIO1_D3_d |  <div className='green'>7</div>  | <div className='green'>8</div>  |<div className='orange-txt'>UART0_TX</div>RM_IO22/JTAG_TCK_M1/GPIO0_C6_u   |     22      |
||GND|  <div className='black'>9</div>  | <div className='green'>10</div> |<div className='orange-txt'>UART0_RX</div>RM_IO23/JTAG_TMS_M1/GPIO0_C7_u  |     23  |
|58|DSMC_SLV_CSN0/RM_IO30/UART5_TX_M1<br/>FLEXBUS0_D1/DSMC_CSN2/VO_LCDC_D1<br/>GPIO1_D2_d| <div className='green'>11</div>  |<div className='green'>12</div>|GPIO1_D1_d/DSMC_SLV_D7<br/>RM_IO29UART5_RTSN_M1/DSM_AUD_LP_M0<br/>FLEXBUS0_D2/DSMC_DQS1/VO_LCDC_D2|57|
| 52 |DSMC_SLV_D2/FLEXBUS0_D7<br/>DSMC_D11/VO_LCDC_D7<br/>GPIO1_C4_d | <div className='green'>13</div>  | <div className='green'>14</div> |GPIO1_C5_d<br/>DSMC_SLV_D3/FLEXBUS0_D6<br/>DSMC_D12/VO_LCDC_D6|53|
|51  |DSMC_SLV_D1/RM_IO28/SAI2_SDO_M1<br/>FLEXBUS1_CSN_M5/FLEXBUS0_D8<br/>DSMC_D10/VO_LCDC_D8<br/>GPIO1_C3_d | <div className='green'>15</div>  | <div className='green'>16</div> |GPIO1_C2_d<br/>DSMC_SLV_D0/RM_IO27SAI2_SDI_M1<br/>FLEXBUS0_CSN_M5/DSM_AUD_RP_M0<br/>FLEXBUS0_D9/DSMC_D9/VO_LCDC_D9| 50 |
|  |  +3.3V | <div className='red'>17</div> | <div className='green'>18</div> |GPIO1_C1_d/DSMC_SLV_DQS0/SAI2_MCLK_M1<br/>FLEXBUS1_CSN_M4/DSM_AUD_RN_M0<br/>FLEXBUS0_CLK/DSMC_D8/VO_LCDC_D10    |  49 |
| 48 |DSMC_SLV_CLK/FLEXBUS0_CSN_M4<br/>DSMC_INT1/FLEXBUS1_CLK<br/>DSMC_RESETN/VO_LCDC_D11<br/>GPIO1_C0_d| <div className='green'>19</div>  | <div className='green'>20</div> |SARADC_IN2/GPIO4_B2_z| 138  |
| 46 |FLEXBUS0_CSN_M3/FLEXBUS0_D11<br/>FLEXBUS1_D14/DSMC_CSN0<br/>VO_LCDC_D13/GPIO1_B6_d| <div className='green'>21</div>  | <div className='green'>22</div> |GPIO1_B7_d<br/>FLEXBUS1_CSN_M3/FLEXBUS0_D10<br/>FLEXBUS1_D15/DSMC_RDYN/VO_LCDC_D1 | 47  |
| 44 |FLEXBUS0_CSN_M2/FLEXBUS0_D13<br/>FLEXBUS1_D12/DSMC_D6<br/>VO_LCDC_D15GPIO1_B4_d| <div className='green'>23</div>  | <div className='green'>24</div> |GPIO1_B5_d<br/>FLEXBUS1_CSN_M2/FLEXBUS0_D12<br/>FLEXBUS1_D13/DSMC_D7/VO_LCDC_D14 | 45 |
| |  GND | <div className='black'>25</div>  | <div className='green'>26</div> |GPIO1_B3_d<br/>RM_IO26/SAI2_LRCK_M1FLEXBUS1_CSN_M1<br/>FLEXBUS0_D14/FLEXBUS1_D11<br/>DSMC_INT3/VO_LCDC_D16|     43      |
|  41 |RM_IO24/UART5_CTSN_M1<br/>FLEXBUS1_CSN_M0/FLEXBUS1_D9<br/>DSMC_CSN1/VO_LCDC_D184<br/>GPIO1_B1_d|  <div className='green'>27</div>  | <div className='green'>28</div> |GPIO1_B2_d<br/>RM_IO25/SAI2_SCLK_M1FLEXBUS0_CSN_M1<br/>FLEXBUS0_D15/FLEXBUS1_D10<br/>DSMC_INT2/VO_LCDC_D17| 42 |
|40  |FLEXBUS0_CSN_M0/FLEXBUS1_D8<br/>DSMC_D5/VO_LCDC_D19<br/>GPIO1_B0_d| <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |           |
|38 |FLEXBUS1_D6/DSMC_D3<br/>VO_LCDC_D21/GPIO1_A6_d| <div className='green'>31</div>  | <div className='green'>32</div> |GPIO1_A7_d/FLEXBUS1_D7<br/>DSMC_D4/VO_LCDC_D20|    39     |
| 37  |FLEXBUS1_D5/DSMC_D2VO_LCDC_D22<br/>GPIO1_A5_d| <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |      |
| 35  |FLEXBUS1_D3/DSMC_D0/VO_LCDC_CLK<br/>GPIO1_A3_d| <div className='green'>35</div>  | <div className='green'>36</div> |GPIO1_A4_d/FLEXBUS1_D4<br/>DSMC_D1/VO_LCDC_D23   |    36      |
|33 |DSMC_SLV_INT/DSMC_INT0<br/>FLEXBUS1_D1/DSMC_CLKN<br/>VO_LCDC_VSYNC/GPIO1_A1_d | <div className='green'>37</div>  | <div className='green'>38</div> |GPIO1_A2_d/FLEXBUS1_D2<br/>DSMC_DQS0/VO_LCDC_HSYNC|     34     |
| |  GND | <div className='black'>39</div>  | <div className='green'>40</div> |GPIO1_A0_d/FLEXBUS1_D0<br/>DSMC_CLKP/VO_LCDC_DEN|     32     |

</div>  
</details>

<details>
    <summary>
    12-PIN ヘッダー
    </summary>

| ピン  | 割り当て   | 説明                  | ピン  | 割り当て   | 説明                  |
    :--------: | :---------: | :--------: |  :--------: |  :--------: |  :--------: | 
| 1    | RS485_A      | RS485 差動信号 (+) | 2    | RS485_B      | RS485 差動信号 (-) |
| 3    | CAN_L        | CAN バス差動信号 (Low) | 4    | CAN_H        | CAN バス差動信号 (High) |
| 5    | GND          | システムアース              | 6    | VBAT_RTC    | RTC リアルタイム クロック バッテリー入力 |
| 7    | MICIN_P      | マイク入力（+）（差動） | 8    | MICIN_N      | マイク入力(-)(差動) |
| 9    | MICIN_P      | マイク入力 (+) (代替チャンネル) | 10   | MICIN_N      | マイク入力 (-) (代替チャンネル) |
| 11   | SPK_P        | スピーカー出力(+)(差動) | 12  | SPK_N        | スピーカー出力(-)(差動) |
</details>

### FLEXBUS {#flexbus}
<details>
    <summary>
    FLEXBUS対応
    </summary>

| J8002ピン | 割り当て  |    GPIO番号     | フレックスバス0 |
 :--------: | :---------: | :--------: |  :--------: | 
| 1~8  | DSMC_* / FLEXBUS1_D0~D7  | GPIO1_A0~A7 | 入力のみ       |
| 9    | DSMC_D5 / FLEXBUS1_D8    | GPIO1_B0    | FLEXBUS0_CSN_M0  |
|11    | CAN1_TX / FLEXBUS1_D10   | GPIO1_B2    | FLEXBUS0_D15
|12~16 | CAN1_RX … DSMC_RDYN      | GPIO1_B3~B7 | FLEXBUS0_D14~D10 |
|18    | DSM_AUD_RN               | GPIO1_C1    | FLEXBUS0_CLK     |
|19    | DSM_AUD_RP               | GPIO1_C2    | FLEXBUS0_D9      |
|20~24 | MIPI_DSI_TE ~ RMII1_RSTn | GPIO1_C3~C7 | FLEXBUS0_D8~D4   |
|25    | USB20_OTG1_DRV_H         | GPIO1_D0    | FLEXBUS0_D3      |
|26    | UART4_RTSN               | GPIO1_D1    | FLEXBUS0_D2      |
|27    | UART4_RX                 | GPIO1_D2    | FLEXBUS0_D1      |
|28    | UART4_TX                 | GPIO1_D3    | FLEXBUS0_D0      |
</details>

私たちは常に、最高の製品はユーザーとの深い会話から生まれると信じてきました。 ArmSoM-CM1 ドキュメントの改善点を鋭く指摘し、積極的に構築してくれたオープンソース コミュニティの実践者に感謝します。 
[ArmSoM CM1 — クロードコードプラグイン](https://github.com/savaughn/armsom) これにより、ユーザーがArmSoM-CM1 の FLEXBUS マッピングを明確に理解しやすくなります。

<span id="product-resources" className="armsom-section-anchor" />

## 開発リソース {#development-resources}

### SDKソースコード {#sdk-source-code}
<div class="cards">
    <a href="https://github.com/ArmSoM/rk3506-rkr4.2-sdk" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>ソースコード</h2>
                <p>Linux ARM 開発ボード用</p>
            </div>
        </div>
    </a>
</div>

<span id="flash-images" className="armsom-section-anchor" />

### 公式画像 {#official-images}

ArmSoM チームは、公式 CM1 オペレーティング システムの基盤として Buildroot を使用します。 [システムイメージをフラッシュするにはどうすればよいですか?](/getting-start/flash-img)📤

次のシステムは ArmSoM によってテストおよび検証されています。

クラウドドライブアドレス:

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Googleドライブのリンク</span>
</a>

| ロゴ | 説明 | ダウンロード|
|:--------: | :---------: | :--------: |
|ビルドルート | **CM1 の Buildroot:** <br/> Linux カーネル 6.1、RT スレッド 4.1 をサポート、 <br/> ベアメタルプログラムのサポート、マルチコアヘテロジニアスAMPのサポート、 <br/> Preempt-RT/Xenomai リアルタイム パッチ、 <br/> 軽量 UI フレームワーク LVGL。 |[Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### ハードウェアリソース {#hardware-resources}

CM1 回路図、DXF ファイル、その他のハードウェア リソースを入手します。

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Googleドライブのリンク</span>
</a>
<br/>

<div class="cards">
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>CM1 SCH</h2>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>CM1 2D 図面</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>CM1 参照指定子マップ</h2>
        </div>
    </div>
</a>
</div>

<span id="product-manual" className="armsom-section-anchor" />

## ユーザーマニュアル {#user-manual}

:::tip

次のテキストでは、CM1 Kit を使用して CM1+CM1-IO を表します

:::

<span id="flash-tools" className="armsom-section-anchor" />

### 工具の準備 {#tool-preparation}

キット用の電源を用意し、起動先として内蔵 NAND または microSD のいずれかを選びます。周辺機器は用途に合わせて用意してください。

| 用途 | 用意するもの |
| --- | --- |
| キットの電源 | CM1 + CM1-IO V1.1 と、DC 12 V / 2 A の電源アダプター。丸型プラグは外径 5.5 mm で、ジャックの中心ピン（直径 2.0 mm）に適合するもの。 |
| 内蔵 NAND への書き込み | CM1 の USB-C ポートと PC をデータ転送対応の USB-C ケーブルで接続します。書き込み中は電源を接続したままにします。 |
| microSD からの起動 | 8 GB 以上、Class 10 以上の microSD（TF）カードとカードリーダー。 |
| 必要に応じて用意する周辺機器 | シリアルコンソールには USB-TTL アダプターを使用します。必要に応じて Ethernet ケーブル、LCD、0.8 mm 端子用オーディオケーブル、3.5 mm ヘッドホンを用意します。 |

ArmSoM で動作確認した SanDisk 製カードは、開発用の 32 GB microSD、連続運転用の 32 GB ドライブレコーダー・監視カメラ用カード、8 GB Class 10、128 GB Class 10 microSDXC（48 MB/s）です。

#### 付属品 {#accessories}

ArmSoM-CM1 キット用に設計された当社の公式アクセサリは、コンピュータの最高のパフォーマンスを実現できるようにすることを目的としています。

<div class="cards">
<a href="./armsom-display-7-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-7hd.png')} alt="ArmSoM Display 7 HD"/>
    </div>
    <div class="card-content">
        <h2>ディスプレイ-7-hd</h2>
        <p>7 インチのタッチスクリーン ディスプレイは、エンターテイメント システムや情報ダッシュボードなどのインタラクティブ プロジェクトに適しています。</p>
    </div>
</div>
</a>
</div>

### 電源 {#power-supply}

キットを使用する場合は、CM1-IO キャリアボードの DC ジャックに 12 V の直流電源を接続します。CM1 モジュール単体で使用する場合は、モジュールの USB-C ポートから 5 V を供給できます。

### 書き込み方法の選択 {#selection-of-burning-method}

<FlashOptions model="cm1" />

## インターフェースと性能のテスト {#interface-usage}

CM1 キットを初めて使用する場合は、各製品の説明をよく理解してください。 [ハードウェアインターフェース](#cm1-io-hardware-interface).

Buildroot に `root` でログインしている場合は、以下のコマンドの `sudo` を省略してください。

### デバッグポート {#debug-port}


<img src="/img/cm/armsom-cm1-debug.png" alt="CM1-IO USB to TTL serial connection" width="400" style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

以下に示すように、USB を TTL シリアル ケーブルに接続します。

| CM1-IO       | 接続する  | ポート |
| --------------- | ----- | ------ |
| **GND** (ピン6) | ---> | GND |
| **TX** (ピン8)  | ---> | RX |
| **RX** (ピン10) | ---> | TX |

PC は ADB デバッグ用に Type-C インターフェイスに接続することもできます

### gmac {#gmac}

1. まず、イーサネット ケーブルの一端をCM1 キットのイーサネット インターフェイスに挿入し、ケーブルの他端をルーターに接続し、ネットワークが妨げられていないことを確認します。
2. システムが起動すると、他の設定を必要とせずに、DHCP を通じて IP アドレスがイーサネット カードに自動的に割り当てられます。
3. CM1キットのLinuxシステムのIPアドレスを表示するコマンドは次のとおりです。
```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
2: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN group default qlen 10
    link/can
3: eth0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 16:b1:42:f4:f6:69 brd ff:ff:ff:ff:ff:ff
4: eth1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 32:81:2f:73:98:c8 brd ff:ff:ff:ff:ff:ff
5: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether cc:64:1a:61:e9:b5 brd ff:ff:ff:ff:ff:ff
```

4. ping ツールを使用して、ネットワークが接続されているかどうかを確認します。

ネットワーク接続をテストするコマンドは次のとおりです。 ping コマンドは、Ctrl+C ショートカット キーを押すと中断できます。
```bash
armsom@armsom:~$ ping www.baidu.com
PING www.a.shifen.com (183.2.172.185): 56 data bytes
64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
^C
--- www.a.shifen.com ping statistics ---
4 packets transmitted, 4 packets received, 0% packet loss
round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
```

### WIFI {#wifi}

#### WIFIステーション {#wifi-station}

Wi-Fi ステーション モードは、Wi-Fi デバイスが Wi-Fi ネットワークに接続し、他のデバイスと通信できるようにする動作モードです。

<details className="armsom-terminal-details">
<summary>完全なコマンドと端末出力を表示する</summary>

```bash
armsom@armsom:~$ sudo ifconfig wlan0 up #Open wlan0
armsom@armsom:~$ ifconfig -a
armsom@armsom:~$ ifconfig -a
can0 Link encap:UNSPEC HWaddr 00-00-00-00-00-00-00-00-00-00-00-00-00-00-00-00
NOARP MTU:16 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:10
RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:45

eth0 Link encap:Ethernet HWaddr 9E:3C:0C:CC:4D:1D
UP BROADCAST MULTICAST MTU:1500 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000
RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:54 Base address:0x2000

eth1 Link encap:Ethernet HWaddr A2:3C:0C:CC:4D:1D
UP BROADCAST MULTICAST MTU:1500 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000 RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:56 Base address:0x2000

lo Link encap:Local Loopback
inet addr:127.0.0.1 Mask:255.0.0.0
UP LOOPBACK RUNNING MTU:65536 Metric:1
RX packets:578 errors:0 dropped:0 overruns:0 frame:0
TX packets:578 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000
RX bytes:28940 (28.2 KiB) TX bytes:28940 (28.2 KiB)

wlan0 Link encap:Ethernet HWaddr CC:64:1A:61:E8:19
BROADCAST MULTICAST MTU:1500 Metric: 1
RX packets: 0 errors: 0 dropped: 0 overruns: 0 frame: 0
TX packets: 0 errors: 0 dropped: 0 overruns: 0 carrier: 0
collisions: 0 txqueuelen: 1000
RX bytes: 0 (0.0 B) TX bytes: 0 (0.0 B)
armsom@armsom:~$ connmanctl #Enter the Wi-Fi console
connmanctl> enable wifi #Enable Wi-Fi, enabled by default
connmanctl> agent on #Turn on the agent
connmanctl> scan wifi #Turn on Wi-Fi scanning, supports multiple scans
connmanctl> services #List scanned Wi-Fi networks
connmanctl> services
 TP-Link_210A         wifi_cc641a61e819_54502d4c696e6b5f32313041_managed_psk
    lulu                 wifi_cc641a61e819_6c756c75_managed_psk
    Triductor_5GAp       wifi_cc641a61e819_547269647563746f725f35474170_managed_none
    OrayBox-2.4G-FD5C    wifi_cc641a61e819_4f726179426f782d322e34472d46443543_managed_none
    R4R-2G               wifi_cc641a61e819_5234522d3247_managed_psk
                         wifi_cc641a61e819_hidden_managed_psk
    R3mini_Router2G      wifi_cc641a61e819_52336d696e695f526f757465723247_managed_psk
    R4R-5G               wifi_cc641a61e819_5234522d3547_managed_psk
    lulu_5G              wifi_cc641a61e819_6c756c755f3547_managed_psk
    OrayBox-5G-FD5C      wifi_cc641a61e819_4f726179426f782d35472d46443543_managed_none
    ydtx                 wifi_cc641a61e819_79647478_managed_psk
    Tri_Mesh_FH_         wifi_cc641a61e819_5472695f4d6573685f46485f_managed_psk
    Triductor_2GAp       wifi_cc641a61e819_547269647563746f725f32474170_managed_none
    R3mini_Router5G      wifi_cc641a61e819_52336d696e695f526f757465723547_managed_psk
    DIRECT-a4-HP M227f LaserJet wifi_cc641a61e819_4449524543542d61342d4850204d32323766204c617365724a6574_managed_psk
    CFG_2G               wifi_cc641a61e819_4346475f3247_managed_psk
                         wifi_cc641a61e819_hidden_managed_none
    Kingstar-Lo          wifi_cc641a61e819_4b696e67737461722d4c6f_managed_psk
    jachunfree_5         wifi_cc641a61e819_6a616368756e667265655f35_managed_psk
    ChinaNet-mbCu-5G     wifi_cc641a61e819_4368696e614e65742d6d6243752d3547_managed_psk
    HH-V-1               wifi_cc641a61e819_48482d562d31_managed_psk
    ChinaNet-2MNZ        wifi_cc641a61e819_4368696e614e65742d324d4e5a_managed_psk
    ChinaNet-AtTi        wifi_cc641a61e819_4368696e614e65742d41745469_managed_psk
    ChinaNet-mbCu        wifi_cc641a61e819_4368696e614e65742d6d624375_managed_psk
    recynova             wifi_cc641a61e819_726563796e6f7661_managed_psk
    DIRECT-sk-HUAWEI PixLab X1 wifi_cc641a61e819_4449524543542d736b2d485541574549205069784c6162205831_managed_psk
    ChinaNet-AtTi-5G     wifi_cc641a61e819_4368696e614e65742d417454692d3547_managed_psk
    recynova-5G          wifi_cc641a61e819_726563796e6f76612d3547_managed_psk
    Eureka-office        wifi_cc641a61e819_457572656b612d6f6666696365_managed_psk
    BTWIFI6-042426       wifi_cc641a61e819_425457494649362d303432343236_managed_psk
    Eureka-guest         wifi_cc641a61e819_457572656b612d6775657374_managed_psk
    ACCO-TEST            wifi_cc641a61e819_4143434f2d54455354_managed_psk
    Kingstar-Lo-5G       wifi_cc641a61e819_4b696e67737461722d4c6f2d3547_managed_psk
    jachun_link5g        wifi_cc641a61e819_6a616368756e5f6c696e6b3567_managed_psk
    ChinaNet-Ns24        wifi_cc641a61e819_4368696e614e65742d4e733234_managed_psk
    CMCC-YM6M            wifi_cc641a61e819_434d43432d594d364d_managed_none
```

</details>
スキャンされた Wi-Fi リストから、connect XXXX を使用して接続します。

```bash
connmanctl> connect wifi_cc641a61e819_79647478_managed_psk
connmanctl> exit #Exit the terminal.
```
正常に接続したら、ifconfig コマンドを使用して、wlan0 によって取得された IP アドレスを表示します。

```bash
armsom@armsom:~$ ping www.baidu.com
```

### BT {#bt}

**1。 Bluetooth を見る**

```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: USB
        BD Address: CC:64:1A:61:E9:B6  ACL MTU: 1021:6  SCO MTU: 255:12
        UP RUNNING
        RX bytes:824 acl:0 sco:0 events:63 errors:0
        TX bytes:2289 acl:0 sco:0 commands:63 errors:0
        Features: 0xff 0xff 0xff 0xfa 0xdb 0xbf 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV2 HV3
        Link policy: RSWITCH HOLD SNIFF PARK
        Link mode: PERIPHERAL ACCEPT
        Name: 'BlueZ 5.77'
        Class: 0x000414
        Service Classes: Unspecified
        Device Class: Audio/Video, Loudspeaker
        HCI Version: 5.2 (0xb)  Revision: 0xddc8
        LMP Version: 5.2 (0xb)  Subversion: 0x1141
        Manufacturer: Realtek Semiconductor Corporation (93)
```
**ブルートゥースctl**
```bash
armsom@armsom:~$ bluetoothctl
```
**次のコマンドを入力して接続します**
```bash
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair yourDeviceMAC
```

### USB {#usb}

**USB ストレージ**
1. まず、USB フラッシュ ドライブまたは USB ポータブル ハード ドライブを CM1 キットの USB インターフェイスに挿入します。
2. 以下のコマンドを実行して sdX の出力が確認できれば、USB ドライブの認識が成功したことを示しています。
```
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. mount コマンドを使用して、USB ドライブを/mnt にマウントすると、USB ドライブ上のファイルを表示できます。

```
armsom@armsom:~$ sudo mount /dev/sda1 /mnt
```

4. 取り付け後、使用できます。 `df - h` USB フラッシュ ドライブの容量使用状況とマウント ポイントを表示するコマンド

```
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /mnt
```

### オーディオ {#audio}

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1-sound.png" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1-sound.png" alt="CM1-IO audio wiring" loading="lazy" /></a><figcaption>CM1-IO オーディオ配線 · クリックして画像を表示</figcaption></figure>
システムのサウンドカードを確認してください。

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchiprk730 [rockchip-rk730], device 0: dailink-multicodecs HiFi-0 [dailink-multicodecs HiFi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

サウンドレコード
```bash
arecord -D hw:0,0 -f S16_LE -t wav -c2 -r 16000 -d 5 /userdata/t.wav
```

再生
```bash
aplay /userdata/t.wav
```

## 製品寿命に関する声明 {#product-longevity-statement}

ArmSoM～CM1は少なくとも2035の7月まで生産されます。

## サンプルを購入する {#purchase-samples}

ArmSoM 独立サイト: [https://item.taobao.com/item.htm?ft=t&id=965592864051](https://item.taobao.com/item.htm?ft=t&id=965592864051)

ArmSoM AliExpress公式ストア:

ArmSoM タオバオ公式ストア: [https://item.taobao.com/item.htm?ft=t&id=965592864051](https://item.taobao.com/item.htm?ft=t&id=965592864051)

OEM&ODMについては、お問い合わせください: sales@armsom.org

## 重要な注意事項 {#important-notes}

:::caution [静電気放電 (ESD) 保護]
1. 損傷を防ぐために、デバイスを取り扱う前に必ず静電気防止リスト ストラップを着用するか、ESD 予防措置を講じてください。
2. 組み立ては、ESD が管理された環境で実行する必要があります。乾燥した低湿度の環境での操作は避けてください。
3. 使用しないときは、デバイスを静電気防止袋に入れ、温度管理された低湿度の環境に保管してください。
4. 静電気の発生を防ぐため、デバイスを取り扱うときは摩擦や衝突を避けてください。
5. デバイスは端を持って取り扱い、マザーボード上のチップに直接触れないようにしてください。
6. 電流サージによる損傷を避けるため、システムの電源がオンになっている間は、ケーブルやその他のデバイスの抜き差しを行わないでください。
7. 拡張 GPIO/MIPI インターフェイスを抜き差しする前に、デバイスの電源を切り、電源ケーブルを取り外してください。

:::

:::danger [熱管理]

効果的な冷却手段がなければ、メイン SoC の表面温度が 60°C を超える可能性があります。火傷を防ぐため、SoC および周囲のパワー インダクタとの直接接触を避けてください。動作中はデバイスの周囲に十分な換気を確保してください。 SBC を直射日光の当たる場所に置かないでください。公式を使用することをお勧めします [冷却ファン&ヒートシンクキット](./sige-active-cooling-kit) または [DIYケース](./sige-diy-case1)、または最適な熱パフォーマンスを確保するための適切なサードパーティ製冷却ソリューション。

:::
