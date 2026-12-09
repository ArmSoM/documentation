--- 
keywords: [armsom, armsom-sige, SBC, maker kit, Rockchip]
sidebar_label: "Sige シリーズの入門ガイド"
sidebar_position: 17
slug: /sige-family-started
---
説明: 「Sige Family ユーザー マニュアルの公式 ArmSoM 技術文書。製品仕様、構成手順、使用ガイド、組み込み開発リファレンスを検索します。」
画像: /img/armsom-social-card.png
# Sige ファミリー ユーザーマニュアル  {#sige-family-user-manual}

Sige ユーザー マニュアルは、ユーザーが Sige 製品の基本的な使用法と、ArmSoM-Sige🚀 の使用を開始するために必要な準備を理解するのに役立ちます。

<details>
    <summary>
       Sige7/5/3/1の仕様比較
    </summary>

|        | Sige7  | Sige5 | Sige3 |Sige1 |
| --------- | ----- | --- |--- | --- | 
| SoCプロセス | 8nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz および Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz および Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 @2GHz | Rockchip RK3528 <br/> Cortex-A53 x4 @2GHz | 
| GPU | ARM マリ-G610 MP4  | ARM マリ G52 MC3 GPU | アームマリ‑G52‑2EE | ARM マリ-450 GPU |
| NPU | 6TOPS@INT8(3 NPUコア)  | 6TOPS@INT8(2 NPUコア) | 1TOP@INT8 | - |
| RAM | 4GB/8GB/16GB/32GB 64ビット LPDDR4x | 4/8/16GB 32ビット LPDDR4x | 2/4GB 32ビット LPDDR4x |  2/4GB 32ビット LPDDR4x|
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| TFカード | Molex スロット、仕様バージョン 2.x/3.x/4.x(SDSC/SDHC/SDXC)| はい| はい |   はい|
| 出力 | 1x HDMI 2.1、8K@60fps をサポート <br/> 1x MIPI DSI 最大 4K@60fps <br/> 1x DP 1.4 〜 8K@30fps | 1x HDMI 2.1、4K@120fps をサポート <br/> 1x MIPI DSI、最大 2K@60fps <br/>  1x DP1.4、最大4K@120fps | 1x MIPI DSI 最大 2K@60fps <br/> 1x HDMI OUT2.0、4K@60fps をサポート |  1x HDMI OUT2.0b、4K@60fps をサポート|
| デコーダ |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264、H.265、VP9、AV1、AVS2など8K@30fpsor4K@120fpsまで| 4KP60 H.265/H.264/VP9  |  H.265、H.264、AVS2 4K@60fps|
| エンコーダ | 8K@30fps H.265 / H.264| H.264 および H.265 から 4K@60fps| 1080P60 H.264/H.265 | H.264 および H.265 to1080@60fps|
| Wi-Fi | AP6275P Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax、2T2R MIMO (RSDB 付き) | SYN43752 Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax、2T2R MIMO (RSDB 付き) |   SYN43752 Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax、2T2R MIMO (RSDB 付き) | SYN43752 Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax、2T2R MIMO (RSDB 付き)|
| PCIE | PCIe 3.0 4 レーン <br/> M.2 キー M 2280 NVMe SSD 対応 | PCIe 2.1 1 レーン <br/> M.2 キー M 2280 NVMe SSD 対応 | PCIe 3.0 2 レーン <br/> M.2 キー M 2280 NVMe SSD 対応 |  - |
| イーサネット | 2x 2.5G イーサネット |   2x ギガビット イーサネット| ギガビット イーサネット & 2.5G イーサネット| ギガビット イーサネット & 2.5G イーサネット|
| USB ホスト | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C | 1x USB-C 電源ジャック & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C 電源ジャック & 1x USB Type-C 3.0（DP1.4/OTG）| 1x USB-C 電源ジャック & 1x USB3.0 OTG |  1x USB-C 電源ジャック & 1x USB2.0 OTG|
| MIPI CSI/DSI | 2x 4 レーン MIPI CSI <br/> 1x 4 レーン MIPI DSI | 2x 4 レーン MIPI CSI <br/> 1x 4 レーン MIPI DSI | 1x 4 レーン MIPI CSI <br/> 1x 4 レーン MIPI DSI  |   -|
| 40-PIN ヘッダー| はい | はい | はい | はい |
| LED | 2x LED | 2x LED |2x LED |  2x LED|
|基板寸法| 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

<!-- ## Comparison of Sige7/5 and RPI5 Specifications
|        | Sige7  | Sige5 | Raspberry Pi5 |
| --------- | ----- | --- |--- | 
| SoC Process | 8nm | 8nm | 16nm |
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz and Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz and Cortex-A53 x4 @1.8GHz  | BCM2712 Cortex-A76x4 @2.4GHz |
| GPU | ARM Mali-G610 MP4  | ARM Mali G52 MC3 GPU |VideoCore VII GPU @ 800 MHz| 
| NPU | 6TOPS@INT8(3 NPU core)  | 6TOPS@INT8(2 NPU core) | - |
| RAM | 4GB/8GB/16GB/32GB 64-bit LPDDR4x | 4/8/16GB 32-bit LPDDR4x | 1/2/4/8 GB LPDDR4X-4267 SDRAM |
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC | - | 
| TF Card | Molex Slot, Spec Version 2.x/3.x/4.x(SDSC/SDHC/SDXC)| Yes| Yes|
| Output | 1x HDMI 2.1, supports 8K@60fps <br/> 1x MIPI DSI up to 4K@60fps <br/> 1x DP 1.4 up to 8K@30fps | 1x HDMI 2.1, supports 4K@120fps <br/> 1x MIPI DSI, up to 2K@60fps <br/>  1x DP1.4, up to 4K@120fps | Dual 4kp60 HDMI display output|
| Decoder |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 and AVS2 etc. up to 8K@30fps or4K@120fps| 4kp60 HEVC decoder|
| Encoder | 8K@30fps H.265 / H.264| H.264 and H.265 up to 4K@60fps| - |
| Wi-Fi | AP6275P Wi-Fi 6 Module <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO with RSDB | SYN43752 Wi-Fi 6 Module <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO with RSDB | Dual-band 802.11ac Wi-Fi 5|
| PCIE | PCIe 3.0 4-lanes <br/> M.2 Key M 2280 NVMe SSD Supported | - | 
| Ethernet | 2x 2.5G Ethernet | 2x Gigabit Ethernet| Gigabit Ethernet|
| USB Host | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 2× USB 3.0 (capable of simultaneous full throughput) <br/> 2× USB 2.0 |
| USB-C | 1x USB-C Power jack & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C Power jack & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C Power jack | 
| MIPI CSI/DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | Dual 4-lane MIPI CSI/DSI transceivers |
| 40-PIN Header| yes | yes | yes | 
| LEDs | 2x LEDs | 2x LEDs | - | 2x LEDs|
|Board Dimensions| 92mm × 62mm | 92mm × 62mm | 85.0 x 56.0 mm |  -->

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">はじめに</a><a href="#doc-section-2">画像の書き込み</a><a href="#doc-section-3">インターフェースの使用法</a><a href="#doc-section-4">CPU/GPU/NPU/DDR</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## はじめに {#getting-started}

ArmSoM-Sige 製品を使用する前に、以下のものを準備してください。

### 必要なツール {#tools-required}
* 電源
* システムのインストール (1 つ選択):
  * オンボード eMMC ブート
    * USB TypeC ポートから Sige シリーズに画像を書き込むための Type-C ケーブル。Sige シリーズと PC を接続するには Type-C データ ケーブルが必要です。
  * microSDカード/TFカードブート
    * MicroSD カード/TF カード、クラス 10 以上、少なくとも 8GB SDHC とカード リーダーを搭載
    * 次の高速 TF カードは、ArmSoM チームによってテストおよび検証されています。
      * SanDisk 32GB TF (MicroSD) (開発者に推奨)
      * SanDisk 32GB TF (MicroSD) ドライブレコーダー＆セキュリティ監視専用ストレージカード (長期稼働に推奨)
      * サンディスク TF 8G クラス 10 microSD
      * サンディスク TF 128G クラス 10 microSD XC TF 128G 48MB/S

Sige は、デスクトップを備えた対話型コンピュータとして、またはネットワーク経由でのみアクセス可能なヘッドレス コンピュータとして構成できます。 Sige をヘッドレス コンピュータとして設定するには、OS の初期インストール時にホスト名、ユーザー アカウント、ネットワーク接続、および SSH を設定します。 Sige を直接使用する場合は、次の追加アクセサリが必要です。

**オプションのアクセサリ**
* キーボードとマウス
* HDMI モニターとHDMI ケーブル
* イーサネットケーブル
* カメラモジュール
  * 推奨: [カメラモジュール1](./armsom-camera-module1) モジュール。
* LCDディスプレイ
  * 推奨: [ディスプレイ 10 HD](./armsom-display-10-hd).
* オーディオ ケーブル、0.8mm 垂直ソケット。
* RTC バッテリー、0.8mm 垂直ソケット。
* ファン、0.8mm 垂直ソケット。

### 電源 {#power-supply}

以下の表は、ArmSoM-Sige シリーズに電力を供給するために必要な電力仕様を示しています。正しい電力モードを提供する高品質の電源を使用できます。

| モデル    | 推奨電力（電圧/電流） | パワーモード |
| -------- | ---------------------------------- | ---------- |
| Sige7    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige5    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige3    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige1    | 5V/2.5A, 12V/2A                    | 非PD     |

電源を「DCIN」というラベルの付いたポートに挿入します。必ず正しいポートを使用してください。

<span id="doc-section-2" className="armsom-section-anchor" />

## 画像の書き込み {#image-flashing}

<div class="cards">
    <a href="./getting-start/flash-img" class="card-link">
        <div class="card">
            <div class="icon">
                <i>🎇</i>
            </div>
            <div class="content">
                <h2>フラッシュ システム イメージ</h2>
            </div>
        </div>
    </a>
</div>

<span id="doc-section-3" className="armsom-section-anchor" />

## インターフェースの使用法 {#interface-usage}

ArmSoM-Sige 製品を初めて使用する場合は、以下の内容をよりよく理解するために、各製品のハードウェア インターフェイスに慣れてください。

| ハードウェアインターフェース | [Sige7](./armsom-sige7#hardware-interface) | [Sige5](./armsom-sige5#hardware-interface) | [Sige1](./armsom-sige1#hardware-interface) |
| ------------------ | ------------------------------------------ | ----------------------------------------- | ----------------------------------------- |

### デバッグシリアルポート {#debug-serial-port}

USB を次のように TTL シリアル ケーブルに接続します。

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)

<div className="armsom-image-caption">armsom-sige7-デバッグ</div>


| Sige7/5/3/1       | 接続 | シリアルモジュール |
| ----------------- | ---------- | ------------- |
| **GND** (ピン6)   | --->       | GND           |
| **TX** (ピン8)    | --->       | RX            |
| **RX** (ピン10)   | --->       | TX            |

### イーサネットポート {#ethernet-port}

1. まず、ネットワーク ケーブルの一端を ArmSoM-SigeX のイーサネット ポートに接続し、もう一端をルーターに接続します。ネットワークが機能していることを確認してください。
2. システムの起動後、追加の設定を行わなくても、DHCP 経由で IP アドレスがイーサネット ポートに自動的に割り当てられます。
3. ArmSoM-SigeX Linux システムの IP アドレスを確認するには、次のコマンドを使用します。

```bash
armsom@armsom-sige7:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: enP4p65s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c6:9c:b0:7e:2b:1f brd ff:ff:ff:ff:ff:ff permaddr aa:a6:84:1b:0d:21
    inet 192.168.10.54/24 brd 192.168.10.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 86221sec preferred_lft 86221sec
    inet6 fe80::5bb0:d96f:926d:b334/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
3: enP2p33s0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether be:ed:22:01:47:d9 brd ff:ff:ff:ff:ff:ff permaddr a2:fb:fa:79:de:fb
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state DORMANT group default qlen 1000
    link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
```

ArmSoM-SigeX 起動後に IP アドレスを確認するには 3 つの方法があります。

- HDMI モニターを接続し、システムにログインし、ターミナル コマンドを使用します。 `ip a` IP アドレスを表示します。
- を使用します。 [デバッグシリアルポート](#debug-serial-port) ターミナルを入力して、 `ip a` IPアドレスを確認するコマンドです。
- デバッグ シリアル ポートも HDMI モニターも利用できない場合は、ルーターの管理インターフェイスを通じて ArmSoM-SigeX イーサネット ポートの IP アドレスを確認できます。ただし、この方法ではArmSoM-SigeX IP アドレスが表示されない場合があります。表示されない場合は、次のトラブルシューティング手順を試してください。
  - Linux システムが正常に起動したかどうかを確認してください。 ArmSoM-SigeX の緑色のライトが点灯している場合は、通常、システムが正しく起動していることを意味します。赤色のライトのみが点灯している場合、システムは正しく起動していません。
  - ネットワーク ケーブルがしっかりと接続されていることを確認するか、別のケーブルを試してください。
  - 別のルーターを使用してみてください。ルーターに関する一般的な問題には、IP アドレスを割り当てることができない、または IP アドレスを正しく割り当ててもルーターのインターフェイスに表示されないなどがあります。
  - 代替ルーターがない場合は、HDMI モニターまたはデバッグ シリアル ポートを使用して IP アドレスを確認します。

:::tip

DHCP が IP アドレスをArmSoM-SigeX に自動的に割り当てるには、追加の設定は必要ないことに注意してください。

:::

4. を使用します。 `ping` ネットワーク接続を確認するツール。

ネットワーク接続をテストするコマンドを以下に示します。停止することができます `ping` Ctrl+C ショートカットを使用してコマンドを実行します。

```bash
armsom@armsom-sige7:~$ ping www.baidu.com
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

ArmSoM-Sige シリーズ製品にはオンボード WIFI モジュールが付属しているため、外部ネットワーク デバイスは必要ありません。彼らは、 [標準4世代アンテナ](https://www.armsom.org/product-page/sige7-metal-shell).

**サーバーイメージのコマンドライン経由でWIFIに接続する**

1. まず、次のいずれかの方法を使用して、Linux システムにログインします。
   - ArmSoM-SigeX がネットワーク ケーブルに接続されている場合、SSH 経由でリモート ログインできます。
   - ArmSoM-SigeX がデバッグシリアルポート経由で接続されている場合は、シリアル端末を使用して Linux システムにログインします。
   - ArmSoM-SigeX が HDMI モニターに接続されている場合、HDMI ディスプレイ経由で Linux システムにログインできます。

2. を使用します。 `nmcli dev wifi` 利用可能な WIFI ホットスポットをスキャンするコマンド:

   ```bash
   # 1. Enable WIFI
   armsom@armsom-sige:/# nmcli r wifi on
   # 2. Scan for WIFI
   armsom@armsom-sige:/# nmcli dev wifi
   # 3. Connect to a WIFI network
   armsom@armsom-sige:/# nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![wifi-nmcli-scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. を使用します。 `nmcli` スキャンされた WIFI に接続するコマンド:

   - 交換する `wifi_name` 接続したいWIFIホットスポットの名前を入力します。
   - 交換する `wifi_password` WIFIホットスポットのパスワードを入力します。

   ```bash
   armsom@armsom-sige7:~$ nmcli dev wifi connect "ydtx_5G" password "ydtx123456"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. を使用します。 `ip addr show wlan0` WIFI IP アドレスを表示するコマンド:

   ```bash
   armsom@armsom-sige7:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. を使用します。 `ping` WIFI ネットワーク接続をテストするコマンド。中断できます `ping` Ctrl+C ショートカットを使用したコマンド:

   ```bash
   armsom@armsom-sige7:~$ ping www.baidu.com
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

**サーバーイメージ上のGUI経由でWIFIに接続する**

1. 次のいずれかの方法を使用して、Linux システムにログインします。
   - 開発ボードがネットワーク ケーブルに接続されている場合は、SSH 経由でリモート ログインできます。
   - 開発ボードがデバッグ シリアル ポート経由で接続されている場合は、シリアル ターミナルを使用して Linux システムにログインします (minicom はグラフィカル インターフェイスを表示できないため、シリアル ソフトウェアには MobaXterm を使用します)。
   - 開発ボードが HDMI モニターに接続されている場合は、HDMI ディスプレイを介して Linux システムにログインします。

2. を入力してください `nmtui` 端末でコマンドを実行して、WIFI 接続インターフェイスを開きます。

   ![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom-sige7:~$ nmtui
   ```

3. 「接続をアクティブにする」を選択し、Enter キーを押します。

   ![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. 接続するWIFIホットスポットを選択し、パスワードを入力します。接続が成功すると、接続された WIFI 名の横にアスタリスク「*」が表示されます。

   ![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

5. を使用します。 `ip addr show wlan0` WIFI IP アドレスを表示するコマンド:

   ```bash
   armsom@armsom-sige7:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. を使用します。 `ping` WIFI ネットワーク接続をテストするコマンド。中断できます `ping` Ctrl+C ショートカットを使用したコマンド:

   ```bash
   armsom@armsom-sige7:~$ ping www.baidu.com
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

**デスクトップイメージのテスト方法**

1. デスクトップのネットワーク構成アイコンをクリックします (WIFI のテスト中はネットワーク ケーブルを接続しないように注意してください)。
2. WIFI に接続した後、ブラウザを開いてインターネットにアクセスできるかどうかを確認します。

   ![wifi-desktop-set](/img/general-tutorial/wifi-desktop-set.png)

**ネットワーク設定**
<div class="cards">
<a href="./getting-start/startup/#3-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>ログイン方法</h2>
            <p>シリアルポートアクセス、SSHアクセス</p>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#56-static-network-configuration" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🌐</i>
        </div>
        <div class="content">
            <h2>静的IPアドレスを設定する</h2>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#57-create-wifi-hotspot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>WIFIホットスポット</h2>
        </div>
    </div>
</a>
</div>

### BT   {#bt}

```
# 1. Activate bluetooth  
armsom@armsom-sige7:/# service bluetooth start
# 2. Enter to bluetoothctl
armsom@armsom-sige7:/# bluetoothctl
# 3. Input the below commands to connect
armsom@armsom-sige7:/# power on
armsom@armsom-sige7:/# agent on
armsom@armsom-sige7:/# default-agent
armsom@armsom-sige7:/# scan on
armsom@armsom-sige7:/# pair yourDeviceMAC
```
### HDMI {#hdmi}

| モデル | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| 解像度 | 8Kp60 | 4Kp120 | 4Kp60 | 4Kp60 |

1. HDMI ケーブルを使用して、ArmSoM-Sige をHDMI ディスプレイに接続します。
2. Linux システムを起動した後、HDMI ディスプレイに画像が表示される場合、HDMI インターフェイスは正しく機能しています。

:::tip

多くのラップトップは、HDMI ポートを備えていますが、通常は HDMI 出力のみを備え、HDMI 入力をサポートしていないことに注意してください。これは、ラップトップの画面に別のデバイスからの HDMI 出力を表示できないことを意味します。開発ボードの HDMI をラップトップの HDMI ポートに接続する前に、ラップトップが HDMI の機能をサポートしていることを確認してください。ディスプレイが表示されない場合は、まずシステムがデスクトップ バージョンであるかどうかを確認してください。サーバーのバージョンでは端末のみが表示される場合があります。

:::

#### HDMI ～ VGA ディスプレイテスト {#hdmi-to-vga-display-test}
1. 必要な付属品:
- HDMI→VGAコンバータ
- VGA ケーブルと VGA ポート付きディスプレイ

2. HDMI から VGA ディスプレイへのテストを以下に示します。

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

HDMI から VGA への変換を使用する場合、ArmSoM-Sige 製品またはLinux システムに追加の構成は必要ありません。問題が発生した場合は、HDMI - VGA コンバーター、VGA ケーブル、ディスプレイに問題がないか確認してください。

:::
### USB {#usb}

| モデル | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| USB | 1x Type-C 3.0、1x USB3.0、1x USB2.0 | 1x Type-C 3.0、1x USB3.0、1x USB2.0 | 1x Type-C 3.0、1x USB3.0、1x USB2.0 | 2x USB2.0 |

:::info
情報
USB インターフェイスは、USB ハブを使用して拡張できます。

:::

#### USB マウスまたはキーボードのテスト {#testing-usb-mouse-or-keyboard}
1. USB キーボードを ArmSoM-Sige 製品の USB ポートに挿入します。
2. ArmSoM-Sige 製品をHDMI ディスプレイに接続します。
3. マウスまたはキーボードがシステムを正常に動作させる場合、USB インターフェイスは正しく動作しています (マウスはシステムのデスクトップ バージョンでのみ動作します)。

#### USB ストレージデバイスのテスト {#testing-usb-storage-device}
1. USB フラッシュ ドライブまたは USB 外付けハード ドライブを ArmSoM-Sige 製品の USB ポートに挿入します。
2. 次のコマンドを実行します。見たら `sdX` 出力に、USB ドライブが正常に認識されました。
```
armsom@armsom-sige7:/# cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. を使用します。 `mount` USB ドライブをマウントするコマンド `/mnt` そして、USB ドライブ上のファイルを表示します。
```
armsom@armsom-sige7:/# sudo mount /dev/sda1 /test/
```
4. 取り付け後は、 `df -h` USB ドライブの容量使用状況とマウント ポイントを確認するコマンド:
```
armsom@armsom-sige7:/test# df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

#### USB カメラ {#usb-camera}

1. UVC プロトコルをサポートするUSB カメラを準備し、ArmSoM-Sige 製品のUSB ポートに接続します。

2. `v4l2-ctl --list-devices` で USB カメラのキャプチャ用デバイスノードを確認します。この例では `/dev/video40` を使用します。
```
armsom@armsom-sige7:/# v4l2-ctl --list-devices
Logitech HD Webcam C93 (usb-xhci-hcd.5.auto-1):
        /dev/video40
        /dev/video41
        /dev/media4
```

3. デスクトップ環境では、Cheese/guvcview で USB カメラを直接開けます。使い方は [ArmSoM カメラアプリケーション](../Advanced%20Manual/2.armsom-camera.md) を参照してください。

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-cam</div>

写真をキャプチャするには:
```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! jpegenc ! multifilesink location=/home/armsom/test.jpg;
```

ビデオを録画するには:
```bash
gst-launch-1.0 v4l2src num-buffers=512 device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw, format=NV12, width=1920, height=1080, framerate=30/1 ! tee name=t ! queue ! mpph264enc ! queue ! h264parse ! mpegtsmux ! filesink location=/home/armsom/test.mp4
```

ArmSoM デスクトップイメージを実行する Sige5 のグラフィカルセッションでは、1080p30 の MJPEG に対応した USB カメラをハードウェアデコードでプレビューできます。`/dev/video40` は実際のキャプチャ用デバイスノードに置き換えてください。
```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>


### M.2 キー M {#m2-key-m}

ArmSoM-Sige7/5/3 は、M.2 Key M コネクタを提供します。

- 製品の背面には M.2 Key M コネクタが付いています。このボードには、M.2 2280 NVMe SSD を導入するための標準 M.2 2280 取り付け穴が含まれています。  
  **<font color='red'>注: この M.2 インターフェイスは、M.2 SATA SSD をサポートしません。</font>**

```
armsom@armsom-sige:/# mkdir temp
armsom@armsom-sige:/# mount /dev/nvme0n1 temp
```

### オーディオ {#audio}

システム内のサウンド カードを表示します。  

```bash 
armsom@armsom-sige:/# aplay -l  
**** List of PLAYBACK Hardware Devices ****  
card 0: rockchipdp0 [rockchip,dp0], device 0: rockchip,dp0 spdif-hifi-0 [rockchip,dp0 spdif-hifi-0]  
 Subdevices: 1/1  
 Subdevice #0: subdevice #0  
card 1: rockchipes8316 [rockchip-es8316], device 0: fe470000.i2s-ES8316 HiFi es8316.7-0011-0 [fe470000.i2s-ES8316 HiFi es8316.7-0011-0]  
  Subdevices: 1/1  
  Subdevice #0: subdevice #0  
card 2: rockchiphdmi0 [rockchip-hdmi0], device 0: rockchip-hdmi0 i2s-hifi-0 [rockchip-hdmi0 i2s-hifi-0]  
  Subdevices: 1/1  
  Subdevice #0: subdevice #0
```

### FAN {#fan}

Sige 製品には、0.8mm コネクタを使用した 5V ファンが装備されています。

ファンは現在、次の 5 つのデフォルト状態で動作します。

| 温度範囲 | 州 | PWM 速度 |
| ----------------- | ----- | --------- |
| 50°C未満    | 0     | 0         |
| 50°C - 55°C       | 1     | 50        |
| 55°C - 60°C       | 2     | 100       |
| 60°C - 65°C       | 3     | 150       |
| 65°C - 70°C       | 4     | 200       |
| 70°C以上        | 5     | 250       |

```
// Check current fan speed
armsom@armsom-sige:/# cat /sys/class/hwmon/hwmon9/pwm1
```

### 40 PIN   {#40-pin}

Sige 製品は、市場のほとんどのセンサーと互換性のある 40-PIN GPIO ヘッダーを提供します。   

#### 配線 - armbian の説明書 {#wiring-armbian-instructions}

からwiringOPコードをダウンロードします [配線アームビアン](https://github.com/ArmSoM/wiring-armbian).

- の出力をテストします。 `gpio readall` 以下に示すようなコマンド:

:::note

以下は、WiringOP からの過去の Sige7 出力であり、現在のボードの配線リファレンスではありません。ピン 13/15 の古いマッピングは、V1.1 の回路図とは異なります: 13=GPIO3_C0 (112)、15=GPIO3_B7 (111)。製品のピン定義に従い、インストールされている WiringOP ボードのマッピングを確認します。これらの例の番号を他の Sige モデルで再利用しないでください。

:::

```
 +------+-----+----------+--------+---+  ArmSoM-Sige7(BPI-M7) +---+--------+----------+-----+------+  
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |  
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+  
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |  
 |  139 |   0 |    SDA.7 |     IN | 1 |  3 || 4  |   |        | 5V       |     |      |  
 |  138 |   1 |    SCL.7 |     IN | 1 |  5 || 6  |   |        | GND      |     |      |  
 |  115 |   2 |    PWM15 |    OUT | 0 |  7 || 8  | 1 | ALT10  | GPIO0_B5 | 3   | 13   |  
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | GPIO0_B6 | 4   | 14   |  
 |  113 |   5 | GPIO3_C1 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO3_B5 | 6   | 109  |  
 |  111 |   7 | GPIO3_B7 |     IN | 0 | 13 || 14 |   |        | GND      |     |      |  
 |  112 |   8 | GPIO3_C0 |     IN | 0 | 15 || 16 | 0 | IN     | GPIO3_A4 | 9   | 100  |  
 |      |     |     3.3V |        |   | 17 || 18 | 1 | IN     | GPIO4_C4 | 10  | 148  |  
 |   42 |  11 | SPI0_TXD |     IN | 1 | 19 || 20 |   |        | GND      |     |      |  
 |   41 |  12 | SPI0_RXD |     IN | 1 | 21 || 22 |   |        | SARADC_IN4 |     |      |  
 |   43 |  14 | SPI0_CLK |     IN | 1 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 44   |  
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 45   |  
 |  150 |  17 | GPIO4_C6 |     IN | 1 | 27 || 28 | 0 | OUT    | GPIO4_C5 | 18  | 149  |  
 |   63 |  19 | GPIO1_D7 |     IN | 1 | 29 || 30 |   |        | GND      |     |      |  
 |   47 |  20 | GPIO1_B7 |     IN | 1 | 31 || 32 | 0 | IN     | GPIO3_C2 | 21  | 114  |  
 |  103 |  22 | GPIO3_A7 |     IN | 1 | 33 || 34 |   |        | GND      |     |      |  
 |  110 |  23 | GPIO3_B6 |     IN | 0 | 35 || 36 | 0 | IN     | GPIO3_B1 | 24  | 105  |  
 |    0 |  25 | GPIO0_A0 |     IN | 1 | 37 || 38 | 0 | IN     | GPIO3_B2 | 26  | 106  |  
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | GPIO3_B3 | 27  | 107  |  
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+  
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |  
 +------+-----+----------+--------+---+  ArmSoM-Sige7(BPI-M7) +---+--------+----------+-----+------+  
```

- GPIO ピンを出力モードに設定します。 3 番目のパラメーターには、ピンに対応する wPi 番号が必要です。

```
root@armsom-sige7:~/wiring-armbian# gpio mode 2 out
```

- GPIO 端子を Low レベル出力に設定します。設定後、マルチメーターを使用してピンの電圧を測定できます。 0V と表示されていれば、低レベルが正常に設定されています。

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 0
```

- GPIO端子をHighレベル出力に設定します。設定後、マルチメーターを使用してピンの電圧を測定できます。 3.3V と表示されていれば、高レベルが正常に設定されています。

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 1
```

- 他のピンの設定方法も同様です。 wPi 番号を対応するピンの番号に変更するだけです。

### RGB LED {#rgb-led}

Sige は、緑色 LED と赤色 LED の 2 つのユーザー インジケータ LED を備えています。 

- ユーザーの緑色の LED  
  デフォルトでは、実行中のカーネルを常に示します。   

- ユーザー赤色LED
  デフォルトではオフですが、ユーザーが制御できます。  

ユーザーはコマンドで制御できます。   

```  
armsom@armsom-sige:/# sudo su  
armsom@armsom-sige:/# echo timer > /sys/class/leds/red/trigger  
armsom@armsom-sige:/# echo activity > /sys/class/leds/red/trigger
```

### RTC   {#rtc}

- サイゲの特徴は、 **hym8563** RTCチップ。  
- まず、2 ピン ヘッダーを使用して RTC バッテリーを挿入し、RTC IC に電力を供給します。
- RTC バッテリーを RTC コネクタに保持し、作成された rtc hym8563 デバイスを確認する必要があることに注意してください。 

```bash 
armsom@armsom-sige:/# dmesg | grep rtc  
[ 6.407133] rtc-hym8563 6-0051: rtc information is valid  
[ 6.412731] rtc-hym8563 6-0051: registered as rtc0  
[ 6.413779] rtc-hym8563 6-0051: setting system clock to 2022-06-22T01:22:26 UTC (1655860946)  
```

- rtc0 を見つけて、次のコマンドを使用してシステム時刻を設定し、rtc0 に同期します。  

```bash
armsom@armsom-sige7:/# hwclock -r  
2023-11-03 10:32:40.461910+00:00  
armsom@armsom-sige7:/# date  
Fri 3rd Nov 10:33:12 UTC 2023
armsom@armsom-sige7:/# hwclock -w  
armsom@armsom-sige7:/# hwclock -r  
armsom@armsom-sige7:/# poweroff  
```

- RTC バッテリーを 10+ 分間オフにし、バッテリーを再度挿入して Sige7 を起動し、RTC がシステム クロックと同期しているかどうかを確認します。   

```bash
armsom@armsom-sige7:/# hwclock -r  
2023-11-03 10:35:40.461910+00:00  
armsom@armsom-sige7:/# date
Fri 3rd Nov 10:36:01 UTC 2023
```

### MIPI CSI {#mipi-csi}
#### ArmSoM カメラモジュール 1 の使用 {#using-armsom-camera-module1}

カメラが使用するのは、 [カメラモジュール1](./armsom-camera-module1)。カメラモジュールを接続して電源を入れると、ブートログを表示できます。

```bash
root@armsom-sige7:/# dmesg | grep ov13850
[    2.302905] ov13850 5-0010: driver version: 00.01.05
[    2.302944] ov13850 5-0010: Failed to get power-gpios, maybe no use
[    2.303067] ov13850 5-0010: supply avdd not found, using dummy regulator
[    2.303153] ov13850 5-0010: supply dovdd not found, using dummy regulator
[    2.303186] ov13850 5-0010: supply dvdd not found, using dummy regulator
[    2.303213] ov13850 5-0010: could not get default pinstate
[    2.303220] ov13850 5-0010: could not get sleep pinstate
[    2.308532] ov13850 5-0010: Detected OV00d850 sensor, REVISION 0xb2
[    2.332058] ov13850 5-0010: Consider updating driver ov13850 to match on endpoints
[    2.332084] rockchip-csi2-dphy csi2-dphy0: dphy0 matches m00_b_ov13850 5-0010:bus type 5
```

#### を使用して画像をキャプチャします `v4l2-ctl` {#capture-images-using-v4l2-ctl}

```bash
# MIPI-CSI1
v4l2-ctl -d /dev/video31 --set-selection=target=crop,top=0,left=0,width=2112,height=1568 --set-fmt-video=width=2112,height=1568,pixelformat=NV12 --stream-mmap=3 --stream-to=/nv12.bin --stream-count=1 --stream-poll
# MIPI-CSI0
v4l2-ctl -d /dev/video22 --set-selection=target=crop,top=0,left=0,width=2112,height=1568 --set-fmt-video=width=2112,height=1568,pixelformat=NV12 --stream-mmap=3 --stream-to=/nv12.bin --stream-count=1 --stream-poll
```

#### を使用してビデオを録画する `gst-launch-1.0` {#record-video-using-gst-launch-10}

```bash
# MIPI-CSI1
gst-launch-1.0 v4l2src device=/dev/video31 ! video/x-raw,format=NV12,width=2112,height=1568, framerate=30/1 ! xvimagesink
# MIPI-CSI0
gst-launch-1.0 v4l2src device=/dev/video22 ! video/x-raw,format=NV12,width=2112,height=1568, framerate=30/1 ! xvimagesink
gst-launch-1.0 v4l2src device=/dev/video0 ! video/x-raw,format=NV12,width=2112,height=1568, framerate=30/1 ! xvimagesink
```

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>


[ArmSoM カメラモジュール1](./armsom-camera-module1)
 
### MIPI DSI {#mipi-dsi}

ArmSoM-Sige7/5/3 は、最大4K@60Hz. の最大解像度をサポートします。

1. 下の図に示すようにケーブルを接続します。

![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)

<div className="armsom-image-caption">sige7-display-10-hd</div>


2. 10.1 インチ MIPI LCD 画面の設定

- デフォルトでは、Linux 画像では MIPI LCD 画面構成が有効になっていません。 MIPI LCD 画面を使用するには、手動で有効にする必要があります。

- 使用する `nano` を開くには `/boot/armbianEnv.txt` ファイル:

```bash
sudo nano /boot/armbianEnv.txt
```

- このファイルで、キーワード「overlays=」を検索または追加します。

```bash
// Choose according to your product
overlays=armsom-sige7-display-10hd // Sige7
overlays=armsom-sige5-display-10hd // Sige5
overlays=armsom-sige3-display-10hd // Sige3
```

ショートカット キー: Ctrl + S を保存するには Ctrl + X を終了します

編集後、デバイスを再起動してオーバーレイ設定を適用し、ディスプレイ 10 HD をサポートします。

<span id="doc-section-4" className="armsom-section-anchor" />

## CPU/GPU/NPU/DDR {#cpugpunpuddr}

次の例では、Sige7 を使用して、CPU、GPU、NPU、および DDR の固定周波数とパフォーマンス モードを設定する方法を示します。

### 固定周波数設定 {#fixed-frequency-settings}
#### CPU固定周波数 {#cpu-fixed-frequency}
ArmSoM ～ Sige7 CPU は、4 A55 コアと 4 A76 コアで構成され、3 つの別々のグループで管理されます。ノードは次のとおりです。

```
/sys/devices/system/cpu/cpufreq/policy0: (corresponding to 4 A55: CPU0-3)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

/sys/devices/system/cpu/cpufreq/policy4: (corresponding to 2 A76: CPU4-5)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

/sys/devices/system/cpu/cpufreq/policy6: (corresponding to 2 A76: CPU6-7)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

root@armsom-sige7:/ # cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies // Get current supported CPU frequencies
408000 600000 816000 1008000 1200000 1416000 1608000 1800000 2016000 2208000 2400000 
root@armsom-sige7:/ # cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors // Get CPU operating modes
conservative ondemand userspace powersave performance schedutil 
```

デフォルトは自動周波数スケーリング モードです: schedutil (復元するには、このモードに設定します)。

##### 手動固定周波数設定 {#manual-fixed-frequency-settings}
```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo userspace > /sys/devices/system/cpu/cpufreq/policy6/scaling_governor // Manual fixed frequency mode: userspace
root@armsom-sige7:/ # echo 2016000 > /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed // Set frequency to 2016000
root@armsom-sige7:/ # cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq // Verify if set successfully
2016000
```
他の 2 つの CPU グループも同様に、対応するノードを操作して設定できます。

#### GPUの固定周波数 {#gpu-fixed-frequency}
##### GPU ノードのパス {#gpu-node-path}
```
root@armsom-sige7:/ # ls /sys/class/devfreq/fb000000.gpu/    
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
root@armsom-sige7:/ # cat /sys/class/devfreq/fb000000.gpu/available_frequencies  // Get supported GPU frequencies
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000 200000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fb000000.gpu/available_governors // Get GPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
デフォルトは自動周波数スケーリング モードです: simple_ondemand (復元するには、このモードに設定します)。

##### 手動固定周波数設定 {#manual-fixed-frequency-settings-1}
```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo userspace > /sys/class/devfreq/fb000000.gpu/governor // Manual fixed frequency mode: userspace
root@armsom-sige7:/ # echo 1000000000 > /sys/class/devfreq/fb000000.gpu/userspace/set_freq // Set frequency to 1000000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fb000000.gpu/cur_freq  // Verify if set successfully
1000000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fb000000.gpu/load   // Check GPU load
28@300000000Hz
```

#### DDR固定周波数 {#ddr-fixed-frequency}
##### DDR ノードのパス {#ddr-node-path}
```
root@armsom-sige7:/ # ls /sys/class/devfreq/dmc/  
available_frequencies  cur_freq  downdifferential  load      min_freq  polling_interval  subsystem      target_freq  trans_stat  upthreshold
available_governors    device    governor          max_freq  name      power             system_status  timer        uevent
root@armsom-sige7:/ # cat /sys/class/devfreq/dmc/available_frequencies // Get supported DDR frequencies
528000000 1068000000 1560000000 2112000000
root@armsom-sige7:/ # cat /sys/class/devfreq/dmc/available_governors // Get DDR operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
デフォルトは自動周波数スケーリング モードです: dmc_ondemand (復元するには、このモードに設定します)。

##### 手動固定周波数設定  {#manual-fixed-frequency-settings-2}
```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo userspace > /sys/class/devfreq/dmc/governor // Manual fixed frequency mode: userspace
root@armsom-sige7:/ # echo 2112000000 > /sys/class/devfreq/dmc/userspace/set_freq  // Set frequency to 2112000000
root@armsom-sige7:/ # cat /sys/class/devfreq/dmc/cur_freq   // Verify if set successfully
2112000000
root@armsom-sige7:/ # cat /sys/class/devfreq/dmc/load  // Check DDR load
7@528000000Hz
```

#### NPU 固定周波数 {#npu-fixed-frequency}
##### NPU ノードのパス {#npu-node-path}
```
root@armsom-sige7:/ # ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat  userspace
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
root@armsom-sige7:/ # cat /sys/class/devfreq/fdab0000.npu/available_frequencies     // Get supported NPU frequencies       
200000000 300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fdab0000.npu/available_governors // Get NPU operating modes 
dmc_ondemand userspace powersave performance simple_ondemand
```
デフォルトは自動周波数スケーリング モードです: simple_ondemand (復元するには、このモードに設定します)。

##### 手動固定周波数設定  {#manual-fixed-frequency-settings-3}
```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo userspace > /sys/class/devfreq/fdab0000.npu/governor // Manual fixed frequency mode: userspace
root@armsom-sige7:/ # echo 1000000000 > /sys/class/devfreq/fdab0000.npu/userspace/set_freq // Set frequency to 1000000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fdab0000.npu/cur_freq  // Verify if set successfully
1000000000
root@armsom-sige7:/ # cat /sys/kernel/debug/rknpu/load // Check NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

### パフォーマンスモード {#performance-modes}

```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo performance > /sys/devices/system/cpu/cpufreq/policy6/scaling_governor
root@armsom-sige7:/ # echo performance > /sys/class/devfreq/fb000000.gpu/governor
root@armsom-sige7:/ # echo performance > /sys/class/devfreq/dmc/governor
root@armsom-sige7:/ # echo performance > /sys/class/devfreq/fdab0000.npu/governor
```
