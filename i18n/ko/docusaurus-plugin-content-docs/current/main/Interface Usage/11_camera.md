---
description: "카메라 사용에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 임베디드 개발 참조를 찾아보세요."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Camera Usage"]
image: /img/armsom-social-card.png
sidebar_label: "11. 카메라 사용"
slug: /interface-usage/camera
sidebar_position: 11
---

# 11. 카메라 사용 {#11-camera-usage}

MIPI-CSI(Mobile Industry Processor Interface - Camera Serial Interface)는 이미지 센서와 프로세서를 연결하는 데 사용되는 고속, 저전력 인터페이스 표준으로 모바일 장치, 임베디드 시스템 및 기타 전자 장치에 널리 적용됩니다. MIPI-CSI는 고해상도 비디오와 이미지를 카메라 모듈에서 프로세서로 전송하는 빠르고 효율적인 방법을 제공합니다.

MIPI-CSI 인터페이스는 다음 구성 요소로 구성됩니다.

- 데이터 라인(D0, D1, D2 등): 이 데이터 라인은 카메라에서 프로세서로 이미지 데이터를 전송하는 데 사용됩니다.
- 클록 라인(CLK): 클록 라인은 카메라와 프로세서 사이에 동기화 신호를 제공합니다.
- MIPI-CSI 수신기(CSI-수신기): 프로세서에 위치한 수신기는 MIPI 데이터 및 클럭 신호를 수신합니다.
- MIPI-CSI 송신기(CSI-Transmitter): 카메라에 있는 송신기는 이미지 데이터를 프로세서로 보냅니다.
- MIPI-CSI 표준은 특정 구현(예: MIPI-CSI2 또는 MIPI-CSI3)에 따라 다양한 데이터 속도를 지원합니다.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">11.1 카메라 사용 예</a><a href="#doc-section-2">11.2 RK3588 하드웨어 경로 블록 다이어그램</a><a href="#doc-section-3">11.3 RK3588 카메라 경로:</a><a href="#doc-section-4">11.4 링크 분석:</a><a href="#doc-section-5">11.5 카메라 정보 확인</a><a href="#doc-section-6">11.6 카메라 미리보기</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 11.1 카메라 사용 예 {#111-camera-usage-example}

### 11.1.1 카메라 핀 {#1111-camera-pins}

ArmSoM MIPI-CSI를 지원하는 제품은 [ArmSoM 카메라 모듈1](./armsom-camera-module1).

ArmSoM 제품에서는 MIPI-CSI 핀 1가 카메라 모듈의 1핀에 연결됩니다.

![cm5-camera](/img/general-tutorial/interface-usage/cm5-camera.png)

<div className="armsom-image-caption">cm5-카메라</div>


### 11.1.2 카메라 통신 인터페이스 활성화 {#1112-enabling-camera-communication-interface}

최신 ArmSoM SDK로 만든 Debian 12 및 Ubuntu 22.04 이미지에서는 다음 두 방법 중 하나를 선택하세요.

**메뉴에서 설정** — 터미널에서 [`sudo armsom-overlay`](/advanced-manual/overlay#menu-config) 명령을 실행하세요. 보드 모델과 배선에 맞는 MIPI-CSI 항목을 선택하고 변경 사항을 저장한 후 보드를 재부팅하세요.

**수동 설정** — 텍스트 편집기에서 `/boot/uEnv/uEnv.txt` 파일을 열고 아래 예시를 참고하여 보드에 맞게 수정하세요.

```bash
sudo vi /boot/uEnv/uEnv.txt
```

이 SiGE5 예시에서는 J12(CAM0)에서만 ArmSoM Camera Module 1(OV13850)을 활성화합니다.

```ini
# armsom-camera-m1 (OV13850, J12 CAM0)
dtoverlay=/dtb/overlay/rk3576-armsom-sige5-armsom-camera-m1-ov13850-cs0-overlay.dtbo
# armsom-camera-m1 (OV13850, J25 CAM1)
#dtoverlay=/dtb/overlay/rk3576-armsom-sige5-armsom-camera-m1-ov13850-cs1-overlay.dtbo
```

J12의 다른 카메라 항목은 주석 처리한 상태로 두세요. 파일을 저장하고 재부팅하세요.

```bash
// Run sync first
armsom@armsom:~$ sync
armsom@armsom:~$ sudo reboot
```

:::tip
- **Q:** 시스템 전원을 직접 끄면 파일이 수정되지 않거나 오버레이 시스템이 시작되지 않을 위험이 있습니까?
- **A:** 전원을 끄거나 강제 종료 시 메모리(RAM)에서 스토리지(예: 하드 드라이브 또는 SSD)로 파일이 동기화되지 않았을 가능성이 있습니다. 운영 체제는 일반적으로 데이터를 메모리에 저장하고 주기적으로 디스크에 씁니다. 이 문제를 방지하려면 다음을 실행하는 것이 좋습니다. `sync` 전원을 끄거나 종료하기 전에 모든 데이터가 디스크에 기록되도록 하려면 종료하기 전에 명령을 실행하십시오.

:::

- **ArmSoM Camera-Module1이 활성화되어 있는지 확인하세요.**

활성화한 후 `armsom-camera-module1` 장치 트리 오버레이 및 보드 재부팅 후 카메라 모듈이 연결되고 전원이 켜지면 부팅 로그를 확인할 수 있습니다.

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

## 11.2 RK3588 하드웨어 경로 블록 다이어그램 {#112-rk3588-hardware-path-block-diagram}

![rockchip-camera-hardware-phy](/img/general-tutorial/interface-usage/camera-hardware-phy.png)

<div className="armsom-image-caption">rockchip-카메라-하드웨어-phy</div>


- RK3588는 2 ISP 하드웨어 모듈을 지원하며, 각 ISP 장치는 여러 가상 노드를 가상화할 수 있습니다. 소프트웨어는 각 경로의 DDR에서 이미지 데이터를 차례로 읽고 ISP를 통해 처리합니다. 다중 카메라 솔루션의 경우 데이터 흐름을 두 ISP에 균등하게 분배하는 것이 좋습니다.

- 리드백(Readback): VICAP을 거쳐 DDR에 수집되는 데이터를 말하며, 애플리케이션이 데이터를 얻은 후 버퍼 주소가 ISP로 푸시되고 ISP가 DDR에서 이미지 데이터를 얻습니다.

<span id="doc-section-3" className="armsom-section-anchor" />

## 11.3 RK3588 카메라 경로: {#113-rk3588-camera-path}

**다중 센서 지원:**

- 단일 하드웨어 ISP는 최대 4 다중화 경로를 지원하며, ISP 다중화에 지원되는 해상도는 다음과 같습니다.
- 2 경로 다중화: 최대 해상도 3840x2160, DTS 해당 구성 2 rkisp_vir 장치.
- 3 또는 4 경로 다중화: 최대 해상도 2560x1536, DTS 해당 구성 3 또는 4 rkisp_vir 장치.
- 하드웨어는 최대 7 센서 경로(6 MIPI + 1 DVP) 수집을 지원하며, 여러 센서에 대한 소프트웨어 경로는 다음과 같습니다.

**다음 다이어그램은 최대 7 카메라를 지원할 수 있는 RK3588 카메라 연결 링크를 보여줍니다.**
![rockchip-camera-entity](/img/general-tutorial/interface-usage/camera-entity.png)

<div className="armsom-image-caption">rockchip-카메라-엔티티</div>


<span id="doc-section-4" className="armsom-section-anchor" />

## 11.4 링크 분석: {#114-link-analysis}

![rockchip-camera-entity-single](/img/general-tutorial/interface-usage/camera-entity-single.png)

<div className="armsom-image-caption">rockchip-카메라-엔티티-단일</div>


- 그림에서: mipi 카메라2---&gt; <font color="red" size="3">csi2_dphy1</font> ---> mipi2_csi2 ---> rkcif_mipi_lvds2--->rkcif_mipi_lvds2_sditf --->rkisp0_vir2

- 해당 노드: imx415 ---&gt; <font color="red" size="3">csi2_dphy0</font> ---> mipi2_csi2 ---> rkcif_mipi_lvds2--->rkcif_mipi_lvds2_sditf --->rkisp0_vir2

- 링크 관계: 센서---&gt; csi2 dphy---&gt;MIPI csi 호스트---&gt;vicap

- 솔리드 링크 분석: 카메라 센서 ---&gt; dphy ---&gt; mipi_csi2 모듈이 mipi 프로토콜을 구문 분석합니다 ---&gt; vicap <font color="red" size="3">(rkcif 노드는 vicap을 나타냄)</font>

- 점선 링크 분석: vicap ---&gt; rkcif_mipi_lvds2_sditf ---&gt; isp

:::tip

각 vicap 노드와 ISP 간의 연결 관계는 해당 관계에 대응되도록 가상으로 생성된 XXX_sditf 노드로 표시됩니다.

:::


<span id="doc-section-5" className="armsom-section-anchor" />

## 11.5 카메라 정보 확인 {#115-check-camera-information}

### 11.5.1 I2C 버스에 카메라가 장착되어 있는지 확인하세요. {#1151-check-if-camera-is-mounted-on-the-i2c-bus}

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

### 11.5.2 토폴로지 확인 {#1152-check-topology}

```bash
root@armsom:/home/armsom# media-ctl -d /dev/media0 -p
```

### 11.5.3 Sys 파일 시스템에서 파일 확인 {#1153-check-files-in-sys-filesystem}

커널은 카메라에 대한 장치 정보 설명 파일을 할당합니다. `/sys/class/video4linux` 디렉토리.

```bash
armsom@armsom:~$ grep ov13850 /sys/class/video4linux/v*/name
/sys/class/video4linux/v4l-subdev2/name:m00_b_ov13850 5-0010
```

카메라에 해당하는 비디오 노드를 찾습니다.

```bash
armsom@armsom:~$ grep "" /sys/class/video4linux/v*/name | grep mainpath
/sys/class/video4linux/video22/name:rkisp_mainpath
/sys/class/video4linux/video31/name:rkisp_mainpath
```

ArmSoM-Sige5에서 듀얼 카메라 노드는 video22 및 video31입니다.

### 11.5.4 모든 카메라 장치 찾기 {#1154-find-all-camera-devices}


<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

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


여기, `/dev/video22` 그리고 `/dev/video31` 카메라 장치입니다.

### 11.5.5 미리보기에 지원되는 형식 확인 {#1155-check-supported-formats-for-preview}

다음은 video22 노드에 있는 ov13850 카메라의 쿼리 결과입니다.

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

### 11.5.6 V모든 기기 정보 보기 {#1156-view-all-device-information}


<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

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


### 11.5.7 다른 해상도로 전환 {#1157-switch-to-other-resolutions}

OV13850은 다양한 출력 해상도를 지원하며 기본값은 2112/1568입니다. 이제 출력 해상도를 4224x3136으로 변경합니다.
```
media-ctl -d /dev/media0 --set-v4l2 '"m00_b_ov13850 5-0010":0[fmt:SBGGR10_1X10/4224x3136]'
media-ctl -d /dev/media2 --set-v4l2 '"rkcif-mipi-lvds1":0[fmt:SBGGR10_1X10/4224x3136]'
```
다른 해상도도 위와 같은 방법으로 설정할 수 있습니다

### 11.5.8 카메라 캡처 {#1158-camera-capture}
ArmSoM Sige7에서 카메라 미리보기 명령은 다음과 같습니다.

- RKAIQ 시작 3서비스:

```bash
systemctl restart rkaiq_3A.service
```
- 스크린샷：
```bash
v4l2-ctl -d /dev/video22 --set-fmt-video=width=2112,height=1568,pixelformat=NV12 --stream-mmap=3 --stream-skip=30 --stream-to=/mnt/output.yuv --stream-count=1 --stream-poll
```
이렇게 하면 ISP를 사용하여 yuv 파일을 좋은 결과로 처리할 수 있습니다.

![rockchip-camera-gts](/img/general-tutorial/interface-usage/camera-gts.png)

<div className="armsom-image-caption">rockchip-카메라-gts</div>


<span id="doc-section-6" className="armsom-section-anchor" />

## 11.6 카메라 미리보기 {#116-preview-camera}
다음 명령 형식, 해상도 및 프레임 속도는 실제 필요에 따라 수정될 수 있습니다.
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

## 11.7 카메라 애플리케이션 개발 {#117-camera-application-development}

고객은 필요에 따라 카메라 관련 애플리케이션을 개발할 수 있습니다. 다음은 Qt를 사용하여 개발된 듀얼 카메라 애플리케이션의 예입니다.

![rockchip-camera-two](/img/general-tutorial/interface-usage/camera-two.png)

<div className="armsom-image-caption">록칩 카메라 2</div>


:::tip

현재 Armbian 시스템은 3A 서비스를 지원하지 않으므로 카메라 영상 보정을 위한 ISP 보정을 활성화할 수 없습니다. 카메라 기능이 필요한 고객은 Rockchip에서 공식적으로 지원하는 Debian 시스템을 사용할 수 있습니다. Debian에서 카메라가 지원되지 않는 경우 고객은 ArmSoM 공식 지원팀에 문의하여 도움을 받을 수 있습니다.

:::
