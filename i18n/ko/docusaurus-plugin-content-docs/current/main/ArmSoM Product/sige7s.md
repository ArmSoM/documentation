---
title: "ArmSoM Sige7S | RK3588S 단일 보드 컴퓨터 문서"
description: "ArmSoM-Sige7s은 차세대 플래그십 옥타 코어 64비트 프로세서인 Rockchip RK3588s로 구동됩니다. I2C, SPI, UART, CAN 등 임베디드 업계에서 일반적으로 사용되는 통신 버스를 포괄하는 다양한 하드웨어 인터페이스를 갖추고 있습니다. 멀티미디어의 경우 마이크로 HDMI 포트는 60fps에서 최대 8K의 비디오 출력을 지원합니다. 최대 2.4GHz의 클럭을 자랑하는 옥타 코어 CPU는 서버 및 게이트웨이와 같은 애플리케이션의 일일 멀티태스킹 요구 사항을 처리합니다. 통합 NPU는 6 TOPS 컴퓨팅 성능을 제공하여 다양한 모델 알고리즘의 성능을 크게 향상시킵니다."
keywords: [armsom, armsom-sige7s, rk3588s maker kit, rockchip, rk3588s product overview]
sidebar_label: "Sige7s"
sidebar_position: 2
slug: /armsom-sige7s
image: /img/sige/sige7s-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';


import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige7s" className="armsom-section-anchor" />

<ProductIntro model="sige7s" title="제품소개: Sige7s" />

Rockchip RK3588S 옥타코어 프로세서 · 6 TOPS NPU · 최대 32 GB 메모리

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## 개요 {#overview}

ArmSoM-Sige7s은 Rockchip의 최신 플래그십 RK3588s, 옥타 코어 64비트 프로세서로 구동되며, 최대 주파수는 2.4GHz, 6 TOPS NPU, 최대 32GB RAM입니다. 

![ArmSoM-sige7s](/img/sige/sige7s-bananer.png)

<div className="armsom-image-caption">ArmSoM-sige7s</div>


Sige7s은 ARM PC, 엣지 컴퓨팅, 클라우드 서버, AI, 클라우드 컴퓨팅, 가상/증강 현실, 블록체인, 스마트 NVR 등 다양한 애플리케이션에 적용됩니다.
 

SoC는 최대 8K 비디오 디코딩 및 8K@30fps H.264/H.265 인코딩을 지원합니다. 실제 모드는 시스템 소프트웨어에 따라 다릅니다.

### 주요 매개변수 {#key-parameter}

- **SoC**: Rockchip RK3588s
- **CPU**: 4x Cortex-A76 @ 2.4GHz + 4x Cortex-A55 @ 1.8GHz, 8nm
- **GPU**: ARM Mali-G610 MP4 
- **NPU**: 최대 6 TOPS (INT8), INT4/INT8/INT16 혼합 컴퓨팅 지원
- **VPU/코덱**:
  - **하드웨어 디코드**: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **하드웨어 인코딩**: 8K@30fps H.265 / H.264
- **RAM**: 2GB/4GB/8GB/16GB/32GB (최대 32GB) 64비트 LPDDR4/LPDDR4x
- **저장**: 16GB/32GB/64GB/128GB eMMC 모듈, 온보드 16MB SPI 플래시; 참조 [64GB eMMC 모듈 가이드](./armsom-emmc-module) 설치 및 구매 정보를 확인하세요.
- **WIFI/BT**: IEEE 802.11a/b/g/n/ac/ax WIFI6 및 BT5 
- **작동 전압**: 넓은 입력 전압, 5V ~ 23V (±5% 허용 오차)
- **작동 온도**: 0°C ~ 80°C  
- **OS**: 
  - **공식**: Debian 12, Ubuntu 22.04
  - **3자사**: Armbian, 아치 Linux, 오픈수세
- **PCB**: 12층
- **무게**: 46.6g
- **크기**: 92mm × 62mm x 14.6mm

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## 하드웨어 {#hardware}

### 하드웨어 인터페이스 {#hardware-interface}

![ArmSoM-Sige7s front & back](/img/sige/armsom-sige7s-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige7s 앞 &amp; 뒤</div>

 
### 하드웨어 사양 {#hardware-spec}
<details>
    <summary>
        Sige7s 하드웨어 사양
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
            <th><li>Rockchip RK3588s</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588s 쿼드 코어 Cortex-A76 @ 2.4GHz + 쿼드 코어 Cortex-A55 @ 1.8GHz, 8nm 프로세스</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>Mali-G610 MP4 GPU(4x256KB L2 캐시)</li><li>OpenGL ES3.2 / OpenCL2.2 / Vulkan1.1 지원</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS @ INT8 (3 NPU 코어)</li><li>INT4 / INT8 / INT16 혼합 작업 지원</li><li>딥 러닝 프레임워크 지원: TensorFlow, MXNet, PyTorch, Caffe, Tflite, Onnx NN, Android NN 등</li></th>
        </tr>
         <tr>
            <th>VPU/코덱</th>
            <th><li>하드웨어 디코딩: 8K @ 60fps H.265 / VP9 / AVS2, 8K @ 30fps H.264 AVC/MVC, 4K @ 60fps AV1, 1080P @ 60fps MPEG-2/-1 / VC-1 / VP8</li><li>하드웨어 인코딩: 8K @ 30fps H.265 / H.264</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>HDR 및 3DNR을 갖춘 통합 48MP ISP</li></th>
        </tr>
        <tr>
            <th>RAM</th>
            <th><li>2GB / 4GB / 8GB / 16GB / 32GB (최대 32GB까지 구성 가능) 64-bit LPDDR4 / LPDDR4x</li></th>
        </tr>
        <tr>
            <th>플래시</th>
            <th><li>16GB / 32GB / 64GB / 128GB eMMC</li><li>MicroSD 카드 확장 지원</li></th>
        </tr>
        <tr>
            <th>네트워킹</th>
            <th><li>Wi-Fi 6 + BT5.0 (AIC8800)</li><li>PoE 기능이 있는 기가비트 이더넷 포트(추가 PoE 모듈 필요)</li></th>
        </tr>
        <tr>
            <th>비디오 출력</th>
            <th><li>1x DP1.4 (2-Lane), 최대 4K @ 60fps 지원</li><li>1x HDMI 2.1, 최대 8K @ 60fps 지원</li><li>1x DSI(2-Lane), 최대 1280×800 디스플레이 해상도 지원</li></th>
        </tr>
        <tr>
            <th>비디오 입력</th>
            <th><li>1 × MIPI CSI-2 (2 lanes) · IMX219 · 3280×2464 @ 15 fps</li></th>
        </tr>
        <tr>
            <th>오디오</th>
            <th><li>1x HDMI 오디오 출력</li><li>1x HP-OUT(헤드폰) 오디오 출력</li><li>1x USB Type-C 3.0 (DP1.4) 오디오 출력</li></th>
        </tr>
        <tr>
            <th>USB 인터페이스</th>
            <th><li>2x USB 3.0 (USB 3.1 Gen1 지원), 최대 5Gbps의 데이터 속도</li><li>2x USB 2.0, 고속(480Mbps), 최대 속도(12Mbps) 및 저속(1.5Mbps) 모드 지원</li></th>
        </tr>
        <tr>
            <th>40-핀</th>
            <th><li>Raspberry Pi 40핀 헤더와 완벽하게 호환되므로 다양한 액세서리 및 주변 장치에 연결할 수 있습니다.</li><li>UART / SPI / I2C / I2S / PWM / ADC / 5V 전력 / 3.3V 전력 지원</li></th>
        </tr>
        <tr>
            <th>기타</th>
            <th><li>1x 저전력 RTC 칩(LK8563S)에 전원을 공급하기 위한 배터리 입력 커넥터</li><li>2x 상태 LED(정상 시스템 작동 중에는 녹색 LED가 켜집니다)</li></th>
        </tr>
        <tr>
            <th>전원공급장치</th>
            <th><li>광범위한 입력 전압: 5V – 23V</li></th>
        </tr>
        <tr>
            <th>버튼</th>
            <th><li>1x PWRON 버튼(잠자기/깨우기 기능 지원)</li><li>1x Maskrom 버튼(Maskrom 깜박임 모드 진입 지원)</li></th>
        </tr>
        <tr>
            <th>OS 지원</th>
            <th><li>공식 지원: Debian 12, Ubuntu 22.04</li><li>제3자 지원: Armbian</li></th>
        </tr>
        <tr>
            <th>치수</th>
            <th><li>85 mm × 56 mm × 17 mm</li></th>
        </tr>
        <tr>
            <th>작동 온도</th>
            <th><li>0°C ~ 80°C</li></th>
        </tr>
    </tbody>
</table>
</details>

### RK3588s 블록 다이어그램 {#rk3588s-block-diagram}

<details>
    <summary>
        RK3588s 블록 다이어그램
    </summary>
    <img
  src="/img/sige/rk3588s.png"
  alt="rk3588s block diagram"
  className="session-details-live-video"/>
</details>

### 하드웨어 핀 정의 {#hardware-pin-definitions}

<details id="board-40pin">
    <summary>
        40-PIN 헤더
    </summary>
   


![ArmSoM SIGE7S 40Pin](/img/board-pinouts/sige7s-40pin.svg)

[오픈 풀 사이즈 핀아웃](/img/board-pinouts/sige7s-40pin.svg)

V1.0 회로도와 비교하여 확인했습니다. 다이어그램의 숫자는 물리적 핀입니다. NC는 연결되지 않았음을 의미합니다. DNP는 채워지지 않음을 의미합니다. 대체 기능을 사용하려면 일치하는 시스템 구성이 필요합니다. 레거시 GPIO 숫자는 Linux gpiochip 라인 오프셋이 아닙니다. 핀 7은 GPIO1_B7입니다. PWM3_IR_M3는 12, GPIO1_A7 핀에 있습니다.

이전 표의 장치 노드 예: `/dev/i2c1`, `/dev/i2c6`, `/dev/ttyS2`. 이름은 OS 및 장치 트리에 따라 달라지며 핀 정의가 아닙니다.

<div className='gpio_style'>

| GPIO 숫자(기존) | 기능 | 물리적 핀 | 물리적 핀 | 기능 | GPIO 숫자(기존) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 29 | GPIO0_D5 / I2C1_SDA_M2 / SPI3_CS1_M2 / I2S1_SDO3_M1 / CAN2_TX_M1 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 28 | GPIO0_D4 / I2C1_SCL_M2 / SPI3_CS0_M2 / I2S1_SDO2_M1 / CAN2_RX_M1 / PWM3_IR_M0 / PDM0_SDI2_M1 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 47 | GPIO1_B7 / SPDIF1_TX_M0 / PWM13_M2 / UART1_RX_M1 / I2C5_SDA_M3 | <div className='green'>7</div> | <div className='green'>8</div> | GPIO0_B5 / UART2_TX_M0 / I2S1_MCLK_M1 / I2C1_SCL_M0 / JTAG_TCK_M2 | 13 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | GPIO0_B6 / UART2_RX_M0 / I2S1_SCLK_M1 / I2C1_SDA_M0 / JTAG_TMS_M2 | 14 |
| 128 | GPIO4_A0 / I2S1_MCLK_M0 / SPI0_MISO_M1 / UART9_RTSN_M1 | <div className='green'>11</div> | <div className='green'>12</div> | GPIO1_A7 / PWM3_IR_M3 / SPI2_CS0_M0 / PDM1_SDI0_M1 | 39 |
| 129 | GPIO4_A1 / I2S1_SCLK_M0 / SPI0_MOSI_M1 / UART9_CTSN_M1 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 130 | GPIO4_A2 / I2S1_LRCK_M0 / SPI0_CLK_M1 | <div className='green'>15</div> | <div className='green'>16</div> | UART6_TX_M1 / GPIO1_A1 / SPI4_MOSI_M2 / I2C2_SCL_M4 | 33 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | GPIO1_A0 / UART6_RX_M1 / SPI4_MISO_M2 / I2C2_SDA_M4 | 32 |
| 42 | GPIO1_B2 / SPI0_MOSI_M2 / UART4_RX_M2 / PDM1_SDI3_M1 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | GPIO1_B1 / SPI0_MISO_M2 / PDM1_SDI2_M1 | <div className='green'>21</div> | <div className='green'>22</div> | GPIO1_B0 / SPI2_CS1_M0 / PDM1_SDI1_M1 | 40 |
| 43 | GPIO1_B3 / SPI0_CLK_M2 / UART4_TX_M2 / PDM1_CLK1_M1 | <div className='green'>23</div> | <div className='green'>24</div> | GPIO1_B4 / SPI0_CS0_M2 / UART7_RX_M2 / PDM1_CLK0_M1 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / SPI0_CS1_M2 / UART7_TX_M2 | 45 |
| 136 | GPIO4_B0 / I2C6_SDA_M3 / I2S1_SDI3_M0 / UART8_TX_M0 / SPI2_CS1_M1 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO4_B1 / I2C6_SCL_M3 / I2S1_SDO0_M0 / UART8_RX_M0 / SPI0_CS1_M1 / SPDIF1_TX_M1 | 137 |
| 131 | GPIO4_A3 / UART0_TX_M2 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 132 | GPIO4_A4 / UART0_RX_M2 / SPI2_MISO_M1 / I2C3_SCL_M2 | <div className='green'>31</div> | <div className='green'>32</div> | GPIO3_B1 / PWM2_M1 / UART2_TX_M2 | 105 |
| 133 | GPIO4_A5 / UART3_TX_M2 / I2S1_SDI0_M0 / SPI2_MOSI_M1 / I2C3_SDA_M2 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 134 | GPIO4_A6 / UART3_RX_M2 / I2S1_SDI1_M0 / SPI2_CLK_M1 / I2C5_SCL_M2 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO4_B2 / CAN1_RX_M1 / PWM14_M1 / I2S1_SDO1_M0 / UART8_RTSN_M0 / SPI0_CS0_M1 / I2C7_SCL_M3 | 138 |
| 135 | GPIO4_A7 / I2S1_SDI2_M0 / SPI2_CS0_M1 / I2C5_SDA_M2 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO4_B3 / CAN1_TX_M1 / PWM15_IR_M1 / I2S1_SDO2_M0 / UART8_CTSN_M0 / I2C7_SDA_M3 | 139 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO3_C3 / PWM15_IR_M0 / UART7_CTSN_M1 / SPI1_CS1_M1 / I2C8_SDA_M4 | 115 |

</div>


#### 대체 기능 및 사용 제한 {#alternate-functions-and-usage-limits}

다이어그램과 표에는 회로도 시트 2 및 10의 SoC 기호에 있는 공통 UART, SPI, I2C, I2S, PWM, CAN, PDM, SPDIF 및 JTAG 옵션이 포함되어 있으며 시트를 통해 물리적 핀에 매핑됩니다. 23. **이는 구성 가능한 SoC 기능이며 모든 모드가 이 보드에서 활성화되거나 테스트된다는 주장은 아닙니다.** 핀을 공유하는 기능은 동시에 작동할 수 없습니다. 전용 디스플레이, 카메라, PCIe, GMAC 및 전원 관리 모드는 이 공통 인터페이스 다이어그램의 범위를 벗어납니다.

| 신호그룹 | 헤더에 노출된 물리적 핀 | 한계 |
| --- | --- | --- |
| SPI4_M2 | 16: MOSI; 18: MISO | CLK 및 CS0은 여기에 노출되지 않습니다. 이것은 완전한 SPI4 인터페이스가 아닙니다. |
| SPI3_M2 | 5: CS0; 3: CS1 | 칩은 완전한 SPI3 버스가 아닌 선택만 합니다. |
| SPI1_M1 | 40: CS1 | 하나의 칩 선택 신호만 |
| I2C8_M4 | 40: SDA | 여기에는 SCL이 노출되지 않습니다. |
| UART9_M1 | 11: RTSN; 13: CTSN | 흐름 제어 전용; TX/RX는 여기에 노출되지 않습니다. |
| UART7_M1 | 40: CTSN | 하나의 흐름 제어 신호; 핀의 UART7_M2 24/26와는 다릅니다. |
| UART2_M2 | 32: 텍사스 | RX는 여기에 노출되지 않습니다. 핀의 UART2_M0 8/10와는 다릅니다. |

핀 3/5은 U34, 핀 32/40은 U35, 핀 8/10은 U36(RS0102YH8)을 거쳐 1.8V와 3.3V 사이의 전압 레벨을 변환합니다. 다른 모드를 선택하기 전에 변환기의 방향, 속도, 부하 및 풀업 요구 사항을 확인하십시오. 장치 트리 설정과 보드의 공유 기능도 확인하십시오. I2S/PDM은 필요한 클록 및 데이터 신호 그룹 전체를 구성해야 합니다.

</details>

<details>
    <summary>
        MIPI CSI
    </summary>
    
0.5mm FPC 커넥터(J10)

| PIN | 이름 |
| :---: | :--- |
| 1 | VCC_CAM(3.3v) |
| 2 | I2C8_SDA_M2 |
| 3 | I2C8_SCL_M2 |
| 4 | CIF_CLKOUT |
| 5 | PWDN_GPIO1_A6 |
| 6 | GND |
| 7 | MIPI_CSI_RX_CLK0P |
| 8 | MIPI_CSI_RX_CLK0N |
| 9 | GND |
| 10 | MIPI_CSI_RX_D1P |
| 11 | MIPI_CSI_RX_D1N |
| 12 | GND |
| 13 | MIPI_CSI_RX_D0P |
| 14 | MIPI_CSI_RX_D0N |
| 15 | GND |
</details>

<details>
    <summary>
        MIPI DSI
    </summary>

0.5mm FPC 커넥터(J11)

| PIN | 이름 |
| :---: | :--- |
| 1 | VCC_MIPI |
| 2 | VCC_MIPI |
| 3 | GND |
| 4 | I2C4_SDA_M3 |
| 5 | I2C4_SCL_M3 |
| 6 | GND |
| 7 | MIPI_DSI_TX1_D0P |
| 8 | MIPI_DSI_TX1_D0N |
| 9 | GND |
| 10 | MIPI_DSI_TX1_CLKP |
| 11 | MIPI_DSI_TX1_CLKN |
| 12 | GND |
| 13 | MIPI_DSI_TX1_D1P |
| 14 | MIPI_DSI_TX1_D1N |
| 15 | GND |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mm 커넥터(J18)

|핀        | 과제  | 설명|
 :--------: | :---------: | :--------: | 
|1          | +         | 양극      |
|2          | -         | 음극    |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## 자원 {#resources}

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
            <h2>Sige7s 커널</h2>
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
            <h2>Sige7s uboot</h2>
            <p>ArmSoM/u-부팅</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-sige7s.dts" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige7s 메인라인 리눅스</h2>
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

### 클라우드 드라이브 링크 {#cloud-drive-link}
`Google Drive links in general`, 소프트웨어 자료 및 하드웨어 자료 포함
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>구글 드라이브 링크</span>
</a>

<span id="flash-images" className="armsom-section-anchor" />

### 공식 거울 {#official-mirror}

ArmSoM는 다음과 같은 공식 시스템 이미지를 제공합니다. 공유 드라이브에서 일치하는 제품 폴더와 이미지 버전을 선택하세요. [이미지를 플래시하는 방법](#2-choose-burning-method)📤

#### 다운로드 {#download}

다음 시스템은 ArmSoM 공식에 의해 테스트되고 검증되었습니다.

| 로고 | 설명 | 다운로드 |
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12의 경우 Sige7s:** <br/>Debian 12 (Bookworm) 시스템 이미지. 공유 드라이브에서 일치하는 제품 폴더를 엽니다. 사용 가능한 버전과 데스크톱 변형이 여기에 나열됩니다. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 Sige7s에 대한 LTS:** <br/>Ubuntu 22.04 LTS(Jammy Jellyfish) 시스템 이미지. 공유 드라이브의 제품 폴더에서 일치하는 이미지를 선택하세요. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### 제3자 시스템 {#third-party-system}

| 로고  | 설명  | 다운로드|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian의 경우 Sige7s:** <br/> Armbian은 사용자가 다양한 단일 보드 컴퓨터의 가변 사용자 공간 구성을 기반으로 작동하는 커널을 사용하여 즉시 사용 가능한 이미지를 만들 수 있는 컴퓨팅 빌드 프레임워크입니다. 일반적으로 Debian 또는 Ubuntu를 기반으로 지원되는 일부 단일 보드 컴퓨터에 대해 사전 구축된 다양한 이미지를 제공합니다. | [armbian 펌웨어 다운로드](https://armbian.com/boards?vendor=armsom)     |

### 하드웨어 리소스 {#hardware-resources}

Sige7s 회로도, DXF 및 기타 하드웨어 파일을 받으세요. `Cloud drive path: ArmSoM-Sige7s → hardware Files`

:::tip
 버전 변경 내역
V1.1 
* VOL_IC: U27/U7/U6301변경 부품 핀;
* USB：TypeC1에서 U15를 TypeC0으로 변경합니다. USB3의 CN31. 0 USB2로 변경하세요. 0;
* 40PIN：추가 UART 보호; J 2&CN2&CN32를 WF0으로 변경합니다. 8;
* CAM：DEL R6352, CSI _1 I2C3 변경 t o I2C4;
* WIFI 모듈: AP6275S가 AP6275P로 변경됩니다.

:::

<span id="doc-section-5" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## 사용설명서 {#user-manual}

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="getting-started" className="armsom-section-anchor" />

### 1. 시작하기 {#1-preparation-for-getting-started}

부팅 가능한 시스템이 이미 설치되어 있다면 전원과 접속 방식에 맞는 장비를 준비합니다. 새로 설치할 때는 eMMC 또는 microSD를 선택하고 보드 모델에 맞는 이미지를 내려받습니다.

#### 도구 준비 {#tools-ready}

| 용도 | 준비물 |
| --- | --- |
| eMMC에 이미지 쓰기 | 장착된 eMMC 모듈, 컴퓨터, 양쪽이 USB-A 수 커넥터인 데이터 케이블. 컴퓨터를 파란색 USB 3.0 상단 포트(기판에서 먼 쪽)에 연결하고 USB-C 전원은 별도로 연결합니다. 플래싱 핀을 연결할 점퍼 캡 하나 또는 점퍼선 한 가닥을 준비합니다. |
| microSD로 부팅 | 컴퓨터, 카드 리더기, 8 GB 이상 Class 10 이상의 microSD(TF) 카드. |
| 로컬 데스크톱 | HDMI 또는 DisplayPort 모니터, 규격에 맞는 HDMI 또는 Mini DisplayPort 케이블이나 어댑터, USB 키보드와 마우스. |
| SSH 원격 접속 | 초기 설정에서 호스트 이름과 사용자 계정, 네트워크를 설정하고 SSH를 활성화합니다. 유선 연결에는 이더넷 케이블이 필요합니다. |

**ArmSoM이 테스트한 SanDisk 카드**

8 GB Class 10, 개발용 32 GB, 연속 사용을 위한 차량용 블랙박스·보안 카메라용 32 GB, 128 GB Class 10 microSDXC(48 MB/s).

**선택 사항**

- IMX219 카메라 모듈, Waveshare 7인치 DSI 화면(800 × 480), 마이크가 달린 3.5 mm 유선 헤드셋을 사용할 수 있습니다.

#### 전원공급장치 {#power-supply}

아래 표는 ArmSoM-Sige7s에 전원을 공급하는 데 필요한 전력 사양을 보여줍니다. 올바른 전원 모드를 제공하는 모든 고품질 전원 공급 장치를 사용할 수 있습니다.

| 모델 | 권장 전원(전압/전류)  | 전원 공급 모드
| ---- | :---: | --- |
| Sige7s | 5V/3A |  USB C형 |


"POWER IN"이라고 표시된 포트에 전원을 연결하고 올바른 포트를 사용하십시오!

#### 로그인하려면 계정이 필요합니다 {#account-needed-to-log-in}
| 사용자 이름 | 비밀번호
| :----: | :----: |
| root | root | 
| armsom | armsom | 

#### 액세서리 {#accessories}

<div class="cards cards--two-column">
<a href="./armsom-camera-module2" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module2.webp')} alt="Camera Module 2" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 2</h2>
        <p>Sony IMX219 센서를 탑재한 800만 화소 MIPI CSI-2 카메라 모듈입니다.</p>
    </div>
</div>
</a>

<a href="./armsom-emmc-module" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/emmc-module.webp')} alt="64GB eMMC" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>64GB eMMC</h2>
        <p>Sige7S용 탈착식 64 GB eMMC 모듈입니다.</p>
    </div>
</div>
</a>

<a href="#314-mipi-dsi" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/general-tutorial/display-7-hd-sige7s.jpg')} alt="Waveshare 7-inch DSI" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Waveshare 7-inch DSI</h2>
        <p>800 × 480 DSI 디스플레이 연결 및 설정 방법입니다.</p>
    </div>
</div>
</a>
</div>

### 2. 이미지 기록 방법 {#2-choose-burning-method}

<FlashOptions model="sige7s" />
ArmSoM-sige7s는 eMMC 또는 SD 카드에서의 부팅을 지원합니다. 아래에서는 펌웨어를 eMMC 또는 SD 카드에 플래시하는 두 가지 방법과 SPI 플래시를 삭제하는 방법을 소개합니다.

<span id="emmc-flashing" className="armsom-section-anchor" />

<span id="flash-emmc" className="armsom-section-anchor" />

#### 2.1 USB로 eMMC에 이미지 쓰기 {#21-flash-the-firmware-to-the-emmc}
- Maskrom 모드로 진입하려면 점퍼 캡이나 양쪽이 암단자인 듀폰 케이블로 Maskrom과 GND 핀을 연결합니다. Loader 모드에서는 같은 방법으로 Recovery와 GND 핀을 연결합니다.
- USB-A 수–수 데이터 케이블로 컴퓨터와 **파란색 USB 3.0 단자의 위쪽 포트**(기판에서 더 먼 쪽)를 연결합니다. 전원은 POWER IN이라고 표시된 USB-C 포트에 연결합니다.

<div className="sige7s-flash-figure">

[![Sige7S 플래싱 연결. 위쪽 USB 3.0 포트는 컴퓨터에 연결하고 USB-C로 전원을 공급합니다. 점퍼 핀은 왼쪽부터 Loader(Recovery), GND, Maskrom입니다.](/img/sige/sige7s-flashing.webp)](/img/sige/sige7s-flashing.webp)

</div>

                                                                                        
1. 위와 같이 모두 연결한 후, 먼저 USB 드라이버를 설치해 보도록 하겠습니다. RK Driver Assistant를 열고 ① ② ③ 단계를 따르십시오.           

<div className="sige7s-flash-figure">

![armsom-sige7s-usb-driver](/img/general-tutorial/armsom-sige7s-usb-driver_en.png)

<div className="armsom-image-caption">armsom-sige7s-usb-드라이버</div>

</div>


2. 드라이버를 설치한 후 플래싱 도구 RKDevTool을 열고 ④에서 어떤 모드가 인식되는지 확인합니다. Maskrom 모드 또는 로더 모드가 표시되면 ①을 클릭하여 펌웨어를 선택한 다음 ②를 클릭하여 업그레이드하고 오른쪽 정보 표시줄에 펌웨어 업그레이드가 완료되었다고 표시될 때까지 계속 진행할 수 있습니다.                                  

<div className="sige7s-flash-figure">

![armsom-sige7s-rkdevtool](/img/general-tutorial/armsom-sige7s-rkdevtool_en.png)

<div className="armsom-image-caption">armsom-sige7s-rkdevtool</div>

</div>


3. 위의 ④로 표시된 부분에 'ADB 장치 발견'이 표시되고 깜박임 모드로 전환하려면 'Rockusb로 전환 성공'이 표시될 때까지 그림의 ③ 스위치를 클릭하십시오. 잠시 기다리면 ④가 Maskrom 모드 또는 Loader 모드로 표시되는 것을 볼 수 있습니다. 이 시점에서 2단계로 돌아가 펌웨어를 업그레이드할 수 있습니다.             

<div className="sige7s-flash-figure">

![armsom-sige7s-returnmode](/img/general-tutorial/armsom-sige7s-returnmode_en.png)

<div className="armsom-image-caption">armsom-sige7s-returnmode</div>

</div>


<span id="flash-sd" className="armsom-section-anchor" />

#### 2.2 카드 리더기로 microSD에 이미지 쓰기 {#22-flash-the-firmware-to-the-sd-card}
- SD 카드를 SD 카드 리더기에 삽입하고 컴퓨터에 연결한 다음 두 번 클릭하여 SD_Firmware_Tool.exe를 실행하고 ① ② ③ 단계를 따르십시오.                                             

<div className="sige7s-flash-figure">

![armsom-sige7s-sdflash](/img/general-tutorial/armsom-sige7s-sdflash_en.png)

<div className="armsom-image-caption">armsom-sige7s-sdflash</div>

</div>


<span id="flash-erase" className="armsom-section-anchor" />

#### 2.3 SPI 플래시 지우기 {#23-erase-spi-flash}
- 때로는 펌웨어 업그레이드 실패 또는 이상 현상이 발생하거나 eMMC 또는 SPI에 남은 부팅 데이터가 발생하거나 플래시가 새 시스템의 시작을 방해할 수도 있습니다. 이러한 경우 먼저 플래시 데이터를 삭제하여 장치를 Maskrom 모드로 강제 전환한 다음 펌웨어를 다시 로드해 볼 수 있습니다. 다음과 같이 할 수 있습니다:                                         

1. ① 굽기 도구 RKDevTool을 열고, ② 고급 기능을 선택하고, ③ MiniLoaderAll.bin 펌웨어를 선택하고, ④ 다운로드를 클릭하고 완료될 때까지 기다립니다.

<div className="sige7s-flash-figure">

![armsom-sige7s-loadbin](/img/general-tutorial/armsom-sige7s-loadbin_en.png)

<div className="armsom-image-caption">armsom-sige7s-loadbin</div>

</div>


2. ⑤ 저장장치를 SPINOR로 선택하고, ⑥ 저장장치 전환을 클릭하고, ⑦ 모두 삭제를 클릭한 후 삭제가 완료될 때까지 기다립니다.         

<div className="sige7s-flash-figure">

![armsom-sige7s-eraseflash](/img/general-tutorial/armsom-sige7s-eraseflash_en.png)

<div className="armsom-image-caption">armsom-sige7s-eraseflash</div>

</div>



## 인터페이스 및 성능 테스트 {#interface-performance-tests}

### 3. 인터페이스 사용법 {#3-interface-usage}

ArmSoM-Sige7s 제품을 처음 사용하는 경우, 다음 내용을 더 잘 이해할 수 있도록 먼저 제품의 하드웨어 인터페이스에 익숙해지시기 바랍니다.

| 하드웨어 인터페이스  | [Sige7s](./armsom-sige7s#hardware-interface) |
| --------------- | ----- | 

<span id="debug-uart" className="armsom-section-anchor" />

#### 3.1 직렬 포트 디버깅 중 {#31-debugging-the-serial-port}

그림과 같이 USB-to-TTL 직렬 케이블을 보드의 40핀 소켓에 연결합니다.

![armsom-sige7s-debug](/img/sige/armsom-sige7s-debug.jpg)

<div className="armsom-image-caption">armsom-sige7s-디버그</div>


| Sige7s   | 연결 | 직렬 포트 모듈 |
| -------- | ----- | ------ |
| **GND(핀6)** | ---> | GND |
| **송신(8번핀)**  | ---> | RX |
| **RX(핀10)** | ---> | TX |

:::tip

직렬 통신 매개변수
 - 포트 속도: 1500000
 - 데이터 비트: 8
 - 정지 위치: 1
 - 체크섬 비트: 없음
 - 흐름 제어: 없음

:::

#### 3.2 이더넷 포트 {#32-ethernet-port}

1. 먼저 이더넷 케이블의 한쪽 끝을 ArmSoM-Sige7s 이더넷 포트에 연결하고 다른 쪽 끝을 라우터에 연결하여 네트워크가 제대로 작동하는지 확인하세요.
2. 시스템이 시작되면 DHCP를 통해 이더넷 카드에 IP 주소가 자동으로 할당되므로 다른 구성은 필요하지 않습니다.
3. ArmSoM-Sige7s 시스템의 Linux 시스템에서 IP 주소를 확인하는 명령은 아래와 같습니다. 여기서 enP4p65s0은 이더넷 카드 장치 이름입니다.

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: dummy0: <BROADCAST,NOARP> mtu 1500 qdisc noop state DOWN group default qlen 1000
    link/ether e2:98:22:4b:3e:f1 brd ff:ff:ff:ff:ff:ff
3: enP4p65s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 00:55:7b:b5:7d:f7 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.132/24 brd 192.168.1.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 43178sec preferred_lft 43178sec
    inet6 fd45:d3b4:e549::467/128 scope global dynamic noprefixroute
       valid_lft 43176sec preferred_lft 43176sec
    inet6 fd45:d3b4:e549:0:3ea4:eaca:17e4:ad67/64 scope global dynamic noprefixroute
       valid_lft 5377sec preferred_lft 2677sec
    inet6 fe80::465b:fc4c:ca13:37e4/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
```
ArmSoM-Sige7s를 시작한 후 IP 주소를 확인하는 세 가지 방법이 있습니다.

- HDMI 또는 DP 모니터를 연결한 후 시스템에 로그인한 후 터미널에 'ip a' 명령을 입력하여 IP 주소를 확인하세요.
- 에 연결 [디버그 직렬 포트](#31-debugging-the-serial-port) 그리고 터미널에 'ip a' 명령어를 입력하여 IP 주소를 확인하세요.
- 디버그 직렬 포트나 HDMI 모니터가 없는 경우에도 라우터의 관리 인터페이스를 통해 ArmSoM-Sige7s 네트워크 포트의 IP 주소를 확인할 수 있습니다. 하지만 이런 방식으로는 ArmSoM-Sige7s IP 주소를 볼 수 없는 경우가 많습니다. 보이지 않을 경우 디버깅 방법은 다음과 같습니다.
    - 먼저 Linux 시스템이 정상적으로 시작되었는지 확인하세요. ArmSoM-Sige7s의 녹색 표시등이 계속 켜져 있으면 일반적으로 제대로 시작된 것입니다. 빨간색 표시등만 켜져 있으면 시스템이 올바르게 시작되지 않은 것입니다. 
    - 네트워크 케이블이 제대로 연결되어 있는지 확인하거나 다른 케이블을 사용해 보세요.
    - 다른 라우터를 사용해 보세요. 라우터 문제는 라우터가 IP 주소를 제대로 할당하지 않거나 IP 주소를 할당했더라도 라우터에서 해당 주소가 표시되지 않는 등 매우 일반적입니다.
    - 다른 라우터가 없으면 HDMI 디스플레이를 연결하거나 디버그 직렬 포트를 사용하여 IP 주소를 확인해야 합니다.

:::tip

또 한 가지 주목할 점은 ArmSoM~Sige7s는 DHCP를 통해 자동으로 IP 주소를 할당하므로 설정이 필요하지 않다는 것입니다.

:::


4. ping 도구를 사용하여 네트워크가 연결되어 있는지 확인하세요.

네트워크 연결을 테스트하는 명령은 다음과 같으며 Ctrl+C 단축키를 사용하여 ping 명령을 중단할 수 있습니다.
```bash
armsom@armsom:~$ sudo ping -I enP4p65s0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.132 enP4p65s0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=2 ttl=47 time=157 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=7 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=11 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=12 ttl=47 time=158 ms
^C
--- www.wshifen.com ping statistics ---
12 packets transmitted, 5 received, 58.3333% packet loss, time 11087ms
rtt min/avg/max/mdev = 155.723/156.571/157.717/0.699 ms
```
:::tip

일반 사용자만 sudo를 사용해야 합니다. 루트 사용자는 그렇지 않습니다.

:::

#### 3.3 WIFI {#33-wifi}

ArmSoM-Sige7s은 온보드 WiFi 모듈 및 안테나이므로 외부 네트워크 장치나 외부 안테나가 필요하지 않습니다.

**서버 버전 이미지는 명령을 통해 Wi-Fi에 연결됩니다.**

1. 먼저 Linux 시스템에 로그인하세요. 이를 수행하는 세 가지 방법이 있습니다:
 - ArmSoM-Sige7s이 네트워크 케이블에 연결된 경우 SSH를 사용하여 Linux 시스템에 원격으로 로그인할 수 있습니다.
 - ArmSoM-Sige7s이 디버그 직렬 포트에 연결되어 있으면 직렬 터미널을 사용하여 Linux 시스템에 로그인할 수 있습니다.
 - ArmSoM~Sige7s이 HDMI 모니터에 연결되어 있는 경우, HDMI에 표시된 단말기를 통해 Linux 시스템에 로그인할 수 있습니다.

2. nmcli dev wifi 명령을 사용하여 근처 Wi-Fi 핫스팟을 검색합니다.

```bash
# 1. Open the WIFI
armsom@armsom:~$ sudo nmcli r wifi on
# 2. Scan WIFI
armsom@armsom:~$ sudo nmcli dev wifi
# 3. Connect to WIFI network
armsom@armsom:~$ sudo nmcli dev wifi connect "wifi_name" password "wifi_password"
```

![wifi-nmcli-scan](/img/general-tutorial/sige6-wifi.png)

<div className="armsom-image-caption">wifi-nmcli-스캔</div>


3. nmcli 명령을 사용하여 검색된 Wi-Fi에 연결

 - wifi_name를 연결하려는 Wi-Fi 핫스팟 이름으로 변경하세요.
 - wifi_passwd를 연결하려는 Wi-Fi 핫스팟의 비밀번호로 변경하세요.

```bash
armsom@armsom:~$ sudo nmcli dev wifi connect "wifi_name" password "wifi_password"
Device 'wlan0' successfully activated with '31dbde81-1528-4d2b-839b-422cf88cb7d4'.
```

4. 'ip addr show wlan0' 명령어를 사용하면 Wi-Fi IP 주소를 확인할 수 있습니다.

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.205/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43029sec preferred_lft 43029sec
    inet6 fd45:d3b4:e549::468/128 scope global dynamic noprefixroute
       valid_lft 43028sec preferred_lft 43028sec
    inet6 fd45:d3b4:e549:0:20df:5d70:a5e:c43c/64 scope global dynamic noprefixroute
       valid_lft 5229sec preferred_lft 2529sec
    inet6 fe80::86c0:175a:be0d:28e1/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

5. ping 명령을 사용하여 Wi-Fi 네트워크 연결을 테스트할 수 있으며 Ctrl+C를 눌러 중지할 수 있습니다.

```bash
armsom@armsom:~$ sudo ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.205 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=193 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=4 ttl=47 time=161 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=5 ttl=47 time=169 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=6 ttl=47 time=162 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 5047ms
rtt min/avg/max/mdev = 160.909/171.260/193.269/13.133 ms
```

6.Wi-Fi를 사용한 후 연결을 끊고 싶다면 다음 명령을 실행하면 됩니다. 여기서 wifi_name는 연결된 Wi-Fi의 이름입니다.
```bash
armsom@armsom:~$ sudo nmcli con down "wifi_name"
Connection 'wifi_name' successfully deactivated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/3)
```


**서버 에디션 이미지는 그래픽 인터페이스 WIFI를 통해 연결됩니다.**

1. Linux 시스템에 로그인하는 방법에는 세 가지가 있습니다.
- 개발보드가 네트워크 케이블에 연결되어 있으면 SSH를 통해 원격으로 Linux 시스템에 로그인할 수 있습니다. 
- 개발 보드에 디버그 직렬 포트가 연결된 경우 직렬 터미널을 사용하여 Linux 시스템에 로그인할 수 있습니다(직렬 소프트웨어에는 MobaXterm을 사용하십시오. minicom은 그래픽 인터페이스를 표시할 수 없습니다). 
- 개발보드가 HDMI 모니터에 연결되어 있는 경우, HDMI에 표시된 터미널을 통해 Linux 시스템에 로그인할 수 있습니다.

2. 명령줄에 'nmtui' 명령을 입력하여 Wi-Fi 연결 인터페이스를 엽니다.

![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

<div className="armsom-image-caption">wifi-nmcli</div>


```bash
armsom@armsom:~$ sudo nmtui
```

3. '연결 활성화'를 선택하고 Enter를 누르세요.

![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

<div className="armsom-image-caption">wifi-nmcli-연결</div>


4. 연결하려는 Wi-Fi 핫스팟을 선택하고 비밀번호를 입력하세요. 연결되면 Wi-Fi 이름 앞에 '*'가 표시됩니다.

![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

<div className="armsom-image-caption">wifi-nmcli-성공</div>


5. 'ip addr show wlan0' 명령어를 사용하면 Wi-Fi IP 주소를 확인할 수 있습니다.

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.205/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43029sec preferred_lft 43029sec
    inet6 fd45:d3b4:e549::468/128 scope global dynamic noprefixroute
       valid_lft 43028sec preferred_lft 43028sec
    inet6 fd45:d3b4:e549:0:20df:5d70:a5e:c43c/64 scope global dynamic noprefixroute
       valid_lft 5229sec preferred_lft 2529sec
    inet6 fe80::86c0:175a:be0d:28e1/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

6. ping 명령을 사용하여 Wi-Fi 네트워크 연결을 테스트할 수 있으며 Ctrl+C를 눌러 중지할 수 있습니다.

```bash
armsom@armsom:~$ sudo ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.205 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=193 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=4 ttl=47 time=161 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=5 ttl=47 time=169 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=6 ttl=47 time=162 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 5047ms
rtt min/avg/max/mdev = 160.909/171.260/193.269/13.133 ms

```

**데스크톱 버전 이미지 테스트 방법**

1. 바탕 화면 오른쪽 상단에 있는 네트워크 설정 아이콘을 클릭하세요. [사용 가능한 네트워크]. Wi-Fi를 테스트할 때 이더넷 케이블을 연결하지 마세요.
2. Wi-Fi에 연결한 후 브라우저를 열어 인터넷에 접속할 수 있는지 확인할 수 있습니다.

![wifi-desktop-sig7s](/img/general-tutorial/wifi-desktop-sig7s.jpg)

<div className="armsom-image-caption">wifi-데스크탑-sig7s</div>


**네트워크 설정**
<div class="cards">
<a href="./getting-start/startup/#43-login-method" class="card-link">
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


#### 3.4BT {#34-bt}
1. 블루투스 기능을 사용하기 전에 먼저 블루투스 장치 노드가 존재하는지 확인하여 블루투스가 제대로 초기화되는지 확인해 보도록 하겠습니다.
```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: UART
        BD Address: 0C:CD:D0:E0:96:D4  ACL MTU: 1021:9  SCO MTU: 255:4
        UP RUNNING
        RX bytes:918 acl:0 sco:0 events:71 errors:0
        TX bytes:5480 acl:0 sco:0 commands:71 errors:0
        Features: 0xbf 0xee 0xcd 0xfe 0xd8 0x3f 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV3
        Link policy: RSWITCH SNIFF
        Link mode: PERIPHERAL ACCEPT
        Name: 'armsom'
        Class: 0x7c0000
        Service Classes: Rendering, Capturing, Object Transfer, Audio, Telephony
        Device Class: Miscellaneous,
        HCI Version: 5.2 (0xb)  Revision: 0x14
        LMP Version: 5.2 (0xb)  Subversion: 0x14
        Manufacturer: RivieraWaves S.A.S (96)
```

2. 다음으로 bluetoothctl을 사용하여 Bluetooth를 연결할 수 있습니다.

<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

```bash
armsom@armsom:~$ bluetoothctl
Agent registered
1. Enable Bluetooth controller
[bluetooth]# power on    
Changing power on succeeded
2. Set the controller to be discoverable
[bluetooth]# discoverable on
Changing discoverable on succeeded
[CHG] Controller 0C:CD:D0:E0:96:D4 Discoverable: yes
3. Set the controller to pairable
[bluetooth]# pairable on
Changing pairable on succeeded
4. Turn on Bluetooth device scanning
[bluetooth]# scan on
Discovery started
[NEW] Device 53:18:0C:5D:37:D7 53-18-0C-5D-37-D7
[CHG] Device 5E:16:CF:E1:CF:8A RSSI: -79
[NEW] Device 24:2A:EA:61:0F:28 Donleon  # Jot down the MAC address of the device you want to connect
[NEW] Device 20:45:30:42:40:8A V9
5. Turn off scanning
[bluetooth]# scan off
Discovery stopped
[CHG] Device 24:2A:EA:61:0F:28 RSSI is nil
[CHG] Controller 0C:CD:D0:E0:96:D4 Discovering: no
6. Set this device as a trusted device
[bluetooth]# trust 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Trusted: yes  
Changing 24:2A:EA:61:0F:28 trust succeeded
7. Pair with the device via MAC address
[bluetooth]# pair 24:2A:EA:61:0F:28
Attempting to pair with 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Request confirmation
[agent] Confirm passkey 514608 (yes/no): yes     # Enter yes here, and you also need to confirm the pairing on your phone
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes
[CHG] Device 24:2A:EA:61:0F:28 Paired: yes
Pairing successful    # When it shows pairing successful here, we can exit (might need to wait a bit)
8. Connect Bluetooth device
[bluetooth]# connect 24:2A:EA:61:0F:28
Attempting to connect to 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Connection successful
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes  # Just show that the connection is successful here
9. View paired devices
[Donleon]# devices
Device 24:2A:EA:61:0F:28 Donleon
10. Check the details of a device
[Donleon]# info 24:2A:EA:61:0F:28
11. Remove a device
[Donleon]# remove 24:2A:EA:61:0F:28
12. Exit
[Donleon]# exit
```

</details>

Bluetooth 설정에서 휴대폰이 개발 보드와 페어링되어 있는지 확인하세요.            
![sige7s-bt-pair](/img/general-tutorial/sige7s-bt-pair_en.png)

<div className="armsom-image-caption">sige7s-bt-쌍</div>


성공적으로 연결되면 전화기에 연결됨이 표시됩니다.         
![sige7s-bt-connect](/img/general-tutorial/sige7s-bt-connect_en.png)

<div className="armsom-image-caption">sige7s-bt-연결</div>


#### 3.5 HDMI&DP {#35-hdmidp}
Sige7s를 HDMI 또는 DP 모니터에 연결하는 방법에는 두 가지가 있습니다.

| 온보드 인터페이스 | HDMI 아웃 | DP 아웃 |
| :-------: | :-----: | :------: |
| 해상도  | 8Kp60 | 4Kp60 |

##### 1. 마이크로 HDMI 케이블을 사용하여 Sige7s의 HDMI 출력 포트와 HDMI 모니터를 연결하세요. {#1-use-a-micro-hdmi-cable-to-connect-the-hdmi-out-port-of-the-sige7s-and-the-hdmi-monitor}
- 하나의 마이크로 HDMI - HDMI 버스 케이블을 사용하십시오(추가 듀얼 HDMI 케이블 필요).               
![sige7s-MicroHDMI-a](/img/general-tutorial/sige7s-MicroHDMI-a.jpg)

<div className="armsom-image-caption">sige7s-MicroHDMI-a</div>


- Micro HDMI ~ HDMI 공용 케이블을 사용하세요(HDMI 화면에 직접 연결 가능)                              
![sige7s-MicroHDMI-b](/img/general-tutorial/sige7s-MicroHDMI-b.jpg)

<div className="armsom-image-caption">sige7s-MicroHDMI-b</div>


##### 2. Mini DP 케이블을 사용하여 Sige7s의 DP 출력 포트와 HDMI 모니터 또는 DP 모니터를 연결합니다. {#2-use-a-mini-dp-cable-to-connect-the-sige7ss-dp-out-port-and-the-hdmi-monitor-or-dp-monitor}
- 활성 Mini DP 1개를 HDMI 수 케이블에 사용(HDMI 화면에 직접 연결 가능)                                                              
![sige7s-MiniDP-a](/img/general-tutorial/sige7s-MiniDP-a.jpg)

<div className="armsom-image-caption">sige7s-MiniDP-a</div>


- Mini DP-DP 버스 1개 사용(추가 듀얼 DP 케이블 필요)                                                                            
![sige7s-MiniDP-b](/img/general-tutorial/sige7s-MiniDP-b.jpg)

<div className="armsom-image-caption">sige7s-MiniDP-b</div>


##### 3. Linux 시스템을 시작한 후 모니터에 이미지가 출력되면 HDMI를 의미하며 DP 포트가 정상적으로 작동하고 있는 것입니다. {#3-after-starting-the-linux-system-if-the-monitor-outputs-images-it-means-hdmi-and-dp-ports-are-working-normally}

:::tip
- 많은 노트북에는 HDMI 포트가 있지만 HDMI 포트는 일반적으로 출력 기능만 제공하고 HDMI IN 기능은 없습니다. 즉, 다른 장치의 HDMI 출력을 노트북 화면에 표시할 수 없습니다.
- HDMI이 표시되지 않으면 먼저 사용 중인 시스템이 데스크톱 버전인지 확인하세요. 서버 버전이라면 터미널만 보입니다.
- Mini DP - HDMI 케이블은 활성 상태여야 하며 수동 상태일 수 없습니다.

:::

#### 3.6 USB {#36-usb}

|  모델  |Sige7s |
| ----- |  ----- | 
| USB   |  2x USB3.0, 2x USB2.0 |

:::info

USB 포트를 사용하면 USB 허브를 연결하여 USB 포트 수를 확장할 수 있습니다.

:::

##### 테스트를 위해 USB 마우스 또는 키보드를 연결하세요. {#connect-a-usb-mouse-or-keyboard-for-testing}
1. USB 키보드를 Sige7s의 USB 포트에 삽입하세요.
2. Sige7s를 HDMI 또는 DP 모니터에 연결
3. 마우스나 키보드가 제대로 작동한다면 운영 체제는 USB 포트가 제대로 작동하고 있다는 의미입니다(마우스는 데스크톱 시스템에서만 사용할 수 있습니다).

##### USB 저장 장치를 연결하여 테스트 {#testing-by-connecting-usb-storage-devices}
1. 먼저 USB 드라이브 또는 USB 외장 하드 드라이브를 ArmSoM-Sige7s의 USB 포트에 삽입하세요.
2. 다음 명령을 실행하여 sdX 출력이 표시되면 USB 드라이브가 성공적으로 인식되었음을 의미합니다.
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. mount 명령을 사용하여 USB 드라이브를 /mnt에 마운트하면 USB 드라이브에 있는 파일을 볼 수 있습니다.

```bash
armsom@armsom:~$ mkdir -p /test
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. 마운트 후 df -h 명령을 사용하여 USB 드라이브의 용량 사용량 및 마운트 지점을 확인할 수 있습니다.

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /test
```

##### USB 카메라 {#sige7s-usb-camera}

1. UVC를 지원하는 USB 카메라를 Sige7s의 USB 호스트 포트에 연결합니다.

2. `v4l2-ctl --list-devices`로 USB 카메라의 캡처 장치 노드를 확인합니다. 이 예에서는 `/dev/video40`을 사용합니다.
```bash
v4l2-ctl --list-devices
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

#### 3.7 마이크로 SD 카드 슬롯 {#37-micro-sd-card-slot}

Sige7s에는 표준 microSD 카드 슬롯이 함께 제공되며 주로 시스템 부팅 디스크로 사용되거나 저장 공간 확장에 사용됩니다.

1. SD 카드를 시스템 부팅 디스크로 사용하는 경우, 준비된 SD 부팅 카드를 Micro SD 카드 슬롯에 삽입한 후 전원을 켜면 됩니다. Sige7s는 SD 카드에서의 부팅을 우선시합니다.

2. SD 카드를 사용하여 저장 공간을 확장하는 경우 다음 단계를 따르세요. 먼저 SD 카드 삽입 로그를 확인하세요.
```bash
armsom@armsom:~$ [  293.228591] mmc_host mmc1: Bus speed (slot 0) = 148500000Hz (slot req 150000000Hz, actual 148500000HZ div = 0)
[  293.309039] dwmmc_rockchip fe2c0000.mmc: Successfully tuned phase to 155
[  293.309114] mmc1: new ultra high speed SDR104 SDHC card at address 0001
[  293.310505] mmcblk1: mmc1:0001 ASTC 7.44 GiB
[  293.326321]  mmcblk1: p1 p2
```
출력 정보를 보면 삽입된 SD 카드(mmcblk1, 용량 7.44 GiB, 파티션 p1 및 p2)를 시스템이 인식한 후 SD 카드 장치 정보를 확인하는 것을 알 수 있습니다.

```bash
armsom@armsom:~$ sudo fdisk -l /dev/mmcblk1
Disk /dev/mmcblk1: 7.44 GiB, 7990149120 bytes, 15605760 sectors
Units: sectors of 1 * 512 = 512 bytes
Sector size (logical/physical): 512 bytes / 512 bytes
I/O size (minimum/optimal): 512 bytes / 512 bytes
Disklabel type: gpt
Disk identifier: BDFDC9CF-2FC3-46BB-AF10-C9DF254BB1E2

Device           Start      End  Sectors  Size Type
/dev/mmcblk1p1   32768  1081343  1048576  512M Linux extended boot
/dev/mmcblk1p2 1081344 15605726 14524383  6.9G Linux filesystem
```
파일 시스템 파티션은 /dev/mmcblk1p2.입니다. 다음과 같이 SD 카드를 마운트합니다.

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/sdcard
armsom@armsom:~$ sudo mount /dev/mmcblk1p2 /mnt/sdcard
[  491.938107] EXT4-fs (mmcblk1p2): recovery complete
[  491.939897] EXT4-fs (mmcblk1p2): mounted filesystem with ordered data mode. Quota mode: disabled.
mount: (hint) your fstab has been modified, but systemd still uses
       the old version; use 'systemctl daemon-reload' to reload.
armsom@armsom:~$ df -h /mnt/sdcard
Filesystem      Size  Used Avail Use% Mounted on
/dev/mmcblk1p2  6.8G  6.6G     0 100% /mnt/sdcard
armsom@armsom:~$ cd /mnt/sdcard/
armsom@armsom:~$ ls
bin   dev  home  lost+found  mnt  proc  run   snap  swapfile  tmp  var
boot  etc  lib   media       opt  root  sbin  srv   sys       usr
```

#### 3.8 오디오 {#38-audio}

##### 1. 시스템의 사운드 카드를 확인하십시오. {#1-check-the-sound-card-in-the-system}

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchipdp0 [rockchip-dp0], device 0: rockchip-dp0 spdif-hifi-0 [rockchip-dp0 spdif-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 1: rockchiphdmi0 [rockchip-hdmi0], device 0: rockchip-hdmi0 i2s-hifi-0 [rockchip-hdmi0 i2s-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 2: rockchipes8316c [rockchip,es8316-codec], device 0: dailink-multicodecs ES8316 HiFi-0 [dailink-multicodecs ES8316 HiFi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```
나열된 사운드 카드 정보 중, `card 2: rockchipes8316c` 3.5mm 헤드폰 잭 입력(마이크) 및 출력(오디오 재생)에 사용되는 온보드 es8316 오디오 코덱입니다.

##### 2. 오디오 서비스 활성화 {#2-enable-audio-services}
녹음 및 재생을 테스트하기 전에 먼저 다음 명령을 실행하여 오디오 구성을 자동화합니다.
```bash
armsom@armsom:~$ sudo systemctl start es8316-audio-setup
```

##### 3. 오디오 녹음 {#3-record-audio}
이 기능을 사용하려면 헤드폰이 마이크 기능을 지원하고 arecord 명령을 사용하여 오디오를 녹음해야 합니다.
```bash
armsom@armsom:~$ arecord -D hw:2,0 -f S16_LE -r 44100 -c 2 -d 5 /tmp/record.wav
Recording WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
```
##### 4. 오디오 재생 {#4-play-audio}
```bash
armsom@armsom:~$ aplay -D hw:2,0 /tmp/record.wav
Playing WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
```

#### 3.9 40 비밀번호 {#39-40-pin}

Sige는 시중의 대부분의 센서 애플리케이션과 호환되는 40핀 GPIO 소켓을 제공합니다.

##### 배선-암비안 방식 {#wiring-armbian-method}

WiringOP 코드를 개발 보드에 다운로드합니다. [배선-암비안](https://github.com/ArmSoM/wiring-armbian)

- wiringOP 코드를 다운로드한 후 먼저 컴파일하고 설치한 후 다음 명령을 실행합니다.
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ ./build clean
armsom@armsom:~$ ./build
```

- 컴파일 후 test gpio readall 명령의 출력은 다음과 같습니다.
```bash
 armsom@armsom:~$ gpio readall
 +------+-----+----------+--------+---+  ArmSoM-Sige7s +---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |   29 |   0 | I2C1_SDA |   ALT9 | 1 |  3 || 4  |   |        | 5V       |     |      |
 |   28 |   1 | I2C1_SCL |   ALT9 | 1 |  5 || 6  |   |        | GND      |     |      |
 |   47 |   2 | GPIO1_B7 |   ALT3 | 0 |  7 || 8  | 1 | ALT10  | UART2_TX | 3   | 13   |
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | UART2_RX | 4   | 14   |
 |  128 |   5 | GPIO4_A0 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO1_A7 | 6   | 39   |
 |  129 |   7 | GPIO4_A1 |     IN | 0 | 13 || 14 |   |        | GND      |     |      |
 |  130 |   8 | GPIO4_A2 |     IN | 0 | 15 || 16 | 1 | ALT10  | UART6_TX | 9   | 33   |
 |      |     |     3.3V |        |   | 17 || 18 | 1 | ALT10  | UART6_RX | 10  | 32   |
 |   43 |  11 |  SPI0_TX |     IN | 0 | 19 || 20 |   |        | GND      |     |      |
 |   42 |  12 |  SPI0_RX |     IN | 0 | 21 || 22 | 1 | IN     | GPIO1_B0 | 13  | 40   |
 |   44 |  14 | SPI0_CLK |     IN | 1 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 45   |
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 46   |
 |  136 |  17 | I2C6_SDA |   ALT9 | 1 | 27 || 28 | 1 | ALT9   | I2C6_SCL | 18  | 137  |
 |  131 |  19 | GPIO4_A3 |     IN | 0 | 29 || 30 |   |        | GND      |     |      |
 |  132 |  20 | GPIO4_A4 |     IN | 0 | 31 || 32 | 1 | ALT11  | PWM2     | 21  | 105  |
 |  133 |  22 | GPIO4_A5 |     IN | 0 | 33 || 34 |   |        | GND      |     |      |
 |  134 |  23 | GPIO4_A6 |     IN | 0 | 35 || 36 | 1 | IN     | GPIO4_B2 | 24  | 138  |
 |  135 |  25 | GPIO4_A7 |     IN | 0 | 37 || 38 | 1 | IN     | GPIO4_B3 | 26  | 139  |
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | GPIO3_C3 | 27  | 115  |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+  ArmSoM-Sige7s +---+--------+----------+-----+------+
```

- GPIO 포트를 출력 모드로 설정합니다. 여기서 세 번째 매개변수에는 핀 입력에 해당하는 WPI 인덱스가 필요합니다.

```bash
armsom@armsom:~$ gpio mode 5 out
```

- 해당 핀의 현재 레벨 상태를 읽습니다.
```bash
armsom@armsom:~$ gpio read 5
0
```

- GPIO 포트 출력을 높은 레벨로 설정하세요. 설정 후 멀티미터를 사용하여 핀의 전압을 측정할 수 있습니다. 3.3V이면 상위레벨 설정이 성공한 것입니다.

```bash
armsom@armsom:~$ gpio write 5 1
armsom@armsom:~$ gpio read 5
1
```

- GPIO 포트 출력을 Low로 설정하세요. 설정 후 멀티미터를 사용하여 핀의 전압을 측정할 수 있습니다. 0V이면 낮은 레벨이 성공적으로 설정되었음을 의미합니다.
```bash
armsom@armsom:~$ gpio write 5 0
armsom@armsom:~$ gpio read 5
0
```                                 
- 다른 핀 설정도 비슷합니다. 핀의 일련번호와 일치하도록 wPi 일련번호를 변경하세요.

#### 3.10 RGB LED {#310-rgb-led}

Sige7s에는 사용자(녹색 표시등)와 전원 표시등(빨간색 표시등)이 있습니다.

- 사용자 조명 기본적으로 꺼져 있으며 사용자가 제어할 수 있습니다.

- 전원 표시등 기본적으로 항상 켜져 있는 모드는 시스템이 정상적으로 실행되고 있음을 의미합니다.

사용자 조명은 명령을 통해 제어할 수 있습니다.

```bash
armsom@armsom:~$ echo 1 | sudo tee /sys/class/leds/led2-green-usr/brightness （Light up）
armsom@armsom:~$ echo 0 | sudo tee /sys/class/leds/led2-green-usr/brightness （Close）
armsom@armsom:~$ echo heartbeat | sudo tee /sys/class/leds/led2-green-usr/trigger （Heartbeat light）
```

#### 3.12 RTC {#312-rtc}

- Sige7s에는 RTC 클럭 칩이 통합되어 있습니다. **LK8563** 보드 내에서. 

```bash
armsom@armsom:~$ dmesg | grep -w rtc
[    1.774649] rtc-hym8563 6-0051: rtc information is invalid
[    1.783043] rtc-hym8563 6-0051: registered as rtc0
[    1.784043] rtc-hym8563 6-0051: setting system clock to 2021-01-01T12:00:00 UTC (1609502400)
```

- rtc0을 찾은 후 다음 명령을 사용하여 시스템 시간을 설정하고 rtc0에 동기화합니다.

```bash
# Read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 04:10:12.869672+08:00

# Check the system's current time
armsom@armsom:~$ date
Tue Apr 28 04:11:21 AM CST 2026

# Set system time
armsom@armsom:~$ sudo date -s "2026-07-13 10:30:00"
Mon Jul 13 10:30:00 AM CST 2026

# Write the system's current time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

# Then read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-07-13 10:30:58.518923+08:00
```

- RTC 배터리를 끄고(전원 끄기) 10분 이상 기다린 후 Sige7s를 다시 시작하고 RTC 시간을 확인하세요.

```bash
# Because the RTC lost power and the data was lost, when I use the hwclock command to check the RTC clock, it goes back to the previous initial date.
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 03:50:21.479385+08:00
```

#### 3.13 MIPI-CSI {#313-mipi-csi}

| 포트 | 카메라 모듈 | 센서 해상도 및 프레임 속도 | CIF 브리지 |
| --- | --- | --- | --- |
| MIPI-CSI (J10) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#sige7s-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (크롭)<br/>640×480 @ 30 fps | `rkcif-mipi-lvds2` |
| MIPI-CSI (J10) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#sige7s-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (크롭)<br/>640×480 @ 30 fps | `rkcif-mipi-lvds2` |

:::caution 주의

**케이블을 연결하거나 분리하기 전에 전원을 끄세요.** `I2C8-M4`를 비활성화하세요.

:::

![armsom-sige7s-mipi-csi](/img/lm/armsom-sige7s-mipi-csi.png)

**명령줄에서 카메라 활성화하기(모든 시스템 지원)**

J10의 기본 주소는 `0x10`입니다. `0x1a`를 사용하려면 첫 번째 `dtoverlay` 줄 앞에 `#`을 붙이고 두 번째 줄 앞의 `#`을 지우세요.

```bash
sudo nano /boot/uEnv/uEnvarmsom-sige7s.txt
```

```ini
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
dtoverlay=/dtb/overlay/rk3588s-armsom-sige7s-camera-imx219-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588s-armsom-sige7s-armsom-camera-module2-imx219-j10-overlay.dtbo
```

**그래픽 메뉴 · ArmSoM OS 전용(맞춤형 Debian 12)**

터미널에서 `sudo armsom-overlay`를 실행합니다. ↑/↓와 Space 키로 해당 포트의 기존 선택을 해제하고 새 모듈을 선택합니다. Esc를 누른 다음 **Review** 화면에서 **OK**를 선택하고 Enter를 누릅니다. 자세한 내용은 [오버레이 설정 가이드](/advanced-manual/overlay#menu-config)를 참고하세요.

어느 방법을 사용하든 설정을 저장한 후 `sudo reboot`를 실행합니다. 오버레이가 없으면 보드에 맞는 커널과 디바이스 트리 파일을 업데이트하세요.

**ISP 출력 확인**

표의 CIF 이름으로 `/dev/media1`을 확인하고 아래의 `/dev/video11`을 `rkisp_mainpath`가 반환한 노드로 바꾸세요.

```bash
v4l2-ctl --list-devices
media-ctl -d /dev/media1 -p
media-ctl -d /dev/media1 -e rkisp_mainpath
sudo systemctl start rkaiq_3A.service
```

<details>
<summary>카메라 도구 설치(필요한 경우)</summary>

`gst-launch-1.0`을 찾을 수 없다는 메시지가 표시되면 다음 명령을 실행하세요.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

사진과 동영상은 데스크톱과 Server 버전에서 모두 촬영할 수 있습니다. 미리보기는 데스크톱에서만 가능하며 `Ctrl+C`로 종료합니다. [ArmSoM 카메라 애플리케이션](/advanced-manual/armsom-camera)

<span id="armsom-sige7s-is-compatible-with-the-following-two-imx219-cameras" className="armsom-section-anchor" />

##### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#sige7s-csi-imx219}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

부팅 시 기본 모드는 3280×2464 @ 15 fps입니다. 모드를 전환하면 3A 서비스가 다시 시작됩니다. 모든 촬영을 중지한 뒤 다음 명령 중 하나를 실행하세요.

| IMX219 | Debian 12 / Ubuntu 22.04 | 미리보기 창 |
| --- | --- | --- |
| 3280×2464 @ 15 fps | `sudo armsom-camera-mode 3280x2464` | 820×616 |
| 1640×1232 @ 30 fps | `sudo armsom-camera-mode 1640x1232` | 820×616 |
| 1920×1080 @ 30 fps | `sudo armsom-camera-mode 1920x1080` | 960×540 |
| 640×480 @ 30 fps | `sudo armsom-camera-mode 640x480` | 640×480 |

`armsom-camera-mode --camera imx219 status`로 모드와 비디오 노드를 확인하세요. 아래 예제는 기본 모드입니다. 모드를 변경하면 `width`, `height`, `framerate`도 맞춰 주세요.

**JPEG 사진 촬영**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=30 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219.jpg
```

**H.264 동영상 약 10초 녹화(MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=150 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219.mp4
```

**데스크톱 미리보기(창 크기: 820×616)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videoscale ! video/x-raw,width=820,height=616 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>1920×1080, 30 fps로 녹화(약 10초)</summary>

```bash
sudo armsom-camera-mode 1920x1080
armsom-camera-mode --camera imx219 status
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
```

</details>

촬영을 중지하고 `sudo armsom-camera-mode --camera imx219 reset` 명령을 실행하거나 보드를 재부팅하면 3280×2464, 15 fps로 돌아갑니다.

<details>
<summary>이전 이미지에서 모드 전환</summary>

`armsom-camera-mode`가 없으면 이 도구가 포함된 RK3588S 이미지로 업데이트하세요. `export GST_V4L2SRC_MAX_RESOLUTION=3840x2464`는 현재 터미널에서 캡처 높이 제한만 늘립니다.

</details>

![IMX219 · ISP](/img/lm/armsom-sige7s-isp.jpg)

#### 3.14 MIPI DSI {#314-mipi-dsi}

ArmSoM-Sige7s MIPI wareshare와 호환되는 DSI 인터페이스(Raspberry Pi와 호환) 7인치 화면, 구매 링크:           
https://item.taobao.com/item.htm?id=646210381978

##### 1. 아래 그림과 같이 플렉스 케이블을 연결하세요. {#1-connect-the-flex-cable-as-shown-in-the-diagram-below}
- #### DSI 커넥터 {#dsi-connector}
  플랫 연성 케이블(FFC)의 15 채널을 사용하여 ① 스크린 FFC 커넥터와 ② SIGE7s MIPI DSI를 연결합니다.
- #### GPIO 핀 헤더 {#gpio-pin-headers}
  GPIO 전원 케이블을 사용하여 5V & GND 인터페이스의 스크린 ③과 40핀 Sige7s의 5V & GND 핀(예: 핀 4 및 핀)을 연결합니다. 6 (여기서 6 핀을 사용하는 경우 직렬 포트 GND 핀을 다른 GND 핀에 연결해야 합니다).

![sige7s-display-7-hd](/img/general-tutorial/display-7-hd-sige7s.jpg)

<div className="armsom-image-caption">sige7s-디스플레이-7-hd</div>


##### 2. 기본적으로 시스템에서는 MIPI-DSI 화면이 꺼집니다. 이 기능을 켜려면 다음 단계에 따라 LCD 디스플레이 오버레이를 활성화하세요. {#2-by-default-the-system-turns-off-the-mipi-dsi-screen-to-turn-it-on-follow-these-steps-to-enable-the-lcd-display-overlay}
```bash
armsom@armsom:~$ sudo vi /boot/uEnv/uEnvarmsom-sige7s.txt
#Find this part and just uncomment the line below to enable the overlay:
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7s-display-800x480-7hd-overlay.dtbo
armsom@armsom:~$ sudo reboot  #Save and restart after exiting
```
오버레이가 활성화된 후 LCD 화면이 표시되고 데스크탑으로 들어가는지 관찰하십시오.

#### 3.15 CPU/GPU/NPU/DDR {#315-cpugpunpuddr}

다음은 ArmSoM-Sige7s에 대한 CPU, GPU, NPU DDR, 주파수 고정 및 성능 모드 설정 방법입니다.

##### 고정 주파수 {#fixed-frequency}
###### CPU 고정 주파수 {#cpu-fixed-frequency}
ArmSoM-Sige7s CPU는 4 A55 + 4 A76 프로세서로 구성되며 3 그룹에서 별도로 관리됩니다. 노드는 다음과 같습니다.


<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

```bash
armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy0  （Corresponding to 4 A55：CPU0-3）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy4  （Corresponding to 2 A76：CPU4-5）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy6   （Corresponding to 2 A76：CPU6-7）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies # Get the current CPU-supported frequency points
408000 600000 816000 1008000 1200000 1416000 1608000 1800000 2016000 2208000 2256000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors # Get the CPU's running mode
interactive conservative ondemand userspace powersave performance schedutil 
# The default is the on-demand frequency scaling mode: ondemand (if you want to restore it, just set it to this mode)
```

</details>

**<font color='red'>참고: 다음 작업은 루트 사용자로 수행해야 합니다.</font>**

###### 수동 빈도 설정 {#set-manual-frequency}
```bash
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq
600000   # Check current frequency
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed-frequency mode:userspace
armsom@armsom:~$ echo 1608000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set the frequency to 1,608,000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq    # Check if the setup was successful
1608000
```
다른 두 CPU 그룹도 유사하게 구성됩니다. 해당 노드를 조작하면 됩니다.

###### GPU 고정 주파수 {#gpu-fixed-frequency}
###### GPU 노드 경로 {#gpu-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/fb000000.gpu
available_frequencies  governor  name              target_freq
available_governors    load      polling_interval  timer
cur_freq               max_freq  power             trans_stat
device                 min_freq  subsystem         uevent
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_frequencies  # Get GPU-supported frequency bands
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000  
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_governors  # Get the mode in which the GPU is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
기본값은 일반적인 주문형 주파수 스케일링 모드입니다: simple_ondemand(복원하려면 이 모드로 설정하기만 하면 됩니다).

###### 수동 빈도 설정 {#set-manual-frequency-1}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq # Check current frequency
300000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/fb000000.gpu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq  # Check if it's set up successfully
600000000
```

###### NPU 고정 주파수 {#npu-fixed-frequency}
###### NPU 노드 경로 {#npu-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  device    max_freq  power        trans_stat
available_governors    governor  min_freq  subsystem    uevent
cur_freq               load      name      target_freq
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_frequencies  # Get the frequency bands supported by the NPU
300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_governors # Get the mode in which the NPU is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
기본값은 주문형 주파수 모드입니다: rknpu_ondemand(복원하려면 이 모드로 설정하기만 하면 됩니다).

###### 수동 빈도 설정 {#set-manual-frequency-2}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq # Check current NPU frequency
1000000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null  # Manual Frequency Mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/fdab0000.npu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq  # Check if it's set up successfully
600000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load # Check the NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

###### DDR 고정 주파수 {#ddr-fixed-frequency}
###### DDR 노드 경로 {#ddr-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/dmc/
available_frequencies  downdifferential  min_freq   system_status  upthreshold
available_governors    governor          name       target_freq
cur_freq               load              power      trans_stat
device                 max_freq          subsystem  uevent
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_frequencies # Get DDR-supported frequency bands
528000000 1068000000 1560000000 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_governors # Get the mode in which DDR is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
기본값은 주문형 주파수 모드입니다: dmc_ondemand(복원하려면 이 모드로 설정하면 됩니다).

###### 수동 빈도 설정 {#set-manual-frequency-3}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq # Check current frequency
528000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/dmc/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1560000000 | sudo tee /sys/class/devfreq/dmc/userspace/set_freq > /dev/null  # Set the frequency to 1560000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq   # Check if the setup was successful
1560000000
```

##### 성능 모드 {#performance-mode}
```bash
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/dmc/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 제품 인증서 {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

## 공급 명세서 {#supply-statement}

ArmSoM~Sige7s은 적어도 1월 2034까지 생산됩니다.

## 샘플 구매 {#purchase-samples}
ArmSoM 온라인 상점: [https://www.armsom.org/product-page/sige7s](https://www.armsom.org/product-page/sige7s)
 
ArmSoM Aliexpress 온라인 상점: [https://www.aliexpress.com/item/1005013466912805.html?gatewayAdapt=4itemAdapt](https://www.aliexpress.com/item/1005013466912805.html?gatewayAdapt=4itemAdapt)

ArmSoM 타오바오 상점: [https://item.taobao.com/item.htm?id=1094853240285](https://item.taobao.com/item.htm?id=1094853240285)

OEM&ODM, 연락주세요: sales@armsom.org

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

효과적인 냉각 조치가 없으면 메인 칩의 표면 온도가 60도를 초과할 수 있습니다. 장치를 취급할 때 화상을 방지하기 위해 SoC 및 주변 전력 인덕터에 직접 닿지 않도록 하십시오. 과열로 이어질 수 있는 국부적인 열 축적을 방지하기 위해 작동 중에 환경의 환기가 잘 되는지 확인하십시오. 또한 직사광선이 닿는 곳에 장치를 두지 마십시오. 작동 조건에 적합한 타사 냉각 솔루션을 선택하십시오.

:::
