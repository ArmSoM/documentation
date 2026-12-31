---
title: Power Supply
description: "Choose an ArmSoM 5 V / 3 A or 5 V / 4 A USB-C power supply or a 12 V / 2 A DC barrel adapter. Compare the Chinese and European plugs, ratings and connector requirements."
keywords: [ArmSoM, power supply, USB-C, Type-C, DC, 5V, 12V]
image: /img/accessories/power-supply/usb-c-5v-3a-eu.webp
sidebar_label: "Power Supply"
sidebar_position: 21
slug: /power-supply
---

import PowerSupplyPhotos from '@site/src/components/PowerSupplyPhotos';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# Power Supply

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Overview</a><a href="#photos">Product photos</a><a href="#selection">Choosing a supply</a><a href="#connection">Connection</a><a href="#purchase">Purchase Samples</a></nav>

## 1. Overview {#product-introduction}

ArmSoM offers two **5 V USB-C** power supplies and one **12 V DC barrel** adapter. All three have a fixed output cable. Choose the connector and rating for your board first, then select the wall plug for your outlet.

| Board connector | DC output | Rated power | Max. AC input current |
| --- | --- | --- | --- |
| [USB-C](#usb-c-3a) | 5 V / 3 A | 15 W | 0.5 A |
| [USB-C](#usb-c-4a) | 5 V / 4 A | 20 W | 0.8 A |
| [DC barrel](#dc-12v) | 12 V / 2 A | 24 W | 0.8 A |

All three accept **100–240 V AC, 50/60 Hz**. The Chinese plug has two flat pins and the European plug has two round pins. Both versions of each model have the same output rating.

## 2. Product photos {#photos}

### 2.1 USB-C · 5 V / 3 A {#usb-c-3a}

<PowerSupplyPhotos model="usb-c-5v-3a" cn="Chinese plug" eu="European plug" />

### 2.2 USB-C · 5 V / 4 A {#usb-c-4a}

<PowerSupplyPhotos model="usb-c-5v-4a" cn="Chinese plug" eu="European plug" />

These figures are reference values for the models shown. Check the actual adapter if space is tight.

- **Chinese plug** — approximately 77 × 45 × 33 mm and 112 g.
- **European plug** — approximately 76 × 44 × 32 mm and 125 g. The output cable is about 1.2 m long and 3.5 mm in diameter.

### 2.3 DC barrel · 12 V / 2 A {#dc-12v}

<PowerSupplyPhotos model="dc-12v-2a" cn="Chinese plug" eu="European plug" />

## 3. Choosing a supply {#selection}

| Power input | Power options | Compatible products |
| --- | --- | --- |
| USB-C | [5 V / 3 A](#usb-c-3a)<br/>[5 V / 4 A](#usb-c-4a) | [Sige1](/armsom-sige1), [Sige3](/armsom-sige3), [Sige5](/armsom-sige5), [Sige6](/armsom-sige6), [Sige7](/armsom-sige7), [Sige7S](/armsom-sige7s), [CM1](/armsom-cm1), [Forge1](/armsom-forge1), [P2pro](/armsom-p2pro) |
| DC barrel jack | [12 V / 2 A](#dc-12v) | [CM1-IO](/armsom-cm1#cm1-io-hardware-interface), [CM5-IO](/armsom-cm5#cm5-io), [CM7S-IO](/armsom-cm7s#cm7s-io-introduction), [AIM-IO](/armsom-aim7#aim-io), [W3](/armsom-w3), [Forge1](/armsom-forge1), [KVM](/armsom-kvm) |

## 4. Connection {#connection}

1. With power disconnected, locate the power input in the board manual. On [Sige6](/armsom-sige6), use the USB-C port marked `PWR IN`.
2. Check the adapter's `OUTPUT` rating, connect the cable to the board, then plug the adapter into the wall outlet.
3. If the board restarts when you connect peripherals, disconnect nonessential devices and check the combined current requirement against the power supply rating.

## 5. Purchase Samples {#purchase}

<PurchaseLinks product="power-supply" />

For OEM/ODM inquiries, contact [sales@armsom.org](mailto:sales@armsom.org).

For bulk orders or to check connector compatibility, include the board or carrier model, output rating, wall plug type and quantity in your email.
