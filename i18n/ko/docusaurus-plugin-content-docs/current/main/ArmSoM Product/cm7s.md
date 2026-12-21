---
title: "ArmSoM CM7S | RK3588S 컴퓨팅 모듈 문서"
description: "ArmSoM CM7S은 임베디드 AI 및 멀티미디어 시스템을 위한 RK3588S 컴퓨팅 모듈로, 8 코어 CPU, 최대 6 TOPS NPU 성능, 메모리 옵션 및 고밀도 캐리어 보드 인터페이스를 갖추고 있습니다."
keywords: [ArmSoM CM7S, RK3588S compute module, system on module, embedded AI, carrier board]
sidebar_label: "CM7s"
sidebar_position: 5
slug: /armsom-cm7s
image: /img/cm/armsom-cm7s.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 5
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="armsom-cm7s-product-introduction" className="armsom-section-anchor" />

<ProductIntro model="cm7s" title="ArmSoM-CM7s 제품소개" />

5분 안에 ArmSoM-CM7s 및 ArmSoM-CM7s-IO에 대해 알아봅시다.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## CM7s 소개 {#cm7s-introduction}

**ArmSoM-CM7s 코어 보드: 작은 크기, 강력한 성능, 심층 임베디드 시나리오용으로 특별히 제작되었습니다.**
이 보드에는 Rockchip RK3588S 8-core 64-bit 플래그십 프로세서(4×Cortex-A76 @ 2.4GHz + 4×Cortex-A55 @ 1.8GHz)가 탑재되어 있습니다. 8nm 프로세스로 뛰어난 컴퓨팅 성능과 뛰어난 에너지 효율성을 제공합니다. OpenGL ES 3.2, OpenCL 2.2 및 Vulkan 1.2 그래픽 API와 완벽하게 호환되는 ARM Mali-G610 고성능 GPU가 특징입니다. 또한 강력한 6 TOPS NPU가 있어 INT4/INT8/INT16 혼합 정밀도 컴퓨팅을 지원하고 엣지 AI 추론을 쉽게 처리합니다.

이 모듈은 다양한 버스 및 확장 인터페이스를 제공하고 다양한 용량의 eMMC 플래시 메모리를 지원하며 산업용 IoT, 에지 컴퓨팅 및 스마트 장치에 널리 사용될 수 있습니다.

![ArmSoM-CM7s](/img/cm/armsom-cm7s.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s</div>


:::tip
 Rockchip RK3588s
강력한 생태계와 다양한 확장 액세서리를 기반으로 하는 ArmSoM는 사용자가 아이디어에서 프로토타입, 대량 생산까지 쉽게 진행할 수 있도록 도와주므로 제작자, 몽상가, 취미생활자에게 이상적인 창의적인 플랫폼이 됩니다.

:::

:::tip

armsom-cm7s v1.1 CN2 핀 2 및 4가 작동하지 않습니다. 다음 v1.2 버전에서 수정될 예정입니다.

:::

### 주요 매개변수 {#key-parameters}

* **SOC**：Rockchip RK3588S (8nm LP 공정)
* **CPU**：8-코어 64-비트（4×Cortex-A76@2.4GHz + 4×Cortex-A55@1.8GHz）
* **GPU**：ARM Mali-G610 3D GPU, OpenGL ES3 지원2 / OpenCL 2.2 / Vulkan 1.2
* **NPU**：6 TOPS 컴퓨팅 성능, 혼합 INT4/INT8/INT16 작업 지원
* **RAM**：4GB/8GB/16GB/32GB LPDDR4/LPDDR4x 지원
* **eMMC**：32/64/128/256GB eMMC
* **인터페이스**：온보드 3×100핀 커넥터(DF40C-100DP-04V), 다중 버스 및 Type-C/DP1과 같은 제어 핀을 지원합니다.4, HDMI 2.1/eDP1.3, MIPI DPHY/CSI, USB 3.0/2.0, SATA III/PCIe 2.1 ×1, SDIO 3.0/RGMII, SDMMC 및 I2C/I2S/UART/SPI/CAN/PWM/GPIO.
- **모듈 입력 전압**: 4.0V 권장, 5.5V 초과 금지
* **크기**：55 x 40 x 1.6 mm
* **작동 온도**：0℃ ~ 80 ℃
- **피크 입력 전류**: 3A
* **출력**: DC 3.3 V 최대 600 mA 및 DC 1.8 V 최대 600 mA
* **PCB 크기**：55 x 40 x 1.6 mm (L x W x H)

### 모듈 전원 공급 안내 {#module-power-supply}

| 항목 | 안내 |
| --- | --- |
| 권장 공급 전압 | 4.0V DC |
| 입력 전압 상한 | 5.5V: 초과하면 안 되는 상한이며 권장 동작 전압이 아닙니다 |
| 피크 입력 전류 | 모듈 입력 측 3A (캐리어 보드 및 주변 장치 제외) |

**모듈에 5V를 직접 공급해도 되나요?**

5V를 기본값으로 사용하기보다 안정화된 4.0V를 설계 목표로 권장합니다. PMIC 입력 전압은 5.5V를 초과하면 안 됩니다. DC-DC 출력 오차, 기동 오버슈트, 부하 변동에 따른 순간 과전압이 상한을 넘으면 PMIC가 손상될 수 있습니다. 공칭 전압만으로 판단하지 말고 전압 여유를 확보하세요.

전원은 모듈의 피크 입력 전류 3A를 공급할 수 있어야 하며 캐리어, 주변 장치 및 부하 과도응답에 대한 여유를 별도로 확보해야 합니다. 모듈 입력에서 전압, 리플, 기동 및 부하 전환 오버슈트를 확인하세요. 이 값은 모듈 입력에만 적용됩니다. 캐리어 DC 잭, USB 및 주변 장치는 각각의 사양을 따르며, 12V 같은 캐리어 입력을 모듈 전원 핀에 직접 연결하지 마세요.


### 모듈 인터페이스 및 다중화 기능 {#module-interfaces}

CM7s는 맞춤형 캐리어 설계를 위해 보드 간 커넥터를 통해 디스플레이, 카메라, USB 및 스토리지 확장 신호를 노출합니다. 아래 표에는 모듈 신호 기능이 설명되어 있습니다. 물리적 커넥터 수와 사용 가능한 기능은 캐리어 하드웨어 및 소프트웨어 구성에 따라 다릅니다.

| 인터페이스 카테고리 | 개수 및 기능 | 메모 |
| --- | --- | --- |
| Type-C / 디스플레이포트 | 1 USB 3.0 / DP 1.4 신호그룹 | 회로도에는 4-레인 DP, Type-C USB 및 결합된 USB + 2-레인 DP 모드가 나열되어 있습니다. 사용 가능 여부는 이동통신사와 소프트웨어에 따라 다릅니다. |
| HDMI / eDP | 1× HDMI 2.1 또는 eDP 1.3 | 두 개의 독립 포트가 아닌 다중화된 대안입니다. |
| USB | Type-C USB 3.0 채널 + 1 선택적 다중화 USB 3.0 채널; 3× USB 2.0 | Type-C 채널은 아래의 고속 확장 그룹 2과 별개입니다. USB 2.0는 1× OTG + 2× 호스트로 구성됩니다. 다중화된 기능이나 허브 다운스트림 포트를 이중으로 계산하지 마십시오. |
| SDMMC | 1× SDMMC | 캐리어의 수납 확장용. |
| SDIO / RGMII | SDIO 3.0 또는 RGMII | 두 개의 독립적인 인터페이스가 아닌 캐리어 설계에 의해 선택된 다중화된 대안입니다. |
| MIPI D-PHY 송신 | 1× 4-차선 + 1× 2-차선 | 디스플레이 확장을 위한 2개의 전송 인터페이스. |
| MIPI D-PHY RX | 2× 2-차선 | 카메라 확장을 위한 2개의 수신 인터페이스. |
| MIPI CSI RX | 1× 4 차선 또는 2× 2 차선 | 카메라 배선 및 구성에 따라 선택되는 대체 차선 구성. |
| 고속확장그룹 1 | 1× SATA III 또는 PCIe 2.1 ×1 | 이 신호 그룹에 대해 하나의 기능을 선택하십시오. |
| 고속확장그룹 2 | 1× SATA III, PCIe 2.1 ×1 또는 USB 3.0 | 이 신호 그룹에 대해 하나의 기능을 선택하십시오. 세 가지 대안은 동시에 사용 가능한 포트가 아닙니다. |

:::note
 캐리어 설계 및 인터페이스 다중화
"또는"은 신호 그룹 내의 대체 기능을 나타냅니다. 이러한 대안을 동시에 사용 가능한 포트로 함께 추가하지 마십시오. Type-C/DP 채널은 회로도에서 결합된 USB + DP 레인 구성도 지원하므로 항상 상호 배타적인 선택은 아닙니다. Type-C는 커넥터 폼 팩터를 설명합니다. DP 및 USB 기능에는 해당 캐리어 회로가 필요합니다. 해당 하드웨어 개정판에 대한 회로도, 핀 정의 및 장치 트리 구성에 대한 핀 할당, 레인 매핑 및 동시 사용 조합을 확인합니다.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## CM7s 하드웨어 정보 {#cm7s-hardware-info}

### 하드웨어 인터페이스 {#hardware-interface}

![ArmSoM-CM7s-front & back](/img/cm/cm7s-interface.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s-앞 &amp; 뒤</div>


:::tip
- 보드-보드 커넥터로 설계됨

:::

### ArmSoM CM7s 대 라즈베리 파이 CM5 {#armsom-cm7s-vs-raspberry-pi-cm5}
다음은 ArmSoM CM7s 및 Raspberry Pi CM5의 사양 비교 차트입니다.

| 사양                | ArmSoM CM7s                             | 라즈베리 파이 CM5               |
|------------------------------|-----------------------------------------|--------------------------------|
| **프로세서**                | **RK3588S SoC**                         | 브로드컴 BCM2712               |
| **CPU 아키텍처**         | **쿼드코어 ARM Cortex-A76 및 쿼드코어Cortex-A55** | 쿼드코어 ARM Cortex-A76   |
| **GPU**                      | **ARM 말리-G610 MP4**                   | 비디오코어 VII                  |
| **NPU**                      | **6 TOPS 컴퓨팅 성능**              | NPU 내장 없음                |
| **메모리**                   | **최대 32GB LPDDR4X까지 지원**          | 2GB, 4GB, 8GB, 16GB LPDDR4      |
| **저장**                  | eMMC 저장용량(선택적 용량)        | eMMC 저장용량(선택적 용량) |
| **디스플레이 출력**           | HDMI 2.1 / eDP 1.3; USB 3.0 / DP 1.4 채널(결합 USB + DP 모드 포함) | 2x HDMI 2.0                    |
| **비디오 해상도**         | **8K@60fps 지원**                   | 4K@60fps 지원              |
| **네트워크 인터페이스**        | GMAC 신호가 노출되었습니다. CM7s-IO의 RJ45 | 1x 기가비트 이더넷 포트       |
| **USB 포트**                | Type-C USB 3.0 + 선택적 다중화 USB 3.0; 3× USB 2.0 | 2xUSB3.0，1xUSB2.0             |
| **GPIO**                     | GPIO 보드 간 커넥터를 통해 노출됩니다. CM7s-IO의 40-핀 헤더 | 40 핀 GPIO                    |
| **확장성**            | 1× SATA III / PCIe 2.1 ×1; 1× SATA III / PCIe 2.1 ×1 / USB 3.0 (각 그룹 내 다중화) | 1x PCIe 2.0                    |
| **카메라 인터페이스**         | 2× 2-레인 D-PHY RX; CSI RX: 1× 4-레인 또는 2× 2-레인 | 2x 4-채널 MIPI CSI     |
| **디스플레이 인터페이스**        | MIPI D-PHY TX:1× 4-레인 + 1× 2-레인 | 2x 4-채널 MIPI DSI     |
| **전원 입력**              | 4.0V 권장, 5.5V 초과 금지 | 5V                          |
| **치수**               | 55mm x 40mm                               | 55mm x 40mm                    |
| **운영 체제 지원** | Debian, Android, Ubuntu, Armbian 등    | 라즈베리 파이 OS, Ubuntu 등  |
| **주요 사용 사례**        | 하이엔드 태블릿, 엣지 컴퓨팅, AI, 클라우드 컴퓨팅, AR/VR, 스마트 보안, 스마트 홈 등  | 임베디드 시스템, 산업 제어, AI/머신 러닝, 디지털 사이니지, IoT, 엣지 컴퓨팅       |

### 제품 블록 다이어그램 {#product-block-diagram}

![ArmSoM-CM7s-product](/img/cm/cm7s-product.png)

<div className="armsom-image-caption">ArmSoM-CM7s-제품</div>


### 하드웨어 사양 {#hardware-specs}
<table>
    <thead>
        <tr>
            <th>카테고리</th>
            <th>기능</th>
      </tr>
    </thead>
    <tbody align="left">
    <tr>
            <th>SOC</th>
            <th><li>록칩 RK3588S</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588S 쿼드 코어 Cortex-A76 @ 2.4GHz 및 쿼드 코어 Cortex-A55 @ 1.8GHz, 8nm 프로세스</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>ARM 말리-G610 MP4 GPU</li><li>ARM Mali-G610 MP4 쿼드 코어 GPU, OpenGL ES 1.1/2.0/3.2, OpenCL 2.2, Vulkan 1.1/1.2 지원, 450 GFLOPS의 컴퓨팅 성능</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8</li><li>INT4, INT8, INT16 및 FP16 혼합 작업 지원</li><li>TensorFlow, PyTorch, Caffe 등 딥 러닝 프레임워크를 지원합니다.</li></th>
        </tr>
         <tr>
            <th>VPU/코덱</th>
            <th><li>하드웨어 디코딩: 8K@60fps(H.265/VP9/AVS2), 8K@30fps(H.264) 및 4K@60fps(AV1)을 지원합니다.</li><li>하드웨어 인코딩: 8K@30fps (H.265/H.264), 동시 인코딩 및 디코딩.</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>통합 48MP ISP, HDR 및 3DNR 지원</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>4GB/8GB/16GB/32GB LPDDR4/LPDDR4x 지원</li></th>
        </tr>
        <tr >
            <th>플래시</th>
            <th><li>32GB/64GB/128GB/256GB eMMC</li><li>SDMMC 신호가 노출되었습니다. microSD 소켓은 캐리어에 있습니다</li><li>PCIe 2.1 ×1 신호가 노출되었습니다. CM7s-IO는 M.2 키 M 소켓을 제공합니다(PCIe 2.1 ×1)</li></th>
        </tr>
        <tr>
            <th>디스플레이</th>
            <th><li>1× HDMI 2.1 또는 eDP 1.3; HDMI는 8K@60Hz 또는 4K@120Hz를 지원합니다.</li><li>1 USB 3.0 / DP 1.4 신호 그룹, 결합된 USB + DP 모드 포함; DP는 최대 8K@30Hz까지 지원합니다.</li><li>MIPI D-PHY TX: 1× 4-레인 + 1× 2-레인; MIPI DSI는 최대 4K@60Hz까지 지원합니다.</li></th>
        </tr>
        <tr>
            <th>카메라</th>
            <th><li>MIPI D-PHY RX: 2× 2-레인</li><li>MIPI CSI RX: 1× 4-레인 또는 2× 2-레인</li><li>차선당 최대 2.5Gbps 사용 가능한 조합은 캐리어 배선 및 소프트웨어 구성에 따라 다릅니다.</li></th>
        </tr>
        <tr>
            <th>네트워크</th>
            <th>
              <li>1x GMAC, RGMII/RMII 인터페이스 출력 제공</li><li>SDIO 3.0 또는 RGMII: 반송파 설계에 따라 선택된 다중화 신호</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>그룹 1: 1× SATA III 또는 PCIe 2.1 ×1</li><li>그룹 2: 1× SATA III, PCIe 2.1 ×1 또는 USB 3.0</li><li>각 다중화 그룹 내에서 하나의 기능을 선택하십시오.</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>C형 USB 3.0 채널; 1 추가 선택적 다중화 USB 3.0 채널; 3× USB 2.0</li><li>선택 사항인 USB 3.0 채널은 고속 확장 그룹 2을 PCIe / SATA와 공유합니다. Type-C 채널은 별도입니다.</li><li>Type-C/DP 기능은 캐리어 설계에 따라 다릅니다.</li></th>
        </tr>
        <tr>
            <th>오디오</th>
            <th><li>SPDIF_Tx x2</li><li>I2S x4</li><li>PDM x2</li></th>
        </tr>
         <tr>
            <th rowspan="3">기타</th>
            <th ><li>UART 디버그 x1</li><li>팬 제어 및 RTC 관련 신호가 노출됩니다. CM7s-IO의 팬 커넥터, RTC IC 및 배터리 커넥터</li></th>
        </tr>
    </tbody>
</table>

### RK3588S 블록 다이어그램 {#rk3588s-block-diagram}
<details>
    <summary>
        RK3588S 블록 다이어그램
    </summary>
    <img
  src="/img/sige/rk3588s.png"
  alt="rk3588S block diagram"
  className="session-details-live-video"/>
</details>

### 핀 정의 {#pin-definition}

![ArmSoM-cm7s-pinlist](/img/cm/cm7s-pinlist.png)

<div className="armsom-image-caption">ArmSoM-cm7s-pinlist</div>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>ArmSoM-CM7s_Pinout</span>
</a>
<br/>

### 하드웨어 문서 {#hardware-documentation}

CM7s 및 CM7s-IO 회로도, DXF 파일 및 기타 하드웨어 자료를 받으세요.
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
                <h2>CM7s / CM7s-IO SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO SMD</h2>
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

<span id="doc-section-3" className="armsom-section-anchor" />

## CM7s-IO 소개 {#cm7s-io-introduction}
CM7s-IO는 ArmSoM CM7s용 IO 보드로, 크기는 100x79x41mm입니다. ArmSoM CM7s 플랫폼의 기능을 빠르게 평가하고, 주변 장치 드라이버를 디버깅하고, 시스템 프로토타입을 개발하는 데 유용합니다. 또한 산업용 게이트웨이, 엣지 AI 추론 터미널, 멀티미디어 대화형 장치와 같은 제품을 위한 참조 하드웨어 설계 역할을 하여 사용자가 프로토타입 제작에서 대량 배포로 원활하게 전환하는 데 도움을 줄 수 있습니다.

<span id="doc-section-4" className="armsom-section-anchor" />

## CM7s-IO 하드웨어 정보 {#cm7s-io-hardware-info}

### 하드웨어 사양 {#hardware-specs-1}

CM7s-IO 보드는 시스템 및 임베디드 보드 개발을 돕기 위해 CM7s 컴퓨팅 모듈용으로 특별히 설계된 확장 보드입니다.

- 1x HDMI 출력, 1x Type-C(DP) 출력
- 4× USB 3.0 Type-A(RTS5411S USB 허브로 확장되고 업스트림 링크 공유)
- 기가비트 이더넷 RJ45 지원
- USB Type-C를 통한 펌웨어 깜박임 및 장치 모드
- GPIO: 40-핀 헤더
- 전원 커넥터: 12V 전원 입력용 DC 배럴 잭
- 확장: M.2 (M 키, PCIe 2.1 ×1), microSD
- MIPI DSI: 1x 4-레인 MIPI DSI, 최대 4K@60fps 지원(x4)
- MIPI CSI0: 1x 4-레인 MIPI CSI, 레인당 최대 2.5Gbps
- MIPI CSI1: 1x 2-레인 MIPI CSI, 레인당 최대 2.5Gbps
- 기타: HPOUT, FAN, VRTC
- 치수: 100 x 79 x 1.6 mm (3.94 × 3.11 × 0.06인치)
- 무게: 60g

### 하드웨어 인터페이스 {#hardware-interface-1}

![ArmSoM-CM7s-IO](/img/cm/cm7s-io-layout.png)

<div className="armsom-image-caption">ArmSoM-CM7s-IO</div>


:::tip

CM7s-IO 보드는 12V DC 전원을 사용합니다.

:::
### 핀 정의 {#pin-definition-1}

<details id="board-40pin">
    <summary>
       40-PIN 소켓
    </summary>


![ArmSoM CM7S 40Pin](/img/board-pinouts/cm7s-40pin.svg)

[오픈 풀 사이즈 핀아웃](/img/board-pinouts/cm7s-40pin.svg)

CM7S-IO V1.0 회로도와 비교하여 확인했습니다. 다이어그램의 숫자는 물리적 핀입니다. NC는 연결되지 않았음을 의미합니다. DNP는 채워지지 않음을 의미합니다. 대체 기능을 사용하려면 일치하는 시스템 구성이 필요합니다. 레거시 GPIO 숫자는 Linux gpiochip 라인 오프셋이 아닙니다.

<div className='gpio_style'>

| GPIO 숫자(기존) | 기능 | 물리적 핀 | 물리적 핀 | 기능 | GPIO 숫자(기존) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 63 | GPIO1_D7 / PWM15_IR_M3 / UART1_CTSN_M1 / I2C8_SDA_M2 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 62 | GPIO1_D6 / PWM14_M2 / UART1_RTSN_M1 / I2C8_SCL_M2 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 39 | GPIO1_A7 / PWM3_IR_M3 / SPI2_CS0_M0 / PDM1_SDI0_M1 | <div className='green'>7</div> | <div className='green'>8</div> | UART2_TX_M0 / GPIO0_B5 / I2S1_MCLK_M1 / I2C1_SCL_M0 | 13 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | UART2_RX_M0 / GPIO0_B6 / I2S1_SCLK_M1 / I2C1_SDA_M0 | 14 |
| 130 | GPIO4_A2 / I2S1_LRCK_M0 / SPI0_CLK_M1 | <div className='green'>11</div> | <div className='green'>12</div> | GPIO3_B2 / UART2_RX_M2 / I2S2_SDI_M1 / PWM3_IR_M1 | 106 |
| 131 | GPIO4_A3 / UART0_TX_M2 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 18 | GPIO0_C2 | <div className='green'>15</div> | <div className='green'>16</div> | GPIO1_A0 / UART6_RX_M1 / SPI4_MISO_M2 / I2C2_SDA_M4 | 32 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | GPIO1_A1 / UART6_TX_M1 / SPI4_MOSI_M2 / I2C2_SCL_M4 | 33 |
| 42 | GPIO1_B2 / UART4_RX_M2 / SPI0_MOSI_M2 / PDM1_SDI3_M1 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | GPIO1_B1 / SPI0_MISO_M2 / PDM1_SDI2_M1 | <div className='green'>21</div> | <div className='green'>22</div> | GPIO1_B0 / SPI2_CS1_M0 / PDM1_SDI1_M1 | 40 |
| 43 | GPIO1_B3 / UART4_TX_M2 / SPI0_CLK_M2 / PDM1_CLK1_M1 | <div className='green'>23</div> | <div className='green'>24</div> | GPIO1_B4 / UART7_RX_M2 / SPI0_CS0_M2 / PDM1_CLK0_M1 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / UART7_TX_M2 / SPI0_CS1_M2 | 45 |
| 57 | GPIO1_D1 / SPI1_MOSI_M2 / UART6_RX_M2 / I2C7_SDA_M0 / PDM0_SDI1_M0 / I2S0_SDO2 / I2S0_SDI3 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO1_D0 / SPI1_MISO_M2 / UART6_TX_M2 / I2C7_SCL_M0 / I2S0_SDO1 | 56 |
| 58 | GPIO1_D2 / SPI1_CLK_M2 / UART4_TX_M0 / PWM0_M1 / I2C1_SCL_M4 / PDM0_SDI2_M0 / I2S0_SDO3 / I2S0_SDI2 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 59 | GPIO1_D3 / SPI1_CS0_M2 / UART4_RX_M0 / PWM1_M1 / I2C1_SDA_M4 / PDM0_SDI3_M0 / I2S0_SDI1 | <div className='green'>31</div> | <div className='green'>32</div> | GPIO4_B2 / CAN1_RX_M1 / PWM14_M1 / I2S1_SDO1_M0 / UART8_RTSN_M0 / SPI0_CS0_M1 / I2C7_SCL_M3 | 138 |
| 139 | GPIO4_B3 / CAN1_TX_M1 / PWM15_IR_M1 / I2S1_SDO2_M0 / UART8_CTSN_M0 / I2C7_SDA_M3 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 52 | GPIO1_C4 / SPI4_CS1_M0 / PWM11_IR_M2 / I2C2_SDA_M3 / PDM0_CLK1_M0 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO1_D5 / SPI1_CS1_M2 / PDM0_SDI0_M0 | 61 |
| 54 | GPIO1_C6 / PWM15_IR_M2 / I2C4_SDA_M4 / PDM0_CLK0_M0 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO0_C4 / I2C4_SDA_M2 / PDM0_CLK1_M1 / UART0_RX_M0 / PWM2_M0 | 20 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO0_C5 / I2S1_SDI0_M1 / I2C4_SCL_M2 / PWM4_M0 / UART0_TX_M0 | 21 |

</div>
</details>

<details>
    <summary>
        FAN
    </summary>
0.8mm 커넥터(CN5)

|핀 |과제 |   설명 |
 :--------: | :---------: | :--------: | 
|1    | VCC5V0_DEVICE_S0 | 5V 전력 출력 |
|2    | GND | GND | 
|3    | 교환 반품 | Q45 컬렉터에 연결되고 Q45/Q46을 통해 FAN_PWM6_M0에 의해 제어됩니다. 직접적인 로직 레벨 PWM 핀이 아님 |
</details>

<details>
    <summary>
        HPOUT
    </summary>
0.8mm 커넥터(CN4)

|핀        | 과제  | 설명|
|:--------: | :---------: | :--------:  | 
|1          | AOR         | 오른쪽 채널      |
|2          | AOL         | 왼쪽 채널      |
|3          | GND         | GND      |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mm 커넥터(J27)

|핀        | 과제  | 설명|
 :--------: | :---------: | :--------: | 
|1          | +         | 양극  |
|2          | -         | 음극  |
</details>

<span id="doc-section-5" className="armsom-section-anchor" />

## 시작하기 {#getting-started}

<a href="#product-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>CM7s-IO 사용자 매뉴얼</h2>
            <p>CM7s 키트 사용을 시작하는 방법</p>
        </div>
    </div>
</a>

<span id="doc-section-6" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## 개발 재료 {#development-materials}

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
            <h2>CM7s 커널</h2>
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
            <h2>CM7s uboot</h2>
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

### 클라우드 드라이브 링크 {#cloud-drive-link}
소프트웨어 정보 및 하드웨어 정보를 포함한 Google 드라이브 링크:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>구글 드라이브 링크</span>
</a>

### 공식 거울 {#official-mirror}

ArmSoM는 다음과 같은 공식 시스템 이미지를 제공합니다. 공유 드라이브에서 일치하는 제품 폴더와 이미지 버전을 선택하세요. [시스템 이미지를 플래시하려면 어떻게 해야 합니까?](/getting-start/flash-img)📤📤

다음 시스템은 ArmSoM에 의해 공식적으로 테스트되고 검증되었습니다.

| 로고 | 설명 | 다운로드 |
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 for CM7s-IO:** <br/>Debian 12 (Bookworm) 시스템 이미지. 공유 드라이브에서 일치하는 제품 폴더를 엽니다. 사용 가능한 버전과 데스크톱 변형이 여기에 나열됩니다. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 CM7s-IO용 LTS:** <br/>Ubuntu 22.04 LTS(Jammy Jellyfish) 시스템 이미지. 공유 드라이브의 제품 폴더에서 일치하는 이미지를 선택하세요. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### 타사 미러 {#third-party-mirror}

| 로고  | 설명  | 다운로드|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **CM7s-IO의 경우 Armbian:** <br/>  Armbian은 사용자가 다양한 단일 보드 컴퓨터 구성을 기반으로 작동하는 커널을 사용하여 즉시 사용 가능한 이미지를 만들 수 있는 컴퓨팅 빌드 프레임워크입니다. 일반적으로 Debian 또는 Ubuntu를 기반으로 지원되는 일부 단일 보드 컴퓨터에 대해 사전 구축된 다양한 이미지를 제공합니다. | [Armbian 이미지](https://armbian.com/boards/armsom-cm7s-io) |

<span id="product-manual" className="armsom-section-anchor" />

## 사용설명서 {#user-manual}
### 1. 시작을 위한 준비 {#1-preparation-for-getting-started}

#### 도구 준비 {#tool-preparation}

키트 전원을 준비한 뒤 내장 eMMC 또는 microSD 중 하나를 부팅 매체로 선택합니다. 나머지 장비는 사용 목적에 따라 준비하세요.

| 사용 목적 | 준비물 |
| --- | --- |
| 키트 전원 | CM7s + CM7s-IO V1.0 및 12 V DC 전원 어댑터. 외경이 5.5 mm이고 잭의 중심 핀(직경 2.0 mm)에 맞는 원형 플러그를 사용합니다. |
| 내장 eMMC에 이미지 쓰기 | 데이터 전송을 지원하는 USB-C 케이블로 CM7s-IO의 USB-C 포트와 PC를 연결합니다. 이미지를 쓰는 동안 전원을 유지하세요. |
| microSD로 부팅 | 용량 8 GB 이상, Class 10 이상인 microSD(TF) 카드와 카드 리더기. |
| 로컬 데스크톱 | HDMI 모니터, 해당 영상 케이블, 키보드, 마우스. |
| SSH 원격 접속 | 초기 설치 시 호스트 이름, 사용자 계정, 네트워크와 SSH를 설정합니다. 유선 접속에는 이더넷 케이블을 준비하세요. |
| 카메라 | 4레인 OV13850은 [ArmSoM Camera Module 1](./armsom-camera-module1), 2레인 IMX219는 [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) 또는 [ArmSoM Camera Module 2](./armsom-camera-module2)를 사용할 수 있습니다. |
| MIPI 디스플레이 | [Display 10 HD](./armsom-display-10-hd) |
| 선택 주변기기 | 3.5 mm 유선 헤드폰. 녹음에는 내장 마이크를 사용합니다. |

ArmSoM에서 확인한 SanDisk 카드는 개발용 32 GB microSD, 상시 동작용 32 GB 차량 녹화·감시 카메라용 카드, 8 GB Class 10, 128 GB Class 10 microSDXC(48 MB/s)입니다.

#### 전원공급장치 {#power-supply}

CM7s-IO의 DC 배럴 잭에 중앙이 양극인 12 V DC 어댑터를 연결하세요.

#### 로그인하려면 계정이 필요합니다 {#account-needed-to-log-in}
| 사용자 이름 | 비밀번호
| :----: | :----: |
| root | root | 
| armsom | armsom | 

#### 액세서리 {#accessory}

ArmSoM-CM7s-IO용으로 디자인한 공식 액세서리는 컴퓨터에서 최고의 성능을 얻을 수 있도록 돕기 위해 만들어졌습니다.

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>디스플레이-10-hd</h2>
        <p>10.1인치 터치스크린 디스플레이는 엔터테인먼트 시스템 및 정보 대시보드와 같은 대화형 프로젝트에 사용할 수 있습니다.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-camera-module1-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>카메라 모듈1</h2>
        <p>카메라 모듈1은 OV13850과 호환되며 저전력 카메라 모듈입니다.</p>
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

### 2. 이미지 기록 방법 {#2-choose-burning-method}

<FlashOptions model="cm7s" />

## 인터페이스 및 성능 테스트 {#interface-performance-tests}

### 3. 인터페이스 사용법 {#3-interface-usage}

CM7s 키트를 처음 사용하시는 경우 먼저 제품을 숙지하시기 바랍니다. [CM7s 하드웨어 인터페이스](./armsom-cm7s#hardware-interface) 그리고 [CM7s-IO 하드웨어 인터페이스](./armsom-cm7s#hardware-interface-1)，다음 내용을 더 잘 이해할 수 있도록.

#### 3.1 직렬 포트 디버깅 중 {#31-debugging-serial-port}

USB-TTL 어댑터(CH340)를 CM7s-IO의 40핀 헤더에 연결합니다. TX와 RX는 서로 교차하여 연결하고 GND는 GND에 연결합니다.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![CM7s-IO 디버그 UART 배선도. 6번 핀(GND)은 GND에, 8번 핀(TX)은 RX에, 10번 핀(RX)은 TX에 연결합니다.](/img/cm/cm-io-debug-uart.svg)

<figcaption>RESET 버튼을 왼쪽에 두면 오른쪽 열의 핀 번호는 위에서부터 2, 4, 6, 8, 10 순으로 짝수입니다.</figcaption>
</figure>

:::tip

직렬 통신 매개변수
- 전송 속도: 1500000
- 데이터 비트: 8
- 정지 비트: 1
- 패리티: 없음
- 흐름 제어: 없음

:::

#### 3.2 이더넷 포트 {#32-ethernet-port}

1. 먼저 이더넷 케이블의 한쪽 끝을 ArmSoM-CM7s-IO의 이더넷 포트에 연결하고 다른 쪽 끝을 라우터에 연결하여 네트워크가 제대로 작동하는지 확인하세요.
2. 시스템이 시작되면 다른 구성이 필요 없이 DHCP를 통해 이더넷 카드에 IP 주소가 자동으로 할당됩니다.
3. ArmSoM-CM7s Linux 시스템에서 IP 주소를 확인하는 명령은 아래와 같습니다. 여기서 end1은 이더넷 장치의 이름입니다.

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: dummy0: <BROADCAST,NOARP> mtu 1500 qdisc noop state DOWN group default qlen 1000
    link/ether 46:fc:71:98:e2:45 brd ff:ff:ff:ff:ff:ff
3: end1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether d6:3c:08:0f:a4:05 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.156/24 brd 192.168.1.255 scope global dynamic noprefixroute end1
       valid_lft 43188sec preferred_lft 43188sec
    inet6 fd45:d3b4:e549::8a2/128 scope global dynamic noprefixroute
       valid_lft 43186sec preferred_lft 43186sec
    inet6 fd45:d3b4:e549:0:54c0:d3b4:6f75:62be/64 scope global dynamic noprefixroute
       valid_lft 5386sec preferred_lft 2686sec
    inet6 fe80::aeef:d7f3:1189:902b/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```
CM7s가 시작된 후 IP 주소를 확인하는 세 가지 방법이 있습니다.

- HDMI 모니터를 연결하고 시스템에 로그인한 뒤 터미널을 이용해 `ip a` IP 주소를 확인하는 명령입니다.
- 연결하다 [디버그 직렬 포트](./armsom-cm7s#31-debugging-serial-port) 그리고 터미널을 이용해 `ip a` IP 주소를 확인하는 명령입니다.
- 디버그 직렬 포트나 HDMI 모니터가 없는 경우 라우터의 관리 인터페이스를 통해 CM7s 키트의 이더넷 포트의 IP 주소를 확인할 수도 있습니다. 그러나 때로는 IP 주소가 라우터에 표시되지 않을 수도 있습니다. IP 주소가 표시되지 않으면 다음과 같이 문제를 해결하십시오.
    - 먼저 Linux 시스템이 정상적으로 시작되었는지 확인하세요. CM7s 키트의 녹색 표시등이 계속 켜져 있으면 일반적으로 올바르게 시작된 것입니다.
    - 이더넷 케이블이 제대로 연결되어 있는지 확인하거나 다른 케이블을 사용해 보십시오.
    - 라우터가 IP 주소를 제대로 할당할 수 없거나 할당된 IP 주소가 라우터에 표시되지 않는 문제가 발생했으므로 다른 라우터를 사용해 보십시오.
    - 다른 라우터를 사용할 수 없는 경우 HDMI 모니터를 연결하거나 디버그 직렬 포트를 사용하여 IP 주소를 확인해야 합니다.

:::tip

CM7s의 DHCP 자동 IP 할당에는 구성이 필요하지 않습니다.

:::

4. ping 유틸리티를 사용하여 네트워크 연결을 확인하십시오.

다음 명령은 네트워크 연결을 테스트합니다. Ctrl+C를 눌러 ping을 중지할 수 있습니다.
```bash
armsom@armsom:~$ sudo ping -I end1 www.baidu.com
PING www.wshifen.com (103.235.46.96) from 192.168.1.156 end1: 56(84) bytes of data.
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=1 ttl=44 time=311 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=2 ttl=44 time=311 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=3 ttl=44 time=312 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=5 ttl=44 time=312 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=6 ttl=44 time=311 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 5 received, 16.6667% packet loss, time 5021ms
rtt min/avg/max/mdev = 311.040/311.447/311.866/0.296 ms
```
:::tip

일반 사용자만 sudo를 사용해야 합니다. 루트는 그렇지 않습니다.

:::

#### 3.3 HDMI {#33-hdmi}

CM7s-IO는 HDMI 최대 8Kp60을 지원합니다.

1. HDMI 케이블을 사용하여 CM7s-IO를 HDMI 모니터에 연결합니다.
2. Linux 부팅 후 HDMI 모니터에 출력되는 이미지를 보면 HDMI 포트가 제대로 작동하고 있는 것으로 나타납니다.

:::tip

참고: 많은 노트북에는 HDMI 포트가 있지만 일반적으로 출력 전용이며 HDMI 입력을 지원하지 않습니다. 이는 다른 장치의 HDMI 출력이 노트북 화면에 표시될 수 없음을 의미합니다.
개발 보드의 HDMI 출력을 노트북에 연결하기 전에 노트북이 HDMI 입력을 지원하는지 확인하세요.
HDMI 디스플레이가 없는 경우 먼저 설치된 시스템에 데스크톱 환경이 포함되어 있는지 확인하세요. 서버 버전에서는 터미널만 표시됩니다.

:::

##### HDMI-VGA 디스플레이 테스트 {#hdmi-to-vga-display-test}
1. 다음 액세서리를 준비하세요.
- HDMI-VGA 어댑터
- VGA 케이블 및 VGA 포트가 있는 모니터

2. HDMI-to-VGA 디스플레이 테스트는 아래와 같습니다.

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

HDMI-to-VGA 디스플레이 출력을 사용하는 경우 CM7s 키트 또는 Linux에 설정이 필요하지 않습니다. 개발 보드의 HDMI 출력만 제대로 작동하면 됩니다. 테스트에 실패하면 HDMI-VGA 어댑터, VGA 케이블, 모니터를 확인하세요.

:::

#### 3.4 DP 디스플레이(C형) {#34-dp-display-type-c}

CM7s-IO의 Type-C 포트는 DP(DisplayPort) 비디오 출력을 지원합니다. Type-C 비디오 입력이 있는 모니터를 연결하려면 DP Alt 모드 비디오 전송을 지원하는 모든 기능을 갖춘 USB-C~USB-C 케이블을 사용하세요. 충전 전용 USB-C 케이블은 영상을 전송할 수 없습니다.

표준 DisplayPort 입력이 있는 모니터의 경우 USB-C DP Alt 모드 소스에서 DP 모니터로의 출력을 지원하는 USB-C-DisplayPort 비디오 케이블을 사용하십시오.

#### 3.5 USB {#35-usb}

##### USB 마우스 또는 키보드를 사용한 테스트 {#testing-with-a-usb-mouse-or-keyboard}
1. USB 키보드를 CM7s의 USB 포트에 연결하세요.
2. CM7s를 HDMI 모니터에 연결하세요.
3. 마우스나 키보드가 시스템을 정상적으로 작동할 수 있으면 USB 포트가 제대로 작동하는 것입니다. (마우스는 데스크탑 시스템에서만 사용할 수 있습니다.)

##### USB 저장 장치로 테스트하기 {#testing-with-a-usb-storage-device}
1. 먼저 USB 플래시 드라이브 또는 USB 외장 하드 드라이브를 ArmSoM-CM7s의 USB 포트에 연결하세요.
2. 다음 명령을 실행하십시오. 만약 `sdX` 장치가 출력에 나타나면 USB 드라이브가 성공적으로 감지된 것입니다.
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. 사용 `mount` USB 드라이브를 마운트하는 명령 `/mnt`을 클릭하면 해당 파일을 볼 수 있습니다.

```bash
armsom@armsom:~$ mkdir -p /test
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. 장착 후 사용 `df -h` USB 드라이브의 용량 사용량과 마운트 지점을 확인하세요.

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /test
```

##### USB 카메라 {#cm7s-usb-camera}

1. UVC를 지원하는 USB 카메라를 CM7s-IO의 USB 호스트 포트에 연결합니다.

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

#### 3.6 M.2 키M {#36-m2-key-m}

CM7s-IO는 M.2 키 M 커넥터를 제공합니다.

- 제품 뒷면에 M.2 Key M 커넥터가 있습니다. 보드에는 M.2 2280 NVMe SSD용 표준 M.2 2280 장착 구멍이 있습니다.  
  **<font color='red'>참고: 이 M.2 인터페이스는 M.2 SATA SSD를 지원하지 않습니다.</font>**

NVMe 장치를 연결한 후 새로 생성된 디렉터리에 마운트해 보세요. 성공적인 마운트는 작동 중임을 나타냅니다.
```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```

#### 3.7 마이크로 SD 카드 슬롯 {#37-micro-sd-card-slot}

CM7s-IO에는 주로 시스템 부팅 드라이브 또는 추가 저장소로 사용되는 표준 온보드 microSD 카드 슬롯이 있습니다.

1. SD 카드를 시스템 부팅 드라이브로 사용하려면 보드 전원을 켜기 전에 준비된 부팅 가능한 SD 카드를 Micro SD 카드 슬롯에 삽입하세요.
CM7s는 먼저 SD 카드에서 부팅됩니다.

2. 추가 저장을 위해 SD 카드를 사용하려면 다음 단계를 따르세요. 먼저 SD 카드를 삽입할 때 생성된 로그 메시지를 확인하세요.
```bash
armsom@armsom:~$ [  293.228591] mmc_host mmc1: Bus speed (slot 0) = 148500000Hz (slot req 150000000Hz, actual 148500000HZ div = 0)
[  293.309039] dwmmc_rockchip fe2c0000.mmc: Successfully tuned phase to 155
[  293.309114] mmc1: new ultra high speed SDR104 SDHC card at address 0001
[  293.310505] mmcblk1: mmc1:0001 ASTC 7.44 GiB
[  293.326321]  mmcblk1: p1 p2
```
출력에는 시스템이 삽입된 SD 카드(`mmcblk1`, 용량 7.44 GiB, 파티션 포함 `p1` 그리고 `p2`). 다음으로 SD 카드 장치 정보를 확인하세요.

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
파일 시스템 파티션은 `/dev/mmcblk1p2`. 다음과 같이 SD 카드를 마운트합니다.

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

3.5 mm 유선 헤드폰을 CM7S-IO의 CN4에 연결합니다. 녹음에는 J9의 내장 마이크를 사용합니다.

부팅할 때 내장 아날로그 사운드 카드가 자동으로 설정됩니다. 아래 명령은 카드 ID로 이 장치를 선택합니다.

##### 1. 사운드 카드 확인 {#1-view-the-systems-sound-cards}

```bash
aplay -l
arecord -l
```

재생 장치 목록에서 `rockchipes8388`를 찾습니다. 재부팅하면 카드 번호가 바뀔 수 있습니다.

##### 2. 왼쪽 및 오른쪽 채널 테스트 {#2-configure-audio-controls}

첫 번째 명령은 각 채널을 한 번씩 테스트합니다. 두 번째 명령은 오른쪽 채널의 샘플을 재생합니다. 원하는 WAV 파일의 경로로 바꿀 수 있습니다.

```bash
speaker-test -D plughw:CARD=rockchipes8388,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8388,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

##### 3. 녹음 {#3-record-audio}

마이크에 대고 5초간 말합니다.

```bash
arecord -D plughw:CARD=rockchipes8388,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

##### 4. 녹음 파일 재생 {#4-play-audio}

```bash
aplay -D plughw:CARD=rockchipes8388,DEV=0 /tmp/mic.wav
```

#### 3.9 40 비밀번호 {#39-40-pin}

CM7s는 가장 일반적으로 사용되는 센서 애플리케이션과 호환되는 40핀 GPIO 헤더를 제공합니다.

##### 배선 armbian 사용 {#using-wiring-armbian}

WiringOP 소스 코드를 개발 보드에 다운로드합니다. [배선-암비안](https://github.com/ArmSoM/wiring-armbian)

- wiringOP 소스 코드를 다운로드한 후 다음 명령을 실행하여 빌드하고 설치합니다.
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ chmod +x build
armsom@armsom:~$ sudo ./build
```

- 빌드가 완료된 후 편집 `/etc/armbian-release`, 보드 이름을 다음으로 변경하세요. `'armsom-cm7s'`을 누른 다음 저장하고 종료하세요.
```bash
armsom@armsom:~$ sudo vi /etc/armbian-release
BOARD=armsom-cm7s
```

- 의 출력 `gpio readall` 테스트 명령은 아래와 같습니다.
```bash
 armsom@armsom:~$ sudo gpio readall
 +------+-----+----------+--------+---+  ArmSoM-CM7s +---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |   63 |   0 | I2C8_SDA | (null) | 0 |  3 || 4  |   |        | 5V       |     |      |
 |   62 |   1 | I2C8_SCL | (null) | 0 |  5 || 6  |   |        | GND      |     |      |
 |   39 |   2 | GPIO1_A7 |     IN | 1 |  7 || 8  | 1 | ALT10  | UART2_TX | 3   | 13   |
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | UART2_RX | 4   | 14   |
 |  130 |   5 | GPIO4_A2 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO3_B2 | 6   | 106  |
 |   13 |   7 | GPIO4_A3 |  ALT10 | 1 | 13 || 14 |   |        | GND      |     |      |
 |   18 |   8 | GPIO0_C2 |     IN | 1 | 15 || 16 | 0 | IN     | UART6_RX | 9   | 32   |
 |      |     |     3.3V |        |   | 17 || 18 | 0 | IN     | UART6_TX | 10  | 33   |
 |   42 |  11 | SPI_MOSI |     IN | 0 | 19 || 20 |   |        | GND      |     |      |
 |   41 |  12 | SPI_MISO |     IN | 0 | 21 || 22 | 1 | IN     | GPIO1_B0 | 13  | 40   |
 |   43 |  14 | SPI_SCLK |     IN | 0 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 44   |
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 45   |
 |   57 |  17 | I2C7_SDA | (null) | 0 | 27 || 28 | 0 | (null) | I2C7_SCL | 18  | 56   |
 |   58 |  19 | UART4_TX | (null) | 0 | 29 || 30 |   |        | GND      |     |      |
 |   59 |  20 | UART4_RX | (null) | 0 | 31 || 32 | 1 | IN     | PWM14_M1 | 21  | 138  |
 |  139 |  22 |  CAN1_TX |     IN | 1 | 33 || 34 |   |        | GND      |     |      |
 |   52 |  23 | GPIO1_C4 |  ALT11 | 1 | 35 || 36 | 0 | (null) | GPIO1_D5 | 24  | 61   |
 |   54 |  25 | GPIO1_C6 |     IN | 1 | 37 || 38 | 1 | IN     | UART0_RX | 26  | 20   |
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | UART0_TX | 27  | 21   |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+  ArmSoM-CM7s +---+--------+----------+-----+------+
```

- GPIO 핀을 출력 모드로 설정합니다. 인수는 핀에 해당하는 wPi 번호입니다.

```bash
armsom@armsom:~$ sudo gpio mode 5 out
```

- 해당 핀의 현재 로직 레벨을 읽습니다.
```bash
armsom@armsom:~$ sudo gpio read 5
0
```

- 높은 레벨을 출력하려면 GPIO 핀을 설정하세요. 그런 다음 멀티미터로 핀 전압을 측정합니다. 3.3 V 판독값은 성공을 나타냅니다.

```bash
armsom@armsom:~$ sudo gpio write 5 1
armsom@armsom:~$ sudo gpio read 5
1
```

- GPIO 핀을 로우 레벨로 출력하도록 설정하세요. 그런 다음 멀티미터로 핀 전압을 측정합니다. 0 V 판독값은 성공을 나타냅니다.
```bash
armsom@armsom:~$ sudo gpio write 5 0
armsom@armsom:~$ sudo gpio read 5
0
```

- 다른 핀도 같은 방식으로 구성할 수 있습니다. wPi 번호를 원하는 핀에 해당하는 번호로 변경하기만 하면 됩니다.

#### 3.10 RGB LED {#310-rgb-led}

CM7s에는 사용자 LED(녹색)와 전원 표시 LED(빨간색)가 있습니다.

- 사용자 LED
  기본적으로 하트비트 LED 역할을 하며 사용자가 제어할 수 있습니다.

- 전원 표시 LED
  기본적으로 LED가 계속 켜져 있으면 시스템이 정상적으로 작동하고 있음을 나타냅니다.

사용자 LED는 다음 명령어로 제어할 수 있습니다.

```bash
armsom@armsom:~$ echo 0 > /sys/class/leds/led-green-usr/brightness (off)
armsom@armsom:~$ echo 1 > /sys/class/leds/led-green-usr/brightness (on continuously)
armsom@armsom:~$ echo heartbeat > /sys/class/leds/led-green-usr/trigger (restore heartbeat mode)
```

#### 3.11 RTC {#311-rtc}

- CM7s는 **LK8563S** RTC 칩. CM7s-IO에는 RTC 배터리용 온보드 VRTC 커넥터도 있습니다.

```bash
armsom@armsom:~$ sudo dmesg | grep -w rtc
[    2.024480] rtc-hym8563 6-0051: rtc information is invalid
[    2.032951] rtc-hym8563 6-0051: registered as rtc0
[    2.033959] rtc-hym8563 6-0051: setting system clock to 2021-01-01T12:00:00 UTC (1609502400)
```

- 찾기 `rtc0`, 다음 명령을 사용하여 시스템 시간을 설정하고 동기화합니다. `rtc0`.

```bash
// Read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00

// View the current system time
armsom@armsom:~$ date
Tue Apr 28 07:26:38 AM CST 2026

// Set the system time
armsom@armsom:~$ sudo date -s "2026-10-12 10:30:00"
Mon Oct 12 10:30:00 AM CST 2026

// Write the current system time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

// Read the RTC chip's time again
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-10-12 10:30:45.494092+08:00
```

- RTC 배터리가 연결된 경우 전원을 끄고 CM7s를 다시 시작한 후 RTC 시간을 확인하세요. 다음 명령은 RTC가 위에 설정된 시간을 유지함을 보여줍니다(마치 전원이 꺼지지 않은 것처럼).
- RTC 배터리가 연결되지 않은 경우 다음 명령은 RTC의 전원과 데이터가 손실되어 시간이 재설정되었음을 표시합니다.

```bash
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00
```

#### 3.12 MIPI-CSI {#312-mipi-csi}

| 포트 | 카메라 모듈 | 센서 해상도 및 프레임 속도 |
| --- | --- | --- |
| MIPI-CSI0 · CAM0 (J25) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (크롭)<br/>640×480 @ 30 fps |
| MIPI-CSI0 · CAM0 (J25) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (크롭)<br/>640×480 @ 30 fps |
| MIPI-CSI1 · CAM1 (J12) | [ArmSoM Camera Module 1 (OV13850)](#ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |

:::caution 주의

**케이블을 연결하거나 분리하기 전에 전원을 끄세요.** IMX219의 실제 I²C 주소에 맞춰 오버레이를 선택하세요. 일부 ArmSoM 모듈도 `0x10`을 사용합니다.

:::

<span id="enable-camera-configuration" className="armsom-section-anchor" />

**명령줄에서 카메라 활성화하기(모든 시스템 지원)**

부팅 설정 파일에서 사용하는 포트와 모듈에 해당하는 줄 앞의 `#`을 지우고 같은 포트의 다른 카메라 항목은 주석 처리하세요.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm7s-io.txt
```

```ini
# MIPI-CSI0 · CAM0 (J25)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-raspberry-cam-v2-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-armsom-cam-m2-imx219-cs0-overlay.dtbo

# MIPI-CSI1 · CAM1 (J12)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-armsom-cam-m1-ov13850-cs1-overlay.dtbo
```

**그래픽 메뉴 · ArmSoM OS 전용**

터미널에서 `sudo armsom-overlay`를 실행합니다. ↑/↓와 Space 키로 해당 포트의 기존 선택을 해제하고 새 모듈을 선택합니다. Esc를 누른 다음 **Review** 화면에서 **OK**를 선택하고 Enter를 누릅니다. 자세한 내용은 [오버레이 설정 가이드](/advanced-manual/overlay#menu-config)를 참고하세요.

어느 방법을 사용하든 설정을 저장한 후 `sudo reboot`를 실행합니다. 오버레이가 없으면 보드에 맞는 커널과 디바이스 트리 파일을 업데이트하세요.

<span id="check-cameras-and-device-nodes" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**카메라 및 비디오 노드 확인**

```bash
armsom-camera list
```

모델명과 커넥터 번호로 `/dev/videoN`을 찾아 아래 명령의 비디오 노드를 바꾸세요.

<span id="tools-and-the-3a-service" className="armsom-section-anchor" />

<details>
<summary>카메라 도구 설치(필요한 경우)</summary>

`gst-launch-1.0`을 찾을 수 없다는 메시지가 표시되면 다음 명령을 실행하세요.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

데스크톱과 Server 버전 모두 사진과 동영상을 촬영할 수 있습니다. 미리보기는 데스크톱에서만 가능하며 `Ctrl+C`로 종료합니다. 모드를 변경하기 전에 모든 촬영과 미리보기를 중지하세요.

##### MIPI-CSI0 · J25 {#cm7s-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#imx219-camera}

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
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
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

<details>
<summary>MJPEG / AVI · 1920×1080 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videoconvert ! jpegenc ! avimux ! filesink location=imx219.avi
sudo armsom-camera reset --camera imx219
```

</details>

##### MIPI-CSI1 · J12 {#cm7s-io-csi-ov13850}

###### ArmSoM Camera Module 1 (OV13850) {#ov13850-camera}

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
    mpph264enc level=60 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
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

##### 두 카메라를 동시에 미리보기 {#preview-both-cameras-simultaneously}

다운로드 [CM7s 이중 창 미리보기 스크립트](/files/cm7s-dual-camera-preview.py) 보드에. 로컬 데스크톱 터미널에서 해당 디렉터리를 입력하고 다음을 실행합니다.

```bash
sudo apt-get install -y python3-gi gir1.2-gtk-3.0 gir1.2-gstreamer-1.0 gir1.2-gst-plugins-base-1.0
sudo systemctl restart rkaiq_3A.service
python3 cm7s-dual-camera-preview.py
```

스크립트는 왼쪽에 IMX219, 오른쪽에 OV13850이 있는 1920×1080 화면을 대상으로 합니다. 각 ISP 출력은 640×480이며, 자르지 않고 960×720에 비례하여 크기가 조정됩니다. 노드 번호가 다른 경우 카메라 목록을 업데이트하십시오. 언론 `Ctrl+C` 종료합니다.

듀얼 카메라 미리보기 예:

![CM7s IMX219 and OV13850 simultaneous preview](/img/cm/cm7s-dual-camera-preview.webp)

:::tip

Debian 12 데스크톱에서는 Cheese와 guvcview에서도 카메라와 모드를 선택할 수 있습니다. 자세한 내용은 [ArmSoM 카메라 애플리케이션](/advanced-manual/armsom-camera) 문서를 참조하세요.

:::

#### 3.13 MIPI DSI {#313-mipi-dsi}

CM7s MIPI-DSI 인터페이스는 최대 2K@60Hz. 해상도를 지원합니다.

1. 아래와 같이 리본 케이블을 연결합니다.

![cm5-io-display-10-hd](/img/cm/cm5-io-display-10-hd.png)

<div className="armsom-image-caption">cm5-io-디스플레이-10-hd</div>


2. Linux 이미지는 기본적으로 MIPI LCD 구성을 활성화하지 않습니다. MIPI LCD를 사용하려면 수동으로 활성화하세요.

```bash
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-cm7s-io.txt
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-display-1200x1900-10.1hd-overlay.dtbo
```
이 줄의 주석을 해제하고 저장하고 종료한 후 재부팅하세요. LCD에 불이 들어와야 합니다.

<span id="cm7s-certificates" className="armsom-section-anchor" />

## 제품 인증서 {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

![ArmSoM-CM7S의 CE 인증서, FCC 공급자 적합성 선언서 및 RoHS 인증서](/img/cm/cm7s-ce-fcc-rohs.webp)

<div className="armsom-image-caption">cm7s-ce-fcc-rohs</div>

## 공급 명세서 {#supply-statement}

ArmSoM-CM7s는 적어도 8월 2034까지는 생산됩니다.

## 샘플 구매 {#purchase-samples}

ArmSoM 공식 웹사이트: [https://www.armsom.org/product-page/cm7s](https://www.armsom.org/product-page/cm7s)

ArmSoM 공식 AliExpress 매장: [https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869](https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869) 

ArmSoM 공식 타오바오 매장: [https://item.taobao.com/item.htm?id=1074292029401](https://item.taobao.com/item.htm?id=1074292029401)

OEM 및 ODM의 경우 다음 연락처로 문의하세요. sales@armsom.org

## 전문가의 관점 {#expert-perspective}

<!-- - [itsfoss ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM7s Powerful Replacement for Raspberry Pi CM4
- [Technically Unsure](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 | Can it outperform Raspberry Pi CM5?
- [Platima Tinkers](https://www.youtube.com/watch?v=p55ehXBBLPE): ArmSoM CM5 review: an RK3576 compute module with true CM4 compatibility
- [sbc compare](https://sbc.compare/83-armsom-cm5-8gb): CM5  Benchmark Comparison on sbc.compare -->

## 사용자 사례 {#user-case}

<!-- - [edge machine learning](https://www.armsom.org/post/accelerating-conservation-science-with-armsom-cm5-som): edge machine learning -->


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
