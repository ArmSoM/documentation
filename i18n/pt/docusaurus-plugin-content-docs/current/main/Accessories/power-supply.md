---
title: "Fonte de alimentação"
description: "Compare as fontes de alimentação ArmSoM USB-C de 5 V / 3 A e 5 V / 4 A com o modelo de conector cilíndrico de 12 V / 2 A. Escolha o conector e o plugue adequados."
keywords: [ArmSoM, fonte de alimentação, USB-C, Type-C, DC, 5V, 12V]
image: /img/accessories/power-supply/usb-c-5v-3a-eu.webp
sidebar_label: "Fonte de alimentação"
sidebar_position: 21
slug: /power-supply
---

import PowerSupplyPhotos from '@site/src/components/PowerSupplyPhotos';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# Fonte de alimentação

<nav className="armsom-doc-shortcuts" aria-label="Atalhos para as seções"><a href="#product-introduction">Visão geral</a><a href="#photos">Fotos</a><a href="#selection">Como escolher a fonte</a><a href="#connection">Conexão</a><a href="#purchase">Comprar amostras</a></nav>

## 1. Visão geral {#product-introduction}

A ArmSoM oferece duas fontes de alimentação **USB-C de 5 V** e uma com **conector cilíndrico de 12 V CC**. Os três modelos têm cabo de saída fixo. Primeiro, verifique o conector, a tensão e a corrente exigidos pela placa. Em seguida, escolha o plugue adequado à sua tomada.

| Conector para a placa | Saída CC | Potência nominal | Corrente máxima de entrada (CA) |
| --- | --- | --- | --- |
| [USB-C](#usb-c-3a) | 5 V / 3 A | 15 W | 0,5 A |
| [USB-C](#usb-c-4a) | 5 V / 4 A | 20 W | 0,8 A |
| [Conector cilíndrico](#dc-12v) | 12 V / 2 A | 24 W | 0,8 A |

Os três modelos aceitam uma entrada de **100–240 V CA, 50/60 Hz**. O plugue chinês tem dois pinos chatos e o europeu tem dois pinos redondos. As duas versões de cada modelo têm as mesmas especificações de saída.

## 2. Fotos {#photos}

### 2.1 USB-C · 5 V / 3 A {#usb-c-3a}

<PowerSupplyPhotos model="usb-c-5v-3a" cn="Plugue chinês" eu="Plugue europeu" />

### 2.2 USB-C · 5 V / 4 A {#usb-c-4a}

<PowerSupplyPhotos model="usb-c-5v-4a" cn="Plugue chinês" eu="Plugue europeu" />

Os valores são aproximados para os modelos indicados. Se houver pouco espaço, confira as medidas da fonte antes da instalação.

- **Plugue chinês** — cerca de 77 × 45 × 33 mm e 112 g.
- **Plugue europeu** — cerca de 76 × 44 × 32 mm e 125 g. O cabo de saída tem cerca de 1,2 m de comprimento e 3,5 mm de diâmetro.

### 2.3 Conector cilíndrico · 12 V / 2 A {#dc-12v}

<PowerSupplyPhotos model="dc-12v-2a" cn="Plugue chinês" eu="Plugue europeu" />

## 3. Como escolher a fonte {#selection}

| Entrada | Fontes de alimentação | Produtos compatíveis |
| --- | --- | --- |
| USB-C | [5 V / 3 A](#usb-c-3a)<br/>[5 V / 4 A](#usb-c-4a) | [Sige1](/armsom-sige1), [Sige3](/armsom-sige3), [Sige5](/armsom-sige5), [Sige6](/armsom-sige6), [Sige7](/armsom-sige7), [Sige7S](/armsom-sige7s), [CM1](/armsom-cm1), [Forge1](/armsom-forge1), [P2pro](/armsom-p2pro) |
| Conector cilíndrico CC | [12 V / 2 A](#dc-12v) | [CM1-IO](/armsom-cm1#cm1-io-hardware-interface), [CM5-IO](/armsom-cm5#cm5-io), [CM7S-IO](/armsom-cm7s#cm7s-io-introduction), [AIM-IO](/armsom-aim7#aim-io), [W3](/armsom-w3), [Forge1](/armsom-forge1), [KVM](/armsom-kvm) |

## 4. Conexão {#connection}

1. Com a placa desconectada da alimentação, consulte o manual para localizar a entrada de alimentação. Na [Sige6](/armsom-sige6), use a porta USB-C identificada como `PWR IN`.
2. Confira os valores indicados em `OUTPUT` na etiqueta da fonte. Conecte o cabo à placa e depois ligue a fonte à tomada.
3. Se a placa reiniciar ao conectar periféricos, desconecte os que não forem essenciais e verifique se a corrente total necessária não ultrapassa a corrente nominal da fonte.

## 5. Comprar amostras {#purchase}

<PurchaseLinks product="power-supply" />

Para consultas sobre OEM e ODM, escreva para [sales@armsom.org](mailto:sales@armsom.org).

Para fazer pedidos em grandes quantidades ou verificar a compatibilidade do conector, informe no e-mail o modelo da placa ou da placa portadora, a tensão e a corrente de saída, o tipo de plugue e a quantidade desejada.
