---
title: "Peripheriegeräte und Schnittstellen"
description: "Verbinden und nutzen Sie Platinenperipheriegeräte über Erweiterungspins, Kommunikationsbusse, Multimedia-Schnittstellen und Speicher. Sehen Sie in der Produktdokumentation nach, welche Schnittstellen und Pinbelegungen auf Ihrem Board verfügbar sind."
image: /img/armsom-social-card.png
slug: /interface-usage
toc_max_heading_level: 2
directory:
  1_40pin: {label: "40-polige Stiftleiste", summary: "Pinbelegung je Modell prüfen"}
  gpio: {label: "GPIO", summary: "Pin-Nummern berechnen und Pegel setzen"}
  I2c: {label: "I²C", summary: "Bus aktivieren und Geräteverbindungen prüfen"}
  can: {label: "CAN", summary: "Bus anschließen und Kommunikation testen"}
  uart: {label: "UART", summary: "Seriellen Port und Baudrate einstellen"}
  pwm: {label: "PWM", summary: "Tastgrad und Hintergrundbeleuchtung regeln"}
  spi: {label: "SPI", summary: "SPI aktivieren und Loopback testen"}
  hp: {label: "Kopfhörer", summary: "Kopfhörer anschließen und Audioausgabe testen"}
  camera: {label: "Kamera", summary: "Kamera aktivieren und Geräteknoten prüfen"}
  screen: {label: "Display und Touch", summary: "MIPI-, HDMI- und DP-Ausgabe testen"}
  hdmi-in: {label: "HDMI IN", summary: "HDMI-Eingang einrichten und testen"}
  ethernet: {label: "Ethernet", summary: "Verbindung und Geschwindigkeit testen"}
  pcie: {label: "PCIe", summary: "NVMe-Laufwerke erkennen und Lese- und Schreibtests ausführen"}
  sdcard: {label: "Datenträger", summary: "Laufwerke partitionieren und einhängen"}
  fan: {label: "Lüfter", summary: "Drehzahl nach Temperatur regeln"}
  rtc: {label: "RTC", summary: "Echtzeituhr einrichten und testen"}
  watchdog: {label: "Watchdog", summary: "Zeitlimit setzen und Neustart testen"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# Peripheriegeräte und Schnittstellen {#peripherals-and-interfaces}

Hier finden Sie Anschluss, Konfiguration und Tests nach Schnittstelle. Prüfen Sie vorher die Pinbelegung Ihres Boards.

## Erweiterungspins und Busse {#1-expansion-pins-and-buses}

<CategoryDocCards section="interface-usage" group="buses" />

## Audio, Video und Displays {#2-audio-cameras-and-displays}

<CategoryDocCards section="interface-usage" group="multimedia" />

## Netzwerk und Speicher {#3-networking-and-storage}

<CategoryDocCards section="interface-usage" group="storage" />

## Board-Verwaltung {#4-board-management}

<CategoryDocCards section="interface-usage" group="management" />
