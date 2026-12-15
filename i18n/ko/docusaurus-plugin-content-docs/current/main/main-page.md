---
sidebar_label: "메인 페이지"
title: "ArmSoM 오픈 소스 하드웨어 개발자 센터"
description: "Rockchip 단일 보드 컴퓨터 및 시스템 온 모듈에 대한 공식 ArmSoM 개발자 문서입니다. 제품 사양, Linux 이미지, 하드웨어 리소스, 임베디드 개발 튜토리얼을 찾아보세요."
keywords: [ArmSoM, Rockchip SBC, system on module, RK3588, RK3576, embedded Linux, RKNN]
image: /img/armsom-docs-social-v2.png
sidebar_position: 1
slug: /
---

import useBaseUrl from "@docusaurus/useBaseUrl";

<div className="armsom-design-preview" data-page="home" />

<section class="armsom-hero">
  <div class="armsom-hero__copy">
    <p class="armsom-eyebrow">개방형 하드웨어 · 임베디드 AI · ROCKCHIP</p>
    <h1>차세대 임베디드 제품을 더 빠르게 구축하세요.</h1>
    <p class="armsom-hero__lead">첫 번째 부팅부터 생산 하드웨어에 이르기까지 Rockchip 단일 보드 컴퓨터, 시스템 온 모듈, Linux 이미지 및 실제 엔지니어링 문서를 살펴보세요.</p>
    <div class="armsom-hero__actions">
      <a class="armsom-button armsom-button--primary" href="#choose-your-platform">플랫폼을 선택하세요 <span>→</span></a>
      <a class="armsom-button armsom-button--secondary" href="./getting-start/cloud-disk">건축 시작</a>
    </div>
    <div class="armsom-proof"><span><strong>6 TOPS</strong> 엣지 AI</span><span><strong>8K</strong> 멀티미디어</span><span><strong>열기</strong> 하드웨어 리소스</span></div>
  </div>
  <div class="armsom-hero__visual"><img src={useBaseUrl("/img/banana.jpg")} alt="ArmSoM open-source hardware platforms" width="1362" height="451" loading="eager" fetchpriority="high" /></div>
</section>

<nav className="preview-resources" aria-label="Quick resources"><a href="/ko/getting-start/cloud-disk"><strong>시스템 이미지 <span>↗</span></strong><small>다운로드 및 시작하기</small></a><a href="/ko/getting-start/flash-img"><strong>깜박이는 가이드 <span>↗</span></strong><small>첫 번째 부팅 준비</small></a><a href="/ko/armsom-faqs"><strong>기술지원 <span>↗</span></strong><small>일반적인 질문에 대한 답변 찾기</small></a></nav>


## 플랫폼을 선택하세요 {#choose-your-platform}

<p class="armsom-section-lead">원하는 결과부터 시작하세요. 모든 플랫폼에는 사양, 인터페이스 참조, 소프트웨어 리소스 및 설정 지침이 포함되어 있습니다.</p>

<div class="armsom-choice-grid">
  <a class="armsom-choice-card" href="./armsom-sige7"><span class="armsom-choice-card__icon">✦</span><small>고성능</small><h3>Sige7 · RK3588</h3><p>Edge AI, 8K 멀티미디어, NAS 및 고성능 Linux.</p><strong>6 TOPS · 듀얼 2.5GbE →</strong></a>
  <a class="armsom-choice-card" href="./armsom-sige5"><span class="armsom-choice-card__icon">◈</span><small>균형 잡힌 AI</small><h3>Sige5 · RK3576</h3><p>AI, 네트워킹, 신속한 프로토타입을 위한 실용적인 플랫폼입니다.</p><strong>6 TOPS · Wi-Fi 6 →</strong></a>
  <a class="armsom-choice-card" href="./armsom-cm5"><span class="armsom-choice-card__icon">▣</span><small>맞춤형 하드웨어</small><h3>CM5 · RK3576</h3><p>생산 제품을 위한 컴퓨팅 모듈 및 캐리어 보드 설계.</p><strong>SoM · 캐리어 설계 →</strong></a>
  <a class="armsom-choice-card" href="./armsom-forge1"><span class="armsom-choice-card__icon">⌁</span><small>산업 제어</small><h3>Forge1 · RK3506J</h3><p>산업용 HMI, 게이트웨이 및 장기 실행 제어 시스템.</p><strong>산업용 등급 →</strong></a>
</div>

<div class="armsom-paths"><a href="#product-series"><strong>어떤 ArmSoM 제품군이 귀하의 프로젝트에 적합합니까?</strong><span>시리즈 및 통합 옵션 비교 →</span></a><a href="#product-catalog-table"><strong>전체 비교가 필요하십니까?</strong><span>제품 카탈로그 찾아보기 →</span></a></div>

## 제품 시리즈 비교 {#product-series}

먼저 개발 접근 방식을 선택한 다음 컴퓨팅과 연결을 선택하세요. 아래에서 단일 보드 컴퓨터, 컴퓨팅 모듈 및 산업용 플랫폼을 비교해 보십시오.

| 가족 | 폼 팩터 | 주요특징 | 일반적인 요구 사항 |
| --- | --- | --- | --- |
| **시게** | 단일 보드 컴퓨터(SBC) | 하나의 보드에 컴퓨팅 및 공통 주변 장치 인터페이스 제공 | 학습, 신속한 프로토타입, 네트워킹, 멀티미디어 및 엣지 AI |
| **CM** | 보드-보드 컴퓨팅 모듈 | 맞춤형 인터페이스 및 크기를 위한 캐리어가 포함된 컴팩트 모듈 | 내장형 터미널, 맞춤형 하드웨어 및 생산 장치 |
| **AIM** | 소켓 기반 컴퓨팅 모듈 | 모듈 소켓은 캐리어에 연결됩니다. 모델에 따라 기능이 다른 AI 및 멀티미디어 지향 | 모듈형 시스템, 스마트 터미널 및 머신 비전 |
| **LM** | 납땜된 LGA 컴퓨팅 모듈 | 고정된 하드웨어 설계를 위해 캐리어에 납땜됨 | 심층 통합 및 임베디드 생산 장치 |
| **Forge** | 산업 제어 개발 보드 | 산업용 통신, 제어 및 HMI에 중점을 둡니다. | 산업용 게이트웨이, HMI 및 데이터 수집 |

이는 배타적 사용 사례가 아닌 선택 우선순위입니다. 온도 등급, 인터페이스 수, 소프트웨어 지원에 대해서는 특정 모델과 하드웨어 개정판을 확인하세요.


<details>
<summary>CM, AIM, LM 중에서 선택</summary>

세 가지 모두 주요 컴퓨팅 기능을 제공합니다. 주요 차이점은 다음과 같습니다. **캐리어에 연결하는 방법과 완성된 장치가 제조 및 서비스되는 방법**.

| 고려사항 | CM | AIM | LM |
| --- | --- | --- | --- |
| 연결 | 보드-보드 커넥터 | 모듈 소켓; AIM7는 260핀 SO-DIMM을 사용합니다. | LGA 납땜; LM7는 506 핀을 사용합니다. |
| 통합 우선순위 | 컴팩트한 크기와 맞춤형 캐리어 | 기계적 고정 기능이 있는 탈착식 모듈 | 고정 설계에 납땜 통합 |
| 교체 | 전원을 끄고 제거하십시오. 하드웨어 장착 계정 | 전원을 끄고 제거하십시오. 소켓 및 보존 계정 | 납땜 재작업 필요 |
| 예 | [CM1](./armsom-cm1), [CM3](./armsom-cm3), [CM5](./armsom-cm5), [CM7S](./armsom-cm7s) | [AIM3](./armsom-aim3), [AIM5](./armsom-aim5), [AIM7](./armsom-aim7) | [LM7](./armsom-lm7) |

:::note
 호환성 확인
커넥터 모양이 일치한다고 해서 호환성이 보장되는 것은 아닙니다. 모듈을 교체하거나 타사 캐리어를 사용하기 전에 핀 할당, 전원 요구 사항, 크기, 인터페이스 멀티플렉싱 및 소프트웨어 지원을 확인하십시오. AI 기능은 성뿐만 아니라 모델에 따라 달라집니다.

:::

</details>

<details>
<summary>모듈, 캐리어 및 개발 키트</summary>

- **컴퓨팅 모듈**: 모델 및 구성에 따라 프로세서, 메모리 및 스토리지 기능을 통합합니다.
- **캐리어보드**: 전원 공급, 인터페이스 브레이크아웃 및 주변 장치 연결을 제공합니다.
- **개발 플랫폼 또는 키트**: 평가, 소프트웨어 개발 및 프로토타입 제작을 위해 모듈과 캐리어를 결합합니다. 주문 시 어떤 부품이 포함되어 있는지 확인하십시오.

| 모듈 | 매칭 개발 플랫폼 | 목적 |
| --- | --- | --- |
| [CM1](./armsom-cm1) | [CM1-IO](./armsom-cm1#cm1-io-hardware-interface) | 산업 제어 및 인터페이스 평가 |
| [CM5](./armsom-cm5) | [CM5-IO](./armsom-cm5#cm5-io) | 임베디드 개발 및 캐리어 설계 참조 |
| [AIM7](./armsom-aim7) | [AIM-IO](./armsom-aim7#aim-io) | AI, 멀티미디어 및 주변기기 평가 |
| [LM7](./armsom-lm7) | [W3](./armsom-w3) | LM7 기반 개발 플랫폼 |

**W3는 LM7 기반의 개발 플랫폼입니다. IO 캐리어는 또 다른 컴퓨팅 성능 계층이 아닙니다.** 평가 후 제품 전용 캐리어를 설계할 수 있습니다.

</details>

<details>
<summary>Sige 제품군 내에서 선택</summary>

| 모델 | 프로세서 | 선택 우선순위 |
| --- | --- | --- |
| [Sige1](./armsom-sige1) | Rockchip RK3528 | 보급형 Linux, 기본 네트워킹 및 경량 애플리케이션 |
| [Sige3](./armsom-sige3) | Rockchip RK3568B2 | 일반 임베디드 개발, 네트워킹 및 주변 장치 확장 |
| [Sige5](./armsom-sige5) | Rockchip RK3576 | 6 TOPS NPU를 갖춘 일반 컴퓨팅 및 엣지 AI |
| [Sige6](./armsom-sige6) | 올위너 A733 | 소프트웨어 생태계를 염두에 두고 선택된 Allwinner 플랫폼 |
| [Sige7S](./armsom-sige7s) | Rockchip RK3588S | 컴팩트한 형식의 고성능 컴퓨팅 및 AI |
| [Sige7](./armsom-sige7) | Rockchip RK3588 | 듀얼 2.5GbE 및 PCIe 3.0 스토리지를 포함한 성능 및 고속 확장 |

**모델 번호는 크로스 플랫폼 성능 순위가 아닙니다.** Sige6는 Allwinner 실리콘을 사용하며 단순히 Sige5과 Sige7 사이의 성능 계층이 아닙니다. Sige7S과 Sige7 중에서 선택할 때 크기, 네트워킹 및 확장을 비교하세요. TOPS는 지정된 정밀도로 이론적 계산을 설명합니다. 실제 AI 성능은 모델, 지원되는 연산자, 메모리 및 배포에 따라 달라집니다.

</details>

<details>
<summary>산업용 및 특수 애플리케이션</summary>

- **[Forge1](./armsom-forge1)**: RK3506J 기반 HMI, 산업용 게이트웨이 및 제어 단말기용 플랫폼입니다. RS485 및 CAN 인터페이스를 포함합니다. 문서에는 −40°C ~ 85°C 작동 범위가 명시되어 있습니다.
- **[P2pro](./armsom-p2pro)**: RK3308 기반 오디오 인터페이스, 음성 및 IoT 애플리케이션에 중점을 둔 플랫폼입니다.
- **[KVM](./armsom-kvm)**: 네트워크 기반 키보드, 마우스 및 비디오 액세스와 원격 장비 관리를 위해 설계되었습니다.

</details>

<details>
<summary>귀하의 요구 사항부터 시작하십시오</summary>

1. **애플리케이션을 빠르게 실행하세요**: Sige로 시작하세요; 산업 제어 또는 원격 관리를 위해 Forge 또는 KVM을 고려하십시오.
2. **치수, 인터페이스 및 인클로저 맞춤화**: CM, AIM 또는 LM을 선택하고 일치하는 항공사를 평가합니다.
3. **컴퓨팅 요구 사항 정의**: CPU, 메모리, AI 모델 지원 여부, 영상 처리 여부를 확인하세요.
4. **물리적 연결 확인**: 이더넷 속도, USB 개수, 카메라, 디스플레이, PCIe 및 산업용 인터페이스를 확인합니다.
5. **생산 요구 사항 검토**: 시스템 이미지, 드라이버, 전원, 냉각, 온도, 기계 설계 및 사용 가능한 구성을 확인합니다.

</details>

## ArmSoM 플랫폼 로드맵 {#armsom-platform-roadmap}

<figure className="armsom-roadmap">
  <a href="/img/armsom-platform-roadmap.png" target="_blank" rel="noopener noreferrer">
    <img src={useBaseUrl("/img/armsom-platform-roadmap.png")} alt="ArmSoM Platform Roadmap" width="1373" height="676" loading="lazy" />
  </a>
  <figcaption><a href="/img/armsom-platform-roadmap.png" target="_blank" rel="noopener noreferrer">전체 해상도 로드맵 보기 ↗</a></figcaption>
</figure>

## ArmSoM 제품 개요   {#armsom-product-overview}

### Sige 시리즈 단일 보드 컴퓨터 {#sige-series-single-board-computers}

**하나의 보드에서 소프트웨어 개발과 애플리케이션 평가를 시작하세요.** Sige는 시스템을 부팅하고, 하드웨어를 연결하고, 애플리케이션을 빠르게 실행하려는 개발자를 위해 프로세서, 메모리 및 일반 주변 장치 인터페이스를 통합합니다.

- **학습 및 프로토타이핑**: Linux 개발, 프로그래밍 교육, 센서 및 애플리케이션 평가.
- **네트워킹 및 멀티미디어**: 게이트웨이, 홈 서버 또는 디지털 사이니지를 위한 이더넷, 스토리지 및 디스플레이 인터페이스를 선택하세요.
- **엣지 AI**: 워크로드에 맞는 NPU 장착 모델을 선택한 다음 운영자 지원 및 배포 도구를 확인하세요.

Sige1 및 Sige3는 보급형 및 일반 임베디드 개발을 다룹니다. Sige5는 일반 컴퓨팅과 AI를 결합한 반면, Sige6은 Allwinner A733 플랫폼을 제공합니다. Sige7S는 컴팩트한 크기를 강조합니다. Sige7는 더욱 빠른 네트워킹과 스토리지 확장을 제공합니다.

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-Sige1](/armsom-sige1)<br/>Rockchip RK3528 | [ArmSoM-Sige3](/armsom-sige3)<br/>Rockchip RK3568B2 | [ArmSoM-Sige5](/armsom-sige5)<br/>Rockchip RK3576 |
| --- | --- | --- |
| ![ArmSoM Sige1](/img/sige/armsom-sige1.png) | ![ArmSoM Sige3](/img/sige/armsom-sige3.png) | ![ArmSoM Sige5](/img/sige/armsom-sige5.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-Sige6](/armsom-sige6)<br/>올위너 A733 | [ArmSoM-Sige7](/armsom-sige7)<br/>Rockchip RK3588 | [ArmSoM-Sige7S](/armsom-sige7s)<br/>Rockchip RK3588S |
| --- | --- | --- |
| ![ArmSoM Sige6](/img/sige/armsom-sige6.png) | ![ArmSoM Sige7](/img/sige/armsom-sige7.png) | ![ArmSoM Sige7S](/img/sige/armsom-sige7s.png) |

</div>

<details>
    <summary>
       Sige7s/7/6/5/3/1 사양 비교
    </summary>

|        | Sige7s |Sige7  | Sige6 |  Sige5 | Sige3 |Sige1 |
| --------- | --- | --- |--- | --- |  --- | --- |
| SoC 프로세스 | 8nm | 8nm | 12nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588s <br/> Cortex-A76 x4 @ 2.4GHz 및 Cortex-A55 x4 @ 1.8GHz |  Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz 및 Cortex-A55 x4 @1.8GHz | 올위너 A733 <br/> Cortex-A76 x2 @ 2.0GHz 및 Cortex-A55 x6 @ 1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz 및 Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 최대 2.0GHz | Rockchip RK3528 <br/> Cortex-A53 x4 최대 2.0GHz | 
| GPU | ARM 말리-G610 MP4 |  ARM 말리-G610 MP4  | 상상 BXM-4-64 MC1 |ARM 말리 G52 MC3 GPU | Arm Mali‑G52‑2EE | ARM 말리-450 GPU |
| NPU | 6 TOPS@INT8(3 NPU 코어) | 6TOPS@INT8(3 NPU 코어)  | 3 TOPS |6TOPS@INT8(2 NPU 코어) | 1TOP@INT8 | - |
| RAM |  2GB/4GB/8GB/16GB/32GB 64비트 LPDDR4x | 4GB/8GB/16GB/32GB 64비트 LPDDR4x | 2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 | 4/8/16GB 32비트 LPDDR4x | 2/4GB 32비트 LPDDR4x |  2/4GB 32비트 LPDDR4x|
| eMMC| 32GB/64GB/128GB eMMC | 64GB/128GB eMMC | 32GB/64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| TF 카드 | Molex 슬롯, 사양 버전 2.x/3.x/4.x(SDSC/SDHC/SDXC) |  응| 응| 예| 예 |   예|
| 출력 | 1x HDMI 2.1, 8K@60fps 지원 <br/> 1x MIPI DSI 최대 1280×800 <br/> 1x DP 1.4 최대 4K@60fps |  1x HDMI 2.1, 8K@60fps 지원 <br/> 1x MIPI DSI 최대 4K@60fps <br/> 1x DP 1.4 최대 8K@30fps | 1x HDMI 2.0, 4K@60fps 지원 <br/> 1x MIPI DSI, 최대 4K@60fps <br/> | 1x HDMI 2.1, 4K@120fps 지원 <br/> 1x MIPI DSI, 최대 2K@60fps <br/>  1x DP1.4, 최대 4K@120fps | 1x MIPI DSI 최대 2K@60fps <br/> 1x HDMI OUT2.0, 4K@60fps 지원 |  1x HDMI OUT2.0b, 4K@60fps 지원|
| 디코더 | 8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8| 8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8| H.265/VP9/AVS2 4K@60fps <br/> H.264 4K@30fps | H.264, H.265, VP9, AV1 및 AVS2 최대 8K@30fps 또는 4K@120fps | 4Kp60 H.265/H.264/VP9 | H.265, H.264, AVS2 4K@60fps |
| 인코더 | 8K@30fps H.265 / H.264 |  8K@30fps H.265 / H.264| 4K@30fps H264/H265  |H.264 및 H.265 ~ 4K@60fps| 1080P60 H.264/H.265 | H.264 및 H.265 위로 to1080@60fps|
| Wi-Fi | AIC8800 Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax | AP6275P Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax, 2RSDB를 사용한 T2R MIMO |  AIC8800 Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax |SYN43752 Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax, 2RSDB를 사용한 T2R MIMO |   SYN43752 Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax, 2RSDB를 사용한 T2R MIMO | SYN43752 Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax, 2RSDB를 사용한 T2R MIMO|
| PCIE | - | PCIe 3.0 4-차선 <br/> M.2 키 M 2280 NVMe SSD 지원 | PCIe 3.0 2-차선 <br/> M.2 키 M 2280 NVMe SSD 지원 | PCIe 2.1 1-차선 <br/> M.2 키 M 2280 NVMe SSD 지원 | PCIe 3.0 2-차선 <br/> M.2 키 M 2280 NVMe SSD 지원 |  -  |
| 이더넷 |  1x 기가비트 이더넷 | 2x 2.5G 이더넷 |  1x 기가비트 이더넷 |  2x 기가비트 이더넷| 기가비트 이더넷 및 2.5G 이더넷| 기가비트 이더넷 및 2.5G 이더넷|
| USB 호스트 |  2x USB 3.0 & 2x USB 2.0 | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 3x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C |  1x USB-C 전원 잭 | 1x USB-C 전원 잭 및 1x USB Type-C 3.0(DP1.4/OTG) | 1x USB-C(전원/OTG) | 1x USB-C 전원 잭 및 1x USB Type-C 3.0(DP1.4/OTG)| 1x USB-C 전원 잭 및 1x USB3.0 OTG |  1x USB-C 전원 잭 및 1x USB2.0 OTG|
| MIPI CSI/DSI | 1x 2-레인 MIPI CSI <br/> 1x 2 차선 MIPI DSI | 2x 4-레인 MIPI CSI <br/> 1x 4 차선 MIPI DSI | 1x 4 차선 및 1x 2 차선 MIPI CSI <br/> 1x 4 차선 MIPI DSI | 2x 4-레인 MIPI CSI <br/> 1x 4 차선 MIPI DSI | 1x 4-레인 MIPI CSI <br/> 1x 4 차선 MIPI DSI  |  -  |
| 40-PIN 헤더|  응 | 응 |  응 |응 | 응 | 응 |
| LED | 2x LED | 2x LED | 2x LED | 2x LED |2x LED |  2x LED|
|보드 크기|  85 mm × 56 mm × 17 mm | 92mm × 62mm x 14.6mm | 89mm x 56mm x 21.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

### 모듈 및 캐리어 보드의 시스템 {#system-on-module-and-carrier-boards}

**설정된 컴퓨팅 모듈을 중심으로 사용자 정의 인터페이스를 구축합니다.** 모듈은 메인 프로세서, 메모리 및 저장 기능을 제공합니다. 캐리어는 전원 및 주변 장치 연결을 제공합니다. 적합한 개발 플랫폼에서 애플리케이션을 평가한 다음 크기, 커넥터 및 장착 요구 사항에 맞는 전용 캐리어를 설계하세요.

- **CM / 컴팩트 보드-보드 연결**: 다양한 컴퓨팅 요구에 맞는 CM1, CM3, CM5 및 CM7S 옵션이 있는 맞춤형 터미널 및 임베디드 장치용입니다.
- **AIM / 소켓 기반 모듈**: AIM3, AIM5 및 AIM7를 포함한 플랫폼을 갖춘 모듈식 스마트 장치, AI 및 멀티미디어 애플리케이션용입니다.
- **LM / 납땜 LGA 통합**: LM7로 표시되며 적절한 조립, 테스트 및 재작업 프로세스를 갖춘 고정 모듈 설계의 경우입니다.

CM5-IO, AIM-IO 및 LM7 기반 W3는 해당 개발 및 인터페이스 평가 플랫폼을 제공합니다. 페어링하기 전에 특정 모듈과 캐리어 핀 할당, 전원 요구 사항 및 소프트웨어 지원을 확인하십시오.

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-CM5](/armsom-cm5)<br/>Rockchip RK3576 | [ArmSoM-CM7S](/armsom-cm7s)<br/>Rockchip RK3588S | [ArmSoM-AIM5](/armsom-aim5)<br/>Rockchip RK3576 |
| --- | --- | --- |
| ![ArmSoM-CM5](/img/cm/armsom-cm5.png) | ![ArmSoM-CM7S](/img/cm/armsom-cm7s.png) | ![ArmSoM-AIM5](/img/aim/armsom-aim5.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-AIM7](/armsom-aim7)<br/>Rockchip RK3588 | [ArmSoM-LM7](/armsom-lm7)<br/>Rockchip RK3588 | [CM7S + CM7S-IO](/armsom-cm7s)<br/>Rockchip RK3588S |
| --- | --- | --- |
| ![ArmSoM-AIM7](/img/aim/armsom-aim7.png) | ![ArmSoM-LM7](/img/lm/armsom-lm7.png) | ![CM7S + CM7S-IO](/img/cm/cm7s-with-carrier.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-CM5-IO](/armsom-cm5#cm5-io)<br/>CM5 메이커 키트 | [ArmSoM-AIM-IO](/armsom-aim7#aim-io)<br/>AIM 메이커 키트 | [ArmSoM-W3](/armsom-w3)<br/>LM7 메이커 키트 |
| --- | --- | --- |
| ![ArmSoM-CM5-IO](/img/cm/armsom-cm5-io.png) | ![ArmSoM-AIM-IO](/img/aim/armsom-aim-io.png) | ![ArmSoM-W3](/img/lm/armsom-w3.png) |

</div>

#### 산업용 제어 모듈 {#industrial-control-modules}

[CM1](/armsom-cm1) HMI, 장비 제어 및 산업 통신에 RK3506J를 사용합니다. 사용 [CM1-IO](/armsom-cm1#cm1-io-hardware-interface) 인터페이스 평가를 위해 모듈을 자체 장비에 통합할 때 전용 캐리어를 개발하십시오.

<div class="armsom-product-gallery armsom-product-gallery--2">

| [ArmSoM-CM1](/armsom-cm1)<br/>RK3506J 컴퓨팅 모듈 | [ArmSoM-CM1-IO](/armsom-cm1#cm1-io-hardware-interface)<br/>CM1로 표시된 항공사 |
| --- | --- |
| ![ArmSoM CM1 front and back](/img/cm/armsom-cm1-front&back1.jpg) | ![ArmSoM CM1-IO with CM1](/img/cm/armsom-cm1-io.png) |

</div>

### Forge 시리즈 산업 개발 보드 {#forge-series-industrial-development-boards}

**장비 연결성, 제어 및 HMI를 중심으로 개발합니다.** Forge는 산업용 게이트웨이, 운영자 인터페이스 및 데이터 수집을 목표로 합니다. 대상 시스템에 대한 통신 인터페이스, 작동 온도 및 소프트웨어 지원을 기준으로 선택하십시오.

[Forge1](/armsom-forge1) RK3506J를 사용하며 RS485, CAN 등 산업용 통신 인터페이스를 제공합니다. 문서에는 −40°C ~ 85°C 작동 범위가 지정되어 있습니다. 이를 사용하여 장치 프로토콜을 평가하고 상호 작용을 표시하며 애플리케이션을 제어합니다. 맞춤형 하드웨어 형식이 필요한 경우 동일한 프로세서 플랫폼의 CM1 모듈을 고려하십시오.

<div class="armsom-product-gallery armsom-product-gallery--1">

| [ArmSoM-Forge1](/armsom-forge1) |
|---------|  
|![armsom-forge1](/img/forge/armsom-forge1.png)|

</div>


### 액세서리 {#accessories}

**디스플레이, 카메라, 스토리지, 냉각 및 인클로저로 플랫폼을 완성하세요.** 보드 및 애플리케이션용 액세서리를 선택하여 실용적인 프로토타입을 제작하세요.

액세서리를 연결하기 전에 지원되는 보드, 핀 할당, 케이블, 전원 및 드라이버를 확인하세요. 일치하는 40 핀 헤더가 모든 주변 장치와의 호환성을 보장하지는 않습니다.

<div class="armsom-accessory-pairs">

<div class="armsom-product-gallery">

| [ArmSoM 디스플레이 10 HD](/armsom-display-10-hd) | [ArmSoM 디스플레이 7 HD](/armsom-display-7-hd) |
| --- | --- |
| ![ArmSoM Display 10 HD](/img/accessories/armsom-display-10hd.png) | ![ArmSoM Display 7 HD](/img/accessories/armsom-display-7hd.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--cameras">

| [ArmSoM 카메라 모듈 1](/armsom-camera-module1) | [ArmSoM 카메라 모듈 2](/armsom-camera-module2) |
| --- | --- |
| ![ArmSoM 카메라 모듈 1](/img/accessories/camera-module1-front.webp) | ![ArmSoM 카메라 모듈 2](/img/accessories/camera-module2-views.webp) |

</div>

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM 활성 냉각 키트](/sige-active-cooling-kit) | [시게 DIY 케이스 1](/sige-diy-case1) | [64GB eMMC 모듈](/armsom-emmc-module)<br/>Sige7S 동안 |
| --- | --- | --- |
| ![ArmSoM Active Cooling Kit](/img/accessories/sige-active-cooling-fan-real.png) | ![Sige DIY Case 1](/img/accessories/sige-diy-case.png) | ![ArmSoM eMMC Module](/img/accessories/armsom-emmc-module-optimized.webp) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3 armsom-product-gallery--heatsinks">

| [AIM7 방열판](/sige-active-cooling-kit#aim7) | [CM5/CM7S 방열판](/sige-active-cooling-kit#cm5-cm7s) | [Sige6 방열판](/sige-active-cooling-kit#sige6) |
| --- | --- | --- |
| ![AIM7 Heatsink](/img/accessories/heatsinks/aim7-front-optimized.webp) | ![CM5/CM7S Heatsink](/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp) | ![Sige6 Heatsink](/img/accessories/heatsinks/sige6-front-optimized.webp) |

</div>

### 제품 카탈로그 테이블   {#product-catalog-table}
| **Sige 시리즈 단일 보드 컴퓨터** | **모듈 및 캐리어 보드의 시스템** | **IoT/산업 제어** | **액세서리** |  
|---------|--------------|--------------|---------|  
|[ArmSoM-Sige1](/armsom-sige1)  [Rockchip RK3528]|[ArmSoM-CM5](/armsom-cm5)  [Rockchip RK3576] <br/> [ArmSoM-CM5-IO](/armsom-cm5#cm5-io)  [CM5 메이커 키트]|[ArmSoM-Forge1](/armsom-forge1)  [Rockchip RK3506J] | [디스플레이-10-hd](/armsom-display-10-hd)|
|[ArmSoM-Sige3](/armsom-sige3)  [Rockchip RK3568B2]|[ArmSoM-AIM5](/armsom-aim5)  [Rockchip RK3576] <br/> [ArmSoM-AIM-IO](/armsom-aim7#aim-io)  [AIM 메이커 키트]|[ArmSoM-P2pro](/armsom-p2pro)  [Rockchip RK3308] | [ArmSoM 카메라 모듈 1](/armsom-camera-module1) |
|[ArmSoM-Sige5](/armsom-sige5)  [Rockchip RK3576]|[ArmSoM-AIM7](/armsom-aim7)  [Rockchip RK3588] <br/> [ArmSoM-AIM-IO](/armsom-aim7#aim-io)  [AIM 메이커 키트]| [ArmSoM-KVM](/armsom-kvm)  [Rockchip RK3568B2] | [ArmSoM 활성 냉각 키트](/sige-active-cooling-kit) |
|[ArmSoM-Sige6](/armsom-sige6)  [올위너 A733]|[ArmSoM-LM7](/armsom-lm7)  [Rockchip RK3588]<br/> [ArmSoM-W3](/armsom-w3)  [LM7 메이커 키트]| ---- | [ArmSoM 카메라 모듈 2](/armsom-camera-module2) |
|[ArmSoM-Sige7](/armsom-sige7)  [Rockchip RK3588]|[ArmSoM-CM7s](/armsom-cm7s)  [Rockchip RK3588s]| ---- |  [Sige DIY 케이스 1](/sige-diy-case1)  |
|[ArmSoM-Sige7s](/armsom-sige7s)  [Rockchip RK3588s]| ---- | ---- | [64GB eMMC 모듈](/armsom-emmc-module) |
## 문서 센터   {#documentation-center}

이 문서를 사용하는 동안 문제가 발생하면 다음을 통해 문의해 주세요. [포럼](http://forum.armsom.org/) 또는 [Discord](https://discord.gg/THfTEatpfK), 신속하게 답변해 드리겠습니다.  

### 커뮤니티에 가입하세요   {#join-the-community}

- **공식 포럼**: [ArmSoM 포럼](http://forum.armsom.org/) - 영어와 중국어를 모두 지원하는 기본 기술 지원 채널입니다.  
- **Discord 커뮤니티**: [ArmSoM Discord](https://discord.gg/THfTEatpfK) - 숙련된 사용자와 ArmSoM 팀이 도와드릴 준비가 되어 있는 곳입니다.  
- **공식 GitHub**: [ArmSoM GitHub](https://github.com/armsom)  

### 문의하기   {#contact-us}

**공식 이메일**: sales@armsom.org  

### 기여   {#contribute}

피드백을 제공하고, 수정 사항을 제출하고, 콘텐츠를 강화하고, 작업 내용을 공개하여 ArmSoM 문서에 기여해 주시기 바랍니다.  

### 회사 소개   {#about-us}

ArmSoM는 2021에 오픈 소스 혁신과 자유에 대한 열정을 공유하는 열정적인 젊은 개발자 팀에 의해 설립되었습니다.  

당초 선전에서 설립된 이 회사는 같은 생각을 가진 글로벌 인재를 유치하기 위해 향후 3년 내에 본사를 싱가포르로 이전할 계획입니다.  

### 샘플 구매   {#sample-purchase}

- [ArmSoM 공식 홈페이지](https://www.armsom.org/category/all-products)  
- [ArmSoM AliExpress 공식 매장](https://www.aliexpress.com/store/1102800175)  
- [ArmSoM 타오바오 공식 매장](https://armsom.taobao.com/)
