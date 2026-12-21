---
title: "ArmSoM CM5 | RK3576 컴퓨팅 모듈 문서"
description: "ArmSoM CM5은 맞춤형 임베디드 제품을 위한 RK3576 컴퓨팅 모듈로, 8 코어 CPU, 최대 6 TOPS NPU 성능, 멀티미디어 처리 및 캐리어 보드 설계 지원을 결합합니다."
keywords: [ArmSoM CM5, RK3576 compute module, system on module, embedded AI, custom carrier board]
sidebar_label: "CM5"
sidebar_position: 5
slug: /armsom-cm5
image: /img/cm/cm5.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-armsom-cm5" className="armsom-section-anchor" />

<ProductIntro model="cm5" title="제품 소개: ArmSoM-CM5" />

5분 안에 ArmSoM-CM5를 살펴보세요.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## CM5 개요 {#overview}

ArmSoM-CM5은 Rockchip RK3576 2세대 8nm 고성능 AIoT 플랫폼을 기반으로 하는 컴퓨팅 모듈입니다. 이 제품은 전용 NEON 보조 프로세서인 6 TOPS NPU와 함께 쿼드 코어 Cortex-A72 @ 2.2GHz 및 쿼드 코어 Cortex-A53 @ 1.8GHz를 통합하고 최대 16GB의 대용량 메모리를 지원합니다. 4K 비디오 인코딩 및 디코딩을 지원하고 풍부한 인터페이스 세트를 갖추고 있으며 다양한 운영 체제를 지원합니다.

![ArmSoM-CM5](/img/cm/cm5.png)

<div className="armsom-image-caption">ArmSoM-CM5</div>


:::tip
 Rockchip RK3576
- [ArmSoM-Sige5](./armsom-sige5) 단일 보드 컴퓨터;
- [ArmSoM-CM5](./armsom-cm5) RK3576 CM5 컴퓨팅 모듈, [ArmSoM-CM5-IO](#cm5-io) CM5 컴패니언 IO 보드;

강력한 생태계와 다양한 확장 액세서리를 활용하는 ArmSoM는 사용자가 컨셉에서 프로토타입, 대량 생산까지 쉽게 전환할 수 있도록 도와주므로 제작자, 몽상가, 애호가를 위한 이상적인 크리에이티브 플랫폼이 됩니다.

:::

:::tip

ArmSoM-CM5 v1.2의 핀 21에 문제가 있는데 v1.3에서는 수정되었습니다. 현재 판매중인 보드와 앞으로 출시될 보드는 모두 v1.3 이상이므로 안심하고 구매하여 사용하실 수 있습니다. 또한 다양한 메모리 가격대를 수용하기 위해 나중에 CM5 v2.0(LPDDR4X 버전)도 출시할 예정입니다.

:::

### 주요 사양 {#key-specifications}

- **SoC:** Rockchip RK3576
- **CPU:** 쿼드 코어 Cortex-A72 @ 2.2GHz, 쿼드 코어 Cortex-A53 @ 1.8GHz 및 전용 NEON 보조 프로세서를 통합합니다.
- **GPU:** ARM 말리 G52 MC3 GPU.
- **NPU:** 최대 6 TOPS(INT8) 컴퓨팅 성능, INT4/INT8/INT16 혼합 정밀도 계산 지원.
- **VPU/비디오 코덱:**
  - **디코딩:** H.264, H.265, VP9, AV1, AVS2 최대 8K@30fps 또는 4K@120fps 지원, 고품질 JPEG 디코딩 최대 4K@60fps. 지원
  - **인코딩:** H.264 및 H.265, JPEG 최대 4K@60fps. 지원
- **RAM:** 2/4/8/16GB 32bit LPDDR5 (V1.3) / LPDDR4X (V2.0), RK3576는 최대 지원 16GB.
- **플래시:** 32/64/128GB eMMC.
- **WIFI/BT**: 온보드 IEEE 802.11a/b/g/n/ac/ax WIFI6 및 BT5.3 [syn43752](https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo)
- **모듈 입력 전압**: 4.0V 권장, 5.5V 초과 금지. 피크 입력 전류: 3A.
- **작동 온도:** 0℃ ~ 80℃
- **무게:** 12g
- **치수:**
    - CM5: 55 x 40 mm x 4.9mm
    - CM5-IO: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 인치)

### 모듈 전원 공급 안내 {#module-power-supply}

| 항목 | 안내 |
| --- | --- |
| 권장 공급 전압 | 4.0V DC |
| 입력 전압 상한 | 5.5V: 초과하면 안 되는 상한이며 권장 동작 전압이 아닙니다 |
| 피크 입력 전류 | 모듈 입력 측 3A (캐리어 보드 및 주변 장치 제외) |

**모듈에 5V를 직접 공급해도 되나요?**

5V를 기본값으로 사용하기보다 안정화된 4.0V를 설계 목표로 권장합니다. PMIC 입력 전압은 5.5V를 초과하면 안 됩니다. DC-DC 출력 오차, 기동 오버슈트, 부하 변동에 따른 순간 과전압이 상한을 넘으면 PMIC가 손상될 수 있습니다. 공칭 전압만으로 판단하지 말고 전압 여유를 확보하세요.

전원은 모듈의 피크 입력 전류 3A를 공급할 수 있어야 하며 캐리어, 주변 장치 및 부하 과도응답에 대한 여유를 별도로 확보해야 합니다. 모듈 입력에서 전압, 리플, 기동 및 부하 전환 오버슈트를 확인하세요. 이 값은 모듈 입력에만 적용됩니다. 캐리어 DC 잭, USB 및 주변 장치는 각각의 사양을 따르며, 12V 같은 캐리어 입력을 모듈 전원 핀에 직접 연결하지 마세요.

표의 CPU 스트레스 테스트 전류는 해당 시험 조건의 측정값이며 모든 부하의 피크값은 아닙니다. 모듈 전원은 여전히 3A 피크 입력 전류에 대응해야 합니다.


<span id="doc-section-2" className="armsom-section-anchor" />

## 시작하기 {#getting-started}

<a href="#cm5-io-getting-started" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>CM5 사용자 매뉴얼</h2>
            <p>CM5 모듈 사용을 시작하는 방법</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## CM5 하드웨어 {#hardware}

### 하드웨어 인터페이스 {#hardware-interface}

![ArmSoM-CM5-front & back](/img/cm/armsom-cm5-front&back1.jpg)

<div className="armsom-image-caption">ArmSoM-CM5-앞 &amp; 뒤</div>

![ArmSoM-CM5-rpi-cm4-io](/img/cm/cm5-rpi-cm4-io.png)

<div className="armsom-image-caption">ArmSoM-CM5-rpi-cm4-io</div>


:::tip
- 보드-보드 커넥터로 설계되었습니다.
- RK3576 칩의 PIN 제한으로 인해 1 HDMI 및 1 DSI만 지원하는 반면, Raspberry Pi CM4는 최대 2 HDMI 및 2 DSI를 지원합니다.
- ArmSoM-CM5에는 Raspberry Pi CM4에 비해 추가 PCIe 및 USB3이 있습니다.

Raspberry Pi CM4 베이스보드를 사용할 수 있습니다.

:::

### ArmSoM CM5 대 라즈베리 파이 CM4 {#armsom-cm5-vs-raspberry-pi-cm4}

다음은 ArmSoM CM5와 Raspberry Pi CM4 간의 비교표입니다.

| 사양           | ArmSoM CM5                        | 라즈베리 파이 CM4               |
|-------------------------|----------------------------------|--------------------------------|
| **프로세서**           | **RK3576 SoC**                    | 브로드컴 BCM2711               |
| **CPU 아키텍처**    | **쿼드코어 ARM Cortex-A72 및 쿼드코어 Cortex-A53** | 쿼드코어 ARM Cortex-A72      |
| **GPU**                 | **ARM 말리 G52 MC3 GPU**          | 비디오코어 VI                   |
| **메모리**              | **최대 16GB LPDDR5 (V1.3) / LPDDR4X (V2.0)**             | 1GB, 2GB, 4GB, 8GB LPDDR4      |
| **저장**             | eMMC 저장용량(선택적 용량) | 내장 스토리지 없음, microSD 카드 지원 |
| **디스플레이 출력**      | 1x HDMI 2.1, 1x DP               | 2x HDMI 2.0                    |
| **비디오 해상도**    | **4K@120fps 지원**            | 4K@30fps 지원              |
| **네트워크 인터페이스**   | MDI 신호가 노출된 온보드 기가비트 PHY | 1x 기가비트 이더넷 포트       |
| **USB 포트**           | USB/DP + USB/PCIe/SATA 다중화; 인터페이스 참고사항 보기   | 1x USB 2.0                  |
| **GPIO**                | GPIO 커넥터를 통해 노출됨; CM5-IO는 40-핀 헤더를 제공합니다. | 40-핀번호 GPIO                    |
| **확장성**       | PCIe0/SATA0 + PCIe1/SATA1/USB3     | 1x PCIe 2.0                    |
| **카메라 인터페이스**    | 1x 4-레인 MIPI CSI, 1x 2-레인 MIPI CSI | 1x 4-레인 MIPI CSI, 1x 2-레인 MIPI CSI |
| **디스플레이 인터페이스**   | 1x 4 차선 MIPI DSI                | 2x 4 차선 MIPI DSI             |
| **전원 입력**         | 4.0V 권장, 5.5V 초과 금지 | 5V                             |
| **치수**          | 55mm x 40mm                       | 55mm x 40mm                    |
| **운영 체제 지원** | Debian, Android, Ubuntu 등 | 라즈베리 파이 OS, Ubuntu, 기타|
| **주요 사용 사례**   | AI 개발, 임베디드 시스템, 산업 제어, DIY 프로젝트, 교육, IoT | DIY 프로젝트, 교육, IoT 등 |

### CM5 블록 다이어그램 {#cm5-block-diagram}

![ArmSoM-CM5-product](/img/cm/cm5-product.png)

<div className="armsom-image-caption">ArmSoM-CM5-제품</div>


### 하드웨어 사양 {#hardware-spec}

<table>
    <thead>
        <tr>
            <th>카테고리</th>
            <th>기능</th>
      </tr>
    </thead>
    <tbody align="left">
    <tr>
            <th>SoC</th>
            <th><li>록칩 RK3576</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3576 쿼드코어 Cortex-A72@2.2GHz 및 쿼드코어 Cortex-A53@1.8GHz, 8nm 프로세스</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>ARM 말리 G52 MC3 GPU</li><li>OpenGL ES 1.1, 2.0 및 3.2, OpenCL 최대 2.0 및 Vulkan 1.1와 완벽하게 호환됩니다. MMU를 탑재한 전용 2D 하드웨어 엔진은 디스플레이 성능을 극대화하고 매우 원활한 작동을 제공합니다.</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8</li><li>INT4, INT8, INT16, FP16, BF16 및 TF32 혼합 정밀도 지원</li><li>딥 러닝 프레임워크 지원: TensorFlow, Caffe, TFLite, PyTorch, ONNX, Android NN 등</li></th>
        </tr>
         <tr>
            <th>VPU/코덱</th>
            <th><li>하드웨어 디코딩: H.264, H.265, VP9, AV1, AVS2를 최대 8K@30fps 또는 4K@120fps까지 지원하고 고품질 JPEG 디코딩을 최대 4K@60fps.까지 지원합니다.</li><li>하드웨어 인코딩: H.264 및 H.265, JPEG 최대 4K@60fps. 지원</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>ISP, 16MP</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>2GB/4GB/8GB/16GB (최대 16GB) 32비트 LPDDR5 (V1.3) / LPDDR4X (V2.0)</li></th>
        </tr>
        <tr >
            <th>플래시</th>
            <th><li>32/64/128GB eMMC</li><li>캐리어 보드 카드 슬롯을 통한 microSD 확장</li><li>PCIe 2.1 ×1 NVMe CM5-IO의 M.2 M-Key 소켓을 통한 SSD</li></th>
        </tr>
        <tr>
            <th>디스플레이</th>
            <th><li>1x HDMI OUT 2.1, 4K@120fps 지원</li><li>1x MIPI DSI 해상도 최대 2560×1600@60Hz</li><li>1x DP 1.4 해상도 최대 4K@120fps</li></th>
        </tr>
        <tr>
            <th>카메라</th>
            <th><li>1x 4레인 MIPI CSI, 레인당 최대 2.5Gbps</li><li>1x 2레인 MIPI CSI, 레인당 최대 2.5Gbps</li></th>
        </tr>
        <tr>
            <th>네트워크</th>
            <th>
              <li>보드-보드 커넥터를 통해 MDI 차동 신호가 노출되는 온보드 기가비트 이더넷 PHY(RTL8211F 제품군) RJ45 소켓이 캐리어에 있음</li>
               <li>온보드 IEEE 802.11a/b/g/n/ac/ax WIFI6 및 BT5.3 <a href="https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo">syn43752</a></li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>2 다중화 PCIe 2.1 ×1 인터페이스(최대 5GT/s); 아래 인터페이스 참고 사항을 참조하세요.</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1 USB 3.2 Gen1 / DP 인터페이스 그룹(Type-C Alt 모드)</li><li>1 추가 USB 3.2 PCIe1 / SATA1과 다중화되는 Gen1 인터페이스; 두 그룹 모두 동반 USB 2.0 신호를 가지며 다중화 제한이 적용됩니다.</li></th>
        </tr>
        <tr>
            <th>오디오</th>
            <th><li>SPDIF_Tx x1</li><li>CM5-IO의 ES8388 코덱에서 제공되는 아날로그 왼쪽/오른쪽 오디오</li><li>I2S x1</li></th>
        </tr>
         <tr>
            <th rowspan="3">기타</th>
            <th ><li>UART 디버그 x1</li><li>팬 x1</li><li>RTC 1개</li></th>
        </tr>
    </tbody>
</table>

### 모듈 인터페이스 및 다중화 {#module-interfaces}

CM5 V1.3 및 CM5-IO V1.1 회로도와 RK3576 데이터시트 V1.0(페이지 16–20)를 기반으로 합니다. 칩 제한이 모든 인터페이스의 동시 가용성을 의미하지는 않습니다. 실제 작동은 캐리어 배선 및 소프트웨어 구성에 따라 다릅니다.

| 인터페이스 그룹 | 사용 가능한 기능 | 제한 사항 |
| --- | --- | --- |
| USBDP | USB 3.2 Gen1(5Gbps) / DP 1.4, Type-C Alt 모드 사용 | DP 최대 4K@120Hz; USB 및 DP는 고속 차선을 공유하며 일치하는 차선 구성이 필요합니다. |
| 콤보 PHY0 | PCIe 2.1 ×1 / SATA 3.1 | 하나를 선택하세요. PCIe 최대 5GT/초, SATA 최대 6GT/초 |
| 콤보 PHY1 | PCIe 2.1 ×1 / SATA 3.1 / USB 3.2 Gen1 | 하나를 선택하세요. PCIe1 또는 SATA1을 선택하면 USB3 OTG1과 동반 USB2 OTG1이 모두 비활성화됩니다. |
| HDMI | HDMI 2.1, 최대 4K@120Hz | CM5-IO는 HDMI 소켓을 제공합니다. 칩 수준 HDMI/eDP 멀티플렉싱만으로는 eDP에 대한 캐리어 지원이 설정되지 않습니다. |
| MIPI DSI | 1×4 레인 D-PHY, 최대 2560×1600@60Hz | 호환 가능한 패널 타이밍, 드라이버 및 케이블링이 필요합니다. |
| MIPI CSI | 1×4-차선 + 1×2-차선 | CM5-IO로 라우팅됨 |

CM5-IO는 M.2에 PCIe0을 사용하고 USB 허브에 다른 콤보 인터페이스의 USB 모드를 사용합니다. microSD, M.2, 40핀, 팬 및 헤드폰 커넥터는 캐리어에 있습니다. 모듈은 해당 신호를 노출합니다. USB 3.2 Gen1은 일반적으로 USB 3.0(5Gbps)라고도 합니다.

### RK3576 블록 다이어그램 {#rk3576-block-diagram}
<details>
    <summary>
        RK3576 블록 다이어그램
    </summary>
    <img
  src="/img/sige/rk3576.png"
  alt="rk3576 block diagram"
  className="session-details-live-video"/>
</details>

### 하드웨어 핀 정의 {#hardware-pin-definitions}

![ArmSoM-cm5-pinlist](/img/cm/cm5-pinlist.png)

<div className="armsom-image-caption">ArmSoM-cm5-핀리스트</div>


### 전기적 특성 {#electrical-characteristics}
다음은 다양한 상태에서 ArmSoM-CM5 및 ArmSoM-CM5-IO의 현재 소비량을 보여주는 표입니다.

| 아니요. | 제품 | SoC | DC 입력 전압 | 대기 전류(OS 인터페이스) | 전원이 꺼진 전류 | 최대 전류(CPU 스트레스 테스트) |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | CM5 | RK3576 | 4.0 V | 350 mA | 0.1 mA | 1040 mA |
| 4 | CM5-IO | RK3576 | 12.0 V | 480 mA | 27 mA | 735 mA |

권장 CM5 모듈 입력 전압은 4.0V이며 5.5V를 초과해서는 안 됩니다. 테이블에는 원래 전력 소비 측정값이 유지됩니다. CM5-IO 12.0V 항목은 모듈 공급 장치가 아닌 캐리어 보드 입력을 나타냅니다. 아래의 별도 CM5-IO 전원 요구 사항을 따르세요.


## CM5-IO 제품 소개 {#cm5-io}

CM5-IO는 ArmSoM CM5용 IO 보드이며 크기는 100x80x29mm입니다. 제작자, 학습자, 개발자를 위해 특별히 설계된 소형 AI 컴퓨터로 다양한 스마트 기기에 AI 기술을 빠르게 적용할 수 있습니다.

<span id="cm5-io-doc-section-1" className="armsom-section-anchor" />

## CM5-IO 하드웨어 정보 {#cm5-io-hardware-information}

### 하드웨어 사양 {#cm5-io-hardware-specifications}

CM5-IO 보드는 시스템 및 임베디드 보드 개발 지원을 목표로 CM5 컴퓨팅 모듈용으로 특별히 설계된 확장 보드입니다.

- 1x HDMI 출력, 1x Typec(DP) 출력
- 4x USB 3.0 Type-A, 하나의 USB 3.0 업스트림 링크를 공유하는 RTS5411S 허브로 확장됨
- J5에 PoE 탭이 노출된 기가비트 이더넷 RJ45; PoE 전원을 공급하려면 호환 가능한 PoE 전원 모듈이 필요합니다.
- USB Type-C를 통한 펌웨어 깜박임 및 장치 모드
- GPIO: 40-PIN 헤더
- 전원 커넥터: 12V 전원 입력용 DC 배럴 잭, 외부 직경 5.5mm, 내부 직경 2.0mm, 중앙 양극, 외부 음극
- 확장: M.2(M-키, PCIe 지원), microSD
- MIPI DSI: 1x 4-레인 MIPI DSI, 최대 2560×1600@60Hz 칩 성능, 패널 및 소프트웨어 지원에 따라 다름
- MIPI CSI0: 1x 4-레인 MIPI CSI, 각 레인은 최대 2.5Gbps
- MIPI CSI1: 1x 2-레인 MIPI CSI, 각 레인은 최대 2.5Gbps
- 기타: HPOUT, FAN, VRTC
- 전압 범위: 5V-23V
- 치수: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 인치)
- 무게: 65.2g

### 하드웨어 인터페이스 {#cm5-io-hardware-interfaces}

![ArmSoM-cm5-io](/img/cm/cm5-io-layout.png)

<div className="armsom-image-caption">ArmSoM-cm5-io</div>


:::tip

cm5-io 보드는 12V DC 전원 공급 장치를 사용합니다.

:::

### 핀 정의 {#cm5-io-pin-definition}

<details>
    <summary>
        40-PIN 헤더
    </summary>
<div className='gpio_style'>

| GPIO 숫자 |  기능 |   핀    |  핀     |  기능  | GPIO 숫자 |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
| |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |      |  
|140| CAN1_RX_M2 / I2C3_SDA_M0 / UART2_RX_M1 / GPIO4_B4_d   | <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |      |
|141| CAN1_TX_M2 / I2C3_SCL_M0 / UART2_TX_M1 / GPIO4_B5_d   |  <div className='green'>5</div>  | <div className='black'>6</div>  |GND | -           |
|20| PWM0_CH0_M0 / GPIO0_C4_d  |  <div className='green'>7</div>  | <div className='green'>8</div>  |  <div className='orange-txt'>UART0_TX_M0</div> / GPIO0_D4_u |28|
|  - |   GND    |  <div className='black'>9</div>  | <div className='green'>10</div> |  <div className='orange-txt'>UART0_RX_M0</div> / GPIO0_D5_u |     29      |
| - |  -   | <div className='green'>11</div>  | <div className='green'>12</div> | -    |     -     |
|-|- | <div className='green'>13</div>  | <div className='black'>14</div> |    GND     |             |
| - | - | <div className='green'>15</div>  | <div className='green'>16</div> | GPIO2_D1_d /  UART4_RX_M0 / I2C6_SDA_M2 / PWM2_CH1_M2  | 89 |
|  |  +3.3V | <div className='red'>17</div> | <div className='green'>18</div> |   GPIO2_D0_d / UART4_TX_M0 / I2C6_SCL_M2 / PWM2_CH0_M2  |88|
| 97 |  I2C7_SDA_M1 / SPI3_MOSI_M0 / UART3_RX_M0 / GPIO3_A1_d | <div className='green'>19</div>  | <div className='black'>20</div> |    GND     |  - |
| 98 |  CAN1_TX_M3 / SPI3_MISO_M0 / SPDIF_RX1_M1 / UART3_CTSN_M0 / GPIO3_A2_d  | <div className='green'>21</div>  | <div className='green'>22</div> | SARADC_VIN4 |  - |
| 96 |  I2C7_SCL_M1 / SPI3_CLK_M0 / UART3_TX_M0 / GPIO3_A0_d  | <div className='green'>23</div>  | <div className='green'>24</div> | GPIO3_A3_d / CAN1_RX_M3 / SPI3_CSN0_M0  / UART3_RTSN_M0 / SPDIF_TX1_M1 | 99|
|- |  GND | <div className='black'>25</div>  | <div className='green'>26</div> | - | - |
|  111 |  I2C4_SDA_M3 / UART2_RX_M2 / GPIO3_B7_d |  <div className='green'>27</div>  | <div className='green'>28</div> | GPIO2_D6_d / PWM2_CH6_M2 / SAI3_MCLK_M2  | 94 |
|112| I2C4_SCL_M3 / UART2_TX_M2 / GPIO3_C0_d  | <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |      -     |
|126|   SPI3_MOSI_M1 / PWM2_CH6_M3 / GPIO3_D6_d| <div className='green'>31</div>  | <div className='green'>32</div> | -  | -  |
| -  | - | <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |  -    |
| -  | -   | <div className='green'>35</div>  | <div className='green'>36</div> |  - |   - |
| - | - | <div className='green'>37</div> | <div className='green'>38</div> |  -    |   -   |
| -|  GND | <div className='black'>39</div>  | <div className='green'>40</div> | -   |     -     |

</div>
</details>

:::note
 공유 40 핀 및 팬 신호
핀 28 공유 `PWM2_CH6_M2 / SAI3_MCLK_M2` 팬 제어 기능 포함; 이는 동시에 두 개의 독립적인 기능으로 구성될 수 없습니다. 에이 `-` 표의 기능은 이 캐리어에 노출되지 않은 기능을 나타내며 사용 가능한 GPIO로 취급되어서는 안 됩니다. 핀 22은 범용 디지털 GPIO이 아닌 ADC 입력입니다.

:::


<details>
    <summary>
        FAN
    </summary>
0.8mm 커넥터(CN32)

|핀 |과제 |   설명 |
 :--------: | :---------: | :--------: | 
|1    | VCC_5V0 | 5V 전력 출력 |
|2    | GND | GND |
|3    | 전환된 팬 리턴 | Q45 수집기에 연결되고 Q45/Q46에 의해 제어됩니다. 직접적인 로직 레벨 PWM 출력이 아님 |
</details>

<details>
    <summary>
        HPOUT
    </summary>
0.8mm 커넥터(CN3)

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

0.8mm 커넥터(J27)

|핀        | 과제  | 설명|
 :--------: | :---------: | :--------: | 
|1          | +         | 양극      |
|2          | -         | 음극    |
</details>

<details>
    <summary>
        PoE 입력(J5)
    </summary>

| 핀  | 과제 | 설명 |
| :--: | :--------: | :---------: |
|  1   |    VC1     |     TX1     |
|  2   |    VC2     |     RX1     |
|  3   |    VC3     |     TX2     |
|  4   |    VC4     |     RX2     |

</details>


<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## 자원 {#resources}

### SDK 소스 코드 {#sdk-source-code}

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
            <h2>CM5 커널</h2>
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
            <h2>CM5 uboot</h2>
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
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12의 경우 CM5:** <br/>Debian 12 (Bookworm) 시스템 이미지. 공유 드라이브에서 일치하는 제품 폴더를 엽니다. 사용 가능한 버전과 데스크톱 변형이 여기에 나열됩니다. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **CM5용 Android14:** <br/>최신 OS 업그레이드를 통해 장치를 더욱 개인화하고 보호하며 액세스 가능하게 만드세요. 향상된 사진 품질, 새로운 테마 및 AI 생성 배경화면. 귀하의 건강, 안전 및 데이터에 대한 개인 정보 보호 업데이트. 접근성 기능도 확장되었습니다. |[Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 CM5에 대한 LTS:** <br/>Ubuntu 22.04 LTS(Jammy Jellyfish) 시스템 이미지. 공유 드라이브의 제품 폴더에서 일치하는 이미지를 선택하세요. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### 제3자 시스템   {#third-party-system}

| 로고  | 설명  | 다운로드|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian의 경우 CM5 :** <br/>  Armbian은 사용자가 다양한 단일 보드 컴퓨터에 대한 가변 사용자 공간 구성에서 작동하는 커널을 사용하여 즉시 사용 가능한 이미지를 생성할 수 있는 컴퓨팅 빌드 프레임워크입니다. 지원되는 일부 보드에 대해 다양한 사전 빌드 이미지를 제공합니다. 보통 Debian 또는 Ubuntu 맛이 납니다. |**CM5-IO**:[armbian 이미지](https://armbian.com/boards/armsom-cm5-io)   <br/>  **CM5-RPI-CM4-IO**:[armbian 이미지](https://armbian.com/boards/armsom-cm5-rpi-cm4-io)   |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **CM5용 ubuntu-rockchip :** <br/> 이 프로젝트의 목표는 Rockchip RK3588 기기에 기본 Ubuntu 환경을 제공하는 것입니다. 익숙한 환경을 위한 Ubuntu 서버 또는 데스크톱 이미지로 지금 시작해 보세요. | [우분투-록칩 이미지](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
| ![Maskrom Studio](/img/maskrom-studio-logo.png) | **CM5-IO용 Windows on Arm (커뮤니티 UEFI)** <br/> [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) 0.6.2 이상으로 eMMC에서 Windows 11 23H2를 부팅합니다. [woa-rk3576](https://github.com/gahingwoo/woa-rk3576) 0.6.3 이상의 WinPE 또는 Maskrom Studio 0.2.6 이상으로 32, 64, 128 GB 모듈에 설치할 수 있습니다. 실제 CM5-IO 보드에서는 32 GB 모듈로 설치를 확인했습니다. 64 GB와 128 GB 모듈은 CI에서만 검증했습니다. ArmSoM 공식 지원 대상이 아닌 커뮤니티 프로젝트입니다. [설치 절차와 하드웨어 지원 현황](../Getting%20Started/16.windows-on-arm-cm5-io.md) | **CM5-IO** <br/> [UEFI 펌웨어](https://github.com/gahingwoo/edk2-rk3576/releases/latest) <br/> [Windows 드라이버](https://github.com/gahingwoo/woa-rk3576/releases/latest) <br/> [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases/latest) |

### 하드웨어 리소스  {#hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>CM5 하드웨어 리소스</span>
</a>
<br/>

[ArmSoM-CM5 핀 테이블](https://docs.google.com/spreadsheets/d/1TFBTV2u73eYIFKA2MqlkeFjA-SvN_Uhu/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true) - 핀 테이블

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>CM5</h2>
                <p>SCH,2D</p>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📗</i>
            </div>
            <div class="content">
                <h2>CM5-IO</h2>
                <p>SCH,PCB,2D,SMD</p>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>데이터시트</h2>
            <p>IC,커넥터 데이터시트</p>
        </div>
    </div>
</a>
</div>

<span id="cm5-io-doc-section-2" className="armsom-section-anchor" />

### CM5-IO 리소스 {#cm5-io-resources}

#### SDK 소스 코드 {#cm5-io-sdk-source-code}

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

<a href="https://github.com/ArmSoM/rk3576-andriod-sdk" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Android14 SDK</h2>
            <p>개선됨 Rockchip Android</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>CM5 커널</h2>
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
            <h2>CM5 uboot</h2>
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

#### 공식 이미지 {#cm5-io-official-images}

ArmSoM는 다음과 같은 공식 시스템 이미지를 제공합니다. 공유 드라이브에서 일치하는 제품 폴더와 이미지 버전을 선택하세요. [이미지를 플래시하는 방법](/getting-start/flash-img)📤

##### 다운로드 {#cm5-io-download}

다음 시스템은 ArmSoM 공식에 의해 테스트되고 검증되었습니다.

네트워크 디스크 주소: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>구글 드라이브 링크</span>
</a>

| 로고 | 설명 | 다운로드 |
|:----:|:-----------:|:--------:|
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 for CM5-IO:** <br/>Debian 12 (Bookworm) 시스템 이미지. 공유 드라이브에서 일치하는 제품 폴더를 엽니다. 사용 가능한 버전과 데스크톱 변형이 여기에 나열됩니다. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 CM5-IO용 LTS:** <br/>Ubuntu 22.04 LTS(Jammy Jellyfish) 시스템 이미지. 공유 드라이브의 제품 폴더에서 일치하는 이미지를 선택하세요. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Android](/img/sige/android.png) | **Android 14의 경우 CM5:** <br/> 최신 OS 업그레이드를 통해 장치가 더욱 개인화되고 안전하며 접근성이 향상됩니다. 향상된 사진 품질, 새로운 테마, AI 생성 배경화면을 제공합니다. 개인 정보 업데이트는 접근성 기능을 확장하는 동시에 건강, 안전, 데이터를 보호합니다. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

#### 제3자 이미지 {#cm5-io-third-party-images}

| 로고 | 설명 | 다운로드 |
|:----:|:-----------:|:--------:|
| ![armbian-logo](/img/armbian-logo.png) | **Armbian의 경우 CM5:** <br/> Armbian은 사용자가 단일 보드 컴퓨터의 다양한 사용자 공간 구성을 기반으로 작동하는 커널을 사용하여 즉시 사용 가능한 이미지를 만들 수 있도록 하는 빌드 프레임워크입니다. 일반적으로 Debian 또는 Ubuntu를 기반으로 지원되는 일부 SBC에 대해 사전 구축된 다양한 이미지를 제공합니다. | [Armbian 이미지](https://armbian.com/boards/armsom-cm5-io) |
| ![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4) | **Ubuntu-Rockchip의 경우 CM5:** <br/> 이 프로젝트는 Rockchip RK3588 기기에 기본 Ubuntu 환경을 제공하는 것을 목표로 합니다. 적절한 Ubuntu 서버 또는 데스크톱 이미지를 선택하여 바로 시작하고 친숙한 환경을 즐겨보세요. | [Ubuntu-Rockchip 이미지](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |
| ![Maskrom Studio](/img/maskrom-studio-logo.png) | **CM5-IO용 Windows on Arm (커뮤니티 UEFI)** <br/> [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) 0.6.2 이상으로 eMMC에서 Windows 11 23H2를 부팅합니다. [woa-rk3576](https://github.com/gahingwoo/woa-rk3576) 0.6.3 이상의 WinPE 또는 Maskrom Studio 0.2.6 이상으로 32, 64, 128 GB 모듈에 설치할 수 있습니다. 실제 CM5-IO 보드에서는 32 GB 모듈로 설치를 확인했습니다. 64 GB와 128 GB 모듈은 CI에서만 검증했습니다. ArmSoM 공식 지원 대상이 아닌 커뮤니티 프로젝트입니다. [설치 절차와 하드웨어 지원 현황](../Getting%20Started/16.windows-on-arm-cm5-io.md) | [UEFI 펌웨어](https://github.com/gahingwoo/edk2-rk3576/releases/latest) <br/> [Windows 드라이버](https://github.com/gahingwoo/woa-rk3576/releases/latest) <br/> [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases/latest) |

#### 하드웨어 리소스 {#cm5-io-hardware-resources}

cm5-io 개발 키트에 대한 회로도, PCB, DXF 및 기타 하드웨어 문서를 받아 개발을 빠르게 시작하세요.


<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>CM5 하드웨어 리소스</span>
</a>
<br/>

[ArmSoM-CM5 핀 테이블](https://docs.google.com/spreadsheets/d/1TFBTV2u73eYIFKA2MqlkeFjA-SvN_Uhu/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true) - 핀 테이블

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>CM5</h2>
                <p>SCH,2D</p>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📗</i>
            </div>
            <div class="content">
                <h2>CM5-IO</h2>
                <p>SCH,PCB,2D,SMD</p>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>데이터시트</h2>
            <p>IC,커넥터 데이터시트</p>
        </div>
    </div>
</a>
</div>


<span id="product-manual" className="armsom-section-anchor" />

## CM5 사용자 매뉴얼 {#cm5-manual}

<span id="cm5-io-doc-section-3" className="armsom-section-anchor" />

### 시작하기 {#cm5-io-getting-started}

:::tip

다음 텍스트에서 "CM5 키트"는 CM5 + CM5-IO를 의미합니다.

:::

#### 도구 준비 {#cm5-io-tools-preparation}

키트 전원을 준비한 뒤 내장 eMMC 또는 microSD 중 하나를 부팅 매체로 선택합니다. 나머지 장비는 사용 목적에 따라 준비하세요.

| 사용 목적 | 준비물 |
| --- | --- |
| 키트 전원 | CM5 + CM5-IO V1.1 및 12 V DC 전원 어댑터. 외경이 5.5 mm이고 잭의 중심 핀(직경 2.0 mm)에 맞는 원형 플러그를 사용합니다. |
| 내장 eMMC에 이미지 쓰기 | 데이터 전송을 지원하는 USB-C 케이블로 CM5-IO의 USB-C 포트와 PC를 연결합니다. 이미지를 쓰는 동안 전원을 유지하세요. |
| microSD로 부팅 | 용량 8 GB 이상, Class 10 이상인 microSD(TF) 카드와 카드 리더기. |
| 로컬 데스크톱 | HDMI 모니터, 해당 영상 케이블, 키보드, 마우스. |
| SSH 원격 접속 | 초기 설치 시 호스트 이름, 사용자 계정, 네트워크와 SSH를 설정합니다. 유선 접속에는 이더넷 케이블을 준비하세요. |
| 카메라 | 4레인 OV13850은 [ArmSoM Camera Module 1](./armsom-camera-module1), 2레인 IMX219는 [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) 또는 [ArmSoM Camera Module 2](./armsom-camera-module2)를 사용할 수 있습니다. |
| MIPI 디스플레이 | [Display 10 HD](./armsom-display-10-hd) |
| 선택 주변기기 | 오디오 케이블, RTC 배터리, 팬은 각각 0.8 mm 수직 커넥터에 연결합니다. 필요한 주변기기만 준비하세요. |

ArmSoM에서 확인한 SanDisk 카드는 개발용 32 GB microSD, 상시 동작용 32 GB 차량 녹화·감시 카메라용 카드, 8 GB Class 10, 128 GB Class 10 microSDXC(48 MB/s)입니다.

#### 전원공급장치 {#cm5-io-power-supply}

CM5-IO의 DC 배럴 잭에 중앙이 양극인 12 V DC 어댑터를 연결하세요.

<span id="doc-section-6" className="armsom-section-anchor" />

#### 액세서리 {#accessories}

ArmSoM-CM5-IO용으로 설계된 공식 액세서리는 컴퓨터에서 최적의 성능을 얻을 수 있도록 돕기 위해 만들어졌습니다.

<div class="cards cards--two-column">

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

<a href="./armsom-camera-module2" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module2.webp')} alt="ArmSoM Camera Module 2 (IMX219)"/>
    </div>
    <div class="card-content">
        <h2>카메라 모듈 2</h2>
        <p>Sony IMX219 센서를 탑재한 800만 화소 MIPI CSI-2 카메라 모듈입니다.</p>
    </div>
</div>
</a>

<a href="./sige-active-cooling-kit#cm5-cm7s" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp')} alt="ArmSoM 능동 냉각 키트 · CM5 / CM7S" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>ArmSoM 능동 냉각 키트</h2>
        <p>CM5 / CM7S용 방열판 및 팬 키트입니다.</p>
    </div>
</div>
</a>
</div>

#### 이미지 기록 방법 {#cm5-io-choosing-a-flashing-method}

<FlashOptions model="cm5" />

## 인터페이스 및 성능 테스트 {#interface-performance-tests}

<span id="cm5-io-doc-section-4" className="armsom-section-anchor" />

### 인터페이스 사용법 {#cm5-io-interface-usage}

CM5 키트를 처음 사용하시는 경우, [하드웨어 인터페이스](#cm5-io-hardware-interfaces) 각 제품의 다음 내용을 더 잘 이해하는 데 도움이 될 것입니다.

#### 직렬 포트 디버깅 {#cm5-io-debugging-serial-port}

USB-TTL 어댑터를 CM5-IO의 40핀 헤더에 연결합니다. TX와 RX는 서로 교차하여 연결하고 GND는 GND에 연결합니다.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![CM5-IO 디버그 UART 배선도. 6번 핀(GND)은 GND에, 8번 핀(TX)은 RX에, 10번 핀(RX)은 TX에 연결합니다.](/img/cm/cm-io-debug-uart.svg)

<figcaption>RESET 버튼을 왼쪽에 두면 오른쪽 열의 핀 번호는 위에서부터 2, 4, 6, 8, 10 순으로 짝수입니다.</figcaption>
</figure>

#### 이더넷 포트 {#cm5-io-ethernet-port}

1. 먼저 이더넷 케이블의 한쪽 끝을 CM5 키트의 이더넷 포트에 삽입하고 다른 쪽 끝을 라우터에 연결하여 네트워크가 제대로 작동하는지 확인하세요.
2. 시스템이 시작되면 추가 구성 없이 IP 주소가 DHCP를 통해 이더넷 카드에 자동으로 할당됩니다.
3. CM5 키트의 Linux 시스템에서 IP 주소를 보려면 다음 명령을 사용하십시오.

```
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: end0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c6:9c:b0:7e:2b:1f brd ff:ff:ff:ff:ff:ff permaddr aa:a6:84:1b:0d:21
    inet 192.168.10.78/24 brd 192.168.10.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 86221sec preferred_lft 86221sec
    inet6 fe80::5bb0:d96f:926d:b334/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
3: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether cc:64:1a:33:b5:40 brd ff:ff:ff:ff:ff:ff
4: wlan1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether ce:64:1a:33:b5:40 brd ff:ff:ff:ff:ff:ff
```

CM5 키트가 시작된 후 IP 주소를 확인하는 세 가지 방법이 있습니다.

- HDMI 모니터를 연결하고 시스템에 로그인한 뒤 터미널을 이용해 `ip a` IP 주소를 확인하는 명령입니다.
- 연결하다 [디버그 직렬 포트](#cm5-io-debugging-serial-port) 터미널을 사용하여 `ip a` IP 주소를 확인하는 명령입니다.
- 디버그 직렬 포트나 HDMI 모니터가 없는 경우 라우터의 관리 인터페이스를 통해 CM5 키트의 이더넷 포트의 IP 주소를 확인할 수도 있습니다. 그러나 때로는 IP 주소가 라우터에 표시되지 않을 수도 있습니다. IP 주소가 표시되지 않으면 다음과 같이 문제를 해결하십시오.
    - 먼저 Linux 시스템이 정상적으로 시작되었는지 확인하세요. CM5 키트의 녹색 표시등이 계속 켜져 있으면 일반적으로 올바르게 시작된 것입니다.
    - 이더넷 케이블이 제대로 연결되어 있는지 확인하거나 다른 케이블을 사용해 보십시오.
    - 라우터가 IP 주소를 제대로 할당할 수 없거나 할당된 IP 주소가 라우터에 표시되지 않는 문제가 발생했으므로 다른 라우터를 사용해 보십시오.
    - 다른 라우터를 사용할 수 없는 경우 HDMI 모니터를 연결하거나 디버그 직렬 포트를 사용하여 IP 주소를 확인해야 합니다.

:::tip

CM5 키트의 DHCP 자동 IP 할당에는 구성이 필요하지 않습니다.

:::

4. 사용 `ping` 네트워크 연결을 확인하는 도구입니다.

네트워크 연결을 테스트하는 명령은 다음과 같습니다. 당신은 `ping` 눌러서 명령 `Ctrl+C`.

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

#### WiFi {#cm5-io-wifi}

CM5 키트에는 온보드 Wi-Fi 모듈이 포함되어 있으므로 외부 네트워크 장치가 필요하지 않습니다. 그것은 [표준 4세대 안테나](https://www.armsom.org/product-page/sige7-metal-shell).

**명령줄을 통해 서버 이미지를 사용하여 Wi-Fi에 연결**

1. 먼저 Linux 시스템에 로그인하세요. 다음 세 가지 방법 중 하나로 이 작업을 수행할 수 있습니다.
   - CM5 키트가 네트워크 케이블에 연결되어 있으면 SSH를 통해 원격으로 로그인할 수 있습니다.
   - CM5 키트가 디버그 직렬 포트에 연결되어 있으면 직렬 터미널을 사용하여 로그인할 수 있습니다.
   - CM5 키트가 HDMI 디스플레이에 연결되어 있는 경우, HDMI 화면에 표시된 단말기를 이용하여 로그인할 수 있습니다.

2. 사용 `nmcli dev wifi` 근처 WiFi 핫스팟을 검색하는 명령입니다.

   ```bash
   # 1. Enable WiFi
   armsom@armsom:~$ nmcli r wifi on
   # 2. Scan for WiFi
   armsom@armsom:~$ nmcli dev wifi
   # 3. Connect to a WiFi network
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![Wi-Fi nmcli scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. 사용 `nmcli` 검색된 WiFi 네트워크에 연결하는 명령:

   - 바꾸기 `wifi_name` 연결하려는 WiFi 핫스팟의 이름을 사용하세요.
   - 바꾸기 `wifi_password` 해당 WiFi 핫스팟의 비밀번호를 입력하세요.

   ```bash
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. 사용 `ip addr show wlan0` WiFi 연결의 IP 주소를 보는 명령입니다.

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. 사용 `ping` WiFi를 통한 네트워크 연결을 테스트하는 명령입니다. 다음을 사용하여 ping 명령을 중단할 수 있습니다. `Ctrl+C`.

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

**그래픽 인터페이스를 통해 서버 이미지를 사용하여 Wi-Fi에 연결**

1. Linux 시스템에 로그인하세요. 다음 세 가지 방법 중 하나로 이 작업을 수행할 수 있습니다.
   - CM5 키트가 네트워크 케이블에 연결되어 있으면 SSH를 통해 원격으로 로그인할 수 있습니다.
   - CM5 키트가 디버그 직렬 포트에 연결된 경우 직렬 터미널을 사용하여 로그인할 수 있습니다(Minicom은 그래픽 인터페이스를 표시할 수 없으므로 MobaXterm을 사용하십시오).
   - CM5 키트가 HDMI 디스플레이에 연결되어 있는 경우, HDMI 화면에 표시된 단말기를 이용하여 로그인할 수 있습니다.

2. 명령줄에 다음을 입력합니다. `nmtui` WiFi 연결 인터페이스를 여는 명령입니다.

   ![Wi-Fi nmtui](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom:~$ nmtui
   ```

3. "연결 활성화"를 선택하고 Enter를 누르십시오.

   ![Wi-Fi nmtui connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. 연결하려는 Wi-Fi 핫스팟을 선택하고 비밀번호를 입력하세요. 연결되면 연결된 Wi-Fi 네트워크 옆에 별표(*)가 나타납니다.

   ![Wi-Fi nmtui success](/img/general-tutorial/wifi-nmcli-success.png)

5. 사용 `ip addr show wlan0` WiFi 연결의 IP 주소를 보는 명령입니다.

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. 사용 `ping` WiFi 네트워크 연결을 테스트하는 명령입니다. 다음을 사용하여 ping 명령을 중단할 수 있습니다. `Ctrl+C`.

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

1. 바탕 화면의 네트워크 구성 아이콘을 클릭합니다. (Wi-Fi 테스트 시 네트워크 케이블이 분리되어 있는지 확인하세요.)
2. Wi-Fi에 성공적으로 연결되면 브라우저를 열어 인터넷에 접속할 수 있는지 확인할 수 있습니다.

   ![Wi-Fi desktop set](/img/general-tutorial/wifi-desktop-set.png)

**네트워크 설정**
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

#### 블루투스 {#cm5-io-bluetooth}

```bash
# 1. Activate Bluetooth
armsom@armsom:~$ sudo service bluetooth start
# 2. Enter bluetoothctl
armsom@armsom:~$ bluetoothctl
# 3. Enter the following commands to connect
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair yourDeviceMAC
```

#### HDMI {#cm5-io-hdmi}

CM5 키트는 HDMI 최대 4Kp120을 지원합니다.

1. HDMI 케이블을 사용하여 CM5 키트를 HDMI 디스플레이에 연결합니다.
2. Linux 시스템을 부팅한 후 HDMI 디스플레이에 이미지 출력이 있으면 HDMI 인터페이스가 정상적으로 작동하고 있음을 나타냅니다.

:::tip

참고: 많은 노트북에는 HDMI 포트가 있지만 일반적으로 HDMI 입력이 아닌 출력만 지원합니다. 이는 다른 장치의 HDMI 출력을 노트북 화면에 표시할 수 없음을 의미합니다. 개발 보드의 HDMI를 노트북의 HDMI 포트에 연결하려는 경우 먼저 노트북이 HDMI 입력을 지원하는지 확인하세요. HDMI에 아무것도 표시되지 않는 경우, 서버 버전에서는 터미널만 표시되므로 사용 중인 시스템이 데스크톱 버전인지 확인하세요.

:::

##### HDMI ~ VGA 디스플레이 테스트 {#cm5-io-hdmi-to-vga-display-test}

1. 다음 액세서리가 필요합니다.
   - HDMI - VGA 어댑터
   - VGA 케이블 및 VGA 입력을 지원하는 모니터

2. HDMI에서 VGA 디스플레이 테스트는 아래와 같습니다.

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

HDMI를 VGA 디스플레이로 사용하는 경우 CM5 키트 또는 Linux 시스템에서 아무것도 구성할 필요가 없습니다. 개발 보드의 HDMI 인터페이스가 올바르게 표시된다면 제대로 작동할 것입니다. 문제가 발생하면 HDMI-VGA 어댑터, VGA 케이블, 모니터를 확인하세요.

:::

#### USB {#cm5-io-usb}

##### USB 마우스 또는 키보드 연결 테스트 {#cm5-io-usb-mouse-or-keyboard-connection-test}

1. USB 키보드를 CM5 키트의 USB 포트에 삽입하세요.
2. CM5 키트를 HDMI 디스플레이에 연결합니다.
3. 마우스나 키보드가 시스템을 정상적으로 작동할 수 있으면 USB 포트가 올바르게 작동하고 있음을 나타냅니다. (마우스는 데스크톱 버전의 시스템에서만 사용할 수 있습니다.)

##### USB 저장장치 연결 테스트 {#cm5-io-usb-storage-device-connection-test}

1. USB 플래시 드라이브 또는 USB 외장 하드 드라이브를 CM5 키트의 USB 포트에 삽입합니다.
2. 다음 명령을 실행하십시오. 다음에 대한 출력이 표시되면 `sdX`, 이는 USB 드라이브가 성공적으로 인식되었음을 나타냅니다.

```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```

3. 사용 `mount` USB 드라이브를 마운트하는 명령 `/mnt/`, 그러면 USB 드라이브에 있는 파일을 볼 수 있습니다.

```bash
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```

4. 장착 후 사용하세요. `df -h` USB 드라이브의 용량과 마운트 지점을 확인하는 명령:

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

##### USB 카메라 {#cm5-io-usb-camera}

1. UVC 프로토콜을 지원하는 USB 카메라를 준비한 후, USB 카메라를 CM5 키트의 USB 포트에 삽입하세요.

2. `v4l2-ctl --list-devices`로 USB 카메라의 캡처 장치 노드를 확인합니다. 이 예에서는 `/dev/video40`을 사용합니다.

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
Logitech HD Webcam C93 (usb-xhci-hcd.5.auto-1):
        /dev/video40
        /dev/video41
        /dev/media4
```

3. 데스크톱 환경에서는 Cheese/guvcview로 USB 카메라를 바로 열 수 있습니다. 사용 방법은 [ArmSoM 카메라 애플리케이션](../Advanced%20Manual/2.armsom-camera.md)을 참고하세요.

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-캠</div>

사진을 찍으라는 명령:

```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! jpegenc ! multifilesink location=/home/armsom/test.jpg;
```

비디오를 녹화하는 명령:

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


#### M.2 키M {#cm5-io-m2-key-m}

CM5 키트에는 M.2 키 M 커넥터가 있습니다.

- 제품 뒷면에는 M.2 Key M 커넥터가 있습니다. 보드에는 M.2 2280 NVMe SSD를 배치하기 위한 표준 M.2 2280 장착 구멍이 포함되어 있습니다.  
  **<font color='red'>참고: 이 M.2 인터페이스는 M.2 SATA SSD를 지원하지 않습니다.</font>**

```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```

#### 오디오 {#cm5-io-audio}

헤드폰을 CM5-IO의 HPOUT에 연결합니다.

부팅할 때 내장 아날로그 사운드 카드가 자동으로 설정됩니다. 아래 명령은 카드 ID로 이 장치를 선택합니다.

**사운드 카드 확인**

```bash
aplay -l
arecord -l
```

재생 장치 목록에서 `rockchipes8388c`를 찾습니다. 재부팅하면 카드 번호가 바뀔 수 있습니다.

**왼쪽 및 오른쪽 채널 테스트**

첫 번째 명령은 각 채널을 한 번씩 테스트합니다. 두 번째 명령은 오른쪽 채널의 샘플을 재생합니다. 원하는 WAV 파일의 경로로 바꿀 수 있습니다.

```bash
speaker-test -D plughw:CARD=rockchipes8388c,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8388c,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

**녹음**

:::tip 마이크 연결

보드에는 마이크용 테스트 패드 `T34`와 `T35`가 있습니다. 내장 오디오 코덱으로 녹음하려면 외장 차동 마이크를 이 두 패드에 직접 납땜해야 합니다. 헤드폰 단자는 재생 전용입니다.

:::

마이크에 대고 5초간 말합니다.

```bash
arecord -D plughw:CARD=rockchipes8388c,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

**녹음 파일 재생**

```bash
aplay -D plughw:CARD=rockchipes8388c,DEV=0 /tmp/mic.wav
```

#### FAN {#cm5-io-fan}

CM5 키트에는 0.8mm 커넥터를 사용하는 5V 팬이 함께 제공됩니다.

팬에는 5가지 기본 상태가 있습니다.

| 온도 | 상태 | PWM 속도 |
| ----------- | ----- | --------- |
| 아래 50°C   | 0     | 0         |
| 50°C-55°C    | 1     | 50        |
| 55°C-60°C    | 2     | 100       |
| 60°C-65°C    | 3     | 150       |
| 65°C-70°C    | 4     | 200       |
| 70°C 이상   | 5     | 250       |

```bash
// Check the current speed 
armsom@armsom:~$ cat /sys/class/hwmon/hwmon9/pwm1
```

#### 40 비밀번호 {#cm5-io-40-pin}

CM5 키트는 시중에 나와 있는 대부분의 센서와 호환되는 40-PIN GPIO 헤더를 제공합니다.

#### RGB LED {#cm5-io-rgb-led}

CM5 키트에는 녹색 LED가 있습니다.

- **사용자 녹색 LED:** 기본적으로 켜져 있으면 시스템이 정상적으로 작동하고 있음을 나타냅니다.

#### RTC {#cm5-io-rtc}

- CM5 키트에는 RTC IC가 장착되어 있습니다. **LK8563S**.
- 먼저 RTC 배터리를 2핀 헤더에 삽입하여 RTC IC에 전원을 공급합니다.
- 참고: RTC 배터리는 RTC 커넥터에 남아 있어야 하며 rtc LK8563S 장치가 생성되었는지 확인하세요.

```bash
armsom@armsom:~$ sudo dmesg | grep rtc
[    3.476710] rtc-hym8563 2-0051: rtc information is valid
[    3.488534] rtc-hym8563 2-0051: registered as rtc0
[    3.490109] rtc-hym8563 2-0051: setting system clock to 2024-06-16T09:45:52 UTC (1718531152)
```

- rtc0을 찾은 후 다음 명령을 사용하여 시스템 시간을 설정하고 이를 rtc0과 동기화합니다.

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:32:40.461910+00:00
armsom@armsom:~$ date
Fri Nov 03 2023 10:33:12 UTC
armsom@armsom:~$ sudo hwclock -w
armsom@armsom:~$ sudo hwclock -r
armsom@armsom:~$ sudo poweroff
```

- RTC 배터리를 제거하고 10분 이상 기다린 후 RTC 배터리를 다시 삽입하고 전원을 Sige7 켜세요. RTC가 시스템 시계와 동기화되어 있는지 확인하십시오.

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:35:40.461910+00:00
armsom@armsom:~$ date
Fri Nov 03 2023 10:36:01 UTC
```

#### MIPI-CSI {#cm5-io-mipi-csi}

| 포트 | 카메라 모듈 | 센서 해상도 및 프레임 속도 |
| --- | --- | --- |
| MIPI-CSI0 (J25) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#cm5-io-using-raspberry-pi-camera-module-2) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (크롭)<br/>640×480 @ 30 fps |
| MIPI-CSI0 (J25) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#cm5-io-using-raspberry-pi-camera-module-2) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (크롭)<br/>640×480 @ 30 fps |
| MIPI-CSI1 (J12) | [ArmSoM Camera Module 1 (OV13850)](#cm5-io-using-the-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI1 (J12) | [SC132GS (DC132, 컬러)](#cm5-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution 주의

**케이블을 연결하거나 분리하기 전에 전원을 끄세요.** J25와 J12는 동시에 사용할 수 있습니다. J25는 모듈의 실제 I²C 주소가 `0x10`이면 `raspberrypi-camera-v2`, `0x1a`이면 `armsom-camera-m2`를 선택하세요.

:::

<span id="cm5-io-enable-camera-configuration" className="armsom-section-anchor" />

**명령줄에서 카메라 활성화하기(모든 시스템 지원)**

부팅 설정 파일에서 사용하는 포트와 모듈에 해당하는 줄 앞의 `#`을 지우고 같은 포트의 다른 카메라 항목은 주석 처리하세요.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm5-io.txt
```

```ini
# MIPI-CSI0 (J25)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-raspberry-cam-v2-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-cam-m2-imx219-cs0-overlay.dtbo

# MIPI-CSI1 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-cam-m1-ov13850-cs1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-dc132-sc132gs-cs1-overlay.dtbo
```

**그래픽 메뉴 · ArmSoM OS 전용**

터미널에서 `sudo armsom-overlay`를 실행합니다. ↑/↓와 Space 키로 해당 포트의 기존 선택을 해제하고 새 모듈을 선택합니다. Esc를 누른 다음 **Review** 화면에서 **OK**를 선택하고 Enter를 누릅니다. 자세한 내용은 [오버레이 설정 가이드](/advanced-manual/overlay#menu-config)를 참고하세요.

- J25 · Raspberry Pi Camera Module 2 (`0x10`) → `raspberrypi-camera-v2 (imx219-cs0)`
- J25 · ArmSoM Camera Module 2 (`0x1a`) → `armsom-camera-m2 (imx219-cs0)`
- J12 · ArmSoM Camera Module 1 → `armsom-camera-m1 (ov13850-cs1)`
- J12 · SC132GS → `ArmSoM DC132 (SC132GS, J12 CSI1)`

어느 방법을 사용하든 설정을 저장한 후 `sudo reboot`를 실행합니다. 오버레이가 없으면 보드에 맞는 커널과 디바이스 트리 파일을 업데이트하세요.

<span id="cm5-io-basic-commands" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**카메라 및 비디오 노드 확인**

```bash
armsom-camera list
```

모델명과 커넥터 번호로 `/dev/videoN`을 찾아 아래 명령의 비디오 노드를 바꾸세요. 같은 모델을 두 대 연결했다면 모델명 대신 `list`에 나온 ID 또는 비디오 노드를 사용하세요.

<span id="cm5-io-install-gst-launch-10" className="armsom-section-anchor" />

<details>
<summary>카메라 도구 설치(필요한 경우)</summary>

`gst-launch-1.0`을 찾을 수 없다는 메시지가 표시되면 다음 명령을 실행하세요.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

데스크톱과 Server 버전 모두 사진과 동영상을 촬영할 수 있습니다. 미리보기는 데스크톱에서만 가능하며 `Ctrl+C`로 종료합니다. 모드를 변경하기 전에 모든 촬영과 미리보기를 중지하세요.

##### MIPI-CSI0 · J25 {#cm5-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#cm5-io-using-raspberry-pi-camera-module-2}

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

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30
armsom-camera status --camera imx219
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
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30` |

**기본 모드 복원**

```bash
sudo armsom-camera reset --camera imx219
```

</details>

<figure className="armsom-doc-figure">

![CM5 IMX219 sample photo of a desk and a rubber duck](/img/cm/cm5-imx219-sample.webp)

<figcaption>armsom-camera-module-2</figcaption>
</figure>

##### MIPI-CSI1 · J12 {#cm5-io-csi-ov13850-sc132gs}

###### ArmSoM Camera Module 1 (OV13850) {#cm5-io-using-the-armsom-camera-module1}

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

###### SC132GS (DC132) {#cm5-io-sc132gs}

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

다섯 가지 프레임 속도에 하나의 ISP39 IQ 파일을 사용합니다. 120 fps를 사용하려면 커널과 오버레이가 300 MHz와 600 MHz를 모두 지원해야 합니다.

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

:::tip

Debian 12 데스크톱에서는 Cheese와 guvcview에서도 카메라와 모드를 선택할 수 있습니다. 자세한 내용은 [ArmSoM 카메라 애플리케이션](/advanced-manual/armsom-camera) 문서를 참조하세요.

:::

#### MIPI DSI {#cm5-io-mipi-dsi}

CM5 키트는 최대 2560×1600@60Hz. 해상도를 지원합니다.

1. 아래 이미지와 같이 리본 케이블을 연결합니다.

![cm5-io-display-10-hd](/img/cm/cm5-io-display-10-hd.png)

<div className="armsom-image-caption">cm5-io-디스플레이-10-hd</div>


2. 10.1인치 MIPI LCD 화면 구성:

- Linux 이미지는 기본적으로 MIPI LCD 화면 구성을 활성화하지 않습니다. MIPI LCD 화면을 사용하려면 수동으로 활성화해야 합니다.

- 사용 `nano` 열다 `/boot/armbianEnv.txt` 파일:

```bash
sudo nano /boot/armbianEnv.txt
```

- 파일에서 "overlays=" 키워드를 찾거나 추가하세요.

```bash
// Choose one based on the product you have
overlays=armsom-cm5-io-display-10hd // cm5-kit
overlays=armsom-cm5-rpi-cm4-io-display // cm5-rpi-cm4-io
```

단축키: Ctrl + S 저장 Ctrl + X 종료

```bash
// Remount the file system
armsom@armsom:~$ sudo mount -o remount
// or
armsom@armsom:~$ sync
```

터치 기능도 사용해야 하는 경우 해당 드라이버를 로드해야 합니다.

```bash
armsom@armsom:~$ sudo insmod /usr/lib/modules/6.1.75-vendor-rk35xx/kernel/drivers/input/touchscreen/gt9xx/goodix_gt9xx.ko
```

오버레이 설정을 적용하고 디스플레이 10 HD 지원을 활성화하려면 기기를 재부팅하세요.

## 제품 인증서 {#cm5-certificates}

### CE / FCC / RoHS {#ce--fcc--rohs}

![ArmSoM-CM5의 CE 인증서, FCC 공급자 적합성 선언서 및 RoHS 인증서](/img/cm/cm5-ce-fcc-rohs.webp)

<div className="armsom-image-caption">cm5-ce-fcc-rohs</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## 공급 선언  {#supply-declaration}

ArmSoM-CM5는 적어도 8월 2034까지 생산됩니다.

## 샘플 구매 {#purchase-samples}

ArmSoM 공식 웹사이트: [https://www.armsom.org/product-page/cm5](https://www.armsom.org/product-page/cm5)

ArmSoM 공식 AliExpress 매장: [https://aliexpress.com/item/3256807679122184.html](https://aliexpress.com/item/3256807679122184.html) 

ArmSoM 공식 타오바오 매장: [https://item.taobao.com/item.htm?id=842137173767](https://item.taobao.com/item.htm?id=842137173767)

OEM 및 ODM의 경우 다음 연락처로 문의하세요. sales@armsom.org

<span id="cm5-io-doc-section-5" className="armsom-section-anchor" />

### CM5-IO · 샘플 구매 {#cm5-io-purchase-samples}

ArmSoM 공식 웹사이트: [https://www.armsom.org/product-page/cm5](https://www.armsom.org/product-page/cm5)

ArmSoM 공식 AliExpress 매장: [https://aliexpress.com/item/3256807679122184.html](https://aliexpress.com/item/3256807679122184.html) 

ArmSoM 공식 타오바오 매장: [https://item.taobao.com/item.htm?id=842137173767](https://item.taobao.com/item.htm?id=842137173767)

OEM 및 ODM의 경우 다음 연락처로 문의하세요. sales@armsom.org

## 다른 사람들은 CM5에 대해 어떻게 말합니까? {#what-do-others-say-about-the-cm5}

- [잇포스 ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM5 라즈베리 파이의 강력한 대체품 CM4
- [기술적으로 확실하지 않음](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 &#124; 라즈베리 파이 CM5를 이길 수 있을까요?
- [플라티마 팅커스](https://www.youtube.com/watch?v=p55ehXBBLPE): ArmSoM CM5 검토: RK3576 REAL CM4 호환성을 갖춘 컴퓨팅 모듈
- [sbc 비교](https://sbc.compare/83-armsom-cm5-8gb): CM5 sbc.compare의 벤치마크 비교

<span id="cm5-io-doc-section-6" className="armsom-section-anchor" />

### CM5-IO · 다른 사람들은 CM5에 대해 어떻게 말합니까? {#cm5-io-what-do-others-say-about-the-cm5}

- [잇포스 ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM5 라즈베리 파이의 강력한 대체품 CM4
- [기술적으로 확실하지 않음](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 &#124; 라즈베리 파이 CM5를 이길 수 있을까요?

## 사용 사례 {#use-case}

- [엣지 머신러닝](https://www.armsom.org/post/accelerating-conservation-science-with-armsom-cm5-som): 엣지 머신러닝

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

효과적인 냉각 조치가 없으면 메인 칩의 표면 온도가 60도를 초과할 수 있습니다. 장치를 취급할 때 화상을 방지하기 위해 SoC 및 주변 전력 인덕터에 직접 닿지 않도록 하십시오. 과열로 이어질 수 있는 국부적인 열 축적을 방지하기 위해 작동 중에 환경의 환기가 잘 되는지 확인하십시오. 또한 직사광선이 닿는 곳에 장치를 두지 마십시오. 공식 중에서 선택하는 것이 좋습니다. [전용 방열판](./sige-active-cooling-kit#cm5-cm7s)또는 특정 사용 조건에 따라 타사 냉각 키트를 사용하여 최적의 냉각 성능을 보장합니다.

:::

### CM5-IO · 주의사항 {#cm5-io-notes}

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

효과적인 냉각 조치가 없으면 메인 칩의 표면 온도가 60도를 초과할 수 있습니다. 장치를 취급할 때 화상을 방지하기 위해 SoC 및 주변 전력 인덕터에 직접 닿지 않도록 하십시오. 과열로 이어질 수 있는 국부적인 열 축적을 방지하기 위해 작동 중에 환경의 환기가 잘 되는지 확인하십시오. 또한 직사광선이 닿는 곳에 장치를 두지 마십시오. 공식 중에서 선택하는 것이 좋습니다. [전용 방열판](./sige-active-cooling-kit#cm5-cm7s)또는 특정 사용 조건에 따라 타사 냉각 키트를 사용하여 최적의 냉각 성능을 보장합니다.

:::
