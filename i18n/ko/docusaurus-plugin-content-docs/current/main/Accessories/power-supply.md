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
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# 전원 어댑터

<nav className="armsom-doc-shortcuts" aria-label="섹션 바로가기"><a href="#product-introduction">제품 소개</a><a href="#photos">제품 사진</a><a href="#selection">선택 방법</a><a href="#connection">연결 방법</a><a href="#purchase">샘플 구매</a></nav>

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

| 전원 입력 | 전원 어댑터 | 호환 제품 |
| --- | --- | --- |
| USB-C | [5 V / 3 A](#usb-c-3a)<br/>[5 V / 4 A](#usb-c-4a) | [Sige1](/armsom-sige1), [Sige3](/armsom-sige3), [Sige5](/armsom-sige5), [Sige6](/armsom-sige6), [Sige7](/armsom-sige7), [Sige7S](/armsom-sige7s), [CM1](/armsom-cm1), [Forge1](/armsom-forge1), [P2pro](/armsom-p2pro) |
| DC 배럴 잭 | [12 V / 2 A](#dc-12v) | [CM1-IO](/armsom-cm1#cm1-io-hardware-interface), [CM5-IO](/armsom-cm5#cm5-io), [CM7S-IO](/armsom-cm7s#cm7s-io-introduction), [AIM-IO](/armsom-aim7#aim-io), [W3](/armsom-w3), [Forge1](/armsom-forge1), [KVM](/armsom-kvm) |

## 4. 연결 방법 {#connection}

1. 전원을 연결하기 전에 보드 설명서에서 전원 입력 단자의 위치를 확인하세요. [Sige6](/armsom-sige6)에서는 `PWR IN`으로 표시된 USB-C 포트를 사용하세요.
2. 어댑터의 `OUTPUT` 항목에서 정격 출력을 확인하세요. 케이블을 보드에 연결한 다음 전원 플러그를 콘센트에 꽂으세요.
3. 주변 기기를 연결할 때 보드가 다시 시작되면 불필요한 기기를 분리하고 보드와 주변 기기의 총소비 전류가 어댑터의 정격 출력 전류를 초과하는지 확인하세요.

## 5. 샘플 구매 {#purchase}

<PurchaseLinks product="power-supply" />

OEM/ODM 관련 문의는 [sales@armsom.org](mailto:sales@armsom.org)로 보내 주세요.

대량 주문이나 커넥터 호환성 확인이 필요한 경우 이메일에 보드 또는 캐리어 보드 모델명, 정격 출력, 전원 플러그 유형과 수량을 적어 주세요.
