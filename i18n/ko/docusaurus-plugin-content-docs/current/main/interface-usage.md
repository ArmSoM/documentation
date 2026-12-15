---
title: "주변기기 및 인터페이스"
description: "확장 핀, 통신 버스, 멀티미디어 인터페이스 및 스토리지를 통해 보드 주변 장치를 연결하고 사용합니다. 보드에서 사용할 수 있는 인터페이스와 핀 할당에 대해서는 제품 설명서를 확인하세요."
image: /img/armsom-social-card.png
slug: /interface-usage
toc_max_heading_level: 2
directory:
  1_40pin: {label: "40핀 헤더", summary: "보드별 핀 기능 확인"}
  gpio: {label: "GPIO", summary: "핀 번호 계산 및 신호 레벨 제어"}
  I2c: {label: "I²C", summary: "버스 활성화 및 장치 연결 문제 해결"}
  can: {label: "CAN", summary: "배선 및 버스 통신 테스트"}
  uart: {label: "UART", summary: "직렬 포트 및 전송 속도 설정"}
  pwm: {label: "PWM", summary: "듀티 사이클 및 백라이트 조절"}
  spi: {label: "SPI", summary: "인터페이스 활성화 및 루프백 테스트"}
  hp: {label: "헤드폰", summary: "헤드폰 연결 및 오디오 출력 테스트"}
  camera: {label: "카메라", summary: "카메라 활성화 및 장치 노드 확인"}
  screen: {label: "화면 및 터치", summary: "MIPI, HDMI, DP 출력 확인"}
  hdmi-in: {label: "HDMI IN", summary: "HDMI 영상 입력 설정 및 테스트"}
  ethernet: {label: "이더넷", summary: "네트워크 연결 및 포트 속도 테스트"}
  pcie: {label: "PCIe", summary: "NVMe 인식 및 읽기·쓰기 테스트"}
  sdcard: {label: "저장 장치", summary: "파티션 생성 및 마운트"}
  fan: {label: "팬", summary: "온도에 따라 회전 속도 조절"}
  rtc: {label: "RTC", summary: "실시간 시계 설정 및 테스트"}
  watchdog: {label: "워치독", summary: "제한 시간 설정 및 자동 재설정 확인"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# 주변기기 및 인터페이스 {#peripherals-and-interfaces}

인터페이스별 배선, 설정 및 테스트 방법을 확인하세요. 연결하기 전에 보드의 핀 배치를 확인하세요.

## 확장 핀 및 버스 {#1-expansion-pins-and-buses}

<CategoryDocCards section="interface-usage" group="buses" />

## 오디오, 영상 및 디스플레이 {#2-audio-cameras-and-displays}

<CategoryDocCards section="interface-usage" group="multimedia" />

## 네트워크 및 저장 장치 {#3-networking-and-storage}

<CategoryDocCards section="interface-usage" group="storage" />

## 보드 관리 {#4-board-management}

<CategoryDocCards section="interface-usage" group="management" />
