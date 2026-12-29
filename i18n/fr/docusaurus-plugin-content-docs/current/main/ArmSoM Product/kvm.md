---
title: "ArmSoM KVM - Documentation de la plate-forme de développement de KVM à distance"
description: "ArmSoM-KVM KVM sur IP Conception de passerelle de contrôle industriel avec Rockchip RK3568. ArmSoM-KVM est un appareil KVM IP conçu pour la surveillance et le contrôle à distance des appareils industriels. Il peut connecter la vidéo, la souris et le clavier de l'ordinateur de contrôle industriel de la machine de la ligne de production à la console distante sur un réseau pour réaliser la gestion à distance de la machine. L'appareil fournit également un port pour se connecter à la console locale. Supporte la gestion locale des machines."
keywords: [ArmSoM, armsom-kvm, PIKVM, Rockchip, RK3568]
sidebar_label: "KVM"
sidebar_position: 11
slug: /armsom-kvm
image: /img/link/armsom-kvm-interface.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';
import ProductAccessories from '@site/src/components/ProductAccessories';
import SdkSourceCards from '@site/src/components/SdkSourceCards';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

<ProductIntro model="kvm" title="Présentation du produit" />
Apprends à connaître le ArmSoM-KVM en 5 minutes.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Aperçu général {#overview}
ArmSoM-KVM KVM sur IP Conception de passerelle de contrôle industriel avec Rockchip RK3568. ArmSoM-KVM est un appareil KVM IP conçu pour la surveillance et le contrôle à distance des appareils industriels. Il peut connecter la vidéo, la souris et le clavier de l'ordinateur de contrôle industriel de la machine de la ligne de production à la console distante sur un réseau pour réaliser la gestion à distance de la machine. L'appareil fournit également un port pour se connecter à la console locale. Supporte la gestion locale des machines.

Pour améliorer la disponibilité de la connexion, ArmSoM-KVM utilise des ports réseau doubles pour assurer une utilisation efficace du système.ArmSoM-KVM fournit également un accès sans fil optionnel et prend en charge le dernier protocole de communication Wi-Fi 6.

ArmSoM-KVM prend en charge une variété de spécifications d'interface vidéo, y compris VGA, HDMI, DVI, DP et USB et les interfaces traditionnelles PS/2 souris et clavier, qui peuvent facilement connecter différents types de postes de travail et ordinateurs industriels, réduire le besoin de différents accessoires de conversion de protocole périphérique et câbles de connexion, et réduire la complexité de l'installation et de la maintenance. Rend le site plus propre et contribue à améliorer la stabilité globale du système.

Le ArmSoM-KVM fournit deux interfaces de communication série RS-232 et deux interfaces de communication série RS-485. Avec le support du protocole de communication d'interface, vous pouvez contrôler avec flexibilité plus de périphériques externes à travers le périphérique connecté au port série RS485/RS232. De plus, l'iKVM fournit également une entrée numérique 4 et une interface de sortie numérique 1, qui peuvent être utilisées pour accéder au circuit de lampe à trois couleurs de la machine de produit pour obtenir simultanément les informations de l'état de la machine; Access Permission Control (Interlock) interface bouton est également disponible, prenant en charge les permissions de contrôle à proximité et à distance lors de l'activation ou de la désactivation.

:::tip
 de direction de la demande
- Fabrication intelligente: équipements intelligents, fabrication intelligente, rendement intelligent
- Smart Energy : Data Asset Management(DAM),Equipment Health Management(EHM),Opération Safety Management 
:::


<span id="doc-section-2" className="armsom-section-anchor" />

## Paramètres clés {#key-parameters}

- Conception compacte et légère pour économiser de l'espace;
- prend en charge une variété de spécifications d'interface vidéo, y compris VGA, HDMI, DVI, DP, USB et l'interface traditionnelle PS/2 souris et clavier, compatible avec différentes interfaces de la machine;
- Capacité de codec vidéo puissante, support de réglage de débit binaire dynamique, renforcer fps(images par seconde), fournir un affichage vidéo de haute qualité, transmission vidéo plus lisse;
- module informatique indépendant intégré, peut porter un calcul léger à la limite, comme la détection des bords, l'identification des défauts, etc., étendre l'application des algorithmes intelligents AI;
- processeur d'application universel, peut être équipé avec flexibilité avec d'autres applications;
- Conception haute fiabilité, support DDR et CPU Cache lien complet ECC;
- fournit une interface RS-232 à haute vitesse et une interface RS-485;
- Le terminal de commande local prend en charge le clavier et l'opération de la souris USB;
- deux adaptateurs réseau 10/100/1000 Mbps intégrés fournissent une redondance LAN ou une double opération IP
- prend en charge plusieurs environnements de serveurs de plate-forme: Windows, Mac, Sun, Linux et VT100 périphériques série

<span id="doc-section-3" className="armsom-section-anchor" />

## Image produit {#product-image}
![armsom-kvm-interface](/img/link/armsom-kvm-interface.jpg)

<div className="armsom-image-caption">harmonique</div>


:::tip
 Support vidéo HDMI, VGA,DP et DVI, support des cartes d ' extension 4
![armsom-kvm-video-interface](/img/link/armsom-kvm-video-interface.png)

<div className="armsom-image-caption">armsom-kvm-vidéo-interface</div>

:::

<span id="product-hardware" className="armsom-section-anchor" />

### Spécifications matérielles {#hardware-spec}

|Modèle|ArmSoM-KVM|
| :--------: | :----------:|
|SoC	|Rockchip RK3568 CPU Quad-core ARM Cortex-A55 2GHz |
|CPU	|Mali-G52 1-Core-2EE OpenGL ES3.2 Vu1kn 1.1 OpenCL 2.0 |
|RAM	|2G DDR4|
|FLash|Flash 16G eMMC|
|Port KVM	|1*VIDEO (HDMI/VGA/DVI/DP) 1*Type A de l'USB3.0|
|Port contrôleur local|1*VIDEO (HDMI/VGA/DVI/DP) 2*USB2.0 Type A 2*PS/2 |
|réseau|Port 2*giga RJ45|
|port série|2 * RS232, RS485|
|Médias virtuels|1*USB3.0 Type A|
|Port numérique IO |Entrée numérique d'OI*Sortie numérique d'IO 4*1|
|contrôle	|1*PS/2|
|DC |1*Cd emplacement|
|Souris/clavier|USB,PS/2|
|Système d'exploitation |Debian10|
|Taille |16.00 x 12.50 x 3.15 cm|
|Poids |600g|
|Température de fonctionnement	| 0℃ ~ 80℃|

### Topologie de l'interface {#interface-topology}
![armsom-kvm_5](/img/link/armsom-kvm_5.png)

<div className="armsom-image-caption">Armsom-kvm_5</div>


### Produit ArmSoM-KVM {#armsom-kvm-product}

ArmSoM travaille en étroite collaboration avec ikasinfo pour fournir des solutions complètes aux clients. IKASinfo est une entreprise nationale de haute technologie basée à Chongqing, qui s'est engagée à conduire l'industrie manufacturière vers l'industrie 4.0. Avec des succursales dans les grandes villes de Chine et d'ailleurs, IKAS a développé des technologies de pointe, y compris des algorithmes de prise de décision intelligents basés sur la technologie « ROPN + AI », qui ont permis d'habiliter l'industrie des semi-conducteurs et progressivement adopté dans d'autres secteurs.

![armsom-kvm_1](/img/link/armsom-kvm_1.jpg)

<div className="armsom-image-caption">Armsom-kvm_1</div>


### ArmSoM-KVM solutions totales {#armsom-kvm-total-solutions}

![armsom-kvm_5](/img/link/armsom-kvm_2.png)

<div className="armsom-image-caption">Armsom-kvm_5</div>


<span id="doc-section-4" className="armsom-section-anchor" />

### Coopération {#cooperation}

1. Nous travaillons en étroite collaboration avec IKASinfo pour fournir des solutions complètes à nos clients
2. Si vous voulez faire OEM & ODM , veuillez contacter : sales@armsom.org


<span id="doc-section-5" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ressources {#resources}

### Code source du SDK {#sdk-source-code}

<SdkSourceCards model="kvm" />

## Image système {#system-image}

L'équipe ArmSoM utilise Debian Bullseye comme système d'exploitation officiel.[Comment faire pour flasher l'image](/getting-start/flash-img)📤

### Image officielle {#official-image}

#### Télécharger {#download}

Les systèmes suivants ont été testés et vérifiés par le responsable ArmSoM:

Adresse du disque réseau : [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

**Debian taureaux**

Emplacement du micrologiciel: 3. Linux image/debian/ArmSoM-P2pro  


<span id="product-manual" className="armsom-section-anchor" />

## Manuel d’utilisation {#user-manual}

Vérifiez les [interfaces matérielles](#interface-topology) avant de brancher la carte.

[Démarrage](./getting-start/startup#doc-section-1) · [Connexion](./getting-start/startup#doc-section-3)

### Accessoires {#accessories}

<ProductAccessories model="kvm" />

<span id="doc-section-6" className="armsom-section-anchor" />

## Acheter des échantillons {#purchase-samples}

<PurchaseLinks product="kvm" />

Pour toute demande OEM ou ODM, écrivez à [sales@armsom.org](mailto:sales@armsom.org).
