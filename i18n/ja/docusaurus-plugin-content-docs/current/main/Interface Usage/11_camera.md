---
description: "カメラの使用に関する公式 ArmSoM 技術文書。製品仕様、構成手順、使用上のガイダンス、および組み込み開発リファレンスを検索します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Camera Usage"]
image: /img/armsom-social-card.png
sidebar_label: "11。カメラの使用法"
slug: /interface-usage/camera
sidebar_position: 11
---

# 11。カメラの使用法 {#11-camera-usage}

MIPI-CSI (モバイル インダストリー プロセッサ インターフェイス - カメラ シリアル インターフェイス) は、イメージ センサーとプロセッサの接続に使用される高速、低電力のインターフェイス規格で、モバイル デバイス、組み込みシステム、その他の電子デバイスに広く適用されています。 MIPI-CSI は、高解像度のビデオと画像をカメラ モジュールからプロセッサに送信するための高速かつ効率的な方法を提供します。

MIPI-CSI インターフェイスは次のコンポーネントで構成されます。

- データ ライン (D0、D1、D2 など): これらのデータ ラインは、カメラからプロセッサに画像データを送信するために使用されます。
- クロック ライン (CLK): クロック ラインは、カメラとプロセッサーの間に同期信号を提供します。
- MIPI-CSI レシーバー (CSI-Receiver): プロセッサー上に位置するレシーバーは、MIPI データおよびクロック信号を受信します。
- MIPI-CSI トランスミッター (CSI-Transmitter): カメラに配置され、トランスミッターは画像データをプロセッサーに送信します。
- MIPI-CSI 標準は、特定の実装 (MIPI-CSI2 または MIPI-CSI3 など) に応じて、さまざまなデータ レートをサポートします。

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">11.1 カメラ使用例</a><a href="#doc-section-2">11.2 RK3588 ハードウェアパスのブロック図</a><a href="#doc-section-3">11.3 RK3588 カメラパス:</a><a href="#doc-section-4">11.4 リンク分析:</a><a href="#doc-section-5">11.5 カメラ情報を確認する</a><a href="#doc-section-6">11.6 プレビューカメラ</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 11.1 カメラ使用例 {#111-camera-usage-example}

### 11.1.1 カメラピン {#1111-camera-pins}

MIPI-CSI サポートを備えた ArmSoM 製品は、 [ArmSoM カメラモジュール1](./armsom-camera-module1).

ArmSoM 製品では、MIPI-CSI ピン 1 はカメラモジュールのピン 1 に接続されます。

![cm5-camera](/img/general-tutorial/interface-usage/cm5-camera.png)

<div className="armsom-image-caption">cm5カメラ</div>


### 11.1.2 カメラ通信インターフェースを有効にする {#1112-enabling-camera-communication-interface}

Ubuntu/debian オペレーティング システムでは、/boot/uEnv/uEnv。 txt ファイルは、システム起動パラメータとデバイス ツリー プラグインを構成するために使用されます。このファイルを編集して、MIPI-CSI デバイス ツリー オーバーレイを有効または無効にすることができます。

MIPI-CSI 関連のデバイス ツリー オーバーレイを確認または有効にするには、次の手順に従います。

- **デバイスツリーオーバーレイ構成の表示**

ファイルを開く:/boot/uEnv/uEnv を開きます。 txt ファイルをターミナル経由でダウンロードします。例:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

以下は、armsom-sige5-camera-ov13850-cs0 をアクティブ化する例です。 armom-sige5-camera-ov13850-cs0 を開くには、次のコマンドを使用します。

```
# CAM0
dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs0-overlay.dtbo
# CAM1
dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs1-overlay.dtbo
```

を削除します。 `#` dtoverlay の前、編集後に、ファイルを保存してエディターを終了し、システムを再起動して構成を有効にします。

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- **Q:** システムの電源を直接オフにすると、ファイルが変更されなかったり、オーバーレイ システムが起動しなかったりするリスクはありますか?
- **A:** 電源を切るか強制的にシャットダウンするとき、ファイルがメモリ (RAM) からストレージ (ハード ドライブや SSD など) に同期されていない可能性があります。通常、オペレーティング システムはデータをメモリに保存し、定期的にディスクに書き込みます。この問題を回避するには、次のコマンドを実行することをお勧めします。 `sync` シャットダウンする前にコマンドを実行して、電源を切るかシャットダウンする前にすべてのデータがディスクに書き込まれるようにします。

:::

- **ArmSoM Camera-Module1 が有効かどうかを確認します**

有効にした後、 `armsom-camera-module1` デバイス ツリー オーバーレイを実行してボードを再起動すると、カメラ モジュールが接続されて電源がオンになると、ブート ログを確認できます。

```
armsom@armsom:~$ dmesg | grep ov13850
[    3.481341] platform csi2-dphy3: Fixed dependency cycle(s) with /i2c@2ac70000/ov13850_1@10
[    3.482159] platform csi2-dphy0: Fixed dependency cycle(s) with /i2c@2ac80000/ov13850@10
[    3.574146] ov13850 5-0010: driver version: 00.01.05
[    3.574179] ov13850 5-0010: Failed to get power-gpios, maybe no use
[    3.574217] ov13850 5-0010: Looking up avdd-supply from device tree
[    3.574225] ov13850 5-0010: Looking up avdd-supply property in node /i2c@2ac80000/ov13850@10 failed
[    3.574256] ov13850 5-0010: supply avdd not found, using dummy regulator
[    3.574332] ov13850 5-0010: Looking up dovdd-supply from device tree
[    3.574340] ov13850 5-0010: Looking up dovdd-supply property in node /i2c@2ac80000/ov13850@10 failed
[    3.574358] ov13850 5-0010: supply dovdd not found, using dummy regulator
[    3.574383] ov13850 5-0010: Looking up dvdd-supply from device tree
[    3.574390] ov13850 5-0010: Looking up dvdd-supply property in node /i2c@2ac80000/ov13850@10 failed
[    3.574407] ov13850 5-0010: supply dvdd not found, using dummy regulator
[    3.574433] ov13850 5-0010: could not get default pinstate
[    3.574438] ov13850 5-0010: could not get sleep pinstate
[    3.579394] ov13850 5-0010: Detected OV00d850 sensor, REVISION 0xb2
[    3.619842] ov13850 5-0010: Consider updating driver ov13850 to match on endpoints
[    3.619848] rockchip-csi2-dphy csi2-dphy0: dphy0 matches m00_b_ov13850 5-0010:bus type 5
```

<span id="doc-section-2" className="armsom-section-anchor" />

## 11.2 RK3588 ハードウェアパスのブロック図 {#112-rk3588-hardware-path-block-diagram}

![rockchip-camera-hardware-phy](/img/general-tutorial/interface-usage/camera-hardware-phy.png)

<div className="armsom-image-caption">ロックチップカメラハードウェア物理</div>


- RK3588 は 2 ISP ハードウェア モジュールをサポートしており、各 ISP デバイスは複数の仮想ノードを仮想化できます。ソフトウェアは、各パスの DDR からイメージ データを順番に読み取り、ISP を通じて処理します。マルチカメラ ソリューションの場合は、データ フローを 2 つの ISP に均等に分散することをお勧めします。

- リードバック: VICAP を通過した後に DDR に収集されるデータを指します。アプリケーションがデータを取得した後、バッファー アドレスが ISP にプッシュされ、ISP は DDR から画像データを取得します。

<span id="doc-section-3" className="armsom-section-anchor" />

## 11.3 RK3588 カメラパス: {#113-rk3588-camera-path}

**マルチセンサーのサポート:**

- 単一のハードウェア ISP は最大 4 の多重化パスをサポートし、ISP 多重化でサポートされる解像度は次のとおりです。
- 2 パス多重化: 最大解像度 3840x2160、DTS 対応構成 2 rkisp_vir デバイス。
- 3 または 4 パス多重化: 最大解像度 2560x1536、DTS 対応構成 3 または 4 rkisp_vir デバイス。
- ハードウェアは、最大 7 のセンサー パスの収集をサポートしています: 6 MIPI + 1 DVP、複数のセンサーのソフトウェア パスは次のとおりです。

**次の図は、最大 7 のカメラをサポートできる RK3588 カメラ接続リンクを示しています。**
![rockchip-camera-entity](/img/general-tutorial/interface-usage/camera-entity.png)

<div className="armsom-image-caption">ロックチップカメラエンティティ</div>


<span id="doc-section-4" className="armsom-section-anchor" />

## 11.4 リンク分析: {#114-link-analysis}

![rockchip-camera-entity-single](/img/general-tutorial/interface-usage/camera-entity-single.png)

<div className="armsom-image-caption">ロックチップカメラエンティティシングル</div>


- 図中: mipi カメラ 2---&gt; <font color="red" size="3">csi2_dphy1</font> ---> mipi2_csi2 ---> rkcif_mipi_lvds2--->rkcif_mipi_lvds2_sditf --->rkisp0_vir2

- 対応ノード：imx415 ---&gt; <font color="red" size="3">csi2_dphy0</font> ---> mipi2_csi2 ---> rkcif_mipi_lvds2--->rkcif_mipi_lvds2_sditf --->rkisp0_vir2

- リンク関係: センサー ---&gt; csi2 dphy ---&gt; mipi csi ホスト ---&gt; vicap

- ソリッド リンク分析: カメラ センサー ---&gt; dphy ---&gt; mipi_csi2 モジュールが mipi プロトコルを解析 ---&gt; vicap <font color="red" size="3">( rkcif ノードは vicap を表します)</font>

- 破線リンク分析: vicap ---&gt; rkcif_mipi_lvds2_sditf ---&gt; isp

:::tip

各 vicap ノードと ISP 間のリンク関係は、その関係に対応するように仮想的に作成された XXX_sditf ノードによって示されます。

:::


<span id="doc-section-5" className="armsom-section-anchor" />

## 11.5 カメラ情報を確認する {#115-check-camera-information}

### 11.5.1 カメラがI2C バスに取り付けられているかどうかを確認します {#1151-check-if-camera-is-mounted-on-the-i2c-bus}

```bash
root@armsom:/# i2cdetect -y 5
     0  1  2  3  4  5  6  7  8  9  a  b  c  d  e  f
00:                         -- -- -- -- -- -- -- --
10: UU -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
20: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
30: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
40: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
50: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
60: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
70: -- -- -- -- -- -- -- --
```

### 11.5.2 トポロジーを確認してください {#1152-check-topology}

```bash
root@armsom:/home/armsom# media-ctl -d /dev/media0 -p
```

### 11.5.3 Sys ファイルシステム内のファイルをチェックしてください {#1153-check-files-in-sys-filesystem}

カーネルは、カメラのデバイス情報記述ファイルを `/sys/class/video4linux` ディレクトリ。

```bash
armsom@armsom:~$ grep ov13850 /sys/class/video4linux/v*/name
/sys/class/video4linux/v4l-subdev2/name:m00_b_ov13850 5-0010
```

カメラに対応するビデオ ノードを見つけます。

```bash
armsom@armsom:~$ grep "" /sys/class/video4linux/v*/name | grep mainpath
/sys/class/video4linux/video22/name:rkisp_mainpath
/sys/class/video4linux/video31/name:rkisp_mainpath
```

ArmSoM ～ Sige5 では、デュアルカメラ ノードは video22 と video31 です。

### 11.5.4 すべてのカメラデバイスを検索 {#1154-find-all-camera-devices}


<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
rkisp-statistics (platform: rkisp):
        /dev/video29
        /dev/video30
        /dev/video38
        /dev/video39

rkcif-mipi-lvds2 (platform:rkcif):
        /dev/media0
        /dev/media1

rkcif (platform:rkcif-mipi-lvds2):
        /dev/video0
        /dev/video1
        /dev/video2
        /dev/video3
        /dev/video4
        /dev/video5
        /dev/video6
        /dev/video7
        /dev/video8
        /dev/video9
        /dev/video10

rkcif (platform:rkcif-mipi-lvds4):
        /dev/video11
        /dev/video12
        /dev/video13
        /dev/video14
        /dev/video15
        /dev/video16


        /dev/video17
        /dev/video18
        /dev/video19
        /dev/video20
        /dev/video21

rkisp_mainpath (platform:rkisp0-vir0):
        /dev/video22
        /dev/video23
        /dev/video24
        /dev/video25
        /dev/video26
        /dev/video27
        /dev/video28
        /dev/media2

rkisp_mainpath (platform:rkisp1-vir1):
        /dev/video31
        /dev/video32
        /dev/video33
        /dev/video34
        /dev/video35
        /dev/video36
        /dev/video37
        /dev/media3
```

</details>


ここで、 `/dev/video22` そして `/dev/video31` カメラデバイスです。

### 11.5.5 プレビュー用にサポートされている形式を確認してください {#1155-check-supported-formats-for-preview}

以下は、video22 ノード上の ov13850 カメラのクエリ結果です。

```bash
root@armsom:/# v4l2-ctl -d /dev/video22 --list-formats-ext
ioctl: VIDIOC_ENUM_FMT
        Type: Video Capture Multiplanar

        [0]: 'UYVY' (UYVY 4:2:2)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [1]: 'NV16' (Y/UV 4:2:2)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [2]: 'NV61' (Y/VU 4:2:2)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [3]: 'NV21' (Y/VU 4:2:0)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [4]: 'NV12' (Y/UV 4:2:0)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [5]: 'NM21' (Y/VU 4:2:0 (N-C))
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [6]: 'NM12' (Y/UV 4:2:0 (N-C))
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
```

### 11.5.6 Vすべてのデバイス情報を表示 {#1156-view-all-device-information}


<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

```bash
root@armsom:/# v4l2-ctl --all --device /dev/video22
Driver Info:
        Driver name      : rkisp_v10
        Card type        : rkisp_mainpath
        Bus info         : platform:rkisp-vir1
        Driver version   : 2.9.0
        Capabilities     : 0x84201000
                Video Capture Multiplanar
                Streaming
                Extended Pix Format
                Device Capabilities
        Device Caps      : 0x04201000
                Video Capture Multiplanar
                Streaming
                Extended Pix Format
Media Driver Info:
        Driver name      : rkisp-vir1
        Model            : rkisp0
        Serial           :
        Bus info         : platform:rkisp-vir1
        Media version    : 6.1.99
        Hardware revision: 0x00000000 (0)
        Driver version   : 6.1.99
Interface Info:
        ID               : 0x03000007
        Type             : V4L Video
Entity Info:
        ID               : 0x00000006 (6)
        Name             : rkisp_mainpath
        Function         : V4L2 I/O
        Pad 0x01000009   : 0: Sink
          Link 0x0200000a: from remote pad 0x1000004 of entity 'rkisp-isp-subdev' (Unknown V4L2 Sub-Device): Data, Enabled
Priority: 2
Format Video Capture Multiplanar:
        Width/Height      : 2112/1568
        Pixel Format      : 'NV12' (Y/UV 4:2:0)
        Field             : None
        Number of planes  : 1
        Flags             :
        Colorspace        : Default
        Transfer Function : Default
        YCbCr/HSV Encoding: Default
        Quantization      : Full Range
        Plane 0           :
           Bytes per Line : 2112
           Size Image     : 4967424
Selection Video Capture: crop, Left 0, Top 0, Width 2112, Height 1568, Flags:
Selection Video Capture: crop_bounds, Left 0, Top 0, Width 2112, Height 1568, Flags:
Selection Video Output: crop, Left 0, Top 0, Width 2112, Height 1568, Flags:
Selection Video Output: crop_bounds, Left 0, Top 0, Width 2112, Height 1568, Flags:

Image Processing Controls

                     pixel_rate 0x009f0902 (int64)  : min=0 max=1000000000 step=1 default=1000000000 value=120000000 flags=read-only, volatile
```

</details>


### 11.5.7 他の解像度に切り替える {#1157-switch-to-other-resolutions}

OV13850 は複数の出力解像度をサポートしており、デフォルトは 2112/1568 です。次に、出力解像度を 4224x3136 に変更します。
```
media-ctl -d /dev/media0 --set-v4l2 '"m00_b_ov13850 5-0010":0[fmt:SBGGR10_1X10/4224x3136]'
media-ctl -d /dev/media2 --set-v4l2 '"rkcif-mipi-lvds1":0[fmt:SBGGR10_1X10/4224x3136]'
```
他の解像度も上記と同じ方法で設定できます

### 11.5.8 カメラキャプチャ {#1158-camera-capture}
ArmSoM Sige7 では、カメラのプレビュー コマンドは次のとおりです。

- RKAIQ 3A サービスの開始：

```bash
systemctl restart rkaiq_3A.service
```
- スクリーンショット：
```bash
v4l2-ctl -d /dev/video22 --set-fmt-video=width=2112,height=1568,pixelformat=NV12 --stream-mmap=3 --stream-skip=30 --stream-to=/mnt/output.yuv --stream-count=1 --stream-poll
```
このようにして、ISP を使用して yuv ファイルを処理し、良好な結果を得ることができます。

![rockchip-camera-gts](/img/general-tutorial/interface-usage/camera-gts.png)

<div className="armsom-image-caption">ロックチップカメラ-GTS</div>


<span id="doc-section-6" className="armsom-section-anchor" />

## 11.6 プレビューカメラ {#116-preview-camera}
次のコマンド形式、解像度、およびフレーム レートは、実際のニーズに応じて変更できます。
```bash
gst-launch-1.0 v4l2src device=/dev/video22 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoconvert ! \
    autovideosink

gst-launch-1.0 v4l2src device=/dev/video31 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoconvert ! \
    autovideosink
```

## 11.7 カメラアプリケーション開発 {#117-camera-application-development}

お客様はニーズに応じてカメラ関連アプリケーションを開発できます。以下は、QT を使用して開発されたデュアルカメラ アプリケーションの例です。

![rockchip-camera-two](/img/general-tutorial/interface-usage/camera-two.png)

<div className="armsom-image-caption">ロックチップカメラ2</div>


:::tip

現在、Armbian システムは 3A サービスをサポートしていないため、カメラ画像キャリブレーションのための ISP 補正を有効にすることができません。カメラ機能が必要なお客様は、Rockchip が正式にサポートするDebian システムを使用できます。カメラが Debian でサポートされていない場合、お客様は ArmSoM 公式サポートにお問い合わせください。

:::
