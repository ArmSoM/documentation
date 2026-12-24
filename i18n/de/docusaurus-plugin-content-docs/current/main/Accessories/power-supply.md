---
title: "Netzteil"
description: "Vergleichen Sie die ArmSoM-Netzteile für USB-C (5 V / 3 A oder 5 V / 4 A) und DC-Hohlstecker (12 V / 2 A). So wählen Sie den passenden Anschluss und Netzstecker."
keywords: [ArmSoM, Netzteil, USB-C, Type-C, DC, 5V, 12V]
image: /img/accessories/power-supply/usb-c-5v-3a-eu.webp
sidebar_label: "Netzteil"
sidebar_position: 21
slug: /power-supply
---

import PowerSupplyPhotos from '@site/src/components/PowerSupplyPhotos';

# Netzteil

<nav className="armsom-doc-shortcuts" aria-label="Abschnittsnavigation"><a href="#product-introduction">Überblick</a><a href="#photos">Produktfotos</a><a href="#selection">Auswahl</a><a href="#connection">Anschluss</a><a href="#purchase">Bestellung</a></nav>

## 1. Überblick {#product-introduction}

ArmSoM bietet zwei Netzteile mit **USB-C-Stecker für 5 V** und ein Netzteil mit **DC-Hohlstecker für 12 V** an. Bei allen drei Modellen ist das Ausgangskabel fest angeschlossen. Wählen Sie zuerst den passenden Anschluss und die erforderlichen Ausgangswerte für Ihr Board. Wählen Sie dann den Netzstecker für Ihre Steckdose.

| Anschluss am Board | Gleichstromausgang | Nennleistung | Max. Eingangsstrom (AC) |
| --- | --- | --- | --- |
| [USB-C](#usb-c-3a) | 5 V / 3 A | 15 W | 0,5 A |
| [USB-C](#usb-c-4a) | 5 V / 4 A | 20 W | 0,8 A |
| [DC-Hohlbuchse](#dc-12v) | 12 V / 2 A | 24 W | 0,8 A |

Alle drei Modelle sind für **100–240 V Wechselspannung bei 50/60 Hz** ausgelegt. Der chinesische Netzstecker hat zwei flache Stifte, der europäische zwei runde. Die Ausgangswerte beider Steckervarianten sind beim jeweiligen Modell identisch.

## 2. Produktfotos {#photos}

### 2.1 USB-C · 5 V / 3 A {#usb-c-3a}

<PowerSupplyPhotos model="usb-c-5v-3a" cn="Chinesischer Netzstecker" eu="Europäischer Netzstecker" />

### 2.2 USB-C · 5 V / 4 A {#usb-c-4a}

<PowerSupplyPhotos model="usb-c-5v-4a" cn="Chinesischer Netzstecker" eu="Europäischer Netzstecker" />

Die Angaben sind Richtwerte für die abgebildeten Modelle. Bei wenig Platz prüfen Sie die Maße am Gerät.

- **Chinesischer Netzstecker** – ca. 77 × 45 × 33 mm und 112 g.
- **Europäischer Netzstecker** – ca. 76 × 44 × 32 mm und 125 g. Das Ausgangskabel ist ca. 1,2 m lang und hat einen Durchmesser von ca. 3,5 mm.

### 2.3 DC-Hohlstecker · 12 V / 2 A {#dc-12v}

<PowerSupplyPhotos model="dc-12v-2a" cn="Chinesischer Netzstecker" eu="Europäischer Netzstecker" />

## 3. Auswahl {#selection}

- **USB-C mit 5 V.** Für [Sige6](/armsom-sige6) und [Sige7S](/armsom-sige7s) sind 5 V / 3 A angegeben. Bei Boards mit fester Eingangsspannung von 5 V bietet das 4-A-Modell zusätzlich 1 A Reserve für Peripheriegeräte. Wie viel Strom tatsächlich fließt, hängt vom Bedarf des Boards ab.
- **DC-Hohlstecker mit 12 V.** Der Pluspol liegt innen, der Minuspol außen. Prüfen Sie anhand des Board-Handbuchs den Außen- und Innendurchmesser des Steckers sowie die Polarität. Für das [CM1-IO V1.1](/armsom-cm1) sind beispielsweise 12 V / 2 A, ein Stecker mit 5,5 mm Außendurchmesser und eine Buchse mit 2,0 mm dickem Mittelstift angegeben. Prüfen Sie vor der Bestellung, ob der Stecker passt.

:::warning Anforderungen an die Stromversorgung prüfen
Manche USB-C-Eingänge setzen USB Power Delivery (PD) voraus. Das [W3](/armsom-w3) benötigt beispielsweise über PD 9 V, 12 V oder 15 V bei jeweils 2 A oder über die DC-Buchse 12 V / 2,5 A. Keines der drei hier gezeigten Netzteile erfüllt diese Anforderungen.
:::

## 4. Anschluss {#connection}

1. Lassen Sie das Board zunächst vom Stromnetz getrennt. Ermitteln Sie anhand des Handbuchs den richtigen Stromeingang. Verwenden Sie beim [Sige6](/armsom-sige6) den mit `PWR IN` gekennzeichneten USB-C-Anschluss.
2. Prüfen Sie die Angaben unter `OUTPUT` auf dem Netzteil. Schließen Sie das Kabel an das Board an und stecken Sie dann das Netzteil in die Steckdose.
3. Falls das Board beim Anschließen von Peripheriegeräten neu startet, trennen Sie alle nicht benötigten Geräte. Vergleichen Sie den Gesamtstrombedarf mit dem maximalen Ausgangsstrom des Netzteils.

## 5. Bestellung {#purchase}

Für Muster, größere Bestellungen oder Fragen zur Passform des Steckers schreiben Sie an [sales@armsom.org](mailto:sales@armsom.org). Geben Sie das Modell des Boards oder der Trägerplatine, die gewünschte Ausgangsspannung und Stromstärke, den Netzsteckertyp und die Stückzahl an.
