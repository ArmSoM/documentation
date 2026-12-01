---
description: "HDMI-IN の使用法に関する公式の ArmSoM 技術文書。製品仕様、構成手順、使用上のガイダンス、および組み込み開発リファレンスを検索します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "HDMI-IN Usage"]
image: /img/armsom-social-card.png
sidebar_label: "15。 HDMI-IN 使用法"
slug: /interface-usage/hdmi-in
sidebar_position: 15
---

# 15.HDMI-IN 使用法 {#15hdmi-in-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">15.1 HDMI-IN はじめに</a><a href="#doc-section-2">15.2 HDMI-IN ドライバー コードと DTS 構成</a><a href="#doc-section-3">15.3 DTS 構成</a><a href="#doc-section-4">15.4 HDMI-IN デバッグ</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 15.1 HDMI-IN はじめに {#151-hdmi-in-introduction}

- HDMI IN 機能は、HDMI 信号を受信用に MIPI 信号に変換するブリッジ チップを通じて実装できます。

- RK3588 には、ブリッジチップを必要とせずにHDMI 信号を直接受信できるHDMI RX モジュールが内蔵されています。

- ArmSoM シリーズ製品では、ArmSoM-W3 がHDMI-IN 機能をサポートします。
  **HDMI-IN 機能図**
  ![hdmi-in-function](/img/general-tutorial/interface-usage/hdmi-in-function.png)

  アプリケーションのシナリオに応じて、HDMI RX は TIF フレームワークまたはカメラ フレームワークに適応できます。 TIF フレームワークに適応すると画像送信遅延が少なくなり、カメラ フレームワークに適応すると標準のカメラ API が使用できるようになり、ビデオ録画やバックエンド アルゴリズムの統合などのアプリケーションの開発が容易になります。

<span id="doc-section-2" className="armsom-section-anchor" />

## 15.2 HDMI-IN ドライバー コードと DTS 構成 {#152-hdmi-in-driver-code-and-dts-configuration}

### 15.2.1 ドライバー {#1521-driver}

```bash
kernel/drivers/media/platform/rockchip/hdmirx/*
```

### 15.2.2 カーネル構成の構成 {#1522-kernel-config-configuration}

```bash
CONFIG_VIDEO_ROCKCHIP_HDMIRX=y
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 15.3 DTS 構成 {#153-dts-configuration}

### 15.3.1 HDMI RX コントローラーの構成 {#1531-hdmi-rx-controller-configuration}

```c
/* Should work with at least 128MB cma reserved above. */ 
&hdmirx_ctrler { 
    status = "okay"; 
    
    /* Effective level used to trigger HPD: 0-low, 1-high */ 
    hpd-trigger-level = <1>; 
    hdmirx-det-gpios = <&gpio1 RK_PC6 GPIO_ACTIVE_LOW>; 
    pinctrl-names = "default"; 
    pinctrl-0 = <&hdmim1_rx &hdmirx_det>; 
}; 

&pinctrl {
    hdmirx {
        hdmirx_det: hdmirx-det {
            rockchip,pins = <1 RK_PC6 RK_FUNC_GPIO &pcfg_pull_none>;
        };
    };
}
```

### 15.3.2 予約済みメモリ {#1532-reserved-memory}

RK3588 HDMI RX モジュールは物理的に連続したメモリのみを使用でき、少なくとも 128MB の CMA メモリを予約する必要があります。
注: 3840x2160 解像度、RGB888 画像フォーマット、および 4 回転バッファーに基づいて計算されます。

```c
/* If hdmirx node is disabled, delete the reserved-memory node here. */ 
reserved-memory { 
    #address-cells = <2>; 
    #size-cells = <2>; 
    ranges; 
    
    /* Reserve 128MB memory for hdmirx-controller@fdee0000 */ 
    cma { 
        compatible = "shared-dma-pool"; 
        reusable; 
        reg = <0x0 (256 * 0x100000) 0x0 (128 * 0x100000)>; 
        linux,cma-default; 
    }; 
};
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 15.4 HDMI-IN デバッグ {#154-hdmi-in-debugging}

HDMI-IN デバイスはカーネルにビデオデバイスとして登録され、/dev/video20. などのノードが生成されます。v4l2-ctl コマンドでデバイス情報の取得とフレームのキャプチャを行えます。

### 15.4.1 Vすべてのビデオノードを表示 {#1541-view-all-video-nodes}

```bash
ls /dev/video* 
```

### 15.4.2 を見つけてください **rk_hdmirx** デバイス {#1542-find-the-rk_hdmirx-device}

v4l2-ctl -d 引数を使用してビデオ ノードを指定し、-D コマンドを使用してノード情報を表示します。ドライバー名によって、どのノードが rk_hdmirx デバイスであるかを確認できます。


```c
v4l2-ctl -d /dev/video* -D      e.g. v4l2-ctl -d /dev/video20 -D 
```

```bash
armsom@armsom:~$ v4l2-ctl -d /dev/video20 -D
Driver Info:
        Driver name      : rk_hdmirx
        Card type        : rk_hdmirx
        Bus info         : fdee0000.hdmirx-controller
        Driver version   : 5.10.160
        Capabilities     : 0x84201000
                Video Capture Multiplanar
                Streaming
                Extended Pix Format
                Device Capabilities
        Device Caps      : 0x04201000
                Video Capture Multiplanar
                Streaming
                Extended Pix Format
```

### 15.4.3 外部デバイス入力の解像度情報を取得します {#1543-get-the-resolution-information-of-the-external-device-input}

```bash
armsom@armsom:~$ v4l2-ctl -d /dev/video20  -V
Format Video Capture Multiplanar:
        Width/Height      : 1920/1080
        Pixel Format      : 'NV24' (Y/CbCr 4:4:4)
        Field             : None
        Number of planes  : 1
        Flags             : 0x00000080
        Colorspace        : Rec. 709
        Transfer Function : Default
        YCbCr/HSV Encoding: xvYCC 709
        Quantization      : Default
        Plane 0           :
           Bytes per Line : 1920
           Size Image     : 6220800
```

この時点で入力ソースのピクセル形式が「BGR3」であることがわかります。解像度は 1920 * 1080 です。

### 15.4.4 HDMI-IN オーディオおよびビデオのキャプチャ {#1544-hdmi-in-audio-and-video-capture}

次のスクリプトを使用して、HDMI-IN からのオーディオおよびビデオ入力をキャプチャできます。


<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

```bash
#!/bin/bash

trap 'onCtrlC' INT
function onCtrlC () {
    echo 'Ctrl+C is captured'
    killall gst-launch-1.0
    exit 0
}

device_id=$(v4l2-ctl --list-devices | grep -A1 hdmirx | grep -v hdmirx | awk -F ' ' '{print $NF}')
v4l2-ctl -d $device_id --set-dv-bt-timings query 2>&1 > /dev/null
width=$(v4l2-ctl -d $device_id --get-dv-timings | grep "Active width" |awk -F ' ' '{print $NF}')
heigh=$(v4l2-ctl -d $device_id --get-dv-timings | grep "Active heigh" |awk -F ' ' '{print $NF}')

es8388_card=$(aplay -l | grep "es8388" | cut -d ':' -f 1 | cut -d ' ' -f 2)
hdmi0_card=$(aplay -l | grep "hdmi0" | cut -d ':' -f 1 | cut -d ' ' -f 2)
hdmi1_card=$(aplay -l | grep "hdmi1" | cut -d ':' -f 1 | cut -d ' ' -f 2)
hdmiin_card=$(arecord -l | grep "hdmiin" | cut -d ":" -f 1 | cut -d ' ' -f 2)

DISPLAY=:0.0 gst-launch-1.0 v4l2src device=${device_id} io-mode=4 ! videoconvert \
    ! video/x-raw,format=NV12,width=${width},height=${heigh} \
    ! videoscale ! video/x-raw,width=1280,height=720 \
    ! autovideosink sync=false 2>&1 > /dev/null &

gst-launch-1.0 alsasrc device=hw:${hdmiin_card},0 ! audioconvert ! audioresample ! queue \
    ! tee name=t ! queue ! alsasink device="hw:${hdmi0_card},0" \
    t. ! queue ! alsasink device="hw:${hdmi1_card},0" &

while true
do
    sleep 10
done
```

</details>


![hdmiin-image](/img/general-tutorial/interface-usage/hdmiin-image.png)

<div className="armsom-image-caption">hdmi入力画像</div>

