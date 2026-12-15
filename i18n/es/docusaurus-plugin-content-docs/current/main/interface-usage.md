---
title: "Periféricos e interfaces"
description: "Conecte y utilice periféricos de la placa a través de pines de expansión, buses de comunicación, interfaces multimedia y almacenamiento. Consulte la documentación del producto para conocer las interfaces y asignaciones de pines disponibles en su placa."
image: /img/armsom-social-card.png
slug: /interface-usage
toc_max_heading_level: 2
directory:
  1_40pin: {label: "Conector de 40 pines", summary: "Consultar las funciones de cada pin"}
  gpio: {label: "GPIO", summary: "Calcular números de pin y controlar niveles"}
  I2c: {label: "I²C", summary: "Activar el bus y comprobar la conexión"}
  can: {label: "CAN", summary: "Cablear el bus y probar la comunicación"}
  uart: {label: "UART", summary: "Configurar el puerto serie y la velocidad"}
  pwm: {label: "PWM", summary: "Ajustar el ciclo de trabajo y la retroiluminación"}
  spi: {label: "SPI", summary: "Activar SPI y probar el bucle local"}
  hp: {label: "Auriculares", summary: "Conectar y probar la salida de audio"}
  camera: {label: "Cámara", summary: "Activar la cámara y verificar los nodos de dispositivo"}
  screen: {label: "Pantalla y táctil", summary: "Probar pantallas MIPI, HDMI y DP"}
  hdmi-in: {label: "HDMI IN", summary: "Configurar y probar la entrada HDMI"}
  ethernet: {label: "Ethernet", summary: "Probar la conexión y la velocidad del puerto"}
  pcie: {label: "PCIe", summary: "Detectar discos NVMe y probar lectura y escritura"}
  sdcard: {label: "Almacenamiento", summary: "Particionar y montar unidades"}
  fan: {label: "Ventilador", summary: "Ajustar la velocidad según la temperatura"}
  rtc: {label: "RTC", summary: "Configurar y probar el reloj en tiempo real"}
  watchdog: {label: "Watchdog", summary: "Configurar el tiempo de espera y el reinicio"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# Periféricos e interfaces {#peripherals-and-interfaces}

Busca instrucciones de cableado, configuración y pruebas por interfaz. Comprueba los pines de tu placa antes de conectar dispositivos.

## Pines de expansión y buses {#1-expansion-pins-and-buses}

<CategoryDocCards section="interface-usage" group="buses" />

## Audio, vídeo y pantallas {#2-audio-cameras-and-displays}

<CategoryDocCards section="interface-usage" group="multimedia" />

## Red y almacenamiento {#3-networking-and-storage}

<CategoryDocCards section="interface-usage" group="storage" />

## Gestión de la placa {#4-board-management}

<CategoryDocCards section="interface-usage" group="management" />
