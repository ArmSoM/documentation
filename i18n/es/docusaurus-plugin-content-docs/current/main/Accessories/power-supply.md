---
title: "Fuente de alimentación"
description: "Compare las fuentes de alimentación ArmSoM USB-C de 5 V / 3 A y 5 V / 4 A con el modelo de conector cilíndrico de 12 V / 2 A. Elija el conector y el enchufe adecuados."
keywords: [ArmSoM, fuente de alimentación, USB-C, Type-C, DC, 5V, 12V]
image: /img/accessories/power-supply/usb-c-5v-3a-eu.webp
sidebar_label: "Fuente de alimentación"
sidebar_position: 21
slug: /power-supply
---

import PowerSupplyPhotos from '@site/src/components/PowerSupplyPhotos';

# Fuente de alimentación

<nav className="armsom-doc-shortcuts" aria-label="Accesos directos a las secciones"><a href="#product-introduction">Descripción general</a><a href="#photos">Fotos</a><a href="#selection">Elección de la fuente</a><a href="#connection">Conexión</a><a href="#purchase">Pedidos</a></nav>

## 1. Descripción general {#product-introduction}

ArmSoM ofrece dos fuentes de alimentación **USB-C de 5 V** y una con **conector cilíndrico de 12 V CC**. Los tres modelos tienen un cable de salida fijo. Compruebe primero el conector, la tensión y la corriente que requiere la placa. Después, elija el enchufe adecuado para la toma de corriente.

| Conector para la placa | Salida de CC | Potencia nominal | Corriente máxima de entrada (CA) |
| --- | --- | --- | --- |
| [USB-C](#usb-c-3a) | 5 V / 3 A | 15 W | 0,5 A |
| [USB-C](#usb-c-4a) | 5 V / 4 A | 20 W | 0,8 A |
| [Conector cilíndrico](#dc-12v) | 12 V / 2 A | 24 W | 0,8 A |

Los tres modelos admiten una entrada de **100–240 V CA, 50/60 Hz**. El enchufe chino tiene dos clavijas planas y el europeo dos clavijas redondas. Las dos versiones de cada modelo tienen las mismas características de salida.

## 2. Fotos {#photos}

### 2.1 USB-C · 5 V / 3 A {#usb-c-3a}

<PowerSupplyPhotos model="usb-c-5v-3a" cn="Enchufe chino" eu="Enchufe europeo" />

### 2.2 USB-C · 5 V / 4 A {#usb-c-4a}

<PowerSupplyPhotos model="usb-c-5v-4a" cn="Enchufe chino" eu="Enchufe europeo" />

Las medidas y los pesos son orientativos para los modelos indicados. Si el espacio es limitado, compruebe las dimensiones de la unidad.

- **Enchufe chino** — aproximadamente 77 × 45 × 33 mm y 112 g.
- **Enchufe europeo** — aproximadamente 76 × 44 × 32 mm y 125 g. El cable de salida mide unos 1,2 m de largo y 3,5 mm de diámetro.

### 2.3 Conector cilíndrico · 12 V / 2 A {#dc-12v}

<PowerSupplyPhotos model="dc-12v-2a" cn="Enchufe chino" eu="Enchufe europeo" />

## 3. Elección de la fuente {#selection}

- **USB-C de 5 V.** Las especificaciones de [Sige6](/armsom-sige6) y [Sige7S](/armsom-sige7s) indican 5 V / 3 A. Si la placa admite una tensión fija de 5 V, el modelo de 4 A ofrece un margen adicional de 1 A para los periféricos. La placa solo consume la corriente que necesita.
- **Conector cilíndrico de 12 V CC.** El contacto central es positivo y el exterior es negativo. Compruebe los diámetros interior y exterior del conector y la polaridad en el manual de la placa. Por ejemplo, la [CM1-IO V1.1](/armsom-cm1) requiere una fuente de 12 V / 2 A y un conector de 5,5 mm de diámetro exterior compatible con el pin central de 2,0 mm de la toma. Confirme que el conector encaje antes de hacer el pedido.

:::warning Compruebe los requisitos de alimentación
Algunas entradas USB-C requieren el protocolo USB Power Delivery (PD). Por ejemplo, la [W3](/armsom-w3) requiere 9 V, 12 V o 15 V a 2 A mediante USB PD, o 12 V / 2,5 A a través de la entrada de CC. Ninguna de las tres fuentes de esta página cumple esos requisitos.
:::

## 4. Conexión {#connection}

1. Con la placa desconectada de la alimentación, consulte el manual para identificar la entrada de alimentación. En la [Sige6](/armsom-sige6), utilice el puerto USB-C marcado como `PWR IN`.
2. Compruebe los valores indicados en `OUTPUT` en la etiqueta de la fuente. Conecte el cable a la placa y después enchufe la fuente a la toma de corriente.
3. Si la placa se reinicia al conectar periféricos, desconecte los que no sean imprescindibles y compruebe que la corriente total necesaria no supere la corriente nominal de la fuente.

## 5. Pedidos {#purchase}

Para solicitar muestras, realizar pedidos al por mayor o comprobar la compatibilidad de un conector, escriba a [sales@armsom.org](mailto:sales@armsom.org). Indique el modelo de la placa o de la placa portadora, la tensión y la corriente de salida, el tipo de enchufe y la cantidad deseada.
