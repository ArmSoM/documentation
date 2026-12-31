---
description: "ArmSoM 카메라 모듈 3은 SmartSens SC132GS 글로벌 셔터 센서를 탑재했습니다. 렌즈 사양과 호환 보드, 22핀-31핀 변환 케이블 연결 방법을 확인하세요."
keywords: [ArmSoM, SC132GS, DC132, 글로벌 셔터, 카메라 모듈, MIPI CSI-2]
image: /img/accessories/camera-module3-views.webp
sidebar_label: "카메라 모듈 3"
slug: /armsom-camera-module3
sidebar_position: 15.75
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM 카메라 모듈 3

<nav className="armsom-doc-shortcuts" aria-label="섹션 바로가기"><a href="#product-introduction">제품 소개</a><a href="#specifications">사양</a><a href="#compatibility">호환 보드</a><a href="#installation">케이블 연결</a><a href="#resources">자료 다운로드</a><a href="#purchase-samples">샘플 구매</a></nav>

## 1. 제품 소개 {#product-introduction}

ArmSoM 카메라 모듈 3은 해상도가 1080 × 1280픽셀인 SmartSens SC132GS 글로벌 셔터 이미지 센서를 탑재했습니다. 글로벌 셔터는 모든 픽셀을 동시에 노출하므로 빠르게 움직이는 물체를 촬영할 때 물체가 기울어지거나 왜곡되어 보이는 현상을 줄여 줍니다. 컨베이어 벨트 위의 바코드 판독, 부품 위치 감지, 이동 물체 추적에 적합합니다.

<figure className="armsom-doc-figure" style={{maxWidth: 680}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module3-views-680.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module3-views-680.webp') + ' 1x, ' + useBaseUrl('/img/accessories/camera-module3-views.webp') + ' 2x'}
    width="680" height="340" style={{height: 'auto'}}
    alt="ArmSoM 카메라 모듈 3 앞면의 렌즈와 Cam Module 3 인쇄 문구, 뒷면의 22핀 리본 케이블 커넥터"
  />
  <figcaption>왼쪽은 렌즈 쪽이고 오른쪽은 리본 케이블 커넥터 쪽입니다.</figcaption>
</figure>

## 2. 사양 {#specifications}

| 항목 | 사양 |
| --- | --- |
| 이미지 센서 | SmartSens SC132GS, 약 130만 화소, 글로벌 셔터 |
| 해상도 | 1080 × 1280픽셀(가로 × 세로) |
| 광학 포맷 / 픽셀 크기 | 1/4인치 / 2.7 µm × 2.7 µm |
| 렌즈 초점 거리 / 조리개 | 4.81 mm / F1.8 |
| 화각 | 수평 79°, 수직 61°, 대각 100° |
| 모듈 인터페이스 | 4레인 MIPI CSI-2, 22핀 플립 잠금식 FPC 커넥터(하단 접점, 0.5 mm 피치) |
| 기판 크기 | 25 mm × 25 mm |
| 장착 구멍 | 4개, 지름 2 mm, 가로 및 세로 중심 간 거리 각각 21 mm |

SC132GS는 10비트 선형 모드에서 최대 120 fps를 지원합니다. 아래 보드에서 DC132 컬러 모델의 기본 프레임 속도는 **60 fps**입니다.

## 3. 호환 보드 {#compatibility}

**22핀-31핀 변환용 FPC 케이블**을 사용하세요. 아래 표에서 개발 보드 또는 캐리어 보드의 카메라 커넥터를 확인하세요. 보드 이름을 클릭하면 해당 보드에서 SC132GS로 영상을 캡처하는 예제를 볼 수 있습니다.

| 개발 보드 / 캐리어 보드 | SC132GS용 커넥터 |
| --- | --- |
| [Sige5](./armsom-sige5#sige-manual-sc132gs) | CAM0(J12) 또는 CAM1(J25) |
| [Sige7](./armsom-sige7#sige-manual-sc132gs) | CAM0(J12) 또는 CAM1(J25) |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-sc132gs) | MIPI-CSI1(J12) |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-sc132gs) | CAM2(J12) 또는 CAM3(J24) |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-sc132gs) | CAM2(J12) 또는 CAM3(J24) |
| [LM7 + W3](./armsom-w3#w3-sc132gs) | CAM0(J12) |

W3의 J12를 사용하기 전에 위 표의 ‘LM7 + W3’ 링크를 열어 W3 설명서에서 연결 조건을 확인하세요.

## 4. 케이블 연결 {#installation}

1. **개발 보드의 전원을 차단한 후** 모듈 뒷면에 있는 케이블 커넥터의 잠금 레버를 엽니다. 케이블의 금속 접점이 카메라 기판을 향하도록 **22핀 쪽(피치 0.5 mm)** 끝을 커넥터에 완전히 밀어 넣고 잠금 레버를 닫습니다.
2. 케이블의 **31핀 쪽(피치 0.3 mm)** 끝을 위 표에 표시된 개발 보드의 커넥터에 삽입합니다. 케이블과 커넥터의 금속 접점을 맞추고 케이블이 똑바로 들어갔는지 확인한 후 잠금 레버를 닫습니다.

<figure className="armsom-doc-figure" style={{maxWidth: 380}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module3-ribbon.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module3-ribbon.webp') + ' 500w, ' + useBaseUrl('/img/accessories/camera-module3-ribbon-full.webp') + ' 1086w'}
    sizes="(max-width: 412px) calc(100vw - 2rem), 380px"
    width="1086" height="1448" style={{width: '100%', height: 'auto', maxHeight: 'none'}}
    loading="lazy"
    alt="리본 케이블을 연결한 카메라의 앞면과 뒷면. 왼쪽 사진 하단에는 31핀 금속 접점이, 오른쪽 사진에는 모듈 뒷면의 22핀 커넥터가 보입니다."
  />
  <figcaption>왼쪽 사진 하단의 금속 접점을 개발 보드에 연결합니다. 오른쪽 사진은 모듈에 케이블을 삽입하는 방향을 보여 줍니다.</figcaption>
</figure>

## 5. 자료 다운로드 {#resources}

[ArmSoM Google 드라이브](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56?usp=drive_link)에서 `SC132GS` 또는 `DC132`를 검색하면 센서 데이터시트, 모듈 치수 도면, 리본 케이블 배선도를 확인할 수 있습니다.

## 6. 샘플 구매 {#purchase-samples}

<PurchaseLinks product="camera-module3" />

OEM/ODM 관련 문의는 [sales@armsom.org](mailto:sales@armsom.org)로 보내 주세요.

샘플이나 대량 구매에 관해 문의할 때는 호환되는 케이블을 확인할 수 있도록 **ArmSoM 카메라 모듈 3(SC132GS)** 제품명과 개발 보드 또는 캐리어 보드의 모델명을 함께 알려 주세요.
