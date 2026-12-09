--- 
keywords: [armsom, armsom-aim, som, maker kit, Rockchip]
sidebar_label: "AIM シリーズの入門ガイド"
sidebar_position: 18
slug: /aim-family-started
---
説明: 「AIM ファミリ ユーザー マニュアルの公式 ArmSoM 技術文書。製品仕様、設定手順、使用方法ガイダンス、組み込み開発リファレンスを検索します。」
画像: /img/armsom-social-card.png
# AIMファミリーユーザーマニュアル  {#aim-family-user-manual}

翻訳は次のとおりです。

---

**AIM ユーザーマニュアル:** このマニュアルは、AIM 開発キットの基本的な使い方と必要な準備について理解するのに役立ちます。 AI モジュールの使用を開始します 🚀

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">はじめに</a><a href="#doc-section-2">インターフェースの使用法</a><a href="#doc-section-3">システムイメージの書き込み</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## はじめに {#getting-started}

AIM 開発キットの使用を開始する前に、以下のものを準備してください。

### ツールの準備 {#tools-preparation}
* 電源
* システムのインストール (1 つ選択)
  * オンボード eMMC ブート
    * USB Type-C データ ケーブル: Type-C ポートから AIM 開発キットにイメージを書き込みます。 AIM 開発キットを PC に接続するには、Type-C データ ケーブルが必要です。
  * microSD/TFカードブート
    * MicroSD/TF カード: クラス 10 以上、少なくとも 8GB SDHC、およびカード リーダー。
    * 以下は、ArmSoM チームによってテストおよび検証された高速 TF カードです。
      * SanDisk 32GB TF (MicroSD) (開発者向けに推奨)
      * SanDisk 32GB TF (MicroSD) ドライブレコーダー & セキュリティ監視カード (長期稼働に推奨)
      * サンディスク TF8G クラス10 microSD 
      * サンディスク TF128G クラス10 microSD XC TF128G 48MB/S

AIM 開発キットは、対話型デスクトップ コンピューターまたはネットワーク経由でのみアクセスできるヘッドレス コンピューターとしてセットアップできます。 AIM 開発キットをヘッドレス コンピューターとしてセットアップするには、OS を初めてインストールするときにホスト名、ユーザー アカウント、ネットワーク接続、および SSH を構成します。 AIM 開発キットを直接使用する場合は、次の追加アクセサリが必要になります。

**オプション品**
* キーボードとマウス
* HDMIモニターとHDMIケーブル
* DPモニターとDPケーブル
* イーサネットケーブル
* カメラモジュール
  * を使用することをお勧めします。 [カメラモジュール1](./armsom-camera-module1).
* 液晶ディスプレイ
  * を使用することをお勧めします。 [ディスプレイ 10 HD](./armsom-display-10-hd).

### 電源 {#power-supply}

以下の表は、AIM 開発キットに電力を供給するために必要な電力仕様を示しています。正しい電力モードを提供する高品質の電源を使用できます。

| モデル        | 推奨電力（電圧/電流） | パワーモード |
| ------------ | ----------------------------------- | ---------- |
| AIM7 + AIM-IO | 5V/3A, 9V/2A, 12V/2A, 15V/2A       | DCアダプター、2.5mm |
| AIM5 + AIM-IO | 5V/3A, 9V/2A, 12V/2A, 15V/2A       | DCアダプター、2.5mm |

<span id="doc-section-2" className="armsom-section-anchor" />

## インターフェースの使用法 {#interface-usage}

AIM 開発キットは複数のシステム イメージをサポートしており、ニーズに応じて適切なイメージを選択してダウンロードできます。

:::info
情報
システム イメージには、AIM 開発キットの実行に必要な Linux カーネルや基本プログラムなどが含まれているため、製品を実行する前にイメージをインストールする必要があります。

:::

### 1。デバッグシリアルポート {#1-debug-serial-port}

次のように、USB-to-TTL シリアル アダプターを接続します。

![armsom-aimio-debug](/img/aim/armsom-aimio-debug.png)

<div className="armsom-image-caption">アームサム-アイミオ-デバッグ</div>


| AIM-IO | 接続 | シリアルアダプター |
| --- | --- | --- |
| **GND** (ピン11) | ---> | GND |
| **RX** (ピン3) | ---> | TX |
| **TX** (ピン4) | ---> | RX |

### 2。イーサネット {#2-ethernet}

1. イーサネット ケーブルの一端を ArmSoM-AIM イーサネット ポートに接続し、もう一端をネットワーク接続が機能しているルーターに接続します。
2. 起動後、DHCP は自動的に IP アドレスをイーサネット インターフェイスに割り当てます。追加の構成は必要ありません。
3. IP アドレスを表示するには、ArmSoM-AIM Linux システムで次のコマンドを使用します。

```bash
root@armsom-aim7:/# ip a
```

HDMI ディスプレイを接続して実行すると、IP アドレスを見つけることができます。 `ip a`を使用して、 [デバッグシリアルポート](#1-debug-serial-port)、またはルーターの管理ページを表示します。ボードがルーターに表示されない場合は、Linux が起動していることを確認し、イーサネット ケーブルを確認または交換して、可能であれば別のルーターを試してください。

:::tip

ArmSoM-AIM での DHCP アドレスの割り当てには追加の設定は必要ありません。

:::

使用する `ping` ネットワーク接続を確認します。プレス <kbd>Ctrl</kbd>+<kbd>C</kbd> それを止めるために。

```bash
armsom@armsom-aim7:~$ ping www.baidu.com
```

### 3. HDMI {#3-hdmi}

| モデル | AIM7 | AIM5 |
| --- | --- | --- |
| 解像度 | 8Kp60 | 4Kp120 |

1. ArmSoM-AIM をHDMI ケーブルでHDMI ディスプレイに接続します。
2. Linux が起動すると、ディスプレイに画像が出力され、HDMI が動作していることが確認されます。

:::tip

ほとんどのラップトップの HDMI ポートは、HDMI 入力ではなく、出力のみをサポートします。ボードの HDMI 出力をラップトップに接続する前に、ラップトップが HDMI 入力をサポートしていることを確認してください。画像が表示されない場合は、デスクトップ画像を使用していることを確認してください。サーバーイメージは端末出力のみを提供します。

:::

### 4。ディスプレイポート {#4-displayport}

| モデル | AIM7 | AIM5 |
| --- | --- | --- |
| 解像度 | 4Kp60 | 4Kp60 |

1. ArmSoM-AIM を DP ケーブルで DisplayPort ディスプレイに接続します。
2. Linux が起動すると、ディスプレイに画像が出力され、DP インターフェースが動作していることが確認されます。

### 5. USB {#5-usb}

| モデル | AIM7 |
| --- | --- |
| USB | 1 × Type-C 2.0、4 × USB 3.0 |

:::info
情報
USB ハブを接続して、USB ポートの数を拡張できます。

:::

#### USB マウスまたはキーボードをテストする {#test-a-usb-mouse-or-keyboard}

1. USB キーボードまたはマウスを ArmSoM-AIM USB ポートに接続します。
2. ArmSoM-AIM をHDMI ディスプレイに接続します。
3. キーボードまたはマウスでシステムを操作できる場合、USB ポートは機能しています。マウスにはデスクトップ画像が必要です。

#### USB ストレージデバイスをテストする {#test-a-usb-storage-device}

1. USB フラッシュ ドライブまたは外部 USB ディスクを ArmSoM-AIM USB ポートに接続します。
2. 次のコマンドを実行すると、 `sdX` ドライブが認識されたときのデバイス:

```bash
armsom@armsom-aim7:/# cat /proc/partitions | grep "sd*"
```

3. ドライブをマウントしてそのファイルを表示します。

```bash
armsom@armsom-aim7:/# sudo mount /dev/sda1 /test/
```

4. 使用する `df -h` 容量とマウントポイントを確認します。

#### USB カメラ {#usb-camera}

1. UVC をサポートする USB カメラを ArmSoM-AIM USB ポートに接続します。
2. 使用する `v4l2-ctl --list-devices` カメラ デバイス ノードを識別するには、次のようにします。 `/dev/video0`.
3. デスクトップ環境では、Cheese/guvcview で USB カメラを直接開けます。使い方は [ArmSoM カメラアプリケーション](../Advanced%20Manual/2.armsom-camera.md) を参照してください。

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-cam</div>

GStreamer を使用して、プレビュー、画像のキャプチャ、またはビデオの録画を行うこともできます。

```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! xvimagesink
```


<span id="doc-section-3" className="armsom-section-anchor" />

## システムイメージの書き込み {#system-image-burning}

### 1。システムイメージの取得 {#1-obtaining-the-system-image}

Baidu Cloud リソース ページにアクセスして、システム イメージを取得します。 [百度クラウドリンク](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

:::tip
1. 公式イメージのデフォルトのアカウント/パスワードは、armsom/armsom、root/root です。
2. Debian システムは、RK が提供する SDK を使用して調整およびコンパイルされているため、ISP、GPU、コーデック、および NPU のニーズを持つユーザーにより適しています。 RKDevTool を使用して eMMC に書き込むか、SDDiskTool を使用して SD カードに書き込むことができます。
3. Ubuntu、Armbian、および OpenWrt は、オープンソース愛好家向けに ArmSoM によって提供される追加オプションです。

:::

### 2。 Ubuntu、Armbian、OpenWrt システムの書き込み {#2-burning-ubuntu-armbian-openwrt-systems}

#### 2.1。カードリーダーを使用してmicroSDに書き込む {#21-burning-to-microsd-using-a-card-reader}

**Etcher 経由で OS イメージを microSD に書き込む**

この方法は、システムを SD カードに書き込むのに適しており、Windows、macOS、および Linux x64 オペレーティング システムで利用できます。

:::tip
ヒントの準備
    1. A microSD card
    2. An SD card reader
    3. Download the Ubuntu/Armbian/OpenWrt system image for the respective product.
    4. Insert the SD card into the SD card reader, then insert the SD card reader into the computer's USB port.
:::

**Etcher 経由で OS イメージを microSD に書き込む**

1. balenaEtcher を次からダウンロードします。 [バレナ公式サイト](https://etcher.balena.io/)をクリックし、適切なホスト システムを選択します。 Linux バージョンは AppImage 形式です。

2. MicroSD カードを MicroSD カード リーダーに挿入します。

3. Etcher ウィンドウを開き、まず「ファイルからフラッシュ」を選択し、イメージをダウンロードした場所を見つけてダブルクリックして選択します。

![balenaEtcher-flash-from-file](/img/tools/balenaEtcher-flash-from-file.png)

<div className="armsom-image-caption">balenaEtcher ファイルからのフラッシュ</div>


4. 次に、「ターゲットの選択」をクリックして、書き込みたいMicroSDカードを選択します。
5. 「フラッシュ」をクリックし、書き込みプロセスが完了するまで待ちます。これには少し時間がかかります。
6. 書き込みが成功すると、次の図のように表示されます。

![balenaEtcher-flash-success](/img/tools/balenaEtcher-flash-success.png)

<div className="armsom-image-caption">balenaEtcher-フラッシュ-成功</div>


:::tip
チップの書き込みに失敗しました
    1. On Windows, burning the image requires running "as administrator," and some Linux users may need to use the chmod command to make it executable.
    2. If there is an error during the burning process, please try again.
:::

**Win32DiskImager 経由で OS イメージを microSD に書き込む**

1. [ダウンロード](https://win32diskimager.org/) Win32DiskImager ツール。
2. Win32DiskImager を開きます。
3. フォルダーアイコンボタンをクリックし、書き込みたい画像を選択します。
4. 上記の手順を完了したら、「書き込み」ボタンをクリックしてイメージの書き込みを開始し、書き込みプロセスが完了するまで待ちます。

#### 2.2。 USB ケーブル経由で eMMC に書き込む (Windows) {#22-burning-to-emmc-via-usb-cable-windows}

##### 2.2.1。ツールの入手とインストール {#221-tool-acquisition-and-installation}

イメージを eMMC に書き込むには、RKDevTool と RK Driver Assistant (DriverAssistant) を使用する必要があります。

クリックしてリンクを入力してください: [百度クラウドリンク](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

![baidu-flash-tool](/img/general-tutorial/baidu-flash-tool.jpeg)

<div className="armsom-image-caption">百度フラッシュツール</div>


###### 2.2.2。 DriverAssistant のインストール {#222-installing-driverassistant}

DriverAssistant ソフトウェア パッケージを解凍し、DriverInstall.exe をダブルクリックして、ドライバー インストール インターフェイスに入ります。

「ドライバーのインストール」をクリックしてドライバーのインストールを開始します。以前のバージョンのドライバーがインストールされているかどうかが不明な場合は、まず「ドライバーのアンインストール」をクリックして古いバージョンを削除し、次に「ドライバーのインストール」をクリックします。

![install-driver-assitant](/img/general-tutorial/install-driver-assitant.png)

<div className="armsom-image-caption">インストールドライバーアシスタント</div>


###### 2.2.3。 RKDevTool のインストール {#223-installing-rkdevtool}

RKDevTool は、Windows プラットフォームで利用できる、Rockchip 専用の USB 書き込みツールであり、USB インターフェースを介してシステム イメージを製品にダウンロードするために使用できます。

パッケージを解凍後、インストールせずに使用できます。 RKDevTool.exe をダブルクリックしてソフトウェア インターフェイスに入ります。

このソフトウェアには主に、イメージのダウンロード (アドレスによるイメージの書き込み)、ファームウェアのアップグレード、および高度な機能の 3 つのセクションがあります。

##### 2.1.4。 MASKROM/ローダーモードでのイメージの書き込み {#214-burning-image-in-maskromloader-mode}

このモードは、システムでまだ焼き付けられていない製品、または焼き付けられたシステムが損傷していて実行できない製品に適しています。 **(あらゆる状況に適しています)。**

RKDevTool 書き込みツールを開き、製品を書き込みモードに設定します。

**ローダーモードに入る**
```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cable, USB cable, etc.
3. Use a Type-C cable to connect the product's OTG interface to a USB port on the computer, then open the RKDevTool software.
4. Short pin 10 (FC REC) and pin 9 (GND) on the 12-pin connector, then power the product via DC.
5. Wait for the software to prompt "Loader device found" (as shown below), then release the buttons.
6. If unsuccessful, repeat steps 2-5.
```

**マスクROMモードへの移行**
```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cable, USB cable, etc.
3. Use a Type-C cable to connect the product's OTG interface to a USB port on the computer, then open the RKDevTool software.
4. Short the solder points on the core board, then power the product via DC.
5. Wait for the software to prompt "Loader device found" (as shown below), then release the buttons.
6. If unsuccessful, repeat steps 2-5.
```

![aim7-maskrom](/img/aim/aim7-maskrom.png)

<div className="armsom-image-caption">エイム7-マスククロム</div>


システムの書き込みを開始します。

![rkdevtool-install-emmc](/img/general-tutorial/rkdevtool-install-emmc.png)

<div className="armsom-image-caption">rkdevtool-インストール-emmc</div>


1. 「画像をダウンロード」オプションを選択します。
2. ボードが MASKROM/Loader モードに入っていることを確認します。
3. 空白のセルをクリックして、使用する MiniLoaderAll および画像ファイルを選択します。対応する MiniLoaderAll および画像ファイルは Baidu Cloud に保存されます。
4. 「ストレージ」オプションで、ターゲットメディア「EMMC」を選択します。

### 3。バーニングDebian システム {#3-burning-debian-system}

#### 3.1。カードリーダーを使用してmicroSDに書き込む {#31-using-a-card-reader-to-burn-to-microsd}
##### SDDiskTool のインストール {#installing-sddisktool}

画像を eMMC に書き込むには、 `SDDiskTool_<version>.exe` ツール。

次のリンクをクリックしてアクセスします。 [百度クラウドリンク](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

![baidu-SDDiskTool](/img/general-tutorial/baidu-sd-disk-tool.png)

<div className="armsom-image-caption">baidu-SDDiskTool</div>


圧縮ファイルを解凍すれば、インストールせずにソフトウェアを使用できます。 SD_Firmware_Tool.exe ファイルをダブルクリックするだけでツールが開きます。

##### 画像を書き込む {#burning-the-image}

SDDiskTool 実行可能ファイル (SD_Firmware_Tool.exe) を開き、SD カードを挿入します。

まず、書き込みたい正しい SD カードを選択します。次に、機能モードを次のように設定します。 **SDブート** 書き込みたい画像を選択します。最後に、「作成」ボタンをクリックして、起動可能なSDカードの作成を開始します。

![SDDiskTool](/img/general-tutorial/sd-disk-tool.png)

<div className="armsom-image-caption">SDディスクツール</div>


SD カードが書き込まれているため、しばらくお待ちください。画像が大きいほど、書き込みプロセスにかかる時間が長くなります。

:::tip
ヒントメモ
1. 「作成」をクリックした後にイメージを書き込むことができないというエラーが発生した場合は、エラー ウィンドウを閉じて、作成プロセスを再度開始してみてください。それでも問題が解決しない場合は、SD カードをフォーマットしてみてください。
2. Baidu Cloud からダウンロードしたファームウェアは、ロードする前に抽出する必要があります。 Windows PC では、管理者権限でツールを実行する必要があります。

:::

#### 3.2。 USB ケーブルを使用して eMMC に書き込む {#32-using-a-usb-cable-to-burn-to-emmc}

RKDevTool を使用してイメージを書き込み、製品を書き込みモードにします。

```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cord and USB cables.
3. Connect one end of the Type-C cable to the OTG port on the product and the other end to the USB port on the computer, then open the RKDevTool software.
4. Hold down the Recovery button and power the product using the DC supply.
5. Wait for the software to indicate that a LOADER device has been detected (as shown below), then release the button.
6. If unsuccessful, repeat steps 2-5.
```

![recovery-flash-tool](/img/general-tutorial/recovery-flash-update.png)

<div className="armsom-image-caption">リカバリフラッシュツール</div>


![maskroom-flash-tool](/img/general-tutorial/maskroot-flash-update.jpg)

<div className="armsom-image-caption">マスクルーム-フラッシュツール</div>


書き込みの進行状況が右側に表示されます。完了すると、ツールは次のことを通知します。

![rkdevtool-success](/img/tools/rkdevtool-success.png)

<div className="armsom-image-caption">rkdevtool-成功</div>


:::tip
 書き込み失敗のトラブルシューティング
書き込みプロセス中に「ダウンロード起動失敗」エラーまたはその他のエラーが発生した場合 (以下を参照)、通常は、USB 接続不良、低品質ケーブル、またはコンピューターのUSB ポートからの電力不足が原因です。トラブルシューティングするには、USB ケーブルを交換するか、コンピューターの別の USB ポートを使用してみてください。

:::

:::note
 マスククロムモードとローダーモードの違いは何ですか?
* **マスククロムモード**: フラッシュにファームウェアがまだ書き込まれていない場合、チップは最初のファームウェア書き込みのために Maskrom モードに入ります。開発中にローダー モードが適切に起動できない場合は、Maskrom モードを使用してファームウェアを書き込むこともできます。
* **ローダーモード**: このモードは、uboot の起動中に特定のピンが押されるとトリガーされます。ローダー モードでは、ファームウェアの書き込みとアップグレードを実行できます。デバッグを容易にするために、個々のパーティション イメージを書き込むこともできます。

:::
