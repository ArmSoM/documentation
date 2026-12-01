---
description: "Watchdog Introduction に関する公式 ArmSoM 技術文書。製品仕様、構成手順、使用上のガイダンス、および組み込み開発リファレンスを検索します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Watchdog Introduction"]
image: /img/armsom-social-card.png
sidebar_label: "13。ウォッチドッグの使用法"
slug: /interface-usage/watchdog
sidebar_position: 13
---

# 13。ウォッチドッグの紹介 {#13-watchdog-introduction}

**番犬** システムの動作ステータスを監視するために使用されるハードウェアまたはソフトウェアのメカニズムです。その主な機能は、障害が発生した場合にシステムが自動的に回復または再起動できるようにし、システムの安定性と信頼性を確保することです。これは、長期間にわたる継続的な運用が必要な組み込みシステム、サーバー、IoT デバイスなどのシナリオで特に重要です。

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">13.1 W動作原理</a><a href="#doc-section-2">13.2 DTS &amp; 構成設定</a><a href="#doc-section-3">13.3 使用法</a><a href="#doc-section-4">13.4 詳細設定</a><a href="#doc-section-5">13.5 外部ウォッチドッグ</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 13.1 W動作原理 {#131-working-principle}

ウォッチドッグの動作原理には通常、次のものが含まれます。

1. **タイマー**: システムが起動すると、ウォッチドッグはタイマーをアクティブにします。システムが事前に設定された時間内にウォッチドッグに「キック」信号を送信しない場合 (つまり、システムが通常の動作を示す信号を定期的に送信する場合)、ウォッチドッグはシステムに障害が発生したと判断し、システムの再起動などの事前定義された回復アクションを実行します。

2. **キック操作**: 通常、システムは定期的に (通常は数秒または数分ごとに) ウォッチドッグに信号を送信し、システムが正常に機能していることを示します。システムに障害が発生したりフリーズしたりして信号を時間内に送信できない場合、ウォッチドッグはリセットをトリガーしてシステムの動作を復元します。

<span id="doc-section-2" className="armsom-section-anchor" />

## 13.2 DTS および構成設定 {#132-dts--config-configuration}

ウォッチドッグの DTS ノードはファイルで定義されます。 `kernel/arch/arm64/boot/dts/rockchip/rk3576.dtsi`、以下に示すように:

```
wdt: watchdog@2ace0000 {
    compatible = "snps,dw-wdt";
    reg = <0x0 0x2ace0000 0x0 0x100>;
    clocks = <&cru TCLK_WDT0>, <&cru PCLK_WDT0>;
    clock-names = "tclk", "pclk";
    interrupts = <GIC_SPI 40 IRQ_TYPE_LEVEL_HIGH>;
    status = "disabled";
};
```

ユーザーは有効にする必要があります。 `wdt` DTS ファイル内のノード。通常はデフォルトで有効になっています。

```
&wdt{
    status = "okay";
};
```

次の構成が有効になっていることを確認してください。

```
CONFIG_WATCHDOG = y
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 13.3 使用法 {#133-usage}

内部ウォッチドッグ デバイスの名前は次のとおりです。 `/dev/watchdog`、ユーザーはデバイスを経由して制御できます。 `echo` コマンド。

```
# Write any character except uppercase 'V' to "kick" the watchdog
echo 12 > /dev/watchdog

# Write the uppercase 'V' character to allow the system to "kick" the watchdog automatically
echo V > /dev/watchdog
```

### 13.3.1 デフォルトのウォッチドッグ タイムアウト {#1331-default-watchdog-timeout}

デフォルトでは、システムは自動的にウォッチドッグを「キック」します。大文字の「V」以外の文字が書かれている場合 `/dev/watchdog`、ユーザーは手動でウォッチドッグを「キック」する必要があります。 44 秒以内に文字が書き込まれないと、システムが再起動します。

**計算:**

```
The default uses tclk 24M, wdt_torr is 0x3fffffff
0x3fffffff / 24000000 (clk) = 44 (sec)
wdt_torr ranges from 0x00000fff to 0x7fffffff with 16 levels.
```

### 13.3.2 シェル スクリプトを使用してウォッチドッグをキックする {#1332-using-a-shell-script-to-kick-the-watchdog}

次のシェル スクリプトは、30 秒ごとにウォッチドッグを「キック」します。

```
#!/bin/bash

# Watchdog device file path
WATCHDOG_DEVICE="/dev/watchdog"

# "Kick" the watchdog every 30 seconds
while true; do
  # Write to the watchdog device
  echo "1" > $WATCHDOG_DEVICE
  
  # Wait for 30 seconds
  sleep 30
done
```

### 13.3.3 C プログラムを使用してウォッチドッグをキックする {#1333-using-a-c-program-to-kick-the-watchdog}

次の C プログラムは、30 秒ごとにウォッチドッグを「キック」します。


<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

```
#include <stdio.h>
#include <unistd.h>
#include <fcntl.h>
#include <sys/ioctl.h>
#include <linux/watchdog.h>

int main() {
    int wd;
    
    // Open the watchdog device
    wd = open("/dev/watchdog", O_WRONLY);
    if (wd == -1) {
        perror("Unable to open watchdog device");
        return 1;
    }

    // Set an infinite loop to "kick" the watchdog every 30 seconds
    while (1) {
        // Write to the watchdog device
        if (write(wd, "1", 1) == -1) {
            perror("Unable to write to watchdog device");
            close(wd);
            return 1;
        }

        // Wait for 30 seconds before "kicking" the watchdog again
        sleep(30);
    }

    // Close the device
    close(wd);

    return 0;
}
```

</details>


<span id="doc-section-4" className="armsom-section-anchor" />

## 13.4 詳細設定 {#134-advanced-settings}

`DW_WDT_DEFAULT_SECONDS` ウォッチドッグのデフォルトのタイムアウト値を設定するために使用されます。デフォルトでは、システムがこの時間内にウォッチドッグを「キック」しない場合、ウォッチドッグはリセットをトリガーします。この値を変更すると、ウォッチドッグをトリガーするタイムアウト期間が変更されます。

### 13.4.1 コードの修正例 {#1341-example-code-modification}

デフォルトのタイムアウトを 1 秒に設定する場合は、次のように変更できます。

```c
#define DW_WDT_DEFAULT_SECONDS 1  // Set default timeout to 1 second
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 13.5 外部ウォッチドッグ {#135-external-watchdog}

外部ハードウェア ウォッチドッグは通常、デバイス ファイルを通じてホスト システムと対話します。 Linux システムでは、デバイスが外部ハードウェア ウォッチドッグをサポートしている場合、通常、次の名前のデバイス ファイルが生成されます。 `wdt_XXX` で `/dev/` ディレクトリ、ここで `XXX` 特定のハードウェアの名前または識別子を表します。

次のコマンドを使用して、外部ハードウェア ウォッチドッグ デバイス ファイルが存在するかどうかを確認できます。

```
ls /dev/wdt_*
```

デバイスが存在する場合、システムが外部ハードウェア ウォッチドッグをサポートしていることを示します。
