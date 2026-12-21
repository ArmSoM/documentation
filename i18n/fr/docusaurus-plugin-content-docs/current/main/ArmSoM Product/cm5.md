---
title: "ArmSoM CM5 | RK3576 Calculer la documentation du module "
description: "ArmSoM CM5 est un module de calcul RK3576 pour des produits embarqués personnalisés, combinant un processeur 8-core, jusqu'à la performance du processeur NPU 6 TOPS, le traitement multimédia et le support de conception de carte porteuse."
keywords: [ArmSoM CM5, RK3576 compute module, system on module, embedded AI, custom carrier board]
sidebar_label: "CM5"
sidebar_position: 5
slug: /armsom-cm5
image: /img/cm/cm5.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-armsom-cm5" className="armsom-section-anchor" />

<ProductIntro model="cm5" title="Introduction du produit: ArmSoM-CM5" />

Découvrez l’ArmSoM-CM5 en 5 minutes.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Aperçu de CM5 {#overview}

Les ArmSoM-CM5 est un module de calcul alimenté par le Rockchip RK3576 deuxième génération 8 nm plate-forme haute performance AIoT. Il intègre un Cortex-A72 quad-core @ 2.2GHz et un Cortex-A53 quad-core @ 1.8GHz , avec un co-processeur NEON dédié, 6 TOPS NPU, et prend en charge jusqu'à 16GB De la mémoire. Il soutient 4 Encodage vidéo K et décodage, dispose d'un riche ensemble d'interfaces et prend en charge divers systèmes d'exploitation.

![ArmSoM-CM5](/img/cm/cm5.png)

<div className="armsom-image-caption">ArmSoM-CM5</div>


:::tip
 Rockchip RK3576
- [ArmSoM-Sige5](./armsom-sige5) Ordinateur de table unique;
- [ArmSoM-CM5](./armsom-cm5) Module de calcul RK3576 CM5, [ArmSoM-CM5-IO](#cm5-io) Tableau d'IR de la compagnie CM5;

En exploitant un écosystème robuste et une variété d'accessoires d'expansion, ArmSoM aide les utilisateurs à passer facilement du concept au prototype à la production de masse, en faisant une plateforme créative idéale pour les fabricants, les rêveurs et les amateurs. 
:::

:::tip
 Il y a un problème avec Pin 21 sur le ArmSoM-CM5 v1.2 ne fonctionne pas correctement, mais il a été corrigé dans v1.3. Les cartes actuellement en vente et celles à publier sont toutes v1.3 ou plus, de sorte que vous pouvez les acheter et les utiliser avec confiance. Nous lancerons également la CM5 v2.0 (version LPDDR4X) plus tard pour accueillir différents points de prix de la mémoire. 
:::

### Caractéristiques principales {#key-specifications}

- **SoC:** Rockchip RK3576
- **CPU:** Intègre le Cortex-A72 quad-core @ 2.2GHz, le Cortex-A53 quad-core @ 1.8GHz, et un coprocesseur NEON dédié.
- **GPU:** ARM Mali G52 MC3 GPU.
- **NPU:** Jusqu'à la puissance de calcul 6 TOPS (INT8), supportant le calcul de précision mixte INT4/INT8/INT16.
- **Codec VPU/Vidéo :**
  - **Décodage :** Prend en charge H.264, H.265, VP9, AV1 et AVS2 jusqu'à 8K@30fps ou 4K@120fps, et le décodage JPEG de haute qualité jusqu'à 4K@60fps.
  - **Encodage :** Prend en charge H.264 et H.265,JPEG jusqu'à 4K@60fps.
- **RAM:** 2/4/8/16GB 32bit LPDDR5 (V1.3) / LPDDR4X (V2.0), avec RK3576 supportant jusqu'à 16GB.
- **Flash :** 32/64/128GB eMMC.
- **WIFI/BT**: embarqués IEEE 802.11a/b/g/n/ac/ax WIFI6 et BT5.3 [Syn43752](https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo)
- **Tension d’entrée du module**: 4.0V recommandés ; ne pas dépasser 5.5V. Courant d’entrée de crête: 3A.
- **Température de fonctionnement:** 0℃ ~ 80℃
- **Poids :** 12g
- **Dimensions:**
    - CM5: 55 x 40 mm x 4.9mm
    - CM5-IO: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 pouces)

### Alimentation du module {#module-power-supply}

| Paramètre | Recommandation |
| --- | --- |
| Tension d’alimentation recommandée | 4.0V DC |
| Limite supérieure de la tension d’entrée | 5.5V : limite à ne pas dépasser, et non tension de fonctionnement recommandée |
| Courant d’entrée de crête | 3A à l’entrée du module, hors carte porteuse et périphériques |

**Peut-on alimenter directement le module en 5V ?**

Concevez l’alimentation pour une tension régulée de 4.0V plutôt que de retenir 5V par défaut. L’entrée du PMIC ne doit pas dépasser 5.5V. L’erreur de sortie du convertisseur DC-DC, le dépassement au démarrage ou les transitoires de charge peuvent franchir cette limite et endommager le PMIC. Prévoyez une marge de tension ; la valeur nominale de l’alimentation ne suffit pas.

L’alimentation doit fournir le courant de crête de 3A du module, avec une marge supplémentaire pour la carte porteuse, les périphériques et les transitoires. Vérifiez la tension, l’ondulation et les dépassements au démarrage et lors des changements de charge à l’entrée du module. Ces valeurs concernent uniquement le module. Respectez les spécifications propres aux connecteurs DC, à l’USB et aux périphériques. Ne raccordez pas une entrée de carte porteuse telle que 12V directement aux broches d’alimentation du module.

Les courants du test de charge CPU sont mesurés dans ces conditions et ne représentent pas les crêtes de toutes les charges. L’alimentation du module doit toujours fournir un courant de crête de 3A.


<span id="doc-section-2" className="armsom-section-anchor" />

## Début {#getting-started}

<a href="#cm5-io-getting-started" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>Manuel de l'utilisateur CM5</h2>
            <p>Comment commencer à utiliser votre module CM5</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Matériel CM5 {#hardware}

### Interface matérielle {#hardware-interface}

![ArmSoM-CM5-front & back](/img/cm/armsom-cm5-front&back1.jpg)

<div className="armsom-image-caption">ArmSoM-CM5-front &amp; retour</div>

![ArmSoM-CM5-rpi-cm4-io](/img/cm/cm5-rpi-cm4-io.png)

<div className="armsom-image-caption">ArmSoM-CM5-rpi-cm4-io</div>


:::tip
- Conçu comme un connecteur de carte à carte.
- En raison des limites de la puce RK3576, elle ne prend en charge que les 1 HDMI et 1 DSI, alors que le Raspberry Pi CM4 supporte jusqu'à 2 HDMI et 2 DSI.
- ArmSoM-CM5 possède un PCIe et un USB3 supplémentaires par rapport au Raspberry Pi CM4.

Vous pouvez utiliser le tableau de bord Raspberry Pi CM4. 
:::

### ArmSoM CM5 vs Raspberry Pi CM4 {#armsom-cm5-vs-raspberry-pi-cm4}

Voici un tableau de comparaison entre ArmSoM CM5 et Raspberry Pi CM4:

| Spécification           | ArmSoM CM5                        | Framboise Pi CM4               |
|-------------------------|----------------------------------|--------------------------------|
| **Processeur**           | **RK3576 SoC**                    | Broadcom BCM2711               |
| **Architecture du processeur**    | **ARM Cortex-A72 et Cortex-A53** | Quad-core ARM Cortex-A72      |
| **GPU**                 | **ARM Mali G52 MC3 GPU**          | VidéoCore VI                   |
| **Mémoire**              | **Jusqu'à 16GB LPDDR5 (V1.3) / LPDDR4X (V2.0)**             | 1GB, 2GB, 4GB, 8GB LPDDR4      |
| **Stockage**             | Stockage eMMC (capacités optionnelles) | Pas de stockage intégré, supporte les cartes microSD |
| **Affichage de la sortie**      | 1x HDMI 2.1, 1x DP               | 2x HDMI 2.0                    |
| **Résolution vidéo**    | **Prend en charge 4K@120fps**            | Prend en charge 4K@30fps              |
| **Interface réseau**   | PHY Gigabit embarqué avec signaux MDI exposés | Port Ethernet Gigabit 1x       |
| **Ports USB**           | USB/DP + USB/PCIe/SATA multiplexage; voir notes d'interface   | 1x USB 2.0                  |
| **GPIO**                | GPIO exposé par des connecteurs; CM5-IO fournit l'en-tête de broche 40 | 40-PIN GPIO                    |
| **Élargissement**       | PCIe0/SATA0 + PCIe1/SATA1/USB3     | 1x PCIe 2.0                    |
| **Interface caméra**    | 1x 4-lane MIPI CSI, 1x 2-lane MIPI CSI | 1x 4-lane MIPI CSI, 1x 2-lane MIPI CSI |
| **Interface d'affichage**   | 1x 4-lane MIPI DSI                | 2x 4-lane MIPI DSI             |
| **Puissance**         | 4.0V recommandés ; ne pas dépasser 5.5V | 5V                             |
| **Dimensions**          | 55mm x 40mm                       | 55mm x 40mm                    |
| **Support du système d'exploitation** | Debian, Android, Ubuntu, etc. | Raspberry Pi OS, Ubuntu, autres|
| **Cas d'utilisation principale**   | Développement AI, systèmes embarqués, contrôle industriel, projets de bricolage, éducation, IoT | Projets de bricolage, éducation, IdO, etc. |

### Schéma de bloc CM5 {#cm5-block-diagram}

![ArmSoM-CM5-product](/img/cm/cm5-product.png)

<div className="armsom-image-caption">Produit ArmSoM-CM5</div>


### Spécifications matérielles {#hardware-spec}

<table>
    <thead>
        <tr>
            <th>Catégorie</th>
            <th>Fonction</th>
      </tr>
    </thead>
    <tbody align="left">
    <tr>
            <th>SoC</th>
            <th><li>Rockchip RK3576</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3576 Quad-core Cortex-A72@2.2GHz et Quad-core Cortex-A53@1.8GHz, 8nm processus</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>ARM Mali G52 MC3 GPU</li><li>Entièrement compatible avec OpenGL ES 1.1, 2.0 et 3.2, OpenCL jusqu'à 2.0 et Vulkan 1.1. Moteur matériel dédié 2D avec MMU maximise les performances d'affichage et assure un fonctionnement très fluide.</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8</li><li>Prise en charge INT4, INT8, INT16, FP16, BF16 et TF32 précision mixte</li><li>Supporte les cadres d'apprentissage profond : TensorFlow, Caffe, TFLite, PyTorch, ONNX, Android NN, etc.</li></th>
        </tr>
         <tr>
            <th>VPU/Codec</th>
            <th><li>Décodage du matériel: supporte les systèmes H.264, H.265, VP9, AV1 et AVS2 jusqu'à 8K@30fps ou 4K@120fps, et le décodage JPEG de haute qualité jusqu'à 4K@60fps.</li><li>Encodage matériel: supporte H.264 et H.265,JPEG jusqu'à 4K@60fps.</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>ISP, 16MP</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>2GB/4GB/8GB/16GB (jusqu'à 16GB) 32-bit LPDDR5 (V1.3) / LPDDR4X (V2.0)</li></th>
        </tr>
        <tr >
            <th>Flash</th>
            <th><li>32/64/128GB eMMC</li><li>Extension microSD par un emplacement de carte de support</li><li>PCIe 2.1 ×1 NVMe SSD par la prise M-Key M.2 sur CM5-IO</li></th>
        </tr>
        <tr>
            <th>Affichage</th>
            <th><li>1x HDMI OUT 2.1, supporte 4K@120fps</li><li>1x MIPI Résolution DSI jusqu'à 2560×1600@60Hz</li><li>1x DP Résolution 1.4 jusqu'à 4K@120fps</li></th>
        </tr>
        <tr>
            <th>Appareil photo</th>
            <th><li>1x 4Lanes MIPI CSI, jusqu'à 2.5Gbps par voie</li><li>1x 2Lanes MIPI CSI, jusqu'à 2.5Gbps par voie</li></th>
        </tr>
        <tr>
            <th>Réseau</th>
            <th>
              <li>PHY Ethernet Gigabit (famille RTL8211F), avec des signaux différentiels MDI exposés par le connecteur de carte à carte; la prise RJ45 est sur le support</li>
               <li>A bord de l'IEEE 802.11a/b/g/n/ac/ax WIFI6 et BT5.3 <a href="https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo">Syn43752</a></li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>Interfaces 2 multiplexées PCIe 2.1 ×1 (jusqu'à 5GT/s); voir les notes d'interface ci-dessous</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>Groupe d'interface 1 USB 3.2 Gen1 / DP (mode Alt type C)</li><li>1 supplémentaire USB 3.2 Gen1 interface multiplexée avec PCIe1 / SATA1; les deux groupes ont des signaux USB 2.0 de compagnie, sous réserve de restrictions de multiplexage</li></th>
        </tr>
        <tr>
            <th>Audio</th>
            <th><li>SPDIF_Tx x1</li><li>Audio analogique gauche/droite fourni par le codec ES8388 sur CM5-IO</li><li>I2S x1</li></th>
        </tr>
         <tr>
            <th rowspan="3">Autres</th>
            <th ><li>UART DEBUG x1</li><li>FAN x1</li><li>CCF x1</li></th>
        </tr>
    </tbody>
</table>

### Interfaces de module et multiplexage {#module-interfaces}

Sur la base des schémas CM5 V1.3 et CM5-IO V1.1 et de la feuille de données RK3576 V1.0 (pages 16–20). Les limites de puces ne signifient pas la disponibilité simultanée de chaque interface; le fonctionnement réel dépend du câblage de carte porteuse et de la configuration du logiciel.

| Groupe d'interface | Fonctions disponibles | Restrictions |
| --- | --- | --- |
| USBDP | USB 3.2 Gen1 (5Gbps) / DP 1.4, avec mode Alt type-C | DP jusqu'à 4K@120Hz; USB et DP partagent des voies à grande vitesse et nécessitent une configuration de voies correspondante |
| Combo PHY0 | PCIe 2.1 ×1 / SATA 3.1 | Sélectionnez une; PCIe jusqu'à 5GT/s, SATA jusqu'à 6GT/s |
| Combo PHY1 | PCIe 2.1 ×1 / SATA 3.1 / USB 3.2 Gen1 | Sélectionnez un; sélectionner PCIe1 ou SATA1 désactive à la fois USB3 OTG1 et son compagnon USB2 OTG1 |
| HDMI | HDMI 2.1, jusqu'à 4K@120Hz | CM5-IO fournit une socket HDMI; le multiplexage de niveau de puce HDMI/eDP ne permet pas à lui seul d'établir le support de support pour eDP |
| MIPI DSI | 1×4-lane D-PHY, jusqu'à 2560×1600@60Hz | Nécessite un réglage de panneau compatible, des pilotes et du câblage |
| MIPI CSI | 1×4-lane + 1×2-lane | Comme routé sur CM5-IO |

CM5-IO utilise PCIe0 pour M.2 et le mode USB de l'autre interface combo pour son hub USB. Les connecteurs microSD, M.2, 40-pin, ventilateur et casque sont sur le support; le module expose les signaux correspondants. USB 3.2 Gen1 est aussi communément appelé USB 3.0 (5Gbps).

### Schéma de bloc RK3576 {#rk3576-block-diagram}
<details>
    <summary>
        Schéma de bloc RK3576
    </summary>
    <img
  src="/img/sige/rk3576.png"
  alt="rk3576 block diagram"
  className="session-details-live-video"/>
</details>

### Définitions des épingles de matériel {#hardware-pin-definitions}

![ArmSoM-cm5-pinlist](/img/cm/cm5-pinlist.png)

<div className="armsom-image-caption">ArmSoM-cm5-pinlist</div>


### Caractéristiques électriques {#electrical-characteristics}
Voici un tableau montrant la consommation actuelle de ArmSoM-CM5 et ArmSoM-CM5-IO dans différents états :

| - Non, c'est pas vrai. | Produit | SoC | Tension d'entrée en courant continu | Courant de veille (interface OS) | Courant d'extinction | Courant maximal (essai de résistance du processeur) |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | CM5 | RK3576 | 4.0 V | 350 mA | 0.1 mA | 1040 mA |
| 4 | CM5-IO | RK3576 | 12.0 V | 480 mA | 27 mA | 735 mA |

La tension d'entrée recommandée du module CM5 est 4.0V et ne doit pas dépasser 5.5V. Le tableau conserve les mesures de consommation d'énergie originales. L'entrée CM5-IO 12.0V fait référence à l'entrée de la carte de transport, et non à l'alimentation du module; suivez les exigences d'alimentation CM5-IO ci-dessous.


## Introduction du produit CM5-IO {#cm5-io}

La CM5-IO est la carte IO pour la ArmSoM CM5, avec des dimensions de 100x80x29 mm. Il s'agit d'un ordinateur miniature d'IA conçu spécifiquement pour les fabricants, les apprenants et les développeurs, permettant l'application rapide de la technologie d'IA à divers appareils intelligents.

<span id="cm5-io-doc-section-1" className="armsom-section-anchor" />

## Informations matérielles CM5-IO {#cm5-io-hardware-information}

### Spécifications du matériel {#cm5-io-hardware-specifications}

La carte CM5-IO est une carte d'extension spécialement conçue pour le module de calcul CM5, qui vise à aider au développement de systèmes et de cartes intégrées.

- Sortie 1x HDMI, sortie 1x Typec(DP)
- 4x USB 3.0 Type-A, élargi par un hub RTS5411S partageant un lien en amont USB 3.0
- Gigabit Ethernet RJ45 avec robinets PoE exposés à J5; l'alimentation PoE nécessite un module d'alimentation PoE compatible
- Mode de flashage et de périphérique du micrologiciel via USB Type-C
- GPIO: En-tête 40-PIN
- Connecteur de puissance: Prise de barrique DC pour entrée de puissance 12V, diamètre extérieur 5.5mm, diamètre intérieur 2.0mm, centre positif, négatif extérieur
- Extension: M.2 (M-key, prend en charge PCIe), microSD
- MIPI DSI: 1x 4-lane MIPI DSI, capacité de puce jusqu'à 2560×1600@60Hz, sous réserve de la prise en charge du panneau et du logiciel
- MIPI CSI0: 1x 4-lane MIPI CSI, chaque voie jusqu'à 2.5Gbps
- MIPI CSI1: 1x 2-lane MIPI CSI, chaque voie jusqu'à 2.5Gbps
- Autres: HPOUT, FAN, VRTC
- Plage de tension: 5V-23V
- Dimensions: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 pouces)
- Poids : 65.2g

### Interfaces matérielles {#cm5-io-hardware-interfaces}

![ArmSoM-cm5-io](/img/cm/cm5-io-layout.png)

<div className="armsom-image-caption">ArmSoM-cm5-io</div>


:::tip
 La carte cm5-io utilise une alimentation électrique à courant continu 12V. 
:::

### Définition de la broche {#cm5-io-pin-definition}

<details>
    <summary>
        En-tête 40-PIN
    </summary>
<div className='gpio_style'>

| Numéro GPIO |  Fonction |   Épingle    |  Épingle     |  Fonction  | Numéro GPIO |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
| |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |      |  
|140| CAN1_RX_M2 / I2C3_SDA_M0 / UART2_RX_M1 / GPIO4_B4_d   | <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |      |
|141| CAN1_TX_M2 / I2C3_SCL_M0 / UART2_TX_M1 / GPIO4_B5_d   |  <div className='green'>5</div>  | <div className='black'>6</div>  |GND | -           |
|20| PWM0_CH0_M0 / GPIO0_C4_d  |  <div className='green'>7</div>  | <div className='green'>8</div>  |  <div className='orange-txt'>UART0_TX_M0</div> / GPIO0_D4_u |28|
|  - |   GND    |  <div className='black'>9</div>  | <div className='green'>10</div> |  <div className='orange-txt'>UART0_RX_M0</div> / GPIO0_D5_u |     29      |
| - |  -   | <div className='green'>11</div>  | <div className='green'>12</div> | -    |     -     |
|-|- | <div className='green'>13</div>  | <div className='black'>14</div> |    GND     |             |
| - | - | <div className='green'>15</div>  | <div className='green'>16</div> | GPIO2_D1_d /  UART4_RX_M0 / I2C6_SDA_M2 / PWM2_CH1_M2  | 89 |
|  |  +3.3V | <div className='red'>17</div> | <div className='green'>18</div> |   GPIO2_D0_d / UART4_TX_M0 / I2C6_SCL_M2 / PWM2_CH0_M2  |88|
| 97 |  I2C7_SDA_M1 / SPI3_MOSI_M0 / UART3_RX_M0 / GPIO3_A1_d | <div className='green'>19</div>  | <div className='black'>20</div> |    GND     |  - |
| 98 |  CAN1_TX_M3 / SPI3_MISO_M0 / SPDIF_RX1_M1 / UART3_CTSN_M0 / GPIO3_A2_d  | <div className='green'>21</div>  | <div className='green'>22</div> | SARADC_VIN4 |  - |
| 96 |  I2C7_SCL_M1 / SPI3_CLK_M0 / UART3_TX_M0 / GPIO3_A0_d  | <div className='green'>23</div>  | <div className='green'>24</div> | GPIO3_A3_d / CAN1_RX_M3 / SPI3_CSN0_M0  / UART3_RTSN_M0 / SPDIF_TX1_M1 | 99|
|- |  GND | <div className='black'>25</div>  | <div className='green'>26</div> | - | - |
|  111 |  I2C4_SDA_M3 / UART2_RX_M2 / GPIO3_B7_d |  <div className='green'>27</div>  | <div className='green'>28</div> | GPIO2_D6_d / PWM2_CH6_M2 / SAI3_MCLK_M2  | 94 |
|112| I2C4_SCL_M3 / UART2_TX_M2 / GPIO3_C0_d  | <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |      -     |
|126|   SPI3_MOSI_M1 / PWM2_CH6_M3 / GPIO3_D6_d| <div className='green'>31</div>  | <div className='green'>32</div> | -  | -  |
| -  | - | <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |  -    |
| -  | -   | <div className='green'>35</div>  | <div className='green'>36</div> |  - |   - |
| - | - | <div className='green'>37</div> | <div className='green'>38</div> |  -    |   -   |
| -|  GND | <div className='black'>39</div>  | <div className='green'>40</div> | -   |     -     |

</div>
</details>

:::note
 Shared 40-pin et le signal de ventilateur Pin 28 actions `PWM2_CH6_M2 / SAI3_MCLK_M2` avec contrôle du ventilateur; ces fonctions ne peuvent pas être configurées simultanément en tant que deux fonctions indépendantes. A `-` dans le tableau indique une fonction non exposée sur ce support et ne doit pas être traitée comme un GPIO disponible. Pin 22 est une entrée ADC, pas une entrée numérique à usage général GPIO. 
:::


<details>
    <summary>
        FAN
    </summary>
Connecteur 0.8mm(CN32)

|Épingle |Attribution |   Descriptif |
 :--------: | :---------: | :--------: | 
|1    | VCC_5V0 | Puissance output 5V |
|2    | GND | GND |
|3    | Retour du ventilateur commuté | Connecté au capteur Q45 et contrôlé par Q45/Q46; pas une sortie directe de niveau logique PWM |
</details>

<details>
    <summary>
        HPOUT
    </summary>
Connecteur 0.8mm(CN3)

|Épingle        | Attribution  | Descriptif|
 :--------: | :---------: | :--------: | 
|1          | AOR         | canal droit      |
|2          | AOL         | canal gauche      |
|3          | GND         | GND          |
</details>

<details>
    <summary>
        VRTC
    </summary>

Connecteur 0.8mm(J27)

|Épingle        | Attribution  | Descriptif|
 :--------: | :---------: | :--------: | 
|1          | +         | Pôle positif      |
|2          | -         | Pôle négatif    |
</details>

<details>
    <summary>
        La valeur de la valeur ajoutée est calculée en fonction de la valeur de la valeur ajoutée.
    </summary>

| Épingle  | Attribution | Descriptif |
| :--: | :--------: | :---------: |
|  1   |    VC1     |     TX1     |
|  2   |    VC2     |     RX1     |
|  3   |    VC3     |     TX2     |
|  4   |    VC4     |     RX2     |

</details>


<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ressources {#resources}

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
            <h2>noyau CM5</h2>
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
            <h2>CM5 uboot</h2>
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

### Image officielle {#official-image}

ArmSoM fournit les images système officielles suivantes. Sélectionnez le dossier de produit et la version d'image correspondant dans le lecteur partagé. [Comment faire pour flasher l'image](/getting-start/flash-img)📤

#### Télécharger {#download}

Les systèmes suivants ont été testés et vérifiés par le responsable ArmSoM:

Adresse du disque réseau : 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Lien Google Drive</span>
</a>

| logo  | Descriptif  | Télécharger|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 pour CM5:** <br/>Images système Debian 12 (Bookworm). Ouvrez le dossier correspondant du produit dans le lecteur partagé; les versions disponibles et les variantes de bureau sont listées là. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android14 pour CM5 :** <br/>Rendez votre appareil plus personnel, protégé et accessible avec la dernière mise à jour OS. Amélioration de la qualité des photos, de nouveaux thèmes et fonds d'écran générés par l'IA. Mise à jour de la confidentialité pour votre santé, sécurité et données. Et des fonctionnalités d'accessibilité élargies. |[Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS pour CM5:** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) images système. Sélectionnez l'image correspondante dans le dossier produit du lecteur partagé. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Système de tiers   {#third-party-system}

| logo  | Descriptif  | Télécharger|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian pour CM5 :** <br/>  Armbian est un cadre de construction informatique qui permet aux utilisateurs de créer des images prêtes à utiliser avec des noyaux de travail dans des configurations d'espaces variables pour différents ordinateurs à carte unique. Il fournit diverses images pré-construire pour certaines cartes prises en charge. Ce sont généralement Debian ou Ubuntu aromatisés. |**CM5-IO**:[image armbian](https://armbian.com/boards/armsom-cm5-io)   <br/>  **CM5-RPI-CM4-IO**:[image armbian](https://armbian.com/boards/armsom-cm5-rpi-cm4-io)   |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **ubuntu-rockchip pour CM5 :** <br/> Ce projet vise à fournir une expérience Ubuntu par défaut pour les appareils Rockchip RK3588. Commencez dès aujourd'hui avec un serveur Ubuntu ou une image de bureau pour un environnement familier. | [image ubuntu-rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
| ![Maskrom Studio](/img/maskrom-studio-logo.png) | **Windows on Arm pour CM5-IO (UEFI communautaire)** <br/> Windows 11 23H2 démarre depuis l’eMMC avec [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) 0.6.2 ou ultérieur. [woa-rk3576](https://github.com/gahingwoo/woa-rk3576) à partir de 0.6.3 (WinPE) et Maskrom Studio à partir de 0.2.6 acceptent 32, 64 et 128 Go. L’installation a été testée sur un CM5-IO avec le module de 32 Go. Les configurations de 64 et 128 Go ont uniquement été vérifiées en CI. Projet communautaire sans assistance d’ArmSoM. [Installation et matériel pris en charge](../Getting%20Started/16.windows-on-arm-cm5-io.md) | **CM5-IO** <br/> [Micrologiciel UEFI](https://github.com/gahingwoo/edk2-rk3576/releases/latest) <br/> [Pilotes Windows](https://github.com/gahingwoo/woa-rk3576/releases/latest) <br/> [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases/latest) |

### Matériel  {#hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Ressources matérielles CM5</span>
</a>
<br/>

[Table à broches ArmSoM-CM5](https://docs.google.com/spreadsheets/d/1TFBTV2u73eYIFKA2MqlkeFjA-SvN_Uhu/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true) - table à broches

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>CM5</h2>
                <p>C'est un problème. 2 D</p>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📗</i>
            </div>
            <div class="content">
                <h2>CM5-IO</h2>
                <p>C'est une question de politique. 2 D,SMD</p>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Fiche technique</h2>
            <p>ic, fiche technique de connexion</p>
        </div>
    </div>
</a>
</div>

<span id="cm5-io-doc-section-2" className="armsom-section-anchor" />

### Ressources CM5-IO {#cm5-io-resources}

#### Code source SDK {#cm5-io-sdk-source-code}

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

<a href="https://github.com/ArmSoM/rk3576-andriod-sdk" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Android14 SDK</h2>
            <p>Amélioration de Rockchip Android</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>noyau CM5</h2>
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
            <h2>CM5 uboot</h2>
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

#### Images officielles {#cm5-io-official-images}

ArmSoM fournit les images système officielles suivantes. Sélectionnez le dossier de produit et la version d'image correspondant dans le lecteur partagé. [Comment faire pour flasher l'image](/getting-start/flash-img)📤

##### Télécharger {#cm5-io-download}

Les systèmes suivants ont été testés et vérifiés par le responsable ArmSoM:

Adresse du disque réseau : 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Lien Google Drive</span>
</a>

| Logo | Descriptif | Télécharger |
|:----:|:-----------:|:--------:|
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 pour CM5-IO:** <br/>Images système Debian 12 (Bookworm). Ouvrez le dossier correspondant du produit dans le lecteur partagé; les versions disponibles et les variantes de bureau sont listées là. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS pour CM5-IO:** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) images système. Sélectionnez l'image correspondante dans le dossier produit du lecteur partagé. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Android](/img/sige/android.png) | **Android 14 pour CM5:** <br/> La dernière mise à jour OS rend votre appareil plus personnalisé, sécurisé et accessible. Il offre une meilleure qualité de photo, de nouveaux thèmes et des fonds d'écran générés par l'IA. Les mises à jour de confidentialité protègent votre santé, votre sécurité et vos données tout en élargissant les fonctionnalités d'accessibilité. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

#### Images de tiers {#cm5-io-third-party-images}

| Logo | Descriptif | Télécharger |
|:----:|:-----------:|:--------:|
| ![armbian-logo](/img/armbian-logo.png) | **Armbian pour CM5:** <br/> Armbian est un cadre de construction qui permet aux utilisateurs de créer des images prêtes à utiliser avec un noyau de travail basé sur diverses configurations d'espace utilisateur pour les ordinateurs mono-board. Il fournit une variété d'images pré-construites pour certains SBC pris en charge, généralement basées sur Debian ou Ubuntu. | [Image Armbian](https://armbian.com/boards/armsom-cm5-io) |
| ![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4) | **Ubuntu-Rockchip pour CM5:** <br/> Ce projet vise à fournir l'expérience Ubuntu par défaut pour les appareils Rockchip RK3588. Commencez immédiatement en choisissant le serveur ou l'image de bureau Ubuntu approprié et profitez d'un environnement familier. | [Image Ubuntu-Rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |
| ![Maskrom Studio](/img/maskrom-studio-logo.png) | **Windows on Arm pour CM5-IO (UEFI communautaire)** <br/> Windows 11 23H2 démarre depuis l’eMMC avec [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) 0.6.2 ou ultérieur. [woa-rk3576](https://github.com/gahingwoo/woa-rk3576) à partir de 0.6.3 (WinPE) et Maskrom Studio à partir de 0.2.6 acceptent 32, 64 et 128 Go. L’installation a été testée sur un CM5-IO avec le module de 32 Go. Les configurations de 64 et 128 Go ont uniquement été vérifiées en CI. Projet communautaire sans assistance d’ArmSoM. [Installation et matériel pris en charge](../Getting%20Started/16.windows-on-arm-cm5-io.md) | [Micrologiciel UEFI](https://github.com/gahingwoo/edk2-rk3576/releases/latest) <br/> [Pilotes Windows](https://github.com/gahingwoo/woa-rk3576/releases/latest) <br/> [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases/latest) |

#### Matériel {#cm5-io-hardware-resources}

Obtenez des schémas, des PCB, des DXF et d'autres documents matériels pour le kit de développement cm5-io pour démarrer rapidement votre développement.


<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Ressources matérielles CM5</span>
</a>
<br/>

[Table à broches ArmSoM-CM5](https://docs.google.com/spreadsheets/d/1TFBTV2u73eYIFKA2MqlkeFjA-SvN_Uhu/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true) - table à broches

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>CM5</h2>
                <p>C'est un problème. 2 D</p>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📗</i>
            </div>
            <div class="content">
                <h2>CM5-IO</h2>
                <p>C'est une question de politique. 2 D,SMD</p>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Fiche technique</h2>
            <p>ic, fiche technique de connexion</p>
        </div>
    </div>
</a>
</div>


<span id="product-manual" className="armsom-section-anchor" />

## Manuel de l'utilisateur CM5 {#cm5-manual}

<span id="cm5-io-doc-section-3" className="armsom-section-anchor" />

### Commencer {#cm5-io-getting-started}

:::tip
 Dans le texte suivant, "CM5 Kit" désigne CM5 + CM5-IO. 
:::

#### Préparation des outils {#cm5-io-tools-preparation}

Préparez l’alimentation du kit, puis choisissez la mémoire eMMC intégrée ou une carte microSD comme support de démarrage. Le reste du matériel dépend de votre utilisation.

| Utilisation | Matériel à prévoir |
| --- | --- |
| Alimenter le kit | CM5 + CM5-IO V1.1 et un adaptateur secteur (12 V DC) avec une fiche cylindrique de 5,5 mm de diamètre extérieur, adaptée à la broche centrale de 2,0 mm de la prise. |
| Écrire sur la mémoire eMMC intégrée | Reliez le port USB-C de CM5-IO à un ordinateur avec un câble USB-C de données. Laissez la carte sous tension pendant l’écriture. |
| Démarrer sur microSD | Une carte microSD (TF) d’au moins 8 Go, de classe 10 ou supérieure, et un lecteur de cartes. |
| Bureau local | Un écran avec entrée HDMI, le câble vidéo correspondant, un clavier et une souris. |
| Accès distant par SSH | Lors de l’installation initiale, configurez le nom d’hôte, le compte utilisateur, le réseau et SSH. Pour une connexion filaire, prévoyez un câble Ethernet. |
| Caméra | Pour l’OV13850 à quatre voies, utilisez [ArmSoM Camera Module 1](./armsom-camera-module1). Pour l’IMX219 à deux voies, choisissez [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) ou [ArmSoM Camera Module 2](./armsom-camera-module2). |
| Écran MIPI | [Display 10 HD](./armsom-display-10-hd) |
| Périphériques en option | Le câble audio, la pile RTC et le ventilateur se branchent chacun sur un connecteur vertical au pas de 0,8 mm. Choisissez les accessoires utiles. |

ArmSoM a testé ces cartes SanDisk : microSD de 32 Go pour le développement, cartes de 32 Go pour caméras embarquées ou de surveillance en fonctionnement continu, 8 Go de classe 10, et microSDXC de 128 Go de classe 10 (48 Mo/s).

#### Alimentation électrique {#cm5-io-power-supply}

Branchez l’adaptateur 12 V CC sur la prise cylindrique de CM5-IO. Le contact central est positif.

<span id="doc-section-6" className="armsom-section-anchor" />

#### Accessoires {#accessories}

Les accessoires officiels conçus pour le ArmSoM-CM5-IO sont destinés à vous aider à atteindre des performances optimales à partir de votre ordinateur.

<div class="cards cards--two-column">

<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Affichage-10-HD</h2>
        <p>Un écran tactile 10.1-inch, idéal pour des projets interactifs tels que les systèmes de divertissement et les tableaux de bord d'information.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-camera-module1-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Module caméra 1</h2>
        <p>Le module de caméra 1, compatible avec le capteur OV13850, est un module de caméra de faible puissance.</p>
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

#### Modes de flashage {#cm5-io-choosing-a-flashing-method}

<FlashOptions model="cm5" />

## Tests des interfaces et des performances {#interface-performance-tests}

<span id="cm5-io-doc-section-4" className="armsom-section-anchor" />

### Utilisation de l'interface {#cm5-io-interface-usage}

Si vous utilisez le Kit CM5 pour la première fois, veuillez vous familiariser avec le [interfaces matérielles](#cm5-io-hardware-interfaces) de chaque produit, ce qui vous aidera à mieux comprendre le contenu suivant.

#### Déboguement du port sériel {#cm5-io-debugging-serial-port}

Branchez l’adaptateur USB vers TTL sur le connecteur à 40 broches de la carte CM5-IO. Croisez TX et RX et reliez les deux bornes GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Port UART de débogage de la carte CM5-IO. Reliez la broche 6 (GND) à GND, la broche 8 (TX) à RX et la broche 10 (RX) à TX.](/img/cm/cm-io-debug-uart.svg)

<figcaption>Avec le bouton RESET à gauche, les broches de droite portent les numéros pairs à partir de 2, de haut en bas.</figcaption>
</figure>

#### Port Ethernet {#cm5-io-ethernet-port}

1. D'abord, insérez une extrémité du câble Ethernet dans le port Ethernet du kit CM5 et connectez l'autre extrémité au routeur, en assurant le bon fonctionnement du réseau.
2. Une fois le système démarré, une adresse IP sera automatiquement attribuée à la carte Ethernet via DHCP, sans configuration supplémentaire nécessaire.
3. Pour afficher l'adresse IP du système Linux sur le kit CM5, utilisez la commande suivante :

```
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: end0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c6:9c:b0:7e:2b:1f brd ff:ff:ff:ff:ff:ff permaddr aa:a6:84:1b:0d:21
    inet 192.168.10.78/24 brd 192.168.10.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 86221sec preferred_lft 86221sec
    inet6 fe80::5bb0:d96f:926d:b334/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
3: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether cc:64:1a:33:b5:40 brd ff:ff:ff:ff:ff:ff
4: wlan1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether ce:64:1a:33:b5:40 brd ff:ff:ff:ff:ff:ff
```

Après le démarrage du kit CM5, il y a trois façons de vérifier l'adresse IP :

- Connectez un moniteur HDMI, connectez-vous au système et utilisez le terminal pour entrer dans le `ip a` commande pour vérifier l'adresse IP.
- Connexion à un [debug port série](#cm5-io-debugging-serial-port) et utiliser le terminal pour entrer dans le `ip a` commande pour vérifier l'adresse IP.
- Si vous n'avez pas de port série de débogage ou de moniteur HDMI, vous pouvez également vérifier l'adresse IP du port Ethernet du kit CM5 via l'interface de gestion du routeur. Cependant, parfois, l'adresse IP peut ne pas être visible sur le routeur. Si l'adresse IP n'est pas visible, dépanner comme suit:
    - Tout d'abord, vérifiez si le système Linux a commencé normalement. Si le feu vert du kit CM5 est stable, il a généralement démarré correctement.
    - Vérifiez si le câble Ethernet est connecté de façon sécurisée ou essayez un autre câble.
    - Essayez d'utiliser un routeur différent, car des problèmes ont été rencontrés lorsque les routeurs ne peuvent pas attribuer correctement des adresses IP ou que l'adresse IP attribuée ne s'affiche pas sur le routeur.
    - Si aucun autre routeur n'est disponible, vous devrez connecter un moniteur HDMI ou utiliser un port série de débogage pour vérifier l'adresse IP.

:::tip
 Notez que l'attribution automatique de l'IP DHCP sur le kit CM5 ne nécessite aucune configuration. 
:::

4. Utilisez le `ping` outil pour vérifier la connectivité réseau.

La commande de tester la connectivité réseau est montrée ci-dessous. Vous pouvez interrompre le `ping` commande en appuyant sur `Ctrl+C`.

```bash
armsom@armsom:~$ ping www.baidu.com
PING www.a.shifen.com (183.2.172.185): 56 data bytes
64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
^C
--- www.a.shifen.com ping statistics ---
4 packets transmitted, 4 packets received, 0% packet loss
round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
```

#### WiFi {#cm5-io-wifi}

Le kit CM5 comprend un module Wi-Fi embarqué, donc aucun périphérique réseau externe n'est requis. Il utilise les [antenne standard de génération 4](https://www.armsom.org/product-page/sige7-metal-shell).

**Connectez-vous au Wi-Fi en utilisant l'image du serveur via la ligne de commande**

1. Tout d'abord, connectez-vous au système Linux. Vous pouvez le faire de trois façons :
   - Si le kit CM5 est connecté à un câble réseau, vous pouvez vous connecter à distance via SSH.
   - Si le kit CM5 est connecté à un port série de débogage, vous pouvez utiliser un terminal série pour vous connecter.
   - Si le kit CM5 est connecté à un écran HDMI, vous pouvez vous connecter à l'aide du terminal affiché sur l'écran HDMI.

2. Utilisez le `nmcli dev wifi` commande de scanner pour les points d'accès WiFi à proximité.

   ```bash
   # 1. Enable WiFi
   armsom@armsom:~$ nmcli r wifi on
   # 2. Scan for WiFi
   armsom@armsom:~$ nmcli dev wifi
   # 3. Connect to a WiFi network
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![Wi-Fi nmcli scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. Utilisez le `nmcli` commande pour se connecter au réseau WiFi scanné :

   - Remplacer `wifi_name` avec le nom du point d'accès WiFi auquel vous voulez vous connecter.
   - Remplacer `wifi_password` avec le mot de passe pour ce hotspot WiFi.

   ```bash
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. Utilisez le `ip addr show wlan0` commande pour afficher l'adresse IP de la connexion WiFi.

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. Utilisez le `ping` commande pour tester la connectivité réseau sur WiFi. Vous pouvez interrompre la commande ping en utilisant `Ctrl+C`.

   ```bash
   armsom@armsom:~$ ping www.baidu.com
   PING www.a.shifen.com (183.2.172.185): 56 data bytes
   64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
   64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
   64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
   64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
   ^C
   --- www.a.shifen.com ping statistics ---
   4 packets transmitted, 4 packets received, 0% packet loss
   round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
   ```

**Connectez-vous au Wi-Fi en utilisant l'image du serveur via une interface graphique**

1. Connectez-vous au système Linux. Vous pouvez le faire de trois façons :
   - Si le kit CM5 est connecté à un câble réseau, vous pouvez vous connecter à distance via SSH.
   - Si le kit CM5 est connecté à un port série de débogage, vous pouvez utiliser un terminal série pour vous connecter (utilisez MobaXterm, car Minicom ne peut pas afficher l'interface graphique).
   - Si le kit CM5 est connecté à un écran HDMI, vous pouvez vous connecter à l'aide du terminal affiché sur l'écran HDMI.

2. Dans la ligne de commande, entrez la `nmtui` commande pour ouvrir l'interface de connexion WiFi.

   ![Wi-Fi nmtui](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom:~$ nmtui
   ```

3. Sélectionnez « Activer une connexion » et appuyez sur Entrée.

   ![Wi-Fi nmtui connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. Sélectionnez le point d'accès Wi-Fi auquel vous voulez vous connecter et entrez le mot de passe. Une fois connecté, un astérisque (*) apparaîtra à côté du réseau Wi-Fi connecté.

   ![Wi-Fi nmtui success](/img/general-tutorial/wifi-nmcli-success.png)

5. Utilisez le `ip addr show wlan0` commande pour afficher l'adresse IP de la connexion WiFi.

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. Utilisez le `ping` commande pour tester la connectivité réseau WiFi. Vous pouvez interrompre la commande ping en utilisant `Ctrl+C`.

   ```bash
   armsom@armsom:~$ ping www.baidu.com
   PING www.a.shifen.com (183.2.172.185): 56 data bytes
   64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
   64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
   64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
   64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
   ^C
   --- www.a.shifen.com ping statistics ---
   4 packets transmitted, 4 packets received, 0% packet loss
   round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
   ```

**Méthode d'essai pour l'image de bureau**

1. Cliquez sur l'icône de configuration du réseau sur le bureau (assurez-vous que le câble réseau est déconnecté lors du test Wi-Fi).
2. Après avoir réussi à se connecter au Wi-Fi, vous pouvez ouvrir un navigateur pour vérifier si vous pouvez accéder à Internet.

   ![Wi-Fi desktop set](/img/general-tutorial/wifi-desktop-set.png)

**Paramètres du réseau**
**Paramètres du réseau**
<div class="cards">
<a href="./getting-start/startup/#3-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>Méthodes de connexion</h2>
            <p>Accès au port série, accès SSH</p>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#56-static-network-configuration" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🌐</i>
        </div>
        <div class="content">
            <h2>Définir l'adresse IP statique</h2>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#57-create-wifi-hotspot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Wi-Fi Hotspot</h2>
        </div>
    </div>
</a>
</div>

#### Bluetooth {#cm5-io-bluetooth}

```bash
# 1. Activate Bluetooth
armsom@armsom:~$ sudo service bluetooth start
# 2. Enter bluetoothctl
armsom@armsom:~$ bluetoothctl
# 3. Enter the following commands to connect
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair yourDeviceMAC
```

#### HDMI {#cm5-io-hdmi}

Le kit CM5 prend en charge HDMI jusqu'à 4Kp120.

1. Utilisez un câble HDMI pour connecter le kit CM5 à un écran HDMI.
2. Après le démarrage du système Linux, si l'écran HDMI a une sortie d'image, il indique que l'interface HDMI fonctionne normalement.

:::tip
 Note: De nombreux ordinateurs portables ont un port HDMI, mais il ne prend généralement en charge que la sortie, pas l'entrée HDMI. Cela signifie qu'il ne peut pas afficher la sortie HDMI d'autres appareils sur l'écran portable. Si vous prévoyez de connecter le HDMI de la carte de développement au port HDMI d'un ordinateur portable, veuillez d'abord confirmer que votre ordinateur supporte l'entrée HDMI. Si HDMI n'affiche rien, veuillez vérifier si le système que vous utilisez a une version de bureau, car la version serveur n'affichera qu'un terminal. 
:::

##### Essai d'affichage HDMI vers VGA {#cm5-io-hdmi-to-vga-display-test}

1. Vous aurez besoin des accessoires suivants:
   - Adaptateur HDMI à VGA
   - Un câble VGA et un moniteur qui prend en charge l'entrée VGA

2. Le test d'affichage HDMI à VGA est montré ci-dessous:

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">Sige-hdmi-vga</div>


:::tip
 Lorsque vous utilisez l'écran HDMI vers VGA, il n'est pas nécessaire de configurer quoi que ce soit sur le kit CM5 ou le système Linux. Tant que l'interface HDMI sur la carte de développement s'affiche correctement, elle devrait fonctionner. Si vous rencontrez des problèmes, veuillez vérifier l'adaptateur HDMI vers VGA, le câble VGA et le moniteur. 
:::

#### USB {#cm5-io-usb}

##### Essai de connexion de souris ou de clavier USB {#cm5-io-usb-mouse-or-keyboard-connection-test}

1. Insérez un clavier USB dans le port CM5 de la trousse USB.
2. Connectez le kit CM5 à un écran HDMI.
3. Si la souris ou le clavier peut utiliser le système normalement, il indique que le port USB fonctionne correctement (la souris ne peut être utilisée que dans une version de bureau du système).

##### Essai de connexion du périphérique de stockage USB {#cm5-io-usb-storage-device-connection-test}

1. Insérer un USB lecteur flash ou USB disque dur externe dans le CM5 Kit's USB port.
2. Exécutez la commande suivante. Si vous voyez une sortie pour `sdX`, il indique que le lecteur USB est reconnu avec succès:

```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```

3. Utilisez le `mount` commande pour monter le lecteur USB vers `/mnt/`, et puis vous pouvez afficher les fichiers sur le lecteur USB:

```bash
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```

4. Après le montage, utiliser le `df -h` commande pour vérifier la capacité et le point de montage du lecteur USB:

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

##### Caméra USB {#cm5-io-usb-camera}

1. Préparer une USB caméra qui prend en charge le protocole UVC, puis insérer le USB caméra dans le CM5 Kit's USB port.

2. Utilisez `v4l2-ctl --list-devices` pour trouver le nœud de capture de la caméra USB. Cet exemple utilise `/dev/video40`.

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
Logitech HD Webcam C93 (usb-xhci-hcd.5.auto-1):
        /dev/video40
        /dev/video41
        /dev/media4
```

3. Dans une session de bureau, vous pouvez ouvrir directement la caméra USB avec Cheese/guvcview. Consultez [ArmSoM Applications de caméra](../Advanced%20Manual/2.armsom-camera.md) pour les instructions.

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">Sige-usb-cam</div>

Commandez de prendre une photo :

```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! jpegenc ! multifilesink location=/home/armsom/test.jpg;
```

Commande d'enregistrer une vidéo :

```bash
gst-launch-1.0 v4l2src num-buffers=512 device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw, format=NV12, width=1920, height=1080, framerate=30/1 ! tee name=t ! queue ! mpph264enc ! queue ! h264parse ! mpegtsmux ! filesink location=/home/armsom/test.mp4
```

Vérifiez les résolutions et les fréquences d'images MJPEG disponibles sur le nœud de capture.

```bash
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


#### Clé M.2 {#cm5-io-m2-key-m}

Le kit CM5 est équipé d'un connecteur M.2 Key M:

- Au dos du produit, il y a un connecteur M.2 Key M. Le panneau comprend un trou de montage standard M.2 2280 pour déployer un SSD M.2 2280 NVMe.  
  **<font color='red'>Note : Cette interface M.2 ne supporte pas les SSD M.2 SATA.</font>**

```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```

#### Audio {#cm5-io-audio}

Branchez le casque sur HPOUT du CM5-IO.

Le système configure automatiquement la carte son analogique au démarrage. Les commandes ci-dessous la sélectionnent par son identifiant.

**Lister les cartes son**

```bash
aplay -l
arecord -l
```

Repérez `rockchipes8388c` dans la liste des périphériques de lecture. Le numéro de carte peut changer au redémarrage.

**Tester les canaux gauche et droit**

La première commande teste chaque canal une fois. La seconde joue un extrait sur le canal droit. Vous pouvez remplacer le chemin par celui de votre fichier WAV.

```bash
speaker-test -D plughw:CARD=rockchipes8388c,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8388c,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

**Enregistrer le son**

:::tip Branchement du microphone

La carte comporte deux pastilles de test pour le microphone, `T34` et `T35`. Pour enregistrer avec le codec audio intégré, vous devez souder un microphone différentiel externe sur ces deux pastilles. La prise casque sert uniquement à la lecture.

:::

Parlez dans le microphone pendant cinq secondes.

```bash
arecord -D plughw:CARD=rockchipes8388c,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

**Écouter l’enregistrement**

```bash
aplay -D plughw:CARD=rockchipes8388c,DEV=0 /tmp/mic.wav
```

#### FAN {#cm5-io-fan}

Le kit CM5 est livré avec un ventilateur 5V utilisant un connecteur 0.8mm.

Le ventilateur a cinq états par défaut:

| Température | État | PWM Vitesse |
| ----------- | ----- | --------- |
| Sous 50°C   | 0     | 0         |
| 50°C-55°C    | 1     | 50        |
| 55°C-60°C    | 2     | 100       |
| 60°C-65°C    | 3     | 150       |
| 65°C-70°C    | 4     | 200       |
| Au-dessus de 70°C   | 5     | 250       |

```bash
// Check the current speed 
armsom@armsom:~$ cat /sys/class/hwmon/hwmon9/pwm1
```

#### PIN 40 {#cm5-io-40-pin}

Le kit CM5 fournit un en-tête 40-PIN GPIO compatible avec la plupart des capteurs du marché.

#### RGB LED {#cm5-io-rgb-led}

Le kit CM5 est doté d'une LED verte.

- **LED verte de l'utilisateur:** Par défaut, il reste à indiquer que le système fonctionne normalement.

#### RTC {#cm5-io-rtc}

- Le kit CM5 est équipé d'un IC RTC **LK8563S**.
- D'abord, insérez la batterie RTC dans l'en-tête 2-pin pour alimenter le RTC IC.
- Remarque : La batterie du CCF doit rester dans le connecteur du CCF et confirmer que le dispositif RTC LK8563S a été créé.

```bash
armsom@armsom:~$ sudo dmesg | grep rtc
[    3.476710] rtc-hym8563 2-0051: rtc information is valid
[    3.488534] rtc-hym8563 2-0051: registered as rtc0
[    3.490109] rtc-hym8563 2-0051: setting system clock to 2024-06-16T09:45:52 UTC (1718531152)
```

- Localisez rtc0, puis utilisez les commandes suivantes pour définir le temps du système et synchroniser avec rtc0.

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:32:40.461910+00:00
armsom@armsom:~$ date
Fri Nov 03 2023 10:33:12 UTC
armsom@armsom:~$ sudo hwclock -w
armsom@armsom:~$ sudo hwclock -r
armsom@armsom:~$ sudo poweroff
```

- Enlever la batterie RTC, attendre les minutes 10 ou plus, réinsérer la batterie RTC et alimenter la Sige7. Vérifiez si le CCF est synchronisé avec l'horloge du système.

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:35:40.461910+00:00
armsom@armsom:~$ date
Fri Nov 03 2023 10:36:01 UTC
```

#### MIPI-CSI {#cm5-io-mipi-csi}

| Port | Module caméra | Résolution et cadence du capteur |
| --- | --- | --- |
| MIPI-CSI0 (J25) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#cm5-io-using-raspberry-pi-camera-module-2) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recadrage)<br/>640×480 @ 30 fps |
| MIPI-CSI0 (J25) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#cm5-io-using-raspberry-pi-camera-module-2) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recadrage)<br/>640×480 @ 30 fps |
| MIPI-CSI1 (J12) | [ArmSoM Camera Module 1 (OV13850)](#cm5-io-using-the-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI1 (J12) | [SC132GS (DC132, couleur)](#cm5-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Attention

**Coupez l’alimentation avant de brancher ou de débrancher la nappe.** J25 et J12 peuvent être utilisés simultanément. Pour J25, choisissez l’overlay selon l’adresse I²C réelle du module. Utilisez `raspberrypi-camera-v2` pour `0x10` et `armsom-camera-m2` pour `0x1a`.

:::

<span id="cm5-io-enable-camera-configuration" className="armsom-section-anchor" />

**Activer la caméra en ligne de commande (tous les systèmes)**

Dans le fichier de démarrage, retirez le `#` en début de ligne pour le port et le module utilisés. Mettez en commentaire les autres lignes de caméra de ce port.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm5-io.txt
```

```ini
# MIPI-CSI0 (J25)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-raspberry-cam-v2-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-cam-m2-imx219-cs0-overlay.dtbo

# MIPI-CSI1 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-cam-m1-ov13850-cs1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-dc132-sc132gs-cs1-overlay.dtbo
```

**Menu graphique · ArmSoM OS uniquement**

Exécutez `sudo armsom-overlay` dans un terminal. Utilisez les flèches ↑/↓ et la barre d’espace pour décocher l’ancien module et sélectionner le nouveau sur le même port. Appuyez sur Esc, sélectionnez **OK** dans **Review**, puis appuyez sur Enter. Consultez le [guide des overlays](/advanced-manual/overlay#menu-config).

- J25 · Raspberry Pi Camera Module 2 (`0x10`) → `raspberrypi-camera-v2 (imx219-cs0)`
- J25 · ArmSoM Camera Module 2 (`0x1a`) → `armsom-camera-m2 (imx219-cs0)`
- J12 · ArmSoM Camera Module 1 → `armsom-camera-m1 (ov13850-cs1)`
- J12 · SC132GS → `ArmSoM DC132 (SC132GS, J12 CSI1)`

Après avoir enregistré les modifications par l’une ou l’autre méthode, exécutez `sudo reboot`. Si l’overlay est absent, mettez à jour le noyau et les fichiers de l’arbre de périphériques de la carte.

<span id="cm5-io-basic-commands" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Identifier les caméras et les nœuds vidéo**

```bash
armsom-camera list
```

Repérez le nœud `/dev/videoN` par modèle et connecteur et utilisez-le dans les commandes ci-dessous. Avec deux caméras identiques, remplacez le modèle par l’identifiant ou le nœud indiqué par `list`.

<span id="cm5-io-install-gst-launch-10" className="armsom-section-anchor" />

<details>
<summary>Installer les outils de capture si nécessaire</summary>

Si la commande `gst-launch-1.0` est introuvable, exécutez les commandes suivantes.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Les éditions bureau et Server permettent la capture photo et vidéo. L’aperçu nécessite un bureau graphique. Quittez avec `Ctrl+C`. Arrêtez toutes les captures avant de changer de mode.

##### MIPI-CSI0 · J25 {#cm5-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#cm5-io-using-raspberry-pi-camera-module-2}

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
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=imx219.mp4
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
    mpph264enc ! h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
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

<figure className="armsom-doc-figure">

![CM5 IMX219 sample photo of a desk and a rubber duck](/img/cm/cm5-imx219-sample.webp)

<figcaption>armsom-camera-module-2</figcaption>
</figure>

##### MIPI-CSI1 · J12 {#cm5-io-csi-ov13850-sc132gs}

###### ArmSoM Camera Module 1 (OV13850) {#cm5-io-using-the-armsom-camera-module1}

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
    mpph264enc level=52 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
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

###### SC132GS (DC132) {#cm5-io-sc132gs}

**Mode au démarrage · 1080×1280 @ 60 fps**

**Capturer une image JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=120 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs.jpg
```

**Enregistrer environ 10 secondes de vidéo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=600 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    identity drop-allocation=true ! queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs.mp4
```

**Aperçu sur le bureau (taille de la fenêtre : 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Passer à 1080×1280 @ 120 fps</summary>

Les cinq cadences utilisent le même fichier IQ pour ISP39. À 120 fps, le noyau et l’overlay doivent prendre en charge les fréquences de 300 et 600 MHz.

```bash
sudo armsom-camera set --camera sc132gs --fps 120
armsom-camera status --camera sc132gs
```

**Capturer une image JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**Enregistrer environ 10 secondes de vidéo H.264 (MP4)**

```bash
taskset -c 4-7 gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=dmabuf num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**Aperçu sur le bureau (taille de la fenêtre : 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

Remplacez `120` par la cadence souhaitée et réglez `framerate` dans GStreamer en conséquence.

**Rétablir le mode par défaut**

À 120 fps, les cœurs rapides passent automatiquement en mode performance. Après la capture, changez de cadence ou exécutez `reset` pour rétablir la gestion de fréquence précédente.

```bash
sudo armsom-camera reset --camera sc132gs
```

</details>

<figure className="armsom-doc-figure">

![Aperçu de la caméra SC132GS sur le bureau du SiGE5](/img/general-tutorial/armsom-sc132gs.webp)

<figcaption>armsom-sc132gs</figcaption>
</figure>

:::tip

Sur le bureau Debian 12, Cheese et guvcview permettent aussi de choisir la caméra et le mode. Voir [Applications de caméra ArmSoM](/advanced-manual/armsom-camera).

:::

#### MIPI DSI {#cm5-io-mipi-dsi}

Le kit CM5 prend en charge des résolutions jusqu'à 2560×1600@60Hz.

1. Connectez le câble ruban comme indiqué dans l'image ci-dessous:

![cm5-io-display-10-hd](/img/cm/cm5-io-display-10-hd.png)

<div className="armsom-image-caption">cm5-io-affichage-10-hd</div>


2. Configuration d'un écran LCD 10.1-inch MIPI :

- L'image Linux n'autorise pas par défaut la configuration de l'écran LCD MIPI. Pour utiliser l'écran LCD MIPI, vous devez l'activer manuellement.

- Utiliser `nano` pour ouvrir la `/boot/armbianEnv.txt` fichier & #160;:

```bash
sudo nano /boot/armbianEnv.txt
```

- Trouvez ou ajoutez le mot-clé "overlays" dans le fichier.

```bash
// Choose one based on the product you have
overlays=armsom-cm5-io-display-10hd // cm5-kit
overlays=armsom-cm5-rpi-cm4-io-display // cm5-rpi-cm4-io
```

Clés raccourcies : Ctrl + S pour enregistrer Ctrl + X pour sortir

```bash
// Remount the file system
armsom@armsom:~$ sudo mount -o remount
// or
armsom@armsom:~$ sync
```

Si vous avez également besoin d'utiliser la fonctionnalité tactile, vous devrez charger le pilote correspondant:

```bash
armsom@armsom:~$ sudo insmod /usr/lib/modules/6.1.75-vendor-rk35xx/kernel/drivers/input/touchscreen/gt9xx/goodix_gt9xx.ko
```

Redémarrez le périphérique pour appliquer les paramètres Overlays et activez le support HD de Display 10.

## Certificats du produit {#cm5-certificates}

### CE / FCC / RoHS {#ce--fcc--rohs}

![ArmSoM-CM5 : certificat CE, déclaration de conformité du fournisseur pour la FCC et certificat RoHS](/img/cm/cm5-ce-fcc-rohs.webp)

<div className="armsom-image-caption">cm5-ce-fcc-rohs</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## Déclaration d'approvisionnement  {#supply-declaration}

ArmSoM-CM5 restera en production jusqu'au mois d'août 2034.

## Acheter des échantillons {#purchase-samples}

Site officiel de ArmSoM : [https://www.armsom.org/product-page/cm5](https://www.armsom.org/product-page/cm5)

Magasin officiel AliExpress ArmSoM : [https://aliexpress.com/item/3256807679122184.html](https://aliexpress.com/item/3256807679122184.html) 

ArmSoM Taobao Officiel Store: [https://item.taobao.com/item.htm?id=842137173767](https://item.taobao.com/item.htm?id=842137173767)

Pour OEM et ODM, veuillez contacter : sales@armsom.org

<span id="cm5-io-doc-section-5" className="armsom-section-anchor" />

### CM5-IO · Échantillons d'achat {#cm5-io-purchase-samples}

Site officiel de ArmSoM : [https://www.armsom.org/product-page/cm5](https://www.armsom.org/product-page/cm5)

Magasin officiel AliExpress ArmSoM : [https://aliexpress.com/item/3256807679122184.html](https://aliexpress.com/item/3256807679122184.html) 

ArmSoM Taobao Officiel Store: [https://item.taobao.com/item.htm?id=842137173767](https://item.taobao.com/item.htm?id=842137173767)

Pour OEM et ODM, veuillez contacter : sales@armsom.org

## Que disent les autres sur le CM5 ? {#what-do-others-say-about-the-cm5}

- [sesfoss ArmSoM-CM5](https://itsfoss.com/armsom-cm5):ArmSoM CM5 Remplacement puissant pour Raspberry Pi CM4
- [Techniquement incertain](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 , Est-ce que ça peut battre le Raspberry Pi CM5 ?
- [Platima Tinkers](https://www.youtube.com/watch?v=p55ehXBBLPE): ArmSoM CM5 Revue : Module de calcul RK3576 avec compatibilité réelle CM4
- [Comparaison sbc](https://sbc.compare/83-armsom-cm5-8gb): Comparaison des repères CM5 sur sbc.compare

<span id="cm5-io-doc-section-6" className="armsom-section-anchor" />

### CM5-IO · Que disent les autres sur le CM5 ? {#cm5-io-what-do-others-say-about-the-cm5}

- [sesfoss ArmSoM-CM5](https://itsfoss.com/armsom-cm5):ArmSoM CM5 Remplacement puissant pour Raspberry Pi CM4
- [Techniquement incertain](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 , Est-ce que ça peut battre le Raspberry Pi CM5 ?

## Cas d'utilisation {#use-case}

- [apprentissage de la machine à bord](https://www.armsom.org/post/accelerating-conservation-science-with-armsom-cm5-som): apprentissage de la machine à bord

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

### CM5-IO · Notes {#cm5-io-notes}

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
