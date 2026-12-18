---
title: "ArmSoM AIM5 | RK3576 컴퓨팅 모듈 문서"
description: "ArmSoM-AIM5 Rockchip RK3576 2세대 8nm 고성능 AIOT 플랫폼 프로세서 채택"
keywords: [armsom, armsom-aim5, RK3576  Development Boards, RK3576 Core borad, rockchip]
sidebar_label: "AIM5"
sidebar_position: 3
slug: /armsom-aim5
image: /img/aim/aim5.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-aim5" className="armsom-section-anchor" />

<ProductIntro model="aim5" title="제품소개: AIM5" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## 개요 {#overview}
ArmSoM-AIM5는 Rockchip RK3576 2세대 8nm 고성능 AIOT 플랫폼 프로세서를 채택하고 4 Cortex-A72 및 4 Cortex-A53 및 독립 NEON 공동 프로세서를 통합합니다. 여러 개의 강력한 임베디드 하드웨어 엔진이 내장되어 고급 애플리케이션에 탁월한 성능을 제공하고 4K@120fps H.265, VP9, ​​AVS2 및 AV1 디코더를 지원하고 4k@60fps H.264 디코더를 지원합니다. 또한 4K@60fps H.264 및 H.265 인코더 지원, 내장 3D GPU, OpenGL ES1.1/2.0/3.2, OpenCL 2.0 및 Vulkan과 완벽하게 호환됩니다. 1.1.

ARM PC, 엣지 컴퓨팅, 개인용 모바일 인터넷 기기 및 기타 멀티미디어 제품에 적용 가능합니다.
![ArmSoM-AIM5](/img/aim/aim5.jpg)

<div className="armsom-image-caption">ArmSoM-AIM5</div>


### 주요 매개변수 {#key-parameters}

- SOC: Rockchip RK3576
- CPU: 쿼드 코어 Cortex-A72 @ 2.2GHz 및 쿼드 코어 Cortex-A53 @ 1.8GHz 및 별도의 NEON 보조 프로세서가 통합되어 있습니다.
- GPU: ARM 말리 G52 MC3 GPU.
- NPU: 최대 6TOP(INT8)의 컴퓨팅 성능으로 INT4/INT8/INT16의 혼합 작업을 지원합니다.
- VPU/코덱:
  - 하드 디코딩: H.264, H.265, VP9, AV1, AVS2 등을 지원합니다. 8K@30fps 또는 4K@120fps 최고 품질의 JPEG 디코더 4K@60fps
  - 하드 코딩: H.264 및 H.265을 지원하며 JPEG가 가장 높은 4K@60fps입니다.
- RAM: 8/16GB 32비트 LPDDR5, RK3576는 최대 16GB까지 지원합니다.
- 플래시: 32/64/128GB eMMC.
- **모듈 입력 전압**: 4.0V 권장, 5.5V 초과 금지. 피크 입력 전류: 3A.
- 작동 온도 : 0℃ ~ 80℃
- 운영 체제
  - Rockchip 공식 지원：Android 14，Debian12，Buildroot
  - 제3자 지원：Armbian
- 크기：69.6 mm x 45 mm

### 모듈 전원 공급 안내 {#module-power-supply}

| 항목 | 안내 |
| --- | --- |
| 권장 공급 전압 | 4.0V DC |
| 입력 전압 상한 | 5.5V: 초과하면 안 되는 상한이며 권장 동작 전압이 아닙니다 |
| 피크 입력 전류 | 모듈 입력 측 3A (캐리어 보드 및 주변 장치 제외) |

**모듈에 5V를 직접 공급해도 되나요?**

5V를 기본값으로 사용하기보다 안정화된 4.0V를 설계 목표로 권장합니다. PMIC 입력 전압은 5.5V를 초과하면 안 됩니다. DC-DC 출력 오차, 기동 오버슈트, 부하 변동에 따른 순간 과전압이 상한을 넘으면 PMIC가 손상될 수 있습니다. 공칭 전압만으로 판단하지 말고 전압 여유를 확보하세요.

전원은 모듈의 피크 입력 전류 3A를 공급할 수 있어야 하며 캐리어, 주변 장치 및 부하 과도응답에 대한 여유를 별도로 확보해야 합니다. 모듈 입력에서 전압, 리플, 기동 및 부하 전환 오버슈트를 확인하세요. 이 값은 모듈 입력에만 적용됩니다. 캐리어 DC 잭, USB 및 주변 장치는 각각의 사양을 따르며, 12V 같은 캐리어 입력을 모듈 전원 핀에 직접 연결하지 마세요.


<span id="doc-section-2" className="armsom-section-anchor" />

## 시작하기 {#getting-started}

<a href="#aim-io-user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>AIM5 사용자 매뉴얼</h2>
            <p>AI 모듈 사용을 시작하는 방법</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## 하드웨어 {#hardware}

### 하드웨어 인터페이스 {#hardware-interface}

![ArmSoM-AIM5-front & back](/img/aim/armsom-aim5-front&back.png)

<div className="armsom-image-caption">ArmSoM-AIM5-앞 &amp; 뒤</div>


:::tip

AIM5의 모든 핀은 동일한 크기의 NVIDIA Jetson TX2 및 NVIDIA Jetson Nano와 호환됩니다.

:::

### 제품 구성도 {#product-diagram}


**USB 토폴로지:** 모듈 커넥터 표의 USBHUB_HOST1–4은 4개의 독립적인 SoC 컨트롤러가 아닌 모듈 허브의 다운스트림 포트입니다. AIM-IO V1.1에는 RTS5411S 허브도 있습니다. USB-A 포트는 업스트림 대역폭을 공유합니다. USB3, PCIe 및 SATA 동시 작동은 모듈 PHY 다중화 및 시스템 이미지에 따라 달라집니다.

### 하드웨어 사양 {#hardware-specifications}
<details>
    <summary>
        AIM5 하드웨어 사양
    </summary>

<table>
    <thead>
        <tr>
            <th>카테고리</th>
            <th>기능</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>디스플레이</th>
            <th><li>1x DP 인터페이스</li><li>1x HDMI/eDP 콤보 인터페이스</li> <li>2레인 MIPI DSI 포트 </li></th>
        </tr>
        <tr>
            <th>카메라</th>
            <th><li>1x 4-lane + 4x 2-lane MIPI CSI 인터페이스, 라인당 최대 2.5Gbps</li></th>
        </tr>
        <tr>
            <th>네트워크</th>
            <th>
              <li>1 GMAC, RGMII / RMII 인터페이스 포함</li>
              <li>10/100/1000Mbps 데이터 전송 속도 지원</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>2 선택 가능 PCIe 2.1 ×1 인터페이스, 각각 최대 5 Gbps; 단일 ×2 링크가 아닙니다. PCIe/SATA/PHY를 공유하는 USB3 기능은 상호 배타적입니다.</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (1세대)</li><li>3x USB 2.0</li></th>
        </tr>
         <tr>
            <th rowspan="3">기타</th>
            <th ><li>UART 디버그 x1, UART+흐름 제어 x2</li><li>SPI x2</li><li>I2C 1.8V x1，I2C 3.3V x3</li><li>1개 가능</li><li>I2S x2</li><li>SD 4.0, SDHOST 4.0 및 SDIO 3.0</li><li>PWM x4, 다중 GPIO</li></th>
        </tr>
    </tbody>
</table>

</details>

### 경쟁사 사양 비교 {#competitor-specifications-comparison}

<details>
    <summary>
        AIM5 하드웨어 사양
    </summary>

| 사양                        | ArmSoM-AIM5               | Jetson 나노(NVIDIA)                |
|--------------------------------------|-----------------------------------|--------------------------------|
| CPU  |<div className='armsom-color'>쿼드코어 ARM®Cortex®-A72 + 쿼드코어 ARM®Cortex®-A53</div> | 쿼드 코어 ARM® Cortex®-A57 MPCore 프로세서  | 
| GPU        |  ARM 말리 G52 MC3 GPU  |128 코어 Maxwell GPU  |
| NPU | 6TOPs（INT8） | - |
| 메모리           |8/16GB 32비트 LPDDR4x, 2112Mhz   | 4GB 64비트 LPDDR4, 1600MHz                                   | 
| 저장          |  microSD 카드, 32/64/128GB eMMC 5.1 플래시 저장 장치 | microSD 카드, 16GB eMMC 5.1 플래시 저장 장치                    |
| 비디오 인코딩   | <div className='armsom-color'>H.264 및 H.265을 지원하며 JPEG가 가장 높음 4K@60fps</div>| 250 MP/초, 1x 4K@30 (HEVC), 2x 1080p@60 (HEVC), 4x 1080p@30 (HEVC) | 
| 비디오 디코딩   | <div className='armsom-color'>8K@30fps 또는 4K@120fps H.264, H.265, VP9, AV1 및 AVS2, 최대 4K JPEG</div> | 500 MP/초, 1x 4K@60(HEVC), 2x 4K@30(HEVC), 4x 1080p@60(HEVC), 8x 1080p@30(HEVC) |
| USB 포트        | 1 USB 3.0,  3 USB 2.0       | 1 USB 3.0, 3 USB 2.0                                         | 
| 이더넷         | 1 10/100/1000 BASE-T   | 1 10/100/1000 BASE-T                                         | 
| CSI 인터페이스   |1x 4-레인 + 4x 2-레인 MIPI CSI 인터페이스, 라인당 최대 2.5Gbps, 라인당 최대 2.5Gbps| 12 채널(3x4 또는 4x2) MIPI CSI-2 D-PHY 1.1(18 Gbps)      |
| I/O               |3 UARTs, 2 SPIs, 2 I2S, 4 I2Cs, 다중 GPIOs               | 3 UARTs, 2SPIs, 2 I2S, 4 I2Cs, 다중 GPIOs  | 
| PCIE             |<div className='armsom-color'>2 × PCIe 2.1 ×1 (먹스)</div>| 1 1/2/4레인 PCIE2.0 |
| HDMI 출력      |<div className='armsom-color'>1 HDMI OUT2.1 / 1 eDP 1.3 </div>| 1 HDMI 2.0                                                   |
| DP 인터페이스     | 1 DP1.4a | 1 DP1.2                                                      |
| eDP/DP 인터페이스 | <div className='armsom-color'>1 eDP 1.3 / 1 HDMI OUT2.1</div>| 1 eDP 1.4 / 1 DP                                             |
| DSI 인터페이스    | 1 DSI (1 x2) 2 동기화|1 DSI (1 x2) 2 동기화                                          | 
| OS 지원       | <div className='armsom-color'>지원 Debian，Ubuntu，Armbian</div>  | NVIDIA JetPack 소프트웨어 제품군                                | 
| 크기             | 69.6 mm x 45 mm  | 69.6 mm x 45 mm                                              | 
| 폼 팩터      | 260핀 엣지 커넥터                                       | 260핀 엣지 커넥터     |

</details>

### 기능 인터페이스 정의 {#function-interface-definition}

<details>
    <summary>
       40-핀
    </summary>
AIM5는 AIM7과 동일한 AIM-IO 캐리어를 사용합니다. 이 표는 AIM-IO V1.1의 J41을 AIM5의 RK3576 GPIOs에 매핑합니다. AIM7/RK3588 GPIO 번호를 사용하지 마세요. 숫자는 뱅크 × 32 + 그룹 × 8 + 오프셋을 사용합니다. 장치 트리에서 다중화기 기능을 선택하십시오. 레벨 시프터를 통해 라우팅되는 신호도 반송파 회로에 의해 제한됩니다.

<div className='gpio_style'>

| GPIO 숫자 | 기능 | 핀 | 핀 | 기능 | GPIO 숫자 |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
|  | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V |  |
| 23 | SAI0_LRCK_M1/I2C3_SDA_M1/SPI0_CLK_M0/GPIO0_C7_d | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V |  |
| 22 | SAI0_SCLK_M1/I2C3_SCL_M1/SPI0_CSN0_M0/GPIO0_C6_d | <div className='green'>5</div> | <div className='black'>6</div> | GND |  |
| 60 | UART10_RTSN_M1/I2C5_SCL_M1/GPIO1_D4_d | <div className='green'>7</div> | <div className='green'>8</div> | UART5_TX_M0/SPI3_MISO_M1/I2C3_SDA_M2/GPIO3_D5_d | 125 |
|  | GND | <div className='black'>9</div> | <div className='green'>10</div> | UART5_RX_M0/SPI3_CLK_M1/I2C3_SCL_M2/GPIO3_D4_d | 124 |
| 127 | UART5_RTSN_M0/SPI3_CSN1_M1/PWM2_CH7_M3/GPIO3_D7_d | <div className='green'>11</div> | <div className='green'>12</div> | SAI2_SCLK_M0/UART10_RX_M1/I3C0_SDA_PU_M1/GPIO1_D1_d | 57 |
| 75 | UART1_RTSN_M1/SPI4_CLK_M3/GPIO2_B3_d | <div className='green'>13</div> | <div className='black'>14</div> | GND |  |
| 49 | SAI3_MCLK_M1/UART3_RX_M2/GPIO1_C1_d | <div className='green'>15</div> | <div className='green'>16</div> | UART8_TX_M1/SPI4_CSN1_M3/I2C4_SCL_M2/GPIO2_A6_d | 70 |
|  | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | UART1_CTSN_M1/SPI4_CSN0_M3/GPIO2_B2_d | 74 |
| 82 | UART11_CTSN_M1/SPI1_MOSI_M1/PWM1_CH2_M2/GPIO2_C2_d | <div className='green'>19</div> | <div className='black'>20</div> | GND |  |
| 83 | UART11_RTSN_M1/SPI1_MISO_M1/PWM0_CH0_M2/GPIO2_C3_d | <div className='green'>21</div> | <div className='green'>22</div> | UART7_RTSN_M0/SPI4_MISO_M3/GPIO2_B5_d | 77 |
| 85 | UART11_RX_M1/SPI1_CLK_M1/PWM1_CH4_M2/GPIO2_C5_d | <div className='green'>23</div> | <div className='green'>24</div> | UART11_TX_M1/SPI1_CSN0_M1/PWM1_CH3_M2/GPIO2_C4_d | 84 |
|  | GND | <div className='black'>25</div> | <div className='green'>26</div> | UART9_TX_M0/SPI1_CSN1_M1/PWM1_CH1_M2/GPIO2_C1_d | 81 |
| 16 | I2C2_SDA_M0/UART1_RX_M0/PWM1_CH3_M0/GPIO0_C0_d | <div className='green'>27</div> | <div className='green'>28</div> | I2C2_SCL_M0/UART1_TX_M0/PWM1_CH4_M0/GPIO0_B7_d | 15 |
| 98 | UART3_CTSN_M0/SPI3_MISO_M0/CAN1_TX_M3/GPIO3_A2_d | <div className='green'>29</div> | <div className='black'>30</div> | GND |  |
| 0 | GPIO0_A0_d | <div className='green'>31</div> | <div className='green'>32</div> | UART6_RX_M1/I3C1_SDA_M0/PWM2_CH3_M2/GPIO2_D3_d | 91 |
| 95 | UART9_CTSN_M0/SPI3_CSN1_M0/PWM2_CH7_M2/GPIO2_D7_d | <div className='green'>33</div> | <div className='black'>34</div> | GND |  |
| 58 | SAI2_LRCK_M0/I3C0_SCL_M1/PWM1_CH3_M1/GPIO1_D2_d | <div className='green'>35</div> | <div className='green'>36</div> | UART5_CTSN_M0/SPI3_MOSI_M1/PWM2_CH6_M3/GPIO3_D6_d | 126 |
| 76 | UART7_CTSN_M0/SPI4_MOSI_M3/GPIO2_B4_d | <div className='green'>37</div> | <div className='green'>38</div> | SAI2_SDI_M0/I3C0_SDA_M1/PWM1_CH4_M1/GPIO1_D3_d | 59 |
|  | GND | <div className='black'>39</div> | <div className='green'>40</div> | SAI2_SDO_M0/UART10_TX_M1/GPIO1_D0_d | 56 |
</div>
</details>

<details>
    <summary>
        핀 정의
    </summary>

:::caution

AIM5 V1.0 회로도에서 DP 네트 라벨과 커넥터 기능 이름은 핀 41/47/53/59의 극성에 따라 일치하지 않습니다. 테이블에는 추적성을 위해 원래 순 라벨이 유지됩니다. 원본 CAD 넷리스트를 확인하지 않고 이러한 DP 라벨을 PCB 라우팅 참조로 사용하지 마십시오. 이는 AIM-IO 캐리어의 확인된 사용과는 별개입니다.

:::

|ArmSoM-AIM5 기능 |	핀번호	|핀번호|	ArmSoM-AIM5 기능|
|------------------|-------------------------|-------------------------|-------------------------|
|GND_1|	1|	2|	GND_2|
|MIPI_DPHY_CSI3_RX_D0N|	3|	4|	MIPI_DPHY_CSI1_RX_D0N|
|MIPI_DPHY_CSI3_RX_D0P|	5|	6|	MIPI_DPHY_CSI1_RX_D0P|
|GND_3|	7|	8|	GND_4|
|MIPI_DPHY_CSI3_RX_CLKN|	9|	10|	MIPI_DPHY_CSI1_RX_CLKN|
|MIPI_DPHY_CSI3_RX_CLKP|	11|	12|	MIPI_DPHY_CSI1_RX_CLKP|
|GND_5|	13|	14|	GND_6|
|MIPI_DPHY_CSI3_RX_D1N|	15|	16|	MIPI_DPHY_CSI1_RX_D1N|
|MIPI_DPHY_CSI3_RX_D1P|	17|	18|	MIPI_DPHY_CSI1_RX_D1P|
|GND_7|	19|	20|	GND_8|
|MIPI_DPHY_CSI3_RX_D2N|	21|	22|	MIPI_DPHY_CSI1_RX_D2N|
|MIPI_DPHY_CSI3_RX_D2P|	23|	24|	MIPI_DPHY_CSI1_RX_D2P|
|GND_9|	25|	26|	GND_10|
|MIPI_DPHY_CSI4_RX_CLKN|	27|	28|	MIPI_DPHY_CSI2_RX_CLKN|
|MIPI_DPHY_CSI4_RX_CLKP|	29|	30|	MIPI_DPHY_CSI2_RX_CLKP|
|GND_11|	31|	32|	GND_12|
|MIPI_DPHY_CSI3_RX_D3N|	33|	34|	MIPI_DPHY_CSI1_RX_D3N|
|MIPI_DPHY_CSI3_RX_D3P|	35|	36|	MIPI_DPHY_CSI1_RX_D3P|
|GND_13|	37|	38|	GND_14|
|DP_TX_D0N/USB3_OTG0_SSRX1N|	39|	40|	MIPI_DPHY_CSI1_RX_D2N|
|DP_TX_D0N/USB3_OTG0_SSRX1P|	41|	42|	MIPI_DPHY_CSI1_RX_D2P|
|GND_15|	43|	44|	GND_16|
|DP_TX_D1N/USB3_OTG0_SSTX1N|	45|	46|	MIPI_DPHY_CSI1_RX_D0N|
|DP_TX_D1N/USB3_OTG0_SSTX1P|	47|	48|	MIPI_DPHY_CSI1_RX_D0P|
|GND_17|	49|	50|	GND_18|
|DP_TX_D2N/USB3_OTG0_SSRX2N|	51|	52|	MIPI_DPHY_CSI0_RX_CLKN|
|DP_TX_D2N/USB3_OTG0_SSRX2P|	53|	54|	MIPI_DPHY_CSI0_RX_CLKP|
|GND_19|	55|	56|	GND_20|
|DP_TX_D3N/USB3_OTG0_SSTX2N|	57|	58|	MIPI_DPHY_CSI0_RX_D1N|
|DP_TX_D3N/USB3_OTG0_SSTX2P|	59|	60|	MIPI_DPHY_CSI0_RX_D1P|
|GND_21|61|	62|	GND_22|
|HDMI_TX_D2N/EDP_TX_D2N|	63|	64|	MIPI_DPHY_CSI0_RX_D3N|
|HDMI_TX_D2P/EDP_TX_D2P|	65|	66|	MIPI_DPHY_CSI0_RX_D3P|
|GND_23|	67|	68|	GND_24|
|HDMI_TX_D1N/EDP_TX_D1N|	69|	70|	DSI_D0_N|
|HDMI_TX_D1P/EDP_TX_D1P|	71|	72|	DSI_D0_P|
|GND_25|	73|	74|	GND_26|
|HDMI_TX_D0N/EDP_TX_D0N|	75|	76|	DSI_CLK_N|
|HDMI_TX_D0P/EDP_TX_D0P|	77|	78|	DSI_CLK_P|
|GND_27|	79|	80|	GND_28|
|HDMI_TX_D3N/EDP_TX_D3N|	81|	82|	DSI_D1_N|
|HDMI_TX_D3P/EDP_TX_D3P|	83|	84|	DSI_D1_P|
|GND_29|	85|	86|	GND_30|
|GPIO2_B0|	87|	88|	DP_HPDIN_M0|
|SPI1_MOSI_M1|	89|	90|	DP_TX_AUXN|
|SPI1_CLK_M1|	91|	92|	DP_TX_AUXP|
|SPI1_MISO_M1|	93|	94|	HDMI_TX_CEC_M0|
|SPI1_CSN0_M1|	95|	96|	HDMI_TX_HPDIN_M0|
|SPI1_CSN1_M1|	97|	98|	CON98|
|UART3_TX_M1|	99|	100|	CON100|
|UART3_RX_M1|	101|	102|	GND_31|
|UART3_RTSN_M1|	103|	104|	SPI4_MOSI_M3|
|UART3_CTSN_M1|	105|	106|	SPI4_CLK_M3|
|GND_32|	107|	108|	SPI4_MISO_M3|
|USB0_DM|	109|	110|	SPI4_CSN0_M3|
|USB0_DP|	111|	112|	SPI4_CSN1_M3|
|GND_33|	113|	114|	MIPI_DCPHY_CSI_CAM0_PDN_H|
|USBHUB_HOST1_DM|	115|	116|	MIPI_DCPHY_CSI_CAM0_CLKOUT|
|USBHUB_HOST1_DP|	117|	118|	GPIO3_A2/VI_CIF_CLKO|
|GND_34|	119|	120|	MIPI_DPHY_CSI_CAM1_PDN_H|
|USBHUB_HOST2_DM|	121|	122|	MIPI_DPHY_CSI_CAM1_CLKOUT|
|USBHUB_HOST2_DP|	123|	124|	GPIO4_A3/PCIE1_WAKEn_M2|
|GND_35|	125|	126|	GPIO0_A7/SDMMC0_DET_L|
|GPIO2_B1|	127|	128|	GPIO2_B6|
|GND_36|	129|	130|	GPIO2_B7|
|PCIE0_RXN/SATA0_RXN|	131|	132|	GND_37|
|PCIE0_RXP/SATA0_RXP|	133|	134|	PCIE0_TXN/SATA0_TXN|
|GND_38|	135|	136|	PCIE0_TXP/SATA0_TXP|
|USBHUB_HOST3_DM|	137|	138|	GND_39|
|USBHUB_HOST3_DP|	139|	140|	USBHUB_HOST4_DM|
|GND_40|	141|	142|	USBHUB_HOST4_DP|
|CAN1_RX_M1|	143|	144|	GND_41|
|CAN1_TX_M1|	145|	146|	GND_42|
|GND_43|	147|	148|	UART4_CTSN_M0|
|UART4_TX_M0|	149|	150|	UART4_RTSN_M0|
|UART4_RX_M0|	151|	152|	GND_44|
|GND_45|	153|	154|	UART8_CTSN_M0|
|UART8_TX_M0|	155|	156|	UART8_RTSN_M0|
|UART8_RX_M0|	157|	158|	GND_46|
|GND_47|	159|	160|	PCIE0_REFCLKN|
|USB3_HOST1_SSRXN|	161|	162|	PCIE0_REFCLKP|
|USB3_HOST1_SSRXP|	163|	164|	GND_48|
|GND_49|	165|	166|	USB3_HOST1_SSTXN|
|PCIE1_RXN|	167|	168|	USB3_HOST1_SSTXP|
|PCIE1_RXP|	169|	170|	GND_50|
|GND_51|	171|	172|	PCIE1_TXN|
|PCIE1_REFCLKN|	173|	174|	PCIE1_TXP|
|PCIE1_REFCLKP|	175|	176|	GND_52|
|GND_53|	177|	178|	MOD_SLEEP|
|PCIE0_WAKEn_M2|	179|	180|	PCIE0_CLKREQn_M2|
|PCIE0_PERSTn|	181|	182|	PCIE1_CLKREQn_M2|
|PCIE1_PERSTn|	183|	184|	PHY0_MDI0-|
|I2C2_SCL_M0_CC_RTC|	185|	186|	PHY0_MDI0+|
|I2C2_SDA_M0_CC_RTC|	187|	188|	PHY0_LED2/CFG_LDO1|
|I2C3_SCL_M1|	189|	190|	PHY0_MDI1-|
|I2C3_SDA_M1|	191|	192|	PHY0_MDI1+|
|SAI2_SDO_M0|	193|	194|	PHY0_LED0/CFG_EXT|
|SAI2_SDI_M0|	195|	196|	PHY0_MDI2-|
|SAI2_LRCK_M0|	197|	198|	PHY0_MDI2+|
|SAI2_SCLK_M0|	199|	200|	GND_54|
|GND_55|	201|	202|	PHY0_MDI3-|
|UART5_TX_M0|	203|	204|	PHY0_MDI3+|
|UART5_RX_M0|	205|	206|	GPIO2_D3/PWM2_CH3_M2|
|UART5_RTSN_M0|	207|	208|	GPIO2_D4/PWM2_CH4_M2|
|UART5_CTSN_M0|	209|	210|	CLK1_32K_OUT|
|GPIO1_D4/SAI2_MCLK_M0| 211| 212|  GPIO2_C0|
|I2C4_SCL_M1|	213|	214|	RECOVERY_KEY|
|I2C4_SDA_M1|	215|	216|	GPIO0_A0/REF_CLK0_OUT|
|GND_56|	217|	218|	GPIO1_C1/SAI3_MCLK_M1|
|SDMMC_DAT0|	219|	220|	SAI3_SDO_M1|
|SDMMC_DAT1|	221|	222|	SAI3_SDI_M1|
|SDMMC_DAT2|	223|	224|	SAI3_LRCK_M1|
|SDMMC_DAT3|	225|	226|	SAI3_SCLK_M1|
|SDMMC_CMD|	227|	228|	GPIO2_D7/CAM2_CLKOUT|
|SDMMC_CLK|	229|	230|	GPIO2_D5/PWM2_CH5_M2|
|GND_57|	231|	232|	I2C0_SCL_M0|
|SHUTDOWN_REQ|	233|234|	I2C0_SDA_M0|
|PMIC_BBAT|	235|	236|	UART0_TX_M0_DEBUG|
|POWER_EN|	237|	238|	UART0_RX_M0_DEBUG|
|SYS_RESET|	239|	240|	SLEEP/WAKE
|GND|	241|	242|	GND|
|GND|	243|	244|	GND|
|GND|	245|	246|	GND|
|GND|	247|	248|	GND|
|GND|	249|	250|	GND|
|VDD_IN|	251|	252|	VDD_IN|
|VDD_IN|	253|	254|	VDD_IN|
|VDD_IN|	255|	256|	VDD_IN|
|VDD_IN|	257|	258|	VDD_IN|
|VDD_IN|	259|	260|	VDD_IN  |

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
            <h2>AIM5 커널</h2>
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
            <h2>AIM5 uboot</h2>
            <p>ArmSoM/u-부팅</p>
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

### 공식 이미지 {#official-images}

ArmSoM는 다음과 같은 공식 시스템 이미지를 제공합니다. 공유 드라이브에서 일치하는 제품 폴더와 이미지 버전을 선택하세요.

다음 시스템은 ArmSoM에서 공식적으로 테스트하고 검증했습니다. 

구글 드라이브:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>구글 드라이브</span>
</a>

| 로고  | 설명  | 다운로드|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12의 경우 AIM5:** <br/>Debian 12 (Bookworm) 시스템 이미지. 공유 드라이브에서 일치하는 제품 폴더를 엽니다. 사용 가능한 버전과 데스크톱 변형이 여기에 나열됩니다. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **AIM5용 Android 14:** <br/>최신 OS 업그레이드를 통해 장치를 더욱 개인화하고 보호하며 액세스 가능하게 만드세요. 향상된 사진 품질, 새로운 테마 및 AI 생성 배경화면. 귀하의 건강, 안전 및 데이터에 대한 개인 정보 보호 업데이트. 접근성 기능도 확장되었습니다. |[Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### 타사 시스템 {#third-party-systems}

| 로고  | 설명  | 다운로드|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian의 경우 AIM5 :** <br/>  Armbian은 다양한 단일 보드 컴퓨터의 가변 사용자 공간 구성을 기반으로 사용자가 작동 커널을 사용하여 즉시 사용 가능한 이미지를 만들 수 있도록 하는 컴퓨팅 구성 프레임워크입니다. 이는 일반적으로 Debian 또는 Ubuntu를 기반으로 지원되는 일부 단일 보드 컴퓨터에 대해 사전 구축된 다양한 이미지를 제공합니다. | [armbian 이미지](https://armbian.com/boards?vendor=armsom)     |

### 하드웨어 재료 {#hardware-material}

개발 키트 회로도, PCB, DXF 등의 하드웨어 정보를 얻고 신속하게 개발에 투자합니다.

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>다운로드 링크</span>
</a>

<br/>

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>AIM5 설계도</h2>
            </div>
        </div>
    </a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>AIM5 2D</h2>
        </div>
    </div>
</a>

</div>

<span id="aim-io-doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## AIM5 사용자 매뉴얼 {#aim-io-user-manual}

AIM-IO 사용자 매뉴얼은 사용자가 AIM 제품의 기본 사용법과 ArmSoM-AIM 🚀을 시작하는 데 필요한 준비 사항을 이해하는 데 도움이 됩니다.

<span id="aim-io-doc-section-3" className="armsom-section-anchor" />

### 시작하기 {#aim-io-getting-started}

#### 도구 준비 {#aim-io-tools-preparation}

키트 전원을 준비한 뒤 내장 eMMC 또는 microSD 중 하나를 부팅 매체로 선택합니다. 나머지 장비는 사용 목적에 따라 준비하세요.

| 사용 목적 | 준비물 |
| --- | --- |
| 키트 전원 | AIM5 + AIM-IO V1.1 및 12 V DC / 2–3 A 전원 어댑터. 원형 플러그의 외경은 5.5 mm, 내경은 2.0 mm입니다. |
| 내장 eMMC에 이미지 쓰기 | 데이터 전송을 지원하는 USB-C 케이블로 AIM-IO의 USB-C 포트와 PC를 연결합니다. 이미지를 쓰는 동안 전원을 유지하세요. |
| microSD로 부팅 | 용량 8 GB 이상, Class 10 이상인 microSD(TF) 카드와 카드 리더기. |
| 로컬 데스크톱 | HDMI 또는 DisplayPort 모니터, 해당 영상 케이블, 키보드, 마우스. |
| SSH 원격 접속 | 초기 설치 시 호스트 이름, 사용자 계정, 네트워크와 SSH를 설정합니다. 유선 접속에는 이더넷 케이블을 준비하세요. |
| 카메라 | [ArmSoM Camera Module 1](./armsom-camera-module1) (OV13850) |
| MIPI 디스플레이 | [Display 10 HD](./armsom-display-10-hd) |

ArmSoM에서 확인한 SanDisk 카드는 개발용 32 GB microSD, 상시 동작용 32 GB 차량 녹화·감시 카메라용 카드, 8 GB Class 10, 128 GB Class 10 microSDXC(48 MB/s)입니다.

#### 전원공급장치 {#aim-io-power-supply}

전원 어댑터는 AIM-IO의 DC 배럴 잭에 연결합니다. 모듈 자체의 전원 사양은 [모듈 전원 공급](#module-power-supply)을 참조하세요.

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
</div>

<span id="aim-io-doc-section-4" className="armsom-section-anchor" />

### 이미지 기록 방법 {#aim-io-image-burning-options}

<FlashOptions model="aim5" />

ArmSoM 시리즈의 시스템 이미지에는 다양한 루트 파일 시스템이 포함되어 있으며 필요에 따라 적절한 이미지를 선택할 수 있습니다.

:::info

시스템 이미지에는 ArmSoM 시리즈 제품을 구동하는데 필수적인 Linux 커널과 기본 프로그램 등이 포함되어 있습니다. 따라서 제품을 구동하기 전에 이미지를 설치해야 합니다.

:::

#### 시스템 이미지 얻기 {#aim-io-obtaining-the-system-image}

시스템 이미지를 얻으려면 Google Drive 리소스 소개 페이지를 방문하세요. [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

:::tip
1. 공식 이미지의 기본 사용자 이름/비밀번호는 armsom/armsom 또는 root/root입니다.
2. Ubuntu, Armbian 및 OpenWrt는 ArmSoM에서 제공하는 오픈 소스 애호가를 위한 더 많은 선택권을 제공합니다.

:::

#### Ubuntu, Armbian 또는 OpenWrt 시스템 굽기 {#aim-io-burning-ubuntu-armbian-or-openwrt-systems}

<span id="flash-community-sd" className="armsom-section-anchor" />

##### 카드 리더기로 microSD에 이미지 쓰기 {#aim-io-using-a-card-reader-to-burn-to-microsd}

**Etcher를 사용하여 운영 체제 이미지를 MicroSD에 쓰기**

이 방법은 시스템을 SD 카드에 쓰는 데 적합하며 Windows, macOS 및 Linux x64 운영 체제에서 사용할 수 있습니다.

:::tip
 준비
1. microSD 카드
2. SD 카드 리더
3. 해당 Ubuntu / Armbian / OpenWrt 시스템 이미지를 다운로드하세요.
4. SD 카드를 SD 리더기에 삽입하고 컴퓨터의 USB 포트에 연결하세요.

:::

**Etcher를 사용하여 운영 체제 이미지를 MicroSD에 쓰기**

1. 다음에서 balenaEtcher를 다운로드하세요. [발레나 웹사이트](https://etcher.balena.io/), 호스트 운영 체제 버전을 선택합니다. Linux 버전은 AppImage 형식입니다.
2. MicroSD 카드를 MicroSD 리더기에 삽입하세요.
3. Etcher 창을 열고 "파일에서 플래시"를 선택한 다음 다운로드한 이미지를 찾으세요. 두 번 클릭하여 선택하세요.

![balenaEtcher-flash-from-file](/img/tools/balenaEtcher-flash-from-file.png)

<div className="armsom-image-caption">balenaEtcher-플래시-파일</div>


4. "대상 선택"을 클릭하여 구우려는 MicroSD 카드를 선택하세요.
5. "플래시"를 클릭하고 프로세스가 완료될 때까지 기다립니다. 시간이 좀 걸릴 수 있습니다.
6. 굽기에 성공하면 확인 메시지가 표시됩니다.

![balenaEtcher-flash-success](/img/tools/balenaEtcher-flash-success.png)

<div className="armsom-image-caption">balenaEtcher-플래시-성공</div>


:::tip
 플래싱이 실패할 경우
1. Windows에서는 이미지 굽기 프로세스를 "관리자 권한으로 실행"해야 합니다. 일부 Linux 사용자는 `chmod` 실행 가능하게 만드는 명령입니다.
2. 이미지 작성이 실패할 경우 다시 시도해 주세요.

:::

**Win32DiskImager를 사용하여 운영 체제 이미지를 MicroSD에 쓰기**

1. [다운로드](https://win32diskimager.org/) Win32DiskImager 도구.
2. Win32DiskImager를 엽니다.
3. 폴더 아이콘을 클릭하고 쓰고 싶은 이미지를 선택하세요.
4. 이전 단계를 완료한 후 "쓰기" 버튼을 클릭하여 이미지 쓰기를 시작하고 프로세스가 완료될 때까지 기다립니다.

<span id="flash-community-emmc" className="armsom-section-anchor" />

##### USB로 eMMC에 이미지 쓰기 {#aim-io-using-usb-cable-to-burn-to-emmc}

###### 도구 획득 및 설치 {#aim-io-tool-acquisition-and-installation}

이미지를 eMMC로 굽기 위해서는 RKDevTool 굽기 도구와 RK Driver Assistant(Driver Assistant)가 필요합니다.

링크를 클릭하세요: [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

![baidu-flash-tool](/img/general-tutorial/baidu-flash-tool.jpeg)

<div className="armsom-image-caption">바이두 플래시 도구</div>


###### 드라이버 어시스턴트 설치 {#aim-io-installing-driver-assistant}

Driver Assistant 소프트웨어 패키지의 압축을 풀고 DriverInstall.exe를 두 번 클릭하여 드라이버 설치 인터페이스로 들어갑니다.

"드라이버 설치"를 클릭하여 설치를 시작합니다. 이전 버전의 드라이버가 이미 설치되어 있는지 확실하지 않은 경우 먼저 "드라이버 제거"를 클릭하여 제거한 다음 "드라이버 설치"를 클릭하십시오.

![install-driver-assitant](/img/general-tutorial/install-driver-assitant.png)

<div className="armsom-image-caption">설치 드라이버 보조자</div>


###### RKDevTool 설치 {#aim-io-installing-rkdevtool}

RKDevTool은 Windows 플랫폼의 Rockchip 제품을 위한 전용 USB 굽기 도구로, USB를 통해 시스템 이미지를 제품에 다운로드할 수 있습니다.

패키지의 압축을 풀면 설치 없이 바로 사용할 수 있습니다. RKDevTool.exe를 두 번 클릭하여 소프트웨어 인터페이스에 액세스합니다.

소프트웨어에는 이미지 다운로드(주소에 따라 이미지 굽기), 펌웨어 업그레이드 및 고급 기능의 세 가지 주요 섹션이 있습니다.

###### 이미지 굽기용 마스크롬/로더 모드 {#aim-io-maskromloader-mode-for-image-burning}

이 모드는 시스템을 굽지 않았거나 구운 시스템이 손상되어 실행할 수 없는 제품에 적합합니다. **(모든 상황에 적용 가능)**.

RKDevTool 굽기 도구를 열고 제품이 굽기 모드로 들어가도록 설정합니다.

```
Please refer to the product-related instructions for operations; the methods to enter Maskrom mode are generally similar across different products.

1. Prepare a Type-C cable for image burning.
2. Disconnect all possible power connections to the product, such as power cables, USB cables, etc.
3. Connect one end of the Type-C cable to the product's OTG interface and the other end to your computer's USB port, then open the RKDevTool software.
4. Short the 10 and 11 pins on the 12-pin interface (as shown) to enter loader mode, then power the product using DC.
5. Wait for the software to prompt that a MASKROM/LOADER device has been found (as shown below), then you can release the button.
6. If it does not succeed, repeat steps 2-5.
```

로더 모드로 들어가기 위해 핀 10 및 11을 단락시킵니다.
![aimio-recovery](/img/aim/aimio-recovery.png)

<div className="armsom-image-caption">aimio 복구</div>


AIM5의 마스크롬 버튼을 길게 누르면 마스크롬 모드로 들어갑니다.

![aimio-maskrom](/img/aim/aimio-maskrom.png)

<div className="armsom-image-caption">aimio-마스크롬</div>


시스템 굽기를 시작합니다.

![rkdevtool-install-emmc](/img/general-tutorial/rkdevtool-install-emmc.png)

<div className="armsom-image-caption">rkdevtool-설치-emmc</div>


1. "이미지 다운로드" 옵션을 선택하세요.
2. 보드가 Maskrom 모드로 진입했는지 확인하세요.
3. 사용할 MiniLoaderAll 및 이미지 파일을 선택하려면 빈 셀을 클릭하세요. 해당 MiniLoaderAll 및 이미지는 Google 드라이브에 저장됩니다.
4. "저장소" 옵션에서 대상 미디어 EMMC를 선택하고 "주소별 강제 쓰기"를 선택한 후 "실행"을 클릭하세요.
5. 쓰기가 완료될 때까지 기다리면 오른쪽 이미지와 같이 "이미지 다운로드 OK"가 표시된 것처럼 장치가 자동으로 재부팅됩니다.

#### 버닝 Debian 시스템 {#aim-io-burning-debian-system}

##### 카드 리더를 사용하여 MicroSD에 굽기 {#aim-io-using-a-card-reader-to-burn-to-microsd-1}

###### SDDiskTool 설치 {#aim-io-installing-sddisktool}

이미지를 microSD에 굽기 위해서는 굽기 도구 SDDiskTool_version.exe를 사용해야 합니다.

링크를 클릭하세요: [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

![baidu-SDDiskTool](/img/general-tutorial/baidu-sd-disk-tool.png)

<div className="armsom-image-caption">baidu-SDDiskTool</div>


패키지의 압축을 풀면 별도 설치 없이 사용하실 수 있습니다. SD_Firmware_Tool.exe를 두 번 클릭하여 소프트웨어 인터페이스에 액세스합니다.

###### 이미지 굽기 {#aim-io-burning-the-image}

SDDiskTool 실행 파일(SD_Firmware_Tool.exe)을 열고 SD 카드를 삽입하세요.

먼저 구울 올바른 SD 카드를 선택한 다음 기능 모드를 "SD Boot"로 설정하고 구울 이미지를 선택한 다음 마지막으로 "시작"을 클릭하여 SD 카드에 굽기 이미지를 만듭니다.

![SDDiskTool](/img/general-tutorial/sd-disk-tool.png)

<div className="armsom-image-caption">SDDisk도구</div>


SD 카드가 구워지는 동안 인내심을 가지십시오. 이미지가 크면 그에 따라 굽는 시간도 늘어납니다.

:::tip
 알림
1. "만들기"를 클릭하면 가끔 구울 수 없다는 오류가 발생할 수 있습니다. 오류 창을 닫고 다시 생성을 시작해 보세요. 그래도 작동하지 않으면 SD 카드를 포맷해 보세요.
2. Google Drive에서 다운로드한 펌웨어는 로드하기 전에 추출해야 합니다. Windows PC에서 도구를 실행하려면 관리자 권한으로 실행해야 합니다.

:::

##### USB 케이블을 사용하여 eMMC에 굽기 {#aim-io-using-usb-cable-to-burn-to-emmc-1}

RKDevTool 굽기 도구를 열고 제품이 굽기 모드로 들어가도록 설정합니다.

```
1. Prepare a Type-C cable for image burning.
2. Disconnect all possible power connections to the product, such as power cables, USB cables, etc.
3. Connect one end of the Type-C cable to the product's OTG interface and the other end to your computer's USB port, then open the RKDevTool software.
4. Press and hold the Recovery button, then power the product using DC.
5. Wait for the software to prompt that a LOADER device has been found (as shown below), then you can release the button.
6. If it does not succeed, repeat steps 2-5.
```

![recovery-flash-tool](/img/general-tutorial/recovery-flash-update.png)

<div className="armsom-image-caption">복구 플래시 도구</div>


![maskroom-flash-tool](/img/general-tutorial/maskroot-flash-update.jpg)

<div className="armsom-image-caption">마스크룸 플래시 도구</div>


깜박이는 진행 상황이 오른쪽에 표시되고 완료되면 다음 메시지가 표시됩니다.
![rkdevtool-success](/img/tools/rkdevtool-success.png)

<div className="armsom-image-caption">rkdevtool-성공</div>


:::tip
플래싱 오류 분석 팁
플래싱 과정 중 "다운로드 부팅 실패" 오류가 발생하거나, 진행 중 오류가 발생하는 경우(그림 참조), 이는 일반적으로 USB 케이블 연결 상태가 좋지 않거나, 케이블 품질이 낮거나, 컴퓨터의 USB 포트 전원이 부족하기 때문입니다. 문제를 해결하려면 컴퓨터의 USB 케이블 또는 USB 포트를 변경하세요.

:::

물론이죠! 번역은 다음과 같습니다.

---

## 인터페이스 및 성능 테스트 {#interface-performance-tests}

<span id="aim-io-doc-section-5" className="armsom-section-anchor" />

### 인터페이스 사용법 {#aim-io-interface-usage}

출력 예제에서는 공식 Debian 12 / Linux 6.1와 함께 AIM7를 사용합니다. 모듈과 이미지의 장치 이름, GPIO 번호, 오버레이를 확인하세요.

#### 1. 디버그 직렬 포트 {#aim-io-1-debug-serial-port}

아래와 같이 USB-TTL 직렬 어댑터를 캐리어 보드의 디버그 헤더에 연결합니다. RX/TX를 교차하고 GND를 연결합니다.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![AIM-IO 디버그 UART. 3번 핀은 RX, 4번 핀은 TX, 7번, 9번, 11번 핀은 GND입니다.](/img/aim/aim-io-debug-uart.svg)

<figcaption>사진과 같은 방향에서 왼쪽부터 핀을 셉니다. GND는 7번, 9번, 11번 핀 중 하나에 연결합니다.</figcaption>
</figure>

이 숫자는 40 핀 헤더가 아닌 이미지의 디버그 헤더를 나타냅니다.

:::tip
 직렬 포트 설정

- 전송 속도: **1500000**
- 데이터 비트: 8
- 정지 비트: 1
- 패리티: 없음
- 흐름 제어: 없음

:::

직렬 터미널을 구성한 다음 보드 전원을 켜서 부팅 로그를 보고 로그인합니다.

| 사용자 이름 | 기본 비밀번호 |
| --- | --- |
| `root` | `root` |
| `armsom` | `armsom` |

#### 2. 이더넷 포트 {#aim-io-2-ethernet-port}

1. 먼저 이더넷 케이블의 한쪽 끝을 ArmSoM-AIM의 이더넷 포트에 연결하고 다른 쪽 끝을 라우터에 연결하여 네트워크가 작동하는지 확인하세요.
2. 부팅 후 시스템은 추가 구성 없이 DHCP를 통해 이더넷 카드에 자동으로 IP 주소를 할당합니다.
3. ArmSoM-AIM Linux 시스템에서 IP 주소를 확인하려면 다음 명령어를 사용하세요.

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c2:ed:bc:48:3b:7a brd ff:ff:ff:ff:ff:ff
    inet 192.168.10.106/24 brd 192.168.10.255 scope global dynamic noprefixroute eth0
       valid_lft 86396sec preferred_lft 86396sec
    inet6 fe80::7351:88a9:9b4c:11be/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

ArmSoM-AIM이 부팅된 후 IP 주소를 확인하는 세 가지 방법이 있습니다.

- HDMI 디스플레이에 연결하고 시스템에 로그인한 후 터미널을 사용하여 `ip a` 명령.
- 디버그 직렬 포트 터미널을 사용하여 `ip a` IP 주소를 확인하는 명령입니다.
- 디버그 직렬 포트가 없거나 HDMI 디스플레이가 없는 경우 라우터의 관리 인터페이스를 통해 ArmSoM-AIM의 IP 주소를 확인할 수 있습니다. 그러나 이 방법은 ArmSoM-AIM의 IP 주소를 표시하지 못하는 경우가 많습니다. 표시되지 않으면 다음 문제 해결 단계를 따르십시오.
    - 먼저 Linux 시스템이 제대로 부팅되었는지 확인하세요. ArmSoM-AIM의 녹색 LED가 계속 켜져 있으면 일반적으로 정상적인 부팅을 나타냅니다. 빨간색 LED만 켜져 있으면 시스템이 올바르게 부팅되지 않은 것입니다.
    - 이더넷 케이블이 단단히 연결되어 있는지 확인하거나 다른 케이블을 사용해 보십시오.
    - 라우터가 IP 주소를 올바르게 할당하지 않거나 IP 주소를 할당했지만 관리 인터페이스에 표시하지 않아 많은 문제가 발생하므로 다른 라우터로 테스트하세요.
    - 대체 라우터를 사용할 수 없는 경우 HDMI 디스플레이를 연결하거나 디버그 직렬 포트를 사용하여 IP 주소를 확인하세요.

:::tip

ArmSoM-AIM은 어떠한 설정도 필요 없이 DHCP를 통해 자동으로 IP 주소를 할당한다는 점에 유의하는 것이 중요합니다.

:::

4. 사용 `ping` 네트워크 연결을 확인하는 명령입니다.

네트워크 연결을 테스트하는 명령은 다음과 같습니다. 당신은 `ping` Ctrl+C 단축키를 사용하여 명령:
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

#### 3. M.2 키 E (Wi-Fi / 블루투스) {#aim-io-3-m2-key-e-wi-fi--bluetooth}

AIM-IO는 M.2 키 E 슬롯을 제공합니다. 다음 예에서는 테스트된 **인텔 AX200**: Wi-Fi는 PCIe을 사용하고, 블루투스는 USB을 사용합니다. 보드에 전원을 켜기 전에 카드를 설치하고 안테나를 연결하십시오.

##### AX200 식별 {#aim-io-identify-the-ax200}

```bash
armsom@armsom:~$ lspci -nnk -s 01:00.0
```

보드에서 수집된 출력:

```text
01:00.0 Network controller [0280]: Intel Corporation Wi-Fi 6 AX200 [8086:2723] (rev 1a)
        Subsystem: Intel Corporation Wi-Fi 6 AX200NGW [8086:0084]
        Kernel driver in use: iwlwifi
        Kernel modules: iwlwifi
```

사용 `lspci -nn` 먼저 실제 PCIe 주소를 찾으세요. `Kernel driver in use: iwlwifi` 드라이버가 바인딩되었음을 확인합니다. 로그가 보고되는 경우 `no suitable firmware found`, 이미지에 다음이 포함되어 있는지 확인하세요. `/lib/firmware/iwlwifi-cc-a0-72.ucode`.

##### Wi-Fi 사용 {#aim-io-use-wi-fi}

1. NetworkManager를 시작하고 Wi-Fi를 활성화한 후 무선 인터페이스 이름(`wlp1s0` 이 예에서는):

```bash
armsom@armsom:~$ sudo systemctl start NetworkManager
armsom@armsom:~$ sudo nmcli radio wifi on
armsom@armsom:~$ nmcli device status
```

2. 근처 Wi-Fi 네트워크를 검색하고 나열합니다.

```bash
armsom@armsom:~$ sudo nmcli device wifi list ifname wlp1s0 --rescan yes
```

3. 네트워크에 연결하고 메시지가 나타나면 비밀번호를 입력하세요.

```bash
armsom@armsom:~$ sudo nmcli --ask device wifi connect 'YourWiFiName' ifname wlp1s0
```

NetworkManager는 성공적인 연결을 저장하고 후속 부팅 시 다시 연결합니다. 연결 상태를 확인하세요.

```bash
armsom@armsom:~$ nmcli -f DEVICE,TYPE,STATE device
```

이사회에서 발췌:

```text
DEVICE          TYPE      STATE
wlp1s0          wifi      connected
```

4. 현재 Wi-Fi 연결을 끊습니다.

```bash
armsom@armsom:~$ sudo nmcli device disconnect wlp1s0
```

##### 블루투스 사용 {#aim-io-use-bluetooth}

```bash
armsom@armsom:~$ lsusb -d 8087:0029
armsom@armsom:~$ bluetoothctl show
```

이사회에서 발췌:

```text
Bus 004 Device 002: ID 8087:0029 Intel Corp. AX200 Bluetooth
Controller 38:7A:0E:75:1A:15 (public)
        Name: armsom
        Alias: armsom
        Class: 0x007c0000
        Powered: yes
```

대상 장치를 검색/페어링 모드로 전환한 다음 사용하십시오. `bluetoothctl`. 예시 주소를 스캔 중에 찾은 주소로 바꿉니다.

```text
armsom@armsom:~$ bluetoothctl
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair AA:BB:CC:DD:EE:FF
[bluetooth]# trust AA:BB:CC:DD:EE:FF
[bluetooth]# connect AA:BB:CC:DD:EE:FF
[bluetooth]# scan off
[bluetooth]# quit
```

#### 4. HDMI {#aim-io-4-hdmi}

| 모델 | AIM7 | AIM5  |
| ----- | ----- | ------ |
| 해상도 | 8Kp60 | 4Kp120 |

1. HDMI 케이블을 사용하여 ArmSoM-AIM을 HDMI 디스플레이에 연결합니다.
2. Linux 시스템이 부팅된 후 HDMI 디스플레이에 이미지가 출력되면 HDMI 인터페이스가 제대로 작동하는 것입니다.

:::tip

많은 노트북에는 출력 기능만 지원하는 HDMI 포트가 있습니다. 즉, 다른 장치의 HDMI 출력을 화면에 표시할 수 없습니다. 개발 보드의 HDMI를 노트북 HDMI 포트에 연결하려고 할 때 노트북이 HDMI 입력 기능을 지원하는지 확인하세요. 디스플레이가 표시되지 않는 경우 서버 버전은 터미널만 표시하므로 시스템 버전에 데스크톱 환경이 포함되어 있는지 먼저 확인하세요.

:::

#### 5. DP(디스플레이포트) {#aim-io-5-dp-displayport}

| 모델 | AIM7 | AIM5  |
| ----- | ----- | ------ |
| 해상도 | 4Kp60 | 4Kp60 |

1. DP 케이블을 사용하여 ArmSoM-AIM을 DP 디스플레이에 연결합니다.
2. Linux 시스템 부팅 후 DP 디스플레이에 이미지가 출력되면 DP 인터페이스가 제대로 작동하는 것입니다.

#### 6. USB {#aim-io-6-usb}

AIM-IO는 키보드, 마우스, USB 드라이브 및 UVC 카메라를 위한 4개의 USB 3.0 Type-A 포트를 제공합니다.

##### 키보드, 마우스 및 USB 속도 {#aim-io-keyboard-mouse-and-usb-speed}

데스크탑에서 사용하려면 키보드나 마우스를 연결하세요. 다음을 사용하여 USB 토폴로지를 검사합니다.

```bash
armsom@armsom:~$ lsusb -t
```

이사회에서 발췌:

```text
/:  Bus 03.Port 1: Dev 1, Class=root_hub, Driver=xhci-hcd/1p, 5000M
    |__ Port 1: Dev 2, If 0, Class=Hub, Driver=hub/4p, 5000M
        |__ Port 4: Dev 3, If 0, Class=Mass Storage, Driver=usb-storage, 5000M
```

실제 장치 라인의 속도를 확인하십시오. `5000M` 이 드라이브의 경우 USB 3.0을 나타냅니다. `480M` USB 2.0을 나타냅니다. 키보드와 마우스의 경우 속도가 느린 것이 정상입니다. 루트 허브의 속도만으로는 주변 장치의 속도를 설정할 수 없습니다.

##### USB 저장공간 {#aim-io-usb-storage}

```bash
armsom@armsom:~$ lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS /dev/sda
```

보드에서 수집된 출력:

```text
NAME    SIZE TYPE FSTYPE MOUNTPOINTS
sda    29.3G disk
└─sda1 29.3G part vfat
```

마운트하기 전에 실제 장치와 파티션을 확인하십시오. 이 예제에서는 `/dev/sda1`:

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/usb
armsom@armsom:~$ sudo mount /dev/sda1 /mnt/usb
armsom@armsom:~$ ls /mnt/usb
# Unmount before unplugging the drive.
armsom@armsom:~$ sudo umount /mnt/usb
```

##### USB 카메라 {#aim-io-usb-camera}

UVC 호환 USB 카메라를 연결하고 해당 노드와 지원되는 형식을 찾습니다. 이 테스트에는 MIPI 카메라 노드를 사용하지 마세요.

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
armsom@armsom:~$ v4l2-ctl -d /dev/videoX --list-formats-ext
```

`/dev/videoX`를 실제 UVC 캡처 장치 노드로 바꾸세요. 데스크톱 이미지에서는 Cheese에서도 미리 볼 수 있습니다.

데스크톱 세션에서 다음 명령으로 하드웨어 디코딩을 사용해 미리 볼 수 있습니다. 이 예에서는 캡처 노드 `/dev/video40`을 사용합니다.

```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>

##### USB C형 깜박임 {#aim-io-usb-type-c-flashing}

캐리어 보드의 Type-C 포트는 로더/마스크롬 모드에서 플래시하기 위해 컴퓨터에 연결됩니다. 참조 [이미지 굽기 옵션](#aim-io-image-burning-options) 이 페이지에서. 위에서 설명한 12V DC 입력을 통해 보드에 전원을 공급합니다.

#### 7. TF 카드 {#aim-io-7-tf-card}

eMMC에서 부팅하고 TF/microSD 카드를 삽입한 후 장치와 파티션을 검사하세요. 테스트한 보드에서는 `/dev/mmcblk1` TF 카드이고 `/dev/mmcblk0` eMMC입니다. 혼동하지 마십시오.

```bash
armsom@armsom:~$ lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS /dev/mmcblk1
armsom@armsom:~$ cat /sys/class/block/mmcblk1/device/type
```

보드에서 수집된 출력:

```text
NAME         SIZE TYPE FSTYPE MOUNTPOINTS
mmcblk1     29.1G disk
├─mmcblk1p1    8M part
├─mmcblk1p2  128M part ext2
└─mmcblk1p3   29G part ext4
SD
```

이 예시 카드에는 시스템 이미지가 포함되어 있습니다. 데이터 카드에는 다른 파티션이 있을 수 있습니다. 다음에서 파일 시스템이 있는 파티션을 선택하세요. `lsblk`. 다음 예에서는 세 번째 파티션을 읽기 전용으로 마운트합니다.

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/tfcard
armsom@armsom:~$ sudo mount -o ro /dev/mmcblk1p3 /mnt/tfcard
armsom@armsom:~$ ls /mnt/tfcard
armsom@armsom:~$ sudo umount /mnt/tfcard
```

#### 8. RTC {#aim-io-8-rtc}

테스트된 AIM7는 HYM8563 호환 RTC를 사용합니다. `i2c4`. RTC 백업 배터리를 연결하고 장치 등록을 확인합니다.

```bash
armsom@armsom:~$ cat /sys/class/rtc/rtc0/name
armsom@armsom:~$ dmesg | grep rtc-hym8563
```

이사회에서 발췌:

```text
rtc-hym8563 4-0051
[    2.149494] rtc-hym8563 4-0051: rtc information is valid
[    2.156470] rtc-hym8563 4-0051: registered as rtc0
```

RTC에 쓰기 전에 시스템 시간이 올바른지 확인하십시오.

```bash
armsom@armsom:~$ date
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
armsom@armsom:~$ sudo poweroff
```

RTC 배터리를 연결된 상태로 두고 주 전원만 분리합니다. 몇 분 후에 다시 전원을 켜고 사용하세요. `hwclock -r -f /dev/rtc0` 시간이 지났는지 확인하기 위해. 백업 배터리를 분리해도 배터리 지원 시간 표시는 테스트되지 않습니다.

#### 9. MIPI-CSI {#aim-io-9-mipi-csi}

| 포트 | 카메라 모듈 | 센서 해상도 및 프레임 속도 |
| --- | --- | --- |
| CAM0 (J13) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (크롭)<br/>640×480 @ 30 fps |
| CAM0 (J13) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (크롭)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (크롭)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (크롭)<br/>640×480 @ 30 fps |
| CAM2 (J12) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM2 (J12) | [SC132GS (DC132, 컬러)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| CAM3 (J24) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM3 (J24) | [SC132GS (DC132, 컬러)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution 주의

- **케이블을 연결하거나 분리하기 전에 전원을 끄세요.** IMX219의 실제 I²C 주소에 맞춰 오버레이를 선택하세요.
- CAM2는 40핀 헤더의 `I²C4-M3`와 핀을 공유합니다. CAM3에 OV13850을 연결할 때는 `PWM2_CH7_M2`를 비활성화하세요.

:::

<span id="aim-io-camera-ports-and-overlays" className="armsom-section-anchor" />

**명령줄에서 카메라 활성화하기(모든 시스템 지원)**

부팅 설정 파일에서 사용하는 포트와 모듈에 해당하는 줄 앞의 `#`을 지우고 같은 포트의 다른 카메라 항목은 주석 처리하세요.

```bash
sudo nano /boot/uEnv/uEnvarmsom-aim5-io.txt
```

```ini
# CAM0 (J13)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-armsom-camera-module2-imx219-j13-overlay.dtbo

# CAM1 (J49)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-imx219-cs1-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-armsom-camera-module2-imx219-j49-overlay.dtbo

# CAM2 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-ov13850-cs2-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-sc132gs-cs2-overlay.dtbo

# CAM3 (J24)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-ov13850-cs3-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-sc132gs-cs3-overlay.dtbo
```

**그래픽 메뉴 · ArmSoM OS 전용**

터미널에서 `sudo armsom-overlay`를 실행합니다. ↑/↓와 Space 키로 해당 포트의 기존 선택을 해제하고 새 모듈을 선택합니다. Esc를 누른 다음 **Review** 화면에서 **OK**를 선택하고 Enter를 누릅니다. 자세한 내용은 [오버레이 설정 가이드](/advanced-manual/overlay#menu-config)를 참고하세요.

어느 방법을 사용하든 설정을 저장한 후 `sudo reboot`를 실행합니다. 오버레이가 없으면 보드에 맞는 커널과 디바이스 트리 파일을 업데이트하세요.

<span id="aim-io-check-sensor-ids" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**카메라 및 비디오 노드 확인**

```bash
armsom-camera list
```

모델명과 커넥터 번호로 `/dev/videoN`을 찾아 아래 명령의 비디오 노드를 바꾸세요. 같은 모델을 두 대 연결했다면 모델명 대신 `list`에 나온 ID 또는 비디오 노드를 사용하세요.

<span id="aim-io-basic-commands-and-tools" className="armsom-section-anchor" />

<details>
<summary>카메라 도구 설치(필요한 경우)</summary>

`gst-launch-1.0`을 찾을 수 없다는 메시지가 표시되면 다음 명령을 실행하세요.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

데스크톱과 Server 버전 모두 사진과 동영상을 촬영할 수 있습니다. 미리보기는 데스크톱에서만 가능하며 `Ctrl+C`로 종료합니다. 모드를 변경하기 전에 모든 촬영과 미리보기를 중지하세요.

##### CAM0 (J13) / CAM1 (J49) {#aim-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#aim-io-imx219-camera}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

**부팅 시 기본값 · 3280×2464 @ 15 fps**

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
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=imx219.mp4
```

**데스크톱 미리보기(창 크기: 820×616)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videoscale ! video/x-raw,width=820,height=616 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>모드 변경 1920×1080 @ 30 fps</summary>

IMX219 두 대는 설정을 공유합니다. `set`과 `reset` 명령 끝에 `--all`을 추가해 함께 변경하세요.

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30 --all
armsom-camera status
```

**JPEG 사진 촬영**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219-1080p.jpg
```

**H.264 동영상 약 10초 녹화(MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
```

**데스크톱 미리보기(창 크기: 960×540)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videoscale ! video/x-raw,width=960,height=540 ! \
    videoconvert ! ximagesink sync=false
```

| IMX219 | 명령 |
| --- | --- |
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30 --all` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30 --all` |

**기본 모드 복원**

```bash
sudo armsom-camera reset --camera imx219 --all
```

</details>

##### CAM2 (J12) / CAM3 (J24) {#aim-io-csi-ov13850-sc132gs}

###### ArmSoM Camera Module 1 (OV13850) {#aim-io-ov13850-camera}

[ArmSoM Camera Module 1](/armsom-camera-module1)

**부팅 시 기본값 · 2112×1568 @ 30 fps**

자동 노출로 프레임 속도가 낮아지면 같은 프레임 수를 녹화하는 데 더 오래 걸릴 수 있습니다.

**JPEG 사진 촬영**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

**H.264 동영상 녹화(MP4, 300프레임)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**데스크톱 미리보기(창 크기: 1056×784)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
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
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**H.264 동영상 약 10초 녹화(MP4)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=52 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**데스크톱 미리보기(창 크기: 1056×784)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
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

###### SC132GS (DC132) {#aim-io-sc132gs}

**부팅 시 기본값 · 1080×1280 @ 60 fps**

**JPEG 사진 촬영**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=120 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs.jpg
```

**H.264 동영상 약 10초 녹화(MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=600 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    identity drop-allocation=true ! queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs.mp4
```

**데스크톱 미리보기(창 크기: 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>모드 변경 1080×1280 @ 120 fps</summary>

다섯 가지 프레임 속도에 하나의 ISP39 IQ 파일을 사용합니다. 120 fps를 사용하려면 커널과 오버레이가 300 MHz와 600 MHz를 모두 지원해야 합니다. 15, 25, 30 fps는 SC132GS 한 대만 사용할 때 지원됩니다.

```bash
sudo armsom-camera set --camera sc132gs --fps 120
armsom-camera status --camera sc132gs
```

**JPEG 사진 촬영**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**H.264 동영상 약 10초 녹화(MP4)**

```bash
taskset -c 4-7 gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=dmabuf num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**데스크톱 미리보기(창 크기: 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

`120`을 원하는 값으로 바꾸고 GStreamer의 `framerate`도 맞추세요.

**기본 모드 복원**

120 fps에서는 고성능 코어가 자동으로 성능 모드로 전환됩니다. 촬영 후 다른 프레임 속도로 바꾸거나 `reset`을 실행하면 기존 주파수 정책으로 돌아갑니다.

```bash
sudo armsom-camera reset --camera sc132gs
```

</details>

<figure className="armsom-doc-figure">

![SiGE5 데스크톱의 SC132GS 카메라 미리보기](/img/general-tutorial/armsom-sc132gs.webp)

<figcaption>armsom-sc132gs</figcaption>
</figure>

<span id="aim-io-preview-four-cameras-simultaneously" className="armsom-section-anchor" />

[AIM7 카메라 4대 동시 미리보기](/armsom-aim7#aim-io-preview-four-cameras-simultaneously)는 참고용입니다. 해당 예시의 장치 번호는 AIM5에 적용되지 않습니다. 여러 스트림을 함께 사용하기 전에 AIM5의 각 포트를 확인하세요.

:::tip

Debian 12 데스크톱에서는 Cheese와 guvcview에서도 카메라와 모드를 선택할 수 있습니다. 자세한 내용은 [ArmSoM 카메라 애플리케이션](/advanced-manual/armsom-camera) 문서를 참조하세요.

:::

#### 10. MIPI DSI {#aim-io-10-mipi-dsi}

패널에 AIM5 오버레이를 사용하세요. 아래 예에서는 800 × 1280 패널을 사용합니다.

```bash
armsom@armsom:~$ ls /boot/dtb/overlay/rk3576-armsom-aim5-display-*.dtbo
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-aim5-io.txt
```

해당 라인을 활성화합니다:

```ini
dtoverlay=/dtb/overlay/rk3576-armsom-aim5-display-800x1280-8hd-overlay.dtbo
```

저장하고 재부팅한 후 디스플레이 연결 및 터치 입력 장치를 검사합니다.

```bash
armsom@armsom:~$ ls /sys/class/drm/
armsom@armsom:~$ cat /sys/class/drm/card*-DSI-*/status
armsom@armsom:~$ cat /proc/bus/input/devices
```

터치 입력에는 일치하는 패널, 컨트롤러 및 오버레이가 필요합니다.

#### 11. 팬 {#aim-io-11-fan}

캐리어 보드의 팬 커넥터에 팬을 연결합니다. 공식 장치 트리 `pwm-fan` 운전자는 온도에 따라 그것을 조정합니다. hwmon 번호 매기기는 변경될 수 있으므로 위치를 찾으십시오. `pwmfan` 먼저:

```bash
armsom@armsom:~$ grep -H '^pwmfan$' /sys/class/hwmon/hwmon*/name
```

테스트된 보드는 다음을 사용합니다. `hwmon7`:

```bash
armsom@armsom:~$ cat /sys/class/hwmon/hwmon7/name
armsom@armsom:~$ cat /sys/class/hwmon/hwmon7/pwm1
```

```text
pwmfan
0
```

`pwm1` PWM 제어값은 0부터 255까지이며, RPM값이 아닙니다. 저온에서는 0 값이 정상입니다.

#### 12. 40 비밀번호 {#aim-io-12-40-pin}

AIM-IO 40 핀 헤더는 다중화된 GPIO, I2C, SPI, UART 및 PWM 신호를 노출합니다. **는 [핀 테이블](./armsom-aim7#aim-io-pin-definition) 아래 충돌은 AIM7 예입니다.**; AIM5 모듈 문서를 사용하여 GPIO 매핑을 확인하세요. 사용 가능한 기능은 장치 트리 및 기타 연결된 주변 장치에 따라 다릅니다.

| 활성화된 기능 | 피해야 할 물리적 헤더 핀 |
| --- | --- |
| I2C4 (RTC, CAM1 및 일부 디스플레이 터치 컨트롤러) | 3, 5 |
| CAM0 I2C2 | 27, 28 |
| OV13850 재설정, PWDN 및 클럭 | 11, 15, 31, 33, 36 |
| 위의 MIPI DSI 디스플레이 구성 | 7, 32 |

카메라나 RTC에서 사용하는 핀을 GPIO 출력으로 변경하지 마세요. 사용하기 전에 현재 소유권을 확인하세요.

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/gpio
armsom@armsom:~$ sudo cat /sys/kernel/debug/pinctrl/pinctrl-rockchip-pinctrl/pinmux-pins
```

참조 [GPIO 사용법](<../Interface Usage/2_gpio.md>), [UART 사용법](<../Interface Usage/5_uart.md>), [SPI 사용법](<../Interface Usage/7_spi.md>), 그리고 [PWM 사용법](<../Interface Usage/6_pwm.md>), 모듈의 핀 정의에서 신호를 선택합니다. 주변 장치를 연결하기 전에 전원을 끄고 캐리어 핀 정의 및 회로도에 따라 신호 전압을 확인하십시오.


<span id="doc-section-5" className="armsom-section-anchor" />

## 제품 인증 {#product-certifications}

### CE / FCC / RoHS {#ce--fcc--rohs}

<span id="doc-section-6" className="armsom-section-anchor" />

## 공급 명세서 {#supply-statement}

ArmSoM-AIM5는 적어도 8월 2034까지 생산됩니다.


## 샘플 구매  {#purchase-samples}

크라우드공급: [https://www.crowdsupply.com/armsom/rk3588-ai-module5](https://www.crowdsupply.com/armsom/rk3588-ai-module7)

ArmSoM 온라인 상점: [https://www.armsom.org/product-page/aim5](https://www.armsom.org/product-page/aim7)
 
ArmSoM Aliexpress 온라인 상점: [https://www.aliexpress.com/item/3256805434864544.html](https://www.aliexpress.com/item/3256805434864544.html) 

ArmSoM 타오바오 상점: [https://item.taobao.com/item.htm?id=714794342755](https://item.taobao.com/item.htm?id=714794342755)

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

효과적인 냉각 조치가 없으면 메인 칩의 표면 온도가 60도를 초과할 수 있습니다. 장치를 취급할 때 화상을 방지하기 위해 SoC 및 주변 전력 인덕터에 직접 닿지 않도록 하십시오. 과열로 이어질 수 있는 국부적인 열 축적을 방지하기 위해 작동 중에 환경의 환기가 잘 되는지 확인하십시오. 또한 직사광선이 닿는 곳에 장치를 두지 마십시오. 공식 중에서 선택하는 것이 좋습니다. [냉각팬](./sige-active-cooling-kit), [방열판](./sige-diy-case1)또는 특정 사용 조건에 따라 타사 냉각 키트를 사용하여 최적의 냉각 성능을 보장합니다.

:::
