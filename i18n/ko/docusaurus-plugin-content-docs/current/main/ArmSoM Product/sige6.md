---
title: "ArmSoM Sige6 | Allwinner A733 단일 보드 컴퓨터 설명서"
description: "ArmSoM-Sige6은 듀얼 코어 Arm Cortex-A76 및 헥사 코어 Arm Cortex-A55를 갖춘 고성능 아키텍처를 특징으로 하는 Allwinner A733 옥타 코어 프로세서로 구동됩니다. 최고 주파수 2.0GHz의 12nm 프로세스를 기반으로 구축된 이 제품은 3 TOPS NPU와 Imagination BXM-4-64 MC1 GPU를 통합하여 강력한 AI 및 멀티미디어 처리 기능을 제공합니다."
keywords: [ArmSoM, armsom-sige6, maker kit, allwinner, A733 Product Introduction]
sidebar_label: "Sige6"
sidebar_position: 2
slug: /armsom-sige6
image: /img/sige/sige6-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';


import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige6" className="armsom-section-anchor" />

<ProductIntro model="sige6" title="제품소개: Sige6" />

Allwinner A733 옥타코어 프로세서 · 3 TOPS NPU · Imagination BXM-4-64 MC1 GPU

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## 소개 {#introduction}

는 **ArmSoM-Sige6** 에 의해 구동됩니다 **올위너 A733** 고성능 아키텍처를 갖춘 옥타 코어 프로세서 **듀얼 코어 Arm Cortex-A76** 그리고 **헥사 코어 Arm Cortex-A55** (big.LITTLE 구성). 다음을 기반으로 구축됨 **12nm 공정** 피크 주파수 **2.0GHz**, 그것은 통합 **3 TOPS NPU** 그리고 **상상 BXM-4-64 MC1 GPU** 강력한 AI 및 멀티미디어 처리 기능을 제공합니다. 

ARM PC, 엣지 컴퓨팅, 클라우드 서버, 인공 지능, 클라우드 컴퓨팅, VR/AR, 블록체인 및 지능형 NVR 애플리케이션에 이상적입니다.

![ArmSoM-sige6](/img/sige/sige6-bananer.jpg)

<div className="armsom-image-caption">ArmSoM-sige6</div>


### 주요 사양 {#key-specifications}

- **SoC**: 올위너 A733-HN3
- **CPU**: 듀얼코어 Cortex-A76 @ 2.0GHz + 헥사코어 Cortex-A55 @ 1.8GHz (12nm 공정)
- **GPU**: 상상 BXM-4-64 MC1; OpenGL ES 3.2, Vulkan 1.3 및 OpenCL 3.0 지원
- **NPU**: 3 TOPS AI 가속 엔진
- **VPU/코덱**:
  - **하드웨어 디코딩**: H.265/VP9/AVS2 최대 4K@60fps, H.264 최대 4K@30fps
  - **하드웨어 인코딩**: H.264/H.265 ~ 4K@30fps
- **RAM**: 2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 (최대 16GB까지 지원)
- **플래시**: 32GB/64GB/128GB eMMC, 예비 SPI 플래시 (조립은 구입한 변형에 따라 다름)
- **WIFI/BT**: 온보드 Wi-Fi 6 + BT 5.4
- **작동 전압**: 5V (±5% 전압 허용 오차)
- **작동 온도**: -25℃ ~ 115℃
- **운영 체제**:
  - **공식 지원**: Debian Linux, Android 13
  - **제3자 지원**: Armbian
- **PCB**: 8 레이어 스루홀 PCB 설계
- **무게**: 47.2g
- **치수**: 89mm x 56mm x 21.6mm

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## 하드웨어 {#hardware}

### 하드웨어 인터페이스 {#hardware-interface}

![ArmSoM-Sige6 front & back](/img/sige/armsom-sige6-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige6 앞 &amp; 뒤</div>


### 하드웨어 사양 {#hardware-spec}
<details>
<summary>
Sige6 하드웨어 사양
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
<th>SoC</th>
<th><li>올위너 A733</li></th>
</tr>
<tr>
<th>CPU</th>
<th><li>듀얼 코어 Cortex-A76 @ 2.0GHz + 헥사 코어 Cortex-A55 @ 1.8GHz; 12nm 공정</li></th>
</tr>
<tr>
<th>GPU</th>
<th><li>상상 BXM-4-64 MC1; OpenGL ES 3.2, Vulkan 1.3, OpenCL 3.0 지원</li></th>
</tr>
<tr>
<th>NPU</th>
<th><li> 3 TOPS AI 가속 엔진</li></th>
</tr>
<tr>
<th>VPU/코덱</th>
<th><li>하드웨어 디코딩: H.265/VP9/AVS2 4K@60fps, H.264 4K@30fps</li><li>하드웨어 인코딩: H.264/H.265 4K@30fps</li></th>
</tr>
<tr >
<th>RAM</th>
<th><li>2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 (최대 16GB까지 설정 가능)</li></th>
</tr>
<tr >
<th>플래시</th>
<th><li>32GB/64GB/128GB eMMC</li>SPI 플래시: 64Mb, 128Mb, 256Mb (선택 사항)<li>microSD 카드 확장 지원</li><li>M.2 M-KEY 소켓: PCIe 3.0 NVMe SSD</li></th>
</tr>
<tr>
<th>PCIe</th> 
<th><li>1x M.2 키 M 슬롯(PCIe 3.0 2-레인), SSD 확장 지원: 유형 2280/2260/2242/2230</li></th>
</tr>
<tr>
<th>네트워킹</th>
<th><li>1x 기가비트 이더넷 포트(PoE 지원, 외부 PoE HAT 필요)</li><li>Wi-Fi 6, BT 5, 외부 안테나 커넥터</li></th>
</tr>
<tr>
<th>비디오 출력</th>
<th><li>1x HDMI 2.0 OUT, 4K@60fps 지원</li><li>1x 4 차선 MIPI DSI</li></th>
</tr>
<tr>
<th>비디오 입력</th>
<th><li>1x 4 차선 및 1×2 차선 MIPI CSI, 차선당 최대 2.0Gbps</li></th>
</tr>
<tr>
<th>오디오</th>
<th><li>1x HP-OUT 오디오 출력</li><li>1x 오디오 잭</li></th>
</tr>
<tr>
<th>USB 포트</th>
<th><li>1x USB 3.1, 최대 5Gbps 데이터 속도</li><li>1x USB Type-C(OTG/전원)</li><li>1x USB 2.0, 고속(480Mbps), 전속(12Mbps), 저속(1.5Mbps) 모드 지원</li></th>
</tr>
<tr>
<th>40-PIN 헤더</th>
<th><li>GPIO / UART / SPI / I2C / PWM / 5V 전원 / 3.3V 전원 지원</li></th>
</tr>
<tr>
<th>기타</th>
<th><li>1x 3핀 디버그 직렬 포트</li><li>1x 5V 팬 헤더</li><li>1x 배터리 입력 커넥터(저전력 RTC 칩, LK8563S 전원 공급용)</li><li>2x LED: 시스템이 정상적으로 작동하면 녹색 LED가 깜박입니다. 빨간색 LED는 사용자가 제어할 수 있습니다.</li></th>
</tr>
<tr>
<th>전원공급장치</th>
<th><li>USB Type-C를 통한 5V 전원 입력 지원</li><li>PoE 전원 공급 장치 지원(외부 PoE HAT 필요)</li><li>GPIO 핀을 통한 5V 전원 입력 지원(40 핀 헤더: 핀 2 및 4)</li></th>
</tr>
<tr>
<th>버튼</th>
<th><li>1x PWRON 버튼(절전 모드 해제 지원)</li><li>1x 재설정 버튼(시스템 재시작 지원)</li><li>1x 부팅 버튼(부팅/플래시 모드 진입 지원)</li></th>
</tr>
<tr>
<th>시스템</th>
<th><li>공식 Allwinner 지원: Android 12.0, Debian 11, Buildroot</li><li>타사 지원: Armbian, Ubuntu 20.04, Ubuntu 22.04, Kylin OS</li></th>
</tr>
<tr>
<th>치수</th>
<th><li>89mm x 56mm x 21.6mm</li></th>
</tr>
<tr>
<th>작동 온도</th>
<th><li>-25°C ~ 115°C</li></th>
</tr>
</tbody>
</table>
</details>

<details>
   <summary>
    A733 SoC 기반의 주류 단일 보드 컴퓨터(SBC) 비교표
    </summary>

| 카테고리 | ArmSoM-Sige6 | 오렌지 파이 4 프로 | 라드사 큐비 A7A |
| :--- | :--- | :--- | :--- |
| **SoC** | 올위너 A733 | 올위너 A733 | 올위너 A733 |
| **CPU 아키텍처** | 듀얼코어 Cortex-A76@2.0GHz + 헥사코어 Cortex-A55@1.8GHz | 듀얼코어 Cortex-A76@2.0GHz + 헥사코어 Cortex-A55@1.8GHz | 듀얼코어 Cortex-A76@2.0GHz + 헥사코어 Cortex-A55@1.8GHz |
| **GPU / NPU** | BXM-4-64 / 3 TOPS | BXM-4-64 / 3 TOPS | BXM-4-64 / 3 TOPS |
| **RAM (LPDDR5)** | 2GB/4GB/6GB/8GB/12GB/16GB (최대 16GB) | 최대 16GB 지원 | 2GB / 4GB / 6GB / 8GB / 12GB / 16GB |
| **저장공간(eMMC)** | 16GB/32GB/64GB/128GB 선택사항 | 16GB/32GB/64GB/128GB 선택사항 | 16GB/32GB/64GB/128GB 선택사항 |
| **온보드 플래시(SPI)** | 64Mb, 128Mb, 256Mb 선택사항 | 128Mb(기본값) / 256Mb 선택 사항 | 8MB SPI 노어 플래시 |
| **고속 M.2** | **1x M.2 M 키 (PCIe 3.0 2-차선)** | **1x M.2 M 키 (PCIe 3.0 2-차선)** | 1x M.2 M 키 (PCIe 3.0 1-레인) |
| **이더넷** | 1x 기가비트(외부 HAT를 통해 지원되는 PoE) | 1x 기가비트(외부 HAT를 통해 지원되는 PoE) | 1x 기가비트(외부 HAT를 통해 지원되는 PoE) |
| **무선** | Wi-Fi 6, BT 5.0 (외부 안테나) | Wi-Fi 6 + BT 5.4 (외부 안테나) | Wi-Fi 6, BT 5.4 (외부 안테나) |
| **비디오 출력** | HDMI 2.0 (4K@60fps) | HDMI 2.0 (4K@60fps) | HDMI 2.0 (4K@60fps) |
| **MIPI DSI** | 1x 4 차선 MIPI DSI | 1x 4 차선 MIPI DSI | 1x 4 차선 MIPI DSI |
| **카메라(CSI)** | **1x 2-차선 + 1x 4-차선 MIPI CSI** | **1x 2-차선 + 1x 4-차선 MIPI CSI** | 1x 4 차선 또는 2x 2 차선 MIPI CSI |
| **USB 인터페이스** | 1x USB 3.1, 1x USB 2.0, 1x Type-C OTG | 1x USB 3.0, 3x USB 2.0 | 1x USB 3.1, 3x USB 2.0, 1x Type-C OTG |
| **오디오** | 오디오 잭 + HP-OUT | 오디오 잭 | 오디오 잭(스테레오) |
| **확장** | 40-핀 표준 헤더 | 40-핀 표준 헤더 | 40-핀 표준 헤더 |
| **전원 입력** | USB C형 5V / PoE / GPIO 5V | USB C형 5V / PoE / GPIO 5V | USB C형 5V / PoE / GPIO 5V |
| **치수** | 89mm * 56mm | 89mm * 56mm | 89mm * 56mm |
| **OS 지원** | Debian, Android 13 | Ubuntu, Debian, Android 13 | Debian, Android 13 |
</details>

### Allwinner a733 다이어그램 {#allwinner-a733-diagram}
<details>
    <summary>
      Allwinner a733 다이어그램
    </summary>
        <img
  src="/img/sige/a733-block-diagram.png"
  alt="a733 block diagram"
  className="session-details-live-video"/>
</details>

### 하드웨어 핀 정의 {#hardware-pin-definitions}

<details id="board-40pin">
    <summary>
        40-PIN 헤더
    </summary>
   


![ArmSoM SIGE6 40Pin](/img/board-pinouts/sige6-40pin.svg)

[오픈 풀 사이즈 핀아웃](/img/board-pinouts/sige6-40pin.svg)

V1.0 회로도와 비교하여 확인했습니다. 다이어그램의 숫자는 물리적 핀입니다. NC는 연결되지 않았음을 의미합니다. DNP는 채워지지 않음을 의미합니다. 대체 기능을 사용하려면 일치하는 시스템 구성이 필요합니다. 레거시 GPIO 숫자는 Linux gpiochip 라인 오프셋이 아닙니다.

<div className='gpio_style'>

| GPIO 숫자(기존) | 기능 | 물리적 핀 | 물리적 핀 | 기능 | GPIO 숫자(기존) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| — | PJ25 / PWM1-7 / UART4-RX / TWI4-SDA / SPI3-MOSI | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| — | PJ24 / PWM1-6 / UART4-TX / TWI4-SCK / SPI3-CLK | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| — | PL4 / S-TWI2-SCK / S-PWM0-2 | <div className='green'>7</div> | <div className='green'>8</div> | PL2 / S-UART1-TX / S-UART0-TX / S-TWI1-SDA / S-PWM0-0 | — |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | PL3 / S-UART1-RX / S-UART0-RX / S-TWI1-SCK / S-IR-RX / S-PWM0-1 | — |
| — | PL5 / S-TWI2-SDA / S-SPI0-CLK / S-PWM0-3 | <div className='green'>11</div> | <div className='green'>12</div> | PK0 / UART6-DCD / I2S4-BCLK | — |
| — | PL6 / S-UART0-TX / S-SPI0-MOSI / S-IR-RX / S-PWM0-4 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| — | PL7 / S-UART0-RX / S-SPI0-MISO / S-PWM0-5 | <div className='green'>15</div> | <div className='green'>16</div> | PB0 / UART2-TX / UART0-TX / SPI2-CS0 | — |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | PB1 / UART2-RX / UART0-RX / SPI2-CLK | — |
| — | PD12 / SPI1-MOSI | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| — | PD13 / SPI1-MISO | <div className='green'>21</div> | <div className='green'>22</div> | PK6 / TWI2-SCK / UART4-TX / UART2-RTS / SPI3-MOSI | — |
| — | PD11 / SPI1-CLK | <div className='green'>23</div> | <div className='green'>24</div> | PD10 / SPI1-CS0 / PWM1-0 | — |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | PD15 / SPI1-CS1 / UART3-CTS | — |
| — | PJ27 / PWM1-9 / UART4-CTS / UART2-RX / TWI5-SDA | <div className='green'>27</div> | <div className='green'>28</div> | PJ26 / PWM1-8 / UART4-RTS / UART2-TX / TWI5-SCK / SPI3-MISO | — |
| — | PL10 / S-UART0-TX / S-TWI2-SCK / S-UART1-TX / S-PWM0-8 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| — | PK1 / UART6-DSR / I2S4-MCLK / TWI1-SCK | <div className='green'>31</div> | <div className='green'>32</div> | PL9 / S-TWI1-SDA / S-UART1-RX / S-TWI0-SDA / S-TWI2-SDA / S-PWM0-7 | — |
| — | PL8 / S-TWI1-SCK / S-UART1-TX / S-TWI0-SCK / S-TWI2-SCK / S-PWM0-6 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| — | PK2 / UART6-DTR / I2S4-LRCK / HDMI-SDA / TWI5-SDA | <div className='green'>35</div> | <div className='green'>36</div> | PD14 / LCD0-D20 / SPI1-HOLD / UART3-RTS | — |
| — | PK5 / PWM1-8 / PWM1-9 / SPI3-CLK | <div className='green'>37</div> | <div className='green'>38</div> | PK4 / I2S4-DOUT0 / I2S4-DIN1 | — |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | PK3 / UART6-RI / I2S4-DIN0 / I2S4-DOUT1 / TWI5-SCK | — |

</div>
</details>

방향은 보드/SoC를 기준으로 합니다. I = 입력, O = 출력, P = 전원. CSI 데이터/시계가 보드에 입력됩니다. MCLK, PDN 및 RST는 보드에 의해 구동됩니다.

<details>
    <summary>
      MIPI CSI0
    </summary>
0.5mm FPC 커넥터(J12)

| 핀 | 신호 | 유형 | 설명 |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | 지상 |
| **3** | MCSIC-D0N | I | MIPI 데이터 레인 0 (부정적) |
| **5** | MCSIC-D0P | I | MIPI 데이터 레인 0 (긍정적) |
| **7** | GND | P | 지상 |
| **9** | MCSIC-D1N | I | MIPI 데이터 레인 1 (부정적) |
| **11** | MCSIC-D1P | I | MIPI 데이터 레인 1 (긍정적) |
| **13** | GND | P | 지상 |
| **15** | MCSIC-CKN | I | MIPI 시계 차선(음수) |
| **17** | MCSIC-CKP | I | MIPI 시계 차선(양수) |
| **19** | GND | P | 지상 |
| **21** | MCSI-PDN-R2 | O | 카메라 전원 끄기/리셋 제어(Power Down) |
| **23** | MCSI-MCLK-2 | O | 카메라 마스터 클락(Master Clock) |
| **25** | TWI4-SCK | I/O | I2C 구성 시계(SCL) |
| **27** | TWI4-SDA | I/O | I2C 구성 데이터(SDA) |
| **29** | VCC33-LCD | P | 3.3V 카메라 공급 |
</details>

<details>
    <summary>
      MIPI CSI1
    </summary>
0.5mm FPC 커넥터(J13)

| 핀 | 신호 | 유형 | 설명 |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | 지상 |
| **2** | MCSIB-D3N | I | MIPI 데이터 레인 3 (부정적) |
| **3** | MCSIB-D3P | I | MIPI 데이터 레인 3 (긍정적) |
| **4** | GND | P | 지상 |
| **5** | MCSIB-D2N | I | MIPI 데이터 레인 2 (부정적) |
| **6** | MCSIB-D2P | I | MIPI 데이터 레인 2 (긍정적) |
| **7** | GND | P | 지상 |
| **8** | NC | - | 연결되지 않음(연결되지 않음) |
| **9** | NC | - | 연결되지 않음(연결되지 않음) |
| **10** | GND | P | 지상 |
| **11** | MCSIB-D1N | I | MIPI 데이터 레인 1 (부정적) |
| **12** | MCSIB-D1P | I | MIPI 데이터 레인 1 (긍정적) |
| **13** | GND | P | 지상 |
| **14** | MCSIB-D0N | I | MIPI 데이터 레인 0 (부정적) |
| **15** | MCSIB-D0P | I | MIPI 데이터 레인 0 (긍정적) |
| **16** | GND | P | 지상 |
| **17** | MCSIB-CKN | I | MIPI 시계 차선(음수) |
| **18** | MCSIB-CKP | I | MIPI 시계 차선(양수) |
| **19** | GND | P | 지상 |
| **20** | MCSI-MCLK | O | 카메라 마스터 시계(시리즈 22Ω R147) |
| **21** | NC | - | 연결되지 않음(연결되지 않음) |
| **22** | NC | - | 연결되지 않음(연결되지 않음) |
| **23** | MCSI-PDN-R | O | 카메라 전원 차단 제어(Power Down) |
| **24** | TWI3-SCK | I/O | I2C 구성 시계(시리즈 22Ω R151) |
| **25** | TWI3-SDA | I/O | I2C 구성 데이터(시리즈 22Ω R148) |
| **26** | NC | - | 연결되지 않음(연결되지 않음) |
| **27** | MCSI-RST-R | O | 카메라 하드웨어 재설정(Reset) |
| **28** | NC | - | 연결되지 않음(연결되지 않음) |
| **29** | NC | - | 연결되지 않음(연결되지 않음) |
| **30** | GND | P | 지상 |
| **31** | 추신(전원) | P | 카메라 공급 장치(필터링 커패시터 포함) |
| **32** | GND | P | 지상 |
| **33** | GND | P | 지상 |

</details>

<details>
    <summary>
      MIPI DSI
    </summary>
0.5mm FPC 커넥터(J15)

| 핀 | 신호 | 유형 | 설명 |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | 지상 |
| **2** | MIPI-DSI0-DN0 | O | DSI 데이터 레인 0 (음수) |
| **3** | MIPI-DSI0-DP0 | O | DSI 데이터 레인 0 (양수) |
| **4** | GND | P | 지상 |
| **5** | MIPI-DSI0-DN1 | O | DSI 데이터 레인 1 (음수) |
| **6** | MIPI-DSI0-DP1 | O | DSI 데이터 레인 1 (양수) |
| **7** | GND | P | 지상 |
| **8** | MIPI-DSI0-CKN | O | DSI 클록 레인(네거티브) |
| **9** | MIPI-DSI0-CKP | O | DSI 클록 레인(양수) |
| **10** | GND | P | 지상 |
| **11** | MIPI-DSI0-DN2 | O | DSI 데이터 레인 2 (음수) |
| **12** | MIPI-DSI0-DP2 | O | DSI 데이터 레인 2 (양수) |
| **13** | GND | P | 지상 |
| **14** | MIPI-DSI0-DN3 | O | DSI 데이터 레인 3 (음수) |
| **15** | MIPI-DSI0-DP3 | O | DSI 데이터 레인 3 (양수) |
| **16** | GND | P | 지상 |
| **17** | LCD-PWM | O | 디스플레이 백라이트 밝기 조절 (PWM) |
| **18** | BL-PWR-EN | O | 백라이트 전원 활성화 |
| **19** | LCD-3V3 | P | 3.3V 로직 공급(최대 300mA) |
| **20** | LCD-RST | O | 디스플레이 하드웨어 재설정 |
| **21** | GPADC5 | I | 아날로그 신호 입력(22Ω R270 시리즈) |
| **22** | LCD-PWR-EN | O | 디스플레이 전원 활성화 |
| **23** | TWI2-SCK | I/O | I2C 시계(터치 또는 패널 구성) |
| **24** | TWI2-SDA | I/O | I2C 데이터(터치 또는 패널 구성) |
| **25** | TP-INT | I | 터치 인터럽트 |
| **26** | TP-RST | O | 터치 하드웨어 재설정 |
| **27** | GND | P | 지상 |
| **28** | LCD-5V | P | 5V 공급(백라이트 또는 디스플레이 드라이버) |
| **29** | LCD-5V | P | 5V 공급(백라이트 또는 디스플레이 드라이버) |
| **30** | GND | P | 지상 |

</details>

<details>
    <summary>
        디버그
    </summary>
2.54 커넥터(J17)

|핀 |과제 |   설명 |
 :--------: | :---------: | :--------: |
|1    | GND  | GND          |
|2    | CPUX-RX | UART 받기 |
|3    | CPUX-TX | UART 전송 |
</details>

<details>
    <summary>
        FAN
    </summary>
0.8mm 커넥터(J19)

|핀 |과제 |   설명 |
 :--------: | :---------: | :--------: |
|1    | VCC_5V0 | 5V 전력 출력 |
|2 | 팬 스위치 리턴 | PWM-스위칭 로우사이드 리턴; 로직 PWM 출력이 아닌 여기에 팬 음극 리드를 연결하십시오. |
</details>

<details>
    <summary>
        HPOUT
    </summary>

0.8mm 커넥터(J10)

|핀        | 과제  | 설명|
 :--------: | :---------: | :--------: |
|1          | SPKR1+         | 스피커 출력(양성)     |
|2          | SPKR1-         | 스피커 출력(네거티브)      |
</details>

<details>
    <summary>
        VRTC
    </summary>
[0.8mm 커넥터](https://item.taobao.com/item.htm?id=742624228081)(J16)

|핀        | 과제  | 설명|
 :--------: | :---------: | :--------: |
|1          | +         | 긍정적  |
|2          | -         | 네거티브  |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## 자원 {#resources}

### 소스 코드 {#source-code}
<div class="cards">
<a href="https://cnb.cool/armsom-2025/T527_AIOT_V1.4.8" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Allwinner-sdk </h2>
            <p>Linux 시스템 구축</p>
        </div>
    </div>
</a>
</div>

#### SDK를 구하는 방법: {#how-to-obtain-the-sdk}
```bash
armsom@armsom:~$ git clone https://cnb.cool/armsom-2025/T527_AIOT_V1.4.8
armsom@armsom:~$ cd ~/T527_AIOT_V1.4.8
```
#### SDK 구축 방법: {#sdk-construction-method}
1. SDK를 컴파일하기 전에 다음과 같이 관련 정보를 구성해야 합니다.

<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

```bash
armsom@armsom:~$ ./build.sh config
========ACTION List: mk_config ;========
options :
All available platform: //Choose a Linux system
   0. android
   1. linux
Choice [linux]: 1
All available linux_dev: //Choose the OS you need
   0. bsp
   1. dragonboard
   2. buildroot
   3. debian
   4. yocto
Choice [debian]: 3
All available kern_name: //Select the kernel version, currently only 5.15 is supported
   0. linux-5.10
   1. linux-5.15
   2. linux-6.6
Choice [linux-5.15]: 1
All available ic: //Choose the chip platform you need
   0. a523
   1. a527
   2. a733
   3. t527
   4. t736
Choice [a733]: 2
All available board: //Choose the board card plan you need
   0. QA
   1. armsom_sige6
   2. cubie_a7a
   3. cubie_a7z
   4. evb1
   5. fpga
   6. perf1
   7. pro2
   8. pro3
Choice [armsom_sige6]: 1
All available flash: //Choose the storage media you need
   0. default
   1. nor
Choice [default]: 0
All available rootfs files: //Choose the system version you need
   0. linaro-bullseye-gnome-arm64.tar.gz
   1. linaro-bullseye-xfce-arm64.tar.gz
   2. linaro-bullseye-xfce-ros2-humble-arm64.tar.gz
Choice [linaro-bullseye-gnome-arm64.tar.gz]: 0
Setup BSP files
```

</details>

2. 관련 정보를 구성한 후 SDK 컴파일을 시작합니다.
```bash
armsom@armsom:~$ ./build.sh
```
3. SDK를 컴파일한 후 이미지를 패키징합니다.
```bash
armsom@armsom:~$ ./build.sh pack
```
펌웨어 생성 경로: ~/T527_AIOT_V1.4.8/out/a733_linux_armsom_sige6_uart0.img
#### 특정 파티션을 자체적으로 컴파일하는 방법 {#how-to-compile-a-specific-partition-on-its-own}
1.U-boot 컴파일
```bash
armsom@armsom:~$ ./build.sh bootloader
```
2.컴파일 커널
```bash
armsom@armsom:~$ ./build.sh kernel
```
3.컴파일 Debian
```bash
armsom@armsom:~$ ./build.sh debian_rootfs
```
4.컴파일 Buildroot
```bash
armsom@armsom:~$ ./build.sh buildroot_rootfs
```
### 클라우드 드라이브 링크 {#cloud-drive-link}

`Google Drive links in general`, 소프트웨어 자료 및 하드웨어 자료 포함
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>구글 드라이브 링크</span>
</a>

<span id="flash-images" className="armsom-section-anchor" />

### 공식 시스템 이미지 {#official-mirror}

ArmSoM 팀은 공식 운영체제로 Debian Bullseye를 사용합니다.[이미지를 플래시하는 방법](./armsom-sige6#2-programming-method-selection)📤

다음 시스템은 ArmSoM 공식에 의해 테스트되고 검증되었습니다.

| 로고 | 설명 | 다운로드 |
|:--------: | :---------: | :--------:  | 
| ![Debian 11](/img/sige/debian11-1.png) | **Debian 11의 경우 Sige6:** <br/>Debian 11(불스아이) 시스템 이미지. 공유 드라이브에서 일치하는 제품 폴더를 엽니다. 사용 가능한 버전과 데스크톱 변형이 여기에 나열됩니다. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### 제3자 시스템   {#third-party-system}

| 로고  | 설명  | 다운로드|
|:--------: | :---------: | :--------:  | 
| ![Armbian](/img/armbian-logo.png) | **Armbian의 경우 Sige6:** <br/>Armbian은 사용자가 다양한 단일 보드 컴퓨터에 대한 가변 사용자 공간 구성에서 작동하는 커널을 사용하여 즉시 사용 가능한 이미지를 생성할 수 있는 컴퓨팅 빌드 프레임워크입니다. 일반적으로 Debian 또는 Ubuntu를 기반으로 지원되는 보드에 대해 사전 구축된 다양한 이미지를 제공합니다. | [Armbian 이미지](https://armbian.com/boards/armsom-sige6) |


### 하드웨어 리소스  {#hardware-resources}
Sige6 회로도, DXF 및 기타 하드웨어 파일을 받으세요. `Cloud drive path: ArmSoM-Sige6 → hardware Files`

### 개발 도구 {#development-tools}
ADB 디버깅, 플래싱, 직렬 포트 및 SD 카드 생성을 위한 도구를 받으세요. `Cloud drive path: ArmSoM-Sige6 → software → Development tools`

![armsom-sige6-Developtools](/img/general-tutorial/armsom-sige6-Devtools.png)

<div className="armsom-image-caption">armsom-sige6-Developtools</div>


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
| eMMC에 이미지 쓰기 | 컴퓨터와 데이터 전송용 USB-C 케이블. 보드의 OTG 및 전원 겸용 USB-C 포트에 연결합니다. |
| microSD로 부팅 | 컴퓨터, 카드 리더기, 8 GB 이상 Class 10 이상의 microSD(TF) 카드. |
| 로컬 데스크톱 | HDMI 모니터와 케이블, USB 키보드와 마우스. |
| SSH 원격 접속 | 초기 설정에서 호스트 이름과 사용자 계정, 네트워크를 설정하고 SSH를 활성화합니다. 유선 연결에는 이더넷 케이블이 필요합니다. |

**ArmSoM이 테스트한 SanDisk 카드**

8 GB Class 10, 개발용 32 GB, 연속 사용을 위한 차량용 블랙박스·보안 카메라용 32 GB, 128 GB Class 10 microSDXC(48 MB/s).

**선택 사항**

- MIPI 카메라나 화면이 필요하면 [Camera Module 1](./armsom-camera-module1) 또는 [Display 10 HD](./armsom-display-10-hd)를 사용할 수 있습니다.
- 오디오 케이블, RTC 배터리와 팬은 필요에 따라 해당 0.8 mm 수직 커넥터에 연결합니다.

#### 전원공급장치 {#power-supply}

아래 표는 ArmSoM-Sige6에 전원을 공급하는 데 필요한 전력 사양을 보여줍니다. 올바른 전원 모드를 제공하는 모든 고품질 전원 공급 장치를 사용할 수 있습니다.

| 모델 | 권장 전원(전압/전류)  | 전원 공급 모드
| ---- | :---: | --- |
| Sige6 | 5V/3A |  USB C형 |

"PWR IN"이라고 표시된 포트에 전원을 연결하고 올바른 포트를 사용하십시오!

#### 로그인하려면 계정이 필요합니다 {#account-needed-to-log-in}
| 사용자 이름 | 비밀번호
| :----: | :----: |
| root | root | 

#### 액세서리 {#accessories}

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/display-10-hd.webp')} alt="Display 10 HD" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Display 10 HD</h2>
        <p>10.1인치 MIPI DSI 터치 디스플레이입니다.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module1.webp')} alt="Camera Module 1" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 1</h2>
        <p>OV13850 센서를 탑재한 MIPI CSI-2 카메라 모듈입니다.</p>
    </div>
</div>
</a>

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

<a href="./sige-active-cooling-kit#sige6" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/sige6-front-optimized.webp')} alt="ArmSoM 능동 냉각 키트 · Sige6" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>ArmSoM 능동 냉각 키트</h2>
        <p>Sige6용 방열판 및 팬 키트입니다.</p>
    </div>
</div>
</a>
</div>

### 2. 이미지 기록 방법 {#2-programming-method-selection}

<FlashOptions model="sige6" />

<span id="flash-tools" className="armsom-section-anchor" />

#### 2.1 플래싱 도구 {#21-flashing-tools}
| 도구 | 운영 체제  | 설명
| :----: | :---: | --- |
| 피닉스슈트 | 창문들 |  파티션 업그레이드 및 전체 펌웨어 업그레이드 도구 |
| Phoenix카드 | 창문들 |  SD 카드 펌웨어 도구 |
| PhoenixUSBpro | 창문들 |  대량 생산 업그레이드 도구, USB 1:8 프로그래밍 지원 |

#### 2.2 소각방법 {#22-burning-method}
플래시하는 방법에는 두 가지가 있습니다. USB 케이블을 사용하여 eMMC로 플래시하거나 카드 리더기를 사용하여 microSD로 플래시하는 것입니다. 둘 중 하나를 선택할 수 있습니다.
<span id="flash-emmc" className="armsom-section-anchor" />

#### 2.2.1 USB로 eMMC에 이미지 쓰기 {#221-burning-to-emmc-via-usb-cable}
이미지를 eMMC에 플래싱하려면 PhoenixSuit 플래싱 도구와 USB 드라이버(InstallUSBDrv.bat)를 사용해야 합니다.
1. 먼저 InstallUSBDrv.bat를 두 번 클릭하고 실행하여 USB 드라이버를 설치합니다.
![armsom-sige6-USBDRV](/img/general-tutorial/armsom-sige6-USBDRV.png)

<div className="armsom-image-caption">armsom-sige6-USBDRV</div>


2. USB 드라이버를 설치한 후 Windows에서 장치 관리자를 열고 USB 장치(VID_1f3a_PID_efe8) 목록을 볼 수 있습니다.
![armsom-sige6-DevManager](/img/general-tutorial/armsom-sige6-DevManager.png)

<div className="armsom-image-caption">armsom-sige6-DevManager</div>


3. 다음으로, 깜박이는 도구를 엽니다(PhoenixSuit.exe 실행).
![armsom-sige6-Flashingtool](/img/general-tutorial/armsom-sige6-Flashingtool.png)

<div className="armsom-image-caption">armsom-sige6-Flashingtool</div>


4. '원클릭 플래시'를 클릭한 다음 '찾아보기'를 클릭하고 플래시할 펌웨어 경로를 선택하세요.
![armsom-sige6-ChooseImage](/img/general-tutorial/armsom-sige6-ChooseImage.png)

<div className="armsom-image-caption">armsom-sige6-ChooseImage</div>


5. 개발 보드의 복구 버튼을 누른 다음 PhoenixSuit가 '이렇게 하면 플래시의 모든 데이터가 지워집니다.'라는 메시지가 나타날 때까지 보드의 전원을 켜세요. 전체 삭제 및 업그레이드를 시작하시겠습니까?' 그런 다음 예를 클릭하고 펌웨어 굽기가 완료될 때까지 기다리세요.
![armsom-sige6-Flashing](/img/general-tutorial/armsom-sige6-Flashing.png)

<div className="armsom-image-caption">armsom-sige6-깜박임</div>


<span id="flash-sd" className="armsom-section-anchor" />

#### 2.2.2 카드 리더기로 microSD에 이미지 쓰기 {#222-program-the-card-reader-to-mirosd}
1. 부팅 가능한 SD 카드 생성 도구를 열고 PhoenixCard.exe를 두 번 클릭하여 실행합니다.
![armsom-sige6-SDFlashing](/img/general-tutorial/armsom-sige6-SDFlashing.png)

<div className="armsom-image-caption">armsom-sige6-SD깜박임</div>

2. 펌웨어를 클릭하고 플래시하려는 펌웨어 경로를 선택하십시오. '카드 대량생산'을 체크한 후, '카드 굽기'를 클릭하시면 됩니다.
![armsom-sige6-FlashSD](/img/general-tutorial/armsom-sige6-FlashSD.png)

<div className="armsom-image-caption">armsom-sige6-FlashSD</div>

3. 준비된 SD 카드를 개발 보드의 TF 카드 슬롯에 삽입하고 보드의 전원을 켜면 SD 카드로 부팅됩니다.

## 인터페이스 및 성능 테스트 {#interface-performance-tests}

### 3. 인터페이스 사용법 {#3-interface-usage}

ArmSoM-Sige6 제품을 처음 사용하는 경우, 다음 내용을 더 잘 이해할 수 있도록 먼저 제품의 하드웨어 인터페이스에 익숙해지시기 바랍니다.

| 하드웨어 인터페이스  | [Sige6](./armsom-sige6#hardware-interface) |
| --------------- | ----- | 

#### 3.1 직렬 포트 디버깅 중 {#31-debugging-the-serial-port}

USB-TTL 어댑터를 Sige6에서 Debug라고 표시된 3핀 헤더(J17)에 연결합니다. TX와 RX는 교차하여 연결하고 GND는 GND에 연결합니다.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Sige6 디버그 UART J17 배선도. 1번 핀(GND)은 GND에, 2번 핀(RX)은 TX에, 3번 핀(TX)은 RX에 연결합니다.](/img/sige/sige6-debug-uart.svg)

<figcaption>USB 포트를 아래쪽에 두면 J17 핀은 왼쪽부터 GND, RX, TX 순입니다.</figcaption>
</figure>

:::tip

직렬 통신 매개변수
 - 포트 속도: 115200
 - 데이터 비트: 8
 - 정지 위치: 1
 - 체크섬 비트: 없음
 - 흐름 제어: 없음

:::

#### 3.2 이더넷 포트 {#32-ethernet-port}

1. 먼저, 네트워크 케이블의 한쪽 끝을 ArmSoM-Sige6 이더넷 포트에 꽂고, 반대쪽 끝을 라우터에 연결한 뒤, 인터넷이 방해받지 않는지 확인하세요.
2. 시스템 시작 후 DHCP를 통해 이더넷 카드에 IP 주소를 자동으로 할당하므로 추가 구성이 필요하지 않습니다.
3. ArmSoM-Sige6 Linux 시스템에서 IP 주소를 보는 명령은 다음과 같습니다. 여기서 eth0은 이더넷 카드 장치의 이름입니다.

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: sit0@NONE: <NOARP> mtu 1480 qdisc noop state DOWN group default qlen 1000
    link/sit 0.0.0.0 brd 0.0.0.0
3: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 60:f1:6b:3a:2b:fc brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.181/24 brd 192.168.1.255 scope global dynamic noprefixroute eth0
       valid_lft 43198sec preferred_lft 43198sec
    inet6 fd85:d322:c276:0:a827:46f6:9747:d4b1/64 scope global noprefixroute
       valid_lft forever preferred_lft forever
    inet6 fe80::7a4f:2a6b:3dcd:6d6a/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 66:03:a5:e0:d5:da brd ff:ff:ff:ff:ff:ff permaddr f0:bf:bc:f6:3a:8e
```
ArmSoM-Sige6가 시작된 후 IP 주소를 확인하는 방법에는 세 가지가 있습니다.

- HDMI 모니터에 접속 후 시스템에 로그인 후 터미널에 ip a 명령어를 입력하여 IP 주소를 확인하세요.
- 연결 대상 [디버그 직렬 포트](#31-debugging-the-serial-port) 터미널에 ip 명령을 입력하여 IP 주소를 확인하세요.
- 디버그 직렬 포트가 없고 HDMI 디스플레이가 없는 경우 라우터의 관리 인터페이스를 통해 ArmSoM-Sige6 포트의 IP 주소를 확인할 수도 있습니다. 하지만 이 방법을 사용하면 ArmSoM-Sige6 IP 주소를 제대로 확인하지 못하는 경우가 많습니다. 보이지 않을 경우 디버깅 방법은 다음과 같습니다.
    - 먼저 Linux 시스템이 정상적으로 시작되었는지 확인하세요. ArmSoM-SigeX 녹색 표시등이 계속 켜져 있으면 일반적으로 정상적으로 시작되는 것입니다. 빨간색 표시등만 켜져 있으면 시스템이 제대로 시작되지 않은 것입니다.
    - 네트워크 케이블이 제대로 연결되어 있는지 확인하거나 케이블을 교체해 보세요.
    - 라우터를 전환해 보세요. 라우터가 IP 주소를 제대로 할당하지 않거나, IP 주소가 올바르게 할당되었으나 라우터에 표시되지 않는 등 많은 문제가 발생했습니다.
    - 교체할 공유기가 없다면 HDMI 모니터만 연결하거나 디버그 시리얼 포트를 이용해 IP 주소를 확인하면 됩니다.

:::tip

또한 ArmSoM-Sige6 DHCP는 별도의 설정 없이 자동으로 IP 주소를 할당한다는 점에 유의하세요.

:::


4. ping 도구를 사용하여 네트워크가 연결되어 있는지 확인하세요.

네트워크 연결을 테스트하는 명령은 다음과 같습니다. ping 명령은 Ctrl+C 단축키를 눌러 중단할 수 있습니다.
```bash
armsom@armsom:~$ ping -I eth0 www.baidu.com
PING www.a.shifen.com (103.235.46.115) from 192.168.1.181 eth0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=3 ttl=47 time=160 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=4 ttl=47 time=171 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=5 ttl=47 time=159 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=6 ttl=47 time=154 ms
^C
--- www.a.shifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 5055ms
rtt min/avg/max/mdev = 153.526/160.843/170.917/6.311 ms
```

#### 3.3 WIFI {#33-wifi}

모든 ArmSoM-Sige 시리즈 제품은 온보드 Wi-Fi 모듈이며 외부 네트워크 포트가 필요하지 않으며[표준 4세대 안테나](https://www.armsom.org/product-page/sige7-metal-shell)

**서버 버전 미러는 명령을 통해 Wi-Fi에 연결됩니다.**

1. 먼저 Linux 시스템에 로그인하세요. 이를 수행하는 세 가지 방법이 있습니다
 - ArmSoM-SigeX가 네트워크 케이블에 연결되어 있으면 SSH를 통해 Linux 시스템에 원격으로 로그인할 수 있습니다.
 - ArmSoM-SigeX가 디버깅 시리얼 포트에 연결되어 있다면 시리얼 터미널 포트를 이용하여 Linux 시스템에 로그인할 수 있습니다.
 - ArmSoM-SigeX를 HDMI 모니터에 연결하면 HDMI 디스플레이 터미널 시스템을 통해 Linux에 로그인할 수 있습니다.

2. nmcli dev Wi-Fi 명령을 사용하여 근처 Wi-Fi 핫스팟을 검색하십시오.

```bash
# 1. Open the WIFI
armsom@armsom:~$ nmcli r wifi on
# 2. Scan WIFI
armsom@armsom:~$ nmcli dev wifi
# 3. Connect to WIFI network
armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
```

![wifi-nmcli-scan](/img/general-tutorial/sige6-wifi.png)

<div className="armsom-image-caption">wifi-nmcli-스캔</div>


3. nmcli 명령을 사용하여 스캔한 Wi-Fi에 연결합니다.

- wifi_name 연결하려는 Wi-Fi 핫스팟 이름을 변경하세요.
- wifi_passwd 연결하려는 Wi-Fi 핫스팟의 비밀번호를 변경하세요.

```bash
armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_passwd"
Device 'wlan0' successfully activated with '6f6c5ce0-7fd3-4ff7-a72f-94a2424600f3'.
```

4. ip addr show wlan0 명령을 사용하여 Wi-Fi IP 주소를 볼 수 있습니다.

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether f0:bf:bc:f6:3a:8e brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.239/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43081sec preferred_lft 43081sec
    inet6 fd85:d322:c276:0:50f8:7f68:84ea:2d9d/64 scope global noprefixroute
       valid_lft forever preferred_lft forever
    inet6 fe80::ad1f:8848:5dda:9c06/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

5. ping 명령은 Wi-Fi 네트워크의 연결을 테스트할 수 있으며 Ctrl+C 단축키를 눌러 ping 명령을 중단할 수 있습니다.
```bash
armsom@armsom:~$ ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.102) from 192.168.1.239 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=3 ttl=47 time=167 ms
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=4 ttl=47 time=167 ms
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=5 ttl=47 time=189 ms
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=6 ttl=47 time=177 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 9398ms
rtt min/avg/max/mdev = 166.592/175.017/189.455/9.216 ms
```

6.Wi-Fi를 사용한 후 연결을 끊고 싶다면 다음 명령을 실행하면 됩니다. 여기서 wifi_name은 연결한 Wi-Fi의 이름입니다.
```bash
armsom@armsom:~$ nmcli con down "wifi_name"
Connection 'wifi_name' successfully deactivated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/1)
```


**서버 버전 미러는 그래픽으로 Wi-Fi에 연결됩니다.**

1. Linux 시스템에 로그인하는 방법은 세 가지가 있습니다.
- 개발 보드가 네트워크 케이블에 연결되어 있으면 SSH를 통해 Linux 시스템에 원격으로 로그인할 수 있습니다.
- 개발 보드가 직렬 포트 디버깅을 위해 연결된 경우 직렬 터미널을 사용하여 Linux 시스템에 로그인할 수 있습니다(직렬 포트 소프트웨어에는 MobaXterm을 사용하십시오. minicom은 그래픽 인터페이스를 표시할 수 없습니다).
- 개발보드가 HDMI 모니터에 연결되어 있는 경우 HDMI 디스플레이 터미널을 통해 Linux 시스템에 로그인할 수 있습니다.

2. 명령줄에 nmtui 명령을 입력하여 Wi-Fi 연결 인터페이스를 엽니다.

![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

<div className="armsom-image-caption">wifi-nmcli</div>


```bash
armsom@armsom:~$ nmtui
```

3. '연결 활성화'를 선택하고 Enter를 누르세요.

![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

<div className="armsom-image-caption">wifi-nmcli-연결</div>


4. 연결하려는 Wi-Fi 핫스팟을 선택하고 비밀번호를 입력하세요. Wi-Fi 연결이 성공하면 연결된 Wi-Fi 이름 앞에 "*"가 나타납니다.

![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

<div className="armsom-image-caption">wifi-nmcli-성공</div>


5. ip addr show wlan0 명령을 사용하여 Wi-Fi IP 주소를 볼 수 있습니다.

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether f0:bf:bc:f6:3a:8e brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.239/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43173sec preferred_lft 43173sec
    inet6 fd85:d322:c276:0:50f8:7f68:84ea:2d9d/64 scope global noprefixroute
       valid_lft forever preferred_lft forever
    inet6 fe80::ad1f:8848:5dda:9c06/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

6. ping 명령은 Wi-Fi 네트워크의 연결을 테스트할 수 있으며 Ctrl+C 단축키를 눌러 ping 명령을 중단할 수 있습니다.

```bash
armsom@armsom:~$ ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.239 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=195 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=2 ttl=47 time=164 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=3 ttl=47 time=188 ms
^C
--- www.wshifen.com ping statistics ---
4 packets transmitted, 3 received, 25% packet loss, time 3004ms
rtt min/avg/max/mdev = 164.471/182.364/194.691/12.950 ms

```

**데스크톱 이미지 이미지 테스트 방법**

1. 네트워크 구성 아이콘을 클릭하세요 [네트워크 선택] 바탕 화면 오른쪽 상단에 있습니다. Wi-Fi를 테스트할 때 네트워크 케이블에 연결하지 마십시오.
2. Wi-Fi에 연결한 후 브라우저를 열어 인터넷에 접속할 수 있는지 확인할 수 있습니다.

![wifi-desktop-sig6](/img/general-tutorial/wifi-desktop-sig6.jpg)

<div className="armsom-image-caption">wifi-데스크탑-sig6</div>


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
1. 블루투스 기능을 사용하기 전에 먼저 블루투스 장치 노드가 존재하는지 확인해보자. 
Bluetooth가 제대로 초기화되는지 확인하세요.
```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: UART
        BD Address: 67:B8:13:D7:E7:A4  ACL MTU: 1021:9  SCO MTU: 255:4
        UP RUNNING
        RX bytes:895 acl:0 sco:0 events:68 errors:0
        TX bytes:4499 acl:0 sco:0 commands:68 errors:0
        Features: 0xbf 0x2e 0x4d 0xfe 0xd8 0x3f 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV3
        Link policy: RSWITCH SNIFF
        Link mode: SLAVE ACCEPT
        Name: 'localhost'
        Class: 0x3c0000
        Service Classes: Rendering, Capturing, Object Transfer, Audio
        Device Class: Miscellaneous,
        HCI Version:  (0xd)  Revision: 0xb
        LMP Version:  (0xd)  Subversion: 0xb
        Manufacturer: not assigned (2875)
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
[CHG] Controller 67:B8:13:D7:E7:A4 Discoverable: yes
3. Set the controller to pairable
[bluetooth]# pairable on
Changing pairable on succeeded
4. Turn on Bluetooth device scanning
[bluetooth]# scan on
Discovery started
[CHG] Controller 67:B8:13:D7:E7:A4 Discovering: yes
[NEW] Device 46:A8:19:66:89:E0 xxxx
[NEW] Device 7D:E3:17:23:A6:6E xxxx
[NEW] Device 24:2A:EA:61:0F:28 Donleon  #Jot down the MAC address of the device you want to connect
5. Turn off scanning
[bluetooth]# scan off
Discovery stopped
[CHG] Device 24:2A:EA:61:0F:28 RSSI is nil
[CHG] Controller 67:B8:13:D7:E7:A4 Discovering: no
6. Set this device as a trusted device
[bluetooth]# trust 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Trusted: yes  
Changing 24:2A:EA:61:0F:28 trust succeeded
7. Pair with the device via MAC address
[bluetooth]# pair 24:2A:EA:61:0F:28
Attempting to pair with 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Request confirmation
[agent] Confirm passkey 227858 (yes/no): yes     #Enter 'yes' here, and you also need to confirm the pairing on your phone
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes
[CHG] Device 24:2A:EA:61:0F:28 Paired: yes
Pairing successful    #When it shows that the pairing is successful here, we can exit (might need to wait a bit)
8. Exit
[Donleon]# exit
```

</details>

![sige-bt-pair](/img/general-tutorial/sige-bt-pairen.png)

<div className="armsom-image-caption">sige-bt-쌍</div>


3. 연결해야 하는 Bluetooth 장치가 전화인 경우 오디오 서비스를 다운로드하고 활성화해야 합니다. (연결하려는 블루투스 기기가 헤드셋/블루투스 스피커인 경우에는 다음 단계를 수행하지 않아도 됩니다.)

인덱스를 새로 고치기 전에 시스템 시계와 저장소를 확인하세요. [APT 패키지 소스 목록 업데이트](/ko/getting-start/apt-update#fresh-image-apt).

```bash
armsom@armsom:~$ sudo apt update
armsom@armsom:~$ sudo apt -y install pulseaudio-module-bluetooth
armsom@armsom:~$ pulseaudio --start --system=false --realtime=false --log-target=journal
```

4. 다음으로 Bluetooth 연결을 시작할 수 있습니다.
```bash
armsom@armsom:~$ bluetoothctl #Re-enter bluetoothctl
Agent registered
1. View connected devices
[bluetooth]# paired-devices
Device 24:2A:EA:61:0F:28 Donleon
2. Connect Bluetooth device
[bluetooth]# connect 24:2A:EA:61:0F:28
Attempting to connect to 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Connection successful
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes  #Just show that the connection is successful here
3. Remove Bluetooth device
[bluetooth]# remove 24:2A:EA:61:0F:28
[DEL] Device 24:2A:EA:61:0F:28 Donleon
Device has been removed

```
연결 시 다음 오류가 발생하는 경우 휴대폰에서 'localhost'라는 장치에 적극적으로 연결해 보세요.

![sige-bt-error](/img/general-tutorial/sige-bt-error.png)

<div className="armsom-image-caption">sige-bt-오류</div>


성공적으로 연결되면 전화기에 연결됨이 표시됩니다.          
![sige-bt-connect](/img/general-tutorial/sige-bt-connecten.png)

<div className="armsom-image-caption">sige-bt-연결</div>


#### 3.5 HDMI {#35-hdmi}

| 모델 |Sige7 | Sige6 | Sige5  | Sige3 | Sige1 |
| ----- |  ----- | ------ | ------ |----- | ----- |
| 해상도  | 8Kp60 |4Kp60| 4Kp120 |4Kp60|4Kp60|

1. ArmSoM-Sige와 HDMI 모니터를 HDMI 케이블을 사용하여 연결하세요.
2. Linux 시스템을 시작한 후 HDMI 모니터에서 이미지가 출력되면 HDMI 포트가 제대로 작동하는 것입니다.

:::tip

많은 노트북에는 HDMI 포트가 있지만 HDMI 포트는 일반적으로 출력 기능만 제공하고 HDMI 기능은 없습니다. 즉, 다른 장치의 HDMI 출력을 노트북 화면에 표시할 수 없습니다. 개발 보드의 HDMI 포트를 노트북의 HDMI 포트에 연결하려면 먼저 노트북이 HDMI IN 기능을 지원하는지 확인하세요. HDMI이 표시되지 않으면 먼저 사용 중인 시스템이 데스크톱 버전인지 확인하세요. 서버 버전이라면 터미널만 보입니다.

:::

##### HDMI ~ VGA 디스플레이 테스트 {#hdmi-to-vga-display-test}
1. 다음 액세서리를 준비해야 합니다.
- HDMI-VGA 변환기
- VGA 인터페이스 모니터를 지원하는 VGA 케이블

2. HDMI to VGA 디스플레이 테스트는 다음과 같습니다.

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

HDMI를 VGA 디스플레이에 사용하는 경우 ArmSoM-Sige 제품 및 Linux 시스템에는 구성이 필요하지 않습니다. 개발 보드의 HDMI 포트가 정상적으로 표시될 수 있습니다. 따라서 테스트 결과 문제가 나타나면 HDMI-VGA 변환기, VGA 케이블 및 모니터에 문제가 있는지 확인하십시오.

:::

#### 3.6 USB {#36-usb}

|  모델  |Sige6 |
| ----- |  ----- | 
| USB   | 1* C형 3.0, 1x USB3.0, 3x USB2.0 |

:::info

USB 포트를 사용하면 USB 허브를 연결하여 USB 포트 수를 확장할 수 있습니다.

:::

##### 테스트를 위해 USB 마우스 또는 키보드를 연결하세요. {#connect-a-usb-mouse-or-keyboard-for-testing}
1. USB 인터페이스가 있는 키보드를 ArmSoM-Sige 제품의 USB 포트에 삽입하세요.
2. ArmSoM-Sige 제품을 HDMI 모니터에 연결
3. 마우스나 키보드가 제대로 작동한다면 운영 체제는 USB 포트가 제대로 작동하고 있다는 의미입니다(마우스는 데스크톱 시스템에서만 사용할 수 있습니다).

:::tip

참고: 마우스나 키보드를 연결할 때는 USB 2.0 포트만 허용됩니다. USB 3.0 포트는 허용되지 않습니다.

:::

##### USB 저장 장치를 연결하여 테스트 {#testing-by-connecting-usb-storage-devices}
1. 먼저 USB 드라이브 또는 USB 외장하드를 ArmSoM-Sige 제품의 USB 포트에 삽입하세요.
2. 다음 명령을 실행하여 sdX 출력이 표시되면 USB 드라이브가 성공적으로 인식되었음을 의미합니다.
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. mount 명령을 사용하여 USB 드라이브를 /mnt에 마운트하면 USB 드라이브에 있는 파일을 볼 수 있습니다.

```bash
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. 마운트 후 df -h 명령을 사용하여 USB 드라이브의 용량 사용량 및 마운트 지점을 확인할 수 있습니다.

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /mnt
```

#### 3.7 M.2 키M {#37-m2-key-m}

ArmSoM-Sige6는 M.2 키 M 커넥터를 제공합니다.

- 제품 뒷면에는 M.2 Key M 커넥터가 있습니다. 보드에는 표준 M.2 2280 장착 구멍이 있어 M.2 2280 NVMe SSD를 배치할 수 있습니다.  
  **<font color='red'>참고: 이 M.2 인터페이스는 M.2 SATA SSD를 지원하지 않습니다.</font>**

lsblk를 사용하여 하드 드라이브 장치를 확인할 수 있습니다. 아래 나열된 정보에서 nvme0n1은 NVMe 디스크입니다.
```bash
armsom@armsom:~$ lsblk
NAME        MAJ:MIN RM  SIZE RO TYPE MOUNTPOINT
mtdblock0    31:0    0   16M  0 disk
mmcblk1     179:0    0 29.1G  0 disk
├─mmcblk1p1 179:1    0   32M  0 part
├─mmcblk1p2 179:2    0   16M  0 part
├─mmcblk1p3 179:3    0   96M  0 part
├─mmcblk1p4 179:4    0  7.3G  0 part /
├─mmcblk1p5 179:5    0   16M  0 part
└─mmcblk1p6 179:6    0 21.7G  0 part
nvme0n1     259:0    0 13.4G  0 disk
```
NVMe 디스크를 빈 디렉토리에 마운트해 볼 수 있습니다.
```bash
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```
마운트가 작동하지 않으면 NVMe 드라이브가 완전히 비어 있고(파티션 테이블 없음) 파일 시스템이 없기 때문일 수 있습니다. 다음 명령을 실행하여 드라이브를 ext4 파일 시스템으로 포맷한 후 다시 마운트해 보세요.

```bash
armsom@armsom:~$ sudo mkfs.ext4 /dev/nvme0n1
```

#### 3.8 오디오 {#38-audio}

시스템의 사운드 카드를 확인하십시오.

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: allwinnerac101b [allwinner-ac101b], device 0: sunxi-snd-plat-i2s-ac101b-codec sunxi-ac101b.7-003e-0 []
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 1: allwinnerhdmi [allwinner-hdmi], device 0: sunxi-snd-plat-i2s-sunxi-snd-codec-hdmi soc@3000000:hdmi_codec- []
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```
:::tip

기본적으로 온보드 마이크 녹음이 활성화되고 헤드폰 마이크는 꺼지며 온보드 스피커와 이어피스는 모두 켜집니다.

:::

온보드 마이크를 사용하여 녹음하고 다음 명령을 실행하십시오.

```bash
armsom@armsom:~$ arecord -D hw:0,0 -f S16_LE -r 44100 -c 2 -d 10 /tmp/test_mic1.wav
```

헤드폰 마이크로 녹음하는 경우 먼저 온보드 마이크를 끈 다음 헤드폰 마이크를 켜고 명령을 따르십시오.
```bash
armsom@armsom:~$ amixer -c 0 cset name='MIC1 Switch' off  //The onboard microphone is mic1
armsom@armsom:~$ amixer -c 0 cset name='MIC4 Switch' on  //The headset microphone is mic4
```
헤드셋 마이크를 켠 후 테스트를 위해 다음 명령을 수행할 수 있습니다(위 녹음 명령과 동일).
```bash
armsom@armsom:~$ arecord -D hw:0,0 -f S16_LE -r 44100 -c 2 -d 10 /tmp/test_mic2.wav
```
오디오 파일 재생

```bash
armsom@armsom:~$ aplay -D hw:0,0 /tmp/test_mic1.wav (Playing the audio recorded with the headphones is replaced with test_mic2.wav)
```

#### 3.9 팬 {#39-fan}

Sige 제품은 5V 팬이 장착되어 있으며 0.8mm 커넥터를 사용합니다.

팬 속도를 설정하려면 echo 명령을 사용하십시오. PWM 제어 범위는 일반적으로 0~255(0 = 정지, 255 = 최고 속도)입니다.
- 시스템에는 온도 제어 기능이 있으므로 팬을 켤 때 특정 온도에 도달하면 자동으로 작동이 중지됩니다. 따라서 다음 테스트 중에는 먼저 온도 제어를 끄고 다음 명령을 실행할 수 있습니다.

```bash
armsom@armsom:~$ cat /sys/class/thermal/thermal_zone0/mode
enabled
armsom@armsom:~$ cat /sys/class/thermal/thermal_zone1/mode
enabled
armsom@armsom:~$ echo disabled | sudo tee /sys/class/thermal/thermal_zone0/mode > /dev/null
armsom@armsom:~$ echo disabled | sudo tee /sys/class/thermal/thermal_zone1/mode > /dev/null
```

- 전원을 끈 후 다음 단계에 따라 팬 속도를 조정할 수 있습니다.
```bash
// Check current speed 
armsom@armsom:~$ cat /sys/class/hwmon/hwmon0/pwm1

//Set the fan to full speed
armsom@armsom:~$ echo 255 | sudo tee /sys/class/hwmon/hwmon0/pwm1 > /dev/null

//Turn off the fan
armsom@armsom:~$ echo 0 | sudo tee /sys/class/hwmon/hwmon0/pwm1 > /dev/null

```

#### 3.10 40 비밀번호 {#310-40-pin}

Sige6는 시중에 나와 있는 대부분의 센서 애플리케이션과 호환되는 40핀 GPIO 소켓을 제공합니다.

##### 배선-암비안 방식 {#wiring-armbian-method}

WiringOP 코드를 개발 보드에 다운로드하세요. [배선-암비안](https://github.com/ArmSoM/wiring-armbian)

- wiringOP 코드를 다운로드한 후 먼저 컴파일하고 설치한 후 다음 명령을 실행합니다.
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ sudo ./build clean
armsom@armsom:~$ sudo ./build
```

- 컴파일 후 test gpio readall 명령의 출력은 다음과 같습니다.
```bash
 armsom@armsom:~$ sudo gpio readall
 +------+-----+--------+--------+---+   ARMSOM-SIGE6   +---+--------+--------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |  313 |   0 |    SDA.4 |    OFF | 0 |  3 || 4  |   |        | 5V       |     |      |
 |  312 |   1 |    SCL.4 |    OFF | 0 |  5 || 6  |   |        | GND      |     |      |
 |  356 |   2 |   PWM0-2 |    OFF | 0 |  7 || 8  | 0 | OFF    | TXD.1    | 3   | 354  |
 |      |     |      GND |        |   |  9 || 10 | 0 | OFF    | RXD.1    | 4   | 355  |
 |  357 |   5 |   PWM0-3 |    OFF | 0 | 11 || 12 | 0 | OFF    | PK0      | 6   | 320  |
 |  358 |   7 |   PWM0-4 |    OFF | 0 | 13 || 14 |   |        | GND      |     |      |
 |  359 |   8 |   PWM0-5 |    OFF | 0 | 15 || 16 | 0 | ALT7   | TXD.2    | 9   | 32   |
 |      |     |     3.3V |        |   | 17 || 18 | 0 | ALT7   | TXD.2    | 10  | 33   |
 |  108 |  11 |   MOSI.1 |    OFF | 0 | 19 || 20 |   |        | GND      |     |      |
 |  109 |  12 |   MISO.1 |    OFF | 0 | 21 || 22 | 0 | OFF    | PK6      | 13  | 326  |
 |  107 |  14 |   SCLK.1 |    OFF | 0 | 23 || 24 | 0 | OFF    | PD10     | 15  | 106  |
 |      |     |      GND |        |   | 25 || 26 | 0 | OFF    | PD15     | 16  | 111  |
 |  315 |  17 |    SDA.5 |    OFF | 0 | 27 || 28 | 0 | OFF    | SCL.5    | 18  | 314  |
 |  362 |  19 |   PWM0-8 |    OFF | 0 | 29 || 30 |   |        | GND      |     |      |
 |  321 |  20 |      PK1 |    OFF | 0 | 31 || 32 | 0 | OFF    | PWM0-7   | 21  | 361  |
 |  360 |  22 |   PWM0-6 |    OFF | 0 | 33 || 34 |   |        | GND      |     |      |
 |  322 |  23 |      PK2 |    OFF | 0 | 35 || 36 | 0 | OFF    | PD14     | 24  | 110  |
 |  325 |  25 |      PK5 |    OFF | 0 | 37 || 38 | 0 | OFF    | PK4      | 26  | 324  |
 |      |     |      GND |        |   | 39 || 40 | 0 | OFF    | Pk3      | 27  | 323  |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+--------+--------+---+  ARMSOM-SIGE6  +---+-------+---------+-----+------+
```

- GPIO 포트를 출력 모드로 설정합니다. 여기서 세 번째 매개변수에는 핀 입력에 해당하는 WPI 인덱스가 필요합니다.

```bash
armsom@armsom:~$ sudo gpio mode 1 out
```

- GPIO 포트 출력을 높은 레벨로 설정하세요. 설정 후 멀티미터를 사용하여 핀의 전압을 측정할 수 있습니다. 3.3V이면 상위레벨 설정이 성공한 것입니다.

```bash
armsom@armsom:~$ sudo gpio write 1 1
```

- GPIO 포트 출력을 Low로 설정하세요. 설정 후 멀티미터를 사용하여 핀의 전압을 측정할 수 있습니다. 0V이면 낮은 레벨이 성공적으로 설정되었음을 의미합니다.
```bash
armsom@armsom:~$ sudo gpio write 1 0
```

- 해당 핀의 현재 레벨 상태도 읽을 수 있습니다.
```bash
armsom@armsom:~$ sudo gpio read 1
0
```

- 다른 핀 설정도 비슷합니다. 핀의 일련번호와 일치하도록 wPi 일련번호를 변경하세요.

#### 3.11 RGB LED {#311-rgb-led}

Sige6에는 사용자 표시등(빨간색 표시등)과 전원 표시등(녹색 표시등)이 있습니다.

- 사용자 빨간불 
  기본적으로 이는 사용자가 제어할 수 있는 하트비트 램프입니다.

- 전원 표시기가 녹색입니다
  기본적으로 항상 켜져 있는 모드는 시스템이 정상적으로 실행되고 있음을 의미합니다.

사용자는 명령을 통해 제어할 수 있습니다.

```bash
armsom@armsom:~$ echo 0 | sudo tee /sys/class/leds/armsom:red:user/brightness > /dev/null  # (Close)
armsom@armsom:~$ echo 1 | sudo tee /sys/class/leds/armsom:red:user/brightness > /dev/null  # (Light up)
armsom@armsom:~$ echo heartbeat | sudo tee /sys/class/leds/armsom:red:user/trigger > /dev/null  # (heartbeat light)
```

#### 3.12 RTC {#312-rtc}

- Sige에는 RTC IC LK8563S가 장착되어 있습니다.
- 먼저 2핀 헤더를 사용하여 RTC 배터리를 삽입하여 RTC IC에 전원을 공급합니다.
- RTC 배터리를 RTC 커넥터에 유지하고 RTC LK8563S 장치가 생성되었는지 확인해야 합니다.

```bash
armsom@armsom:~$ sudo dmesg | grep rtc
[    3.247864] axp8191-rtcldo: supplied by regulator-dummy
[    9.306125] [drm] sunxi_de_bind crtc init for de 0 ok
[    9.306154] [drm] sunxi_de_bind crtc init for de 1 ok
[    9.972865] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_enable
[   15.562369] rtc-hym8563 14-0051: no valid clock/calendar values available
[   15.592873] rtc-hym8563 14-0051: registered as rtc0
[   15.623103] rtc-hym8563 14-0051: no valid clock/calendar values available
[   15.642351] rtc-hym8563 14-0051: hctosys: unable to read the hardware clock
[   27.269249] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_disable
[   27.298550] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_enable
[   27.778616] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_enable
[   28.317457] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_disable
[  266.074667] rtc-hym8563 14-0051: no valid clock/calendar values available
[  347.201648] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_disable
```

- rtc0을 찾은 후 다음 명령을 사용하여 시스템 시간을 설정하고 rtc0에 동기화합니다.

```bash
//Read the current time from the RTC chip; the first time you read it, there’s no clock
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
[  164.582991][ T2179] rtc-hym8563 14-0051: no valid clock/calendar values available
hwclock: ioctl(RTC_RD_TIME) to /dev/rtc0 to read the time failed: Invalid argument

//Check the system's current time
armsom@armsom:~$ date
Thu Jun 26 01:00:52 UTC 2025

//Set system time
armsom@armsom:~$ sudo date -s "2026-06-16 10:30:00"
Tue Jun 16 10:30:00 UTC 2026

//Write the system's current time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

//Then read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-06-16 10:31:02.465724+00:00
```

- RTC 배터리를 끄고 10분 이상 기다린 후 RTC 배터리를 삽입하고 Sige6를 시작하여 RTC 시간을 확인하세요.

```bash
//Because the RTC lost power and its data, using the hwclock command can't read the clock.
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
[  164.582991][ T2179] rtc-hym8563 14-0051: no valid clock/calendar values available
hwclock: ioctl(RTC_RD_TIME) to /dev/rtc0 to read the time failed: Invalid argument

//After resyncing the RTC with the system time, check the RTC clock again.
armsom@armsom:~$ date  //Check the current system clock
Thu Jun 26 00:52:28 UTC 2025
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0  # Write
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0  # Read the RTC clock
2025-06-26 00:52:45.272526+00:00
```

#### 3.13 MIPI-CSI {#313-mipi-csi}
MIPI-CSI 인터페이스는 0v13850을 지원합니다. [카메라 모듈1](./armsom-camera-module1) imx219 카메라
- 그림과 같이 카메라 모듈1을 개발 보드 뒷면의 MIPI-CSI1 인터페이스에 연결합니다.

![armsom-sige6-mipi1](/img/lm/armsom-sige6-mipi1.jpg)

<div className="armsom-image-caption">armsom-sige6-mipi1</div>


- 그림과 같이 IMX219 카메라를 개발 보드 전면의 MIPI-CSI0 인터페이스에 연결합니다.

![armsom-sige6-mipi0](/img/lm/armsom-sige6-mipi0.jpg)

<div className="armsom-image-caption">armsom-sige6-mipi0</div>


##### 3.13.1 ArmSoM 카메라 모듈1 사용 {#3131-using-the-armsom-camera-module1}

테스트 파일을 다운로드할 수 있습니다 csi_test_mplane `Cloud drive path:ArmSoM-Sige6 → software → Camera testing program` 실행을 위해 개발 보드에 푸시합니다.

```bash
armsom@armsom:~$ chmod +x csi_test_mplane
armsom@armsom:~$ ./csi_test_mplane 8 0 2112 1568 ./ 5 5
open /dev/video8 fd = 3
resolution got from sensor = 2112*1568 num_planes = 1
VIDIOC_STREAMON ok
file length = 6623232 0 0
file start = 0x7fb7f1f000 (nil) (nil)
file length = 6623232 0 0
file start = 0x7fb78ce000 (nil) (nil)
file length = 6623232 0 0
file start = 0x7fb727d000 (nil) (nil)
file length = 6623232 0 0
file start = 0x7fb6c2c000 (nil) (nil)
VIDIOC_STREAMOFF ok
mode 5 test done at the 0 time!!
time cost 0.339447(s)
```
위의 명령을 실행하면 일부 fb8이 표시되는 것을 볼 수 있습니다._y5_2112_1568_*.bin 파일이 현재 디렉터리에 생성되었습니다. 7yuv 소프트웨어를 사용하여 아래 그림과 같이 RAW 이미지를 보고 해당 매개변수를 선택할 수 있습니다.

![armsom-w3-imx415-camera](/img/lm/armsom-sige6-ov13850-camera.png)

<div className="armsom-image-caption">armsom-w3-imx415-카메라</div>

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### 3.13.2 IMX219 카메라 사용 {#3132--using-the-imx219-camera}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) 또는 [ArmSoM Camera Module 2](./armsom-camera-module2)를 사용할 수 있습니다. 두 모듈 모두 Sony IMX219 센서를 사용합니다.

테스트 방법은 위와 동일하며, 다음 명령어를 사용합니다.
```bash
armsom@armsom:~$ ./csi_test_mplane 0 0 1920 1080 ./ 5 5
```
위의 테스트를 완료한 후 카메라 노드를 확인할 수 있습니다.

<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/mpp/vi
*****************************************************
VIN hardware feature list:
mcsi 3, ncsi 2, parser 3, isp 1, vipp 4, dma 6
CSI_VERSION: CSI300_500, ISP_VERSION: ISP602_100
CSI_CLK: 324000000, ISP_CLK: 324000000
*****************************************************
vi0:
imx219 => mipi2 => csi2 => isp0 => vipp0
input => hoff: 0, voff: 0, w: 1920, h: 1080, fmt: RGGB10
output => width: 1920, height: 1080, fmt: RAW10
interface: MIPI, isp_mode: NORMAL, hflip: 0, vflip: 0
prs_in => x: 1920, y: 1080, hb: 2738, hs: 3407
bkuf => cnt: 5 size: 4177920 rest: 5, work_mode: online
frame => cnt: 21, lost_cnt: 0, error_cnt: 0
internal => avg: 33(ms), max: 33(ms), min: 33(ms)
CSI Bandwidth: 0
*****************************************************
vi8:
ov13850_mipi => mipi1 => csi1 => isp0 => vipp8
input => hoff: 0, voff: 0, w: 2112, h: 1568, fmt: BGGR10
output => width: 2112, height: 1568, fmt: RAW10
interface: MIPI, isp_mode: NORMAL, hflip: 0, vflip: 0
prs_in => x: 2112, y: 1568, hb: 3811, hs: 2667
bkuf => cnt: 5 size: 6623232 rest: 4, work_mode: online
frame => cnt: 6, lost_cnt: 0, error_cnt: 0
internal => avg: 33(ms), max: 33(ms), min: 33(ms)
CSI Bandwidth: 0
*****************************************************
```

</details>


#### 3.14 MIPI DSI {#314-mipi-dsi}

Sige6의 J15는 하나의 4레인 DSI0 링크를 노출합니다. A733 데이터시트 V1.01는 DSC 없이 최대 1920×1200@60fps 또는 DSC가 있는 2000×1200@120fps까지 지정합니다(DSC 1.1는 DSI0에서만 지원됨). 사용 가능한 모드는 패널, 드라이버 및 타이밍 구성에 따라 다릅니다. HDMI 4K@60Hz 사양은 이 커넥터에 적용되지 않습니다.

1. 아래 그림과 같이 리본 케이블을 연결하세요.

![Sige6 connected to a 10-inch display](/img/general-tutorial/display-10-hd-sige6.png)

<div className="armsom-image-caption">Sige6가 10인치 디스플레이에 연결됨</div>


2. 기본적으로 시스템에서는 MIPI-DSI 화면이 꺼집니다. 이 기능을 켜려면 SDK로 이동하여 장치 트리에서 해당 노드를 열어야 합니다.

#### 3.15 CPU/GPU/NPU/DDR {#315-cpugpunpuddr}

다음은 ArmSoM-Sige6에 대한 CPU, GPU, NPU, DDR, 주파수 고정 및 성능 모드 설정 방법입니다.

##### 고정 주파수 {#fixed-frequency}
###### CPU 주파수 변경 {#change-cpu-frequency}
ArmSoM-Sige6 CPU는 6 A55 + 2 A76 CPU로 구성되며, 3 그룹으로 나누어 별도로 관리됩니다. 노드는 다음과 같습니다.

```bash
armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy0:(Corresponding to 6 A55: CPU0-5)
affected_cpus                  scaling_cur_freq
cpuinfo_cur_freq               scaling_driver
cpuinfo_max_freq               scaling_governor
cpuinfo_min_freq               scaling_max_freq
cpuinfo_transition_latency     scaling_min_freq
related_cpus                   scaling_setspeed
scaling_available_frequencies  stats
scaling_available_governors

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy6:(Corresponding to 2 A76: CPU6-7)
affected_cpus                  scaling_cur_freq
cpuinfo_cur_freq               scaling_driver
cpuinfo_max_freq               scaling_governor
cpuinfo_min_freq               scaling_max_freq
cpuinfo_transition_latency     scaling_min_freq
related_cpus                   scaling_setspeed
scaling_available_frequencies  stats
scaling_available_governors


armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies //Get the current CPU-supported frequency points
416000 780000 1014000 1196000 1404000 1508000 1612000 1716000 1794000 1898000 1950000 2002000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors // Get the CPU running mode
conservative ondemand userspace powersave performance schedutil 
```

기본값은 자동 빈도 모드입니다: schedutil(복원하려면 이 모드로 설정하면 됩니다)

###### 수동 빈도 설정 {#set-manual-frequency}
```bash
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq
416000   //Check current frequency
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 1612000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set the frequency to 1612000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq  # Check if it's set up successfully
1612000
#
```
다른 두 개의 CPU 세트도 비슷한 방식으로 설정되며 해당 노드를 작동하면 됩니다.

###### GPU 주파수 변경 {#change-gpu-frequency}
###### GPU 노드 경로 {#gpu-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/1800000.gpu
available_frequencies  max_freq               subsystem
available_governors    min_freq               target_freq
cur_freq               name                   timer
device                 polling_interval       trans_stat
governor               power                  uevent
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/available_frequencies // Get GPU-supported frequency bands
400000000 600000000 800000000 1008000000  
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/available_governors // Get the GPU running mode
sunxi_actmon userspace performance simple_ondemand
```
기본값은 자동 주파수 변환 모드입니다: simple_ondemand (복원하려면 이 모드로 설정하면 됩니다).

###### 수동 빈도 설정 {#set-manual-frequency-1}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/cur_freq //Check current frequency
400000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/1800000.gpu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/1800000.gpu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/cur_freq  // Check if it's set up successfully
600000000
```
  **<font color='red'>참고: GPU 주파수를 설정할 때 터치스크린을 계속 클릭하거나 밀어야 합니다(GPU를 새로 고치려면).</font>**

###### DDR 주파수 변경 {#change-ddr-frequency}
###### DDR 노드 경로 {#ddr-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/a020000.dmcfreq/
available_frequencies  max_freq               target_freq
available_governors    min_freq               trans_stat
cur_freq               name                   uevent
device                 power
governor               subsystem
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/available_frequencies // Get DDR-supported frequency points
400000000 800000000 1200000000 2400000000
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/available_governors // Get the DDR operating mode
sunxi_actmon userspace performance simple_ondemand
```
기본값은 자동 주파수 모드: 성능입니다(복원하려면 이 모드로 설정하면 됩니다).

###### 수동 빈도 설정  {#set-manual-frequency-2}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/cur_freq // Check current frequency
2400000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/a020000.dmcfreq/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 1200000000 | sudo tee /sys/class/devfreq/a020000.dmcfreq/userspace/set_freq > /dev/null  # Set the frequency to 1200000000
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/cur_freq   // Check if the setup was successful
1200000000
```

###### NPU 주파수 변경 {#change-npu-frequency}
###### NPU의 노드 경로 {#npus-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/3600000.npu/
available_frequencies  max_freq               target_freq
available_governors    min_freq               trans_stat
cur_freq               name                   uevent
device                 power
governor               subsystem
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/available_frequencies     // Get the frequency bands supported by the NPU
492000000 852000000 1008000000
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/available_governors // Get the mode in which the NPU is running
sunxi_actmon userspace performance simple_ondemand
```
기본값은 자동 주파수 모드: 성능입니다(복원하려면 이 모드로 설정하면 됩니다).

###### 수동 빈도 설정  {#set-manual-frequency-3}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/cur_freq //Check current NPU frequency
1008000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/3600000.npu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ sudo mount -t debugfs none /sys/kernel/debug
armsom@armsom:~$ echo 852000000 | sudo tee /sys/kernel/debug/viplite/clk_freq > /dev/null  # Set the frequency to 852000000
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/cur_freq  // Check if the setup was successful
852000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load  # Check the NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

##### 성능 모드 {#performance-mode}

```bash
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy0/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/1800000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/a020000.dmcfreq/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/3600000.npu/governor > /dev/null
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 제품 인증서 {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

## 공급 명세서 {#supply-statement}

ArmSoM~Sige6은 적어도 1월 2036까지 생산됩니다.

## 샘플 구매  {#purchase-samples}
ArmSoM 온라인 상점: 
ArmSoM Aliexpress 온라인 상점: 

ArmSoM 타오바오 상점: https://item.taobao.com/item.htm?id=1091107450553

OEM&ODM, 연락주세요: sales@armsom.org

## 다른 사람들은 Sige6에 대해 어떻게 말합니까? {#what-do-others-say-about-the-sige6}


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

효과적인 냉각 조치가 없으면 메인 칩의 표면 온도가 60도를 초과할 수 있습니다. 장치를 취급할 때 화상을 방지하기 위해 SoC 및 주변 전력 인덕터에 직접 닿지 않도록 하십시오. 과열로 이어질 수 있는 국부적인 열 축적을 방지하기 위해 작동 중에 환경의 환기가 잘 되는지 확인하십시오. 또한 직사광선이 닿는 곳에 장치를 두지 마십시오. 참조 [Sige6 ArmSoM 능동 냉각 키트의 변형](./sige-active-cooling-kit#sige6) 일치하는 장착 지점, 사진 및 설치 지침을 확인하세요.

:::
