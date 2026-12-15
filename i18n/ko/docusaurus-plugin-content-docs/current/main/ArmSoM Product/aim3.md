---
title: "ArmSoM AIM3 | RK3568B2 컴퓨팅 모듈 문서"
image: /img/armsom-social-card.png
description: "ArmSoM-AIM3"
keywords: [armsom, armsom-aim3, RK3568  Development Boards, RK3568 Core borad, rockchip]
sidebar_label: "AIM3"
sidebar_position: 3
slug: /armsom-aim3
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';

<span id="aim3-product-overview" className="armsom-section-anchor" />

<ProductIntro model="aim3" title="AIM3 제품 개요" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## 개요 {#overview}
ArmSoM-AIM3은 고성능과 저전력 소모가 특징인 중·고급 범용 시스템온칩(SoC)이다. 22nm 공정 기술을 기반으로 구축되었으며 다음을 통합합니다.
- 쿼드코어 ARM Cortex-A55 CPU @ 2GHz
- ARM 말리 G52 GPU
- 1 TOPS@INT8 컴퓨팅 성능으로 INT8/INT16/FP16/BFP16을 지원하는 NPU
- 다음을 지원하는 고급 비디오 처리 장치:
  - 4Kp60 H.265/VP9 디코딩
  - 1080p60 H.264 인코딩

### 주요 사양 {#key-specifications}
- **SOC**: Rockchip RK3568
- **메모리**: 2/4/8GB LPDDR4x
- **저장**: 8/16/32/64GB eMMC
- **모듈 입력 전압**: 4.0V 권장, 5.5V 초과 금지. 피크 입력 전류: 3A.
- **작동 온도**: 0℃ ~ 60℃
- **치수**: 92×62×14.6mm
- **OS 지원**:
  - 공식: Android 12, Debian 11, Buildroot
  - 커뮤니티: Armbian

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

<span id="product-manual" className="armsom-section-anchor" />

## 사용 설명서 {#getting-started}
<a href="./armsom-aim7#aim-io-user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>AIM-IO 사용자 매뉴얼</h2>
            <p>AIM-IO 빠른 시작 가이드</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## 하드웨어 사양 {#hardware-specifications}

### 인터페이스 레이아웃 {#interface-layout}
![ArmSoM-AIM3-a](/img/aim/aim3-a.png)

<div className="armsom-image-caption">ArmSoM-AIM3-a</div>

![ArmSoM-AIM3-b](/img/aim/aim3-b.png)

<div className="armsom-image-caption">ArmSoM-AIM3-b</div>


:::tip

모든 GPIO 핀은 동일한 폼 팩터를 사용하여 NVIDIA Jetson TX2 및 Nano 개발 보드와 호환성을 유지합니다.

:::

### 블록 다이어그램 {#block-diagram}

<details>
    <summary>Rockchip RK3568B2 (SoC)</summary>

![Rockchip RK3568B2](/img/sige/rk3568b2.png)

</details>

### 상세사양 {#detailed-specifications}
<details>
    <summary>전체 하드웨어 사양</summary>

<table>
    <thead>
        <tr>
            <th>카테고리</th>
            <th>특징</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>디스플레이</th>
            <td><li>1× HDMI 인터페이스</li><li>1× eDP 인터페이스, HDMI와 별도로 노출됨</li><li>1× 4-레인 MIPI DSI 인터페이스; 운송업체는 필요한 차선을 라우팅해야 합니다.</li></td>
        </tr>
        <tr>
            <th>카메라</th>
            <td><li>2x 2-레인 MIPI CSI (2.5Gbps 레인당)</li></td>
        </tr>
        <tr>
            <th>네트워킹</th>
            <td>
              <li>1x GMAC(RGMII/RMII 인터페이스 포함)</li>
              <li>10/100/1000Mbps 지원</li>
            </td>
        </tr>
        <tr>
            <th>고속</th>
            <th><li>1x PCIe 2.0</li>
            <li>1x PCIe 3.0x2</li>
            <li>1x SATA</li>
            </th>
        </tr>
        <tr>
            <th>USB</th>
            <td><li>1x USB 3.0 (1세대)</li><li>3x USB 2.0</li></td>
        </tr>
        <tr>
            <th>I/O</th>
            <td><li>디버그 UART x1, UART+FC x2</li>
                <li>SPI x2, I2C x4 (1.8V/3.3V)</li>
                <li>CAN x1, I2S x2</li>
                <li>SD 4.0/SDIO 3.0</li>
                <li>PWM x4, GPIOs</li></td>
        </tr>
    </tbody>
</table>
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## 개발 리소스 {#development-resources}

### SDK 소스 {#sdk-sources}

<div class="cards">
<a href="https://github.com/armbian/build" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Armbian</h2>
            <p>Armbian Linux 빌드 도구</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>AIM3 Linux</h2>
            <p>Rockchip용 Linux 커널</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>AIM3 U-Boot</h2>
            <p>부트로더 소스 코드</p>
        </div>
    </div>
</a>

<a href="./advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>Rockchip에서 AI 모델 실행</p>
        </div>
    </div>
</a>
</div>

### 공식 이미지 {#official-images}
ArmSoM는 다음과 같은 공식 시스템 이미지를 제공합니다. 공유 드라이브에서 일치하는 제품 폴더와 이미지 버전을 선택하세요.

| OS | 설명 | 다운로드 |
|:---:|:---|:---:|
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12의 경우 AIM3:** <br/>Debian 12 (Bookworm) 시스템 이미지. 공유 드라이브에서 일치하는 제품 폴더를 엽니다. 사용 가능한 버전과 데스크톱 변형이 여기에 나열됩니다. | [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![android](/img/sige/android.png) | **Android 12의 경우 AIM3:**  향상된 개인 정보 보호 제어 및 AI 기반 기능 | 출시 예정 |

[시스템 이미지 쓰기](./getting-start/flash-img)

### 커뮤니티 이미지 {#community-images}
| OS | 설명 | 다운로드 |
|:---:|:---|:---:|
| ![armbian](/img/armbian-logo.png) | **Armbian의 경우 AIM3:**  SBC용 맞춤형 Linux 빌드 | [Armbian 이미지](https://armbian.com/boards?vendor=armsom) |

### 하드웨어 자료 {#hardware-resources}

Google Drive에서 AIM3 폴더를 여세요.

<div class="cards">
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📦</i>
        </div>
        <div class="content">
            <h2>AIM3 · 회로도</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📐</i>
        </div>
        <div class="content">
            <h2>AIM3 · 2D 도면</h2>
        </div>
    </div>
</a>
</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## 인증 {#certifications}
- CE/FCC/RoHS 준수

<span id="doc-section-6" className="armsom-section-anchor" />

## 가용성 {#availability}
ArmSoM-AIM3는 적어도 8월 2034까지 생산됩니다.

## 구매 {#purchasing}
- 공식 매장: 
- OEM 문의: sales@armsom.org

## 중요 사항 {#important-notes}
:::caution [ESD 보호]
1. 취급 시 항상 정전기 방지 손목 스트랩을 착용하십시오.
2. 사용하지 않을 때는 정전기 방지 가방에 보관하세요.
3. IC 부품과의 직접적인 접촉을 피하십시오

:::

:::danger [열 관리]
- 냉각 없이 칩 표면 온도가 60°C를 초과할 수 있음
- 공식 사용 [냉각 키트](./sige-active-cooling-kit) 또는 타사 솔루션
- 작동 중 적절한 환기를 보장하세요.

:::
