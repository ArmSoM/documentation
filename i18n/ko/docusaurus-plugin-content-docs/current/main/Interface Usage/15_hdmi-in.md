---
description: "HDMI-IN 사용법에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 임베디드 개발 참조를 찾아보세요."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "HDMI-IN Usage"]
image: /img/armsom-social-card.png
sidebar_label: "15. HDMI-IN 사용법"
slug: /interface-usage/hdmi-in
sidebar_position: 15
---

# 15.HDMI-IN 사용법 {#15hdmi-in-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">15.1 HDMI-IN 소개</a><a href="#doc-section-2">15.2 HDMI-IN 드라이버 코드 및 DTS 구성</a><a href="#doc-section-3">15.3 DTS 구성</a><a href="#doc-section-4">15.4 HDMI-IN 디버깅 중</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 15.1 HDMI-IN 소개 {#151-hdmi-in-introduction}

- HDMI IN 기능은 HDMI 신호를 MIPI 신호로 변환하여 수신하는 브리지 칩을 통해 구현될 수 있습니다.

- RK3588에는 브리지 칩 없이도 HDMI 신호를 직접 수신할 수 있는 HDMI RX 모듈이 내장되어 있습니다.

- ArmSoM 시리즈 제품에서는 ArmSoM-W3이 HDMI-IN 기능을 지원합니다.
  **HDMI-IN 기능 다이어그램**
  ![hdmi-in-function](/img/general-tutorial/interface-usage/hdmi-in-function.png)

  애플리케이션 시나리오에 따라 HDMI RX는 TIF 프레임워크 또는 카메라 프레임워크에 적응할 수 있습니다. TIF 프레임워크에 적응하면 이미지 전송 지연이 낮아지고, 카메라 프레임워크에 적응하면 표준 카메라 API를 사용할 수 있으므로 비디오 녹화 및 백엔드 알고리즘 통합과 같은 애플리케이션을 더 쉽게 개발할 수 있습니다.

<span id="doc-section-2" className="armsom-section-anchor" />

## 15.2 HDMI-IN 드라이버 코드 및 DTS 구성 {#152-hdmi-in-driver-code-and-dts-configuration}

### 15.2.1 운전사 {#1521-driver}

```bash
kernel/drivers/media/platform/rockchip/hdmirx/*
```

### 15.2.2 커널 구성 구성 {#1522-kernel-config-configuration}

```bash
CONFIG_VIDEO_ROCKCHIP_HDMIRX=y
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 15.3 DTS 구성 {#153-dts-configuration}

### 15.3.1 HDMI RX 컨트롤러 구성 {#1531-hdmi-rx-controller-configuration}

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

### 15.3.2 예약된 메모리 {#1532-reserved-memory}

RK3588 HDMI RX 모듈은 물리적으로 연속된 메모리만 사용할 수 있으며 최소 128MB의 CMA 메모리를 예약해야 합니다.
참고: 3840x2160 해상도, RGB888 이미지 형식 및 4 회전 버퍼를 기준으로 계산되었습니다.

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

## 15.4 HDMI-IN 디버깅 중 {#154-hdmi-in-debugging}

HDMI-IN 장치는 커널에 비디오 장치로 등록되며 /dev/video20. 등의 노드가 생성됩니다. v4l2-ctl 명령으로 장치 정보를 확인하고 프레임을 캡처할 수 있습니다.

### 15.4.1 V모든 동영상 노드 보기 {#1541-view-all-video-nodes}

```bash
ls /dev/video* 
```

### 15.4.2 찾기 **rk_hdmirx** 장치 {#1542-find-the-rk_hdmirx-device}

v4l2-ctl -d 인수를 사용하여 비디오 노드를 지정하고 -D 명령을 사용하여 노드 정보를 확인합니다. 드라이버 이름을 통해 어떤 노드가 rk_hdmirx 장치인지 확인할 수 있습니다.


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

### 15.4.3 외부기기 입력의 해상도 정보 얻기 {#1543-get-the-resolution-information-of-the-external-device-input}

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

이때 입력 소스의 픽셀 포맷이 'BGR3'인 것을 확인할 수 있습니다. 해상도는 1920 * 1080입니다.

### 15.4.4 HDMI-IN 오디오 및 비디오 캡처 {#1544-hdmi-in-audio-and-video-capture}

다음 스크립트를 사용하여 HDMI-IN의 오디오 및 비디오 입력을 캡처할 수 있습니다.


<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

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

<div className="armsom-image-caption">hdmiin 이미지</div>

