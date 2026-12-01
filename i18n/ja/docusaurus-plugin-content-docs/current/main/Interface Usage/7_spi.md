---
description: "SPI の使用法に関する公式の ArmSoM 技術文書。製品仕様、構成手順、使用上のガイダンス、および組み込み開発リファレンスを検索します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "SPI Usage"]
image: /img/armsom-social-card.png
sidebar_label: "7。 SPI 使用方法"
slug: /interface-usage/spi
sidebar_position: 7
---

# 7。 SPI 使用方法 {#7-spi-usage}

SPI (シリアル ペリフェラル インターフェイス) は、マイクロコントローラー (MCU) と外部デバイス間のデータ交換に使用される一般的な同期シリアル通信プロトコルです。これは、1980 年代初期に Motorola によって提案され、センサー、ディスプレイ、ストレージ デバイスなどのさまざまな組み込みシステムで広く使用されています。

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">7.1 SPI 通信動作原理</a><a href="#doc-section-2">7.2 SPI 使用例</a><a href="#doc-section-3">7.3 ループバックテスト</a><a href="#doc-section-4">7.4 よくある問題</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 7.1 SPI 通信動作原理 {#71-spi-communication-working-principle}

SPI プロトコルはマスター/スレーブ アーキテクチャを使用しており、1 つのマスター デバイスがデータ交換のために 1 つ以上のスレーブ デバイスを制御します。その動作原理には主に 4 本の信号線とタイミング制御が含まれます。

1. 信号線
- **MOSI (マスター アウト スレーブ イン)**: マスターデバイスからスレーブデバイスにデータを送信するために使用されるデータライン。
- **MISO (マスターインスレーブアウト)**: スレーブデバイスからマスターデバイスにデータを送信するために使用されるデータライン。
- **SCK (シリアルクロック)**: データ送信を同期するためにマスターデバイスによって生成されるクロック信号。
- **SS/CS (スレーブセレクト/チップセレクト)**: マスターデバイスが通信するスレーブデバイスを選択するために使用する回線。 SS ラインが Low の場合、特定のスレーブ デバイスが通信用に選択されていることを示します。

2. データ送信
- **同期送信**: データはクロック信号の制御の下で同期して送信されます。各クロック パルスは 1 ビットのデータを送信し、そのデータは MOSI または MISO ラインを介して送信されます。
- **全二重通信**: SPI は全二重通信プロトコルであり、マスター デバイスとスレーブ デバイスの両方が同時にデータを送受信できることを意味します。

3. クロックの極性と位相
- **クロック極性 (CPOL)**：クロックラインのレベル（ハイまたはロー）により、データ送信のタイミングが決まります。
- **クロック位相 (CPHA)**: データのサンプリング タイミング。通常はクロック パルスの立ち上がりエッジまたは立ち下がりエッジです。
- SPI は 4 つの異なるクロック構成 (CPOL と CPHA の組み合わせ) をサポートしており、さまざまなペリフェラルとの互換性が可能です。

<span id="doc-section-2" className="armsom-section-anchor" />

## 7.2 SPI 使用例 {#72-spi-usage-example}

### 7.2.1 SPI ピン {#721-spi-pins}

ArmSoM シリーズ ボードには、40 ピン ヘッダーに SPI ペリフェラルがあります。次の例では、Sige7 ボードを使用します。 [Sige7 40PIN ピン配列](https://docs.armsom.org/zh/armsom-sige7#%E5%BC%95%E8%84%9A%E5%AE%9A%E4%B9%89).

| SPI    | ピン         | 機能  | 
| -------- | ----------- | ----------- |
| SPI0_MOSI_M2 | 19            | マスターからスレーブへのデータライン。 |
| SPI0_MISO_M2 | 21            | スレーブからマスターへのデータライン。 |
| SPI0_CLK_M2  | 23            | マスターによって生成されるクロック信号。 |
| SPI0_CS0_M2 | 24            | 特定のスレーブデバイスを選択するために使用されます。 |
| SPI0_CS1_M2 | 26            | 特定のスレーブデバイスを選択するために使用されます。|

### 7.2.2 SPI 通信インターフェースの有効化 {#722-enabling-spi-communication-interface}

SPI インターフェイスはデフォルトでは無効になっており、使用するには有効にする必要があります。

Ubuntu/debian オペレーティング システムでは、/boot/uEnv/uEnv。 txt ファイルは、システム起動パラメータとデバイス ツリー プラグインを構成するために使用されます。このファイルを編集して、SPI デバイス ツリー プラグインを有効または無効にして、起動時に SPI バスが正しくロードされるようにすることができます。

SPI デバイス ツリー オーバーレイを確認または有効にするには、次の手順に従います。

- **デバイス ツリー オーバーレイ構成を確認する**

ファイルを開く:/boot/uEnv/uEnv を開きます。 txt ファイルをターミナル経由でダウンロードします。例:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

例として spi0 と spi1 をアクティブ化すると、次のように rk3588-armsom-spi1-m1-cs0-spidev を開きます。

```
dtoverlay=/dtb/overlay/rk3588-armsom-spi0-m2-cs0-cs1-spidev.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-spi1-m1-cs0-spidev.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-uart2-m0.dtbo
```

を削除します。 `#` dtoverlay の前、編集後に、ファイルを保存してエディターを終了し、システムを再起動して構成を有効にします。

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- **Q: 突然電源が切れた場合、ファイルが保存されないままになったり、オーバーレイ システムが起動できなくなったりする可能性がありますか?**
- **A:** 電源が突然オフになったり、システムが強制的にシャットダウンされたりすると、メモリ (RAM) からストレージ デバイス (ハード ドライブや SSD など) へのファイルの同期が行われない可能性があります。これは、オペレーティング システムが通常、データをメモリにキャッシュし、定期的にディスクに書き込むために発生します。この問題を防ぐには、シャットダウンする前に「sync」コマンドを実行して、電源を切る前にすべてのデータがディスクに書き込まれることを確認することをお勧めします。

:::

- **SPI が有効になっていることを確認します**

SPI デバイス ツリー プラグインを有効にした後、ボードを再起動し、SPI デバイス ファイルを使用して、SPI ドライバーが正常にロードされたかどうかを確認します。

```bash
armsom@armsom-sige5:~$ ls /dev/spi*
/dev/spidev4.1
```
SPI_0に対応するデバイスファイルはspidev0.0とspidev0.1です。 spidev0.0 と spidev0.1 の違いはチップ選択信号にあります。 spidev0.0はCS0を使用し、spidev0.1はCS1を使用し、spidev1のノードは/dev/spidev1.0です。

<span id="doc-section-3" className="armsom-section-anchor" />

## 7.3 ループバックテスト {#73-loopback-test}

ioctl の関連パラメータに従って、SPI のテスト プログラムを作成できます。簡単にするために、この例では SPI ループバック テストのみを実行します。テスト中に、ボード上の SPI の MISO ピンと MOSI ピン (ボード上のピン 19 と 21) をジャンパ キャップを介して短絡するだけで、ループバック テストを実行できます。

このようにして、送信されたデータをループバックできるため、SPI 機能が適切に動作しているかどうかを簡単に確認できます。

テストコード:


<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

```c
#include <sys/ioctl.h>
#include <sys/types.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <unistd.h>
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <linux/spi/spidev.h>

#define SPI_DEV_PATH "/dev/spidev4.1"

/* SPI receive and send buffers */
unsigned char tx_buffer[100] = "hello the world ! ArmSoM is awesome!";
unsigned char rx_buffer[100];

int fd;                  					// SPI device file descriptor
static unsigned  mode = SPI_MODE_2;         // SPI mode
static uint8_t bits = 8;        			// Bits per word for data
static uint32_t speed = 10000000; 			// Transmission speed
static uint16_t delay = 0;          			// Delay between transmissions

// SPI transfer function
void transfer(int fd, uint8_t const *tx, uint8_t const *rx, size_t len)
{
  	int ret;
  	struct spi_ioc_transfer tr = {
      	.tx_buf = (unsigned long)tx,
      	.rx_buf = (unsigned long)rx,
      	.len = len,
      	.delay_usecs = delay,
      	.speed_hz = speed,
      	.bits_per_word = bits,
      	.tx_nbits = 1,
      	.rx_nbits = 1
  	};

  	// Perform SPI transfer
  	ret = ioctl(fd, SPI_IOC_MESSAGE(1), &tr);
  	if (ret < 1)
  	  	perror("SPI transfer failed");
}

// SPI initialization function
void spi_init(int fd)
{
  	int ret;

	// Set SPI mode
  	ret = ioctl(fd, SPI_IOC_WR_MODE32, &mode);
  	if (ret == -1)
  	  	perror("Can't set SPI mode");

	// Set bits per word
  	ret = ioctl(fd, SPI_IOC_WR_BITS_PER_WORD, &bits);
  	if (ret == -1)
    	perror("Can't set bits per word");

	// Set maximum speed
  	ret = ioctl(fd, SPI_IOC_WR_MAX_SPEED_HZ, &speed);
  	if (ret == -1)
    	perror("Can't set max speed");

	// Print configuration
   	printf("SPI Mode: 0x%x\n", mode);
    printf("Bits per word: %d\n", bits);
    printf("Max speed: %d Hz (%d KHz)\n", speed, speed / 1000);
}

int main(int argc, char *argv[])
{
	if (argc < 2) {
    	fprintf(stderr, "Usage: %s [device_path]\n", argv[0]);
    	return -1;
	}

	// Open SPI device
	fd = open(argv[1], O_RDWR); // Open the file and enable read/write
    if (fd < 0) {
        perror("Can't open SPI device");
        return -1;
    }

	// Initialize SPI configuration
	spi_init(fd);

	// Clear receive buffer
	memset(rx_buffer, 0, sizeof(rx_buffer));

	// Perform data transmission and reception
	transfer(fd, tx_buffer, rx_buffer, sizeof(tx_buffer));

	// Print the contents of send and receive buffers
	printf("TX Buffer: %s\n", tx_buffer);
	printf("RX Buffer: %s\n", rx_buffer);

	// Close the device
	close(fd);

	return 0;
}
```

</details>


### 7.3.1 コンパイルと実行 {#731-compile-and-run}

```
# Compile
armsom@armsom-sige5:~$ gcc spi_selftest.c -o spi_selftest

# Run
armsom@armsom-sige5:~$ sudo ./spi_selftest /dev/spidev4.1 // Shorted
SPI Mode: 0x2
Bits per word: 8
Max speed: 10000000 Hz (10000 KHz)
TX Buffer: hello the world ! ArmSoM is awesome!
RX Buffer: hello the world ! ArmSoM is awesome!

armsom@armsom-sige5:~$ sudo ./spi_selftest /dev/spidev4.1 // Not shorted
SPI Mode: 0x2
Bits per word: 8
Max speed: 10000000 Hz (10000 KHz)
TX Buffer: hello the world ! ArmSoM is awesome!
RX Buffer: ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒
```


<span id="doc-section-4" className="armsom-section-anchor" />

## 7.4 よくある問題 {#74-common-issues}

### 7.4.1 SPI 信号がありません {#741-spi-no-signal}

SPI 信号なしの問題をトラブルシューティングするためのいくつかの手順は次のとおりです。

1. **ドライバーが実行されていることを確認してください**: デバッグの前に、SPI ドライバーが正しく実行されており、システムが SPI 操作を処理するように構成されていることを確認してください。
   
2. **IOMUX 構成を確認する**: 4 つの SPI ピン (MOSI、MISO、SCK、CS) の IOMUX 構成が正しく、ハードウェア設定と一致していることを確認します。

3. **信号の整合性を検証する**：データ送信（TX）時、TX端子の波形が正常であることを確認してください。また、クロック (CLK) 信号が存在し、チップ セレクト (CS) ラインが Low にプルされていることも確認してください。

4. **信号品質の向上**: クロック周波数が高い場合は、信号品質を向上させるために駆動強度を高める必要がある場合があります。

5. **DMA が有効になっているかどうかを確認する**: DMA が有効になっていることを確認したい場合は、UART ログで特定のメッセージを探してください。次のメッセージが表示されない場合は、DMA が有効であることを示します。

```
[ 0.457137] Failed to request TX DMA channel
[ 0.457237] Failed to request RX DMA channel
```

### 7.4.2 クロックサンプリング遅延設定 {#742-clock-sampling-delay-configuration}

SPI IO レートが高い場合、標準の SPI モードでは外部デバイスの出力遅延と一致しない可能性があります。これにより、SPI マスターが有効なデータをキャプチャできなくなる可能性があります。このような場合、SPI 読み取りサンプル遅延 (rsd) ロジックを有効にする必要があります。 RSD 制御ロジックの主な機能は次のとおりです。

- 設定可能な遅延値は、0、1、2、3 です。
- 遅延単位は1 SPI クロックサイクル（コントローラ動作クロック）です。

たとえば、SPI クロック (spi_clk) が 200MHz (5ns サイクル周期) の場合、実効値の実際の遅延構成は次のようになります。

- 12ns rx-sample-delay 設定の場合、最も近い有効な遅延値は 10ns です (システムは 0ns、5ns、10ns、および 15ns をサポートしているため)。

したがって、12ns 遅延を設定すると、10ns に丸められます。

### 7.4.3 SPI 転送速度と高い CPU 使用率の最適化 {#743-spi-transfer-rate-and-high-cpu-utilization-optimization}

SPI 転送速度が低い場合、または I/O 負荷が高い場合、次の理由により CPU 使用率が高くなる可能性があります。

- **転送粒度が小さい**: SPI 転送サイズは小さいが、多くの転送が必要な場合、頻繁なスケジューリングと割り込みがトリガーされます。
  - SPI スレッドのスケジュール。
  - 割り込みスケジューリング (割り込み駆動の転送が使用されている場合)。
  - CPUアイドルスケジュール。

**最適化の方向性**:

1. **自動ランタイムを有効にする**: ランタイムの自動サスペンド遅延を 500ms に設定します (この値は実際のテストによって異なる場合があります)。これを変更するには、 `rockchip,autosuspend-delay-ms` 属性をデバイス ツリー (DTS) に設定します。

2. **CPU負荷の低減**: 直接転送ではなく割り込み駆動 (IRQ) 転送に切り替えると、パフォーマンスが向上する可能性があります。 DMA ベースの転送の場合、割り込みハンドラーも最適化する必要がある場合があります。

3. **DMA による CPU 負荷の軽減**: DMA を使用する場合は、TX DMA パイプラインを調整して DMA コールバック関数の待機時間を短縮し、CPU が FIFO の送信完了の待機に費やす時間を短縮します。
