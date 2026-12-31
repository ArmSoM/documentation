---
description: "Sony IMX219를 사용하는 8 메가픽셀 ArmSoM 카메라 모듈 2에 대한 사양, 지원 보드, CSI 커넥터 위치 및 리본 케이블 설치."
keywords: [ArmSoM, IMX219, camera module, MIPI CSI-2]
image: /img/accessories/camera-module2-views.webp
sidebar_label: "카메라 모듈 2"
slug: /armsom-camera-module2
sidebar_position: 15.5
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM 카메라 모듈 2 {#armsom-camera-module-2}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">제품소개</a><a href="#specifications">사양</a><a href="#compatibility">호환 보드</a><a href="#installation">연결 및 사용</a><a href="#purchase-samples">샘플 구매</a></nav>

## 1. 제품소개 {#product-introduction}

ArmSoM 카메라 모듈 2은 Sony IMX219 센서를 사용하여 최대 3280 × 2464 픽셀의 정지 이미지를 캡처합니다. 뒷면의 15핀 리본 커넥터는 실시간 미리 보기, 저속 촬영 사진 및 컴퓨터 비전 프로젝트를 위해 모듈을 보드의 MIPI CSI-2 포트에 연결합니다. 찾아보세요 `Cam Module 2` 렌즈 아래.

<figure className="armsom-doc-figure" style={{maxWidth: 680}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module2-views-680.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module2-views-680.webp') + ' 1x, ' + useBaseUrl('/img/accessories/camera-module2-views.webp') + ' 2x'}
    alt="ArmSoM Camera Module 2 showing the lens and board markings on the front and the ribbon connector on the back"
  />
  <figcaption>렌즈 쪽(왼쪽)과 리본 커넥터 쪽(오른쪽).</figcaption>
</figure>

## 2. 사양 {#specifications}

| 품목 | 사양 |
| --- | --- |
| 이미지 센서 | Sony IMX219, 약 8 메가픽셀 |
| 적극적인 해결 | 3280 × 2464 픽셀 |
| 광학 형식/픽셀 크기 | 1/4 인치 / 1.12 µm × 1.12 µm |
| 초점 거리/조리개 | 3.04 mm / F2.0 |
| 시야 | 62.2° 가로, 48.8° 세로 |
| 모듈 인터페이스 | 15핀 리본 커넥터, 2레인 MIPI CSI-2 |

사용 가능한 프레임 속도는 해상도와 보드 드라이버에 따라 다릅니다. 예를 들어, CM7S IMX219 드라이버는 3280 × 2464에서 15fps를 제공하고 1920 × 1080에서 30fps를 제공합니다. [CM7S 캡처 모드 보기](./advanced-manual/armsom-camera#prepare)

## 3. 호환 보드 {#compatibility}

이 모듈은 IMX219 카메라 포트가 장착된 ArmSoM 보드와 함께 작동합니다. 표에는 보드 설명서에 식별된 커넥터가 나열되어 있습니다. 컴퓨팅 모듈의 경우 캐리어 보드용 소켓과 리본 케이블을 선택합니다.

| 보드 / 캐리어 보드 | IMX219 커넥터 |
| --- | --- |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-mipi-csi) | MIPI-CSI0(J25, 15핀) |
| CM5 + CM4 Nano B IO | CAM0 |
| [CM7S + CM7S-IO](./armsom-cm7s#312-mipi-csi) | CAM0(J25, 2레인) |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-9-mipi-csi) | CAM0(J13) 또는 CAM1(J49) |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-9-mipi-csi) | CAM0(J13) 또는 CAM1(J49) |
| [Sige6](./armsom-sige6#313-mipi-csi) | MIPI-CSI0(J12, 앞면) |
| [Sige7S](./armsom-sige7s#313-mipi-csi) | MIPI-CSI(J10, 0.5 mm 피치) |

## 4. 연결 및 사용 {#installation}

1. 보드의 전원이 꺼진 상태에서 카메라 모듈과 위에 나열된 보드의 카메라 포트 사이에 리본을 연결합니다. 금속 접점을 각 소켓의 접점에 맞춘 다음 두 걸쇠를 모두 닫습니다.
2. 보드의 전원을 켜고 카메라 설정을 엽니다. 선택 **IMX219** 연결한 포트에 대해 활성화합니다.

CM5를 CM4 Nano B IO 보드와 함께 사용할 때는 `sudo armsom-overlay`를 실행하고 IMX219의 I²C 주소에 맞는 CAM0 항목을 선택하세요. `/boot/uEnv/uEnvarmsom-cm5-cm4-nano-b-io.txt` 파일을 직접 편집할 때는 두 항목 중 하나만 활성화하세요. 아래 예시는 `0x1a`를 사용합니다.

- Raspberry Pi Camera Module 2 → `raspberrypi-camera-v2 (IMX219, CAM0, 0x10)`
- ArmSoM Camera Module 2 → `armsom-camera-m2 (IMX219, CAM0, 0x1a)`

```ini
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-raspberrypi-camera-v2-imx219-cs0-overlay.dtbo
dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-armsom-camera-m2-imx219-cs0-overlay.dtbo
```

<figure className="armsom-doc-figure" style={{maxWidth: 500}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module2-ribbon.webp')}
    srcSet={[
      useBaseUrl('/img/accessories/camera-module2-ribbon.webp') + ' 500w',
      useBaseUrl('/img/accessories/camera-module2-ribbon-1000.webp') + ' 1000w',
      useBaseUrl('/img/accessories/camera-module2-ribbon-full.webp') + ' 1086w',
    ].join(', ')}
    sizes="(max-width: 312px) calc(100vw - 2rem), 280px"
    style={{width: 280, maxHeight: 'none'}}
    loading="lazy"
    alt="The ribbon exits the lower edge of Camera Module 2 and folds back up on the right, exposing its metal contacts."
  />
  <figcaption>자유단에 노출된 은색 스트립은 리본 접점입니다.</figcaption>
</figure>

## 5. 샘플 구매 {#purchase-samples}

<PurchaseLinks product="camera-module2" />

OEM/ODM 관련 문의는 [sales@armsom.org](mailto:sales@armsom.org)로 보내 주세요.

샘플 또는 대량 주문의 경우 다음을 지정하십시오. **ArmSoM 카메라 모듈 2 (IMX219)** 판매팀이 리본 케이블을 확인할 수 있도록 보드 모델을 입력하세요.
