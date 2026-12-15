---
title: "ArmSoM CM1 | RK3506J 산업용 컴퓨팅 모듈 문서"
image: /img/armsom-social-card.png
description: "ArmSoM-CM1은 RK3506J 트라이 코어 Cortex-A7 애플리케이션 프로세서를 갖춘 산업용 등급 제품입니다. -40°C~85°C의 온도 범위에서 작동하며 산업용 게이트웨이, HMI, PLC, 휴대용 POS 시스템 및 가전 제품 디스플레이 제어 애플리케이션용으로 특별히 설계되었습니다."
keywords: [armsom, armsom-CM1, RK3506J Development Boards, RK3506J Core board, rockchip]
sidebar_label: "CM1"
sidebar_position: 5
slug: /armsom-cm1
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="armsom-cm1-and-cm1-io-development-kit" className="armsom-section-anchor" />

<ProductIntro model="cm1" title="ArmSoM-CM1 및 CM1-IO 개발 키트" />

<span id="product-introduction" className="armsom-section-anchor" />

## 제품소개 {#11-product-introduction}

ArmSoM-CM1은 Rockchip RK3506J(3코어 Cortex-A7 + 단일 코어 Cortex-M0)을 기반으로 하는 컴퓨터 온 모듈(COM)입니다. SAI, USB2 OTG, RMII 및 CAN와 같은 다양한 주변 장치 인터페이스 세트가 특징입니다. 이 모듈은 최소 시스템 요구 사항을 충족하며 온보드 Type-C 전원 및 프로그래밍 포트, MIPI DSI 디스플레이 인터페이스 및 SD 카드 확장 슬롯을 포함합니다.

ArmSoM-CM1 키트는 CM1-IO 캐리어 보드와 쌍을 이루는 CM1 모듈로 구성되어 더욱 풍부한 주변 장치 리소스를 제공합니다. 듀얼 10/100 이더넷 포트, 듀얼 USB2.0 호스트 포트, 온보드 Wi-Fi, MIPI DSI 디스플레이 인터페이스, 헤드폰 잭, 마이크 입력 및 72 GPIOs는 코어 모듈에서 라우팅됩니다.

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1.jpg" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1.jpg" alt="CM1 module and development kit" loading="lazy" /></a><figcaption>CM1 모듈 및 개발 키트 · 이미지를 보려면 클릭하세요.</figcaption></figure>

ArmSoM-CM1 키트 개발 제품군은 다음을 제공합니다. **풀스택 Linux 시스템 개발 문서** 그리고 **오픈 소스 소프트웨어 리소스**. 기업 고객은 최종 제품 개발을 위한 핵심 모듈을 직접 구매할 수 있습니다. ArmSoM 배달 **완전한 시스템 소스 코드** (커널 사용자 정의 패치, 주변 장치 드라이버 및 도구 체인 포함)을 오픈 소스 하드웨어로 제공하여 고객 제품 개발 주기를 크게 가속화합니다.

기업 개발 효율성을 극대화하고 R&D 주기를 단축하기 위해 다음 사항을 체계적으로 통합합니다. **전체 라이프사이클 개발 리소스** 핵심 모듈 사용자의 경우:

​1. **하드웨어 설계 자산**
- 코어 모듈/캐리어 보드 참조 회로도(고속 신호 무결성 설계 지침 포함)
- 기계 구조 3D 모델(STEP 형식)
- 주요 구성요소 설치 공간 라이브러리
- 산업용 커넥터 사양 및 인터페이스 정의 매뉴얼

​2. **소프트웨어 제공 제품군**
- 사전 검증된 공장 시스템 이미지(Buildroot로 구축)
- 크로스 컴파일 툴체인
- 보드 지원 패키지(BSP) 및 장치 트리 구성 템플릿
- 모듈형 주변 장치 드라이버 개발 프레임워크

## 응용 분야 {#12-application-areas}

RK3506J는 산업 제어, 스마트 기기 디스플레이 제어, HMI(Human-Machine Interface), 산업 정보 및 데이터 처리 등 다양한 분야에 걸쳐 폭넓게 적용됩니다.

<span id="product-hardware" className="armsom-section-anchor" />

## 하드웨어 정보 {#hardware-information}

### CM1 하드웨어 인터페이스 {#cm1-hardware-interfaces}

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1-front&back1.jpg" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1-front&back1.jpg" alt="CM1 module interfaces" loading="lazy" /></a><figcaption>CM1 모듈 인터페이스 · 이미지를 보려면 클릭하세요</figcaption></figure>

### CM1 하드웨어 사양 {#cm1-hardware-specifications}

<table className="armsom-spec-table">
    <thead>
        <tr>
            <th>카테고리</th>
            <th>사양</th>
            <th>카테고리</th>
            <th>사양</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th scope="row">SOC</th>
            <td><li>록칩 RK3506j</li></td>
            <th scope="row">CPU</th>
            <td><li>RK3506 트라이코어 Cortex-A7 프로세서 및 싱글코어 Cortex-M0</li></td>
        </tr>
        <tr>
            <th scope="row">GPU</th>
            <td><li>2D 그래픽 엔진</li><li>통합된 고성능 2D 가속 하드웨어</li></td>
            <th scope="row">메모리</th>
            <td><li>256/512MB DDR3L</li></td>
        </tr>
        <tr >
            <th scope="row">저장</th>
            <td><li>256/512MB 낸드 플래시</li><li>MicroSD 카드 확장 지원</li></td>
            <th scope="row">비디오 출력</th>
            <td><li>1 x MIPI DSI (2레인, 1.5Gbps)</li></td>
        </tr>
        <tr>
            <th scope="row">40-핀 및 44-핀</th>
            <td><li>RK3506J 칩의 나머지 모든 기능을 노출합니다.</li></td>
            <th scope="row">버튼</th>
            <td><li>1x Maskrom 키(maskrom 프로그래밍 모드로 들어가기 위한 것)</li></td>
        </tr>
        <tr>
            <th scope="row">전원공급장치</th>
            <td><li>C형 5V</li></td>
            <th scope="row">OS 지원</th>
            <td><li>Rockchip에서 공식 지원: Buildroot</li></td>
        </tr>
        <tr>
            <th scope="row">치수</th>
            <td><li>70 mm x 42mm</li></td>
            <th scope="row">작동 온도</th>
            <td><li>-40°C ~ 85°C</li></td>
        </tr>
    </tbody>
</table>

### CM1-IO 하드웨어 인터페이스 {#cm1-io-hardware-interface}
![ArmSoM CM1-IO](/img/cm/armsom-cm1-io.jpg)

<div className="armsom-image-caption">ArmSoM CM1-IO</div>


### CM1-IO 하드웨어 사양 {#cm1-io-hardware-specifications}

<table className="armsom-spec-table">
    <thead>
        <tr>
            <th>카테고리</th>
            <th>사양</th>
            <th>카테고리</th>
            <th>사양</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th scope="row">40-PIN 및 44-PIN 암 헤더</th>
            <td><li>나머지 핵심 모듈 기능 확장</li></td>
            <th scope="row">40-PIN 헤더</th>
            <td><li>풍부한 액세서리 주변 장치 연결을 위해 Raspberry Pi 40핀과 부분적으로 핀 호환 가능</li><li>UART/SPI/I2C/I2S/PWM/5V 전원/3.3V 전원 지원</li></td>
        </tr>
        <tr>
            <th scope="row">USB 인터페이스</th>
            <td><li>1 × C형(전원 및 프로그래밍 전용)</li>
            <li>2 × USB2.0 호스트</li></td>
            <th scope="row">네트워킹</th>
            <td><li>2 × 10/100 이더넷 포트</li><li>1 × WiFi5/BT4.2</li></td>
        </tr>
        <tr>
            <th scope="row">오디오</th>
            <td><li>1 × 오디오 잭(헤드폰/마이크)</li></td>
            <th scope="row">12-PIN 헤더</th>
            <td><li>RS485/CAN/MICIN/SPK 지원</li></td>
        </tr>
        <tr>
            <th scope="row">전원공급장치</th>
            <td><li>C형 5V</li><li>DC 12V 잭</li></td>
            <th scope="row">OS 지원</th>
            <td><li>Rockchip에서 공식 지원: Buildroot</li></td>
        </tr>
        <tr>
            <th scope="row">치수</th>
            <td><li>100 mm x 70mm</li></td>
            <th scope="row">작동 온도</th>
            <td><li>-40°C ~ 85°C</li></td>
        </tr>
    </tbody>
</table>

### RK3506j 블록 다이어그램 {#rk3506j-block-diagram}
<details>
    <summary>
      RK3506j 블록 다이어그램
    </summary>
        <img
  src="/img/forge/rk3506j.png"
  alt="rk3506j block diagram"
  className="session-details-live-video"/>
</details>

### 핀 정의 {#pin-definitions}

<details>
    <summary>
     40-PIN 헤더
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
    12-PIN 헤더
    </summary>

| 핀  | 과제   | 설명                  | 핀  | 과제   | 설명                  |
    :--------: | :---------: | :--------: |  :--------: |  :--------: |  :--------: | 
| 1    | RS485_A      | RS485 차동 신호(+) | 2    | RS485_B      | RS485 차동 신호(-) |
| 3    | CAN_L        | CAN 버스 차동 신호(낮음) | 4    | CAN_H        | CAN 버스 차동 신호(높음) |
| 5    | GND          | 시스템 접지              | 6    | VBAT_RTC    | RTC 실시간 시계 배터리 입력 |
| 7    | MICIN_P      | 마이크 입력(+)(차동) | 8    | MICIN_N      | 마이크 입력(-)(차동) |
| 9    | MICIN_P      | 마이크 입력(+)(대체 채널) | 10   | MICIN_N      | 마이크 입력(-)(대체 채널) |
| 11   | SPK_P        | 스피커 출력(+)(차동) | 12  | SPK_N        | 스피커 출력(-)(차동) |
</details>

### FLEXBUS {#flexbus}
<details>
    <summary>
    FLEXBUS 대응
    </summary>

| J8002 핀 | 과제  |    GPIO 숫자     | FlexBUS0 |
 :--------: | :---------: | :--------: |  :--------: | 
| 1~8  | DSMC_* / FLEXBUS1_D0~D7  | GPIO1_A0~A7 | 입력만 가능       |
| 9    | DSMC_D5 / FLEXBUS1_D8    | GPIO1_B0    | FLEXBUS0_CSN_M0  |
|11    | CAN1_TX / FLEXBUS1_D10   | GPIO1_B2    | FLEXBUS0_D15
|12~16 | CAN1_RX … DSMC_RDYN      | GPIO1_B3~B7 | FLEXBUS0_D14~D10 |
|18    | DSM_AUD_RN               | GPIO1_C1    | FLEXBUS0_CLK     |
|19    | DSM_AUD_RP               | GPIO1_C2    | FLEXBUS0_D9      |
|20~24 | MIPI_DSI_TE ~ RMII1_RSTn | GPIO1_C3~C7 | FLEXBUS0_D8~D4   |
|25    | USB20_OTG1_DRV_H         | GPIO1_D0    | FLEXBUS0_D3      |
|26    | UART4_RTSN               | GPIO1_D1    | FLEXBUS0_D2      |
|27    | UART4_RX                 | GPIO1_D2    | FLEXBUS0_D1      |
|28    | UART4_TX                 | GPIO1_D3    | FLEXBUS0_D0      |
</details>

우리는 최고의 제품은 사용자와의 깊은 대화에서 나온다고 늘 믿어왔습니다. ArmSoM-CM1 문서에서 개선이 필요한 부분을 예리하게 찾아내고 적극적으로 구축한 오픈 소스 커뮤니티의 실무자에게 감사드립니다. 
[ArmSoM CM1 — 클로드 코드 플러그인](https://github.com/savaughn/armsom) 이를 통해 사용자는 ArmSoM-CM1의 FLEXBUS 매핑을 더 쉽게 명확하게 이해할 수 있습니다.

<span id="product-resources" className="armsom-section-anchor" />

## 개발 리소스 {#development-resources}

### SDK 소스 코드 {#sdk-source-code}
<div class="cards">
    <a href="https://github.com/ArmSoM/rk3506-rkr4.2-sdk" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>소스 코드</h2>
                <p>ARM 개발 보드용 Linux</p>
            </div>
        </div>
    </a>
</div>

<span id="flash-images" className="armsom-section-anchor" />

### 공식 이미지 {#official-images}

ArmSoM 팀은 공식 CM1 운영 체제의 기반으로 Buildroot를 사용합니다. [시스템 이미지를 플래시하는 방법은 무엇입니까?](/getting-start/flash-img)📤

다음 시스템은 ArmSoM에 의해 테스트되고 검증되었습니다.

클라우드 드라이브 주소:

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>구글 드라이브 링크</span>
</a>

| 로고 | 설명 | 다운로드|
|:--------: | :---------: | :--------: |
|빌드루트 | **CM1에 대한 루트 빌드:** <br/> Linux 커널 6.1, RT-Thread 지원 4.1, <br/> 베어 메탈 프로그램 지원, 멀티 코어 이기종 AMP 지원, <br/> Preempt-RT/Xenomai 실시간 패치, <br/> 경량 UI 프레임워크 LVGL. |[Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### 하드웨어 리소스 {#hardware-resources}

CM1 회로도, DXF 파일 및 기타 하드웨어 리소스를 받으세요.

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
                <h2>CM1 SCH</h2>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>CM1 2D 도면</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>CM1 참조 지정자 지도</h2>
        </div>
    </div>
</a>
</div>

<span id="product-manual" className="armsom-section-anchor" />

## 사용설명서 {#user-manual}

:::tip

다음 텍스트는 CM1 키트를 사용하여 CM1+CM1-IO를 나타냅니다.

:::

<span id="flash-tools" className="armsom-section-anchor" />

### 도구 준비 {#tool-preparation}

키트 전원을 준비한 뒤 내장 NAND 또는 microSD 중 하나를 부팅 매체로 선택합니다. 나머지 장비는 사용 목적에 따라 준비하세요.

| 사용 목적 | 준비물 |
| --- | --- |
| 키트 전원 | CM1 + CM1-IO V1.1 및 12 V DC / 2 A 전원 어댑터. 외경이 5.5 mm이고 잭의 중심 핀(직경 2.0 mm)에 맞는 원형 플러그를 사용합니다. |
| 내장 NAND에 이미지 쓰기 | 데이터 전송을 지원하는 USB-C 케이블로 CM1의 USB-C 포트와 PC를 연결합니다. 이미지를 쓰는 동안 전원을 유지하세요. |
| microSD로 부팅 | 용량 8 GB 이상, Class 10 이상인 microSD(TF) 카드와 카드 리더기. |
| 선택 주변기기 | 직렬 콘솔에는 USB-TTL 어댑터를 사용합니다. 필요에 따라 이더넷 케이블, LCD, 0.8 mm 단자용 오디오 케이블 또는 3.5 mm 헤드폰을 준비합니다. |

ArmSoM에서 확인한 SanDisk 카드는 개발용 32 GB microSD, 상시 동작용 32 GB 차량 녹화·감시 카메라용 카드, 8 GB Class 10, 128 GB Class 10 microSDXC(48 MB/s)입니다.

#### 액세서리 {#accessories}

ArmSoM-CM1 키트용으로 디자인된 공식 액세서리는 컴퓨터에서 최고의 성능을 얻을 수 있도록 돕는 것을 목표로 합니다.

<div class="cards">
<a href="./armsom-display-7-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-7hd.png')} alt="ArmSoM Display 7 HD"/>
    </div>
    <div class="card-content">
        <h2>디스플레이-7-hd</h2>
        <p>엔터테인먼트 시스템 및 정보 대시보드와 같은 대화형 프로젝트에 적합한 7인치 터치스크린 디스플레이입니다.</p>
    </div>
</div>
</a>
</div>

### 전원 {#power-supply}

키트를 사용할 때는 CM1-IO 캐리어 보드의 DC 배럴 잭에 12 V 직류 전원을 연결합니다. CM1 모듈만 사용하는 경우에는 모듈의 USB-C 포트에 5 V를 공급할 수 있습니다.

### 이미지 기록 방법 {#selection-of-burning-method}

<FlashOptions model="cm1" />

## 인터페이스 및 성능 테스트 {#interface-usage}

CM1 키트를 처음 사용하시는 경우, 각 제품의 사용법을 숙지하시기 바랍니다. [하드웨어 인터페이스](#cm1-io-hardware-interface).

Buildroot에서 `root`로 로그인한 경우 아래 명령에서 `sudo`를 생략하세요.

### 디버그 포트 {#debug-port}


<img src="/img/cm/armsom-cm1-debug.png" alt="CM1-IO USB to TTL serial connection" width="400" style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

아래와 같이 USB를 TTL 직렬 케이블에 연결합니다.

| CM1-IO       | 연결하다  | 항구 |
| --------------- | ----- | ------ |
| **GND** (핀 6) | ---> | GND |
| **TX** (핀 8)  | ---> | RX |
| **RX** (핀 10) | ---> | TX |

PC는 또한 adb 디버깅을 위해 Type-C 인터페이스에 연결할 수 있습니다.

### gmac {#gmac}

1. 먼저, 이더넷 케이블의 한쪽 끝을 CM1 키트의 이더넷 인터페이스에 삽입하고, 케이블의 다른 쪽 끝을 라우터에 연결한 후 네트워크가 방해받지 않는지 확인하세요.
2. 시스템이 시작되면 다른 구성이 필요하지 않고 DHCP를 통해 이더넷 카드에 IP 주소가 자동으로 할당됩니다.
3. CM1 Kit의 Linux 시스템에서 IP 주소를 보는 명령어는 다음과 같습니다.
```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
2: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN group default qlen 10
    link/can
3: eth0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 16:b1:42:f4:f6:69 brd ff:ff:ff:ff:ff:ff
4: eth1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 32:81:2f:73:98:c8 brd ff:ff:ff:ff:ff:ff
5: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether cc:64:1a:61:e9:b5 brd ff:ff:ff:ff:ff:ff
```

4. ping 도구를 사용하여 네트워크가 연결되어 있는지 확인합니다.

네트워크 연결을 테스트하는 명령은 다음과 같습니다. Ctrl+C 단축키를 눌러 ping 명령을 중단할 수 있습니다.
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

### WIFI {#wifi}

#### 와이파이 스테이션 {#wifi-station}

Wi-Fi 스테이션 모드는 Wi-Fi 장치가 Wi-Fi 네트워크에 연결되어 다른 장치와 통신할 수 있도록 하는 작동 모드입니다.

<details className="armsom-terminal-details">
<summary>전체 명령 및 터미널 출력 보기</summary>

```bash
armsom@armsom:~$ sudo ifconfig wlan0 up #Open wlan0
armsom@armsom:~$ ifconfig -a
armsom@armsom:~$ ifconfig -a
can0 Link encap:UNSPEC HWaddr 00-00-00-00-00-00-00-00-00-00-00-00-00-00-00-00
NOARP MTU:16 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:10
RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:45

eth0 Link encap:Ethernet HWaddr 9E:3C:0C:CC:4D:1D
UP BROADCAST MULTICAST MTU:1500 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000
RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:54 Base address:0x2000

eth1 Link encap:Ethernet HWaddr A2:3C:0C:CC:4D:1D
UP BROADCAST MULTICAST MTU:1500 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000 RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:56 Base address:0x2000

lo Link encap:Local Loopback
inet addr:127.0.0.1 Mask:255.0.0.0
UP LOOPBACK RUNNING MTU:65536 Metric:1
RX packets:578 errors:0 dropped:0 overruns:0 frame:0
TX packets:578 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000
RX bytes:28940 (28.2 KiB) TX bytes:28940 (28.2 KiB)

wlan0 Link encap:Ethernet HWaddr CC:64:1A:61:E8:19
BROADCAST MULTICAST MTU:1500 Metric: 1
RX packets: 0 errors: 0 dropped: 0 overruns: 0 frame: 0
TX packets: 0 errors: 0 dropped: 0 overruns: 0 carrier: 0
collisions: 0 txqueuelen: 1000
RX bytes: 0 (0.0 B) TX bytes: 0 (0.0 B)
armsom@armsom:~$ connmanctl #Enter the Wi-Fi console
connmanctl> enable wifi #Enable Wi-Fi, enabled by default
connmanctl> agent on #Turn on the agent
connmanctl> scan wifi #Turn on Wi-Fi scanning, supports multiple scans
connmanctl> services #List scanned Wi-Fi networks
connmanctl> services
 TP-Link_210A         wifi_cc641a61e819_54502d4c696e6b5f32313041_managed_psk
    lulu                 wifi_cc641a61e819_6c756c75_managed_psk
    Triductor_5GAp       wifi_cc641a61e819_547269647563746f725f35474170_managed_none
    OrayBox-2.4G-FD5C    wifi_cc641a61e819_4f726179426f782d322e34472d46443543_managed_none
    R4R-2G               wifi_cc641a61e819_5234522d3247_managed_psk
                         wifi_cc641a61e819_hidden_managed_psk
    R3mini_Router2G      wifi_cc641a61e819_52336d696e695f526f757465723247_managed_psk
    R4R-5G               wifi_cc641a61e819_5234522d3547_managed_psk
    lulu_5G              wifi_cc641a61e819_6c756c755f3547_managed_psk
    OrayBox-5G-FD5C      wifi_cc641a61e819_4f726179426f782d35472d46443543_managed_none
    ydtx                 wifi_cc641a61e819_79647478_managed_psk
    Tri_Mesh_FH_         wifi_cc641a61e819_5472695f4d6573685f46485f_managed_psk
    Triductor_2GAp       wifi_cc641a61e819_547269647563746f725f32474170_managed_none
    R3mini_Router5G      wifi_cc641a61e819_52336d696e695f526f757465723547_managed_psk
    DIRECT-a4-HP M227f LaserJet wifi_cc641a61e819_4449524543542d61342d4850204d32323766204c617365724a6574_managed_psk
    CFG_2G               wifi_cc641a61e819_4346475f3247_managed_psk
                         wifi_cc641a61e819_hidden_managed_none
    Kingstar-Lo          wifi_cc641a61e819_4b696e67737461722d4c6f_managed_psk
    jachunfree_5         wifi_cc641a61e819_6a616368756e667265655f35_managed_psk
    ChinaNet-mbCu-5G     wifi_cc641a61e819_4368696e614e65742d6d6243752d3547_managed_psk
    HH-V-1               wifi_cc641a61e819_48482d562d31_managed_psk
    ChinaNet-2MNZ        wifi_cc641a61e819_4368696e614e65742d324d4e5a_managed_psk
    ChinaNet-AtTi        wifi_cc641a61e819_4368696e614e65742d41745469_managed_psk
    ChinaNet-mbCu        wifi_cc641a61e819_4368696e614e65742d6d624375_managed_psk
    recynova             wifi_cc641a61e819_726563796e6f7661_managed_psk
    DIRECT-sk-HUAWEI PixLab X1 wifi_cc641a61e819_4449524543542d736b2d485541574549205069784c6162205831_managed_psk
    ChinaNet-AtTi-5G     wifi_cc641a61e819_4368696e614e65742d417454692d3547_managed_psk
    recynova-5G          wifi_cc641a61e819_726563796e6f76612d3547_managed_psk
    Eureka-office        wifi_cc641a61e819_457572656b612d6f6666696365_managed_psk
    BTWIFI6-042426       wifi_cc641a61e819_425457494649362d303432343236_managed_psk
    Eureka-guest         wifi_cc641a61e819_457572656b612d6775657374_managed_psk
    ACCO-TEST            wifi_cc641a61e819_4143434f2d54455354_managed_psk
    Kingstar-Lo-5G       wifi_cc641a61e819_4b696e67737461722d4c6f2d3547_managed_psk
    jachun_link5g        wifi_cc641a61e819_6a616368756e5f6c696e6b3567_managed_psk
    ChinaNet-Ns24        wifi_cc641a61e819_4368696e614e65742d4e733234_managed_psk
    CMCC-YM6M            wifi_cc641a61e819_434d43432d594d364d_managed_none
```

</details>
검색된 Wi-Fi 목록에서 XXXX 연결을 사용하여 연결하세요.

```bash
connmanctl> connect wifi_cc641a61e819_79647478_managed_psk
connmanctl> exit #Exit the terminal.
```
성공적으로 연결한 후 ifconfig 명령을 사용하여 wlan0에서 얻은 IP 주소를 확인합니다.

```bash
armsom@armsom:~$ ping www.baidu.com
```

### BT {#bt}

**1. 블루투스 보기**

```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: USB
        BD Address: CC:64:1A:61:E9:B6  ACL MTU: 1021:6  SCO MTU: 255:12
        UP RUNNING
        RX bytes:824 acl:0 sco:0 events:63 errors:0
        TX bytes:2289 acl:0 sco:0 commands:63 errors:0
        Features: 0xff 0xff 0xff 0xfa 0xdb 0xbf 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV2 HV3
        Link policy: RSWITCH HOLD SNIFF PARK
        Link mode: PERIPHERAL ACCEPT
        Name: 'BlueZ 5.77'
        Class: 0x000414
        Service Classes: Unspecified
        Device Class: Audio/Video, Loudspeaker
        HCI Version: 5.2 (0xb)  Revision: 0xddc8
        LMP Version: 5.2 (0xb)  Subversion: 0x1141
        Manufacturer: Realtek Semiconductor Corporation (93)
```
**블루투스ctl**
```bash
armsom@armsom:~$ bluetoothctl
```
**연결하려면 다음 명령을 입력하십시오.**
```bash
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair yourDeviceMAC
```

### USB {#usb}

**USB 저장용량**
1. 먼저 USB 플래시 드라이브 또는 USB 휴대용 하드 드라이브를 CM1 키트의 USB 인터페이스에 삽입합니다.
2. 다음 명령어를 실행하여 sdX 출력이 보이면 USB 드라이브 인식이 성공한 것입니다.
```
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. mount 명령을 사용하여 USB 드라이브를 /mnt에 마운트한 후 USB 드라이브에 있는 파일을 볼 수 있습니다.

```
armsom@armsom:~$ sudo mount /dev/sda1 /mnt
```

4. 장착 후 다음을 사용할 수 있습니다. `df - h` USB 플래시 드라이브의 용량 사용량 및 장착 지점을 보는 명령

```
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /mnt
```

### 오디오 {#audio}

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1-sound.png" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1-sound.png" alt="CM1-IO audio wiring" loading="lazy" /></a><figcaption>CM1-IO 오디오 배선 · 이미지를 보려면 클릭하세요</figcaption></figure>
시스템의 사운드 카드를 확인하십시오.

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchiprk730 [rockchip-rk730], device 0: dailink-multicodecs HiFi-0 [dailink-multicodecs HiFi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

녹음
```bash
arecord -D hw:0,0 -f S16_LE -t wav -c2 -r 16000 -d 5 /userdata/t.wav
```

재생
```bash
aplay /userdata/t.wav
```

## 제품 수명 설명 {#product-longevity-statement}

ArmSoM~CM1는 최소 7월 2035까지 생산됩니다.

## 샘플 구매 {#purchase-samples}

ArmSoM 독립 사이트: [https://item.taobao.com/item.htm?ft=t&id=965592864051](https://item.taobao.com/item.htm?ft=t&id=965592864051)

ArmSoM AliExpress 공식 매장:

ArmSoM 타오바오 공식 매장: [https://item.taobao.com/item.htm?ft=t&id=965592864051](https://item.taobao.com/item.htm?ft=t&id=965592864051)

OEM 및 ODM의 경우 다음 연락처로 문의하세요. sales@armsom.org

## 중요 사항 {#important-notes}

:::caution [정전기 방전(ESD) 보호]
1. 손상을 방지하려면 장치를 취급하기 전에 항상 정전기 방지 손목 스트랩을 착용하거나 ESD 예방 조치를 취하십시오.
2. 조립은 ESD 제어 환경에서 수행되어야 합니다. 건조하고 습도가 낮은 환경에서는 작동을 피하십시오.
3. 사용하지 않을 때에는 온도가 조절되고 습도가 낮은 환경에서 정전기 방지 백에 장치를 보관하십시오.
4. 정전기 발생을 방지하려면 장치를 취급할 때 마찰이나 충돌을 피하십시오.
5. 마더보드의 칩에 직접 닿지 않도록 장치 가장자리를 잡으십시오.
6. 전류 서지로 인한 손상을 방지하려면 시스템 전원이 켜져 있는 동안 케이블이나 기타 장치를 연결하거나 분리하지 마십시오.
7. 확장 GPIO/MIPI 인터페이스를 연결/분리하기 전에 장치 전원을 끄고 전원 케이블을 분리하세요.

:::

:::danger [열 관리]

효과적인 냉각 조치가 없으면 메인 SoC의 표면 온도가 60°C를 초과할 수 있습니다. 화상을 방지하려면 SoC 및 주변 전력 인덕터와 직접 접촉하지 마십시오. 작동 중에 장치 주변에 적절한 환기가 이루어지도록 하십시오. SBC를 직사광선에 두지 마십시오. 공식 사이트 이용을 권장합니다. [냉각 팬 및 방열판 키트](./sige-active-cooling-kit) 또는 [DIY 케이스](./sige-diy-case1)또는 최적의 열 성능을 보장하는 적절한 타사 냉각 솔루션입니다.

:::
