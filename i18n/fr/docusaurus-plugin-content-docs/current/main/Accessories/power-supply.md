---
title: "Bloc d’alimentation"
description: "Comparez les blocs d’alimentation ArmSoM USB-C de 5 V / 3 A et 5 V / 4 A et le modèle à fiche cylindrique de 12 V / 2 A. Choisissez le connecteur et la fiche secteur adaptés."
keywords: [ArmSoM, bloc d’alimentation, USB-C, Type-C, DC, 5V, 12V]
image: /img/accessories/power-supply/usb-c-5v-3a-eu.webp
sidebar_label: "Bloc d’alimentation"
sidebar_position: 21
slug: /power-supply
---

import PowerSupplyPhotos from '@site/src/components/PowerSupplyPhotos';

# Bloc d’alimentation

<nav className="armsom-doc-shortcuts" aria-label="Accès rapide aux sections"><a href="#product-introduction">Présentation</a><a href="#photos">Photos</a><a href="#selection">Choix du modèle</a><a href="#connection">Branchement</a><a href="#purchase">Commande</a></nav>

## 1. Présentation {#product-introduction}

ArmSoM propose deux blocs d’alimentation **USB-C de 5 V** et un modèle à **fiche cylindrique de 12 V CC**. Le câble de sortie est fixe sur les trois modèles. Vérifiez d’abord le connecteur, la tension et le courant requis par votre carte, puis choisissez la fiche secteur adaptée à votre prise murale.

| Connecteur côté carte | Sortie CC | Puissance nominale | Courant d’entrée maximal (CA) |
| --- | --- | --- | --- |
| [USB-C](#usb-c-3a) | 5 V / 3 A | 15 W | 0,5 A |
| [USB-C](#usb-c-4a) | 5 V / 4 A | 20 W | 0,8 A |
| [Fiche cylindrique](#dc-12v) | 12 V / 2 A | 24 W | 0,8 A |

Les trois modèles acceptent une tension d’entrée de **100–240 V CA, 50/60 Hz**. La fiche chinoise comporte deux broches plates et la fiche européenne deux broches rondes. Pour un même modèle, les caractéristiques de sortie sont identiques avec les deux fiches.

## 2. Photos {#photos}

### 2.1 USB-C · 5 V / 3 A {#usb-c-3a}

<PowerSupplyPhotos model="usb-c-5v-3a" cn="Fiche chinoise" eu="Fiche européenne" />

### 2.2 USB-C · 5 V / 4 A {#usb-c-4a}

<PowerSupplyPhotos model="usb-c-5v-4a" cn="Fiche chinoise" eu="Fiche européenne" />

Ces valeurs sont indicatives pour les modèles présentés. Si l’espace est limité, vérifiez les dimensions du bloc avant l’installation.

- **Fiche chinoise** — environ 77 × 45 × 33 mm et 112 g.
- **Fiche européenne** — environ 76 × 44 × 32 mm et 125 g. Le câble de sortie mesure environ 1,2 m de long et 3,5 mm de diamètre.

### 2.3 Fiche cylindrique · 12 V / 2 A {#dc-12v}

<PowerSupplyPhotos model="dc-12v-2a" cn="Fiche chinoise" eu="Fiche européenne" />

## 3. Choix du modèle {#selection}

- **USB-C 5 V.** Les fiches techniques des cartes [Sige6](/armsom-sige6) et [Sige7S](/armsom-sige7s) indiquent une alimentation de 5 V / 3 A. Si votre carte accepte une tension fixe de 5 V, le modèle de 4 A offre une marge supplémentaire de 1 A pour les périphériques. La carte ne consomme que le courant dont elle a besoin.
- **Fiche cylindrique 12 V CC.** Le contact central est positif et le contact extérieur négatif. Vérifiez les diamètres intérieur et extérieur de la fiche ainsi que la polarité dans le manuel de la carte. Par exemple, la carte [CM1-IO V1.1](/armsom-cm1) requiert une alimentation de 12 V / 2 A et une fiche de 5,5 mm de diamètre extérieur adaptée à la broche centrale de 2,0 mm de la prise. Vérifiez la compatibilité avant de commander.

:::warning Vérifiez les exigences d’alimentation
Certaines entrées USB-C nécessitent le protocole USB Power Delivery (PD). Par exemple, la carte [W3](/armsom-w3) requiert 9 V, 12 V ou 15 V à 2 A via USB PD, ou 12 V / 2,5 A via sa prise CC. Aucun des trois modèles présentés ici ne répond à ces exigences.
:::

## 4. Branchement {#connection}

1. Avant de mettre la carte sous tension, repérez l’entrée d’alimentation dans son manuel. Sur la [Sige6](/armsom-sige6), utilisez le port USB-C marqué `PWR IN`.
2. Vérifiez les valeurs indiquées sous `OUTPUT` sur le bloc d’alimentation. Raccordez le câble à la carte, puis branchez le bloc sur la prise murale.
3. Si la carte redémarre lorsque vous branchez des périphériques, déconnectez ceux qui ne sont pas indispensables. Vérifiez que le courant total requis ne dépasse pas le courant nominal du bloc.

## 5. Commande {#purchase}

Pour demander un échantillon, passer une commande en volume ou vérifier la compatibilité d’un connecteur, écrivez à [sales@armsom.org](mailto:sales@armsom.org). Indiquez le modèle de la carte ou de la carte porteuse, la tension et le courant de sortie, le type de fiche secteur et la quantité souhaitée.
