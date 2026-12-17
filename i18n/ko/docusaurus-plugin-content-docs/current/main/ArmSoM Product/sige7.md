---
title: "ArmSoM Sige7 | RK3588 단일 보드 컴퓨터 문서"
description: "ArmSoM Sige7은 8 코어 CPU, 최대 6 TOPS NPU 성능, 듀얼 2.5GbE 및 PCIe 확장을 갖춘 엣지 AI, 8K 멀티미디어 및 고속 임베디드 개발을 위한 RK3588 단일 보드 컴퓨터입니다."
keywords: [ArmSoM Sige7, RK3588 SBC, edge AI computer, 8K multimedia, dual 2.5GbE, PCIe]
sidebar_label: "Sige7"
sidebar_position: 2
slug: /armsom-sige7
image: /img/sige/sige7-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';


import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige7" className="armsom-section-anchor" />

<ProductIntro model="sige7" title="제품소개: Sige7" />

5분 안에 Sige7에 대해 알아봅시다.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## 개요 {#overview}

ArmSoM-Sige7은 Rockchip의 최신 플래그십 RK3588, 옥타 코어 64비트 프로세서로 구동되며, 최대 주파수는 2.4GHz, 6 TOPS NPU, 최대 32GB RAM입니다. 

![ArmSoM-sige7](/img/sige/sige7-bananer.png)

<div className="armsom-image-caption">ArmSoM-sige7</div>


:::tip
 Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) AI SBC;
- [ArmSoM-AIM7](./armsom-aim7) AIM7 코어 보드, [ArmSoM-AIM-IO](./armsom-aim7#aim-io)  AIM 동반자 IO 보드;
- [ArmSoM-LM7](./armsom-lm7) LGA 코어보드, [ArmSoM-W3](./armsom-w3) LGA 코어 보드 제작 키트;

강력한 에코시스템과 다양한 확장 모듈을 갖춘 ArmSoM는 사용자가 아이디어에서 프로토타입, 대량 생산까지 쉽게 진행할 수 있도록 지원하여 제작자, 몽상가 및 애호가를 위한 이상적인 창의적 플랫폼을 만듭니다.

:::

Sige 7는 ARM PC, 엣지 컴퓨팅, 클라우드 서버, AI, 클라우드 컴퓨팅, 가상/증강 현실, 블록체인, 스마트 NVR 등 다양한 애플리케이션에 적용됩니다.
 

### 주요 매개변수 {#key-parameter}

- **SoC**: Rockchip RK3588
- **CPU**: 4x Cortex-A76 @ 2.4GHz + 4x Cortex-A55 @ 1.8GHz, 8nm
- **GPU**: ARM Mali-G610 MP4 
- **NPU**: 최대 6 TOPS (INT8), INT4/INT8/INT16 혼합 컴퓨팅 지원
- **VPU/코덱**:
  - **하드웨어 디코드**: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **하드웨어 인코딩**: 8K@30fps H.265 / H.264
- **RAM**: 8GB/16GB/32GB (최대 32GB) 64비트 LPDDR4/LPDDR4x
- **저장**: 64GB/128GB eMMC
- **WIFI/BT**: IEEE 802.11a/b/g/n/ac/ax WIFI6 및 BT5 [AP6275P](https://www.ampak.com.tw/tw/product/WiFi-Bluetooth/Stamp-Type-2T2R/AP6275P)
- **작동 전압**: 넓은 입력 전압, 5V ~ 23V (±5% 허용 오차)
- **작동 온도**: 0°C ~ 80°C  
- **OS**: 
  - **공식**: Android 12.0, Debian 11, Buildroot
  - **3자사**: Armbian, Ubuntu 22.04, Ubuntu 24.04, 아치 Linux, 오픈수세
- **PCB**: 12층
- **무게**: 46.6g
- **크기**: 92mm × 62mm x 14.6mm

<span id="doc-section-2" className="armsom-section-anchor" />

## 시작하기 {#getting-started}

<a href="#sige-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>Sige7 사용자 매뉴얼</h2>
            <p>Sige 사용을 시작하는 방법</p>
        </div>
    </div>
</a>





<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## 하드웨어 {#hardware}

### 하드웨어 인터페이스 {#hardware-interface}

![ArmSoM-Sige7 front & back](/img/sige/armsom-sige7-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige7 앞 &amp; 뒤</div>

![ArmSoM-sige7-Metal-shell](/img/sige/sige7-Metal-shell.jpeg)

<div className="armsom-image-caption">ArmSoM-sige7-금속-쉘</div>


:::tip

Sige7에는 동일한 Type-C 포트가 2개 있지만, Type-C(PD 전용) 포트만 전원 입력용입니다.

:::
 
### 하드웨어 사양 {#hardware-spec}
<details>
    <summary>
        Sige7 하드웨어 사양
    </summary>
    <table>
    <thead>
        <tr>
            <th>카테고리</th>
            <th>기능적 매개변수</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>SOC</th>
            <th><li>록칩 RK3588</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588 쿼드 코어 Cortex-A76@ 2.4GHz+쿼드 코어 Cortex-A55@ 1.8GHz，8nm 프로세스</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>GPU Mali-G610 MP4(4x256KB L2 캐시)</li><li>OpenGL ES3.2/OpenCL2.2/Vulkan1.1 지원</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8(3 NPU 코어)</li><li>INT4/INT8/INT16 혼합 컴퓨팅 지원</li><li>TensorFlow, MXNet, PyTorch, Caffe, Tflite, Onnx NN, Android NN 등과 같은 프레임워크 지원</li></th>
        </tr>
         <tr>
            <th>VPU/코덱</th>
            <th><li>하드웨어 디코딩: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1 및 1080P@60fps MPEG-2/-1/VC-1/VP8</li><li>하드웨어 인코딩: 8K@30fps H.265 / H.264</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>HDR&3DNR을 갖춘 통합 48MP ISP</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>8GB/16GB/32GB(최대 32GB )64비트 LPDDR4/LPDDR4x</li></th>
        </tr>
        <tr >
            <th>플래시</th>
            <th><li>32GB/64GB/128GB eMMC</li><li>MicroSD 카드 확장 지원</li><li>M.2 M-KEY 소켓: PCIe3.0 NVMe SSD</li></th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>1x M.2 M 키(PCIe 3.0 4-차선). 2280/2260/2242/2230 M.2 SSD 카드에 대한 확장 가능한 SSD 지원 </li></th>
        </tr>
        <tr>
            <th>네트워킹</th>
            <th><li>2x 2.5G 이더넷</li><li>온보드 IEEE 802.11a/b/g/n/ac/ax WIFI6 및 BT5(AP6275P)</li></th>
        </tr>
        <tr>
            <th>비디오 출력</th>
            <th><li>1x HDMI 2.1, 8K@60fps 지원</li><li>1x MIPI DSI 최대 4K@60fps</li><li>1x DP 1.4 최대 8K@30fps</li></th>
        </tr>
        <tr>
            <th>비디오 입력</th>
            <th><li>2x 4-레인 MIPI CSI, 레인당 최대 2.5Gbps</li></th>
        </tr>
        <tr>
            <th>오디오</th>
            <th><li>1x HDMI 오디오 출력</li><li>1x HP 오디오 출력</li><li>1x USB Type-C 3.0 (DP1.4) 오디오 출력</li></th>
        </tr>
        <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (USB 3.1 Gen 1), 최대 5Gbps</li><li>1x USB C형 3.0(DP1.4/OTG)</li><li>1x USB 2.0 High（480Mbps）/Full（12Mbps）/Low-Speed（1.5Mbps） 모드 </li></th>
        </tr>
        <tr>
            <th>40-핀</th>
            <th><li>풍부한 추가 모듈 연결을 위한 Raspberry Pi 40-PIN 헤더와 완벽하게 호환됩니다. </li><li>UART/SPI/I2C/I2S/PWM/ADC/5V 전원/3.3V 전원 지원</li></th>
        </tr>
        <tr>
            <th>기타</th>
            <th><li>1x 5V 팬 인터페이스</li><li>1x 저전력 RTC 칩용 배터리 커넥터 HYM8563TS </li><li>2x LED - 시스템 시작 시 녹색 LED가 깜박이고, 빨간색 LED는 사용자가 제어할 수 있습니다.</li></th>
        </tr>
        <tr>
            <th>전원 입력</th>
            <th><li>넓은 입력 전압 범위 5V-23V: USB Type-C PD 2.0, 9V/2A, 12V/2A 지원, 15V/2A, 20V/2A</li></th>
        </tr>
        <tr>
            <th>버튼</th>
            <th><li>1x 잠자기/깨우기용 PWRON 버튼</li><li>1x 재부팅을 위한 재설정 버튼</li><li>1x 마스크롬 번인 모드용 마스크롬 버튼</li></th>
        </tr>
        <tr>
            <th>OS 지원</th>
            <th><li>공식: ：Android 12.0，Debian11，Buildroot</li><li>3rd Party：Armbian，Ubuntu 20.04，Ubuntu22.04，Kylin OS</li></th>
        </tr>
        <tr>
            <th>치수</th>
            <th><li>92 mm x 62mm</li></th>
        </tr>
        <tr>
            <th>작동 온도</th>
            <th><li>0℃ ~ 80℃</li></th>
        </tr>
    </tbody>
</table>
</details>

<details>
    <summary>
       Sige7/5/3/1 사양 비교
    </summary>

|        | Sige7  | Sige5 | Sige3 |Sige1 |
| --------- | ----- | --- |--- | --- | 
| SoC 프로세스 | 8nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz 및 Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz 및 Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 @2GHz | Rockchip RK3528 <br/> Cortex-A53 x4 @2GHz | 
| GPU | ARM 말리-G610 MP4  | ARM 말리 G52 MC3 GPU | Arm Mali‑G52‑2EE | ARM 말리-450 GPU |
| NPU | 6TOPS@INT8(3 NPU 코어)  | 6TOPS@INT8(2 NPU 코어) | 1TOP@INT8 | - |
| RAM | 4GB/8GB/16GB/32GB 64비트 LPDDR4x | 4/8/16GB 32비트 LPDDR4x | 2/4GB 32비트 LPDDR4x |  2/4GB 32비트 LPDDR4x|
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| TF 카드 | Molex 슬롯, 사양 버전 2.x/3.x/4.x(SDSC/SDHC/SDXC)| 예| 예 |   예|
| 출력 | 1x HDMI 2.1, 8K@60fps 지원 <br/> 1x MIPI DSI 최대 4K@60fps <br/> 1x DP 1.4 최대 8K@30fps | 1x HDMI 2.1, 4K@120fps 지원 <br/> 1x MIPI DSI, 최대 2K@60fps <br/>  1x DP1.4, 최대 4K@120fps | 1x MIPI DSI 최대 2K@60fps <br/> 1x HDMI OUT2.0, 4K@60fps 지원 |  1x HDMI OUT2.0b, 4K@60fps 지원|
| 디코더 |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 및 AVS2 등 최대 8K@30fps or4K@120fps| 4KP60 H.265/H.264/VP9  |  H.265, H.264, AVS2 4K@60fps|
| 인코더 | 8K@30fps H.265 / H.264| H.264 및 H.265 ~ 4K@60fps| 1080P60 H.264/H.265 | H.264 및 H.265 위로 to1080@60fps|
| Wi-Fi | AP6275P Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax, 2RSDB를 사용한 T2R MIMO | SYN43752 Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax, 2RSDB를 사용한 T2R MIMO |   SYN43752 Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax, 2RSDB를 사용한 T2R MIMO | SYN43752 Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax, 2RSDB를 사용한 T2R MIMO|
| PCIE | PCIe 3.0 4-차선 <br/> M.2 키 M 2280 NVMe SSD 지원 | PCIe 2.1 1-차선 <br/> M.2 키 M 2280 NVMe SSD 지원 | PCIe 3.0 2-차선 <br/> M.2 키 M 2280 NVMe SSD 지원 |  - |
| 이더넷 | 2x 2.5G 이더넷 |   2x 기가비트 이더넷| 기가비트 이더넷 및 2.5G 이더넷| 기가비트 이더넷 및 2.5G 이더넷|
| USB 호스트 | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C | 1x USB-C 전원 잭 및 1x USB Type-C 3.0(DP1.4/OTG) | 1x USB-C 전원 잭 및 1x USB Type-C 3.0(DP1.4/OTG)| 1x USB-C 전원 잭 및 1x USB3.0 OTG |  1x USB-C 전원 잭 및 1x USB2.0 OTG|
| MIPI CSI/DSI | 2x 4-레인 MIPI CSI <br/> 1x 4 차선 MIPI DSI | 2x 4-레인 MIPI CSI <br/> 1x 4 차선 MIPI DSI | 1x 4-레인 MIPI CSI <br/> 1x 4 차선 MIPI DSI  |   -|
| 40-PIN 헤더| 응 | 응 | 응 | 응 |
| LED | 2x LED | 2x LED |2x LED |  2x LED|
|보드 크기| 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

### RK3588 블록 다이어그램 {#rk3588-block-diagram}

<details>
    <summary>
        RK3588 블록 다이어그램
    </summary>
    <img
  src="/img/sige/rk3588.png"
  alt="rk3588 block diagram"
  className="session-details-live-video"/>
</details>

### 하드웨어 핀 정의 {#hardware-pin-definitions}

<details>
    <summary>
        40-PIN 헤더
    </summary>
   
<div className='gpio_style'>

| GPIO 숫자 |  기능 |   핀    |  핀     |  기능  | GPIO 숫자 |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
|             |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |             |
|     139     | I2S1_SDO2_M0 / I2C7_SDA_M3 / UART8_CTSN_M0 / PWM15_IR_M1 / CAN1_TX_M1 / GPIO4_B3 /| <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |           |             |
|     138     | I2S1_SDO1_M0 / I2C7_SCL_M3 / UART8_RTSN_M0 /  PWM14_M1   / CAN1_RX_M1 / GPIO4_B2  |  <div className='green'>5</div>  | <div className='black'>6</div>  |    GND    |           |             |
|     115     | SPI1_CS1_M1 / I2C8_SDA_M4 / UART7_CTSN_M1 / PWM15_IR_M0 / GPIO3_C3  |  <div className='green'>7</div>  | <div className='green'>8</div>  |  GPIO0_B5 / <div className='orange-txt'>UART2_TX_M0</div> / I2C1_SCL_M0 / I2S1_MCLK_M1  / JTAG_TCK_M2|     13      |
|             |   GND    |  <div className='black'>9</div>  | <div className='green'>10</div> |  GPIO0_B6  / <div className='orange-txt'>UART2_RX_M0</div> / I2C1_SDA_M0 / I2S1_SCLK_M1 /  JTAG_TMS_M2  |     14      |
|     113     |  SPI1_CLK_M1 / UART7_RX_M1 / GPIO3_C1  | <div className='green'>11</div>  | <div className='green'>12</div> |  GPIO3_B5  / CAN1_RX_M0 / PWM12_M0  /UART3_TX_M1 / I2S2_SCLK_M1 |     109     |
| 112 |  SPI1_MISO_M1 / I2C3_SDA_M1 / UART7_TX_M1 / GPIO3_C0  | <div className='green'>13</div>  | <div className='black'>14</div> |    GND     |             |
| 111 |   SPI1_MOSI_M1 / I2C3_SCL_M1 / GPIO3_B7   | <div className='green'>15</div>  | <div className='green'>16</div> |  GPIO3_A4 / SPI4_CS1_M1 / I2S3_SDI / UART8_RTSN_M1  |     100     |
|             |   +3.3V   | <div className='red'>17</div> | <div className='green'>18</div> |  GPIO4_C4 / PWM5_M2 / SPI3_MISO_M0 |    148     |
|     42      | SPI0_MOSI_M2 / UART4_RX_M2 / GPIO1_B2  | <div className='green'>19</div>  | <div className='black'>20</div> |    GND     |             |
|     41      | SPI0_MISO_M2 / GPIO1_B1  | <div className='green'>21</div>  | <div className='green'>22</div> | SARADC_IN4          |             |
|     43      | SPI0_CLK_M2 / UART4_TX_M2 / GPIO1_B3  | <div className='green'>23</div>  | <div className='green'>24</div> |  GPIO1_B4 / UART7_RX_M2  /SPI0_CS0_M2 |     44      |
|             |   GND    | <div className='black'>25</div>  | <div className='green'>26</div> |  GPIO1_B5  / UART7_TX_M2 / SPI0_CS1_M2 |     45      |
|     150     | SPI3_CLK_M0 / I2C0_SDA_M1 / PWM7_IR_M3 / GPIO4_C6  |  <div className='green'>27</div>  | <div className='green'>28</div>  |  GPIO4_C5 / PWM6_M2 / I2C0_SCL_M1 |     149     | 
|     63      | UART1_CTSN_M1 / PWM15_IR_M3 / GPIO1_D7  | <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |  |             |
|     47      | SPDIF_TX_M0 / UART1_RX_M1 / PWM13_M2 / GPIO1_B7  | <div className='green'>31</div>  | <div className='green'>32</div> |  GPIO3_C2 / PWM14_M0 / UART7_RTSN_M1 / I2C8_SCL_M4 / SPI1_CS0_M1  |    114     |
|     103     | PWM8_M0 / GPIO3_A7  | <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |             |
|     110     | I2S2_LRCK_M1 / UART3_RX_M1 / PWM13_M0 / CAN1_TX_M0 / GPIO3_B6  | <div className='green'>35</div>  | <div className='green'>36</div> |  GPIO3_B1 / PWM2_M1 / UART2_TX_M2 |     105     |
|      0      | REFCLK_OUT / GPIO0_A0	    | <div className='green'>37</div>  | <div className='green'>38</div> |  GPIO3_B2 /PWM3_IR_M1 / UART2_RX_M2 / I2S2_SDI_M1   |     106     |
|             |   GND    | <div className='black'>39</div>  | <div className='green'>40</div> |  GPIO3_B3 /  UART2_RTSN / I2S2_SDO_M1   |     107     |

</div>
</details>

<details>
    <summary>
        MIPI CSI0
    </summary>
    
0.5mm FPC 커넥터(J12)

| 핀       | 신호 이름                | 설명                                                                 |
|-----------|---------------------------|-----------------------------------------------------------------------------|
| 1,4,7,10,13,16 | PGND/SGND          | **접지면**<br/>- PGND: 전원 접지(고전류 복귀 경로)<br/>- SGND: 신호 접지(저잡음 기준) |
| 2         | MIPI_CSI0_RX_D3N           | **MIPI CSI-2 수신 채널 3**<br/>- 차동 네거티브 입력(100Ω ±10% 터미네이션) |
| 3         | MIPI_CSI0_RX_D3P           | **MIPI CSI-2 수신 채널 3**<br/>- 차동 포지티브 입력          |
| 5         | MIPI_CSI0_RX_D2N           | **MIPI CSI-2 수신 채널 2**<br/>- 차동 네거티브 입력          |
| 6         | MIPI_CSI0_RX_D2P           | **MIPI CSI-2 수신 채널 2**<br/>- 차동 포지티브 입력          |
| 8         | MIPI_CSI0_RX_CLK1N         | **보조 클록 채널**<br/>- 차동 부정(최대 1.5GHz)      |
| 9         | MIPI_CSI0_RX_CLK1P         | **보조 클록 채널**<br/>- 차동 포지티브                     |
| 11        | MIPI_CSI0_RX_D1N           | **MIPI CSI-2 수신 채널 1**<br/>- 차동 네거티브 입력          |
| 12        | MIPI_CSI0_RX_D1P           | **MIPI CSI-2 수신 채널 1**<br/>- 차동 포지티브 입력         |
| 14        | MIPI_CSI0_RX_D0N           | **MIPI CSI-2 수신 채널 0**<br/>- 차동 네거티브 입력          |
| 15        | MIPI_CSI0_RX_D0P           | **MIPI CSI-2 수신 채널 0**<br/>- 차동 포지티브 입력          |
| 17        | MIPI_CSI0_RX_CLK0N         | **기본 클록 채널**<br/>- 차동 부정                       |
| 18        | MIPI_CSI0_RX_CLK0P         | **기본 클록 채널**<br/>- 차동 포지티브                       |
| 19        | MIPI_VSYNC                 | **수직동기신호**<br/>- 1.8V LVCMOS 레벨                            |
| 20        | MIPI_CAM3_CLKOUT           | **센서 클럭 입력**<br/>- 1.8V ±5%                                      |
| 21        | MIPI_HSYNC                 | **수평 동기 신호**<br/>- 1.8V LVCMOS 레벨                          |
| 22        | MIPI_CAM1_CLKOUT           | **센서 클럭 입력**<br/>- 1.8V ±5%                                      |
| 23        | MIPI_CSI0_PDN0_H(GPIO1_B0) | **전원 차단 제어**<br/>- 1.8V GPIO, 액티브 하이                          |
| 24        | I2C3_SCL_M0_MIPI           | **I²C 클록 라인**<br/>- 1.8V 오픈 드레인 출력                             |
| 25        | I2C3_SDA_M0_MIPI           | **I²C 데이터 라인**<br/>- 1.8V 오픈 드레인 출력                              |
| 26        | MIPI_CSI0_PDN1_H(GPIO1_A7) | **2차 전력 차단 제어**<br/>- 1.8V GPIO, 액티브 하이               |
| 27        | CM_RST_L(GPIO4_A0)         | **카메라 모듈 재설정**<br/>- 3.3V LVCMOS 레벨<br/>- 액티브 로우            |
| 28,29     | VCC_RX                     | **3.3V 파워 레일**<br/>- 출력, ±5% 공차                            |
| 30,31     | VCC_5V0                    | **5.0V 파워 레일**<br/>- 출력, ±5% 공차      
</details>

<details>
    <summary>
        MIPI CSI1
    </summary>
0.5mm FPC 커넥터(J25)

|핀 |   MIPI-CSI |   설명   |
|:--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16 |  GND  |   전원 접지 및 신호 접지 |
|2     | MIPI_CSI1_RX_D3N   |     MIPI RX Lane3 iuput N |
|3     | MIPI_CSI1_RX_D3P   |   MIPI RX Lane3 iuput P |
|5     | MIPI_CSI1_RX_D2N |   MIPI RX Lane2 iuput N |
|6     | MIPI_CSI1_RX_D2P|   MIPI RX Lane2 iuput P |
|8     | MIPI_CSI1_RX_CLK1N|   MIPI RX 클럭 iuput N |
|9     | MIPI_CSI1_RX_CLK1P |   MIPI RX 시계 iuput P |
|11    | MIPI_CSI1_RX_D1N |   MIPI RX Lane1 iuput N |
|12    | MIPI_CSI1_RX_D1P |   MIPI RX Lane1 iuput P |
|14    | MIPI_CSI1_RX_D0N|    MIPI RX Lane0 iuput N |
|15    | MIPI_CSI1_RX_D0P |    MIPI RX Lane0 iuput P |
|17    | MIPI_CSI1_RX_CLK0N|   MIPI RX 클럭 iuput N |
|18    | MIPI_CSI1_RX_CLK0P|  MIPI RX 시계 iuput P |
|19    | MIPI_VSYNC        |    |
|20    | MIPI_CAM3_CLKOUT / GPIO1_B7 |    1.8V, 센서의 시계 출력 / GPIO |
|21    | MIPI_HSYNC        |    |
|22    | MIPI_CAM0_CLKOUT |   1.8V, 센서의 클럭 출력 |
|23    | MIPI_CSI1_PDN0_H(GPIO1_B0) |    1.8V, GPIO |
|24    | I2C3_SCL_M0_MIPI |   1.8V, I2C 시계, Sige7에 2.2K를 사용하여 1.8V까지 끌어올림 |
|25    | I2C3_SDA_M0_MIPI |  1.8V, I2C 시계, Sige7에 2.2K를 사용하여 1.8V까지 끌어올림 |
|26    | MIPI_CSI0_PDN1_H(GPIO1_A7)|  1.8V, GPIO |
|27    | CM2_RST_L(GPIO4_A0)|   3.3V, GPIO |
|28,29 | VCC_RX|   3.3V 전력 출력 |
|30,31 | VCC_5V0|   5V 전력 출력 |
</details>

<details>
    <summary>
        MIPI DSI
    </summary>

0.5mm FPC 커넥터(J23)

|핀 |   MIPI-DSI  |   설명     |
 :--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16,27,33,34      | GND                |   전원 및 신호 접지 | 
|2                            | MIPI_DPHY1_TX_D0N  |  MIPI1 TX Lane0 출력 N | 
|3                            | MIPI_DPHY1_TX_D0P      |   MIPI1 TX Lane0 출력 P |
|5                            | MIPI_DPHY1_TX_D1N        |    MIPI1 TX Lane1 출력 N |
|6                            | MIPI_DPHY1_TX_D1P         |   MIPI1 TX Lane1 출력 P | 
|8                            | MIPI_DPHY1_TX_CLKN   |   MIPI1 TX 클록 출력 N | 
|9                            | MIPI_DPHY1_TX_CLKP           |    MIPI1 TX 클록 출력 P |
|11                           | MIPI_DPHY1_TX_D2N                |   MIPI1 TX Lane2 출력 N |
|12                           | MIPI_DPHY1_TX_D2P                |   MIPI1 TX Lane2 출력 P |
|14                           | MIPI_DPHY1_TX_D3N |   MIPI1 TX Lane3 출력 N | 
|15                           | MIPI_DPHY1_TX_D3P |   MIPI1 TX Lane3 출력 P | 
|17                           | LCD_PWM (PWM2_M2/GPIO4_C2) |   1.8V, GPIO/PWM |
|18,19                        | VCC3V3_LCD |   3.3V 전력 출력 | 
|20                           | LCD_RESET (GPIO2_C1) |   1.8V, GPIO |
|21                           | /NC |   연결되지 않음 | 
|22                           | LCD_BL_EN (GPIO3_A1) |   3.3V, GPIO |
|23                           | I2C6_SCL_M0 |  1.8V, I2C 시계, Sige7에 2.2K를 사용하여 1.8V까지 끌어올림 |
|24                           | I2C6_SDA_M0 |  1.8V, I2C 데이터, Sige7에 2.2K를 사용하여 1.8V까지 끌어올림 |
|25                           | TP_INT (GPIO0_D3) |    1.8V, GPIO |
|26                           | TP_RST (GPIO0_C6)|   1.8V, GPIO |
|28,29                        | VCC5V0_LCD |  5V 전력 출력 |
|31,32                        | VCC_1V8 |  1.8V 전력 출력 |
</details>
<details>
    <summary>
        FAN
    </summary>

0.8mm 커넥터(CN32)

|핀 |과제 |   설명 |
 :--------: | :---------: | :--------: | 
|1    | VCC_5V0 | 5V 전력 출력 |
|2    | GND | GND |
|3 | 팬 스위치 리턴 | PWM 스위치 로우사이드 리턴, 독립형 로직 PWM 출력 아님 |
</details>
<details>
    <summary>
        HPOUT
    </summary>

0.8mm 커넥터(CN2)

|핀        | 과제  | 설명|
 :--------: | :---------: | :--------: | 
|1          | AOR         | 오른쪽 채널      |
|2          | AOL         | 왼쪽 채널      |
|3          | GND         | GND          |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mm 커넥터(J2)

|핀        | 과제  | 설명|
 :--------: | :---------: | :--------: | 
|1          | +         | 양극      |
|2          | -         | 음극    |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## 자원 {#resources}

### 무장 시스템 준비 {#arm-systemready}

깃허브: [시스템 준비](https://github.com/ArmSoM/SystemReady) 

### 소스 코드 {#source-code}

<div class="cards">
<a href="https://github.com/ArmSoM/manifests" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>ArmSom-bsp </h2>
            <p>Linux 시스템 구축</p>
        </div>
    </div>
</a>
<a href="https://github.com/armbian/build" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Armbian </h2>
            <p>Armbian Linux 빌드 프레임워크</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>Sige7 커널</h2>
            <p>개선됨 Rockchip Linux</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige7 uboot</h2>
            <p>ArmSoM/u-부팅</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-sige7.dts" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige7 메인라인 리눅스</h2>
            <p>토발즈 리눅스</p>
        </div>
    </div>
</a>

<a href="/ko/advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📕</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>AI 모델을 Rockchip 칩으로</p>
        </div>
    </div>
</a>
</div>

### 공식 이미지 {#official-image}

ArmSoM는 다음과 같은 공식 시스템 이미지를 제공합니다. 공유 드라이브에서 일치하는 제품 폴더와 이미지 버전을 선택하세요. [이미지를 플래시하는 방법](/getting-start/flash-img)📤

#### 다운로드 {#download}

다음 시스템은 ArmSoM 공식에 의해 테스트되고 검증되었습니다.

네트워크 디스크 주소: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>구글 드라이브 링크</span>
</a>

| 로고  | 설명  | 다운로드|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12의 경우 Sige7:** <br/>Debian 12 (Bookworm) 시스템 이미지. 공유 드라이브에서 일치하는 제품 폴더를 엽니다. 사용 가능한 버전과 데스크톱 변형이 여기에 나열됩니다. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Sige7용 Android12:** <br/>Android는 Linux 커널을 기반으로 한 오픈 소스 운영 체제로 주로 모바일 기기, 태블릿, 스마트워치 등 스마트 기기에 사용됩니다. |[Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 Sige7에 대한 LTS:** <br/>Ubuntu 22.04 LTS(Jammy Jellyfish) 시스템 이미지. 공유 드라이브의 제품 폴더에서 일치하는 이미지를 선택하세요. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### 제3자 시스템   {#third-party-system}

| 로고  | 설명  | 다운로드|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian의 경우 Sige7(bpi-m7):** <br/>  Armbian은 사용자가 다양한 단일 보드 컴퓨터에 대한 가변 사용자 공간 구성에서 작동하는 커널을 사용하여 즉시 사용 가능한 이미지를 생성할 수 있는 컴퓨팅 빌드 프레임워크입니다. 지원되는 일부 보드에 대해 다양한 사전 빌드 이미지를 제공합니다. 보통 Debian 또는 Ubuntu 맛이 납니다. | [아르비아의](https://armbian.com/boards/armsom-sige7)     |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **Sige7용 ubuntu-rockchip :** <br/> 이 프로젝트의 목표는 Rockchip RK3588 기기에 기본 Ubuntu 환경을 제공하는 것입니다. 익숙한 환경을 위한 Ubuntu 서버 또는 데스크톱 이미지로 지금 시작해 보세요. | [우분투 록칩](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
|아치 Linux | **Arch Linux 설치 프로그램 작성자: kwankiu:** <br/>Arch Linux는 롤링 릴리스 모델을 따라 대부분의 소프트웨어의 최신 안정 버전을 제공하기 위해 노력하는 GNU/Linux 배포판의 범용을 사용하여 독립적으로 개발되었습니다. 기본 설치는 의도적으로 필요한 것만 추가하도록 사용자가 구성한 최소 기본 시스템입니다. |이미지를 플래시하고 설치 프로그램의 지시를 따르기만 하면 됩니다.<br/>참고: 이 설치 프로그램에는 인터넷 연결이 필요합니다. (이더넷 드라이버를 로드하는 데 약간의 시간이 걸릴 수 있으며 설치 프로그램이 여러 번 다시 시도할 것입니다. 이는 정상적인 현상입니다.) [다운로드](https://github.com/kwankiu/archlinux-installer/releases) |
| ![openSUSE](https://static.opensuse.org/favicon.svg) | **오픈수세:** <br/>데스크톱 사용자, 개발자, 시스템 관리자를 위한 세련된 선택입니다. | [다운로드](https://download.opensuse.org/ports/aarch64/tumbleweed/appliances/) |
|[리드](https://github.com/coolsnowwolf/lede) | **Sige7에 대한 주도:** <br/>lede는 강력한 네트워크 구성 요소와 확장성을 갖춘 고도로 모듈화되고 자동화된 임베디드 Linux 시스템입니다. |[Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |
| [리브레ELEC](https://github.com/coolsnowwolf/lede) | **Sige7에 대한 LibreELEC.tv :** <br/>LibreELEC은 Kodi를 실행하기 위한 최소한의 '충분한 OS' Linux 배포판입니다. | [LibreELEC.tv](https://github.com/ShigeakiAsai/LibreELEC.tv/releases)  |

### 하드웨어 리소스  {#hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>구글 드라이브 링크</span>
</a>
<br/>

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>Sige7 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Sige7 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>Sige7 SMD</h2>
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
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>💡</i>
        </div>
        <div class="content">
            <h2>사례 3D</h2>
        </div>
    </div>
</a>
</div>
<br/>


:::tip
 버전 변경 내역
V1.1 
* VOL_IC: U27/U7/U6301변경 부품 핀;
* USB：TypeC1에서 U15를 TypeC0으로 변경합니다. USB3의 CN31. 0 USB2로 변경하세요. 0;
* 40PIN：추가 UART 보호; J 2&CN2&CN32를 WF0으로 변경합니다. 8;
* CAM：DEL R6352, CSI _1 I2C3 변경 t o I2C4;
* WIFI 모듈: AP6275S가 AP6275P로 변경됩니다.

:::

<!-- SIGE_MANUAL_START -->
<span id="sige-manual" />

:::note

전체 Sige 제품군 매뉴얼은 아래에 포함되어 있습니다. 인터페이스는 모델에 따라 다릅니다. 이 페이지의 하드웨어 사양을 사용하여 해당 섹션을 선택하세요. 원본 모델 라벨과 예시는 그대로 유지됩니다.

:::

<span id="product-manual" className="armsom-section-anchor" />

## Sige7 사용자 매뉴얼 {#sige-manual-sige-family-user-manual}

Sige 사용자 매뉴얼은 사용자가 Sige 제품의 기본 사용법과 ArmSoM-Sige🚀 사용을 시작하는 데 필요한 준비 사항을 이해하는 데 도움이 됩니다.

<details>
    <summary>
       Sige7/5/3/1 사양 비교
    </summary>

|        | Sige7  | Sige5 | Sige3 |Sige1 |
| --------- | ----- | --- |--- | --- | 
| SoC 프로세스 | 8nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz 및 Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz 및 Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 @2GHz | Rockchip RK3528 <br/> Cortex-A53 x4 @2GHz | 
| GPU | ARM 말리-G610 MP4  | ARM 말리 G52 MC3 GPU | Arm Mali‑G52‑2EE | ARM 말리-450 GPU |
| NPU | 6TOPS@INT8(3 NPU 코어)  | 6TOPS@INT8(2 NPU 코어) | 1TOP@INT8 | - |
| RAM | 4GB/8GB/16GB/32GB 64비트 LPDDR4x | 4/8/16GB 32비트 LPDDR4x | 2/4GB 32비트 LPDDR4x |  2/4GB 32비트 LPDDR4x|
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| TF 카드 | Molex 슬롯, 사양 버전 2.x/3.x/4.x(SDSC/SDHC/SDXC)| 예| 예 |   예|
| 출력 | 1x HDMI 2.1, 8K@60fps 지원 <br/> 1x MIPI DSI 최대 4K@60fps <br/> 1x DP 1.4 최대 8K@30fps | 1x HDMI 2.1, 4K@120fps 지원 <br/> 1x MIPI DSI, 최대 2K@60fps <br/>  1x DP1.4, 최대 4K@120fps | 1x MIPI DSI 최대 2K@60fps <br/> 1x HDMI OUT2.0, 4K@60fps 지원 |  1x HDMI OUT2.0b, 4K@60fps 지원|
| 디코더 |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 및 AVS2 등 최대 8K@30fps or4K@120fps| 4KP60 H.265/H.264/VP9  |  H.265, H.264, AVS2 4K@60fps|
| 인코더 | 8K@30fps H.265 / H.264| H.264 및 H.265 ~ 4K@60fps| 1080P60 H.264/H.265 | H.264 및 H.265 위로 to1080@60fps|
| Wi-Fi | AP6275P Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax, 2RSDB를 사용한 T2R MIMO | SYN43752 Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax, 2RSDB를 사용한 T2R MIMO |   SYN43752 Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax, 2RSDB를 사용한 T2R MIMO | SYN43752 Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax, 2RSDB를 사용한 T2R MIMO|
| PCIE | PCIe 3.0 4-차선 <br/> M.2 키 M 2280 NVMe SSD 지원 | PCIe 2.1 1-차선 <br/> M.2 키 M 2280 NVMe SSD 지원 | PCIe 3.0 2-차선 <br/> M.2 키 M 2280 NVMe SSD 지원 |  - |
| 이더넷 | 2x 2.5G 이더넷 |   2x 기가비트 이더넷| 기가비트 이더넷 및 2.5G 이더넷| 기가비트 이더넷 및 2.5G 이더넷|
| USB 호스트 | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C | 1x USB-C 전원 잭 및 1x USB Type-C 3.0(DP1.4/OTG) | 1x USB-C 전원 잭 및 1x USB Type-C 3.0(DP1.4/OTG)| 1x USB-C 전원 잭 및 1x USB3.0 OTG |  1x USB-C 전원 잭 및 1x USB2.0 OTG|
| MIPI CSI/DSI | 2x 4-레인 MIPI CSI <br/> 1x 4 차선 MIPI DSI | 2x 4-레인 MIPI CSI <br/> 1x 4 차선 MIPI DSI | 1x 4-레인 MIPI CSI <br/> 1x 4 차선 MIPI DSI  |   -|
| 40-PIN 헤더| 응 | 응 | 응 | 응 |
| LED | 2x LED | 2x LED |2x LED |  2x LED|
|보드 크기| 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

<!-- ## Comparison of Sige7/5 and RPI5 Specifications
|        | Sige7  | Sige5 | Raspberry Pi5 |
| --------- | ----- | --- |--- | 
| SoC Process | 8nm | 8nm | 16nm |
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz and Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz and Cortex-A53 x4 @1.8GHz  | BCM2712 Cortex-A76x4 @2.4GHz |
| GPU | ARM Mali-G610 MP4  | ARM Mali G52 MC3 GPU |VideoCore VII GPU @ 800 MHz| 
| NPU | 6TOPS@INT8(3 NPU core)  | 6TOPS@INT8(2 NPU core) | - |
| RAM | 4GB/8GB/16GB/32GB 64-bit LPDDR4x | 4/8/16GB 32-bit LPDDR4x | 1/2/4/8 GB LPDDR4X-4267 SDRAM |
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC | - | 
| TF Card | Molex Slot, Spec Version 2.x/3.x/4.x(SDSC/SDHC/SDXC)| Yes| Yes|
| Output | 1x HDMI 2.1, supports 8K@60fps <br/> 1x MIPI DSI up to 4K@60fps <br/> 1x DP 1.4 up to 8K@30fps | 1x HDMI 2.1, supports 4K@120fps <br/> 1x MIPI DSI, up to 2K@60fps <br/>  1x DP1.4, up to 4K@120fps | Dual 4kp60 HDMI display output|
| Decoder |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 and AVS2 etc. up to 8K@30fps or4K@120fps| 4kp60 HEVC decoder|
| Encoder | 8K@30fps H.265 / H.264| H.264 and H.265 up to 4K@60fps| - |
| Wi-Fi | AP6275P Wi-Fi 6 Module <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO with RSDB | SYN43752 Wi-Fi 6 Module <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO with RSDB | Dual-band 802.11ac Wi-Fi 5|
| PCIE | PCIe 3.0 4-lanes <br/> M.2 Key M 2280 NVMe SSD Supported | - | 
| Ethernet | 2x 2.5G Ethernet | 2x Gigabit Ethernet| Gigabit Ethernet|
| USB Host | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 2× USB 3.0 (capable of simultaneous full throughput) <br/> 2× USB 2.0 |
| USB-C | 1x USB-C Power jack & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C Power jack & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C Power jack | 
| MIPI CSI/DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | Dual 4-lane MIPI CSI/DSI transceivers |
| 40-PIN Header| yes | yes | yes | 
| LEDs | 2x LEDs | 2x LEDs | - | 2x LEDs|
|Board Dimensions| 92mm × 62mm | 92mm × 62mm | 85.0 x 56.0 mm |  -->

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#sige-manual-doc-section-1">시작하기</a><a href="#sige-manual-doc-section-2">이미지 기록 방법</a><a href="#sige-manual-doc-section-3">인터페이스 사용법</a><a href="#sige-manual-doc-section-4">CPU/GPU/NPU/DDR</a></nav>

<span id="sige-manual-doc-section-1" className="armsom-section-anchor" />

### 시작하기 {#sige-manual-getting-started}

부팅 가능한 시스템이 이미 설치되어 있다면 전원과 접속 방식에 맞는 장비를 준비합니다. 새로 설치할 때는 eMMC 또는 microSD를 선택하고 보드 모델에 맞는 이미지를 내려받습니다.

#### 필요한 도구 {#sige-manual-tools-required}

| 용도 | 준비물 |
| --- | --- |
| eMMC에 이미지 쓰기 | 컴퓨터와 데이터 전송용 USB-C 케이블. 컴퓨터를 보드의 USB-C OTG 포트에 연결합니다. |
| microSD로 부팅 | 컴퓨터, 카드 리더기, 8 GB 이상 Class 10 이상의 microSD(TF) 카드. |
| 로컬 데스크톱 | HDMI 모니터와 케이블, USB 키보드와 마우스. |
| SSH 원격 접속 | 초기 설정에서 호스트 이름과 사용자 계정, 네트워크를 설정하고 SSH를 활성화합니다. 유선 연결에는 이더넷 케이블이 필요합니다. |

**ArmSoM이 테스트한 SanDisk 카드**

8 GB Class 10, 개발용 32 GB, 연속 사용을 위한 차량용 블랙박스·보안 카메라용 32 GB, 128 GB Class 10 microSDXC(48 MB/s).

**선택 사항**

- MIPI 카메라나 화면이 필요하면 [Camera Module 1](./armsom-camera-module1) / [SC132GS](#sige-manual-sc132gs) 또는 [Display 10 HD](./armsom-display-10-hd)를 사용할 수 있습니다.
- 오디오 케이블, RTC 배터리와 팬은 필요에 따라 해당 0.8 mm 수직 커넥터에 연결합니다.

#### 전원공급장치 {#sige-manual-power-supply}

아래 표는 ArmSoM-Sige 시리즈에 전원을 공급하는 데 필요한 전력 사양을 보여줍니다. 올바른 전원 모드를 제공하는 모든 고품질 전원 공급 장치를 사용할 수 있습니다.

| 모델    | 권장 전력(전압/전류) | 전원 모드 |
| -------- | ---------------------------------- | ---------- |
| Sige7    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige5    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige3    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige1    | 5V/2.5A, 12V/2A                    | 비 PD     |

"PD Only"이라고 표시된 포트에 전원 공급 장치를 삽입합니다. 반드시 올바른 포트를 사용해주세요!

#### 액세서리 {#accessories}

ArmSoM-Sige용으로 설계된 공식 액세서리는 컴퓨터에서 최적의 성능을 얻을 수 있도록 돕기 위해 만들어졌습니다.

<div class="cards cards--two-column">
<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-camera-module1-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>카메라 모듈 1</h2>
        <p>OV13850 센서와 호환되는 카메라 모듈 1은 저전력 카메라 모듈입니다.</p>
    </div>
</div>
</a>
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>디스플레이-10-HD</h2>
        <p>엔터테인먼트 시스템 및 정보 대시보드와 같은 대화형 프로젝트에 이상적인 10.1인치 터치스크린 디스플레이입니다.</p>
    </div>
</div>
</a>
<a href="./sige-diy-case1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/sige-diy-case.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>시게 DIY 케이스 1</h2>
        <p>고품질 구조와 깨끗하고 미니멀한 디자인이 결합된 금속 케이스는 고급스러운 느낌을 더해줍니다.</p>
    </div>
</div>
</a>
<a href="./sige-active-cooling-kit#sige-blower" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/sige-active-cooling-fan-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>활성 냉각 키트</h2>
        <p>활성 냉각 키트는 가장 까다로운 작업 중에도 Sige가 원활하게 작동하도록 보장합니다.</p>
    </div>
</div>
</a>
</div>

<span id="sige-manual-doc-section-2" className="armsom-section-anchor" />

### 이미지 기록 방법 {#sige-manual-image-flashing}

<FlashOptions />

## 인터페이스 및 성능 테스트 {#interface-performance-tests}

<span id="sige-manual-doc-section-3" className="armsom-section-anchor" />

### 인터페이스 사용법 {#sige-manual-interface-usage}

ArmSoM-Sige 제품을 처음 사용하는 경우, 다음 내용을 더 잘 이해할 수 있도록 각 제품의 하드웨어 인터페이스를 숙지하시기 바랍니다.

| 하드웨어 인터페이스 | [Sige7](./armsom-sige7#hardware-interface) | [Sige5](./armsom-sige5#hardware-interface) | [Sige1](./armsom-sige1#hardware-interface) |
| ------------------ | ------------------------------------------ | ----------------------------------------- | ----------------------------------------- |

#### 디버그 직렬 포트 {#sige-manual-debug-serial-port}

다음과 같이 USB을 TTL 직렬 케이블에 연결합니다.

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)

<div className="armsom-image-caption">armsom-sige7-디버그</div>


| Sige7/5/3/1       | 연결 | 직렬 모듈 |
| ----------------- | ---------- | ------------- |
| **GND** (핀 6)   | --->       | GND           |
| **TX** (핀 8)    | --->       | RX            |
| **RX** (핀 10)   | --->       | TX            |

#### 이더넷 포트 {#sige-manual-ethernet-port}

1. 먼저, 네트워크 케이블의 한쪽 끝을 ArmSoM-SigeX의 이더넷 포트에 연결하고 다른 쪽 끝을 라우터에 연결하세요. 네트워크가 작동하는지 확인하십시오.
2. 시스템이 부팅되면 추가 구성 없이 DHCP를 통해 이더넷 포트에 IP 주소가 자동으로 할당됩니다.
3. ArmSoM-SigeX Linux 시스템의 IP 주소를 확인하려면 다음 명령을 사용하세요.

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: enP4p65s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c6:9c:b0:7e:2b:1f brd ff:ff:ff:ff:ff:ff permaddr aa:a6:84:1b:0d:21
    inet 192.168.10.54/24 brd 192.168.10.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 86221sec preferred_lft 86221sec
    inet6 fe80::5bb0:d96f:926d:b334/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
3: enP2p33s0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether be:ed:22:01:47:d9 brd ff:ff:ff:ff:ff:ff permaddr a2:fb:fa:79:de:fb
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state DORMANT group default qlen 1000
    link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
```

ArmSoM-SigeX가 시작된 후 IP 주소를 확인하는 세 가지 방법이 있습니다.

- HDMI 모니터를 연결하고 시스템에 로그인한 후 터미널 명령을 사용하세요. `ip a` IP 주소를 보려면
- 사용 [디버그 직렬 포트](#sige-manual-debug-serial-port) 터미널을 입력하고 `ip a` IP 주소를 확인하는 명령입니다.
- 디버그 직렬 포트와 HDMI 모니터 모두 사용할 수 없는 경우 라우터의 관리 인터페이스를 통해 ArmSoM-SigX 이더넷 포트의 IP 주소를 확인할 수 있습니다. 그러나 이 방법을 사용하면 ArmSoM-SigeX IP 주소가 표시되지 않는 경우가 있습니다. 표시되지 않으면 다음 문제 해결 단계를 시도해 보세요.
  - Linux 시스템이 제대로 시작되었는지 확인하세요. ArmSoM-SigeX의 녹색 표시등이 켜져 있으면 일반적으로 시스템이 올바르게 부팅되었음을 의미합니다. 빨간색 표시등만 켜져 있으면 시스템이 제대로 부팅되지 않은 것입니다.
  - 네트워크 케이블이 단단히 연결되어 있는지 확인하거나 다른 케이블을 사용해 보십시오.
  - 다른 라우터를 사용해 보세요. 라우터의 일반적인 문제에는 IP 주소를 할당할 수 없거나 IP 주소를 올바르게 할당할 수 없지만 라우터 인터페이스에 표시되지 않는 것이 포함됩니다.
  - 대체 라우터를 사용할 수 없는 경우 HDMI 모니터나 디버그 직렬 포트를 사용하여 IP 주소를 확인하세요.

:::tip

ArmSoM-SigeX에 IP 주소를 자동으로 할당하는 DHCP에는 추가 구성이 필요하지 않습니다.

:::

4. 사용 `ping` 네트워크 연결을 확인하는 도구입니다.

네트워크 연결을 테스트하는 명령은 다음과 같습니다. 중지할 수 있습니다. `ping` Ctrl+C 단축키를 사용하여 명령을 실행합니다.

```bash
armsom@armsom:~$ ping www.baidu.com
PING www.a.shifen.com (183.2.172.185): 56 data bytes
64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
^C
--- www.a.shifen.com ping statistics ---
4 packets transmitted, 4 packets received, 0% packet loss
round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
```

#### WIFI {#sige-manual-wifi}

ArmSoM-Sige 시리즈 제품에는 WIFI 모듈이 내장되어 있으므로 외부 네트워크 장치가 필요하지 않습니다. 그들은 [표준 4세대 안테나](https://www.armsom.org/product-page/sige7-metal-shell).

**서버 이미지의 명령줄을 통해 WIFI에 연결**

1. 먼저 다음 방법 중 하나를 사용하여 Linux 시스템에 로그인하세요.
   - ArmSoM-SigeX가 네트워크 케이블에 연결되어 있으면 SSH를 통해 원격으로 로그인할 수 있습니다.
   - ArmSoM-SigeX가 디버그 직렬 포트를 통해 연결된 경우 직렬 터미널을 사용하여 Linux 시스템에 로그인합니다.
   - ArmSoM-SigeX가 HDMI 모니터에 연결된 경우 HDMI 디스플레이를 통해 Linux 시스템에 로그인할 수 있습니다.

2. 사용 `nmcli dev wifi` 사용 가능한 WIFI 핫스팟을 검색하는 명령:

   ```bash
   # 1. Enable WIFI
   armsom@armsom:~$ nmcli r wifi on
   # 2. Scan for WIFI
   armsom@armsom:~$ nmcli dev wifi
   # 3. Connect to a WIFI network
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![wifi-nmcli-scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. 사용 `nmcli` 스캔한 WIFI에 연결하는 명령:

   - 바꾸기 `wifi_name` 연결하려는 WIFI 핫스팟 이름을 입력하세요.
   - 바꾸기 `wifi_password` WIFI 핫스팟 비밀번호를 입력하세요.

   ```bash
   armsom@armsom:~$ nmcli dev wifi connect "ydtx_5G" password "ydtx123456"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. 사용 `ip addr show wlan0` WIFI IP 주소를 보는 명령:

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. 사용 `ping` WIFI 네트워크 연결을 테스트하는 명령입니다. 당신은 `ping` Ctrl+C 단축키를 사용하여 명령:

   ```bash
   armsom@armsom:~$ ping www.baidu.com
   PING www.a.shifen.com (183.2.172.185): 56 data bytes
   64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
   64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
   64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
   64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
   ^C
   --- www.a.shifen.com ping statistics ---
   4 packets transmitted, 4 packets received, 0% packet loss
   round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
   ```

**서버 이미지의 GUI를 통해 WIFI에 연결**

1. 다음 방법 중 하나를 사용하여 Linux 시스템에 로그인하세요.
   - 개발 보드가 네트워크 케이블에 연결되어 있으면 SSH를 통해 원격으로 로그인할 수 있습니다.
   - 개발 보드가 디버그 직렬 포트를 통해 연결된 경우 직렬 터미널을 사용하여 Linux 시스템에 로그인합니다(minicom은 그래픽 인터페이스를 표시할 수 없으므로 직렬 소프트웨어에는 MobaXterm을 사용하십시오).
   - 개발 보드가 HDMI 모니터에 연결된 경우 HDMI 디스플레이를 통해 Linux 시스템에 로그인합니다.

2. 다음을 입력하세요. `nmtui` 터미널에서 WIFI 연결 인터페이스를 여는 명령:

   ![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom:~$ nmtui
   ```

3. "연결 활성화"를 선택하고 Enter를 누르십시오.

   ![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. 연결하려는 WIFI 핫스팟을 선택하고 비밀번호를 입력하세요. 성공적으로 연결되면 연결된 WIFI 이름 옆에 별표 "*"가 나타납니다.

   ![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

5. 사용 `ip addr show wlan0` WIFI IP 주소를 보는 명령:

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. 사용 `ping` WIFI 네트워크 연결을 테스트하는 명령입니다. 당신은 `ping` Ctrl+C 단축키를 사용하여 명령:

   ```bash
   armsom@armsom:~$ ping www.baidu.com
   PING www.a.shifen.com (183.2.172.185): 56 data bytes
   64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
   64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
   64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
   64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
   ^C
   --- www.a.shifen.com ping statistics ---
   4 packets transmitted, 4 packets received, 0% packet loss
   round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
   ```

**데스크톱 이미지 테스트 방법**

1. 바탕화면의 네트워크 구성 아이콘을 클릭하세요. (WIFI 테스트 중에는 네트워크 케이블을 연결하지 마세요.)
2. WIFI에 연결한 후 브라우저를 열어 인터넷에 접속할 수 있는지 확인하세요.

   ![wifi-desktop-set](/img/general-tutorial/wifi-desktop-set.png)

**네트워크 설정**
<div class="cards">
<a href="./getting-start/startup/#3-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>로그인 방법</h2>
            <p>직렬 포트 액세스, SSH 액세스</p>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#56-static-network-configuration" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🌐</i>
        </div>
        <div class="content">
            <h2>고정 IP 주소 설정</h2>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#57-create-wifi-hotspot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>와이파이 핫스팟</h2>
        </div>
    </div>
</a>
</div>

#### BT {#sige-manual-bt}

```
# 1. Activate bluetooth  
armsom@armsom:~$ service bluetooth start
# 2. Enter to bluetoothctl
armsom@armsom:~$ bluetoothctl
# 3. Input the below commands to connect
armsom@armsom:~$ power on
armsom@armsom:~$ agent on
armsom@armsom:~$ default-agent
armsom@armsom:~$ scan on
armsom@armsom:~$ pair yourDeviceMAC
```
#### HDMI {#sige-manual-hdmi}

| 모델 | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| 해상도 | 8Kp60 | 4Kp120 | 4Kp60 | 4Kp60 |

1. HDMI 케이블을 사용하여 ArmSoM-Sige를 HDMI 디스플레이에 연결합니다.
2. Linux 시스템을 부팅한 후 HDMI 디스플레이에 이미지가 표시되면 HDMI 인터페이스가 올바르게 작동하는 것입니다.

:::tip

많은 노트북에는 HDMI 포트가 있지만 일반적으로 HDMI 출력만 있고 HDMI 입력은 지원하지 않습니다. 이는 노트북 화면에 다른 장치의 HDMI 출력을 표시할 수 없음을 의미합니다. 개발 보드의 HDMI를 노트북의 HDMI 포트에 연결하기 전에 노트북이 HDMI 기능을 지원하는지 확인하세요. 디스플레이가 없으면 먼저 시스템이 데스크톱 버전인지 확인하세요. 서버 버전에서는 터미널만 표시될 수 있습니다.

:::

##### HDMI ~ VGA 디스플레이 테스트 {#sige-manual-hdmi-to-vga-display-test}
1. 필수 액세서리:
- HDMI-VGA 변환기
- VGA 케이블 및 VGA 포트가 있는 디스플레이

2. HDMI에서 VGA 디스플레이 테스트는 아래와 같습니다.

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

HDMI를 VGA로 변환하는 경우 ArmSoM-Sige 제품이나 Linux 시스템에 대한 추가 구성이 필요하지 않습니다. 문제가 발생하면 HDMI-VGA 변환기, VGA 케이블 및 디스플레이에 문제가 있는지 확인하세요.

:::
#### USB {#sige-manual-usb}

| 모델 | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| USB | 1x Type-C 3.0, 1x USB3.0, 1x USB2.0 | 1x Type-C 3.0, 1x USB3.0, 1x USB2.0 | 1x Type-C 3.0, 1x USB3.0, 1x USB2.0 | 2x USB2.0 |

:::info

USB 인터페이스는 USB 허브를 사용하여 확장할 수 있습니다.

:::

##### 테스트 USB 마우스 또는 키보드 {#sige-manual-testing-usb-mouse-or-keyboard}
1. USB 키보드를 ArmSoM-Sige 제품의 USB 포트에 삽입하세요.
2. ArmSoM-Sige 제품을 HDMI 디스플레이에 연결하세요.
3. 마우스나 키보드가 시스템을 정상적으로 작동하는 경우 USB 인터페이스가 올바르게 작동하는 것입니다(마우스는 시스템의 데스크탑 버전에서만 작동합니다).

##### 테스트 USB 저장 장치 {#sige-manual-testing-usb-storage-device}
1. USB 플래시 드라이브 또는 USB 외장 하드 드라이브를 ArmSoM-Sige 제품의 USB 포트에 삽입하세요.
2. 다음 명령을 실행하십시오. 당신이 본다면 `sdX` 출력하면 USB 드라이브가 성공적으로 인식됩니다.
```
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. 사용 `mount` USB 드라이브를 마운트하는 명령 `/mnt` USB 드라이브에 있는 파일을 확인하세요.
```
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```
4. 장착 후 사용하세요. `df -h` USB 드라이브의 용량 사용량과 마운트 지점을 확인하는 명령:
```
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

##### USB 카메라 {#sige-manual-usb-camera}

1. UVC 프로토콜을 지원하는 USB 카메라를 준비하여 ArmSoM-Sige 제품의 USB 포트에 연결하세요.

2. `v4l2-ctl --list-devices`로 USB 카메라의 캡처 장치 노드를 확인합니다. 이 예에서는 `/dev/video40`을 사용합니다.
```
armsom@armsom:~$ v4l2-ctl --list-devices
Logitech HD Webcam C93 (usb-xhci-hcd.5.auto-1):
        /dev/video40
        /dev/video41
        /dev/media4
```

3. 데스크톱 환경에서는 Cheese/guvcview로 USB 카메라를 바로 열 수 있습니다. 사용 방법은 [ArmSoM 카메라 애플리케이션](../Advanced%20Manual/2.armsom-camera.md)을 참고하세요.

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-캠</div>

사진을 캡처하려면:
```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! jpegenc ! multifilesink location=/home/armsom/test.jpg;
```

비디오를 녹화하려면:
```bash
gst-launch-1.0 v4l2src num-buffers=512 device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw, format=NV12, width=1920, height=1080, framerate=30/1 ! tee name=t ! queue ! mpph264enc ! queue ! h264parse ! mpegtsmux ! filesink location=/home/armsom/test.mp4
```

캡처 장치 노드에서 지원하는 MJPEG 해상도와 프레임 속도를 확인합니다.

```bash
v4l2-ctl -d /dev/video40 --list-formats-ext
```

데스크톱 세션에서 다음 명령으로 하드웨어 디코딩을 사용해 미리 볼 수 있습니다. 이 예에서는 캡처 노드 `/dev/video40`을 사용합니다.

```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>


#### M.2 키M {#sige-manual-m2-key-m}

ArmSoM-Sige7/5/3는 M.2 키 M 커넥터를 제공합니다.

- 제품 뒷면에 M.2 Key M 커넥터가 있습니다. 보드에는 M.2 2280 NVMe SSD를 배치하기 위한 표준 M.2 2280 장착 구멍이 포함되어 있습니다.  
  **<font color='red'>참고: 이 M.2 인터페이스는 M.2 SATA SSD를 지원하지 않습니다.</font>**

```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ mount /dev/nvme0n1 temp
```

#### 오디오 {#sige-manual-audio}

헤드폰을 CN2에 연결합니다.

부팅할 때 내장 아날로그 사운드 카드가 자동으로 설정됩니다. 아래 명령은 카드 ID로 이 장치를 선택합니다.

**사운드 카드 확인**

```bash
aplay -l
arecord -l
```

재생 장치 목록에서 `rockchipes8316`를 찾습니다. 재부팅하면 카드 번호가 바뀔 수 있습니다.

**왼쪽 및 오른쪽 채널 테스트**

첫 번째 명령은 각 채널을 한 번씩 테스트합니다. 두 번째 명령은 오른쪽 채널의 샘플을 재생합니다. 원하는 WAV 파일의 경로로 바꿀 수 있습니다.

```bash
speaker-test -D plughw:CARD=rockchipes8316,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8316,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

**녹음**

:::tip 마이크 연결

보드에는 마이크용 테스트 패드 `T34`와 `T35`가 있습니다. 내장 오디오 코덱으로 녹음하려면 외장 마이크를 이 두 패드에 직접 납땜해야 합니다. 헤드폰 단자는 재생 전용입니다.

:::

마이크에 대고 5초간 말합니다.

```bash
arecord -D plughw:CARD=rockchipes8316,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

**녹음 파일 재생**

```bash
aplay -D plughw:CARD=rockchipes8316,DEV=0 /tmp/mic.wav
```

#### FAN {#sige-manual-fan}

Sige 제품에는 0.8mm 커넥터를 사용하는 5V 팬이 장착되어 있습니다.

팬은 현재 5가지 기본 상태로 작동합니다.

| 온도 범위 | 상태 | PWM 속도 |
| ----------------- | ----- | --------- |
| 50°C 미만    | 0     | 0         |
| 50°C - 55°C       | 1     | 50        |
| 55°C - 60°C       | 2     | 100       |
| 60°C - 65°C       | 3     | 150       |
| 65°C - 70°C       | 4     | 200       |
| 70°C 이상        | 5     | 250       |

```
// Check current fan speed
armsom@armsom:~$ cat /sys/class/hwmon/hwmon9/pwm1
```

#### 40 비밀번호 {#sige-manual-40-pin}

Sige 제품은 시중에 나와 있는 대부분의 센서와 호환되는 40-PIN GPIO 헤더를 제공합니다.   

##### 배선 Armbian 지침 {#sige-manual-wiring-armbian-instructions}

WiringOP 코드를 다음에서 다운로드하세요. [배선-암비안](https://github.com/ArmSoM/wiring-armbian).

- 출력을 테스트합니다. `gpio readall` 아래와 같이 명령을 내립니다.

:::note

다음은 현재 보드에 대한 배선 참조가 아닌 WiringOP의 역사적 Sige7 출력입니다. 핀 13/15에 대한 이전 매핑은 V1.1 회로도와 다릅니다: 13=GPIO3_C0 (112), 15=GPIO3_B7 (111). 제품 핀 정의를 따르고 설치된 WiringOP 보드 매핑을 확인합니다. 다른 Sige 모델에서 이러한 예시 번호를 재사용하지 마십시오.

:::

```
 +------+-----+----------+--------+---+  ArmSoM-Sige7(BPI-M7) +---+--------+----------+-----+------+  
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |  
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+  
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |  
 |  139 |   0 |    SDA.7 |     IN | 1 |  3 || 4  |   |        | 5V       |     |      |  
 |  138 |   1 |    SCL.7 |     IN | 1 |  5 || 6  |   |        | GND      |     |      |  
 |  115 |   2 |    PWM15 |    OUT | 0 |  7 || 8  | 1 | ALT10  | GPIO0_B5 | 3   | 13   |  
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | GPIO0_B6 | 4   | 14   |  
 |  113 |   5 | GPIO3_C1 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO3_B5 | 6   | 109  |  
 |  111 |   7 | GPIO3_B7 |     IN | 0 | 13 || 14 |   |        | GND      |     |      |  
 |  112 |   8 | GPIO3_C0 |     IN | 0 | 15 || 16 | 0 | IN     | GPIO3_A4 | 9   | 100  |  
 |      |     |     3.3V |        |   | 17 || 18 | 1 | IN     | GPIO4_C4 | 10  | 148  |  
 |   42 |  11 | SPI0_TXD |     IN | 1 | 19 || 20 |   |        | GND      |     |      |  
 |   41 |  12 | SPI0_RXD |     IN | 1 | 21 || 22 |   |        | SARADC_IN4 |     |      |  
 |   43 |  14 | SPI0_CLK |     IN | 1 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 44   |  
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 45   |  
 |  150 |  17 | GPIO4_C6 |     IN | 1 | 27 || 28 | 0 | OUT    | GPIO4_C5 | 18  | 149  |  
 |   63 |  19 | GPIO1_D7 |     IN | 1 | 29 || 30 |   |        | GND      |     |      |  
 |   47 |  20 | GPIO1_B7 |     IN | 1 | 31 || 32 | 0 | IN     | GPIO3_C2 | 21  | 114  |  
 |  103 |  22 | GPIO3_A7 |     IN | 1 | 33 || 34 |   |        | GND      |     |      |  
 |  110 |  23 | GPIO3_B6 |     IN | 0 | 35 || 36 | 0 | IN     | GPIO3_B1 | 24  | 105  |  
 |    0 |  25 | GPIO0_A0 |     IN | 1 | 37 || 38 | 0 | IN     | GPIO3_B2 | 26  | 106  |  
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | GPIO3_B3 | 27  | 107  |  
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+  
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |  
 +------+-----+----------+--------+---+  ArmSoM-Sige7(BPI-M7) +---+--------+----------+-----+------+  
```

- GPIO 핀을 출력 모드로 설정합니다. 세 번째 매개변수에는 핀에 해당하는 wPi 번호가 필요합니다.

```
armsom@armsom:~$ sudo gpio mode 2 out
```

- GPIO 핀을 로우 레벨로 출력하도록 설정하세요. 설정 후에는 멀티미터를 사용하여 핀의 전압을 측정할 수 있습니다. 0V로 표시되면 낮은 레벨이 성공적으로 설정된 것입니다.

```
armsom@armsom:~$ sudo gpio write 2 0
```

- 높은 레벨을 출력하려면 GPIO 핀을 설정하세요. 설정 후에는 멀티미터를 사용하여 핀의 전압을 측정할 수 있습니다. 3.3V로 표시되면 높은 레벨이 성공적으로 설정된 것입니다.

```
armsom@armsom:~$ sudo gpio write 2 1
```

- 다른 핀의 설정 방법도 비슷합니다. wPi 번호를 해당 핀 번호로 변경하면 됩니다.

#### RGB LED {#sige-manual-rgb-led}

Sige에는 녹색 LED와 빨간색 LED라는 두 개의 사용자 표시 LED가 있습니다. 

- 사용자 녹색 LED  
  기본적으로 커널 실행을 지속적으로 나타냅니다.   

- 사용자 빨간색 LED
  기본적으로 꺼져 있으며 사용자가 제어할 수 있습니다.  

사용자는 다음 명령으로 제어할 수 있습니다.   

```  
armsom@armsom:~$ sudo su
armsom@armsom:~$ echo timer > /sys/class/leds/red/trigger
armsom@armsom:~$ echo activity > /sys/class/leds/red/trigger
```

#### RTC {#sige-manual-rtc}

- 시즈의 특징은 **hym8563** RTC 칩.  
- 먼저 2핀 헤더를 이용하여 RTC 배터리를 삽입하여 RTC IC에 전원을 공급합니다.
- RTC 커넥터에 RTC 배터리를 보관하고 생성된 rtc hym8563 장치를 확인해야 합니다. 

```bash 
armsom@armsom:~$ dmesg | grep rtc
[ 6.407133] rtc-hym8563 6-0051: rtc information is valid  
[ 6.412731] rtc-hym8563 6-0051: registered as rtc0  
[ 6.413779] rtc-hym8563 6-0051: setting system clock to 2022-06-22T01:22:26 UTC (1655860946)  
```

- rtc0을 찾은 후 다음 명령을 사용하여 시스템 시간을 설정하고 rtc0에 동기화합니다.  

```bash
armsom@armsom:~$ hwclock -r
2023-11-03 10:32:40.461910+00:00  
armsom@armsom:~$ date
Fri 3rd Nov 10:33:12 UTC 2023
armsom@armsom:~$ hwclock -w
armsom@armsom:~$ hwclock -r
armsom@armsom:~$ poweroff
```

- 10+분 동안 RTC 배터리를 끄고 배터리를 다시 삽입한 후 Sige7를 부팅하고 RTC가 시스템 시계와 동기화되었는지 확인합니다.   

```bash
armsom@armsom:~$ hwclock -r
2023-11-03 10:35:40.461910+00:00  
armsom@armsom:~$ date
Fri 3rd Nov 10:36:01 UTC 2023
```

#### MIPI-CSI {#sige-manual-mipi-csi}

| 포트 | 카메라 모듈 | 센서 해상도 및 프레임 속도 |
| --- | --- | --- |
| MIPI-CSI0 · CAM0 (J12) | [ArmSoM Camera Module 1 (OV13850)](#sige-manual-using-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI0 · CAM0 (J12) | [SC132GS (DC132, 컬러)](#sige-manual-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| MIPI-CSI1 · CAM1 (J25) | [ArmSoM Camera Module 1 (OV13850)](#sige-manual-using-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI1 · CAM1 (J25) | [SC132GS (DC132, 컬러)](#sige-manual-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution 주의

**케이블을 연결하거나 분리하기 전에 전원을 끄세요.** J25에 OV13850을 연결할 때는 `PWM13-M2`(J4의 31번 핀)를 비활성화하세요.

:::

**명령줄에서 카메라 활성화하기(모든 시스템 지원)**

부팅 설정 파일에서 사용하는 포트와 모듈에 해당하는 줄 앞의 `#`을 지우고 같은 포트의 다른 카메라 항목은 주석 처리하세요.

```bash
sudo nano /boot/uEnv/uEnvarmsom-sige7.txt
```

```ini
# MIPI-CSI0 · CAM0 (J12)
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-ov13850-csi0-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-sc132gs-csi0-overlay.dtbo

# MIPI-CSI1 · CAM1 (J25)
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-ov13850-csi1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-sc132gs-csi1-overlay.dtbo
```

**그래픽 메뉴 · ArmSoM OS 전용**

터미널에서 `sudo armsom-overlay`를 실행합니다. ↑/↓와 Space 키로 해당 포트의 기존 선택을 해제하고 새 모듈을 선택합니다. Esc를 누른 다음 **Review** 화면에서 **OK**를 선택하고 Enter를 누릅니다. 자세한 내용은 [오버레이 설정 가이드](/advanced-manual/overlay#menu-config)를 참고하세요.

어느 방법을 사용하든 설정을 저장한 후 `sudo reboot`를 실행합니다. 오버레이가 없으면 보드에 맞는 커널과 디바이스 트리 파일을 업데이트하세요.

<span id="camera-list" className="armsom-section-anchor" />

**카메라 및 비디오 노드 확인**

```bash
armsom-camera list
```

<details>
<summary>출력 예시</summary>

```text
ov13850-m00  OV13850  J12  /dev/video22  /dev/v4l-subdev2
  2112x1568 @ 30 fps  (default 30 fps)
  4224x3136 @ 7.5 fps
sc132gs-m01  SC132GS  J25  /dev/video31  /dev/v4l-subdev7
  1080x1280 @ 15, 25, 30, 60, 120 fps  (default 60 fps)
  ISP scale (preview/photo/video only): 540x640@30, 540x640@60
```

</details>

모델명과 커넥터 번호로 `/dev/videoN`을 찾아 아래 명령의 비디오 노드를 바꾸세요.

<details>
<summary>카메라 도구 설치(필요한 경우)</summary>

`gst-launch-1.0`을 찾을 수 없다는 메시지가 표시되면 다음 명령을 실행하세요.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

데스크톱과 Server 버전 모두 사진과 동영상을 촬영할 수 있습니다. 미리보기는 데스크톱에서만 가능하며 `Ctrl+C`로 종료합니다. 모드를 변경하기 전에 모든 촬영과 미리보기를 중지하세요.

##### ArmSoM Camera Module 1 (OV13850) {#sige-manual-using-armsom-camera-module1}

[ArmSoM Camera Module 1](/armsom-camera-module1)

**부팅 시 기본값 · 2112×1568 @ 30 fps**

자동 노출로 프레임 속도가 낮아지면 같은 프레임 수를 녹화하는 데 더 오래 걸릴 수 있습니다.

<span id="sige-manual-capture-images-using-v4l2-ctl" className="armsom-section-anchor" />

**JPEG 사진 촬영**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

<span id="sige-manual-record-video-using-gst-launch-10" className="armsom-section-anchor" />

**H.264 동영상 녹화(MP4, 300프레임)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**데스크톱 미리보기(창 크기: 1056×784)**

```bash
gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>모드 변경 4224×3136 @ 7.5 fps</summary>

OV13850 두 대를 활성화하면 기본 모드를 사용하세요.

```bash
sudo armsom-camera set --camera ov13850 --size 4224x3136 --fps 7.5
armsom-camera status --camera ov13850
```

**JPEG 사진 촬영**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**H.264 동영상 약 10초 녹화(MP4)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=60 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**데스크톱 미리보기(창 크기: 1056×784)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

**기본 모드 복원**

```bash
sudo armsom-camera reset --camera ov13850
```

</details>

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### SC132GS (DC132) {#sige-manual-sc132gs}

**부팅 시 기본값 · 1080×1280 @ 60 fps**

**JPEG 사진 촬영**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=120 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs.jpg
```

**H.264 동영상 약 10초 녹화(MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=600 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs.mp4
```

**데스크톱 미리보기(창 크기: 756×896)**

```bash
gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>모드 변경 1080×1280 @ 120 fps</summary>

전환 전에 모든 캡처를 중지하세요. 도구가 3A 서비스를 다시 시작하고 IQ 파일을 자동으로 선택합니다. 120 fps를 사용하려면 커널과 오버레이가 300 MHz와 600 MHz를 모두 지원해야 합니다.

두 SC132GS 센서는 하나의 IQ 파일을 공유합니다. `--all`은 모든 SC132GS에 같은 모드를 적용합니다.

`120`을 원하는 프레임 속도로 바꾸세요.

```bash
sudo armsom-camera set --camera sc132gs --fps 120 --all
armsom-camera status
```

촬영 명령의 `framerate=60/1`을 선택한 속도에 맞게 변경하세요. 약 10초간 녹화하려면 `num-buffers`를 프레임 속도의 10배로 설정하세요.

**JPEG 사진 촬영**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**H.264 동영상 약 10초 녹화(MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**데스크톱 미리보기(창 크기: 756×896)**

```bash
gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
    videoconvert ! ximagesink sync=false
```

**기본 모드 복원**

120 fps에서는 고성능 코어가 자동으로 성능 모드로 전환됩니다. 촬영 후 다른 프레임 속도로 바꾸거나 `reset`을 실행하면 기존 주파수 정책으로 돌아갑니다.

```bash
sudo armsom-camera reset --camera sc132gs --all
```

</details>

:::tip

Debian 12 데스크톱에서는 Cheese와 guvcview에서도 카메라와 모드를 선택할 수 있습니다. 자세한 내용은 [ArmSoM 카메라 애플리케이션](/advanced-manual/armsom-camera) 문서를 참조하세요.

:::

#### MIPI DSI {#sige-manual-mipi-dsi}

ArmSoM-Sige7/5/3는 최대 4K@60Hz.의 해상도를 지원합니다.

1. 아래 이미지와 같이 케이블을 연결하세요.

![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)

<div className="armsom-image-caption">sige7-디스플레이-10-hd</div>


2. 10.1인치 MIPI LCD 화면 구성하기

- 기본적으로 Linux 이미지에는 MIPI LCD 화면 구성이 활성화되어 있지 않습니다. MIPI LCD 화면을 사용하려면 수동으로 활성화해야 합니다.

- 사용 `nano` 열다 `/boot/armbianEnv.txt` 파일:

```bash
sudo nano /boot/armbianEnv.txt
```

- 이 파일에서 "overlays=" 키워드를 찾거나 추가하세요.

```bash
// Choose according to your product
overlays=armsom-sige7-display-10hd // Sige7
overlays=armsom-sige5-display-10hd // Sige5
overlays=armsom-sige3-display-10hd // Sige3
```

단축키: Ctrl + S 저장 Ctrl + X 종료

편집 후 오버레이 설정을 적용하고 디스플레이 10 HD를 지원하려면 장치를 다시 시작하세요.

<span id="sige-manual-doc-section-4" className="armsom-section-anchor" />

### CPU/GPU/NPU/DDR {#sige-manual-cpugpunpuddr}

다음 예에서는 Sige7를 사용하여 CPU, GPU, NPU 및 DDR에 대한 고정 주파수 및 성능 모드를 설정하는 방법을 보여줍니다.

#### 고정 주파수 설정 {#sige-manual-fixed-frequency-settings}
##### CPU 고정 주파수 {#sige-manual-cpu-fixed-frequency}
ArmSoM-Sige7 CPU는 4 A55 코어와 4 A76 코어로 구성되며 세 개의 개별 그룹으로 관리됩니다. 노드는 다음과 같습니다:

```
/sys/devices/system/cpu/cpufreq/policy0: (corresponding to 4 A55: CPU0-3)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

/sys/devices/system/cpu/cpufreq/policy4: (corresponding to 2 A76: CPU4-5)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

/sys/devices/system/cpu/cpufreq/policy6: (corresponding to 2 A76: CPU6-7)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies // Get current supported CPU frequencies
408000 600000 816000 1008000 1200000 1416000 1608000 1800000 2016000 2208000 2400000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors // Get CPU operating modes
conservative ondemand userspace powersave performance schedutil 
```

기본값은 자동 주파수 스케일링 모드: schedutil(복원하려면 이 모드로 설정)입니다.

###### 수동 고정 주파수 설정 {#sige-manual-manual-fixed-frequency-settings}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 2016000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set frequency to 2016000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq  # Verify if set successfully
2016000
```
다른 두 CPU 그룹도 해당 노드를 동작시켜 유사하게 설정할 수 있습니다.

##### GPU 고정 주파수 {#sige-manual-gpu-fixed-frequency}
###### GPU 노드 경로 {#sige-manual-gpu-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/fb000000.gpu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_frequencies  // Get supported GPU frequencies
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000 200000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_governors // Get GPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
기본값은 자동 주파수 스케일링 모드입니다: simple_ondemand(복원하려면 이 모드로 설정).

###### 수동 고정 주파수 설정 {#sige-manual-manual-fixed-frequency-settings-1}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1000000000 | sudo tee /sys/class/devfreq/fb000000.gpu/userspace/set_freq > /dev/null  # Set frequency to 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq  // Verify if set successfully
1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/load   // Check GPU load
28@300000000Hz
```

##### DDR 고정 주파수 {#sige-manual-ddr-fixed-frequency}
###### DDR 노드 경로 {#sige-manual-ddr-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/dmc/
available_frequencies  cur_freq  downdifferential  load      min_freq  polling_interval  subsystem      target_freq  trans_stat  upthreshold
available_governors    device    governor          max_freq  name      power             system_status  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_frequencies // Get supported DDR frequencies
528000000 1068000000 1560000000 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_governors // Get DDR operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
기본값은 자동 주파수 스케일링 모드입니다: dmc_ondemand(복원하려면 이 모드로 설정).

###### 수동 고정 주파수 설정 {#sige-manual-manual-fixed-frequency-settings-2}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/dmc/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 2112000000 | sudo tee /sys/class/devfreq/dmc/userspace/set_freq > /dev/null  # Set frequency to 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq   // Verify if set successfully
2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/load  // Check DDR load
7@528000000Hz
```

##### NPU 고정 주파수 {#sige-manual-npu-fixed-frequency}
###### NPU 노드 경로 {#sige-manual-npu-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat  userspace
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_frequencies     // Get supported NPU frequencies
200000000 300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_governors // Get NPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
기본값은 자동 주파수 스케일링 모드입니다: simple_ondemand(복원하려면 이 모드로 설정).

###### 수동 고정 주파수 설정 {#sige-manual-manual-fixed-frequency-settings-3}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1000000000 | sudo tee /sys/class/devfreq/fdab0000.npu/userspace/set_freq > /dev/null  # Set frequency to 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq  // Verify if set successfully
1000000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load  # Check NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

#### 성능 모드 {#sige-manual-performance-modes}

```
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/dmc/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null
```

<!-- SIGE_MANUAL_END -->

<span id="doc-section-5" className="armsom-section-anchor" />

## 제품 인증서 {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

![sige7-sige7-ce-fc-rohs](/img/sige/sige7-ce-fc-rohs.jpeg)

<div className="armsom-image-caption">sige7-sige7-ce-fc-rohs</div>


<span id="doc-section-6" className="armsom-section-anchor" />

## 공급 명세서 {#supply-statement}

ArmSoM~Sige7은 적어도 1월 2034까지 생산됩니다.

## 샘플 구매  {#purchase-samples}
ArmSoM 온라인 상점: [https://www.armsom.org/product-page/sige7](https://www.armsom.org/product-page/sige7)

ArmSoM Aliexpress 온라인 상점: [https://aliexpress.com/item/3256806184323776.html](https://aliexpress.com/item/3256806184323776.html)

ArmSoM 타오바오 상점: [https://item.taobao.com/item.htm?id=757023687970](https://item.taobao.com/item.htm?id=757023687970)

OEM&ODM, 연락주세요: sales@armsom.org

## 다른 사람들은 Sige7에 대해 어떻게 말합니까? {#what-do-others-say-about-the-sige7}

- [팔](https://www.arm.com/zh-TW/architecture/system-architectures/systemready-certification-program/ir): SystemReady IR은 임베디드 Arm SoC 기반 시스템의 임베디드 Linux/BSD 생태계 요구 사항을 충족하도록 맞춤화되었습니다.
- [cnx-소프트웨어](https://www.cnx-software.com/2024/01/30/banana-pi-bpi-m7-thin-rockchip-rk3588-sbc-dual-2-5gbe-m-2-nvme-storage-hdmi-2-1): ArmSoM-Sige7 – 듀얼 2.5GbE, M.2 NVMe 스토리지, HDMI 2.1 등을 갖춘 얇은 Rockchip RK3588 SBC
- [노트북 수표](https://www.notebookcheck.net/Banana-Pi-BPI-M7-debuts-as-new-Pico-ITX-sized-single-board-computer-with-8K-video-outputs.768533.0.html): ArmSoM-Sige7, 8K 비디오 출력을 갖춘 새로운 Pico-ITX 크기의 싱글 보드 컴퓨터로 데뷔
- [약탈하는](https://liliputing.com/banana-pi-bpi-m7-router-board-now-available-for-165-rk3588-processor-dual-2-5-gb-ethernet-wifi-6-and-bt-5-2): ArmSoM-Sige7 라우터 보드를 $165에 구매 가능(RK3588 프로세서, 듀얼 2.5 Gb 이더넷, WiFi 6 및 BT 5.2)
- [그포스](https://itsfoss.com/arosom-sige7-review/): 이 SBC는 Raspberry Pi 5를 부끄럽게 만듭니다.
- [전자 연구실](https://www.electronics-lab.com/armsom-sige7-review-a-rockchip-rk3588-sbc-with-dual-2-5gbe-ethernet-nvme-storage-and-triple-display-output): ArmSom Sige7 리뷰- 듀얼 2.5GbE 이더넷, NVMe 스토리지 및 트리플 디스플레이 출력을 갖춘 A Rockchip RK3588 SBC
- [매거진메하트로니카](https://magazinmehatronika.com/banana-pi-bpi-m7-a-k-a-armsom-sige7-recenzija): 암솜 Sige7 recenzija
- [sk](https://www.sk.rs/arhiva/clanak/33374/armsom-sige7-lici-na-bananu-ali-nije): 암솜 Sige7
- [기술적으로 확실하지 않음](https://www.youtube.com/watch?v=Cw91DFgMFQQ): ArmSoM Sige7 대 Raspberry Pi 5: 궁극적인 싱글 보드 전투 – 누가 최고를 통치합니까?
- [하브르](https://habr.com/ru/companies/selectel/articles/774782/): 32 GB RAM을 지원하는 단일 보드입니다. 이것은 어떤 종류의 장치입니까?
- [플라티마 팅커스](https://www.youtube.com/watch?v=dwth8_nQvG4): ArmSoM Forge1 및 Sige7 - 제가 테스트한 최고의 ARM SBC입니다!
- [sbc 비교](https://sbc.compare/18-armsom-sige7-8gb): Sige7 sbc.compare의 벤치마크 비교

## 사용 사례 {#use-case}

- [Frigate NVR용 Rockchip RK3588 SBC 최적화: CPU, GPU, NPU 및 VPU 오프로딩.](https://medium.com/@beegeenz/optimising-the-rockchip-rk3588-sbc-for-frigate-nvr-cpu-gpu-npu-and-vpu-offloading-ee226ee85cf1): Frigate NVR용 Rockchip RK3588 SBC 최적화: CPU, GPU, NPU 및 VPU 오프로딩.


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

:::danger [열 관리]

효과적인 냉각 조치가 없으면 메인 칩의 표면 온도가 60도를 초과할 수 있습니다. 장치를 취급할 때 화상을 방지하기 위해 SoC 및 주변 전력 인덕터에 직접 닿지 않도록 하십시오. 과열로 이어질 수 있는 국부적인 열 축적을 방지하기 위해 작동 중에 환경의 환기가 잘 되는지 확인하십시오. 또한 직사광선이 닿는 곳에 장치를 두지 마십시오. 공식 중에서 선택하는 것이 좋습니다. [냉각팬](./sige-active-cooling-kit), [방열판](./sige-diy-case1)또는 특정 사용 조건에 따라 타사 냉각 키트를 사용하여 최적의 냉각 성능을 보장합니다.

:::
