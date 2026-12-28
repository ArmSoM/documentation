---
description: "ArmSoM OS Debian 12와 Ubuntu 22.04 LTS의 공식 이미지를 보드에 맞게 선택하고, 주변 장치와 카메라 설정 방법, 출시 계획, 버전별 업데이트 내역을 확인하세요."
keywords: [ArmSoM OS, 공식 이미지, 업데이트 내역, Debian 12, Ubuntu 22.04 LTS, armsom-overlay, armsom-camera]
image: /img/armsom-social-card.png
sidebar_label: "공식 이미지 및 업데이트 내역"
sidebar_position: 1
slug: /getting-start/armsom-os
toc_max_heading_level: 3
---

import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM 공식 이미지 및 업데이트 내역

ArmSoM 공식 이미지는 보드 모델별로 미리 빌드한 시스템 이미지입니다. 사용 중인 모델에 맞는 이미지를 다운로드해 저장 장치에 기록하면 시스템을 부팅하고 주변 장치를 설정해 애플리케이션 개발을 시작할 수 있습니다. ArmSoM은 **2026년 12월**에 1세대 ArmSoM OS 이미지를 출시할 예정이며, 이후 업데이트 내역도 이 페이지에 게시합니다.

<nav className="armsom-doc-shortcuts" aria-label="공식 이미지 바로가기"><a href="#choose">이미지 선택 및 다운로드</a><a href="#tools">주변 장치와 카메라</a><a href="#schedule">출시 계획</a><a href="#changelog">업데이트 내역</a></nav>

## ArmSoM OS 소개 {#armsom-os}

**ArmSoM OS**는 ArmSoM 개발 보드와 시스템 온 모듈에 맞게 설계한 Linux 운영 체제입니다. 보드별 드라이버와 멀티미디어 구성 요소, 자주 사용하는 도구를 제공합니다. ArmSoM 팀은 주로 [ArmSoM Linux SDK](../build_and_deploy/armsom-sdk.md)를 사용해 공식 이미지를 빌드하고 배포합니다.

현재 **Debian 12**와 **Ubuntu 22.04 LTS**를 중심으로 지원합니다. 두 버전 모두 `armsom-overlay`의 그래픽 설정 메뉴에서 주변 장치를 설정할 수 있습니다. 앞으로 **Debian 13**과 **Ubuntu 24.04 LTS**도 지원할 계획입니다.

<figure className="armsom-doc-figure">
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="SiGE5에서 실행 중인 ArmSoM OS Debian 12의 GNOME 데스크톱" width="1920" height="1080" style={{height: 'auto'}} />
  <figcaption>ArmSoM OS Debian 12 · GNOME 데스크톱 · SiGE5</figcaption>
</figure>

### 이미지 선택 및 다운로드 {#choose}

[제품 문서](../products.md)에서 보드 모델을 선택한 다음 ‘자원 → 공식 이미지’로 이동하세요. 시스템 온 모듈을 사용한다면 함께 사용하는 캐리어 보드 모델도 확인하세요. 프로젝트에 필요한 패키지에 맞춰 운영 체제를 선택한 후 파일 이름에 포함된 배포판 코드명으로 버전을 확인할 수 있습니다.

| 운영 체제 | 배포판 코드명 | armsom-overlay |
| --- | :---: | :---: |
| **ArmSoM OS Debian 12** | `bookworm` | 메뉴 방식 설정 지원 |
| **ArmSoM OS Ubuntu 22.04 LTS** | `jammy` | 메뉴 방식 설정 지원 |

- **데스크톱 버전**(GNOME / XFCE)은 모니터를 연결해 그래픽 애플리케이션을 사용할 때 적합합니다. Cheese나 guvcview에서 카메라 촬영 모드를 전환하려면 ArmSoM OS Debian 12 데스크톱 버전을 선택하세요.
- **명령줄 버전**(Server / CLI)은 SSH를 통한 장치 관리, 백그라운드 서비스 운영, 카메라 데이터 수집에 적합합니다.

보드별로 제공되는 운영 체제와 데스크톱 환경은 [제품별 다운로드 폴더](./1.cloud-disk.md#doc-section-1)에서 확인하세요. 다운로드가 끝나면 [이미지 파일 이름](./1.cloud-disk.md#doc-section-4)을 확인하고 [시스템 이미지 기록](./2.flash-img.md) 및 [첫 로그인](./4.board-startup.md) 안내를 따르세요.

### 주변 장치 설정 및 카메라 앱 {#tools}

데스크톱 터미널, SSH 세션 또는 시리얼 터미널에서 `sudo armsom-overlay`를 실행하면 설정 메뉴가 열립니다. 서버 버전에서도 사용할 수 있습니다. 선택할 수 있는 인터페이스와 주변 장치는 보드 모델에 따라 다릅니다.

<div className="cards">
  <Link className="card card-link" to="/advanced-manual/overlay#menu-config">
    <img src={useBaseUrl('/img/getting-started/armsom-overlay-menu.webp')} alt="CM5의 armsom-overlay 주변 장치 설정 메뉴" width="1575" height="836" loading="lazy" style={{width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'contain', borderRadius: '6px'}} />
    <strong style={{margin: '0.75rem 0 0.35rem'}}>armsom-overlay · 주변 장치 설정</strong>
    <p>터미널 메뉴에서 카메라, 디스플레이 또는 40핀 헤더의 기능을 선택하세요. 설정을 저장하고 재부팅하면 적용됩니다.</p>
    <span className="preview-text-link">주변 장치 설정 방법 보기 →</span>
  </Link>
  <Link className="card card-link" to="/advanced-manual/armsom-camera">
    <img src={useBaseUrl('/img/advanced_manual/armsom-camera/cheese-fullscreen.webp')} alt="CM7S의 Debian 12 데스크톱에서 Cheese로 카메라 영상을 미리 보는 화면" width="1152" height="632" loading="lazy" style={{width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'contain', borderRadius: '6px'}} />
    <strong style={{margin: '0.75rem 0 0.35rem'}}>armsom-camera · 카메라 앱</strong>
    <p>명령줄에서 카메라와 촬영 모드를 선택하고 사진이나 동영상을 촬영할 수 있습니다. 위 화면은 Debian 12 데스크톱의 Cheese 미리보기입니다.</p>
    <span className="preview-text-link">카메라 사용 방법 보기 →</span>
  </Link>
</div>

예를 들어 MIPI 카메라를 사용하려면 메뉴에서 연결한 인터페이스와 카메라 모듈을 선택한 후 설정을 저장하고 재부팅하세요. 카메라 구성 요소가 설치된 RK3576, RK3588, RK3588S 보드에서는 [`armsom-camera list`](../Advanced%20Manual/2.armsom-camera.md#server-list)를 실행해 인식된 카메라와 지원 해상도, 프레임 속도를 확인할 수 있습니다.

## 이미지 출시 계획 {#schedule}

ArmSoM은 **2026년 12월**부터 공식 이미지를 세대별로 출시할 계획입니다. 업데이트할 때마다 지원 보드, 새 기능, 수정 사항, 알려진 문제와 업그레이드 방법을 이 페이지에 최신순으로 게시합니다.

- **주 버전**은 연 1회 출시할 예정입니다. 1세대는 **V1.0**부터, 2세대는 **V2.0**부터 시작합니다.
- **부 버전**은 지원 하드웨어 추가, 도구 개선, 버그 수정이 필요할 때 **V1.1**, **V1.2** 등의 버전으로 연중 배포합니다.

이미지 버전과 Linux 배포판 버전은 별도로 관리합니다. 예를 들어 ArmSoM OS Debian 12와 ArmSoM OS Ubuntu 22.04 LTS의 1세대 최초 이미지는 모두 **V1.0**으로 표기합니다.

## 이미지 업데이트 내역 {#changelog}

### V1.0 · 1세대 공식 이미지 {#v1-0}

**2026년 12월 출시 예정**

| 항목 | 첫 버전 출시 계획 |
| --- | --- |
| 기반 운영 체제 | ArmSoM OS Debian 12, ArmSoM OS Ubuntu 22.04 LTS |
| 주변 장치 설정 | [armsom-overlay](./14.overlay.md#menu-config)를 기본으로 제공합니다. 부팅 설정 파일을 직접 편집하지 않고도 데스크톱 터미널, SSH 또는 시리얼 터미널에서 주변 장치를 설정할 수 있습니다. |
| 카메라 앱 | [armsom-camera](../Advanced%20Manual/2.armsom-camera.md#server-cli)를 기본으로 제공합니다. 모니터를 연결하지 않고도 사진과 동영상을 촬영할 수 있습니다. |
| 개발 및 맞춤 설정 | [ArmSoM Linux SDK](../build_and_deploy/armsom-sdk.md)로 커널, 장치 트리, 루트 파일 시스템을 맞춤 설정할 수 있습니다. |

정식 출시 시 지원 보드와 보드별 커널 버전, 업그레이드 방법을 게시합니다. 지금 시스템을 설치하려면 [ArmSoM Google 드라이브](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56?usp=drive_link)에서 사용 중인 모델에 맞는 기존 이미지를 다운로드하세요.
