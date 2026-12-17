---
description: "Sony IMX219를 사용하는 8 메가픽셀 ArmSoM 카메라 모듈 2에 대한 사양, 지원 보드, CSI 커넥터 위치 및 리본 케이블 설치."
keywords: [ArmSoM, IMX219, camera module, MIPI CSI-2]
image: /img/accessories/camera-module2-views.webp
sidebar_label: "카메라 모듈 2"
slug: /armsom-camera-module2
sidebar_position: 15.5
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM 카메라 모듈 2 {#armsom-camera-module-2}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">제품소개</a><a href="#specifications">사양</a><a href="#compatibility">호환 보드</a><a href="#installation">연결 및 사용</a><a href="#rk3576-imx219">촬영 모드</a><a href="#purchase-samples">샘플 구매</a></nav>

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

보드와 캐리어 보드에 맞는 커넥터를 고르세요. 모듈의 실제 I²C 주소와 일치하는 SDK의 IMX219 오버레이를 선택하세요.

| 보드 / 캐리어 보드 | IMX219 커넥터 | I²C |
| --- | --- | --- |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-mipi-csi) | J25(CAM0, 15핀) | `0x10` / `0x1a` |
| [CM5 + CM4 Nano B IO](#cm5-cm4-nano-b-io) | CAM0 | `0x10` / `0x1a` |
| [CM7S + CM7S-IO](./armsom-cm7s#312-mipi-csi) | J25 · CAM0(2차선) | `0x10` / `0x1a` |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-9-mipi-csi) | CAM0(J13) 또는 CAM1(J49) | `0x10` / `0x1a` |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-9-mipi-csi) | CAM0(J13) 또는 CAM1(J49) | `0x10` / `0x1a` |
| [Sige6](./armsom-sige6#313-mipi-csi) | 보드 전면의 MIPI-CSI0 | — |
| [Sige7S](./armsom-sige7s#313-mipi-csi) | J10(MIPI-CSI, 0.5 mm 피치) | `0x10` / `0x1a` |

<details id="cm5-cm4-nano-b-io">
<summary>CM5 + CM4 Nano B IO · CAM0</summary>

두 오버레이는 기본적으로 비활성화되어 있습니다. 모듈의 I²C 주소에 맞는 줄에서만 앞의 `#`을 지우고 파일을 저장한 후 재부팅하세요.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm5-cm4-nano-b-io.txt
```

```ini
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-camera-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-armsom-cam-m2-imx219-cs0-overlay.dtbo
```

</details>

## 4. 연결 및 사용 {#installation}

1. 보드의 전원이 꺼진 상태에서 카메라 모듈과 위에 나열된 보드의 카메라 포트 사이에 리본을 연결합니다. 금속 접점을 각 소켓의 접점에 맞춘 다음 두 걸쇠를 모두 닫습니다.
2. 전원을 켜고 위 표에서 해당 보드의 MIPI-CSI 안내를 여세요. Rockchip 보드는 포트당 알맞은 오버레이 하나만 활성화한 뒤 저장하고 재부팅하세요.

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

### RK3576 / RK3588 / RK3588S · 촬영 모드 {#rk3576-imx219}

CM5, AIM5, CM7S, AIM7, SiGE7S에서 `armsom-camera-mode`를 포함한 Debian 12 및 Ubuntu 22.04의 데스크톱과 Server 버전 모두 모드를 전환할 수 있습니다. 기본 모드에서는 바로 촬영할 수 있습니다. 전환하기 전에 모든 카메라의 미리보기와 녹화를 중지하세요.

| 해상도 및 프레임 속도 | 화각 | 카메라 한 대의 전환 명령 |
| --- | --- | --- |
| **3280×2464 @ 15 fps** (기본값) | 전체 | `sudo armsom-camera-mode 3280x2464` |
| 1640×1232 @ 30 fps | 전체 | `sudo armsom-camera-mode 1640x1232` |
| 1920×1080 @ 30 fps | 중앙 크롭 | `sudo armsom-camera-mode 1920x1080` |
| 640×480 @ 30 fps | 중앙 크롭 | `sudo armsom-camera-mode 640x480` |

AIM5 또는 AIM7에서 IMX219 두 대를 사용할 때는 `sudo armsom-camera-mode --all 1640x1232`와 같이 두 대의 모드를 함께 바꾸세요.

**현재 모드와 ISP 출력 노드 확인**

```bash
armsom-camera-mode --camera imx219 status
```

사진 촬영, 녹화, 데스크톱 미리보기 예시는 [CM5](/armsom-cm5#cm5-io-csi-imx219) · [AIM5](/armsom-aim5#aim-io-csi-imx219) · [CM7S](/armsom-cm7s#cm7s-io-csi-imx219) · [AIM7](/armsom-aim7#aim-io-csi-imx219) · [SiGE7S](/armsom-sige7s#sige7s-csi-imx219) 문서를 참고하세요. Debian 12 데스크톱에서는 [카메라 앱](/advanced-manual/armsom-camera#prepare)에서도 모드를 선택할 수 있습니다.

## 5. 샘플 구매 {#purchase-samples}

샘플 또는 대량 주문의 경우 다음을 지정하십시오. **ArmSoM 카메라 모듈 2 (IMX219)** 판매팀이 리본 케이블을 확인할 수 있도록 보드 모델을 입력하세요. [ArmSoM 영업팀에 문의하세요](mailto:sales@armsom.org)
