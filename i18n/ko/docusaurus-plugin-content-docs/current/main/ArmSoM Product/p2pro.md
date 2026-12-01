---
title: "ArmSoM P2 Pro | RK3308 오디오 및 IoT 개발 보드 문서"
description: "ArmSoM-P2pro는 64비트 쿼드 코어 ARM Cortex-A35 프로세서, USB, 이더넷, 블루투스, 무선 연결 및 음성 감지 엔진이 탑재된 Rockchip RK3308B-S로 구동됩니다. 풍부한 오디오 인터페이스(예: MIC/PDM/SPDIF/I2S),RK3308는 IoT 및 음성 애플리케이션에 이상적인 제품입니다." 
keywords: [armsom, armsom-p2pro, rockchip, open source router，open source hardware]
sidebar_label: "P2pro"
sidebar_position: 12
slug: /armsom-p2pro
image: /img/link/p2pro.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
---

# 제품소개 {#product-introduction}

5분 안에 P2pro에 대해 알아보세요.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">개요</a><a href="#doc-section-2">하드웨어</a><a href="#doc-section-3">자원</a><a href="#doc-section-4">사용설명서</a><a href="#doc-section-5">샘플 구매</a><a href="#doc-section-6">다른 사람들은 P2 pro에 대해 뭐라고 말합니까?</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 개요 {#overview}

ArmSoM-P2pro는 64비트 쿼드 코어 ARM Cortex-A35 프로세서, USB, 이더넷, 블루투스, 무선 연결 및 음성 감지 엔진이 탑재된 Rockchip RK3308B-S로 구동됩니다. 풍부한 오디오 인터페이스(예: MIC/PDM/SPDIF/I2S),RK3308는 IoT 및 음성 애플리케이션에 이상적인 제품입니다. ArmSoM-p2pro는 512MB DDR3 RAM을 사용하고 운영 체제 저장소로 eMMC(옵션) 또는 SD 카드를 사용합니다.

![ArmSoM-P2pro](/img/link/p2pro.jpg)

<div className="armsom-image-caption">ArmSoM-P2pro</div>


### 주요 매개변수 {#key-parameters}

- **SoC**: Rockchip RK3308
- **CPU**: 쿼드코어 ARM Cortex-A35@ 1.2GHz, 28nm
- **RAM**: 512MB DDR3
- **플래시**: 8GB eMMC, 선택사항
- **WiFi 및 블루투스**: 802.11 a/b/g/n/ac & BT5.0 (AP6256)
- **작동 전압**: 넓은 범위의 입력 전압, 5V (전압 허용 오차 ±5%)  
- **작동 온도**: 0°C ~ 70°C
- **운영 체제**: 
  - **Rockchip에서 공식적으로 지원함**: Debian11, Buildroot
  - **제3자 지원**: istoreos (openwrt)
- **무게**: 42g
- **크기**: 52.5mm × 65mm 

<span id="doc-section-2" className="armsom-section-anchor" />

## 하드웨어 {#hardware}

### 하드웨어 인터페이스 {#hardware-interface}

![armsom-p2pro-layout](/img/link/armsom-p2pro-layout.png)  

<div className="armsom-image-caption">armsom-p2pro 레이아웃</div>


:::tip

P2pro의 PoE 모듈과 eMMC 모듈은 옵션 액세서리입니다.

:::

### rk3308b-s 블록 선도 {#rk3308b-s-block-diagram}

<details>
    <summary>
      rk3308b-s 블록 선도
    </summary>
    <img
  src="/img/sige/rk3308b-s.png"
  alt="rk3308b-s block diagram"
  className="session-details-live-video"/>
</details>

### 하드웨어 사양   {#hardware-spec}

<details>
    <summary>
      P2pro 하드웨어 사양
    </summary>

|         모델         |                        ArmSoM-p2 프로                         |
| :-------------------: | :----------------------------------------------------------: |
|          SoC          |                      록칩 RK3308B-S                      |
|          CPU          |               쿼드코어 ARM Cortex-A35@1.3GHz                |
|          RAM          |                      256MB/512MB, DDR3                       |
|         플래시         |      8GB, eMMC 선택 사항입니다. MicroSD 카드 확장 지원      |
|      네트워킹       | 1x 100Mbit/s 이더넷(PoE 옵션),802.11 a/b/g/n/ac 및 BT5.0 (AP6256) |
|          USB          |                   1x USB 2.0,1x USB C형                   |
|      오디오 입력      |        8x MIC(40PIN 헤더),1x PDM/I2S(40PIN 헤더)         |
|     오디오 출력      | 2x 라인 출력(40PIN 헤더),1x SPDIF 출력(40PIN 헤더),1x 오디오 잭 |
|   기타 인터페이스    | 1x SPI/UART(12PIN 헤더),1x I2S(40PIN 헤더;8채널,SDI=4CH,SDO=4CH),1x I2C(12PIN 헤더),1x UART(12PIN 헤더),2x PWM(12PIN 헤더),1x ADC(40PIN 헤더) |
|        버튼        |              1x 재설정 버튼,1x 복구 버튼              |
|          LED          |                         1x LED(RGB)                          |
|     전원공급장치      |                      USB C형(5V/2A)                       |
|          OS           |                 Debian11, Buildroot,istoreos                 |
|      치수       |                        65mm x 52.5mm                         |
|        무게         |                             30g                              |
| 작동 온도 |                          0°C ~ 70°C                          |

</details>


### 하드웨어 핀 정의    {#hardware-pin-definition}

<details>
    <summary>
        40-핀번호 GPIO
    </summary>
   
<div className='gpio_style'>

| GPIO 숫자 |               기능               |               핀               |               핀               |            기능             | GPIO 숫자 |
| :---------: | :----------------------------------: | :-----------------------------: | :-----------------------------: | :-----------------------------: | :---------: |
|             |                +3.3V                 |  <div className='red'>1</div>   |  <div className='red'>2</div>   |              +5.0V              |             |
|             |             ADC_KEY_IN1              | <div className='green'>3</div>  |  <div className='red'>4</div>   |              +5.0V              |             |
|     69      |       GPIO2_A5 / I2S0_SCLK_TX        | <div className='green'>5</div>  | <div className='black'>6</div>  |       SPDIF_TX / GPIO0_C1       |     17      |
|     70      |  I2S0_SCLK_RX / GPIO2_A6 / PDM_CLK   | <div className='green'>7</div>  | <div className='green'>8</div>  |     I2S0_LRCK_TX / GPIO2_A7     |     71      |
|     68      | I2S0_8CH_MCLK / GPIO2_A4 / I2S0_MCLK | <div className='black'>9</div>  | <div className='green'>10</div> |     I2S0_LRCK_RX / GPIO2_B0     |     72      |
|     73      |         GPIO2_B1 / I2S0_SDO0         | <div className='green'>11</div> | <div className='green'>12</div> | PDM_SDI0 / GPIO2_B5 / I2S0_SDI0 |     77      |
|     74      |         GPIO2_B2 / I2S0_SDO1         | <div className='green'>13</div> | <div className='black'>14</div> | PDM_SDI1 / GPIO2_B6 /I2S0_SDI1  |     78      |
|     75      |         GPIO2_B3 / I2S0_SDO2         | <div className='green'>15</div> | <div className='green'>16</div> | PDM_SDI2 / GPIO2_B7 / I2S0_SDI2 |     79      |
|     76      |         GPIO2_B4 / I2S0_SDO3         | <div className='green'>17</div> | <div className='green'>18</div> | GPIO2_C0 / PDM_SDI3 / I2S0_SDI3 |     80      |
|             |                 GND                  | <div className='green'>19</div> | <div className='black'>20</div> |               GND               |             |
|             |              LINEOUT_L               | <div className='green'>21</div> | <div className='green'>22</div> |            LINEOUT_R            |             |
|             |               MICBIAS1               | <div className='green'>23</div> | <div className='green'>24</div> |            MICBIAS2             |             |
|             |                MICP1                 | <div className='green'>25</div> | <div className='green'>26</div> |              MICN1              |             |
|             |                MICP2                 | <div className='green'>27</div> | <div className='green'>28</div> |              MICN2              |             |
|             |                MICP3                 | <div className='green'>29</div> | <div className='green'>30</div> |              MICN3              |             |
|             |                MICP4                 | <div className='green'>31</div> | <div className='green'>32</div> |              MICN4              |             |
|             |                MICP5                 | <div className='green'>33</div> | <div className='green'>34</div> |              MICN5              |             |
|             |                MICP6                 | <div className='green'>35</div> | <div className='green'>36</div> |              MICN6              |             |
|             |                MICP7                 | <div className='green'>37</div> | <div className='green'>38</div> |              MICN7              |             |
|             |                MICP8                 | <div className='green'>39</div> | <div className='green'>40</div> |              MICN8              |             |

</div>  
</details>
 
<details>
    <summary>
        12-핀번호 GPIO
    </summary>
   
<div className='gpio_style'>

| GPIO 숫자 |                           기능                           |               핀               |               핀               |          기능          | GPIO 숫자 |
| :---------: | :----------------------------------------------------------: | :-----------------------------: | :-----------------------------: | :------------------------: | :---------: |
|     65      |                UART0_TX / GPIO2_A1 / SPI0_TX                 | <div className='green'>1</div>  | <div className='green'>2</div>  |    I2C1_SDA / GPIO0_B3     |     11      |
|     64      |                UART0_RX / GPIO2_A0 / SPI0_RX                 | <div className='green'>3</div>  | <div className='green'>4</div>  |    I2C1_SCL / GPIO0_B4     |     12      |
| 57 |           SPI2_CS / I2C0_SCL / GPIO1_D1 / UART1_TX           | <div className='green'>5</div>  |  <div className='red'>6</div>   |        VCC_IO +3.3V        | |
| 56 |          SPI2_CLK / I2C0_SDA / GPIO1_D0 / UART1_RX           | <div className='green'>7</div>  | <div className='black'>8</div>  |            GND             |             |
|     55      | JTAG_TMS / <div className='orange-txt'>UART2_TX_M0</div> / GPIO1_C7 / SPI2_TX | <div className='green'>9</div>  | <div className='green'>10</div> | PWM2 / GPIO0_B7 / I2C3_SDA |     15      |
|     54      | JTAG_TCK / <div className='orange-txt'>UART2_RX_M0</div> / GPIO1_C6 / SPI2_RX | <div className='green'>11</div> | <div className='green'>12</div> |  PWM3 / GPIO0_C0 / IR_RX   |     16      |
</div>   
  
</details>

<span id="doc-section-3" className="armsom-section-anchor" />

## 자원 {#resources}

### 소스 코드 {#source-code}

<div class="cards">
<a href="https://github.com/ArmSoM/armsom-p2pro-bsp" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>소스 코드</h2>
            <p>Armbian Linux 빌드 프레임워크</p>
        </div>
    </div>
</a>
</div>

### 공식 이미지 {#official-image}

ArmSoM 팀은 공식 운영체제로 Debian Bullseye를 사용합니다.[이미지를 플래시하는 방법](https://docs.armsom.org/getting-start/flash-img)📤

#### 다운로드 {#download}

다음 시스템은 ArmSoM 공식에 의해 테스트되고 검증되었습니다.

네트워크 디스크 주소: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>구글 드라이브 링크</span>
</a>

| 로고  | 설명  | 다운로드|
|:--------: | :---------: | :--------:  | 
| ![Debian 11](/img/sige/debian11-1.png) | **Debian 11 P2pro의 경우:** <br/>Debian 11(불스아이) 시스템 이미지. 공유 드라이브에서 일치하는 제품 폴더를 엽니다. 사용 가능한 버전과 데스크톱 변형이 여기에 나열됩니다. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### 제3자 시스템   {#third-party-system}

| 로고  | 설명  | 다운로드|
|:--------: | :---------: | :--------:  | 
|오픈워트 | **P2pro용 Openwrt:** <br/>Openwrt는 강력한 네트워크 구성 요소와 확장성을 갖춘 고도로 모듈화되고 자동화된 임베디드 Linux 시스템입니다. |[Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

### 하드웨어 리소스 {#hardware-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>p2pro SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>p2pro 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>p2pro SMD</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📑</i>
        </div>
        <div class="content">
            <h2>데이터시트</h2>
        </div>
    </div>
</a>
</div>
<br/>

:::tip
 버전 변경 내역
v1.0은 내부 버전입니다(지금은 공개하지 않음)  
:::

<span id="doc-section-4" className="armsom-section-anchor" />

## 사용설명서 {#user-manual}

P2pro 사용자 매뉴얼은 사용자가 P2pro에 필요한 기본적인 사용법과 준비 작업을 이해할 수 있도록 도와줍니다. 

해당 모델과 하드웨어 버전은 P2pro 구매 시 보드에 인쇄되어 있습니다.

이 문서에서는 가능한 한 자세하게 제품 정보 개요를 제공합니다.

### 시작하기 {#getting-started}

ArmSoM-P2pro 사용을 시작하기 전, 다음 사항을 준비해주세요.

#### 도구 준비 {#tool-preparation}

* P2pro 메인보드
* 전원 공급 장치: USB Type-C
  * 지원 5V/2A
* 시스템 설치(하나 선택) 
  * MicroSD 카드/TF 카드 부팅
    * MicroSD 카드/TF 카드, 클래스 10 이상, 최소 8GB SDHC 및 카드 리더기
    * 다음은 ArmSoM 팀에서 테스트하고 검증한 고속 TF 카드입니다.
      * SanDisk 32GB TF(MicroSD)(개발자 권장)
      * SanDisk 32GB TF(MicroSD) 운전 기록 장치 및 보안 감시 전용 저장 카드(장기 주행 권장)
      * 샌디스크 TF 8G Class10 microSD
      * Sandisk TF 128G Class10 microSD XC TF 128G 48MB/S:
  * 온보드 eMMC 부팅  
    * USB Type-C 데이터 케이블, 컴퓨터에 연결된 P2pro typec 포트, 이미지 쓰기.

#### 선택적 옵션 {#optional-options}

* 이더넷 케이블
  * P2pro는 최대 100M의 이더넷 액세스를 지원합니다.
  * 네트워크 케이블은 P2pro를 로컬 네트워크와 인터넷에 연결하는 데 사용됩니다.
* 무선와이파이
  * P2pro는 무선 인터넷 접속을 지원하며, 802.11 a/b/g/n/ac & BT5.0 (AP6256)을 지원합니다.
* 오디오 케이블
  * 표준 3.5 mm 잭을 사용하면 스피커나 헤드폰을 통해 오디오를 재생할 수 있습니다.
* USB-A - USB-C 데이터 케이블

### 이미지 깜박임  {#image-flashing}

<div class="cards">
    <a href="./getting-start/flash-img" class="card-link">
        <div class="card">
            <div class="icon">
                <i>🎇</i>
            </div>
            <div class="content">
                <h2>플래시 시스템 이미지</h2>
            </div>
        </div>
    </a>
</div>


### 인터페이스 설정  {#interface-setup}

ArmSoM-P2pro를 처음 사용하는 경우 다음 사항을 숙지하세요. [주변기기 인터페이스](#하드웨어 인터페이스) 먼저 다음 내용을 더 잘 이해하세요.

#### 100M 이더넷   {#100m-ethernet}

유선 이더넷 액세스를 사용하는 경우 네트워크 케이블을 ArmSoM-P2pro의 RJ45 포트에 삽입하면 네트워크 포트 표시등이 깜박이면서 하드웨어가 제대로 연결되었음을 나타냅니다.  

수동으로 이더넷 구성

- 루트 사용자로 전환  

```bash 
sudo su
```

- ifconfig 명령으로 이더넷이 제대로 작동하는지 확인하면 네트워크 카드 eth0과 이더넷 IP 주소가 표시됩니다. 또한 ping 도구를 사용하여 네트워크가 연결되어 있는지 확인합니다.

```bash
ifconfig
ping www.baidu.com  
```

- 핑이 안되면 시도해 보세요

```bash 
$ sudo dhclient eth0
```

#### 디버그 직렬 포트    {#debug-serial-port}

디버그 직렬 포트 위치는 12 핀 헤더의 9 및 11 핀입니다.

| P2pro           | 연결 | 직렬 모듈 |
| --------------- | ---------- | ------------- |
| **GND** (핀 8) | --->      | GND           |
| **TX** (핀 9)  | --->      | RX            |
| **RX** (핀 11) | --->      | TX            |

![armsom-p2pro-debug](/img/link/armsom-p2pro-debug.png)  

<div className="armsom-image-caption">armsom-p2pro-디버그</div>


#### WIFI {#wifi}
```
# 1. Open the WIFI
root@linaro-alip:/# nmcli r wifi on
# 2. Scan WIFI
root@linaro-alip:/# nmcli dev wifi
# 3. Connect to WIFI network
root@linaro-alip:/# nmcli dev wifi connect "wifi_name" password "wifi_password"
```

| p2pro 와이파이       | 2.4G  | 5G |
| --------------- | ----- | ------ |
| 데비안 | 송신 25 Mbps 수신 46 Mbps | 송신 130 Mbps 수신 132 Mbps  |
| 이스토어로스  | 송신 131 Mbps 수신 130 Mbps | 송신 194 Mbps 수신 193 Mbps|

#### BT {#bt}

```
# 1. Activate Bluetooth
root@linaro-alip:/# service bluetooth start
# 2. Enter bluetoothctl
root@linaro-alip:/# bluetoothctl
# 3. Enter the following command to connect
root@linaro-alip:/# power on
root@linaro-alip:/# agent on
root@linaro-alip:/# default-agent
root@linaro-alip:/# scan on
root@linaro-alip:/# pair yourDeviceMAC
```

#### 오디오 {#audio}

**시스템의 사운드 카드 보기: ** 

```bash
root@linaro-alip:~# aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchiprk3308a [rockchip,rk3308-acodec], device 0: dailink-multicodecs ff560000.acodec-0 [dailink-multicodecs ff560000.acodec-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 7: Loopback [Loopback], device 0: Loopback PCM [Loopback PCM]
  Subdevices: 8/8
  Subdevice #0: subdevice #0
  Subdevice #1: subdevice #1
  Subdevice #2: subdevice #2
  Subdevice #3: subdevice #3
  Subdevice #4: subdevice #4
  Subdevice #5: subdevice #5
  Subdevice #6: subdevice #6
  Subdevice #7: subdevice #7
card 7: Loopback [Loopback], device 1: Loopback PCM [Loopback PCM]
  Subdevices: 8/8
  Subdevice #0: subdevice #0
  Subdevice #1: subdevice #1
  Subdevice #2: subdevice #2
  Subdevice #3: subdevice #3
  Subdevice #4: subdevice #4
  Subdevice #5: subdevice #5
  Subdevice #6: subdevice #6
  Subdevice #7: subdevice #7

```

**음악을 틀다**

```
root@linaro-alip:/# aplay -D plughw:0,0  ./usr/share/sounds/alsa/Rear_Right.wav
```

#### USB 인터페이스   {#usb-interface}

ArmSoM-P2pro는 USB 2.0 포트를 제공합니다.

#### 마이크 인터페이스 {#mic-interface}

![armsom-p2pro-8mic](/img/link/armsom-p2pro-8mic.jpg)

<div className="armsom-image-caption">armsom-p2pro-8마이크</div>


**내장 코덱 이득 모두 보기**

```
amixer contents
```

헤드폰 출력 사운드가 너무 낮습니다.

코덱의 현재 왼쪽 및 오른쪽 채널 출력 게인을 확인합니다.
```
amixer cget name='DAC HPOUT Left Volume'
amixer cget name='DAC HPOUT Right Volume'
```

필요에 따라 기본 게인을 조정합니다.
```
amixer cset name='DAC HPOUT Left Volume' 18
amixer cset name='DAC HPOUT Right Volume' 18
```

볼륨 조정(백분율):

```
amixer cset name='Master Playback Volume' 40
```

**녹음**

내장 코덱에 대한 마이크 게인 조정

- 그룹 0: mic1/mic2; 그룹 1: mic3/mic4; 그룹 2: mic5/mic6; 그룹 3: mic7/mic8

- 접두사 "ADC MIC"는 전면 스테이지 MIC PGA의 선형 이득 조정을 나타냅니다.

- 접두사 "ADC ALC"는 백스테이지 ALC의 선형 이득 조정을 나타냅니다.

```
amixer cset name='ADC MIC Group 0 Right Gain'  3
amixer cset name='ADC MIC Group 0 Left Gain'  3
amixer cset name='ADC ALC Group 0 Left Volume'  31
amixer cset name='ADC ALC Group 0 Right Volume'  31

amixer cset name='ADC MIC Group 1 Right Gain'  3
amixer cset name='ADC MIC Group 1 Left Gain'  3
amixer cset name='ADC ALC Group 1 Left Volume'  31
amixer cset name='ADC ALC Group 1 Right Volume'  31

amixer cset name='ADC MIC Group 2 Right Gain'  3
amixer cset name='ADC MIC Group 2 Left Gain'  3
amixer cset name='ADC ALC Group 2 Left Volume'  31
amixer cset name='ADC ALC Group 2 Right Volume'  31

amixer cset name='ADC MIC Group 3 Right Gain'  3
amixer cset name='ADC MIC Group 3 Left Gain'  3
amixer cset name='ADC ALC Group 3 Left Volume'  31
amixer cset name='ADC ALC Group 3 Right Volume'  31

export ALSA_LIB_ADD_GAIN=3

// When the sampling rate is greater than 16000hz, the recording command should add the parameters --period-size=1024 --buffer-size=4096
arecord -D hw:0,0 -c 8 -r 44100 -f S16_LE --period-size=1024 --buffer-size=4096 test.wav

```

<span id="doc-section-5" className="armsom-section-anchor" />

## 샘플 구매  {#purchase-samples}
ArmSoM 온라인 상점: [https://www.armsom.org/product-page/p2pro](https://www.armsom.org/product-page/p2pro)
 
ArmSoM Aliexpress 온라인 상점: [https://www.aliexpress.com/item/3256805779421715.html](https://www.aliexpress.com/item/3256805779421715.html) 

ArmSoM 타오바오 상점: [https://item.taobao.com/item.htm?id=735000017740](https://item.taobao.com/item.htm?id=735000017740)

OEM&ODM, 연락주세요: sales@armsom.org

<span id="doc-section-6" className="armsom-section-anchor" />

## 다른 사람들은 P2 pro에 대해 뭐라고 말합니까? {#what-do-others-say-about-the-p2-pro}

- [모로리눅스](https://www.youtube.com/watch?v=VpLqDEx-7H8): 라즈베리파이처럼 보이지만 AI용 NPU가 탑재되어 있습니다.

## 메모 {#notes}

:::caution [정전기 방지]
1. 장치를 취급하기 전에 정전기 방지 손목 스트랩을 착용하거나 정전기 방전 조치를 취하여 개발 보드의 손상을 방지하십시오.
2. 건조하고 습도가 낮은 환경에서의 작업을 피하고 정전기에 안전한 환경에서 조립을 수행해야 합니다.
3. 사용하지 않을 때에는 정전기 방지용 가방에 장치를 보관하고 정전기 축적을 방지하기 위해 온도가 적절하게 조절되고 습도가 낮은 환경에 보관하십시오.
4. 장치를 취급할 때 손상을 일으킬 수 있는 정전기 발생을 방지하기 위해 마찰이나 충돌을 피하십시오.
5. 장치를 잡을 때 정전기 손상을 방지하기 위해 메인보드의 칩에 직접 닿지 않도록 하십시오.
6. 전기 서지로 인한 손상을 방지하려면 장치가 작동하는 동안 전선이나 기타 장치를 꽂거나 뽑지 마십시오.
7. GPIO/MIPI 확장 인터페이스를 연결하거나 분리할 때는 전류로 인한 손상을 방지하기 위해 반드시 전원을 끄고 전원 케이블을 분리하세요.

:::
