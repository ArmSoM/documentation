---
title: "시작하기"
description: "ArmSoM OS Debian 12와 ArmSoM OS Ubuntu 22.04 LTS를 살펴보고 이미지 기록, 첫 부팅, 네트워크 연결, 시스템 설정과 애플리케이션 개발 방법을 알아보세요."
image: /img/armsom-social-card.png
slug: /getting-start
toc_max_heading_level: 2
directory:
  cloud-disk: {label: "이미지 다운로드", summary: "보드 모델별 선택"}
  flash-img: {label: "이미지 기록", summary: "SD 또는 eMMC에 쓰기"}
  name: {label: "계정 확인", summary: "사용자 이름과 암호"}
  board-startup: {label: "부팅 및 로그인", summary: "전원을 켜고 로그인"}
  startup-network: {label: "네트워크", summary: "Wi-Fi 연결 및 고정 IP 설정"}
  vnc-connect: {label: "VNC 원격 데스크톱", summary: "보드 화면 원격 제어"}
  file-cross-trans: {label: "파일 전송", summary: "SSH 또는 NFS로 파일 전송"}
  apt-update-sourcelist: {label: "APT 저장소", summary: "패키지 목록 갱신 및 오류 해결"}
  apt-update-kernel-packet: {label: "커널 업데이트", summary: "온라인 또는 오프라인으로 커널 설치"}
  armbian-config-tool: {label: "시스템 설정", summary: "armbian-config로 설정 변경"}
  config-file_and_device-tree: {label: "장치 트리", summary: "부팅 매개변수와 장치 트리의 관계"}
  check-board-information: {label: "시스템 정보", summary: "CPU, 온도 및 저장 공간 확인"}
  overlay: {label: "오버레이", summary: "필요한 주변 장치 활성화"}
  ubuntu-rockchip: {label: "Ubuntu Rockchip", summary: "Ubuntu 펌웨어 빌드 및 기록"}
  gcc-compile: {label: "GCC", summary: "C 컴파일 및 원격 개발 설정"}
  windows-on-arm-cm5-io: {label: "Windows on Arm", summary: "CM5-IO에 Windows 11 설치"}
  sige-family-started: {label: "Sige 설명서", summary: "전원, 이미지 기록 및 인터페이스"}
  aim-family-started: {label: "AIM 설명서", summary: "전원, 이미지 기록 및 인터페이스"}
  allegro-to-altium: {label: "PCB 가져오기", summary: "Allegro 파일을 Altium Designer로 가져오기"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 시작하기 {#getting-started}

보드 모델을 확인하고 [ArmSoM 공식 이미지 및 업데이트 내역](./Getting%20Started/armsom-os.md)을 참고해 운영 체제를 선택하세요. 아래 네 단계에 따라 시스템을 설치하고 로그인하세요.

## 첫 부팅 {#1-preparation-and-first-boot}

<CategoryDocCards section="getting-start" group="setup" />

<details className="directory-os">
<summary>ArmSoM OS 및 데스크톱 환경 소개</summary>

**ArmSoM OS**는 ArmSoM이 자사 개발 보드와 시스템 온 모듈을 위해 개발하고 유지 관리하는 Linux 운영 체제입니다. 보드별 드라이버, 멀티미디어 구성 요소와 [ArmSoM 카메라](./Advanced%20Manual/2.armsom-camera.md) 등의 앱을 제공합니다. **ArmSoM OS Debian 12**와 **ArmSoM OS Ubuntu 22.04 LTS** 모두 [armsom-overlay](./Getting%20Started/14.overlay.md#menu-config)의 그래픽 메뉴에서 주변 장치를 설정할 수 있습니다.

제품별로 제공되는 이미지 중 GNOME 또는 XFCE 데스크톱 버전이나 서버 버전을 선택하세요. 학습, 임베디드 개발, 멀티미디어 처리 및 서비스 운영에 필요한 소프트웨어는 APT로 설치할 수 있습니다. 오픈 소스인 [ArmSoM Linux SDK](./build_and_deploy/armsom-sdk.md)로 커널, 장치 트리, 루트 파일 시스템도 맞춤 설정할 수 있습니다.

<figure>
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="SiGE5의 ArmSoM OS GNOME 데스크톱" width="1920" height="1080" loading="lazy" />
  <figcaption className="armsom-image-caption">ArmSoM OS Debian 12 · GNOME</figcaption>
</figure>

</details>

## 연결 및 파일 전송 {#2-connection-and-file-transfer}

<CategoryDocCards section="getting-start" group="connection" />

## 시스템 설정 및 업데이트 {#3-system-configuration-and-updates}

<CategoryDocCards section="getting-start" group="system" />

## 개발 및 시리즈 안내 {#4-development-and-series-guides}

<CategoryDocCards section="getting-start" group="development" />
