---
title: "ArmSoM Forge1 RK3506J Linux 이미지 및 보드 설명서"
description: "Forge1의 SD 카드 또는 NAND용 Buildroot 이미지를 선택하고 메인라인 Linux의 RK3506J 장치 트리와 실행 중인 커널 및 네트워크 인터페이스를 확인하세요."
keywords: [ArmSoM, Forge1, RK3506J, Linux, Buildroot, Device Tree]
sidebar_label: "Forge1"
sidebar_position: 10
slug: /armsom-forge1
image: /img/forge/armsom-forge1.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import SdkSourceCards from '@site/src/components/SdkSourceCards';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="forge1-product-introduction" className="armsom-section-anchor" />

<ProductIntro model="forge1" title="ArmSoM Forge1 하드웨어 및 Linux 가이드" />

[보드 사양 및 커넥터 배치](https://www.armsom.org/ko/armsom-forge1) · [메인라인 Linux와 ArmSoM SDK](#linux-support) · [이미지 다운로드](#flash-images)

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## 개요   {#overview}
Forge1​​는 ​​RK3506J 트리플 코어 Cortex-A7 애플리케이션 프로세서​​로 구동되는 산업용 등급 제품입니다. -40℃ ~ 85℃​​의 온도 범위에서 작동하는 이 제품은 산업용 게이트웨이, HMI(Human-Machine Interfaces), PLC(Programmable Logic Controllers), 휴대용 POS(Point-of-Sale) 장치 및 가전제품 디스플레이/제어 애플리케이션용으로 특별히 설계되었습니다.

내장된 ​2D 하드웨어 엔진​​과 ​​디스플레이 출력 엔진​​은 CPU 오버헤드를 최소화하여 까다로운 그래픽 렌더링 요구 사항을 충족합니다.

RS485​, ​​USB2​​, ​​RMII​(Reduced Media Independent Interface), ​​CAN​​(Controller Area Network), ​​DSMC​​(Digital Signal Microcontroller), ​​Flexbus​​ 등을 포함한 포괄적인 주변 장치 인터페이스 세트를 통해 하드웨어 복잡성과 개발 비용을 줄이면서 다양한 애플리케이션 개발 요구 사항을 수용합니다.

![ArmSoM-Forge1](/img/forge/forge1-banner-en.jpg)

<div className="armsom-image-caption">ArmSoM-Forge1</div>

## Forge1 사용설명서 {#forge1-user-manual}

<a href="#product-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>Forge1 사용설명서</h2>
            <p>Forge1 시작 방법</p>
        </div>
    </div>
</a>

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## 하드웨어 정보   {#hardware-information}

### 하드웨어 인터페이스   {#hardware-interfaces}
![armsom-forge1-front-back](/img/forge/armsom-forge1-layout.jpg)  

<div className="armsom-image-caption">armsom-forge1-앞뒤</div>


### 하드웨어 사양   {#hardware-specifications}

<table>  
    <thead>  
        <tr>  
            <th>카테고리</th>  
            <th>사양</th>  
        </tr>  
    </thead>  
    <tbody align="left">  
        <tr>  
            <th>SoC</th>
            <th><li>록칩 RK3506J</li></th>  
        </tr>  
        <tr>  
            <th>CPU</th>  
            <th><li>RK3506 트리플 코어 Cortex-A7 프로세서</li></th>  
        </tr>  
        <tr>  
            <th>GPU</th>  
            <th><li>2D 그래픽 엔진</li><li>고성능 2D 가속 하드웨어 내장</li></th>  
        </tr>  
        <tr>  
            <th>메모리</th>  
            <th><li>512MB DDR3L</li></th>  
        </tr>  
        <tr>  
            <th>저장</th>  
            <th><li>512MB 낸드</li><li>microSD 카드 확장 지원</li></th>
        </tr>  
        <tr>  
            <th>네트워킹</th>  
            <th><li>2 × 100M 이더넷</li></th>  
        </tr>  
        <tr>  
            <th>비디오 출력</th>  
            <th><li>1 x MIPI DSI (2레인 1.5Gbps)</li></th>  
        </tr>  
        <tr>  
            <th>오디오</th>  
            <th><li>1 × 스피커</li><li>1 × 마이크</li></th>  
        </tr>  
        <tr>  
            <th>USB 인터페이스</th>  
            <th><li>1 × 유형 C(전원 및 프로그래밍 전용)</li>  
            <li>1 × USB2.0 호스트</li></th>  
        </tr>  
        <tr>  
            <th>40-핀</th>  
            <th><li>주변 장치 연결을 위해 Raspberry Pi 40핀과 부분적으로 호환됩니다.</li><li>UART/SPI/I2C/I2S/PWM/5V 전원/3.3V 전원 지원</li></th>  
        </tr>  
        <tr>  
            <th>전원공급장치</th>  
            <th><li>DC 입력 12V/1A</li><li>5V/2A를 입력하세요.</li></th>  
        </tr>  
        <tr>  
            <th>버튼</th>  
            <th><li>1x Maskrom 키(maskrom 깜박임 모드로 들어감)</li></th>  
        </tr>  
        <tr>  
            <th>OS</th>  
            <th><li>Rockchip에서 공식 지원: Buildroot</li><li>기타 이미지: Ubuntu, Debian, Armbian</li></th>
        </tr>  
        <tr>  
            <th>치수</th>  
            <th><li>92 mm x 62mm</li></th>  
        </tr>  
        <tr>  
            <th>작동 온도</th>  
            <th><li>-40℃ ~ 85℃</li></th>  
        </tr>  
    </tbody>  
</table>  

### RK3506J 블록 다이어그램   {#rk3506j-block-diagram}
<details>  
    <summary>  
      RK3506J 블록 다이어그램  
    </summary>  
        <img  
  src="/img/forge/rk3506j.png"  
  alt="rk3506j block diagram"  
  className="session-details-live-video"/>  
</details>  

### 핀 정의   {#pin-definitions}
<details>
    <summary>
     40-PIN 헤더（2.54mm）
    </summary>
       
<div className='gpio_style'>  

| GPIO 숫자 |  기능  |   핀    |  핀     |  기능  | GPIO 숫자 |  
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: |   
|             |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |             |  
|     4     |   RM_IO4/SAI0_SDI0/GPIO0_A4_d| <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |           |             |
|     5     | RM_IO5/SAI0_SDI1/GPIO0_A5_d  |  <div className='green'>5</div>  | <div className='black'>6</div>  |    GND    |           |             |
|59|DSMC_SLV_RDYN/RM_IO31/UART5_RX_M1<br/>FLEXBUS0_D0/DSMC_CSN3/VO_LCDC_D0<br/>GPIO1_D3_d |  <div className='green'>7</div>  | <div className='green'>8</div>  |<div className='orange-txt'>UART0_TX</div>RM_IO22/JTAG_TCK_M1/GPIO0_C6_u   |     22      |
||GND|  <div className='black'>9</div>  | <div className='green'>10</div> |<div className='orange-txt'>UART0_RX</div>RM_IO23/JTAG_TMS_M1/GPIO0_C7_u  |     23  |
|58|DSMC_SLV_CSN0/RM_IO30/UART5_TX_M1<br/>FLEXBUS0_D1/DSMC_CSN2/VO_LCDC_D1<br/>GPIO1_D2_d| <div className='green'>11</div>  |<div className='green'>12</div>|GPIO1_D1_d/DSMC_SLV_D7<br/>RM_IO29UART5_RTSN_M1/DSM_AUD_LP_M0<br/>FLEXBUS0_D2/DSMC_DQS1/VO_LCDC_D2|57|
| 52 |DSMC_SLV_D2/FLEXBUS0_D7<br/>DSMC_D11/VO_LCDC_D7<br/>GPIO1_C4_d | <div className='green'>13</div>  | <div className='green'>14</div> |GPIO1_C5_d<br/>DSMC_SLV_D3/FLEXBUS0_D6<br/>DSMC_D12/VO_LCDC_D6|53|
|51  |DSMC_SLV_D1/RM_IO28/SAI2_SDO_M1<br/>FLEXBUS1_CSN_M5/FLEXBUS0_D8<br/>DSMC_D10/VO_LCDC_D8<br/>GPIO1_C3_d | <div className='green'>15</div>  | <div className='green'>16</div> |GPIO1_C2_d<br/>DSMC_SLV_D0/RM_IO27SAI2_SDI_M1<br/>FLEXBUS0_CSN_M5/DSM_AUD_RP_M0<br/>FLEXBUS0_D9/DSMC_D9/VO_LCDC_D9| 50 |
|  |  +3.3V | <div className='red'>17</div> | <div className='green'>18</div> |GPIO1_C1_d/DSMC_SLV_DQS0/SAI2_MCLK_M1<br/>FLEXBUS1_CSN_M4/DSM_AUD_RN_M0<br/>FLEXBUS0_CLK/DSMC_D8/VO_LCDC_D10    |  49 |
| 48 |DSMC_SLV_CLK/FLEXBUS0_CSN_M4<br/>DSMC_INT1/FLEXBUS1_CLK<br/>DSMC_RESETN/VO_LCDC_D11<br/>GPIO1_C0_d| <div className='green'>19</div>  | <div className='green'>20</div> |SARADC_IN2/GPIO4_B2_z| 138  |
| 46 |FLEXBUS0_CSN_M3/FLEXBUS0_D11<br/>FLEXBUS1_D14/DSMC_CSN0<br/>VO_LCDC_D13/GPIO1_B6_d| <div className='green'>21</div>  | <div className='green'>22</div> |GPIO1_B7_d<br/>FLEXBUS1_CSN_M3/FLEXBUS0_D10<br/>FLEXBUS1_D15/DSMC_RDYN/VO_LCDC_D1 | 47  |
| 44 |FLEXBUS0_CSN_M2/FLEXBUS0_D13<br/>FLEXBUS1_D12/DSMC_D6<br/>VO_LCDC_D15GPIO1_B4_d| <div className='green'>23</div>  | <div className='green'>24</div> |GPIO1_B5_d<br/>FLEXBUS1_CSN_M2/FLEXBUS0_D12<br/>FLEXBUS1_D13/DSMC_D7/VO_LCDC_D14 | 45 |
| |  GND | <div className='black'>25</div>  | <div className='green'>26</div> |GPIO1_B3_d<br/>RM_IO26/SAI2_LRCK_M1FLEXBUS1_CSN_M1<br/>FLEXBUS0_D14/FLEXBUS1_D11<br/>DSMC_INT3/VO_LCDC_D16|     43      |
|  41 |RM_IO24/UART5_CTSN_M1<br/>FLEXBUS1_CSN_M0/FLEXBUS1_D9<br/>DSMC_CSN1/VO_LCDC_D184<br/>GPIO1_B1_d|  <div className='green'>27</div>  | <div className='green'>28</div> |GPIO1_B2_d<br/>RM_IO25/SAI2_SCLK_M1FLEXBUS0_CSN_M1<br/>FLEXBUS0_D15/FLEXBUS1_D10<br/>DSMC_INT2/VO_LCDC_D17| 42 |
|40  |FLEXBUS0_CSN_M0/FLEXBUS1_D8<br/>DSMC_D5/VO_LCDC_D19<br/>GPIO1_B0_d| <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |           |
|38 |FLEXBUS1_D6/DSMC_D3<br/>VO_LCDC_D21/GPIO1_A6_d| <div className='green'>31</div>  | <div className='green'>32</div> |GPIO1_A7_d/FLEXBUS1_D7<br/>DSMC_D4/VO_LCDC_D20|    39     |
| 37  |FLEXBUS1_D5/DSMC_D2VO_LCDC_D22<br/>GPIO1_A5_d| <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |      |
| 35  |FLEXBUS1_D3/DSMC_D0/VO_LCDC_CLK<br/>GPIO1_A3_d| <div className='green'>35</div>  | <div className='green'>36</div> |GPIO1_A4_d/FLEXBUS1_D4<br/>DSMC_D1/VO_LCDC_D23   |    36      |
|33 |DSMC_SLV_INT/DSMC_INT0<br/>FLEXBUS1_D1/DSMC_CLKN<br/>VO_LCDC_VSYNC/GPIO1_A1_d | <div className='green'>37</div>  | <div className='green'>38</div> |GPIO1_A2_d/FLEXBUS1_D2<br/>DSMC_DQS0/VO_LCDC_HSYNC|     34     |
| |  GND | <div className='black'>39</div>  | <div className='green'>40</div> |GPIO1_A0_d/FLEXBUS1_D0<br/>DSMC_CLKP/VO_LCDC_DEN|     32     |

</div>  
</details>


<details>
    <summary>
    14-PIN 헤더（2.54mm）
    </summary>

| 핀  | 과제   | 설명                          | 핀  | 과제   | 설명                          |
    :--------: | :---------: | :--------: |  :--------: |  :--------: |  :--------: | 
| 1    | RS485_A      | RS485 차동 신호(양성) | 2    | RS485_B      | RS485 차동 신호(음수) |
| 3    | CAN_L        | CAN 버스 차등 낮음             | 4    | CAN_H        | CAN 버스 차등 높음            |
| 5    | GND          | 시스템 접지                        | 6    | GND          | 시스템 접지(이중화 설계)     |
| 7    | MICIN_P      | 마이크 입력 포지티브(차동) | 8    | MICIN_N      | 마이크 입력 네거티브(차동) |
| 9    | MICIN_P      | 마이크 입력 양극(대체 채널) | 10   | MICIN_N      | 마이크 입력 네거티브(대체 채널) |
| 11   | GND          | 오디오 신호 접지                  | 12   | VBAT_RTC     | RTC 배터리 전원 입력              |
| 13   | SPK_P        | 스피커 출력 양극(차동 드라이브) | 14   | SPK_N        | 스피커 출력 네거티브(차동 드라이브) |

</details>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## 개발 리소스   {#development-resources}

### SDK 소스 코드 {#sdk-source-code}

<SdkSourceCards model="forge1" />

### 메인라인 Linux와 ArmSoM SDK {#linux-support}

**첫 부팅** — 부팅 매체에 맞는 SD 카드용 또는 NAND용 Forge1 Buildroot 이미지를 선택하세요. 두 이미지 모두 Linux 6.1을 사용합니다. 같은 패키지에 들어 있는 커널과 장치 트리를 함께 사용하세요.

**메인라인 개발** — 메인라인 Linux에 포함된 파일은 [`rk3506j-armsom-forge1.dts`](https://github.com/torvalds/linux/blob/master/arch/arm/boot/dts/rockchip/rk3506j-armsom-forge1.dts)입니다. 이 파일은 이더넷 컨트롤러 두 개, SPI NAND, SD 카드 인터페이스 및 UART0을 기술합니다. 사용할 보드 리비전과 커널에서 USB, CAN, RS485 및 디스플레이를 각각 검증하세요.

**실행 중인 시스템 확인** — 보드 터미널에서 커널 버전, 로드된 장치 트리의 모델명과 네트워크 인터페이스를 확인하세요. 모델명만으로는 커널 출처를 알 수 없습니다. 포트별로 연결 상태를 점검하세요.

```sh
uname -r
cat /proc/device-tree/model && echo
ls /sys/class/net
```

<span id="flash-images" className="armsom-section-anchor" />

### 공식 이미지 {#official-image}

ArmSoM 공식 이미지를 보드별로 정리합니다. Google 드라이브에서 다음을 엽니다. `ArmSoM-Forge1/software` Forge1 이미지를 찾으세요. [이미지 플래싱 가이드](/getting-start/flash-img)

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" className="btn">
  <span>구글 드라이브 링크</span>
</a>

| 로고 | 시스템 이미지 | 다운로드 |
| :---: | :---: | :---: |
| ![Buildroot](/img/forge/buildroot-logo.png) | **Buildroot의 경우 Forge1**<br/>Linux 6.1 SD 카드 또는 NAND 플래시용 이미지. SDK는 LVGL, RT-Thread 4.1, 베어 메탈 애플리케이션 및 이기종 다중 처리(AMP)를 지원하며 PREEMPT_RT 및 Xenomai에 대한 실시간 패치를 포함합니다. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu의 경우 Forge1**<br/>Google 드라이브의 Forge1 제품 폴더에서 릴리스에 대한 Ubuntu 이미지를 선택하세요. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Debian](/img/sige/debian12-1.png) | **Debian의 경우 Forge1**<br/>사용 가능한 Debian 릴리스 및 데스크톱 변형을 보려면 Forge1 제품 폴더에서 파일 이름을 확인하세요. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### 제3자 시스템 {#third-party-system}

| 로고 | 설명 | 다운로드 |
| :---: | :---: | :---: |
| ![Armbian](/img/armbian-logo.png) | **Armbian의 경우 Forge1**<br/>Armbian는 단일 보드 컴퓨터용 Linux 이미지를 구축하기 위한 프레임워크입니다. 이는 보드별 커널과 사용자 공간 선택을 결합하여 부팅 가능한 시스템을 생성합니다. Debian 또는 Ubuntu를 기반으로 사전 구축된 이미지를 Forge1에 사용할 수 있습니다. | [Armbian Forge1 다운로드](https://armbian.com/boards/armsom-forge1) |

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
                <h2>Forge1 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Forge1 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>Forge1 SMD</h2>
        </div>
    </div>
</a>
</div>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## 사용설명서   {#user-manual}

<span id="flash-tools" className="armsom-section-anchor" />

### 도구 준비 {#tools-preparation}

ArmSoM-Forge1 보드를 준비하고 전원 공급 방법을 하나 선택합니다. 부팅에 사용할 저장 매체에 맞춰 아래 장비를 준비하세요.

| 용도 | 준비물 |
| --- | --- |
| 전원 공급 (하나 선택) | 12 V DC 어댑터(원형 플러그 외경 5.5 mm, J1 잭 중심 핀 지름 2.0 mm) 또는 5 V / 2 A USB-C 전원 공급 장치. |
| microSD로 부팅 | 시스템 이미지를 기록한 8 GB 이상, Class 10 이상의 microSD(TF) 카드. 직접 이미지를 기록하려면 PC와 카드 리더기도 필요합니다. |
| 보드에 장착된 저장 장치로 부팅 | 보드에 장착된 저장 장치를 사용합니다. 이미지를 기록할 때는 USB-C 데이터 케이블로 PC와 Forge1의 USB-C 프로그래밍 포트를 연결합니다. |

**용도별 주변 기기**

| 용도 | 준비물 |
| --- | --- |
| 시리얼 디버깅 | 부팅 로그 확인과 콘솔 접속을 위한 USB–TTL 시리얼 케이블. |
| 유선 네트워크 | Forge1을 라우터 또는 스위치에 연결할 이더넷 케이블. |

#### 액세서리 {#accessories}
우리는 컴퓨터에서 최적의 성능을 얻을 수 있도록 공식 액세서리 ​​ArmSoM-Sige​​를 디자인했습니다.

<div class="cards">
  <a href="./armsom-display-7-hd" class="card-link">
    <div class="card">
      <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-7hd.png')} alt="Card Image"/>
      </div>
      <div class="card-content">
        <h2>디스플레이-7-HD</h2>
        <p>엔터테인먼트 시스템 및 정보 대시보드와 같은 대화형 프로젝트를 위해 설계된 7인치 터치스크린 디스플레이입니다.</p>
      </div>
    </div>
  </a>
</div>

<span id="doc-section-5" className="armsom-section-anchor" />

### 이미지 기록 방법 {#image-flashing}

<FlashOptions model="forge1" />

<span id="doc-section-6" className="armsom-section-anchor" />

## 인터페이스 및 성능 테스트 {#interface-usage}

ArmSoM-Forge1 제품을 처음 사용하는 경우, 이후 콘텐츠를 더 잘 이해할 수 있도록 하드웨어 인터페이스를 숙지하시기 바랍니다.  

| 하드웨어 인터페이스 | [Forge1](./armsom-forge1#hardware-interfaces) |  
|--------------------|-----------------------------------------------|  

### 디버그 시리얼    {#debug-serial}
아래와 같이 USB-TTL 직렬 케이블을 연결합니다.  

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)  

<div className="armsom-image-caption">armsom-sige7-디버그</div>


| Forge1 핀       | 연결 | 직렬 모듈 |  
|------------------|------------|---------------|  
| **GND** (핀 6)  | →          | GND           |  
| **TX** (핀 8)   | →          | RX            |  
| **RX** (핀 10)  | →          | TX            |  

### 이더넷   {#ethernet}
1. 이더넷 케이블의 한쪽 끝을 Forge1의 이더넷 포트에 연결하고 다른 쪽 끝을 라우터에 연결하세요. 네트워크를 사용할 수 있는지 확인하세요.  
2. 시스템은 시작 시 DHCP를 통해 이더넷 인터페이스에 IP 주소를 자동으로 할당합니다.  
3. Forge1의 Linux 시스템에서 IP 주소를 보려면:  
```bash  
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000  
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00  
    inet 127.0.0.1/8 scope host lo  
       valid_lft forever preferred_lft forever  
2: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN group default qlen 10  
    link/can  
3: eth0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000  
    link/ether 9e:06:ad:d5:e3:91 brd ff:ff:ff:ff:ff:ff  
4: eth1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000  
    link/ether 7e:09:de:1d:0c:46 brd ff:ff:ff:ff:ff:ff  
    inet 192.168.1.150/24 brd 192.168.1.255 scope global dynamic noprefixroute eth1  
       valid_lft 43173sec preferred_lft 37773sec  
```  

4. 사용 `ping` 네트워크 연결을 확인하는 명령(누름 `Ctrl+C` 종료하려면):  
```bash  
armsom@armsom:~$ ping www.baidu.com
PING www.baidu.com (183.2.172.17): 56 data bytes  
64 bytes from 183.2.172.17: seq=0 ttl=52 time=10.838 ms  
...  
^C  
--- www.baidu.com ping statistics ---  
6 packets transmitted, 6 received, 0% packet loss  
```  

### USB 인터페이스   {#usb-interface}
| 모델   | Forge1 |  
|---------|--------|  
| **USB** | 1× Type-C(PD 및 프로그래밍), 1× USB 2.0 HOST |  

**USB 저장 장치 테스트**  
1. USB 플래시 드라이브 또는 외장 HDD를 Forge1의 USB 포트에 삽입하세요.  
2. 다음을 사용하여 감지를 확인합니다.  
```bash  
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name  
   8        0  122880000 sda  
```  
3. USB 드라이브를 마운트합니다:  
```bash  
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```  
4. 사용법과 마운트 지점을 확인하세요.  
```bash  
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test  
```  

### 오디오   {#audio}
**오디오 장치 나열**  
```bash  
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****  
card 0: rockchiprk730 [rockchip-rk730], device 0: dailink-multicodecs HiFi-0  
```  

**녹음**  
```bash  
arecord -D hw:0,0 -f S16_LE -t wav -c2 -r 16000 -d 3 t.wav  
```  

**재생**  
```bash  
aplay t.wav  
```  

### RTC   {#rtc}
• Forge1에는 **LK8563S RTC IC**.  
• 2핀 RTC 배터리를 삽입하여 RTC에 전원을 공급합니다.  

**RTC 장치 확인**  
```bash  
armsom@armsom:~$ sudo dmesg | grep rtc
[    6.407133] rtc-hym8563 6-0051: registered as rtc0  
```  

**시스템 시간을 RTC에 동기화**  
```bash  
armsom@armsom:~$ sudo hwclock -r                # Read RTC time
armsom@armsom:~$ sudo hwclock -w                # Write system time to RTC
armsom@armsom:~$ sudo poweroff
```  

**재접속 후 확인**  
RTC 배터리를 다시 연결한 후:  
```bash  
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:35:40.461910+00:00  
armsom@armsom:~$ date
Fri Nov 3 10:36:01 UTC 2023  
```  

### MIPI DSI   {#mipi-dsi}
**최대 해상도**: 1280x1280@60fps.  

![armsom-forge1-display](/img/forge/armsom-forge1-display.jpg)

<div className="armsom-image-caption">armsom-forge1-디스플레이</div>


### CAN FD   {#can-fd}
**네트워크 인터페이스 나열**  
```bash  
armsom@armsom:~$ ifconfig -a
can0: <NOARP,MTU=16> ...  
```  

**CAN 구성**  
```bash  
ip link set can0 down  
ip link set can0 type can bitrate 1000000 dbitrate 3000000 fd on  
ip -details link show can0  
ip link set can0 up  
```  

**CAN FD 테스트**  
• **표준 프레임 보내기**:  
  ```bash  
  cansend can0 123##1DEADBEEF  
  ```  
• **확장 프레임 보내기**:  
  ```bash  
  cansend can0 00000123##1DEADBEEF  
  ```  
• **CAN 메시지 모니터링**:  
  ```bash  
  candump can0 &  
  ```  

## 제품 인증서 {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

## 가용성   {#availability}
는 **Forge1** 최소한 생산이 유지될 때까지 **5월 2035**.

## 샘플 구매 {#purchase-samples}
ArmSoM 공식 웹사이트: [https://www.armsom.org/product-page/forge1](https://www.armsom.org/product-page/forge1)

ArmSoM 공식 AliExpress 매장: [https://aliexpress.com/item/3256807356692995.html](https://aliexpress.com/item/3256807356692995.html) 

ArmSoM 공식 타오바오 매장: [https://item.taobao.com/item.htm?id=895906881225](https://item.taobao.com/item.htm?id=895906881225)

OEM 및 ODM의 경우 다음 연락처로 문의하세요. sales@armsom.org

## 다른 사람들은 Forge1에 대해 어떻게 말합니까? {#what-do-others-say-about-the-forge1}

- [CNX](https://www.cnx-software.com/2025/03/26/armsom-forge1-industrial-rockchip-rk3506j-sbc/): $23 ArmSoM Forge1 산업용 SBC는 Rockchip RK3506J SoC로 구동됩니다.
- [그포스](https://news.itsfoss.com/armsom-forge1/): ArmSoM의 Forge1은 임베디드 및 멀티미디어 애플리케이션을 위한 다목적 솔루션처럼 보입니다.
- [전자 연구실](https://www.electronics-lab.com/armsom-forge1-sbc-features-rockchip-rk3506j-soc-with-cortex-a7-m0-cores-for-industrial-and-audio-applications/)：ArmSoM Forge1 SBC 기능 Rockchip RK3506J 산업용 및 오디오 애플리케이션용 Cortex-A7/M0 코어 탑재 SoC
- [노트북 수표](https://www.notebookcheck.com/Forge1-Neue-IoT-Alternative-zum-Raspberry-Pi-startet-guenstig.986743.0.html)：Forge1: Neue IoT-Alternative zum Raspberry Pi 시작하기
- [타오프맥](https://taoofmac.com/space/reviews/2025/07/26/2145)：암썸 Forge1
- [플라티마 팅커스](https://www.youtube.com/watch?v=dwth8_nQvG4): ArmSoM Forge1 및 Sige7 - 제가 테스트한 최고의 ARM SBC입니다!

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
