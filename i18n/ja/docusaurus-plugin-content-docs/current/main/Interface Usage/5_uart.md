---
description: "UART の使用法に関する公式の ArmSoM 技術文書。製品仕様、構成手順、使用上のガイダンス、および組み込み開発リファレンスを検索します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "UART Usage"]
image: /img/armsom-social-card.png
sidebar_label: "5。 UART 使用方法"
slug: /interface-usage/uart
sidebar_position: 5
---
# 5。 UART 使用方法 {#5-uart-usage}
<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">5.1 UART の紹介</a><a href="#doc-section-2">5.2 UART 使用例</a><a href="#doc-section-3">5.3 コンソールのシリアルポート</a><a href="#doc-section-4">5.4 ボーレート設定</a><a href="#doc-section-5">5.5 DMA の使用</a><a href="#doc-section-6">5.6 ハードウェア フロー制御の使用</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 5.1 UART の紹介 {#51-introduction-to-uart}

Rockchip UART (ユニバーサル非同期レシーバー/トランスミッター) は、16550A シリアル ポート規格に基づいており、次の機能をサポートします。
- 5、6、7、8 データビットをサポートします。
- 1、1.5、2 ストップ ビットをサポートします。
- 奇数パリティおよび偶数パリティをサポートします(マークおよびスペースパリティはサポートされません)。
- 受信 FIFO と送信 FIFO をサポートします。通常は 32 バイトまたは 64 バイトです。
- 4M の最大ボー レートをサポートしますが、実際のボー レートはチップのクロック分割戦略によって異なります。
- 割り込み駆動送信モードとDMA送信モードをサポートします。
- RTS+CTSによるハードウェアフロー制御をサポートします。

<span id="doc-section-2" className="armsom-section-anchor" />

## 5.2 UART 使用例 {#52-uart-usage-example}
### 5.2.1 UART ピン {#521-uart-pins}
- ArmSoM ～ Sige7 を例にとると、通常の UARTs は 40 ピンヘッダーに統合されており、UART 機能用に多重化できます。
- 40 ピンヘッダーでの多重化に使用可能な UARTs: [Sige7 40PIN の定義](/ja/interface-usage/40pin#16-armsom-sige7)

| UART       | ピン    | UART       | ピン    | 機能     |
|------------|--------|------------|--------|--------------|
| UART2_TX_M0 | 8      | UART3_TX_M1 | 12     | 送信ピン |
| UART2_RX_M0 | 10     | UART3_RX_M1 | 35     | 受信ピン  |
| UART7_TX_M1 | 15     | UART4_TX_M2 | 23     | 送信ピン |
| UART7_RX_M1 | 11     | UART4_RX_M2 | 19     | 受信ピン  |
| UART7_TX_M2 | 26     | ----------- | ------ | 送信ピン |
| UART7_RX_M2 | 24     | ----------- | ------ | 受信ピン  |

### 5.2.2 UART 通信インターフェースの有効化 {#522-enabling-uart-communication-interface}

デフォルトでは、UART インターフェイスは無効になっているため、使用するには有効にする必要があります。

:::tip

デバッグ シリアル ポートはデフォルトで有効になっており、40 ピン ヘッダーのピン 8/10 で使用できます。

:::

Ubuntu/debian オペレーティング システムでは、/boot/uEnv/uEnv。 txt ファイルは、システム起動パラメータとデバイス ツリー プラグインを構成するために使用されます。このファイルを編集して UART デバイス ツリー オーバーレイを有効または無効にし、起動時に UART バスが適切にロードされるようにすることができます。

UART デバイス ツリー オーバーレイを確認または有効にするには、次の手順に従います。

- **デバイスツリーオーバーレイ構成の表示**

ファイルを開く:/boot/uEnv/uEnv を開きます。 txt ファイルをターミナル経由でダウンロードします。例:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

たとえば、有効にするには `uart3-m1`、追加 `rk3588-uart3-m1` 次のようにオーバーレイセクションに追加します。

```
#dtoverlay=/dtb/overlay/rk3588-armsom-uart2-m2.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-uart3-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-uart4-m2.dtbo

```

を削除します。 `#` dtoverlay の前、編集後に、ファイルを保存してエディターを終了し、システムを再起動して構成を有効にします。

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- Q: 電源を直接引いてシステムを再起動した場合、ファイルが更新されなかったり、オーバーレイ システムが起動に失敗したりする可能性はありますか?
- A: 突然電源を切ったり、強制的にシャットダウンしたりすると、ファイルがメモリ (RAM) からストレージ デバイス (ハード ドライブや SSD など) に適切に同期されなくなる危険性があります。これは、オペレーティング システムが通常、データをメモリにキャッシュし、定期的にディスクに書き込むために発生します。この問題を回避するには、シャットダウンする前に「sync」コマンドを実行し、電源を切るかシャットダウンする前にすべてのデータがディスクに書き込まれることを確認することをお勧めします。

:::

- **UART が有効になっていることを確認します**

再起動後、次のコマンドを実行して、UART が正しく動作しているかどうかを確認できます。

```bash
root@armsom:/home/armsom# ls /dev/tty*  # List terminal devices
// After configuring the serial port, the corresponding software nodes will be:
UART3:   /dev/ttyS3
UART4:   /dev/ttyS4
```

### 5.2.3 シリアルポートを使用してシステムをウェイクアップする {#523-using-serial-port-to-wake-up-the-system}
シリアル ポート ウェイクアップ機能は、システム スタンバイ中にシリアル ポートを開いたままにし、シリアル ポート割り込みをウェイクアップ ソースとして設定します。これを使用するには、次のパラメータをデバイス ツリー ソース (DTS) に追加する必要があります。

```bash
&uart1 {
    wakeup-source;
};
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 5.3 コンソールのシリアルポート {#53-console-serial-port}
- ArmSoM ～ Sige7 では、UART2 は、ユーザーが起動情報を表示したり毎日のデバッグを行うためのコンソール シリアル ポートとして使用されます。
### 5.3.1 ドライバー {#531-driver}

```bash
kernel/drivers/soc/rockchip/fiq_debugger/rk_fiq_debugger.c
```

### 5.3.2 DTS 構成 {#532-dts-configuration}
以来、 `fiq_debugger` と通常のシリアル ポートは相互に排他的です。 `fiq_debugger` ノードが有効になっている場合は、対応する通常の UART ノードを無効にする必要があります。

```bash
fiq_debugger: fiq-debugger {
    compatible = "rockchip,fiq-debugger";
    rockchip,serial-id = <2>;
    rockchip,wake-irq = <0>;
    /* If enabling uart uses irq instead of fiq */
    rockchip,irq-mode-enable = <1>;
    rockchip,baudrate = <1500000>;  /* Only 115200 and 1500000 */
    interrupts = <GIC_SPI 423 IRQ_TYPE_LEVEL_LOW>;
    pinctrl-names = "default";
    pinctrl-0 = <&uart2m0_xfer>;
    status = "okay";
};

&uart2 {
    status = "disabled";
};
```
いくつかのパラメータについて簡単に説明します。
- `rockchip,serial-id`: UART 番号が使用されています。シリアル ID を変更すると、 `fiq_debugger` 別の ttyFIQ デバイスとして。
- `rockchip,irq-mode-enable`: IRQ 割り込みを使用する場合は1、FIQ 割り込みを使用する場合は0 に設定します。
- `interrupts`: 補助割り込みの構成。通常はデフォルトのままでかまいません。

### 5.3.3 テスト {#533-testing}
UART のデバッグには、公式のテスト プログラムが利用できます。 `ts_uart.uart` (ネットワーク ドライブの 1 に保存されています。開発ツール -&gt; テスト ツール)、および 2 つのテスト ファイル `send_0x55` そして `send_00_ff`. 

テスト プログラムを開発ボード上のパスにプッシュします。

```bash
adb root
adb remount
adb push ts_uart.uart /data
adb push send_0x55 /data
adb push send_00_ff /data
```

テスト プログラムの実行権限を設定します。

```bash
sudo chmod +x /data/ts_uart.uart
```

プログラムのヘルプを表示するには、次のコマンドを使用します。

```bash
console:/ # ./data/ts_uart.uart
```
**テスト例:**
- データの送信:
```bash
ts_uart s init.rc 1500000 0 0 0 /dev/ttyS0
```
- ループバックモード:
```bash
ts_uart m init.rc 1500000 0 0 0 /dev/ttyS0
```

### 5.3.3.1 テスト送信 {#5331-testing-send}
次のコマンドを使用してファイルとともにデータを送信します `send_0x55` そして `send_00_ff` 送信するデータとして:

```bash
./data/ts_uart.uart s ./data/send_0x55 1500000 0 0 0 /dev/ttyS3
./data/ts_uart.uart s ./data/send_00_ff 1500000 0 0 0 /dev/ttyS3
```

PC に接続された USB から UART アダプターを使用して、シリアル ポート デバッグ ツールを使用して送信を検証できます。

### 5.3.3.2 テスト受信 {#5332-testing-receive}
データを受信するには、次のコマンドを使用します。 `receive_0x55` 受信したデータを保存するファイルとして:

```bash
./data/ts_uart.uart r ./data/receive_0x55 1500000 0 0 0 /dev/ttyS1
```

PC 側でシリアル デバッグ ツールを使用してデータを送信すると、プログラムが自動的に受信データを検証し、16 進数の ASCII 値で出力します。

### 5.3.3.3 内部ループバックテスト {#5333-internal-loop-back-test}
内部ループバック テストの場合は、次のコマンドを使用します。

```bash
./data/ts_uart.uart m ./data/send_00_ff 1500000 0 0 0 /dev/ttyS3
```

Ctrl+C を押してテストを停止し、ログをチェックして送信データと受信データを比較して一貫性を確認できます。

```bash
Sending data from file to port...
send:1172, receive:1172 total:1172 # Data matches, test successful
send:3441, receive:3537 total:3441 # Data mismatch, test failed
```

テストが失敗した場合は、シリアル ポート、または同じシリアル ポートを使用する別のプログラムに問題があることを示している可能性があります。次のコマンドを使用して、どのプログラムがシリアル ポートを使用しているかを確認できます。

```bash
lsof | grep ttyS3
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 5.4 ボーレート設定 {#54-baud-rate-configuration}

UART ボーレートは次のように計算されます。 

```
UART Baud Rate = Clock Source / Internal Divider / 16
```

クロック ソースが 24M クリスタルによって直接提供される場合、UART は内部分周器を使用して希望のボー レートを実現します。クロック ソースが PLL 分割を備えた CRU モジュールから取得される場合、UART ボー レートは通常、動作クロック ソースの 1/16 です。サポートされる実際のボー レートとデータ送信の安定性は、主に UART クロック分割戦略によって決まります。

Rockchip UART は、115200、460800、921600、1500000、3000000、4000000 などの一般的なボーレートの安定したサポートを保証します。特殊なボー レートの場合は、動作クロックの分周戦略の調整が必要になる場合があります。

<span id="doc-section-5" className="armsom-section-anchor" />

## 5.5 DMA の使用 {#55-using-dma}

UART の DMA 送信モードは、CPU の負荷を軽減するため、大量のデータを送信する場合により有利です。一般に、DMA は割り込みモードと比較して伝送速度を大幅に改善しません。これは、最新の CPU のパフォーマンスが高く、伝送のボトルネックが周辺機器レベルで発生する可能性が高いためです。さらに、DMA の開始には追加のリソースが必要であり、UART データは可変長であることが多いため、DMA 送信効率が低下する可能性があります。

したがって、通常はデフォルトの割り込み送信モードを使用することをお勧めします。 DMA が使用できない場合は、次のログが表示される場合があります。

```bash
failed to request DMA, use interrupt mode
```

DMA チャネルが制限されている場合は、次のログが表示される場合があります。

```bash
got rx dma channels only
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 5.6 ハードウェア フロー制御の使用 {#56-using-hardware-flow-control}

ハードウェア フロー制御を使用する場合は、UART ドライバーがハードウェア フロー制御機能を有効にし、CTS および RTS フロー制御ピンが DTS で正しく構成されていることを確認してください。高いボーレート (1.5M 以上) と大量のデータ量を使用するシナリオでは、ハードウェア フロー制御 (4 線式 UART) を使用することをお勧めします。
