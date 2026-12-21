---
title: "ArmSoM CM7S | RK3588S Calculer la documentation du module "
description: "ArmSoM CM7S est un module de calcul RK3588S pour les systèmes intégrés d'IA et multimédia, avec un processeur 8-core, jusqu'à la performance NPU 6 TOPS, les options de mémoire et les interfaces porte-carte haute densité."
keywords: [ArmSoM CM7S, RK3588S compute module, system on module, embedded AI, carrier board]
sidebar_label: "CM7s"
sidebar_position: 5
slug: /armsom-cm7s
image: /img/cm/armsom-cm7s.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 5
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="armsom-cm7s-product-introduction" className="armsom-section-anchor" />

<ProductIntro model="cm7s" title="Introduction du produit ArmSoM-CM7s" />

Voyons comment les ArmSoM-CM7s et ArmSoM-CM7s-IO sont connus en 5 minutes

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## CM7s Introduction {#cm7s-introduction}

**ArmSoM-CM7s Core Board : compact en taille, puissant en performance, construit spécifiquement pour les scénarios profondément intégrés.**
Le tableau est livré avec le processeur phare Rockchip RK3588S 8-core 64-bit (4×Cortex-A76 @ 2.4GHz + 4×Cortex-A55 @ 1.8GHz), construit sur un procédé avancé 8nm, offrant une excellente puissance de calcul et une excellente efficacité énergétique. Il dispose d'un GPU haute performance ARM Mali-G610, entièrement compatible avec les API graphiques OpenGL ES 3.2, OpenCL 2.2 et Vulkan 1.2. Il dispose également d'un puissant NPU 6 TOPS, prenant en charge l'inférence AI de précision mixte INT4/INT8/INT16, qui est facile à manipuler.

Le module offre une variété d'interfaces de bus et d'extension, prend en charge la mémoire flash eMMC de différentes capacités, et peut être largement utilisé dans l'IoT industriel, l'informatique de bord et les appareils intelligents.

![ArmSoM-CM7s](/img/cm/armsom-cm7s.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s</div>


:::tip
 Rockchip RK3588s S'appuyant sur un écosystème fort et une variété d'accessoires d'expansion, ArmSoM peut aider les utilisateurs à passer facilement des idées aux prototypes à la production de masse, en faisant une plateforme créative idéale pour les fabricants, les rêveurs et les amateurs. 
:::

:::tip
 armom-cm7s v1.1 Les broches CN2 2 et 4 ne fonctionnent pas, seront corrigées dans la prochaine version v1.2 
:::

### Paramètres clés {#key-parameters}

* **SOC**:Rockchip RK3588S (processus 8nm LP)
* **CPU**:8-core 64-bit(4×Cortex-A76@2.4GHz + 4×Cortex-A55@1.8GHz）
* **GPU**:ARM Mali-G610 3D GPU,supporte OpenGL ES3.2 / OpenCL 2.2 / Vulkan 1.2
* **NPU**: 6 TOPS puissance de calcul, supporte les opérations INT4/INT8/INT16 mixtes
* **RAM**:Supports 4GB/8GB/16GB/32GB LPDDR4/LPDDR4x
* **eMMC**：32/64/128/256GB eMMC
* **interface**:Composant de broches 3×100 (DF40C-100DP-04V), prend en charge les bus multiplexés et les broches de commande comme Type-C/DP1.4, HDMI 2.1/eDP1.3, MIPI DPHY/CSI, USB 3.0/2.0, SATA III/PCIe 2.1 ×1, SDIO 3.0/RGMII, SDMMC, et I2C/I2S/UART/SPI/CAN/PWM/GPIO.
- **Tension d’entrée du module**: 4.0V recommandés ; ne pas dépasser 5.5V
* **Taille**：55 x 40 x 1.6 mm
* **Température de fonctionnement**：0℃ ~ 80 ℃
- **Courant d’entrée de crête**: 3A
* **Produit**: DC 3.3 V max. 600 mA et DC 1.8 V max. 600 mA
* **Taille des PCB**：55 x 40 x 1.6 mm (L x W x H)

### Alimentation du module {#module-power-supply}

| Paramètre | Recommandation |
| --- | --- |
| Tension d’alimentation recommandée | 4.0V DC |
| Limite supérieure de la tension d’entrée | 5.5V : limite à ne pas dépasser, et non tension de fonctionnement recommandée |
| Courant d’entrée de crête | 3A à l’entrée du module, hors carte porteuse et périphériques |

**Peut-on alimenter directement le module en 5V ?**

Concevez l’alimentation pour une tension régulée de 4.0V plutôt que de retenir 5V par défaut. L’entrée du PMIC ne doit pas dépasser 5.5V. L’erreur de sortie du convertisseur DC-DC, le dépassement au démarrage ou les transitoires de charge peuvent franchir cette limite et endommager le PMIC. Prévoyez une marge de tension ; la valeur nominale de l’alimentation ne suffit pas.

L’alimentation doit fournir le courant de crête de 3A du module, avec une marge supplémentaire pour la carte porteuse, les périphériques et les transitoires. Vérifiez la tension, l’ondulation et les dépassements au démarrage et lors des changements de charge à l’entrée du module. Ces valeurs concernent uniquement le module. Respectez les spécifications propres aux connecteurs DC, à l’USB et aux périphériques. Ne raccordez pas une entrée de carte porteuse telle que 12V directement aux broches d’alimentation du module.


### Interfaces de modules et fonctions multiplexées {#module-interfaces}

CM7s expose les signaux d'affichage, de caméra, USB et d'extension de stockage à travers ses connecteurs de carte à carte pour des modèles de support personnalisés. Le tableau ci-dessous décrit les capacités de signal du module; le nombre de connecteurs physiques et les fonctions disponibles dépendent du matériel de support et de la configuration du logiciel.

| Catégorie d'interface | Nombre et fonction | Annexe |
| --- | --- | --- |
| Type-C / Port d'affichage | 1 USB 3.0 / DP 1.4 groupe de signaux | Le schéma énumère les modes DP 4-lane DP, Type-C USB et USB + 2-lane DP combinés; la disponibilité dépend du support et du logiciel. |
| HDMI / eDP | 1× HDMI 2.1 ou eDP 1.3 | Solutions de rechange multiplexées, pas deux ports indépendants. |
| USB | Type-C USB 3.0 canal + 1 multiplexé optionnel USB 3.0 canal; 3× USB 2.0 | Le canal Type-C est séparé du groupe d'extension à grande vitesse 2 ci-dessous. USB 2.0 comprend 1× OTG + 2× Hôte; ne pas double compte multiplexes fonctions ou hub en aval des ports. |
| SDMMC | 1× SDMMC | Pour l'expansion du stockage sur le support. |
| SDIO / RGMII | SDIO 3.0 ou RGMII | Solutions de remplacement multiplexées choisies par le modèle de carte porteuse, et non deux interfaces indépendantes. |
| MIPI D-PHY TX | 1× 4-lane + 1× 2-lane | Deux interfaces de transmission pour l'extension de l'affichage. |
| MIPI D-PHY RX | 2× 2-lane | Deux interfaces reçoivent pour l'extension de la caméra. |
| CSI RX MIPI | 1× 4-lane ou 2× 2-lane | Configurations de voies alternatives sélectionnées selon le câblage et la configuration de la caméra. |
| Groupe d'extension à grande vitesse 1 | 1× SATA III ou PCIe 2.1 ×1 | Sélectionnez une fonction pour ce groupe de signaux. |
| Groupe d'extension à grande vitesse 2 | 1× SATA III, PCIe 2.1 ×1 ou USB 3.0 | Sélectionnez une fonction pour ce groupe de signaux; les trois alternatives ne sont pas simultanément disponibles ports. |

:::note
 La conception du carte porteuse et le multiplexage d ' interface -Or- indique les fonctions alternatives au sein d ' un groupe de signaux. Ne pas ajouter ces solutions de rechange ensemble comme ports disponibles simultanément. Le canal Type-C / DP prend également en charge les configurations combinées USB + DP dans le schéma, donc ce n'est pas toujours un choix mutuellement exclusif. Type-C décrit un facteur de forme de connecteur; les fonctions DP et USB nécessitent les circuits de support correspondants. Confirmer les attributions des broches, les mappages des voies et les combinaisons d'utilisation simultanées en fonction des définitions schématiques, des broches et de la configuration de l'arborescence des périphériques pour la révision matérielle applicable. 
:::

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Informations matérielles CM7s {#cm7s-hardware-info}

### Interface matérielle {#hardware-interface}

![ArmSoM-CM7s-front & back](/img/cm/cm7s-interface.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s-front &amp; retour</div>


:::tip
- Conçu comme un connecteur de carte à carte 
:::

### ArmSoM CM7s vs Raspberry Pi CM5 {#armsom-cm7s-vs-raspberry-pi-cm5}
Voici un tableau comparatif des spécifications pour le ArmSoM CM7s et le Raspberry Pi CM5:

| Spécification                | ArmSoM CM7s                             | Framboise Pi CM5               |
|------------------------------|-----------------------------------------|--------------------------------|
| **Processeur**                | **RK3588S SoC**                         | Broadcom BCM2712               |
| **Architecture du processeur**         | **Quad-core ARM Cortex-A76 & Quad-core Cortex-A55** | Quad-core ARM Cortex-A76   |
| **GPU**                      | **ARM Mali-G610 MP4**                   | VidéoCore VII                  |
| **NPU**                      | **Puissance de calcul 6 TOPS**              | Pas de NPU intégré                |
| **Mémoire**                   | **Prise en charge jusqu'à 32GB LPDDR4X**          | 2GB, 4GB, 8GB, 16GB LPDDR4      |
| **Stockage**                  | Stockage eMMC (capacité facultative)        | Stockage eMMC (capacité facultative) |
| **Affichage de la sortie**           | HDMI 2.1 / eDP 1.3; USB 3.0 / DP 1.4 canal (y compris les modes USB + DP combinés) | 2x HDMI 2.0                    |
| **Résolution vidéo**         | **Prend en charge 8K@60fps**                   | Prend en charge 4K@60fps              |
| **Interface réseau**        | Signalisations GCAC exposées; RJ45 sur CM7s-IO | Port Ethernet Gigabit 1x       |
| **Ports USB**                | Type-C USB 3.0 + multiplexé optionnel USB 3.0; 3× USB 2.0 | 2xUSB3.0,1xUSB2.0             |
| **GPIO**                     | GPIO exposé par des connecteurs de carte à carte; en-tête 40-pin sur CM7s-IO | Pin 40 GPIO                    |
| **Élargissement**            | 1× SATA III / PCIe 2.1 ×1; 1× SATA III / PCIe 2.1 ×1 / USB 3.0 (multiplexes au sein de chaque groupe) | 1x PCIe 2.0                    |
| **Interface caméra**         | 2× 2-lane D-PHY RX; CSI RX: 1× 4-lane ou 2× 2-lane | 2x 4-canal MIPI CSI     |
| **Interface d'affichage**        | MIPI D-PHY TX:1× 4-lane + 1× 2-lane | 2x 4-canal MIPI DSI     |
| **Puissance**              | 4.0V recommandés ; ne pas dépasser 5.5V | 5V                          |
| **Dimensions**               | 55mm x 40mm                               | 55mm x 40mm                    |
| **Support du système d'exploitation** | Debian, Android, Ubuntu, Armbian, etc.    | Raspberry Pi OS, Ubuntu, etc.  |
| **Cas d'utilisation principale**        | Tablettes haut de gamme, calcul de bord, AI, cloud computing, AR/VR, sécurité intelligente, maison intelligente et plus  | Systèmes embarqués, contrôle industriel, apprentissage de l'intelligence artificielle/machine, signalisation numérique, IoT, calcul de bord       |

### Diagramme de la série produit {#product-block-diagram}

![ArmSoM-CM7s-product](/img/cm/cm7s-product.png)

<div className="armsom-image-caption">Produit ArmSoM-CM7s</div>


### Spécifications matérielles {#hardware-specs}
<table>
    <thead>
        <tr>
            <th>Catégorie</th>
            <th>Fonction</th>
      </tr>
    </thead>
    <tbody align="left">
    <tr>
            <th>SOC</th>
            <th><li>RockChip RK3588S</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588S quad-core Cortex-A76 @ 2.4GHz et quad-core Cortex-A55 @ 1.8GHz, 8nm process</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>ARM Mali-G610 MP4 GPU</li><li>ARM Mali-G610 MP4 quad-core GPU, prend en charge OpenGL ES 1.1/2.0/3.2, OpenCL 2.2, Vulkan 1.1/1.2, avec une puissance de calcul de 450 GFLOPS</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8</li><li>Soutiens des opérations mixtes INT4, INT8, INT16 et FP16</li><li>Soutient les cadres d'apprentissage profond : TensorFlow, PyTorch, Caffe, et plus encore.</li></th>
        </tr>
         <tr>
            <th>VPU/Codec</th>
            <th><li>Décodage du matériel : prend en charge 8K@60fps (H.265/VP9/AVS2), 8K@30fps (H.264) et 4K@60fps (AV1).</li><li>Encodage matériel : 8K@30fps (H.265/H.264), avec encodage et décodage simultanés.</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>ISP 48MP intégré, prend en charge HDR et 3DNR</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>Supporte 4GB/8GB/16GB/32GB LPDDR4/LPDDR4x</li></th>
        </tr>
        <tr >
            <th>Flash</th>
            <th><li>32GB/64GB/128GB/256GB eMMC</li><li>Signaux SDMMC exposés; la prise microSD est sur le support</li><li>PCIe 2.1 ×1 signaux exposés; CM7s-IO fournit une prise M.2 Key M (PCIe 2.1 ×1)</li></th>
        </tr>
        <tr>
            <th>Affichage</th>
            <th><li>1× HDMI 2.1 ou eDP 1.3; HDMI supporte 8K@60Hz ou 4K@120Hz</li><li>1 USB 3.0 / DP Groupe de signaux 1.4, y compris les modes USB + DP combinés; DP prend en charge jusqu'à 8K@30Hz</li><li>MIPI D-PHY TX: 1× 4-lane + 1× 2-lane; MIPI prend en charge les DSI jusqu'à 4K@60Hz</li></th>
        </tr>
        <tr>
            <th>Appareil photo</th>
            <th><li>MIPI D-PHY RX: 2× 2-lane</li><li>MIPI CSI RX: 1× 4-lane ou 2× 2-lane</li><li>Jusqu'à 2.5Gbps par voie; les combinaisons disponibles dépendent du câblage de porte-avions et de la configuration du logiciel</li></th>
        </tr>
        <tr>
            <th>Réseau</th>
            <th>
              <li>1x GMAC, fournissant une sortie d'interface RGMII/RMII</li><li>SDIO 3.0 ou RGMII: signaux multiplexés sélectionnés selon la conception du carte porteuse</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>Groupe 1: 1× SATA III ou PCIe 2.1 ×1</li><li>Groupe 2: 1× SATA III, PCIe 2.1 ×1 ou USB 3.0</li><li>Sélectionnez une fonction dans chaque groupe multiplexé</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>Type-C USB canal 3.0; 1 option supplémentaire multiplexé USB canal 3.0; 3× USB 2.0</li><li>Le canal optionnel USB 3.0 partage le groupe d'extension à haute vitesse 2 avec PCIe / SATA; le canal Type-C est séparé</li><li>La fonctionnalité de type C / DP dépend de la conception du carte porteuse</li></th>
        </tr>
        <tr>
            <th>Audio</th>
            <th><li>SPDIF_Tx x2</li><li>I2S x4</li><li>PDM x2</li></th>
        </tr>
         <tr>
            <th rowspan="3">Autres</th>
            <th ><li>UART DEBUG x1</li><li>Signalisations de commande du ventilateur et de la RTC; connecteur du ventilateur, RTC IC et connecteur de batterie sur CM7s-IO</li></th>
        </tr>
    </tbody>
</table>

### Schéma de bloc RK3588S {#rk3588s-block-diagram}
<details>
    <summary>
        Schéma de bloc RK3588S
    </summary>
    <img
  src="/img/sige/rk3588s.png"
  alt="rk3588S block diagram"
  className="session-details-live-video"/>
</details>

### Définition de la broche {#pin-definition}

![ArmSoM-cm7s-pinlist](/img/cm/cm7s-pinlist.png)

<div className="armsom-image-caption">ArmSoM-cm7s-pinlist</div>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>ArmSoM-CM7s_Pinout</span>
</a>
<br/>

### documentation matérielle {#hardware-documentation}

Obtenez les schémas CM7s et CM7s-IO, les fichiers DXF et d'autres matériels matériels
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Lien Google Drive</span>
</a>

<br/>
<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>CM7s / CM7s-IO SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO SMD</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📑</i>
        </div>
        <div class="content">
            <h2>Fiche technique</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>💡</i>
        </div>
        <div class="content">
            <h2>Cas 3D</h2>
        </div>
    </div>
</a>
</div>
<br/>

<span id="doc-section-3" className="armsom-section-anchor" />

## CM7s-IO Introduction {#cm7s-io-introduction}
La CM7s-IO est la carte IO pour la ArmSoM CM7s, mesurant 100x79x41 mm. Il est idéal pour évaluer rapidement les fonctionnalités de la plateforme ArmSoM CM7s, déboguer les pilotes périphériques et développer des prototypes de système. Il peut également servir de référence pour la conception de matériel pour des produits tels que les passerelles industrielles, les terminaux d'inférence IA en périphérie et les dispositifs interactifs multimédias, aidant ainsi les utilisateurs à passer en douceur du prototypage au déploiement de masse.

<span id="doc-section-4" className="armsom-section-anchor" />

## Informations matérielles CM7s-IO {#cm7s-io-hardware-info}

### Spécifications matérielles {#hardware-specs-1}

La carte CM7s-IO est une carte d'extension spécialement conçue pour le module de calcul CM7s, qui vise à aider au développement du système et des cartes intégrées.

- Sortie 1x HDMI, sortie 1x Type-C (DP)
- 4× USB 3.0 Type-A (développé par un hub RTS5411S USB et partageant sa liaison amont)
- Prend en charge Gigabit Ethernet RJ45
- Mode de flashage et de périphérique du micrologiciel via USB Type-C
- GPIO: En-tête de la broche 40
- Connecteur de puissance: prise de baril à courant continu pour entrée de puissance 12V
- Extension: M.2 (clé M, PCIe 2.1 ×1), microSD
- MIPI DSI: 1x 4-lane MIPI DSI, supporte jusqu'à 4K@60fps (x4)
- MIPI CSI0: 1x 4-lane MIPI CSI, jusqu'à 2.5Gbps par voie
- MIPI CSI1: 1x 2-lane MIPI CSI, jusqu'à 2.5Gbps par voie
- Autres: HPOUT, FAN, VRTC
- Dimensions: 100 x 79 x 1.6 mm (3.94 × 3.11 × 0.06 pouces)
- Poids : 60g

### Interface matérielle {#hardware-interface-1}

![ArmSoM-CM7s-IO](/img/cm/cm7s-io-layout.png)

<div className="armsom-image-caption">ArmSoM-CM7s-IO</div>


:::tip
 Le tableau CM7s-IO utilise la puissance de courant continu 12V. 
:::
### Définition de la broche {#pin-definition-1}

<details id="board-40pin">
    <summary>
       Prise 40-PIN
    </summary>


![ArmSoM CM7S 40Pin](/img/board-pinouts/cm7s-40pin.svg)

[Ouvrir le picotement complet](/img/board-pinouts/cm7s-40pin.svg)

Coché sur le schéma CM7S-IO V1.0. Les chiffres du diagramme sont des broches physiques. NC signifie non connecté; DNP signifie non peuplé. Les fonctions alternatives nécessitent une configuration du système correspondante; les anciens numéros GPIO ne sont pas des offsets de ligne Linux gpiochip.

<div className='gpio_style'>

| Numéro GPIO (légère) | Fonction | Pin physique | Pin physique | Fonction | Numéro GPIO (légère) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 63 | GPIO1_D7 / PWM15_IR_M3 / UART1_CTSN_M1 / I2C8_SDA_M2 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 62 | GPIO1_D6 / PWM14_M2 / UART1_RTSN_M1 / I2C8_SCL_M2 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 39 | GPIO1_A7 / PWM3_IR_M3 / SPI2_CS0_M0 / PDM1_SDI0_M1 | <div className='green'>7</div> | <div className='green'>8</div> | UART2_TX_M0 / GPIO0_B5 / I2S1_MCLK_M1 / I2C1_SCL_M0 | 13 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | UART2_RX_M0 / GPIO0_B6 / I2S1_SCLK_M1 / I2C1_SDA_M0 | 14 |
| 130 | GPIO4_A2 / I2S1_LRCK_M0 / SPI0_CLK_M1 | <div className='green'>11</div> | <div className='green'>12</div> | GPIO3_B2 / UART2_RX_M2 / I2S2_SDI_M1 / PWM3_IR_M1 | 106 |
| 131 | GPIO4_A3 / UART0_TX_M2 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 18 | GPIO0_C2 | <div className='green'>15</div> | <div className='green'>16</div> | GPIO1_A0 / UART6_RX_M1 / SPI4_MISO_M2 / I2C2_SDA_M4 | 32 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | GPIO1_A1 / UART6_TX_M1 / SPI4_MOSI_M2 / I2C2_SCL_M4 | 33 |
| 42 | GPIO1_B2 / UART4_RX_M2 / SPI0_MOSI_M2 / PDM1_SDI3_M1 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | GPIO1_B1 / SPI0_MISO_M2 / PDM1_SDI2_M1 | <div className='green'>21</div> | <div className='green'>22</div> | GPIO1_B0 / SPI2_CS1_M0 / PDM1_SDI1_M1 | 40 |
| 43 | GPIO1_B3 / UART4_TX_M2 / SPI0_CLK_M2 / PDM1_CLK1_M1 | <div className='green'>23</div> | <div className='green'>24</div> | GPIO1_B4 / UART7_RX_M2 / SPI0_CS0_M2 / PDM1_CLK0_M1 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / UART7_TX_M2 / SPI0_CS1_M2 | 45 |
| 57 | GPIO1_D1 / SPI1_MOSI_M2 / UART6_RX_M2 / I2C7_SDA_M0 / PDM0_SDI1_M0 / I2S0_SDO2 / I2S0_SDI3 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO1_D0 / SPI1_MISO_M2 / UART6_TX_M2 / I2C7_SCL_M0 / I2S0_SDO1 | 56 |
| 58 | GPIO1_D2 / SPI1_CLK_M2 / UART4_TX_M0 / PWM0_M1 / I2C1_SCL_M4 / PDM0_SDI2_M0 / I2S0_SDO3 / I2S0_SDI2 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 59 | GPIO1_D3 / SPI1_CS0_M2 / UART4_RX_M0 / PWM1_M1 / I2C1_SDA_M4 / PDM0_SDI3_M0 / I2S0_SDI1 | <div className='green'>31</div> | <div className='green'>32</div> | GPIO4_B2 / CAN1_RX_M1 / PWM14_M1 / I2S1_SDO1_M0 / UART8_RTSN_M0 / SPI0_CS0_M1 / I2C7_SCL_M3 | 138 |
| 139 | GPIO4_B3 / CAN1_TX_M1 / PWM15_IR_M1 / I2S1_SDO2_M0 / UART8_CTSN_M0 / I2C7_SDA_M3 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 52 | GPIO1_C4 / SPI4_CS1_M0 / PWM11_IR_M2 / I2C2_SDA_M3 / PDM0_CLK1_M0 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO1_D5 / SPI1_CS1_M2 / PDM0_SDI0_M0 | 61 |
| 54 | GPIO1_C6 / PWM15_IR_M2 / I2C4_SDA_M4 / PDM0_CLK0_M0 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO0_C4 / I2C4_SDA_M2 / PDM0_CLK1_M1 / UART0_RX_M0 / PWM2_M0 | 20 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO0_C5 / I2S1_SDI0_M1 / I2C4_SCL_M2 / PWM4_M0 / UART0_TX_M0 | 21 |

</div>
</details>

<details>
    <summary>
        FAN
    </summary>
Connecteur 0.8mm (CN5)

|Épingle |Attribution |   Descriptif |
 :--------: | :---------: | :--------: | 
|1    | VCC5V0_DEVICE_S0 | Puissance de sortie 5V |
|2    | GND | GND | 
|3    | Retour commuté | Connecté au collecteur Q45 et contrôlé par FAN_PWM6_M0 via Q45/Q46; pas une broche directe de niveau logique PWM |
</details>

<details>
    <summary>
        HPOUT
    </summary>
Connecteur 0.8mm (CN4)

|Épingle        | Attribution  | Descriptif|
|:--------: | :---------: | :--------:  | 
|1          | AOR         | Chaîne droite      |
|2          | AOL         | Canal gauche      |
|3          | GND         | GND      |
</details>

<details>
    <summary>
        VRTC
    </summary>

Connecteur 0.8mm(J27)

|Épingle        | Attribution  | Descriptif|
 :--------: | :---------: | :--------: | 
|1          | +         | Électrode positive  |
|2          | -         | électrode négative  |
</details>

<span id="doc-section-5" className="armsom-section-anchor" />

## Début {#getting-started}

<a href="#product-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>Manuel de l'utilisateur CM7s-IO</h2>
            <p>Comment commencer à utiliser votre kit CM7s</p>
        </div>
    </div>
</a>

<span id="doc-section-6" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Matériels de développement {#development-materials}

### Code source SDK {#sdk-source-code}

<div class="cards">
<a href="https://github.com/ArmSoM/manifests" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>- Oui. </h2>
            <p>Construction d'un système Linux</p>
        </div>
    </div>
</a>
<a href="https://github.com/armbian/build" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Armbian </h2>
            <p>Cadre de construction Armbian Linux</p>
        </div>
    </div>
</a>
<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>noyau CM7s</h2>
            <p>Amélioration de Rockchip Linux</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>CM7s uboot</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>

<a href="/fr/advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📕</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>Modèles AI pour puces Rockchip</p>
        </div>
    </div>
</a>
</div>

### Lien de lecteur de nuages {#cloud-drive-link}
Liens Google Drive, y compris les informations sur les logiciels et le matériel:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Lien Google Drive</span>
</a>

### Miroir officiel {#official-mirror}

ArmSoM fournit les images système officielles suivantes. Sélectionnez le dossier de produit et la version d'image correspondant dans le lecteur partagé. [Comment clignoter une image système ?](/getting-start/flash-img)📤📤

Les systèmes suivants ont été testés et vérifiés officiellement par ArmSoM:

| Logo | Descriptif | Télécharger |
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 pour CM7s-IO:** <br/>Images système Debian 12 (Bookworm). Ouvrez le dossier correspondant du produit dans le lecteur partagé; les versions disponibles et les variantes de bureau sont listées là. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS pour CM7s-IO:** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) images système. Sélectionnez l'image correspondante dans le dossier produit du lecteur partagé. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Miroir tiers {#third-party-mirror}

| logo  | Descriptif  | Télécharger|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian pour CM7s-IO:** <br/>  Armbian est un framework de construction informatique qui permet aux utilisateurs de créer des images prêtes à utiliser avec des noyaux de travail basés sur diverses configurations d'ordinateur mono-board. Il fournit une variété d'images pré-construites pour certains ordinateurs pris en charge à une seule carte, généralement basés sur Debian ou Ubuntu. | [Image Armbian](https://armbian.com/boards/armsom-cm7s-io) |

<span id="product-manual" className="armsom-section-anchor" />

## Manuel de l'utilisateur {#user-manual}
### 1. Préparation pour commencer {#1-preparation-for-getting-started}

#### Préparation des outils {#tool-preparation}

Préparez l’alimentation du kit, puis choisissez la mémoire eMMC intégrée ou une carte microSD comme support de démarrage. Le reste du matériel dépend de votre utilisation.

| Utilisation | Matériel à prévoir |
| --- | --- |
| Alimenter le kit | CM7s + CM7s-IO V1.0 et un adaptateur secteur (12 V DC) avec une fiche cylindrique de 5,5 mm de diamètre extérieur, adaptée à la broche centrale de 2,0 mm de la prise. |
| Écrire sur la mémoire eMMC intégrée | Reliez le port USB-C de CM7s-IO à un ordinateur avec un câble USB-C de données. Laissez la carte sous tension pendant l’écriture. |
| Démarrer sur microSD | Une carte microSD (TF) d’au moins 8 Go, de classe 10 ou supérieure, et un lecteur de cartes. |
| Bureau local | Un écran avec entrée HDMI, le câble vidéo correspondant, un clavier et une souris. |
| Accès distant par SSH | Lors de l’installation initiale, configurez le nom d’hôte, le compte utilisateur, le réseau et SSH. Pour une connexion filaire, prévoyez un câble Ethernet. |
| Caméra | Pour l’OV13850 à quatre voies, utilisez [ArmSoM Camera Module 1](./armsom-camera-module1). Pour l’IMX219 à deux voies, choisissez [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) ou [ArmSoM Camera Module 2](./armsom-camera-module2). |
| Écran MIPI | [Display 10 HD](./armsom-display-10-hd) |
| Périphériques en option | Casque filaire de 3,5 mm. Utilisez le microphone intégré pour enregistrer. |

ArmSoM a testé ces cartes SanDisk : microSD de 32 Go pour le développement, cartes de 32 Go pour caméras embarquées ou de surveillance en fonctionnement continu, 8 Go de classe 10, et microSDXC de 128 Go de classe 10 (48 Mo/s).

#### Alimentation électrique {#power-supply}

Branchez l’adaptateur 12 V CC sur la prise cylindrique de CM7s-IO. Le contact central est positif.

#### Compte nécessaire pour se connecter {#account-needed-to-log-in}
| Nom d'utilisateur | Mot de passe
| :----: | :----: |
| root | root | 
| armsom | armsom | 

#### Accessoires {#accessory}

Les accessoires officiels que nous avons conçus pour le ArmSoM-CM7s-IO sont destinés à vous aider à obtenir les meilleures performances de votre ordinateur.

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Affichage-10-hd</h2>
        <p>L'écran tactile 10.1-inch peut être utilisé pour des projets interactifs tels que des systèmes de divertissement et des tableaux de bord d'information.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-camera-module1-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Module caméra1</h2>
        <p>Le module caméra1 est compatible avec l'OV13850 et est un module caméra de faible puissance.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module2" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module2.webp')} alt="ArmSoM Camera Module 2 (IMX219)"/>
    </div>
    <div class="card-content">
        <h2>Module caméra 2</h2>
        <p>Module caméra MIPI CSI-2 de 8 mégapixels équipé d’un capteur Sony IMX219.</p>
    </div>
</div>
</a>

<a href="./sige-active-cooling-kit#cm5-cm7s" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp')} alt="Kit de refroidissement actif ArmSoM · CM5 / CM7S" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Kit de refroidissement actif ArmSoM</h2>
        <p>Kit avec dissipateur thermique et ventilateur pour CM5 / CM7S.</p>
    </div>
</div>
</a>
</div>

### 2. Modes de flashage {#2-choose-burning-method}

<FlashOptions model="cm7s" />

## Tests des interfaces et des performances {#interface-performance-tests}

### 3. Utilisation de l'interface {#3-interface-usage}

Si c'est votre première fois avec le kit CM7s, veuillez vous familiariser avec les produits d'abord. [Interface matérielle CM7s](./armsom-cm7s#hardware-interface) et [Interface matérielle CM7s-IO](./armsom-cm7s#hardware-interface-1), afin que vous puissiez mieux comprendre le contenu suivant.

#### Port de débogage de série 3.1 {#31-debugging-serial-port}

Branchez l’adaptateur USB vers TTL (CH340) sur le connecteur à 40 broches de la carte CM7s-IO. Croisez TX et RX et reliez les deux bornes GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Port UART de débogage de la carte CM7s-IO. Reliez la broche 6 (GND) à GND, la broche 8 (TX) à RX et la broche 10 (RX) à TX.](/img/cm/cm-io-debug-uart.svg)

<figcaption>Avec le bouton RESET à gauche, les broches de droite portent les numéros pairs à partir de 2, de haut en bas.</figcaption>
</figure>

:::tip
Paramètres de communication en série
- Taux de baud : 1500000
- bits de données: 8
- Boutons d'arrêt : 1
- Parité: Aucune
- Contrôle du débit: Aucun 
:::

#### Port Ethernet 3.2 {#32-ethernet-port}

1. D'abord, branchez une extrémité du câble Ethernet dans le port Ethernet de ArmSoM-CM7s-IO et branchez l'autre extrémité dans le routeur, en veillant à ce que le réseau fonctionne correctement.
2. Une fois le système démarré, il attribuera automatiquement une adresse IP à la carte Ethernet via DHCP, sans autre configuration nécessaire.
3. Sur le système ArmSoM-CM7s Linux, la commande de vérification de l'adresse IP est affichée ci-dessous, où fin1 est le nom du périphérique Ethernet.

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: dummy0: <BROADCAST,NOARP> mtu 1500 qdisc noop state DOWN group default qlen 1000
    link/ether 46:fc:71:98:e2:45 brd ff:ff:ff:ff:ff:ff
3: end1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether d6:3c:08:0f:a4:05 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.156/24 brd 192.168.1.255 scope global dynamic noprefixroute end1
       valid_lft 43188sec preferred_lft 43188sec
    inet6 fd45:d3b4:e549::8a2/128 scope global dynamic noprefixroute
       valid_lft 43186sec preferred_lft 43186sec
    inet6 fd45:d3b4:e549:0:54c0:d3b4:6f75:62be/64 scope global dynamic noprefixroute
       valid_lft 5386sec preferred_lft 2686sec
    inet6 fe80::aeef:d7f3:1189:902b/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```
Après le démarrage de CM7s, il y a trois façons de vérifier l'adresse IP :

- Connectez un moniteur HDMI, connectez-vous au système et utilisez le terminal pour entrer dans le `ip a` commande pour vérifier l'adresse IP.
- Connexion à un [debug port série](./armsom-cm7s#31-debugging-serial-port) et utiliser le terminal pour entrer dans le `ip a` commande pour vérifier l'adresse IP.
- Si vous n'avez pas de port série de débogage ou de moniteur HDMI, vous pouvez également vérifier l'adresse IP du port Ethernet du kit CM7s via l'interface de gestion du routeur. Cependant, parfois, l'adresse IP peut ne pas être visible sur le routeur. Si l'adresse IP n'est pas visible, dépanner comme suit:
    - Tout d'abord, vérifiez si le système Linux a commencé normalement. Si le feu vert du kit CM7s est stable, il a généralement démarré correctement.
    - Vérifiez si le câble Ethernet est connecté de façon sécurisée ou essayez un autre câble.
    - Essayez d'utiliser un routeur différent, car des problèmes ont été rencontrés lorsque les routeurs ne peuvent pas attribuer correctement des adresses IP ou que l'adresse IP attribuée ne s'affiche pas sur le routeur.
    - Si aucun autre routeur n'est disponible, vous devrez connecter un moniteur HDMI ou utiliser un port série de débogage pour vérifier l'adresse IP.

:::tip
 Notez que l ' attribution automatique de l ' IP DHCP sur le CM7s ne nécessite aucune configuration. 
:::

4. Utilisez l'utilitaire ping pour vérifier la connectivité réseau.

La commande suivante teste la connectivité réseau. Vous pouvez arrêter le ping en appuyant sur Ctrl+C.
```bash
armsom@armsom:~$ sudo ping -I end1 www.baidu.com
PING www.wshifen.com (103.235.46.96) from 192.168.1.156 end1: 56(84) bytes of data.
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=1 ttl=44 time=311 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=2 ttl=44 time=311 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=3 ttl=44 time=312 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=5 ttl=44 time=312 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=6 ttl=44 time=311 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 5 received, 16.6667% packet loss, time 5021ms
rtt min/avg/max/mdev = 311.040/311.447/311.866/0.296 ms
```
:::tip
 Seuls les utilisateurs réguliers doivent utiliser le sudo; root ne le fait pas. 
:::

#### 3.3 HDMI {#33-hdmi}

CM7s-IO prend en charge HDMI jusqu'à 8Kp60.

1. Connectez le CM7s-IO à un moniteur HDMI en utilisant un câble HDMI.
2. Après le démarrage de Linux, la sortie d'image sur le moniteur HDMI indique que le port HDMI fonctionne correctement.

:::tip
 Note: Bien que de nombreux ordinateurs portables aient un port HDMI, il est généralement uniquement sortie et ne supporte pas l'entrée HDMI. Cela signifie que la sortie HDMI d'un autre périphérique ne peut pas être affichée sur l'écran de l'ordinateur portable. Avant de connecter la sortie HDMI de la carte de développement à un ordinateur portable, assurez-vous que l'ordinateur supporte l'entrée HDMI. S'il n'y a pas d'affichage HDMI, vérifiez d'abord si le système installé comprend un environnement de bureau. Une version serveur n'affiche que le terminal. 
:::

##### Essai d'affichage HDMI-à-VGA {#hdmi-to-vga-display-test}
1. Préparer les accessoires suivants:
- Adaptateur HDMI-à-VGA
- Un câble VGA et un moniteur avec un port VGA

2. Le test d'affichage HDMI-à-VGA est montré ci-dessous.

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">Sige-hdmi-vga</div>


:::tip
 Lorsque vous utilisez la sortie d'affichage HDMI-à-VGA, aucun réglage n'est requis sur le kit CM7s ou dans Linux; la sortie HDMI de la carte de développement doit fonctionner correctement. Si le test échoue, vérifiez l'adaptateur HDMI-à-VGA, le câble VGA et le moniteur.
:::

#### Affichage DP 3.4 (type-C) {#34-dp-display-type-c}

Le port Type-C sur CM7s-IO prend en charge la sortie vidéo DisplayPort (DP). Pour connecter un moniteur à une entrée vidéo de type C, utilisez un câble USB-C à pleine capacité vers USB-C qui prend en charge la transmission vidéo en mode Alt DP. Un câble USB-C uniquement chargé ne peut pas transporter de vidéo.

Pour un moniteur avec une entrée DisplayPort standard, utilisez un câble vidéo USB-C vers DisplayPort qui prend en charge la sortie d'une source de mode Alt DP USB-C vers un moniteur DP.

#### 3.5 USB {#35-usb}

##### Test avec une souris ou un clavier USB {#testing-with-a-usb-mouse-or-keyboard}
1. Connectez un clavier USB à un port USB sur le CM7s.
2. Connectez le CM7s à un moniteur HDMI.
3. Si la souris ou le clavier peut utiliser le système normalement, le port USB fonctionne correctement (une souris ne peut être utilisée qu'avec un système de bureau).

##### Test avec un périphérique de stockage USB {#testing-with-a-usb-storage-device}
1. Tout d'abord, connectez un lecteur flash USB ou un disque dur externe USB à un port USB sur le ArmSoM-CM7s.
2. Exécutez la commande suivante. Si `sdX` périphérique apparaît dans la sortie, le lecteur USB a été détecté avec succès.
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. Utilisez le `mount` commande pour monter le lecteur USB sous `/mnt`, vous pouvez alors voir ses fichiers.

```bash
armsom@armsom:~$ mkdir -p /test
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. Après montage, utiliser `df -h` pour visualiser la capacité d'utilisation et le point de montage du lecteur USB.

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /test
```

##### Caméra USB {#cm7s-usb-camera}

1. Branchez une caméra USB compatible UVC sur un port USB hôte de CM7s-IO.

2. Utilisez `v4l2-ctl --list-devices` pour trouver le nœud de capture de la caméra USB. Cet exemple utilise `/dev/video40`.
```bash
v4l2-ctl --list-devices
v4l2-ctl -d /dev/video40 --list-formats-ext
```

Dans une session de bureau, utilisez la commande suivante pour afficher la prévisualisation avec le décodage matériel. Cet exemple utilise le nœud de capture `/dev/video40`.

```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>

#### 3.6 M.2 Clé M {#36-m2-key-m}

Le CM7s-IO fournit un connecteur M.2 Key M:

- Il y a un connecteur M.2 Key M à l'arrière du produit. La carte dispose d'un trou de montage standard M.2 2280 pour un SSD M.2 2280 NVMe.  
  **<font color='red'>Note : Cette interface M.2 ne supporte pas les SSD M.2 SATA.</font>**

Après avoir connecté le périphérique NVMe, essayez de le monter dans un répertoire nouvellement créé. Une monture réussie indique qu'elle fonctionne.
```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```

#### 3.7 Micro emplacement de carte SD {#37-micro-sd-card-slot}

Le CM7s-IO possède un emplacement standard pour carte microSD embarquée, principalement utilisé comme lecteur de démarrage du système ou pour un stockage supplémentaire.

1. Pour utiliser une carte SD comme lecteur de démarrage du système, insérez la carte SD amorçable préparée dans la fente de carte Micro SD avant de pouvoir être mise en marche sur le tableau. La CM7s démarre à partir de la carte SD d'abord.

2. Pour utiliser la carte SD pour un stockage supplémentaire, suivez les étapes ci-dessous. Tout d'abord, vérifiez les messages de journal générés lorsque la carte SD est insérée:
```bash
armsom@armsom:~$ [  293.228591] mmc_host mmc1: Bus speed (slot 0) = 148500000Hz (slot req 150000000Hz, actual 148500000HZ div = 0)
[  293.309039] dwmmc_rockchip fe2c0000.mmc: Successfully tuned phase to 155
[  293.309114] mmc1: new ultra high speed SDR104 SDHC card at address 0001
[  293.310505] mmcblk1: mmc1:0001 ASTC 7.44 GiB
[  293.326321]  mmcblk1: p1 p2
```
La sortie montre que le système a détecté la carte SD insérée (`mmcblk1`, capacité 7.44 GiB, avec partitions `p1` et `p2`) . Ensuite, vérifiez les informations sur le périphérique de carte SD.

```bash
armsom@armsom:~$ sudo fdisk -l /dev/mmcblk1
Disk /dev/mmcblk1: 7.44 GiB, 7990149120 bytes, 15605760 sectors
Units: sectors of 1 * 512 = 512 bytes
Sector size (logical/physical): 512 bytes / 512 bytes
I/O size (minimum/optimal): 512 bytes / 512 bytes
Disklabel type: gpt
Disk identifier: BDFDC9CF-2FC3-46BB-AF10-C9DF254BB1E2

Device           Start      End  Sectors  Size Type
/dev/mmcblk1p1   32768  1081343  1048576  512M Linux extended boot
/dev/mmcblk1p2 1081344 15605726 14524383  6.9G Linux filesystem
```
La partition du système de fichiers est `/dev/mmcblk1p2`- Oui. Monter la carte SD comme suit:

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/sdcard
armsom@armsom:~$ sudo mount /dev/mmcblk1p2 /mnt/sdcard
[  491.938107] EXT4-fs (mmcblk1p2): recovery complete
[  491.939897] EXT4-fs (mmcblk1p2): mounted filesystem with ordered data mode. Quota mode: disabled.
mount: (hint) your fstab has been modified, but systemd still uses
       the old version; use 'systemctl daemon-reload' to reload.
armsom@armsom:~$ df -h /mnt/sdcard
Filesystem      Size  Used Avail Use% Mounted on
/dev/mmcblk1p2  6.8G  6.6G     0 100% /mnt/sdcard
armsom@armsom:~$ cd /mnt/sdcard/
armsom@armsom:~$ ls
bin   dev  home  lost+found  mnt  proc  run   snap  swapfile  tmp  var
boot  etc  lib   media       opt  root  sbin  srv   sys       usr
```

#### 3.8 Audio {#38-audio}

Branchez un casque filaire de 3,5 mm sur CN4 du CM7S-IO. Le microphone intégré en J9 sert à l’enregistrement.

Le système configure automatiquement la carte son analogique au démarrage. Les commandes ci-dessous la sélectionnent par son identifiant.

##### 1. Lister les cartes son {#1-view-the-systems-sound-cards}

```bash
aplay -l
arecord -l
```

Repérez `rockchipes8388` dans la liste des périphériques de lecture. Le numéro de carte peut changer au redémarrage.

##### 2. Tester les canaux gauche et droit {#2-configure-audio-controls}

La première commande teste chaque canal une fois. La seconde joue un extrait sur le canal droit. Vous pouvez remplacer le chemin par celui de votre fichier WAV.

```bash
speaker-test -D plughw:CARD=rockchipes8388,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8388,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

##### 3. Enregistrer le son {#3-record-audio}

Parlez dans le microphone pendant cinq secondes.

```bash
arecord -D plughw:CARD=rockchipes8388,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

##### 4. Écouter l’enregistrement {#4-play-audio}

```bash
aplay -D plughw:CARD=rockchipes8388,DEV=0 /tmp/mic.wav
```

#### 3.9 40 PIN {#39-40-pin}

Le CM7s fournit un en-tête 40-pin GPIO compatible avec les applications de capteurs les plus couramment disponibles.

##### Utilisation de câbles-armbian {#using-wiring-armbian}

Téléchargez le code source de câblage OP sur la carte de développement: [Câblage-armbien](https://github.com/ArmSoM/wiring-armbian)

- Après avoir téléchargé le code source de câblageOP, créez et installez-le en exécutant les commandes suivantes:
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ chmod +x build
armsom@armsom:~$ sudo ./build
```

- Après la construction complète, éditer `/etc/armbian-release`, changer le nom du conseil d'administration en `'armsom-cm7s'`, puis sauvez et sortez.
```bash
armsom@armsom:~$ sudo vi /etc/armbian-release
BOARD=armsom-cm7s
```

- La production de la `gpio readall` la commande test est montrée ci-dessous.
```bash
 armsom@armsom:~$ sudo gpio readall
 +------+-----+----------+--------+---+  ArmSoM-CM7s +---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |   63 |   0 | I2C8_SDA | (null) | 0 |  3 || 4  |   |        | 5V       |     |      |
 |   62 |   1 | I2C8_SCL | (null) | 0 |  5 || 6  |   |        | GND      |     |      |
 |   39 |   2 | GPIO1_A7 |     IN | 1 |  7 || 8  | 1 | ALT10  | UART2_TX | 3   | 13   |
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | UART2_RX | 4   | 14   |
 |  130 |   5 | GPIO4_A2 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO3_B2 | 6   | 106  |
 |   13 |   7 | GPIO4_A3 |  ALT10 | 1 | 13 || 14 |   |        | GND      |     |      |
 |   18 |   8 | GPIO0_C2 |     IN | 1 | 15 || 16 | 0 | IN     | UART6_RX | 9   | 32   |
 |      |     |     3.3V |        |   | 17 || 18 | 0 | IN     | UART6_TX | 10  | 33   |
 |   42 |  11 | SPI_MOSI |     IN | 0 | 19 || 20 |   |        | GND      |     |      |
 |   41 |  12 | SPI_MISO |     IN | 0 | 21 || 22 | 1 | IN     | GPIO1_B0 | 13  | 40   |
 |   43 |  14 | SPI_SCLK |     IN | 0 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 44   |
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 45   |
 |   57 |  17 | I2C7_SDA | (null) | 0 | 27 || 28 | 0 | (null) | I2C7_SCL | 18  | 56   |
 |   58 |  19 | UART4_TX | (null) | 0 | 29 || 30 |   |        | GND      |     |      |
 |   59 |  20 | UART4_RX | (null) | 0 | 31 || 32 | 1 | IN     | PWM14_M1 | 21  | 138  |
 |  139 |  22 |  CAN1_TX |     IN | 1 | 33 || 34 |   |        | GND      |     |      |
 |   52 |  23 | GPIO1_C4 |  ALT11 | 1 | 35 || 36 | 0 | (null) | GPIO1_D5 | 24  | 61   |
 |   54 |  25 | GPIO1_C6 |     IN | 1 | 37 || 38 | 1 | IN     | UART0_RX | 26  | 20   |
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | UART0_TX | 27  | 21   |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+  ArmSoM-CM7s +---+--------+----------+-----+------+
```

- Réglez la broche GPIO en mode sortie. L'argument est le numéro wPi correspondant à la broche.

```bash
armsom@armsom:~$ sudo gpio mode 5 out
```

- Lisez le niveau logique actuel de la broche correspondante.
```bash
armsom@armsom:~$ sudo gpio read 5
0
```

- Réglez la broche GPIO pour obtenir un niveau élevé. Ensuite, mesurez la tension de la broche avec un multimètre; une lecture de 3.3 V indique le succès.

```bash
armsom@armsom:~$ sudo gpio write 5 1
armsom@armsom:~$ sudo gpio read 5
1
```

- Définissez la broche GPIO pour obtenir un niveau bas. Ensuite, mesurez la tension de la broche avec un multimètre; une lecture de 0 V indique le succès.
```bash
armsom@armsom:~$ sudo gpio write 5 0
armsom@armsom:~$ sudo gpio read 5
0
```

- D'autres broches peuvent être configurées de la même manière ; il suffit de changer le numéro wPi en le nombre correspondant à la broche désirée.

#### 3.10 LED RGB {#310-rgb-led}

Le CM7s possède une LED utilisateur (vert) et un voyant de puissance LED (rouge).

- LED utilisateur Par défaut, il agit comme une LED de battement de cœur et peut être contrôlé par l'utilisateur.

- Indicateur de puissance LED Par défaut, une LED allumée régulièrement indique que le système fonctionne normalement.

La LED utilisateur peut être contrôlée avec les commandes suivantes.

```bash
armsom@armsom:~$ echo 0 > /sys/class/leds/led-green-usr/brightness (off)
armsom@armsom:~$ echo 1 > /sys/class/leds/led-green-usr/brightness (on continuously)
armsom@armsom:~$ echo heartbeat > /sys/class/leds/led-green-usr/trigger (restore heartbeat mode)
```

#### 3.11 RTC {#311-rtc}

- Le CM7s intègre un **LK8563S** Une puce du CCF. Le CM7s-IO possède également un connecteur VRTC embarqué pour une batterie RTC.

```bash
armsom@armsom:~$ sudo dmesg | grep -w rtc
[    2.024480] rtc-hym8563 6-0051: rtc information is invalid
[    2.032951] rtc-hym8563 6-0051: registered as rtc0
[    2.033959] rtc-hym8563 6-0051: setting system clock to 2021-01-01T12:00:00 UTC (1609502400)
```

- Localiser `rtc0`, puis utilisez les commandes suivantes pour définir le temps du système et synchroniser avec `rtc0`.

```bash
// Read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00

// View the current system time
armsom@armsom:~$ date
Tue Apr 28 07:26:38 AM CST 2026

// Set the system time
armsom@armsom:~$ sudo date -s "2026-10-12 10:30:00"
Mon Oct 12 10:30:00 AM CST 2026

// Write the current system time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

// Read the RTC chip's time again
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-10-12 10:30:45.494092+08:00
```

- Si une batterie RTC est connectée, éteint et redémarre le CM7s, alors vérifiez l'heure du RTC. La commande suivante doit montrer que le CCF conserve le temps défini ci-dessus (comme s'il n'avait pas perdu de puissance).
- Si aucune batterie RTC n'est connectée, la commande suivante montrera que le temps a réinitialisé parce que le RTC a perdu de la puissance et ses données.

```bash
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00
```

#### 3.12 MIPI-CSI {#312-mipi-csi}

| Port | Module caméra | Résolution et cadence du capteur |
| --- | --- | --- |
| MIPI-CSI0 · CAM0 (J25) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recadrage)<br/>640×480 @ 30 fps |
| MIPI-CSI0 · CAM0 (J25) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recadrage)<br/>640×480 @ 30 fps |
| MIPI-CSI1 · CAM1 (J12) | [ArmSoM Camera Module 1 (OV13850)](#ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |

:::caution Attention

**Coupez l’alimentation avant de brancher ou de débrancher la nappe.** Choisissez l’overlay selon l’adresse I²C réelle de l’IMX219. Certains modules ArmSoM utilisent aussi `0x10`.

:::

<span id="enable-camera-configuration" className="armsom-section-anchor" />

**Activer la caméra en ligne de commande (tous les systèmes)**

Dans le fichier de démarrage, retirez le `#` en début de ligne pour le port et le module utilisés. Mettez en commentaire les autres lignes de caméra de ce port.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm7s-io.txt
```

```ini
# MIPI-CSI0 · CAM0 (J25)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-raspberry-cam-v2-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-armsom-cam-m2-imx219-cs0-overlay.dtbo

# MIPI-CSI1 · CAM1 (J12)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-armsom-cam-m1-ov13850-cs1-overlay.dtbo
```

**Menu graphique · ArmSoM OS uniquement**

Exécutez `sudo armsom-overlay` dans un terminal. Utilisez les flèches ↑/↓ et la barre d’espace pour décocher l’ancien module et sélectionner le nouveau sur le même port. Appuyez sur Esc, sélectionnez **OK** dans **Review**, puis appuyez sur Enter. Consultez le [guide des overlays](/advanced-manual/overlay#menu-config).

Après avoir enregistré les modifications par l’une ou l’autre méthode, exécutez `sudo reboot`. Si l’overlay est absent, mettez à jour le noyau et les fichiers de l’arbre de périphériques de la carte.

<span id="check-cameras-and-device-nodes" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Identifier les caméras et les nœuds vidéo**

```bash
armsom-camera list
```

Repérez le nœud `/dev/videoN` par modèle et connecteur et utilisez-le dans les commandes ci-dessous.

<span id="tools-and-the-3a-service" className="armsom-section-anchor" />

<details>
<summary>Installer les outils de capture si nécessaire</summary>

Si la commande `gst-launch-1.0` est introuvable, exécutez les commandes suivantes.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Les éditions bureau et Server permettent la capture photo et vidéo. L’aperçu nécessite un bureau graphique. Quittez avec `Ctrl+C`. Arrêtez toutes les captures avant de changer de mode.

##### MIPI-CSI0 · J25 {#cm7s-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#imx219-camera}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

**Mode au démarrage · 3280×2464 @ 15 fps**

**Capturer une image JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=30 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219.jpg
```

**Enregistrer environ 10 secondes de vidéo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=150 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219.mp4
```

**Aperçu sur le bureau (taille de la fenêtre : 820×616)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videoscale ! video/x-raw,width=820,height=616 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Passer à 1920×1080 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30
armsom-camera status --camera imx219
```

**Capturer une image JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219-1080p.jpg
```

**Enregistrer environ 10 secondes de vidéo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
```

**Aperçu sur le bureau (taille de la fenêtre : 960×540)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videoscale ! video/x-raw,width=960,height=540 ! \
    videoconvert ! ximagesink sync=false
```

| IMX219 | Commande |
| --- | --- |
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30` |

**Rétablir le mode par défaut**

```bash
sudo armsom-camera reset --camera imx219
```

</details>

<details>
<summary>MJPEG / AVI · 1920×1080 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videoconvert ! jpegenc ! avimux ! filesink location=imx219.avi
sudo armsom-camera reset --camera imx219
```

</details>

##### MIPI-CSI1 · J12 {#cm7s-io-csi-ov13850}

###### ArmSoM Camera Module 1 (OV13850) {#ov13850-camera}

[ArmSoM Camera Module 1](/armsom-camera-module1)

**Mode au démarrage · 2112×1568 @ 30 fps**

L’exposition automatique peut réduire la cadence et allonger l’enregistrement pour un même nombre d’images.

**Capturer une image JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

**Enregistrer en H.264 (MP4, 300 images)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**Aperçu sur le bureau (taille de la fenêtre : 1056×784)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Passer à 4224×3136 @ 7.5 fps</summary>

```bash
sudo armsom-camera set --camera ov13850 --size 4224x3136 --fps 7.5
armsom-camera status --camera ov13850
```

**Capturer une image JPEG**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**Enregistrer environ 10 secondes de vidéo H.264 (MP4)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=60 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**Aperçu sur le bureau (taille de la fenêtre : 1056×784)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

**Rétablir le mode par défaut**

```bash
sudo armsom-camera reset --camera ov13850
```

</details>

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### Prévisualiser simultanément les deux caméras {#preview-both-cameras-simultaneously}

Téléchargez le [script d'aperçu du double fenêtre CM7s](/files/cm7s-dual-camera-preview.py) au conseil. Dans un terminal local de bureau, entrez son répertoire et lancez :

```bash
sudo apt-get install -y python3-gi gir1.2-gtk-3.0 gir1.2-gstreamer-1.0 gir1.2-gst-plugins-base-1.0
sudo systemctl restart rkaiq_3A.service
python3 cm7s-dual-camera-preview.py
```

Le script cible un écran 1920×1080, avec IMX219 à gauche et OV13850 à droite. Chaque sortie ISP est 640×480, scalée proportionnellement à 960×720 sans recadrage. Mettre à jour la liste des caméras si les numéros de nœud diffèrent. Appuyez sur `Ctrl+C` pour sortir.

Exemple de prévisualisation de la caméra double :

![CM7s IMX219 and OV13850 simultaneous preview](/img/cm/cm7s-dual-camera-preview.webp)

:::tip

Sur le bureau Debian 12, Cheese et guvcview permettent aussi de choisir la caméra et le mode. Voir [Applications de caméra ArmSoM](/advanced-manual/armsom-camera).

:::

#### 3.13 MIPI DSI {#313-mipi-dsi}

L'interface CM7s MIPI-DSI prend en charge les résolutions jusqu'à 2K@60Hz.

1. Connectez le câble ruban comme indiqué ci-dessous.

![cm5-io-display-10-hd](/img/cm/cm5-io-display-10-hd.png)

<div className="armsom-image-caption">cm5-io-affichage-10-hd</div>


2. L'image Linux n'autorise pas la configuration LCD MIPI par défaut. Pour utiliser un écran LCD MIPI, activez-le manuellement.

```bash
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-cm7s-io.txt
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-display-1200x1900-10.1hd-overlay.dtbo
```
Décommentez cette ligne, enregistrez et sortez, puis redémarrez. L'écran LCD devrait s'allumer.

<span id="cm7s-certificates" className="armsom-section-anchor" />

## Certificat de produit {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

![ArmSoM-CM7S : certificat CE, déclaration de conformité du fournisseur pour la FCC et certificat RoHS](/img/cm/cm7s-ce-fcc-rohs.webp)

<div className="armsom-image-caption">cm7s-ce-fcc-rohs</div>

## État des approvisionnements {#supply-statement}

ArmSoM-CM7s sera produit au moins jusqu'en août 2034.

## Acheter des échantillons {#purchase-samples}

Site officiel de ArmSoM : [https://www.armsom.org/product-page/cm7s](https://www.armsom.org/product-page/cm7s)

Magasin officiel AliExpress ArmSoM : [https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869](https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869) 

ArmSoM Taobao Officiel Store: [https://item.taobao.com/item.htm?id=1074292029401](https://item.taobao.com/item.htm?id=1074292029401)

Pour OEM et ODM, veuillez contacter : sales@armsom.org

## Perspectives d'experts {#expert-perspective}

<!-- - [itsfoss ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM7s Powerful Replacement for Raspberry Pi CM4
- [Technically Unsure](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 | Can it outperform Raspberry Pi CM5?
- [Platima Tinkers](https://www.youtube.com/watch?v=p55ehXBBLPE): ArmSoM CM5 review: an RK3576 compute module with true CM4 compatibility
- [sbc compare](https://sbc.compare/83-armsom-cm5-8gb): CM5  Benchmark Comparison on sbc.compare -->

## Cas d'utilisateur {#user-case}

<!-- - [edge machine learning](https://www.armsom.org/post/accelerating-conservation-science-with-armsom-cm5-som): edge machine learning -->


## Annexe {#notes}

:::caution [Protection électrostatique]
1. Avant de manipuler l'appareil, assurez-vous de porter une sangle antistatique ou de prendre des mesures électrostatiques pour éviter les dommages au tableau de développement.
2. L'assemblage doit être effectué dans un environnement sans danger électrostatique, en évitant les opérations dans des conditions sèches et de faible humidité.
3. Lorsqu'il n'est pas utilisé, conserver le dispositif dans un sac antistatique et le conserver dans un environnement à basse humidité, contrôlé à la température appropriée, afin d'éviter une accumulation statique d'électricité.
4. Lors de la manipulation du dispositif, éviter les frictions ou les collisions pour empêcher la production d'électricité statique qui pourrait causer des dommages.
5. Lorsque vous maintenez l'appareil, essayez d'éviter tout contact direct avec les puces du tableau principal pour éviter les dommages statiques.
6. Ne pas brancher ou débrancher des fils ou d'autres dispositifs pendant que l'appareil fonctionne pour éviter les dommages causés par les surtensions électriques.
7. Lors de la connexion ou de la déconnexion des interfaces d'extension GPIO/MIPI, assurez-vous d'éteindre l'alimentation et de débrancher le câble d'alimentation pour éviter les dommages dus au courant électrique.

:::

:::danger [Gestion de la chaleur]

Sans mesures de refroidissement efficaces, la température de surface de la puce principale peut dépasser les degrés 60. Lors de la manipulation de l'appareil, évitez tout contact direct avec la SoC et les inducteurs de puissance environnants pour prévenir les brûlures. Veiller à ce que l'environnement soit bien ventilé pendant l'exploitation afin d'éviter une accumulation de chaleur localisée, ce qui pourrait entraîner une surchauffe. De plus, ne placez pas l'appareil dans la lumière directe du soleil. Il est recommandé de choisir entre les [Résidus de chaleur dédié](./sige-active-cooling-kit#cm5-cm7s), ou des kits de refroidissement tiers basés sur des conditions d'utilisation spécifiques pour assurer une performance de refroidissement optimale.

:::
