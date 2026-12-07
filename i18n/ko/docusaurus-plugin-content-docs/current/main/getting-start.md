---
title: "시작하기"
description: "ArmSoM 팀이 맞춤 제작한 Debian 기반 Linux 시스템, ArmSoM OS를 만나보세요. 이미지 플래싱, 최초 부팅, 네트워킹, 시스템 구성 및 애플리케이션 개발을 시작하세요."
image: /img/armsom-social-card.png
slug: /getting-start
toc_max_heading_level: 2
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 시작하기 {#getting-started}

**ArmSoM 운영체제** Debian 기반 운영 체제는 ArmSoM 팀이 단일 보드 컴퓨터 및 시스템 온 모듈을 위해 맞춤화하고 유지 관리합니다. 이는 보드별 드라이버, 멀티미디어 구성 요소 및 다음과 같은 도구를 통합합니다. [armsom 오버레이](./Getting%20Started/14.overlay.md) 그리고 [ArmSoM 카메라 애플리케이션](./Advanced%20Manual/2.armsom-camera.md) 주변 장치 구성 및 애플리케이션 개발을 단순화합니다.

제품의 사용 가능한 이미지에 따라 GNOME, XFCE 데스크탑 또는 서버 에디션을 선택하고 학습, 임베디드 개발, 멀티미디어 애플리케이션 및 서비스 배포를 위해 APT가 포함된 소프트웨어를 설치하세요. 개발자는 오픈 소스를 사용하여 커널, 장치 트리 및 루트 파일 시스템을 사용자 정의할 수도 있습니다. [armsom-sdk](https://github.com/ArmSoM/manifests).

<figure style={{maxWidth: '860px', margin: '1.5rem auto'}}>
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="ArmSoM OS Debian 12 XFCE desktop running on CM7S" width="1920" height="1080" style={{width: '100%', height: 'auto', borderRadius: '12px'}} />
  <figcaption className="armsom-image-caption">ArmSoM OS 데스크탑: Debian 12 · XFCE</figcaption>
</figure>

첫 번째 설정의 경우 제품 설명서에서 일치하는 이미지를 선택한 다음 아래의 "준비 및 첫 부팅"에 따라 플래시하고 로그인합니다. 필요에 따라 연결, 유지 관리 및 개발 가이드를 참조하세요.

## 1. 준비 및 첫 부팅 {#1-preparation-and-first-boot}

<CategoryDocCards section="getting-start" group="setup" />

## 2. 연결 및 파일 전송 {#2-connection-and-file-transfer}

<CategoryDocCards section="getting-start" group="connection" />

## 3. 시스템 구성 및 업데이트 {#3-system-configuration-and-updates}

<CategoryDocCards section="getting-start" group="system" />

## 4. 개발 및 시리즈 가이드 {#4-development-and-series-guides}

<CategoryDocCards section="getting-start" group="development" />
