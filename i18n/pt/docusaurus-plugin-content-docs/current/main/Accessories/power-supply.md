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

# Fonte de alimentação

<nav className="armsom-doc-shortcuts" aria-label="Atalhos para as seções"><a href="#product-introduction">Visão geral</a><a href="#photos">Fotos</a><a href="#selection">Como escolher a fonte</a><a href="#connection">Conexão</a><a href="#purchase">Pedidos</a></nav>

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

- **USB-C de 5 V.** As especificações da [Sige6](/armsom-sige6) e da [Sige7S](/armsom-sige7s) indicam 5 V / 3 A. Se a placa aceitar uma tensão fixa de 5 V, o modelo de 4 A oferece uma margem adicional de 1 A para os periféricos. A placa consome apenas a corrente de que precisa.
- **Conector cilíndrico de 12 V CC.** O contato central é positivo e o externo é negativo. Confira os diâmetros interno e externo do conector e a polaridade no manual da placa. Por exemplo, a [CM1-IO V1.1](/armsom-cm1) requer uma fonte de 12 V / 2 A e um conector de 5,5 mm de diâmetro externo compatível com o pino central de 2,0 mm da entrada. Confirme o encaixe antes de fazer o pedido.

:::warning Verifique os requisitos de alimentação
Algumas entradas USB-C exigem o protocolo USB Power Delivery (PD). Por exemplo, a [W3](/armsom-w3) requer 9 V, 12 V ou 15 V a 2 A via USB PD, ou 12 V / 2,5 A pela entrada CC. Nenhuma das três fontes desta página atende a esses requisitos.
:::

## 4. Conexão {#connection}

1. Com a placa desconectada da alimentação, consulte o manual para localizar a entrada de alimentação. Na [Sige6](/armsom-sige6), use a porta USB-C identificada como `PWR IN`.
2. Confira os valores indicados em `OUTPUT` na etiqueta da fonte. Conecte o cabo à placa e depois ligue a fonte à tomada.
3. Se a placa reiniciar ao conectar periféricos, desconecte os que não forem essenciais e verifique se a corrente total necessária não ultrapassa a corrente nominal da fonte.

## 5. Pedidos {#purchase}

Para solicitar amostras, fazer pedidos em grandes quantidades ou verificar a compatibilidade de um conector, escreva para [sales@armsom.org](mailto:sales@armsom.org). Informe o modelo da placa ou da placa portadora, a tensão e a corrente de saída, o tipo de plugue e a quantidade desejada.
