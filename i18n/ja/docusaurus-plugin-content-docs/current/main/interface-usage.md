---
title: "周辺機器とインターフェース"
description: "拡張ピン、通信バス、マルチメディア インターフェイス、ストレージを介してボード周辺機器を接続して使用します。ボードで使用できるインターフェイスとピンの割り当てについては、製品ドキュメントを確認してください。"
image: /img/armsom-social-card.png
slug: /interface-usage
toc_max_heading_level: 2
directory:
  1_40pin: {label: "40 ピンヘッダー", summary: "ボード別にピンの機能を確認"}
  gpio: {label: "GPIO", summary: "ピン番号の計算と信号レベルの制御"}
  I2c: {label: "I²C", summary: "バスの有効化と機器の接続確認"}
  can: {label: "CAN", summary: "配線と通信テスト"}
  uart: {label: "UART", summary: "シリアルポートとボーレートの設定"}
  pwm: {label: "PWM", summary: "デューティ比とバックライトを調整"}
  spi: {label: "SPI", summary: "インターフェースの有効化とループバックテスト"}
  hp: {label: "ヘッドホン", summary: "接続して音声出力をテスト"}
  camera: {label: "カメラ", summary: "カメラの有効化とデバイスノードの確認"}
  screen: {label: "画面とタッチ", summary: "MIPI・HDMI・DP の表示を調整"}
  hdmi-in: {label: "HDMI IN", summary: "HDMI 映像入力の設定とテスト"}
  ethernet: {label: "イーサネット", summary: "疎通とリンク速度を確認"}
  pcie: {label: "PCIe", summary: "NVMe の認識と読み書きテスト"}
  sdcard: {label: "ストレージ", summary: "パーティションの作成とマウント"}
  fan: {label: "ファン", summary: "温度に応じて回転数を調整"}
  rtc: {label: "RTC", summary: "リアルタイムクロックの設定とテスト"}
  watchdog: {label: "ウォッチドッグ", summary: "タイムアウト設定と自動リセットの確認"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# 周辺機器とインターフェース {#peripherals-and-interfaces}

インターフェース別に配線、設定、テスト方法を確認できます。接続前にボードのピン配置を確認してください。

## 拡張ピンとバス {#1-expansion-pins-and-buses}

<CategoryDocCards section="interface-usage" group="buses" />

## 音声・映像・ディスプレイ {#2-audio-cameras-and-displays}

<CategoryDocCards section="interface-usage" group="multimedia" />

## ネットワークとストレージ {#3-networking-and-storage}

<CategoryDocCards section="interface-usage" group="storage" />

## ボード管理 {#4-board-management}

<CategoryDocCards section="interface-usage" group="management" />
