---
title: "전원 어댑터"
description: "ArmSoM USB-C 어댑터(5 V / 3 A, 5 V / 4 A)와 DC 배럴 어댑터(12 V / 2 A)의 사양을 비교하세요. 중국형과 유럽형 플러그의 차이와 보드에 맞는 출력 및 커넥터를 확인할 수 있습니다."
keywords: [ArmSoM, 전원 어댑터, USB-C, Type-C, DC, 5V, 12V]
image: /img/accessories/power-supply/usb-c-5v-3a-eu.webp
sidebar_label: "전원 어댑터"
sidebar_position: 21
slug: /power-supply
---

import PowerSupplyPhotos from '@site/src/components/PowerSupplyPhotos';

# 전원 어댑터

<nav className="armsom-doc-shortcuts" aria-label="섹션 바로가기"><a href="#product-introduction">제품 소개</a><a href="#photos">제품 사진</a><a href="#selection">선택 방법</a><a href="#connection">연결 방법</a><a href="#purchase">주문 및 문의</a></nav>

## 1. 제품 소개 {#product-introduction}

ArmSoM 전원 어댑터는 **5 V USB-C** 2종과 **12 V DC 배럴 플러그** 1종으로 구성됩니다. 세 모델 모두 출력 케이블이 본체에 고정되어 있습니다. 먼저 보드에 맞는 커넥터와 정격 출력을 확인한 다음 콘센트에 맞는 전원 플러그를 선택하세요.

| 보드 측 커넥터 | DC 출력 | 정격 전력 | 최대 AC 입력 전류 |
| --- | --- | --- | --- |
| [USB-C](#usb-c-3a) | 5 V / 3 A | 15 W | 0.5 A |
| [USB-C](#usb-c-4a) | 5 V / 4 A | 20 W | 0.8 A |
| [DC 배럴 플러그](#dc-12v) | 12 V / 2 A | 24 W | 0.8 A |

세 모델 모두 **AC 100–240 V, 50/60 Hz** 입력을 지원합니다. 중국형 플러그는 납작한 핀 2개, 유럽형 플러그는 둥근 핀 2개를 사용합니다. 같은 모델은 플러그 유형에 관계없이 정격 출력이 동일합니다.

## 2. 제품 사진 {#photos}

### 2.1 USB-C · 5 V / 3 A {#usb-c-3a}

<PowerSupplyPhotos model="usb-c-5v-3a" cn="중국형 플러그" eu="유럽형 플러그" />

### 2.2 USB-C · 5 V / 4 A {#usb-c-4a}

<PowerSupplyPhotos model="usb-c-5v-4a" cn="중국형 플러그" eu="유럽형 플러그" />

아래 수치는 해당 모델의 참고값입니다. 설치 공간이 좁다면 제품의 실제 치수를 확인하세요.

- **중국형 플러그** — 약 77 × 45 × 33 mm, 약 112 g.
- **유럽형 플러그** — 약 76 × 44 × 32 mm, 약 125 g. 출력 케이블 길이는 약 1.2 m, 지름은 약 3.5 mm입니다.

### 2.3 DC 배럴 플러그 · 12 V / 2 A {#dc-12v}

<PowerSupplyPhotos model="dc-12v-2a" cn="중국형 플러그" eu="유럽형 플러그" />

## 3. 선택 방법 {#selection}

- **5 V USB-C** [Sige6](/armsom-sige6)와 [Sige7S](/armsom-sige7s)의 전원 사양은 5 V / 3 A입니다. 고정 5 V 입력을 지원하는 보드에서 4 A 모델을 사용하면 주변 기기에 공급할 수 있는 전류가 1 A 늘어납니다. 실제 소비 전류는 보드의 부하에 따라 달라집니다.
- **12 V DC 배럴 플러그** 플러그의 중심은 양극(+)이고 바깥쪽은 음극(−)입니다. 보드 설명서에서 플러그의 외경과 내경, 극성을 확인하세요. 예를 들어 [CM1-IO V1.1](/armsom-cm1)의 전원 사양은 12 V / 2 A이며, 플러그 외경은 5.5 mm이고 잭의 중심 핀 지름은 2.0 mm입니다. 주문 전에 플러그가 맞는지 확인하세요.

:::warning 보드의 전원 사양을 확인하세요
일부 보드는 USB-C 입력에 USB Power Delivery(PD)가 필요합니다. 예를 들어 [W3](/armsom-w3)는 USB PD로 전원을 공급할 때 9 V, 12 V 또는 15 V에서 2 A가 필요하며, DC 잭을 사용할 때는 12 V / 2.5 A가 필요합니다. 여기서 소개하는 세 모델은 모두 이 조건을 충족하지 않습니다.
:::

## 4. 연결 방법 {#connection}

1. 전원을 연결하기 전에 보드 설명서에서 전원 입력 단자의 위치를 확인하세요. [Sige6](/armsom-sige6)에서는 `PWR IN`으로 표시된 USB-C 포트를 사용하세요.
2. 어댑터의 `OUTPUT` 항목에서 정격 출력을 확인하세요. 케이블을 보드에 연결한 다음 전원 플러그를 콘센트에 꽂으세요.
3. 주변 기기를 연결할 때 보드가 다시 시작되면 불필요한 기기를 분리하고 보드와 주변 기기의 총소비 전류가 어댑터의 정격 출력 전류를 초과하는지 확인하세요.

## 5. 주문 및 문의 {#purchase}

샘플 요청, 대량 주문 또는 커넥터 호환성 문의는 보드 또는 캐리어 보드 모델명, 정격 출력, 전원 플러그 유형, 수량을 적어 [sales@armsom.org](mailto:sales@armsom.org)로 보내 주세요.
