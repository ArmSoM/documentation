---
description: "ArmSoM 64GB eMMC Sige7S용 모듈: 제품 개요, 설치, 이미지 깜박임, 저장 공간 확인 및 구매 정보."
keywords: [ArmSoM, Sige7S, RK3588S, eMMC, 64GB, storage module]
image: /img/accessories/armsom-emmc-module.png
sidebar_label: "eMMC 모듈"
sidebar_position: 20
slug: /armsom-emmc-module
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM eMMC 모듈 {#armsom-emmc-module}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">제품소개</a><a href="#specifications">사양</a><a href="#compatibility">호환성</a><a href="#installation-and-use">설치 및 사용</a><a href="#purchase-samples">샘플 구매</a></nav>

## 1. 제품소개 {#product-introduction}

ArmSoM eMMC 모듈은 다음을 위한 이동식 시스템 저장소를 제공합니다. [Sige7S](./armsom-sige7s). 호환되는 이미지를 설치하고 플래시하면 운영 체제, 애플리케이션 및 사용자 데이터가 저장됩니다. 스토리지 변경이나 다른 시스템 환경 준비 시 모듈을 보드와 별도로 교체할 수 있습니다.

eMMC 플래시 메모리와 스토리지 컨트롤러를 하나의 패키지에 통합합니다. 운영 체제는 이를 블록 장치로 액세스합니다. 애플리케이션은 플래시를 직접 관리하지 않고 마운트된 파일 시스템을 사용합니다.

<figure className="armsom-doc-figure">
  <a href="/img/accessories/armsom-emmc-module.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/armsom-emmc-module-optimized.webp')} alt="ArmSoM eMMC module: chip side on the left and connector side on the right" /></a>
  <figcaption>칩 측면(왼쪽) 및 보드 간 커넥터 측면(오른쪽).</figcaption>
</figure>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2. 사양 {#specifications}

| 품목 | 설명 |
| --- | --- |
| 브랜드 | ArmSoM |
| 제품 옵션 | 64GB eMMC 모듈 |
| 연결 | Sige7S eMMC 커넥터에 연결합니다. 모듈의 보드 간 커넥터 2개 |
| 사용법 | 시스템 부팅, 애플리케이션 설치 및 데이터 저장 |

:::tip
 용량
64GB은 연결된 제품 옵션의 공칭 용량입니다. Linux 도구는 용량을 GiB 단위로 표시할 수 있습니다. 파티셔닝 및 파일 시스템 오버헤드도 파일에 사용 가능한 공간을 줄입니다.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 3. 호환성 {#compatibility}

- ArmSoM Sige7S (Rockchip RK3588S)
- 다음에 나열된 Debian 12 및 Ubuntu 22.04 이미지를 포함한 Sige7S 시스템 이미지를 사용하세요. [보드 문서](./armsom-sige7s).

<span id="doc-section-3" className="armsom-section-anchor" />

## 4. 설치 및 사용 {#installation-and-use}

### 4.1 모듈 설치 {#install-the-module}

1. 모듈을 설치하기 전에 시스템을 종료하고 Sige7S 전원 공급 장치를 분리하고 연결된 케이블을 뽑으십시오.
2. eMMC 커넥터를 찾으세요. [Sige7S 하드웨어 레이아웃](./armsom-sige7s#hardware-interface). 모듈 아래쪽에 있는 두 커넥터를 보드의 일치하는 커넥터에 맞춥니다.
3. 모듈이 장착될 때까지 커넥터 영역을 균일하게 누릅니다. 전원을 다시 연결하기 전에 양쪽이 수평이고 완전히 맞물려 있는지 확인하십시오.

:::warning
 설치시 주의사항
전원이 공급되는 동안 모듈을 삽입하거나 제거하지 마십시오. 커넥터가 정렬되지 않은 경우 모듈을 제자리에 강제로 고정하는 대신 방향을 확인하십시오. 지정된 호환 보드가 있는 모듈을 사용하십시오.

:::

### 4.2 W시스템 이미지 쓰기 {#write-a-system-image}

Windows PC에 Sige7S 시스템 이미지, USB-A 수-수 데이터 케이블, 보드의 전원 공급 장치, Rockchip 플래싱 도구를 준비합니다. 그림을 따라가세요 [Sige7S eMMC 깜박이는 지침](./armsom-sige7s#emmc-flashing) Maskrom 또는 Loader 모드로 들어가서 RKDevTool로 이미지를 작성합니다.

USB-A 케이블은 보드의 지정된 USB 3.0 플래싱 포트를 PC에 연결합니다. USB Type-C 포트는 전원을 공급합니다. 포트 및 모드 선택 핀 위치는 보드 가이드를 참조하세요.

:::warning
 깜박이기 전에 백업하세요
시스템 이미지를 쓰면 대상 스토리지의 데이터를 덮어씁니다. 기존 파일을 백업하고 Sige7S용 이미지를 사용하세요. 전원이나 데이터 케이블을 분리하기 전에 도구가 완료를 보고할 때까지 기다리십시오.

:::

깜박인 후 전원을 끄고 연결을 끊은 다음 부팅 가능한 microSD 카드를 모두 제거한 다음 전원을 켜서 eMMC 부팅을 확인하세요.

### 4.3 Linux의 저장 공간을 확인하세요. {#check-storage-in-linux}

보드 터미널에서 다음을 실행합니다.

```bash
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS
findmnt -no SOURCE /
df -h /
```

`lsblk` 저장 장치 및 파티션을 나열합니다. `findmnt` 루트 파일 시스템의 소스를 보여줍니다. `df` 사용 가능한 공간을 보고합니다. 루트 파티션을 상위 장치와 일치시킵니다. `lsblk` 실행 중인 시스템이 어디에 저장되어 있는지 확인하려면 장치 번호 지정은 이미지 및 연결된 저장소에 따라 다릅니다. eMMC가 항상 그렇다고 가정하지 마세요. `mmcblk0`.

모듈이 감지되지 않으면 전원을 끄고 두 커넥터를 먼저 확인한 다음 이미지가 Sige7S와 일치하는지 확인하세요. 부팅 실패의 경우 다음을 사용하십시오. [보드의 디버그 직렬 포트](./armsom-sige7s#debug-uart) 부팅 로그를 검사합니다.

<span id="doc-section-4" className="armsom-section-anchor" />

## 5. 샘플 구매 {#purchase-samples}

<PurchaseLinks product="emmc-module" />

OEM/ODM 관련 문의는 [sales@armsom.org](mailto:sales@armsom.org)로 보내 주세요.

제품 페이지에서 **eMMC模块（64GB）** 옵션을 선택하세요. 보드 키트를 구매하는 경우 모듈을 별도로 주문하기 전에 키트에 이미 포함되어 있는지 확인하세요. 대량 주문도 위 이메일 주소로 문의하실 수 있습니다.
