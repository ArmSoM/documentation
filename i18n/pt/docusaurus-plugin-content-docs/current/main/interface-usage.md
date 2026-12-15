---
title: "Periféricos e Interfaces"
description: "Conecte e utilize periféricos da placa através de pinos de expansão, barramentos de comunicação, interfaces multimídia e armazenamento. Verifique a documentação do produto para as interfaces e atribuições de pinos disponíveis em sua placa."
image: /img/armsom-social-card.png
slug: /interface-usage
toc_max_heading_level: 2
directory:
  1_40pin: {label: "Conector de 40 pinos", summary: "Consultar a função de cada pino"}
  gpio: {label: "GPIO", summary: "Calcular a numeração e controlar os níveis lógicos"}
  I2c: {label: "I²C", summary: "Ativar o barramento e verificar a conexão"}
  can: {label: "CAN", summary: "Conectar o barramento e testar a comunicação"}
  uart: {label: "UART", summary: "Configurar a porta serial e a taxa de transmissão"}
  pwm: {label: "PWM", summary: "Ajustar o ciclo de trabalho e a luz de fundo"}
  spi: {label: "SPI", summary: "Ativar SPI e testar o loopback"}
  hp: {label: "Fones de ouvido", summary: "Conectar e testar a saída de áudio"}
  camera: {label: "Câmera", summary: "Ativar a câmera e verificar os nós do dispositivo"}
  screen: {label: "Tela e toque", summary: "Testar telas MIPI, HDMI e DP"}
  hdmi-in: {label: "HDMI IN", summary: "Configurar e testar a entrada HDMI"}
  ethernet: {label: "Ethernet", summary: "Testar a conexão e a velocidade da porta"}
  pcie: {label: "PCIe", summary: "Detectar unidades NVMe e testar leitura e gravação"}
  sdcard: {label: "Armazenamento", summary: "Particionar e montar unidades"}
  fan: {label: "Ventoinha", summary: "Ajustar a velocidade conforme a temperatura"}
  rtc: {label: "RTC", summary: "Configurar e testar o relógio de tempo real"}
  watchdog: {label: "Watchdog", summary: "Definir o tempo limite e testar a reinicialização"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# Periféricos e Interfaces {#peripherals-and-interfaces}

Consulte a ligação, a configuração e os testes de cada interface. Confira a pinagem da placa antes de conectar os dispositivos.

## Pinos de expansão e barramentos {#1-expansion-pins-and-buses}

<CategoryDocCards section="interface-usage" group="buses" />

## Áudio, vídeo e telas {#2-audio-cameras-and-displays}

<CategoryDocCards section="interface-usage" group="multimedia" />

## Rede e armazenamento {#3-networking-and-storage}

<CategoryDocCards section="interface-usage" group="storage" />

## Gerenciamento da placa {#4-board-management}

<CategoryDocCards section="interface-usage" group="management" />
