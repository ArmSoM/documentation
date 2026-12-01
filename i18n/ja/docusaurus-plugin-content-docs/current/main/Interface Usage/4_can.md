---
description: "CAN の使用法に関する公式の ArmSoM 技術文書。製品仕様、構成手順、使用上のガイダンス、および組み込み開発リファレンスを検索します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "CAN Usage"]
image: /img/armsom-social-card.png
sidebar_label: "4。 CAN 使用方法"
sidebar_position: 4
---

# 4。 CAN 使用方法 {#4-can-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">4.1 CAN の紹介</a><a href="#doc-section-2">4.2 CANの使用例</a><a href="#doc-section-3">4.3 CAN 通信テスト</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 4.1 CAN の紹介 {#41-introduction-to-can}

CAN プロトコルは、自動車業界のニーズを満たすために、1980 年代にボッシュによって開発されました。時間が経つにつれ、他の分野でも広く採用されるようになりました。 CAN は、複数のデバイスがバス上で通信できるようにするメッセージベースの通信プロトコルです。各デバイス (ノード) はバスにメッセージを送信でき、すべてのデバイスがこれらのメッセージを受信できます。

**主な特徴:**
- **マルチマスター**: CAN は、すべてのノードが通信を開始できるマルチマスター バス システムです。
- **リアルタイム機能**: CAN プロトコルはリアルタイムなので、時間に敏感なアプリケーションに適しています。
- **フォールトトレランス**: CAN は強力なエラー検出と耐障害性を備えており、過酷な環境でも確実に機能します。
- **優先順位**: メッセージの優先度はメッセージ ID によって決まります。 ID が小さいほど優先度が高くなります。

<span id="doc-section-2" className="armsom-section-anchor" />

## 4.2 CANの使用例 {#42-example-of-using-can}

### 4.2.1 CAN ピン {#421-can-pins}

ArmSoM-Sige7 の例では、40 ピンヘッダー内のCAN の位置は次のとおりです。

[Sige7 40PIN ピン配列](/ja/interface-usage/40pin#16-armsom-sige7)

| インターフェース | ピン        | 機能           |
|-----------|------------|--------------------|
| CAN1_TX_M1 | 3          | CAN1_M1 データ送信ピン |
| CAN1_RX_M1 | 5          | CAN1_M1 データ受信ピン |
| CAN1_RX_M0 | 12         | CAN1_M0 データ送信ピン |
| CAN1_TX_M0 | 35         | CAN1_M0 データ受信ピン |

### 4.2.2 ハードウェア接続 {#422-hardware-connections}
CAN モジュール間の接続: **CAN_TX** に接続します **CAN_TX**、そして **CAN_RX** に接続します **CAN_RX**.

![can-real](/img/general-tutorial/interface-usage/can-real.png)

<div className="armsom-image-caption">缶リアル</div>


### 4.2.3 カーネル構成 {#423-kernel-configuration}

- **rockchip_linux_defconfig** 構成:
```bash
CONFIG_CAN=y
CONFIG_CAN_DEV=y
CONFIG_CAN_ROCKCHIP=y
CONFIG_CANFD_ROCKCHIP=y
```

- カーネル構成:
```bash
cd kernel
make ARCH=arm64 menuconfig
make savedefconfig
```

- 選択してください: 
  - **ネットワーキングのサポート** → **CAN バス サブシステムのサポート** (`*`)
  - **CAN デバイスドライバー** (`*`) → **Netlink をサポートするプラットフォーム CAN ドライバー** (`*`)

![can-config](/img/general-tutorial/interface-usage/can-config.png)

<div className="armsom-image-caption">構成可能</div>


### 4.2.4 DTS ノード構成 {#424-dts-node-configuration}

**主なパラメータ**:
- **割り込む**: 変換完了時に発生する割り込み信号です。
- **時計**: クロック プロパティはクロック スイッチの駆動に使用され、リセット プロパティはバスのリセットに使用されます。
- **ピンコントロール**：CAN関連の端子設定と機能の多重化を設定します。

```bash
/* can1 */
&can1 {
    compatible = "rockchip,can-2.0";
    reg = <0x0 0xfea60000 0x0 0x1000>;
    interrupts = <GIC_SPI 342 IRQ_TYPE_LEVEL_HIGH>;
    clocks = <&cru CLK_CAN1>, <&cru PCLK_CAN1>;
    clock-names = "baudclk", "apb_pclk";
    resets = <&cru SRST_CAN1>, <&cru SRST_P_CAN1>;
    reset-names = "can", "can-apb";
    tx-fifo-depth = <1>;
    rx-fifo-depth = <6>;
    status = "okay";
    assigned-clocks = <&cru CLK_CAN1>;
    assigned-clock-rates = <200000000>;
    pinctrl-names = "default";
    pinctrl-0 = <&can1m0_pins>;  // Configured according to the schematic
};
```

- `compatible = "rockchip,can-1.0"` CAN コントローラードライバーと一致させるために使用されます。
- `compatible = "rockchip,can-2.0"` CANFD コントローラ ドライバと一致させるために使用されます。
- `assigned-clock-rates` CAN クロック レートを設定するために使用されます。 CAN ビットレートが 3 Mbps 以下の場合、信号をより安定させるために、CAN クロックを 100 MHz に設定することをお勧めします。 3 Mbps より高いビットレートの場合は、200 MHz クロックで十分です。
- **ピンコントロール** 構成: 実際の基板レイアウトに従って、 `can_h` そして `can_l` CAN 機能用のピン。

### 4.2.5 CAN 通信インターフェースの有効化 {#425-enabling-can-communication-interface}

デフォルトでは、CAN インターフェースは無効になっており、使用するには有効にする必要があります。

Ubuntu/debian オペレーティング システムでは、/boot/uEnv/uEnv。 txt ファイルは、システム起動パラメータとデバイス ツリー プラグインを構成するために使用されます。このファイルを編集して、CAN デバイス ツリー オーバーレイを有効または無効にして、起動時に CAN バスが正しくロードされるようにすることができます。

**CAN 関連のデバイス ツリー オーバーレイを確認または有効にするには**、次の手順に従います。

**デバイスツリーオーバーレイ構成の表示**:
ファイルを開く:/boot/uEnv/uEnv を開きます。 txt ファイルをターミナル経由でダウンロードします。

有効にするには、 `rk3588-can1-m1`に、次の行を追加します (例として)。

```
dtoverlay=/dtb/overlay/rk3588-armsom-can1-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c0-m1.dtbo
```

を削除します。 `#` dtoverlay の前、編集後に、ファイルを保存してエディターを終了し、システムを再起動して構成を有効にします。

```bash
armsom@armsom:/boot$ sudo vi /boot/uEnv/uEnvarmsom-sige7.txt
cmdline="earlyprintk console=ttyFIQ0 console=tty1 consoleblank=0 loglevel=7 roott
wait rw rootfstype=ext4"

enable_uboot_overlays=1
#overlay_start

#40pin
#dtoverlay=/dtb/overlay/rk3588-armsom-can1-m0.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-can1-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c0-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c1-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c3-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c7-m3.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c8-m4.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm2-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm3-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm5-m2.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm6-m2.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm7-m3.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm8-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm12-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm13-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm13-m2.dtbo
```

上記の変更を実行した後、システムを再起動します
```
armsom@armsom:/boot$ sync
armsom@armsom:/boot$ sudo reboot
```

:::tip
- Q: 電源を直接引いてシステムを再起動した場合、ファイルが更新されなかったり、オーバーレイ システムが起動に失敗したりする可能性はありますか?
- A: 突然電源を切ったり、強制的にシャットダウンしたりすると、ファイルがメモリ (RAM) からストレージ デバイス (ハード ドライブや SSD など) に適切に同期されなくなる危険性があります。これは、オペレーティング システムが通常、データをメモリにキャッシュし、定期的にディスクに書き込むために発生します。この問題を回避するには、シャットダウンする前に「sync」コマンドを実行し、電源を切るかシャットダウンする前にすべてのデータがディスクに書き込まれることを確認することをお勧めします。

:::

<span id="doc-section-3" className="armsom-section-anchor" />

## 4.3 CAN 通信テスト {#43-can-communication-testing}

- **現在のネットワークデバイスを確認する**:
```bash
ifconfig -a
```

- **開始CAN**:
```bash
ip link set can0 down    # Disable CAN interface
ip link set can0 type can bitrate 500000   # Set bitrate to 500 Kbps
ip -details -statistics link show can0    # Show can0 details
ip link set can0 up      # Enable CAN interface
```

- **CAN メッセージを送信する**:
```bash
cansend can0 123#DEADBEEF            # Send (Standard Frame, Data Frame, ID: 123, Data: DEADBEEF)
cansend can0 123#R                   # Send (Standard Frame, Remote Frame, ID: 123)
cansend can0 00000123#12345678       # Send (Extended Frame, Data Frame, ID: 00000123, Data: DEADBEEF)
cansend can0 00000123#R              # Send (Extended Frame, Remote Frame, ID: 00000123)
```

- **CAN メッセージを受信する**:
```bash
candump can0       # Dump CAN messages from can0
```
