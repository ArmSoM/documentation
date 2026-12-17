---
title: "ArmSoM LM7 | RK3588 LGA 시스템 온 모듈 문서"
description: "ArmSoM LM7은 8 코어 CPU, 최대 6 TOPS NPU 성능, 메모리 옵션 및 맞춤형 캐리어 보드 설계 지원을 갖춘 심층 통합 임베디드 제품을 위한 RK3588 LGA 시스템 온 모듈입니다."
keywords: [ArmSoM LM7, RK3588 LGA module, system on module, embedded AI, custom carrier board]
sidebar_label: "LM7"
sidebar_position: 4
slug: /armsom-lm7
image: /img/lm/lm7.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';

<span id="product-introduction-lm7" className="armsom-section-anchor" />

<ProductIntro model="lm7" title="제품소개: LM7" />

<div className="armsom-design-preview" data-page="lm7" />

5분 안에 LM7에 대해 알아봅시다.

<section className="preview-product"><div className="preview-product__visual"><img src={require('@site/static/img/lm/lm7.png').default} alt="ArmSoM-lm7" width="636" style={{display: 'block', width: '636px', maxWidth: '100%', height: 'auto', margin: '1.25rem auto'}} /><div className="armsom-image-caption">ArmSoM-lm7</div></div><div className="preview-product__facts"><span className="preview-kicker">LGA 시스템 온 모듈</span><h2>Rockchip RK3588</h2><p>코어 컴퓨팅. 다음 제품.</p><dl><div><dt>CPU</dt><dd>8 코어</dd></div><div><dt>NPU</dt><dd>6 TOPS</dd></div><div><dt>LGA</dt><dd>506 비밀번호</dd></div><div><dt>PCB</dt><dd>45 × 50 mm</dd></div></dl><a className="armsom-button armsom-button--primary" href="#doc-section-4">리소스 탐색 ↗</a><a className="preview-text-link" href="#doc-section-2">사용 설명서 읽기 →</a></div></section>

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## 개요 {#overview}

ArmSoM-LM7는 최대 주파수가 2.4GHz이고 NPU가 6 TOPS인 8코어 64비트 프로세서인 Rockchip의 최신 플래그십 RK3588을 채택합니다. 최대 32GB 대용량 메모리를 지원합니다.

더 강력한 전송 기능과 안정성을 위해 LGA 패키징을 사용하여 8K 비디오 인코딩 및 디코딩을 지원합니다. 






우리는 사용자가 독립적으로 심층적으로 맞춤화할 수 있는 베이스보드 참조 설계 자료를 제공할 수 있습니다. 

ARM PC, 엣지 컴퓨팅, 클라우드 서버, 인공지능, 클라우드 컴퓨팅, 가상/증강 현실, 블록체인, 스마트 NVR 등 다양한 분야에 적용 가능합니다.

:::tip
 Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) AI SBC;
- [ArmSoM-AIM7](./armsom-aim7) AIM7 코어 보드, [ArmSoM-AIM-IO](./armsom-aim7#aim-io)  AIM 동반자 IO 보드;
- [ArmSoM-LM7](./armsom-lm7) LGA 코어보드, [ArmSoM-W3](./armsom-w3) LGA 코어 보드 제작 키트;

강력한 에코시스템과 다양한 확장 모듈을 갖춘 ArmSoM는 사용자가 아이디어에서 프로토타입, 대량 생산까지 쉽게 진행할 수 있도록 지원하여 제작자, 몽상가 및 애호가를 위한 이상적인 창의적 플랫폼을 만듭니다.

:::

### 주요 매개변수  {#key-parameters}

- **SOC**: Rockchip RK3588
- **CPU**: RK3588 쿼드코어 Cortex-A76 @ 2.4GHz + 쿼드코어 Cortex-A55 @ 1.8GHz, 8nm 프로세스  
- **GPU**: ARM Mali-G610 MP4
- **NPU**: 최대 6 TOPS (INT8) 컴퓨팅 파워, INT4/INT8/INT16 혼합 컴퓨팅 지원
- **VPU/코덱**:  
  - **하드웨어 디코딩**: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **하드웨어 인코딩**: 8K@30fps H.265 / H.264
- **RAM**: 4GB/8GB/16GB (최대 32GB) 64비트 LPDDR4/LPDDR4x
- **플래시**: 16GB/32GB/64GB/128GB eMMC
- **모듈 입력 전압**: 4.0V 권장, 5.5V 초과 금지. 피크 입력 전류: 3A.
- **작동 온도**: 0°C ~ 70°C
- **인터페이스 유형**: LGA 패키지, 총 506 핀
- **운영 체제**: 
  - **ArmSoM 공식 이미지**: Debian 12, Ubuntu 22.04, Android 12
  - **제3자 지원**: Armbian, Ubuntu 20.04, Ubuntu 22.04, Kylin OS
- **PCB**: 12 레이어 PCB 설계
- **무게**: 약 13.4g  
- **크기**: 45mm × 50mm × 4.5mm (상단: 2.2mm + PCB: 1.2mm + 하단: 1.1mm)

### 모듈 전원 공급 안내 {#module-power-supply}

| 항목 | 안내 |
| --- | --- |
| 권장 공급 전압 | 4.0V DC |
| 입력 전압 상한 | 5.5V: 초과하면 안 되는 상한이며 권장 동작 전압이 아닙니다 |
| 피크 입력 전류 | 모듈 입력 측 3A (캐리어 보드 및 주변 장치 제외) |

**모듈에 5V를 직접 공급해도 되나요?**

5V를 기본값으로 사용하기보다 안정화된 4.0V를 설계 목표로 권장합니다. PMIC 입력 전압은 5.5V를 초과하면 안 됩니다. DC-DC 출력 오차, 기동 오버슈트, 부하 변동에 따른 순간 과전압이 상한을 넘으면 PMIC가 손상될 수 있습니다. 공칭 전압만으로 판단하지 말고 전압 여유를 확보하세요.

전원은 모듈의 피크 입력 전류 3A를 공급할 수 있어야 하며 캐리어, 주변 장치 및 부하 과도응답에 대한 여유를 별도로 확보해야 합니다. 모듈 입력에서 전압, 리플, 기동 및 부하 전환 오버슈트를 확인하세요. 이 값은 모듈 입력에만 적용됩니다. 캐리어 DC 잭, USB 및 주변 장치는 각각의 사양을 따르며, 12V 같은 캐리어 입력을 모듈 전원 핀에 직접 연결하지 마세요.

LM7의 기존 4.0V ±5% (3.8–4.2V)는 권장 안정화 목표로 유지합니다. 5.5V 상한은 3.8–5.5V 전체 구간이 검증된 동작 범위라는 의미가 아닙니다.


<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## 사용 설명서 {#getting-started}

<a href="./armsom-w3#user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>LM7 개발 키트 사용 설명서</h2>
            <p>개발 키트를 시작하는 방법</p>
        </div>
    </div>
</a>

[W3의 J12](/armsom-w3#mipi-csi)는 OV13850 또는 SC132GS를 지원합니다. SC132GS 모듈의 RESET 풀업을 확인하세요.

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

<span id="doc-section-6" className="armsom-section-anchor" />

### 액세서리 {#accessories}

이 액세서리는 W3 캐리어 보드를 통해 LM7에 연결합니다.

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
</div>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## 하드웨어 {#hardware}

### 하드웨어 인터페이스 {#hardware-interface}

:::info  

ArmSoM-LM7의 크기는 신용카드 크기의 절반 정도인 매우 작은 크기입니다.  

:::

![ArmSoM-LM7 front & back](/img/lm/armsom-rk3588_lga_core_board_front_back.png)

<div className="armsom-image-caption">ArmSoM-LM7 앞 &amp; 뒤</div>

![ArmSoM-LM7 & Credit-Card-Size.webp](/img/lm/Credit-Card-Size.webp)

<div className="armsom-image-caption">ArmSoM-LM7 &amp; Credit-Card-Size.webp</div>


### 하드웨어 사양 {#hardware-spec}

이 페이지의 인터페이스 정보는 2023-12-26 내부 ArmSoM-LM7 V1.1 코어 모듈 회로도와 비교하여 확인되었습니다. 이 회로도는 공개적으로 공개되지 않았습니다. 아래 인터페이스 기능은 모듈 신호를 참조하며 적합한 캐리어 보드가 필요합니다. 동일한 핀 또는 PHY를 공유하는 다중화 기능은 추가 독립 포트가 아닙니다. 이러한 기능을 W3 캐리어에 장착된 커넥터와 동일시하지 마십시오.

<details>
    <summary>
        LM7 하드웨어 사양
    </summary>
    <table>
    <thead>
        <tr>
            <th>유형</th>
            <th>기능</th>
            <th>수량</th>
            <th colspan="2">매개변수</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr >
            <th rowspan="4">비디오 입력 인터페이스</th>
            <th>MIPI DC(DPHY/CPHY) 콤보 PHY</th>
            <th>2</th>
            <th><li>DPHY 또는 CPHY 지원</li><li>4채널 MIPI DPHY V2.0 지원, 레인당 최대 4.5Gbps 지원 </li><li>3 채널 MIPI CPHY V1.1 지원, 레인당 최대 2.5Gbps 지원 </li></th>
            <th  rowspan="2">지원되는 MIPI 카메라 조합:<li>2 MIPI DCPHY + 4 MIPI CSI DPHY(2 레인)</li><li>2 MIPI DCPHY + 1 MIPI CSI DPHY(4 레인) + 2 MIPI CSI DPHY(2 레인)</li><li>2 MIPI DCPHY + 2 MIPI CSI DPHY(4 레인)</li></th>
        </tr>
        <tr>
            <th>MIPI CSI DPHY</th>
            <th>4</th>
            <th><li>2채널 MIPI DPHY V1.2, 레인당 최대 2.5Gbps </li><li>듀얼 2 레인 DPHY는 단일 4레인 DPHY로 결합 가능</li></th>
        </tr>
        <tr>
            <th>DVP</th>
            <th>≤1</th>
            <th colspan="2"><li>표준 8/10/12/16비트 DVP 인터페이스, 최대 150MHz 데이터 입력</li><li>BT.601/BT.656 및 BT.1120 VI 인터페이스 지원</li></th>
        </tr>
        <tr>
            <th>HDMI RX</th>
            <th>1</th>
            <th colspan="2"><li>지원 3.4Gbps-6Gbps HDMI 2.0</li><li>지원 250Mbps-3.4Gbps HDMI 1.4b</li><li>HDCP2.3 및 HDCP1.4 지원</li></th>
        </tr>
        <tr>
            <th rowspan="4">디스플레이 출력 인터페이스</th>
            <th>HDMI/eDP TX 인터페이스</th>
            <th>≤2</th>
            <th colspan="2"><li>듀얼 HDMI/eDP TX 다중 인터페이스 지원(HDMI 및 동일한 다중화 인터페이스 내의 eDP는 동시에 작동할 수 없음)
）</li><li>HDMI는 7680×4320@60Hz 해상도와 3,6,8,10,12Gbps 대역폭, HDCP2.3을 지원합니다. </li><li>eDP는 4K@60Hz 해상도를 지원합니다. 각 인터페이스는 x1,x2,x4 구성을 지원하며 1.62Gbps,2.7Gbps 및 5.4Gbps 대역폭과 HDCP1.3를 지원합니다.</li></th>
        </tr>
        <tr>
            <th>DP TX</th>
            <th>2</th>
            <th colspan="2"><li>USB3.1 Gen1과 다중화되는 2개의 DP TX 1.4a 인터페이스를 지원합니다. 각 DP 인터페이스는 1/2/4 레인을 지원합니다.</li><li>최대 해상도 7680×4320@30Hz (RK3588 데이터시트 V1.5)</li><li>HDCP2.3, HDCP 1.3 지원</li></th>
        </tr>
        <tr>
            <th>MIPI DSI</th>
            <th>2</th>
            <th colspan="2"><li>듀얼 MIPI DPHY 2.0 또는 CPHY 1.1, 최대 4K@60Hz 해상도 지원</li><li>좌우 모드에서 듀얼 MIPI 디스플레이 지원, RGB/YUV 형식 지원(최대 10비트)</li></th>
        </tr>
        <tr>
            <th>BT.1120 영상 출력</th>
            <th>≤1</th>
            <th colspan="2"><li>RGB 형식(최대 8비트), 데이터 속도 최대 150MHz 지원,
                 </li><li>최대 해상도는 1920x1080@60Hz입니다.</li></th>
        </tr>
        <tr>
            <th rowspan="3">오디오 인터페이스</th>
            <th>I2S</th>
            <th>≤4</th>
            <th colspan="2"><li>8 레인 I2S0/I2S1: TX 및 RX 지원, 오디오 해상도 16-32 비트, 샘플링 속도 최대 192KHz</li><li>2 레인 I2S2/I2S3: TX 및 RX 지원, 오디오 해상도 16-32 비트, 샘플링 속도 최대 192KHz </li></th>
        </tr>
        <tr>
            <th>SPDIF</th>
            <th>≤2</th>
            <th colspan="2"><li>2x 16비트 오디오 데이터 저장 지원</li><li>2상 스테레오 출력 지원</li></th>
        </tr>
        <tr>
            <th>PDM</th>
            <th>≤2</th>
            <th colspan="2"><li>최대 8 채널, 오디오 해상도 16-24 비트, 샘플링 속도 최대 192KHz</li><li>PDM 마스터 수신 모드 지원</li></th>
        </tr>
        <tr>
            <th>네트워크 포트</th>
            <th>GMAC</th>
            <th>≤2</th>
            <th colspan="2"><li>2 GMAC, RGMII / RMII 인터페이스 제공</li><li>10/100/1000Mbps 데이터 전송 속도 지원</li></th>
        </tr>
        <tr>
            <th rowspan="10">통신 인터페이스</th>
            <th>SDIO</th>
            <th>≤1</th>
            <th colspan="2"><li>지원 SDIO3.0</li></th>
        </tr>
        <tr>
            <th>USB 2.0 호스트</th>
            <th>2</th>
            <th colspan="2"><li>듀얼 레인 USB2.0 호스트 지원</li></th>
        </tr>
        <tr>
            <th>SATA</th>
            <th>≤3</th>
            <th><li> 3 SATA3.0 컨트롤러, PIPE PHY0/1/2를 통해 PCIe2.0 및 USB_HOST2 컨트롤러와 다중화됨</li><li> eSATA, 최대 6Gbps 데이터 속도 지원</li></th>
            <th rowspan="3"><li>콤보 PIPE PHY0 지원:SATA/PCIe2.1</li><li>콤보 PIPE PHY1 지원:SATA/PCIe2.1</li><li>콤보 PIPE PHY2 지원:SATA/PCIe2.1/USB3.1 Gen1</li></th>
        </tr>
        <tr>
            <th>USB3.1 Gen1</th>
            <th>≤3</th>
            <th><li>USB3.1 Gen1 데이터 속도 최대 5Gbps</li><li>이중 레인 USB3.1 OTG, DP TX(USB3OTG_0 및 USB3OTG_1)로 다중화,USB3OTG_0 및 USB3OTG_1 지원 USB Type-C 및 DP Alt</li><li>단일 레인 USB3.1 PIPE PHY2로 다중화된 호스트(USB3OTG_2)</li></th>
        </tr>
        <tr>
            <th>PCIe2.1</th>
            <th>≤3</th>
            <th><li>각 PCIe2.1 인터페이스는 1 레인, 최대 5Gbps 데이터 속도를 지원합니다.</li></th>
        </tr>
        <tr>
            <th>PCIe3.0</th>
            <th>≤4</th>
            <th colspan="2" ><li>RC 및 EP 지원</li><li> 레인당 최대 8Gbps 데이터 속도 지원</li><li>4 조합 모드 지원: 1 x4 레인, 2 x2 레인, 4 x1 레인, 1 x2 레인 + 2 x1 레인</li></th>
        </tr>
        <tr>
            <th>SPI</th>
            <th>≤5</th>
            <th colspan="2"><li>SoC에는 최대 5 SPI 컨트롤러가 있습니다. SPI2는 온보드 전원 관리용으로 예약되어 있습니다. 다른 컨트롤러에는 적절한 핀 다중화 및 캐리어 보드 연결이 필요합니다.</li><li>각 컨트롤러는 2개의 칩 선택 출력을 지원합니다.</li><li>직렬 마스터, 직렬 슬레이브 모드 지원, 소프트웨어 구성 가능</li></th>
        </tr>
        <tr>
            <th>I2C</th>
            <th>≤9</th>
            <th colspan="2"><li>SoC에는 최대 9 I2C 컨트롤러가 있습니다. I2C0 및 I2C1는 온보드 전원 관리용으로 예약되어 있습니다. 다른 컨트롤러에는 적절한 핀 다중화 및 캐리어 보드 연결이 필요합니다.</li><li>7비트 및 10비트 주소 모드 지원</li><li>표준 모드 데이터 속도 최대 100k 비트/s, 고속 모드에서 최대 400k 비트/s</li></th>
        </tr>
        <tr>
            <th>UART</th>
            <th>≤10</th>
            <th colspan="2"><li>내장형 2 64비트 FIFO, TX 및 RX에 별도로 사용 가능</li><li>5비트, 6비트, 7비트, 8비트 직렬 데이터 전송 및 수신, 최대 전송 속도 4Mbps 지원</li><li>10 UARTs 자동 흐름 제어 모드 지원</li></th>
        </tr>
        <tr>
            <th>CAN</th>
            <th>≤3</th>
            <th colspan="2"><li>3 CAN 2.0B 채널 지원</li><li>CAN 표준 및 확장 프레임 전송 및 수신 지원</li></th>
        </tr>
        <tr>
            <th rowspan="3">기타 인터페이스</th>
            <th>GPIO</th>
            <th>GPIOs</th>
            <th colspan="2"><li>GPIO 전압은 I/O 전력 도메인에 따라 다릅니다. VCCIO1 및 VCCIO3는 이 디자인에서 1.8V를 사용합니다. GPIOs가 모두 3.3V라고 가정하지 마세요. 캐리어 보드 논리 전압을 각 핀 도메인에 일치시키고 필요한 경우 레벨 이동을 사용합니다.</li><li>모두 GPIOs를 사용하여 인터럽트를 생성할 수 있습니다.</li><li>지원 수준 트리거 및 에지 트리거 인터럽트</li><li>구성 가능한 풀업 방향 지원(약한 풀업 및 약한 풀다운)</li></th>
        </tr>
        <tr>
            <th>ADC</th>
            <th>≤7</th>
            <th colspan="2"><li>7 12비트 단일 종단 입력 SAR-ADC 지원, 샘플링 속도 최대 1MS/s</li><li>SARADC_IN0은 부팅 모드 선택에 사용됩니다. SARADC_IN1에는 KEY/RECOVERY라는 라벨이 붙어 있습니다. 외부 회로를 설계할 때 부팅/복구 기능을 유지하십시오.</li></th>
        </tr>
        <tr>
            <th>PWM</th>
            <th>≤16</th>
            <th colspan="2"><li>최대 16 온칩 PWM, 캡처 모드 지원</li><li>PWM3, PWM7, PWM11, PWM15는 IR 애플리케이션에 최적화되어 있습니다.</li></th>
        </tr>
    </tbody>
</table>
</details>

:::info   

표의 인터페이스 수량은 하드웨어 설계 또는 CPU에 대한 최대 이론값입니다. 

대부분의 기능 핀에는 다중화된 관계가 있습니다. 쉬운 구성은 다음을 참조하세요. **[핀 기능 표](#lm7-hardware-resources)** LM7에 대한 것입니다.

:::

### 온보드 버스 예약 {#onboard-bus-reservations}

캐리어 보드를 설계할 때 LM7 모듈의 온보드 전원 관리 회로용으로 다음 RK3588 버스를 예약하십시오.

| 버스 | 기내 사용 |
| --- | --- |
| I2C0 (M2) | CPU 빅코어 전원 조정기(RK860-2 / RK860-3)를 제어합니다. |
| I2C1 (M2) | NPU 전력 조절기(RK860-2)를 제어합니다. |
| SPI2 (M2) | PMIC_SPI 신호를 통해 RK806-1 PMIC에 연결됩니다. |

이 버스는 모듈 작동을 위해 예약되어 있습니다. 캐리어 보드 주변 장치에 대한 컨트롤러 또는 핀 멀티플렉싱을 재할당하지 마십시오. 다른 Mux 그룹(M0/M1/M2 등)을 선택해도 독립 컨트롤러가 생성되지 않습니다.

다른 UART, SPI 및 I2C 인터페이스는 LM7 LGA 핀 정의, 캐리어 보드 연결 및 소프트웨어 구성에 따라 선택해야 합니다. 온보드로 예약되지 않은 컨트롤러는 모든 먹스 그룹에서 자동으로 사용할 수 없으며 다중화된 인터페이스가 반드시 동시에 작동할 수는 없습니다. UARTs는 부트로더 또는 Linux 디버그 콘솔로 할당될 수도 있습니다.

**문서 참고사항:** 위의 정보는 ArmSoM-LM7 V1.1 2023-12-26 날짜의 코어 모듈 회로도와 비교하여 확인되었습니다(`ArmSoM-LM7_1V1_20231226 sch.pdf`). 이것은 W3 캐리어 보드 회로도가 아닌 내부 코어 모듈 회로도입니다. 공개적으로 출시되지 않았으며 공개 웹사이트나 Google 드라이브 다운로드에 포함되지 않습니다. 특정 핀 할당이나 캐리어 보드 설계에 대한 질문이 있는 경우 다음으로 문의하세요. [ArmSoM 기술 지원](mailto:fae@armsom.org).

### 개발 키트(W3)  {#development-kit-w3}

[ArmSoM-LM7 개발 키트(ArmSoM-W3)](./armsom-w3)

### 하드웨어 인터페이스(W3) {#hardware-interface-w3}
<details>
    <summary>
        하드웨어 인터페이스(W3)
    </summary>
    <img
  src="/img/lm/armsom-lm7-development-kit.jpg"
  alt="W3 Hardware Interface"
  className="session-details-live-video"/>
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
            <h2>W3 커널</h2>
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
            <h2>W3 uboot</h2>
            <p>ArmSoM/u-부팅</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-lm7.dtsi" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>LM7 메인라인 리눅스</h2>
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

### 공식 이미지   {#official-images}

ArmSoM는 다음과 같은 공식 시스템 이미지를 제공합니다. 공유 드라이브에서 일치하는 제품 폴더와 이미지 버전을 선택하세요.

다음 시스템은 ArmSoM에서 공식적으로 테스트하고 검증했습니다.  

다운로드 링크:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>구글 드라이브 링크</span>
</a>

| 로고  | 설명  | 다운로드|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 for LM7 (W3):** <br/>Debian 12 (Bookworm) 시스템 이미지. 공유 드라이브에서 일치하는 제품 폴더를 엽니다. 사용 가능한 버전과 데스크톱 변형이 여기에 나열됩니다. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LM7용 LTS(W3):** <br/>Ubuntu 22.04 LTS(Jammy Jellyfish) 시스템 이미지. 공유 드라이브의 제품 폴더에서 일치하는 이미지를 선택하세요. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **LM7용 Android12:** <br/>Android는 Linux 커널을 기반으로 한 오픈 소스 운영 체제로 주로 모바일 기기, 태블릿, 스마트워치 등 스마트 기기에 사용됩니다. |[Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

#### 출시 정보 {#release-information}

여기에서 ArmSoM-W3의 최초 공식 출시 발표를 확인하세요.  [ArmSoM-W3 시스템 출시 공지](http://forum.armsom.org/t/231115-system-release-notice-for-armsom-w3/139)

### 타사 시스템   {#third-party-systems}

| 로고  | 설명  | 다운로드|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian W3의 경우:** <br/>  Armbian은 사용자가 다양한 단일 보드 컴퓨터에 대한 가변 사용자 공간 구성에서 작동하는 커널을 사용하여 즉시 사용 가능한 이미지를 생성할 수 있는 컴퓨팅 빌드 프레임워크입니다. 지원되는 일부 보드에 대해 다양한 사전 빌드 이미지를 제공합니다. 보통 Debian 또는 Ubuntu 맛이 납니다. | [armbian 이미지](https://armbian.com/boards/armsom-w3) |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **W3용 우분투 록칩:** <br/> 이 프로젝트의 목표는 Rockchip RK3588 기기에 기본 Ubuntu 환경을 제공하는 것입니다. 익숙한 환경을 위한 Ubuntu 서버 또는 데스크톱 이미지로 지금 시작해 보세요. | [우분투 록칩](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |


### LM7 하드웨어 리소스  {#lm7-hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>LM7 하드웨어 리소스</span>
</a>

<br/>

<div class="cards">
    <a href="https://docs.google.com/spreadsheets/d/1hcwwZbGElfGMAEaGHhuznplZgvGaaYRy/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>LM7 핀 기능 표</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>LM7 패키지</h2>
        </div>
    </div>
</a>
</div>
<br/>

#### 개발 키트(W3) 리소스 {#development-kit-w3-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>회로도</h2>
                <p>소스 파일(orcad)</p>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>PCB 패드</h2>
            <p>PCB 소스 파일(PADS) </p>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>2D</h2>
            <p>2D CAD 파일 </p>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>SMD</h2>
            <p>W3의 위치 참조</p>
        </div>
    </div>
</a>
</div>

### 참고   {#note}

:::tip

8K 디스플레이에는 LM7를 사용하지 않는 것이 좋습니다. HDMI 출력 8K는 기본적으로 코어 보드 + 베이스 보드 설계 접근 방식으로는 달성할 수 없는 매우 높은 레이아웃 라우팅 요구 사항을 적용하기 때문입니다.  

다음은 디자인 참조에 대한 몇 가지 팁입니다.

1. 일체형 보드 디자인을 채택해야 합니다. 전체 HDMI 신호 경로에 걸쳐 레이어 변경이 없다는 점에 유의하시기 바랍니다.  

2. 임피던스 제어, 트레이스 길이 매칭 등에 대한 하드웨어 참조 설계 지침을 엄격히 따르십시오.  

3. HDMI 커넥터는 HDMI 2.1 프로토콜,8K 호환을 지원해야 합니다.

:::

<span id="doc-section-5" className="armsom-section-anchor" />

## 제품 인증서 {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

![armsom-lm7-ce-fc-rohs](/img/lm/armsom-lm7-ce-fc-rohs.webp)

<div className="armsom-image-caption">armsom-lm7-ce-fc-rohs</div>



## 공급 명세서 {#supply-statement}

ArmSoM-LM7는 적어도 1월 2035까지 생산됩니다.

## 샘플 구매  {#purchase-samples}
ArmSoM 온라인 상점: [https://www.armsom.org/product-page/lm7-development-kit](https://www.armsom.org/product-page/lm7-development-kit)
 
ArmSoM Aliexpress 온라인 상점: [https://www.aliexpress.com/item/3256805435700769.html](https://www.aliexpress.com/item/3256805435700769.html) 

ArmSoM 타오바오 상점: [https://item.taobao.com/item.htm?id=714003739668](https://item.taobao.com/item.htm?id=714003739668)

OEM&ODM, 연락주세요: sales@armsom.org

## 다른 사람들은 W3에 대해 뭐라고 말합니까? {#what-do-others-say-about-the-w3-}

- [sbc 비교](https://sbc.compare/69-armsom-w3-8gb): sbc.compare의 W3 벤치마크 비교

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
