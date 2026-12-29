---
title: "ArmSoM KVM | 원격 KVM 개발 플랫폼 문서"
description: "ArmSoM-KVM KVM over IP 산업용 제어 게이트웨이 설계(Rockchip RK3568 포함). ArmSoM-KVM은 산업용 장비의 원격 모니터링 및 제어를 위해 설계된 IP KVM 장치입니다. 생산 라인 기계의 산업용 제어 컴퓨터의 비디오, 마우스 및 키보드를 네트워크를 통해 원격 콘솔에 연결하여 기계의 원격 관리를 실현할 수 있습니다. 장치는 로컬 콘솔에 연결하기 위한 포트도 제공합니다. 머신의 로컬 관리를 지원합니다."
keywords: [ArmSoM, armsom-kvm, PIKVM, Rockchip, RK3568]
sidebar_label: "KVM"
sidebar_position: 11
slug: /armsom-kvm
image: /img/link/armsom-kvm-interface.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';
import ProductAccessories from '@site/src/components/ProductAccessories';
import SdkSourceCards from '@site/src/components/SdkSourceCards';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

<ProductIntro model="kvm" title="제품소개" />
5분 안에 ArmSoM-KVM에 대해 알아봅시다.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## 개요 {#overview}
ArmSoM-KVM KVM over IP 산업용 제어 게이트웨이 설계(Rockchip RK3568 포함). ArmSoM-KVM은 산업용 장비의 원격 모니터링 및 제어를 위해 설계된 IP KVM 장치입니다. 생산 라인 기계의 산업용 제어 컴퓨터의 비디오, 마우스 및 키보드를 네트워크를 통해 원격 콘솔에 연결하여 기계의 원격 관리를 실현할 수 있습니다. 장치는 로컬 콘솔에 연결하기 위한 포트도 제공합니다. 머신의 로컬 관리를 지원합니다.

연결 가용성을 향상시키기 위해 ArmSoM-KVM은 듀얼 네트워크 포트를 사용하여 시스템의 효과적인 사용을 보장합니다.ArmSoM-KVM은 또한 선택적 무선 액세스를 제공하고 최신 Wi-Fi 6 통신 프로토콜을 지원합니다.

ArmSoM-KVM은 다양한 유형의 워크스테이션과 산업용 컴퓨터를 쉽게 연결할 수 있는 VGA, HDMI, DVI, DP, USB 및 기존 PS/2 마우스 및 키보드 인터페이스를 포함한 다양한 비디오 인터페이스 사양을 지원하고, 다양한 주변 프로토콜 변환 액세서리 및 연결 케이블의 필요성을 줄이고, 설치 및 유지 관리의 복잡성을 줄여줍니다. 사이트를 더욱 깔끔하게 만들고 시스템의 전반적인 안정성을 향상시키는 데 도움이 됩니다.

ArmSoM-KVM은 두 개의 RS-232 및 두 개의 RS-485 직렬 통신 인터페이스를 제공합니다. 인터페이스 통신 프로토콜 지원으로 RS485/RS232 시리얼 포트에 연결된 장치를 통해 더 많은 외부 장치를 유연하게 제어할 수 있습니다. 또한 iKVM은 4 디지털 입력 및 1 디지털 출력 인터페이스도 제공합니다. 이를 통해 제품 기계의 3색 램프 회로에 액세스하여 동시에 기계의 상태 정보를 얻을 수 있습니다. 접근 권한 제어(인터락) 버튼 인터페이스도 사용할 수 있으며 활성화 또는 비활성화 시 근거리 및 원격 제어 권한을 지원합니다.

:::tip
 활용방향
- 스마트 제조: 스마트 장비, 스마트 제조, 스마트 수율
- 스마트에너지 : 데이터자산관리(DAM), 장비상태관리(EHM), 운영안전관리

:::


<span id="doc-section-2" className="armsom-section-anchor" />

## 주요 매개변수 {#key-parameters}

- 공간을 절약하기 위한 작고 가벼운 디자인;
- VGA, HDMI, DVI, DP, USB 및 기존 PS/2 마우스 및 키보드 인터페이스를 포함한 다양한 비디오 인터페이스 사양을 지원하며 기계의 다양한 인터페이스와 호환됩니다.
- 강력한 비디오 코덱 기능, 동적 비트 전송률 조정 지원, fps(초당 프레임 수) 강화, 고품질 비디오 디스플레이 제공, 비디오 전송이 더욱 원활해졌습니다.
- 내장된 독립 컴퓨팅 모듈은 엣지 감지, 결함 식별 등과 같은 일부 경량 계산을 엣지에서 수행할 수 있으며 AI 지능형 알고리즘의 적용을 확장합니다.
- 범용 응용 프로세서, 다른 응용 프로그램을 유연하게 장착할 수 있습니다.
- 높은 신뢰성 설계, DDR 및 CPU 캐시 풀 링크 ECC 지원;
- 고속 RS-232 인터페이스 및 RS-485 인터페이스를 제공합니다.
- 로컬 제어 터미널은 USB 키보드 및 마우스 작동을 지원합니다.
- 2개의 내장 10/100/1000 Mbps 네트워크 어댑터가 LAN 중복성 또는 이중 IP 작동을 제공합니다.
- 다양한 플랫폼 서버 환경 지원: Windows, Mac, Sun, Linux 및 VT100 직렬 장치

<span id="doc-section-3" className="armsom-section-anchor" />

## 제품 이미지 {#product-image}
![armsom-kvm-interface](/img/link/armsom-kvm-interface.jpg)

<div className="armsom-image-caption">armsom-kvm-인터페이스</div>


:::tip

비디오 지원 HDMI,VGA,DP 및 DVI, 지원 4 확장 보드
![armsom-kvm-video-interface](/img/link/armsom-kvm-video-interface.png)

<div className="armsom-image-caption">armsom-kvm-비디오-인터페이스</div>

:::

<span id="product-hardware" className="armsom-section-anchor" />

### 하드웨어 사양 {#hardware-spec}

|모델|ArmSoM-KVM|
| :--------: | :----------:|
|SoC	|Rockchip RK3568 쿼드코어 ARM Cortex-A55 CPU 2GHz |
|CPU	|Mali-G52 1-Core-2EE OpenGL ES3.2 Vu1kn 1.1 OpenCL 2.0 |
|RAM	|2G DDR4|
|플래시|16G eMMC 플래시|
|KVM 포트	|1*비디오(HDMI/VGA/DVI/DP) 1*USB3.0 TypeA|
|로컬 컨트롤러 포트|1*비디오(HDMI/VGA/DVI/DP) 2*USB2.0 A형 2*PS/2 |
|네트워크|2*기가 RJ45 포트|
|직렬 포트|2 * RS232, RS485|
|가상 미디어|1*USB3.0 A형|
|디지털 IO 포트 |디지털 IO 입력*4 디지털 IO 출력*1|
|제어	|1*PS/2|
|DC |1*DC 슬롯|
|마우스/키보드|USB,PS/2|
|운영 체제 |데비안10|
|크기 |16.00 x 12.50 x 3.15 cm|
|무게 |600g|
|작동 온도	| 0℃ ~ 80℃|

### 인터페이스 토폴로지 {#interface-topology}
![armsom-kvm_5](/img/link/armsom-kvm_5.png)

<div className="armsom-image-caption">암솜-kvm_5</div>


### ArmSoM-KVM 제품 {#armsom-kvm-product}

ArmSoM ikasinfo와 긴밀히 협력하여 고객에게 토탈 솔루션을 제공합니다. IKASinfo는 충칭에 본사를 둔 국가 첨단 기술 기업으로 제조 산업을 산업 4.0으로 이끄는 데 전념하고 있습니다. 중국 및 해외 주요 도시에 지사를 두고 있는 IKAS는 "ROPN + AI" 기술을 기반으로 한 지능적인 의사 결정 알고리즘을 포함한 최첨단 기술을 개발해 왔으며, 이는 반도체 산업에 힘을 실어 왔으며 점차 다른 부문에도 채택되었습니다.

![armsom-kvm_1](/img/link/armsom-kvm_1.jpg)

<div className="armsom-image-caption">암솜-kvm_1</div>


### ArmSoM-KVM 토탈 솔루션 {#armsom-kvm-total-solutions}

![armsom-kvm_5](/img/link/armsom-kvm_2.png)

<div className="armsom-image-caption">암솜-kvm_5</div>


<span id="doc-section-4" className="armsom-section-anchor" />

### 협력 {#cooperation}

1. 우리는 IKASinfo와 긴밀히 협력하여 고객에게 토탈 솔루션을 제공합니다.
2. OEM 및 ODM을 원할 경우 다음 연락처로 문의하십시오. sales@armsom.org


<span id="doc-section-5" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## 개발 자료 {#resources}

### SDK 소스 코드 {#sdk-source-code}

<SdkSourceCards model="kvm" />

## 시스템 이미지 {#system-image}

ArmSoM 팀은 공식 운영체제로 Debian Bullseye를 사용합니다.[이미지를 플래시하는 방법](/getting-start/flash-img)📤

### 공식 이미지 {#official-image}

#### 다운로드 {#download}

다음 시스템은 ArmSoM 공식에 의해 테스트되고 검증되었습니다.

네트워크 디스크 주소: [Google 드라이브 루트 폴더](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

**땡땡이를 빼다**  

펌웨어 위치: 3. Linux 이미지/debian/ArmSoM-P2pro  


<span id="product-manual" className="armsom-section-anchor" />

## 사용 설명서 {#user-manual}

보드를 연결하기 전에 [하드웨어 인터페이스](#interface-topology)를 확인하세요.

[시스템 시작](./getting-start/startup#doc-section-1) · [로그인](./getting-start/startup#doc-section-3)

### 액세서리 {#accessories}

<ProductAccessories model="kvm" />

<span id="doc-section-6" className="armsom-section-anchor" />

## 샘플 구매 {#purchase-samples}

<PurchaseLinks product="kvm" />

OEM/ODM 관련 문의는 [sales@armsom.org](mailto:sales@armsom.org)로 보내 주세요.
