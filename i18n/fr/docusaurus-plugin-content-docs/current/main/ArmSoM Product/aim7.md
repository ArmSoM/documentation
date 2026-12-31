---
title: "ArmSoM AIM7 | RK3588 Calculer la documentation du module "
description: "ArmSoM AIM7 est un module de calcul RK3588 pour le développement de l'IA et du multimédia, combinant un processeur 8-core, jusqu'à la performance du NPU 6 TOPS, des options de mémoire et l'extension porte-carte."
keywords: [ArmSoM AIM7, RK3588 compute module, edge AI module, embedded multimedia, carrier board]
sidebar_label: "AIM7"
sidebar_position: 3
slug: /armsom-aim7
image: /img/aim/aim7.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';
import ProductAccessories from '@site/src/components/ProductAccessories';
import SdkSourceCards from '@site/src/components/SdkSourceCards';
import FlashOptions from '@site/src/components/FlashOptions';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

<span id="product-introduction-aim7" className="armsom-section-anchor" />

<ProductIntro model="aim7" title="Introduction du produit: AIM7" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Aperçu de AIM7 {#overview}

ArmSoM-AIM7 utilise Rockchip RK3588, un processeur de huit-cores de nouvelle génération 64-bit avec une fréquence principale allant jusqu'à 2.4GHz, 6 TOPS puissance de calcul NPU, et peut être équipé avec jusqu'à 32GB de grande mémoire. Son interface est compatible avec Jetson Nano, tandis que l'interface PCIe a été mise à niveau pour PCIe 3.0 4-lane et PCIe 2.1 1-lane.

:::tip
[Bienvenue dans la documentation du module 7 de RK3588AI ! Le module RK3588AI7 est actuellement en phase de préchauffage du financement participatif. Restez à l'écoute pour les dernières mises à jour en vous inscrivant à notre campagne !](https://www.crowdsupply.com/armsom/rk3588-ai-module7)
:::

![ArmSoM-AIM7](/img/aim/aim7.png)

<div className="armsom-image-caption">ArmSoM-AIM7</div>


AIM7 peut être appliqué sur PC ARM, l'informatique de bord, serveur cloud, intelligence artificielle, l'informatique de cloud, la réalité virtuelle/augmentée, blockchain, NVR intelligente et d'autres domaines.


:::tip
 Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) SBC avec IA;
- [ArmSoM-AIM7](./armsom-aim7) carte centrale AIM7, [ArmSoM-AIM-IO](#aim-io)  Conseil d'administration de l'OI de l'AIM;
- [ArmSoM-LM7](./armsom-lm7) Tableau de base de la LGA, [ArmSoM-W3](./armsom-w3) kit de fabrication de panneaux de base LGA;

Avec le puissant écosystème et la variété des modules d'extension, ArmSoM peut aider les utilisateurs à passer facilement des idées aux prototypes en production de masse, en faisant une plateforme créative idéale pour les créateurs, les rêveurs et les amateurs. 
:::

### Paramètres clés  {#key-parameters}

- SoC: Rockchip RK3588
- CPU: RK3588 quad-core Cortex-A76 @ 2.4GHz + quad-core Cortex-A55 @ 1.8GHz, 8nm process  
- GPU: ARM Mali-G610 MP4
- NPU: Puissance de calcul jusqu'à 6 TOPS (INT8), supporte le calcul mixte INT4/INT8/INT16
- VPU/Codec:  
  - Décodage du matériel: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - Encodage matériel : 8K@30fps H.265 / H.264
- RAM: 8GB/16GB/32GB (max. 32GB) 64bit LPDDR4X
- Flash: 32GB/64GB/128GB eMMC
- Type d'interface: connecteur SO-DIMM 260pin, compatible avec Jetson TX2 NX
- **Tension d’entrée du module**: 4.0V recommandés ; ne pas dépasser 5.5V. Courant d’entrée de crête: 3A.
- Température: Température de fonctionnement: 0°C à 80°C, Température de stockage: -20°C à 85°C
- Humidité : Humidité relative : Fonctionnement : 10% à 90%, Stockage : 5% à 95%
- système d'exploitation:
   - ArmSoM images officielles: Debian 12, Ubuntu 22.04
   - Support tiers: Armbian 23.07, Ubuntu 20.04, Ubuntu22.04, Kylin OS
- PCB: Conception de panneaux PCB de couche 12
- Poids: 17.3g
- Taille: 69.6 mm x 45 mm

### Alimentation du module {#module-power-supply}

| Paramètre | Recommandation |
| --- | --- |
| Tension d’alimentation recommandée | 4.0V DC |
| Limite supérieure de la tension d’entrée | 5.5V : limite à ne pas dépasser, et non tension de fonctionnement recommandée |
| Courant d’entrée de crête | 3A à l’entrée du module, hors carte porteuse et périphériques |

:::tip Peut-on alimenter directement le module en 5V ?

Concevez l’alimentation pour une tension régulée de 4.0V plutôt que de retenir 5V par défaut. L’entrée du PMIC ne doit pas dépasser 5.5V. L’erreur de sortie du convertisseur DC-DC, le dépassement au démarrage ou les transitoires de charge peuvent franchir cette limite et endommager le PMIC. Prévoyez une marge de tension ; la valeur nominale de l’alimentation ne suffit pas.

L’alimentation doit fournir le courant de crête de 3A du module, avec une marge supplémentaire pour la carte porteuse, les périphériques et les transitoires. Vérifiez la tension, l’ondulation et les dépassements au démarrage et lors des changements de charge à l’entrée du module. Ces valeurs concernent uniquement le module. Respectez les spécifications propres aux connecteurs DC, à l’USB et aux périphériques. Ne raccordez pas une entrée de carte porteuse telle que 12V directement aux broches d’alimentation du module.
:::


<span id="doc-section-2" className="armsom-section-anchor" />

## Début {#getting-started}

<a href="#aim-io-user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>Manuel d'utilisation de l'AIM</h2>
            <p>Comment commencer à utiliser votre module AI</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Matériel AIM7 {#hardware}

### Interface matérielle {#hardware-interface}

![ArmSoM-AIM7-front & back](/img/aim/armsom-aim7-front&back.png)

<div className="armsom-image-caption">ArmSoM-AIM7-front &amp; retour</div>


:::tip
Le module AIM7 est équipé d ' un facteur de forme SO-DIMM à broche 260 conçu pour la compatibilité avec les panneaux de support NVIDIA Jetson sélectionnés. Les fonctions de broche, les exigences en matière de puissance et la compatibilité périphérique doivent être vérifiées par rapport au pinout AIM7 et aux configurations validées des panneaux de support. 
:::

### Schéma de bloc AIM7 {#aim7-block-diagram}
![aim7-product](/img/aim/aim7-product.jpg)

<div className="armsom-image-caption">objectif7-produit</div>


### Définition de la broche {#pin-definition}

![ArmSoM-aim7-pinlist](/img/aim/aim7-pinlist.png)

<div className="armsom-image-caption">ArmSoM-aim7-pinlist</div>


<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Tableau de comparaison des AIM ArmSoM-AIM7 & Jetson</span>
</a>
<br/>

### Spécifications matérielles {#hardware-spec}
<details>
    <summary>
        Spécifications matérielles AIM7
    </summary>

<table>
    <thead>
        <tr>
            <th>Catégorie</th>
            <th>Fonction</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>Affichage</th>
            <th><li>Interface 1x DP</li><li>Interface de combo 1x HDMI/eDP</li> <li>HDMI jusqu'à 7680 × 4320@60 Hz; DP jusqu'à 7680 × 4320@30 Hz; eDP jusqu'à 3840 × 2160@60 Hz. Les modes réels dépendent de la configuration du carte porteuse et du système.</li></th>
        </tr>
        <tr>
            <th>Appareil photo</th>
            <th><li>3x 4-lane ou 5x 2-lane MIPI interfaces CSI, chaque voie jusqu'à 2.5Gbps</li></th>
        </tr>
        <tr>
            <th>Réseau</th>
            <th>
              <li>1 GMAC, avec interface RGMII / RMII</li>
              <li>Prise en charge du taux de transfert de données 10/100/1000Mbps</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>PCIe 3.0 x4 : Chaque canal prend en charge jusqu'à 8Gbps taux de données, supports 4 mode de configuration: 1 x4, 2 x2, 4 x1, 1 x2+ 2 x1, chaque canal prend en charge jusqu'à 8Gbps taux de données</li><li>PCIe 2.1 x1 : Chaque interface PCIe 2.1 prend en charge la voie 1, jusqu'à la vitesse de données 5Gbps</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (Gen1)</li><li>3x USB 2.0</li></th>
        </tr>
         <tr>
            <th rowspan="3">Autres</th>
            <th ><li>UART DEBUG x1, UART+contrôle de débit x2</li><li>SPI x2</li><li>I2C x4</li><li>CAN x1</li><li>I2S x2</li><li>SD 4.0, SDHOST 4.0 et SDIO 3.0</li><li>PWM x3, plusieurs GPIOs</li></th>
        </tr>
    </tbody>
</table>

</details>

### Comparaison des caractéristiques des concurrents {#competitor-specifications-comparison}
<details>
    <summary>
        Spécifications matérielles AIM7
    </summary>

<div className='gpio_style'>

| Spécifications   |ArmSoM-AIM7(Rockchip)                                       | Jetson Nano (NVIDIA)                                         | 
| ---------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| CPU  |<div className='armsom-color'>Quad-core ARM®Cortex®-A76 + Quad-core ARM®Cortex®-A55</div> | Processeur ARM® Cortex®-A57 MPCore Quad-core  | 
| GPU        |  ARM Mali-G610 MP4  |128-core GPU Maxwell  |
| NPU | 6TOPS(INT8) | - |
| Mémoire           |8GB/32GB 64-bit LPDDR4X, 2112MHz   | 4GB 64-bit LPDDR4, 1600MHz                                   |
| Stockage          |  carte microSD, stockage flash 32GB eMMC 5.1 | carte microSD, stockage flash 16GB eMMC 5.1                    |
| Encodage vidéo   | <div className='armsom-color'>8K@30fps H.265 / H.264</div>| 250 MP/sec, 1x 4K@30 (HEVC), 2x 1080p@60 (HEVC), 4x 1080p@30 (HEVC) | 
| Décodage vidéo   | <div className='armsom-color'>8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8</div> | 500 MP/s, 1x 4K@60 (HEVC), 2x 4K@30 (HEVC), 4x 1080p@60 (HEVC), 8x 1080p@30 (HEVC) |
| Ports USB        | 1 USB 3.0,  3 USB 2.0       | 1 USB 3.0, 3 USB 2.0                                         | 
| Ethernet         | 1 10/100/1000 BASE-T   | 1 10/100/1000 BASE-T                                         | 
| Interfaces CSI   |  Chaînes 12 (4x2) MIPI CSI-2 D-PHY1.1 (18 Gbps)  | Chaînes 12 (3x4 ou 4x2) MIPI CSI-2 D-PHY 1.1 (18 Gbps)      |
| I/O               |3 UARTs, 2 SPIs, 2 I2S, 4 I2Cs, multiples GPIOs               | 3 UARTs, 2SPIs, 2 I2S, 4 I2Cs , multiples GPIOs  | 
| PCIE             |<div className='armsom-color'>1 1/2/4lane PCIE3.0 & 1 1lane PCIE2.0</div>| 1 1/2/4lane PCIE2.0 | 
| Sortie HDMI      |<div className='armsom-color'>1 HDMI OUT2.1 / 1 eDP 1.3 </div>| 1 HDMI 2.0                                                   |
| Interface DP     | 1 DP1.4a | 1 DP1.2                                                      |
| Interface eDP/DP | <div className='armsom-color'>1 eDP 1.3 / 1 HDMI OUT2.1</div>| 1 eDP 1.4 / 1 DP                                             |
| Interface DSI    | 1 DSI ( 1 x2) 2 synchronisation|1 DSI ( 1 x2) 2 synchronisation                                          | 
| Soutien OS       | <div className='armsom-color'>Support Debian,Ubuntu,Armbian</div>  | Suite logicielle NVIDIA JetPack                                | 
| Taille             | 69.6 mm x 45 mm  | 69.6 mm x 45 mm                                              | 
| Facteur de forme      | Connecteur de bord de broche 260                                       | Connecteur de bord de broche 260     |
</div>

</details>

### Définitions des épingles de matériel {#hardware-pin-definitions}

<details>
    <summary>
        Interface d'entrée vidéo
    </summary>

**Deux combinaisons de MIPI DC (DPHY/CPHY) PHY**
* UTILISATION DPHY ou CPHY
* Chaque voie MIPI DPHY V2.0, 4, 4.5 Gbps par voie
* Chaque voie MIPI CPHY V1.1, 3, 2.5 Gbps par voie
  
**Quatre MIPI CSI DPHY**
* Chaque voie MIPI DPHY V1.2, voie 2, voie 2.5 Gbps par voie
* Prise en charge combinant 2 DPHY ensemble à un 4-lan

Tableau 1. Descriptions des broches CSI0

|Épingle|	Nom de la broche	|Description du signal|	Direction|	Type de broche|
|---------|--------------|-------------------|--------------|--------------|
|2|	GND|	Sol  |	|	|
|4|	CSI0_D0_N|	Caméra, CSI 0 Données 0–|	Entrée|	MIPI D-PHY
|6|	CSI0_D0_P|	Caméra, CSI 0 Données 0|+ Entrée|	MIPI D-PHY
|8|	GND|	Sol  |	|	|
|10|	CSI0_CLK_N|	Caméra, CSI 0 Horloge–|	Entrée|	MIPI D-PHY|
|12|	CSI0_CLK_P|	Caméra, CSI 0 Horloge+|	Entrée|	MIPI D-PHY|
|14|GND|	Sol  |	|	|
|16| CSI0_D1_N|	Caméra, CSI 0 Données 1–|	Entrée|	MIPI D-PHY|
|18| CSI0_D1_P|	Caméra, CSI 0 Données 1+|	Entrée	|MIPI D-PHY|
|114| CAM0_PWDN|	Caméra, CSI 0 Données 1–|	Entrée|	MIPI D-PHY|
|116| CAM0_MCLK|	Caméra, CSI 0 Données 1+|	Entrée	|MIPI D-PHY|

Tableau 2. Description des broches CSI1

|Épingle|	Nom de la broche	|Description du signal|	Direction|	Type de broche|
|---------|--------------|-------------------|--------------|--------------|
|1|GND|	Sol  |	|	|
|3|	MIPI_CSI0_RX_D2N|	Caméra, CSI 1 Données 0–|	Entrée	|MIPI D-PHY
|5|	MIPI_CSI0_RX_D2P|	Caméra, CSI 1 Données 0+|	Entrée|	MIPI D-PHY
|7|GND|	Sol  |	|	|
|9|	CSI1_CLK_N|	Caméra, CSI 1 Horloge–	|Entrée|	MIPI D-PHY
|11| CSI1_CLK_P|	Caméra, CSI 1 Horloge+|	Entrée	|MIPI D-PHY|
|15| CSI1_D1_N|	Caméra, CSI 1 Données 1–|	Entrée|	MIPI D-PHY|
|17| CSI1_D1_P|	Caméra, CSI 1 Données 1+|	Entrée	|MIPI D-PHY|
|118| CAM1_PWDN|	Caméra, CSI 0 Données 1–|	Entrée|	MIPI D-PHY|
|126| CAM1_MCLK|	Caméra, CSI 0 Données 1+|	Entrée	|MIPI D-PHY|

Tableau 3. Descriptions des broches CSI2

|Épingle|	Nom de la broche	|Description du signal|	Direction|	Type de broche|
|---------|--------------|-------------------|--------------|--------------|
|20|GND|	Sol  |	|	|
|22| CSI2_D0_N|	Caméra, CSI 2 Données 0–|	Entrée|	MIPI D-PHY|
|24| CSI2_D0_P|	Caméra, CSI 2 Données 0+	|Entrée	|MIPI D-PHY|
|26|GND|	Sol  |	|	|
|28| CSI2_CLK_N|	Caméra, CSI 2 Horloge–|	Entrée|	MIPI D-PHY|
|30| CSI2_CLK_P|	Caméra, CSI 2 Horloge+|	Entrée|	MIPI D-PHY|
|32|GND|	Sol  |	|	|
|34| CSI2_D1_N|	Caméra, CSI 2 Données 1–|	Entrée|	MIPI D-PHY|
|36| CSI2_D1_P|	Caméra, CSI 2 Données 1+|	Entrée	|MIPI D-PHY|
|120| CAM2_MCLK|	Caméra, CSI 2 Données 1–|	Entrée|	MIPI D-PHY|
|122| CAM2_PWDN|	Caméra, CSI 2 Données 1+|	Entrée	|MIPI D-PHY|

Tableau 3. Descriptions des broches CSI3

|Épingle|	Nom de la broche	|Description du signal|	Direction|	Type de broche|
|---------|--------------|-------------------|--------------|--------------|
|19|GND|	Sol  |	|	|
|21| CSI3_D0_N|	Caméra, CSI 3 Données 0–|	Entrée|	MIPI D-PHY|
|23| CSI3_D0_P|	Caméra, CSI 3 Données 0+	|Entrée	|MIPI D-PHY|
|25|GND|	Sol  |	|	|
|27| CSI3_CLK_N|	Caméra, CSI 3 Horloge–|	Entrée|	MIPI D-PHY|
|29| CSI3_CLK_P|	Caméra, CSI 3 Horloge+|	Entrée	|MIPI D-PHY|
|31|GND|	Sol  |	|	|
|33|	CSI3_D1_N|	Caméra, CSI 3 Données 1–|	Entrée|	MIPI D-PHY|
|35|	CSI3_D1_P|	Caméra, CSI 3 Données 1+|	Entrée|	MIPI D-PHY|
|216| CAM3_MCLK|	Caméra, CSI 3 Données 1–|	Entrée|	MIPI D-PHY|
|218| CAM3_PWDN|	Caméra, CSI 3 Données 1+|	Entrée	|MIPI D-PHY|

Tableau 4. Descriptions des broches CSI4

|Épingle|	Nom de la broche	|Description du signal|	Direction|	Type de broche|
|---------|--------------|-------------------|--------------|--------------|
|38|GND|	Sol  |	|	|
|40|	CSI4_D2_N|	Caméra, CSI 4 Données 2–|	Entrée|	MIPI D/C-PHY|
|42|	CSI4_D2_P|	Caméra, CSI 4 Données 2+|	Entrée|	MIPI D/C-PHY|
|44|GND|	Sol  |	|	|
|52|	CSI4_CLK_N|	Caméra, CSI 4 Horloge–|	Entrée|	MIPI D/C-PHY|
|54|	CSI4_CLK_P|	Caméra, CSI 4 Horloge+|	Entrée	|MIPI D/C-PHY|
|46|	CSI4_D0_N|	Caméra, CSI 4 Données 0–|	Entrée   |MIPI D/C-PHY|
|48|	CSI4_D0_P|	Caméra, CSI 4 Données 0+|  Entrée   |MIPI D/C-PHY|
|58|	CSI4_D1_N|	Caméra, CSI 4 Données 1–|	Entrée|  MIPI D/C-PHY|
|60|	CSI4_D1_P|	Caméra, CSI 4 Données 1+|	Entrée|	MIPI D/C-PHY|
|64|	CSI4_D3_N|	Caméra, CSI 4 Données 3–|	Entrée|	MIPI D/C-PHY|
|66|	CSI4_D3_P|	Caméra, CSI 4 Données 3+|  Entrée|	MIPI D/C-PHY|
|228| CAM4_MCLK|	Caméra, CSI 4 Données 1–|	Entrée|	MIPI D-PHY|
|230| CAM4_PWDN|	Caméra, CSI 4 Données 1+|	Entrée	|MIPI D-PHY|

</details>

<details>
    <summary>
        Processeur de sortie vidéo
    </summary>

**Interface TX HDMI/eDP**

* Prise en charge de la configuration x1, x2 et x4 pour chaque interface
* Prise en charge de tous les taux de données pour HDMI FRL: 3, 6, 8, 10 et 12Gbps
* Prise en charge de 1.62Gbps, 2.7Gbps et 5.4Gbps pour eDP
* Prise en charge jusqu'à 7680x4320@60Hz pour HDMI TX, et 4K@60Hz pour eDP
* Support RGB/YUV (jusqu'au format 10bit) pour HDMI TX
* Support RGB, YCbCr 4:4:4, YCbCr 4:2:2 et 8/10 bit par format vidéo de composant pour eDP
* Support DSC 1.2a pour HDMI TX
* Prise en charge de HDCP2.3 pour HDMI TX et HDCP1.3 pour eDP
  
**Interface DP TX**
* Support 2 DP TX 1.4a interface qui combo avec USB3.1 Gen1
* Prise en charge des réseaux 1/2/4 pour chaque interface
* Prise en charge du séparateur 1.62Gbps, 2.7Gbps, 5.4Gbps et 8.1Gbps
* Prise en charge jusqu'à 7680x4320@30Hz
* Support RGB/YUV(jusqu'au format 10bit)
* Soutien au transport à flux unique (SST)
* Prise en charge du mode DP Alt sur le type-C de USB
* Prise en charge de HDCP2.3, HDCP 1.3

**Interface DSI MIPI**
* Prise en charge des interfaces 2 MIPI DPHY 2.0
* Prise en charge des voies de données 4 et du taux de données maximum 4.5 Gbps par voie
* Prise en charge de la résolution max 4K@60 Hz
* Prise en charge de l'affichage double MIPI: mode gauche-droite
* Supporter le format RGB (jusqu'au format 10)
* Assistance DSC 1.1/1.2a

Tableau 5. Description des broches DSI

|Épingle|	Nom de la broche | Description du signal|	Direction|	Type de broche|
|---------|--------------|-------------------|--------------|--------------|
|68|GND|	Sol  |	|	|
|70|	DSI_D0_N|	Données DSI 0–	|Produit|	MIPI D-PHY|
|72|	DSI_D0_P|	Données DSI 0+|	Produit|	MIPI D-PHY|
|74|GND|	Sol  |	|	|
|76|	DSI_CLK_N|	Horloge DSI–|	Produit|	MIPI D-PHY|
|78|	DSI_CLK_P|	DSI Horloge+ |Produit	|MIPI D-PHY|
|80|GND|	Sol  |	|	|
|82|	DSI_D1_N|	Données DSI 1–	|Produit|	MIPI D-PHY|
|84|	DSI_D1_P|	Données DSI 1+	|Produit|	MIPI D-PHY|


Tableau 6. DP / USB3.0 description des broches

|Épingle|	Nom de la broche	| Description du signal	|Direction	|Type de broche|
|---------|--------------|-------------------|--------------|--------------|
|37|GND|	Sol  |	|	|
|39|	DP0_TXD0_N|	Afficher le port 0 Lane 0-	|Produit	|DP|
|41|	DP0_TXD0_P|	Afficher le port 0 Voie 0+	|Produit	|DP|
|43|GND|	Sol  |	|	|
|45|	DP0_TXD1_N|	Port d'affichage 0 Voie 1–	|Produit	|DP|
|47|	DP0_TXD1_P|	Afficher le port 0 Voie 1+	|Produit	|DP|
|49|GND|	Sol  |	|	|
|51|	DP0_TXD2_N|	Port d'affichage 0 Voie 2–	|Produit	|DP|
|53|	DP0_TXD2_P|	Afficher le port 0 Voie 2+	|Produit	|DP|
|55|GND|	Sol  |	|	|
|57|	DP0_TXD3_N|	Port d'affichage 0 Voie 3–	|Produit	|DP|
|59|	DP0_TXD3_P|	Afficher le port 0 Voie 3+	|Produit	|DP|
|86|GND|	Sol  |	|	|
|88|	DP0_HPD|	Détecteur de prise chaude 0	|Entrée	|Ouvrir le drain–1.8V|
|90|	DP0_AUX_N|	Afficher le port 0 Aux–	|Bidir	|DP|
|92|	DP0_AUX_P|	Afficher le port 0 Aux+	|Bidir	|DP|

Tableau 7. Descriptions des broches eDP/HDMI

|Épingle|	Nom de la broche	| Description du signal	|Direction	|Type de broche|
|---------|--------------|-------------------|--------------|--------------|
|61|GND|	Sol  |	|	|
|63|	HDMI_TXD2_N/EDP_TX0_D2N|	Voie HDMI/EDP 2–    |Produit|    HDMI/EDP|
|65|	HDMI_TXD2_P/EDP_TX0_D2P|	HDMI/EDP Voie 2+	|Produit|	HDMI/EDP|
|67|GND|	Sol  |	|	|
|69|	HDMI_TXD1_N/EDP_TX0_D1N|	Voie HDMI/EDP 1–	|Produit|	HDMI/EDP|
|71|	HDMI_TXD1_P/EDP_TX0_D1P|	HDMI/EDP Voie 1+	|Produit|	HDMI/EDP|
|73|GND|	Sol  |	|	|
|75|	HDMI_TXD0_N/EDP_TX0_D0N|	Voie HDMI/EDP 0–	|Produit|	HDMI/EDP|
|77|	HDMI_TXD0_P/EDP_TX0_D0P|	HDMI/EDP Voie 0+	|Produit|	HDMI/EDP|
|79|GND|	Sol  |	|	|
|81|	HDMI_CLK_N/EDP_TX0_D3N|	HDMI/EDP Voie Clk–	|Produit|	HDMI/EDP|
|83|	HDMI_CLK_P/EDP_TX0_D3P|	HDMI/EDP Voie Clk+	|Produit|	HDMI/EDP|
|98|	HDMI_SDA / EDP_TX0_AUXN |	HDMI/EDP DDC SDA|Bidir	|Décharge ouverte, 3.3V|
|100|	HDMI_SCL / EDP_TX0_AUXP|	HDMI/EDP DDC SCL|	Produit|	Décharge ouverte, 3.3V|
|96|	HDMI_HPD|	Détecteur de prise chaude HDMI/EDP|	Entrée	|Ouvrir le drain–3.3V|
|94|	HDMI_CEC|	HDMI/EDP CEC|	Bidir|	Ouvrir le drain–1.8V|
</details>


<details>
    <summary>
        SDIO
    </summary>

* Compatible avec le protocole SDIO3.0
* Largeur du bus de données 4-bit

Tableau 8. Description des broches SDIO

|Épingle|	Nom de la broche	|Description du signal|	Direction|	Type de broche|
|---------|--------------|-------------------|--------------|--------------|
|217|GND|	Sol  |	|	|
|219|	SDMMC_DAT0|	Carte SD ou SDIO Données 0	|Bidir|	CMOS – 1.8V/3.3V
|221|	SDMMC_DAT1|	Carte SD ou SDIO Données 1	|Bidir|	CMOS – 1.8V/3.3V
|223|	SDMMC_DAT2|	Carte SD ou SDIO Données 2	|Bidir|	CMOS – 1.8V/3.3V
|225|	SDMMC_DAT3|	Carte SD ou SDIO Données 3	|Bidir|	CMOS – 1.8V/3.3V
|227|	SDMMC_CMD|	Carte SD ou commande SDIO	|Bidir|	CMOS – 1.8V/3.3V
|229|	SDMMC_CLK|	Carte SD ou horloge SDIO	|Produit|	CMOS – 1.8V/3.3V
|126|	SDMMC_DET|	Carte SD ou SDIO DET	|Produit|	CMOS – 1.8V/3.3V
</details>

<details>
    <summary>
        GMAC
    </summary>

Tableau 9. Descriptions des broches Ethernet Gigabit

|Épingle| 	Nom de la broche	|Description du signal	|Direction	|Type de broche|
|---------|--------------|-------------------|--------------|--------------|
|184|	GBE_MDI0_N	|Données de transformateur GbE 0–	|Bidir	|MDI|
|186|	GBE_MDI0_P	|Données de transformateur GbE 0+	|Bidir	|MDI|
|188|	GBE_LED_LINK|LED Ethernet Link (vert)  |Produit |	-|
|190|	GBE_MDI1_N	|Données de transformateur GbE 1–	|Bidir	|MDI|
|192|	GBE_MDI1_P	|Données de transformateur GbE 1+	|Bidir	|MDI|
|194|	GBE_LED_ACT	|LED d'activité Ethernet (jaune)|	Produit|	-|
|196|	GBE_MDI2_N	|Données de transformateur GbE 2–	|Bidir	|MDI|
|198|	GBE_MDI2_P	|Données de transformateur GbE 2+	|Bidir	|MDI|
|200|GND|	Sol  |	|	|
|202|	GBE_MDI3_N	|Données de transformateur GbE 3–	|Bidir	|MDI|
|204|	GBE_MDI3_P	|Données de transformateur GbE 3+	|Bidir	|MDI|
</details>

<details>
    <summary>
        USB3.0
    </summary>

* Intégré deux interfaces USB 3.0 OTG qui combo avec DP TX (USB3OTG_0 et USB3OTG_1)
* Intégré une interface USB 3.0 Host qui combo avec Combo PIPE PHY2 (USB3OTG_2)

Tableau 10. Descriptions des broches USB 3.0 GEN1

|Épingle|	Nom de la broche	|Description du signal|	Direction|	Type de broche|
|---------|--------------|-------------------|--------------|--------------|
|113|GND|	Sol  |	|	|
|161|	PCIE20_2_RXN/SATA30_2_RXN/USBSS_RX_N	|USB SS Recevoir- (USB 3.0 Ctrl #0)	|Entrée	|USB SS PHY|
|163|	PCIE20_2_RXP/SATA30_2_RXP/USBSS_RX_P	|USB SS Recevoir+ (USB 3.0 Ctrl #0)	|Entrée	|USB SS PHY|
|166|	PCIE20_2_TXN/SATA30_2_TXN/USBSS_TX_N	|USB SS Transmit- (USB 3.0 Ctrl #0)	|Produit	|USB SS PHY|
|168|	PCIE20_2_TXP/SATA30_2_TXP/USBSS_TX_P	|USB SS Transmit+ (USB 3.0 Ctrl #0)	|Produit	|USB SS PHY|
</details>

<details>
    <summary>
        Hôte USB 2.0
    </summary>

* Compatible avec les spécifications USB 2.0
* Prise en charge de deux hôtes USB 2.0
* Prend en charge le mode haute vitesse (480 Mbps), pleine vitesse (12 Mbps) et basse vitesse (1.5 Mbps)
* Assistance Spécifications de l'interface du contrôleur d'hôte amélioré (EHCI), révision 1.0
* Assistance Open Host Controller Interface Specification (OHCI), Révision 1.0a

Tableau 11. Descriptions des broches USB 2.0

|Épingle| 	Nom de la broche |Description du signal	|Direction	|Type de broche|
|---|------------|-------------------|--------------|--------------|
|109|	USB0_D_N|	Données USB2.0 Port 0–	|Bidir	|USB PHY|
|111|	USB0_D_P|	USB2.0 Port 0 Data+	|Bidir	|USB PHY|
|115|	USB1_D_N|	Données USB 2.0 Port 1–	|Bidir	|USB PHY|
|117|	USB1_D_P|	USB 2.0 Port 1 Données+	|Bidir	|USB PHY|
|121|	USB2_D_N|	Données USB 2.0 Port 2–	|Bidir	|USB PHY|
|123|	USB2_D_P|	USB 2.0 Port 2 Données+	|Bidir	|USB PHY|
</details>

<details>
    <summary>
        PCIe
    </summary>

**Interface PCIe 2.1**
* Compatible avec la spécification de base PCI Express Révision 2.1
* Prise en charge d'une voie pour chaque interface PCIe 2.1
* Support seulement Complexe racine (RC)
* Prise en charge du taux de données 5 Gbps

Tableau 12. Descriptions des broches PCIe 2.1

|Épingle| 	Nom de la broche|	Description du signal |	Direction	|Type de broche|
|---|------------|-------------------|--------------|--------------|
|171|GND|	Sol  |	|	|
|173|	PCIE1_CLK_N|	PCIe #1 Horloge de référence– (PCIe Ctrl #2)	|Produit|	PCIe PHY|
|175|	PCIE1_CLK_P|	PCIe #1 Horloge de référence+ (PCIe Ctrl #2)	|Produit|    PCIe PHY|
|165|GND|	Sol  |	|	|
|167|	PCIE1_RX_N/SATA30_0_RXN|	PCIe #1 Recevoir 0– (PCIe Ctrl #2 Lane 0)	|Entrée|	PCIe PHY|
|169|	PCIE1_RX_P/SATA30_0_RXP|	PCIe #1 Recevoir 0+ (PCIe Ctrl #2 Lane 0)	|Entrée|	PCIe PHY|
|172|	PCIE1_TX_N|	PCIe #1 Transmet 0– (PCIe Ctrl #2 Lane 0)	|Produit|	PCIe PHY|
|174|	PCIE1_TX_P|	PCIe #1 Transmettre 0+ (PCIe Ctrl #2 Voie 0)	|Produit|	PCIe PHY|
|124|	PCIE_20X1_2_WAKE|	PCIe Réveille-toi. 47 K. Décollage jusqu ' à 3.3V sur le module.	|Entrée|	Égoutter – 3.3V|
|182|	PCIE_20X1_2_CLKREQ|	Demande d'horloge PCIe #1 (PCIe Ctrl #2). Raccordement de 47kш à 3.3V sur le module.	|Bidir|	Égoutter – 3.3V|
|183|	PCIE_20X1_2_RST|PCIe #1 Réinitialiser (PCIe Ctrl #2). Raccordement de 4.7kш à 3.3V sur le module.	|Produit|	Égoutter – 3.3V|


**Interface PCIe 3.0**
* Compatible avec la spécification de base PCI Express Révision 3.0
* Prise en charge des modes de double fonctionnement : Complexe racine (RC) et Point d'extrémité (EP)
* Taux de prise en charge: 2.5 Gbps (PCIe 1.1), 5 Gbps (PCIe 2.1), 8 Gbps (PCIe 3.0)
* Prise en charge de l'agrégation et de la bifurcation avec les voies 1x 4, 2x 2, 4x 1 et 1x 2 + 2x 1

Tableau 13. Descriptions des broches PCIe 3.0

|Épingle 	|Nom de la broche	    |Description du signal |Direction|	Type de broche|
|---|------------|-------------------|--------------|--------------|
|158|GND|	Sol  |	|	|
|160	|PCIE0_CLK_N	|PCIe #0 Horloge de référence–                 |Produit|	PCIe PHY|
|162	|PCIE0_CLK_P	|PCIe #0 Horloge de référence+                 |Produit|	PCIe PHY|
|129|GND|	Sol  |	|	|
|131	|PCIE0_RX0_N	|PCIe #0 Recevoir 0– (PCIe Ctrl #0 Lane 0)|Entrée|	PCIe PHY|
|133	|PCIE0_RX0_P	|PCIe #0 Recevoir 0+ (PCIe Ctrl #0 Lane 0) |Entrée|	PCIe PHY|
|132|GND|	Sol  |	|	|
|134	|PCIE0_TX0_N	|PCIe #0 Transmet 0– (PCIe Ctrl #0 Lane 0) |Produit|	PCIe PHY|
|136	|PCIE0_TX0_P	|PCIe #0 Transmettre 0+ (PCIe Ctrl #0 Voie 0) |Produit|	PCIe PHY|
|177|GND|	Sol  |	|	|
|179|PCIE_30X4_WAKE    |PCIe Réveille-toi. 47 K. Décollage jusqu ' à 3.3V sur le module.|Entrée|	Égoutter – 3.3V|
|180	|PCIE_30X4_CLKREQ|Demande d'horloge PCIe #0 (PCIe Ctrl #0). 47kшpull-up à 3.3V sur le module.|Bidir|Égoutter – 3.3V|
|181	|PCIE_30X4_RST    |PCIe #0 Réinitialiser (PCIe Ctrl #0). 4.7kш pull-up à 3.3V sur le module.|Bidir|	Égoutter – 3.3V|
|135 |GND|	Sol  |	|	|
|137	|PCIE0_RX1_N	|PCIe #0 Recevoir 1– (PCIe Ctrl #0 Lane 1)|Entrée|	PCIe PHY|
|139	|PCIE0_RX1_P	|PCIe #0 Recevoir 1+ (PCIe Ctrl #0 Lane 1)|Entrée|	PCIe PHY|
|138 |GND|	Sol  |	|	|
|140	|PCIE0_TX1_N	|PCIe #0 Transmet 1– PCIe Ctrl #0 Lane 1) |Produit|	PCIe PHY|
|142	|PCIE0_TX1_P	|PCIe #0 Transmettre 1+ (PCIe Ctrl #0 Voie 1) |Produit|	PCIe PHY|
|125 |GND|	Sol  |	|	|
|127|PCIE_30X1_0_WAKE    |PCIe Réveille-toi. 47 K. Décollage jusqu ' à 3.3V sur le module.|Entrée|	Égoutter – 3.3V|
|212	|PCIE_30X1_0_CLKREQ|Demande d'horloge PCIe #0 (PCIe Ctrl #0). 47kшpull-up à 3.3V sur le module.|Bidir|Égoutter – 3.3V|
|195|PCIE_30X1_0_RST |PCIe #0 Réinitialiser (PCIe Ctrl #0). 4.7kш pull-up à 3.3V sur le module.|Bidir|	Égoutter – 3.3V|
|147 |GND|	Sol  |	|	|
|149	|PCIE0_RX2_N	|PCIe #0 Recevoir 2– (PCIe Ctrl #0 Lane 1)|Entrée|	PCIe PHY|
|151	|PCIE0_RX2_P	|PCIe #0 Recevoir 2+ (PCIe Ctrl #0 Lane 1)|Entrée|	PCIe PHY|
|144 |GND|	Sol  |	|	|
|146 |GND|	Sol  |	|	|
|148	|PCIE0_TX2_N	|PCIe #0 Transmet 2– PCIe Ctrl #0 Lane 1) |Produit|	PCIe PHY|
|150	|PCIE0_TX2_P	|PCIe #0 Transmettre 2+ (PCIe Ctrl #0 Voie 1) |Produit|	PCIe PHY|
|130|PCIE_30X2_WAKE    |PCIe Réveille-toi. 47 K. Décollage jusqu ' à 3.3V sur le module.|Entrée|	Égoutter – 3.3V|
|120	|PCIE_30X2_CLKREQ|Demande d'horloge PCIe #0 (PCIe Ctrl #0). 47kшpull-up à 3.3V sur le module.|Bidir|Égoutter – 3.3V|
|195128|PCIE_30X2_RST |PCIe #0 Réinitialiser (PCIe Ctrl #0). 4.7kш pull-up à 3.3V sur le module.|Bidir|	Égoutter – 3.3V|
|153 |GND|	Sol  |	|	|
|155	|PCIE0_RX3_N	|PCIe #0 Recevoir 3– (PCIe Ctrl #0 Lane 1)|Entrée|	PCIe PHY|
|157	|PCIE0_RX3_P	|PCIe #0 Recevoir 3+ (PCIe Ctrl #0 Lane 1)|Entrée|	PCIe PHY|
|152 |GND|	Sol  |	|	|
|154	|PCIE0_TX3_N	|PCIe #0 Transmet 3– PCIe Ctrl #0 Lane 1) |Produit|	PCIe PHY|
|156	|PCIE0_TX3_P	|PCIe #0 Transmettre 3+ (PCIe Ctrl #0 Voie 1) |Produit|	PCIe PHY|
|199|PCIE_30X1_1_WAKE    |PCIe Réveille-toi. 47 K. Décollage jusqu ' à 3.3V sur le module.|Entrée|	Égoutter – 3.3V|
|211	|PCIE_30X1_1_CLKREQ|Demande d'horloge PCIe #0 (PCIe Ctrl #0). 47kшpull-up à 3.3V sur le module.|Bidir|Égoutter – 3.3V|
|197|PCIE_30X1_1_RST |PCIe #0 Réinitialiser (PCIe Ctrl #0). 4.7kш pull-up à 3.3V sur le module.|Bidir|	Égoutter – 3.3V|
</details>

<details>
    <summary>
        Interface SPI
    </summary>

* Support des contrôleurs 5 SPI (SPI0-SPI4)
* Prise en charge de deux sorties de sélection de puces
* Support en mode série-master et serious-slave, configurable par logiciel
  
Tableau 14. Description des broches SPI

|Épingle|	Nom de la broche	|Description du signal	            |Direction|Type de broche|
|---|------------|-------------------|--------------|--------------|
|89|	SPI0_MOSI	|SPI 0 Master Out / Esclave In    |Bidir	|CMOS – 1.8|
|91|	SPI0_SCK	|Horloge SPI 0	                |Bidir	|CMOS – 1.8|
|93|	SPI0_MISO_M2	|SPI 0 Maître en/Slave Out    |Bidir	|CMOS – 1.8|
|95|	SPI0_CS0	|SPI Chip 0 Sélectionner 0	        |Bidir	|CMOS – 1.8|
|97|	SPI0_CS1	|SPI Chip 0 Sélectionner 1	        |Bidir	|CMOS – 1.8|
|102 |GND|	Sol  |	|	|
|104|	SPI1_MOSI	|SPI 1 Master Out / Esclave In	|Bidir	|CMOS – 1.8|
|106|	SPI1_SCK	|Horloge SPI 1	                |Bidir	|CMOS – 1.8|
|108|	SPI1_MISO	|SPI 1 Maître en/Slave Out	|Bidir	|CMOS – 1.8|
|110|	SPI1_CS0	|SPI Chip 1 Sélectionner 0	        |Bidir	|CMOS – 1.8|
|112|	SPI1_CS1	|SPI Chip 1 Sélectionner 1	        |Bidir	|CMOS – 1.8|
</details>

<details>
    <summary>
        Interface I2C
    </summary>
Tableau 15. Description des broches I2C

|Épingle| 	Nom de la broche	|Description du signal|	Direction|Type de broche|
|---|------------|-------------------|--------------|--------------|
|185|	I2C0_SCL	|Général I2C 0 Horloge. Rupture de 2.2kш jusqu'à 3.3V sur module.|	Bidir|	Égoutter – 3.3V
|187|	I2C0_SDA	|Données générales I2C 0. Raccordement de 2.2kш à 3.3V sur le module.|	Bidir|	Égoutter – 3.3V
|189|	I2C1_SCL |Général I2C 1 Horloge. Raccordement de 2.2kш à 3.3V sur le module.|	Bidir|	Égoutter – 3.3V
|191|	I2C1_SDA	|Données générales I2C 1. Raccordement de 2.2kш à 3.3V sur le module.|	Bidir|	Égoutter – 3.3V
|232|	I2C2_SCL	|Général I2C 2 Horloge. Rupture de 2.2kш jusqu'à 1.8V sur le module.|	Bidir|	Égoutter – 1.8V
|234|	I2C2_SDA	|Données générales I2C 2. Raccordement de 2.2kш à 1.8V sur le module.|	Bidir|	Égoutter – 1.8V
|213|	CAM_I2C_SCL	|Caméra I2C Horloge. Raccordement de 2.2k--- vers 3.3V sur le module.|	Bidir|	Égoutter – 3.3V
|215|	CAM_I2C_SDA	|Données de l'appareil photo I2C. Raccordement de 2.2k--- vers 3.3V sur le module.|	Bidir|	Égoutter – 3.3V
</details>

<details>
    <summary>
        Interface UART
    </summary>

* Prise en charge des interfaces 10 UART (UART0-UART9)
* Deux FIFO 64-octet embarqués pour les opérations TX et RX respectivement
* Prise en charge de la transmission ou de la réception de données série 5-bit, 6-bit, 7-bit et 8-bit
* Des bits de communication asynchrones standard tels que le démarrage, l'arrêt et la parité
* Prise en charge de différentes horloges d'entrée pour UART opération pour se lever à 4 Mbps Taux de change
* Prise en charge du mode de contrôle automatique du flux pour toutes les interfaces UART

Tableau 16. Description des broches UART

|Épingle| 	Nom de la broche	|Description du signal	        |Direction|	Type de broche
|---|------------|-------------------|--------------|--------------|
|99|	UART0_TXD	|UART #0 Transmettre	        |Produit|	CMOS – 1.8V
|101|	UART0_RXD	|UART #0 recevoir	        |Entrée|	CMOS – 1.8V
|103|	UART0_RTS	|Demande UART #0 à envoyer	|Produit|	CMOS – 1.8V
|105|	UART0_CTS	|UART #0 Effacer pour envoyer	    |Entrée|	CMOS – 1.8V
|201 |GND|	Sol  |	|	|
|203|	UART1_TXD	|UART #1 Transmettre	        |Produit|	CMOS – 1.8V
|205|	UART1_RXD	|UART #1 recevoir	        |Entrée|	CMOS – 1.8V
|207|	UART1_RTS	|Demande UART #1 à envoyer	|Produit|	CMOS – 1.8V
|209|	UART1_CTS	|UART #1 Effacer pour envoyer	    |Entrée|	CMOS – 1.8V
|236|	UART2_TXD	|UART #2 Transmettre	        |Produit|	CMOS – 1.8V
|238|	UART2_RXD	|UART #2 recevoir	        |Entrée|	CMOS – 1.8V
</details>

<details>
    <summary>
        Bus CAN
    </summary>

* Support pour transmettre ou recevoir le cadre standard CAN
* Prise en charge de la transmission ou de la réception du cadre étendu CAN
* Prise en charge de la transmission ou de la réception de données, de la trame distante, de la trame de surcharge, de la trame d'erreur et de l'intervalle de trame

Tableau 14. Description des broches CAN

|Épingle| 	Nom de la broche	        |Description du signal|	Type de broche de direction
|---|------------|-------------------|--------------|--------------|
|141 |GND|	Sol  |	|	|
|145|	CAN_TX	 |CAN PHY	    | Produit            |	CMOS – 3.3V
|143|	CAN_RX	 |CAN PHY 	|Entrée              |	CMOS – 3.3V 
</details>

<details>
    <summary>
        GPIO
    </summary>

* Tous les GPIOs peuvent être utilisés pour générer des interruptions
* Niveau de support déclencheur et interruption de déclenchement de bord
* Prise en charge de la polarité configurable du déclenchement de niveau interruption
* Prise en charge du bord montant configurable, du bord tombant et des deux gâchettes de bord interruption
* Support de direction de traction configurable (un faible attraction et un faible attraction)
* Prise en charge de la force d'entraînement configurable

Tableau 15. Description des broches GPIO

|Épingle| 	Nom de la broche|	Description du signal|	Direction	|Type de broche
|---|------------|-------------------|--------------|--------------|
|87|GPIO0/GPIO1_C5/VBUS_DET|	GPIO #0 ou USB 0 VBUS Activer #0	|Bidir	|CMOS – 1.8V
|118|GPIO01/GPIO3_A7/CAM1_PWDN|	GPIO #1 ou horloges génériques|	Bidir|	CMOS – 1.8V
|124|GPIO02/GPIO3_A3/MIPI_CAM2_PDN |	GPIO #2|	Bidir|	CMOS – 1.8V
|126|GPIO03/GPIO3_D0/PCIE20X1_2_WAKEN_M0 |	GPIO #3	|Bidir|	CMOS – 1.8V
|127|GPIO04/GPIO4_A4/PCIE_30X1_0_WAKE |	GPIO #4	|Bidir|	CMOS – 1.8V
|128|GPIO05/GPIO4_B0/PCIE30X2_PERSTN_M1	 |	GPIO #5	|Bidir|	CMOS – 1.8V
|130|GPIO06/GPIO4_A7/PCIE_30X2_WAKE|	GPIO #6|	Bidir|	CMOS – 1.8V
|206|GPIO07/GPIO3_A0/PWM10|	GPIO #7 ou module de largeur d'impulsion	|Bidir|	CMOS – 1.8V
|208|GPIO08/GPIO1_C6/PWM15_IR|	GPIO #8 ou ventilateur Tach	|Bidir|	CMOS – 1.8V
|211|I2S1_MCLK_M0/PCIE30X1_1_CLKREQN_M1|	GPIO #9 ou horloge maître de codec audio|	Bidir|	CMOS – 1.8V
|212|GPIO10/GPIO4_A3/PCIE_30X1_0_CLKREQ |	GPIO #10	|Bidir|	CMOS – 1.8V
|216|GPIO11/GPIO3_B0/MIPI_CAM3_CLKOUT|	GPIO #11 ou horloges génériques	|Bidir|	CMOS – 1.8V
|218|GPIO12/I2S2_MCLK_M1/MIPI_CAM3_PDN|	GPIO #12 ou module de largeur d'impulsion	|Bidir|	CMOS – 1.8V
|228|GPIO13/GPIO3_B1/PWM2/MIPI_CAM4_CLKOUT|	GPIO #13 ou module de largeur d'impulsion	|Bidir|	CMOS – 1.8V
|230|GPIO14/GPIO3_A1/PWM11_IR/MIPI_CAM4_PDN | GPIO #14 ou module de largeur d'impulsion	|Bidir|	CMOS – 1.8V
</details>

<details>
    <summary>
        Interface I2C
    </summary>
Tableau 16. Descriptions des broches I2S

|Épingle| 	Nom de la broche|	Description du signal|	Direction|	Type de broche
|---|------------|-------------------|--------------|--------------|
|199|	I2S0_SCLK/PCIE_30X1_1_WAKE	|I2S Audio Port 0 Horloge	|Bidir|	CMOS – 1.8V
|197|	I2S0_FS/PCIE_30X1_1_RST	|I2S Audio Port 0 Horloge de gauche/droite	|Bidir|	CMOS – 1.8V
|193|	I2S0_DOUT	|I2S Audio Port 0 Données sortantes	|Produit|	CMOS – 1.8V
|195|	I2S0_DIN/PCIE_30X1_0_RST|	Données du port audio I2S 0 dans	|Entrée|	CMOS – 1.8V
|226|	I2S1_SCLK	|I2S Audio Port 1 Horloge|	Bidir	|CMOS – 1.8V
|224|	I2S1_FS	|I2S Audio Port 1 Horloge de gauche/droite	|Bidir|	CMOS – 1.8V
|220|	I2S1_DOUT|	I2S Audio Port 1 Données sortantes	|Produit|	CMOS – 1.8V
|222|	I2S1_DIN |	Données du port audio I2S 1 dans	|Entrée	|CMOS – 1.8V
</details>

<details>
    <summary>
      Définitions des épingles
    </summary>

|Fonction ArmSoM-AIM7 |	Numéro de la broche	|Numéro de la broche|	Fonction ArmSoM-AIM7|
|------------------|-------------------------|-------------------------|-------------------------|
|GND_1|	1|	2|	GND_2|
|CSI1_D0_N|	3|	4|	CSI0_D0_N|
|CSI1_D0_P|	5|	6|	CSI0_D0_P|
|GND_3|	7|	8|	GND_4|
|CSI1_CLK_N|	9|	10|	CSI0_CLK_N|
|CSI1_CLK_P|	11|	12|	CSI0_CLK_P|
|GND_5|	13|	14|	GND_6|
|CSI1_D1_N|	15|	16|	CSI0_D1_N|
|CSI1_D1_P|	17|	18|	CSI0_D1_P|
|GND_7|	19|	20|	GND_8|
|CSI3_D0_N|	21|	22|	CSI2_D0_N|
|CSI3_D0_P|	23|	24|	CSI2_D0_P|
|GND_9|	25|	26|	GND_10|
|CSI3_CLK_N|	27|	28|	CSI2_CLK_N|
|CSI3_CLK_P|	29|	30|	CSI2_CLK_P|
|GND_11|	31|	32|	GND_12|
|CSI3_D1_N|	33|	34|	CSI2_D1_N|
|CSI3_D1_P|	35|	36|	CSI2_D1_P|
|GND_13|	37|	38|	GND_14|
|TYPEC0_SSRX1N/DP0_TXD0_N|	39|	40|	CSI4_D2_N|
|TYPEC0_SSRX1P/DP0_TXD0_P|	41|	42|	CSI4_D2_P|
|GND_15|	43|	44|	GND_16|
|TYPEC0_SSTX1N/DP0_TXD1_N|	45|	46|	CSI4_D0_N|
|TYPEC0_SSTX1P/DP0_TXD1_P|	47|	48|	CSI4_D0_P|
|GND_17|	49|	50|	GND_18|
|TYPEC0_SSRX2N/DP0_TXD2_N|	51|	52|	CSI4_CLK_N|
|TYPEC0_SSRX2P/DP0_TXD2_P|	53|	54|	CSI4_CLK_P|
|GND_19|	55|	56|	GND_20|
|TYPEC0_SSTX2N/DP0_TXD3_N|	57|	58|	CSI4_D1_N|
|TYPEC0_SSTX2P/DP0_TXD3_P|	59|	60|	CSI4_D1_P|
|GND_21|61|	62|	GND_22|
|HDMI_TXD2_N/EDP_TX0_D2N|	63|	64|	CSI4_D3_N|
|HDMI_TXD2_P/EDP_TX0_D2P|	65|	66|	CSI4_D3_P|
|GND_23|	67|	68|	GND_24|
|HDMI_TXD1_N/EDP_TX0_D1N|	69|	70|	DSI_D0_N|
|HDMI_TXD1_P/EDP_TX0_D1P|	71|	72|	DSI_D0_P|
|GND_25|	73|	74|	GND_26|
|HDMI_TXD0_N/EDP_TX0_D0N|	75|	76|	DSI_CLK_N|
|HDMI_TXD0_P/EDP_TX0_D0P|	77|	78|	DSI_CLK_P|
|GND_27|	79|	80|	GND_28|
|HDMI_CLK_N/EDP_TX0_D3N|	81|	82|	DSI_D1_N|
|HDMI_CLK_P/EDP_TX0_D3P|	83|	84|	DSI_D1_P|
|GND_29|	85|	86|	GND_30|
|GPIO0/GPIO1_C5/VBUS_DET|	87|	88|	DP0_HPD|
|SPI0_MOSI|	89|	90|	DP0_AUX_N|
|SPI0_SCK|	91|	92|	DP0_AUX_P|
|SPI0_MISO_M2|	93|	94|	HDMI_CEC|
|SPI0_CS0|	95|	96|	HDMI_HPD|
|SPI0_CS1|	97|	98|	HDMI_SDA / EDP_TX0_AUXN|
|UART0_TXD|	99|	100|	HDMI_SCL / EDP_TX0_AUXP|
|UART0_RXD|	101|	102|	GND_31|
|UART0_RTS|	103|	104|	SPI1_MOSI|
|UART0_CTS|	105|	106|	SPI1_SCK|
|GND_32|	107|	108|	SPI1_MISO|
|USB0_D_N|	109|	110|	SPI1_CS0|
|USB0_D_P|	111|	112|	SPI1_CS1|
|GND_33|	113|	114|	CAM0_PWDN|
|USB1_D_N|	115|	116|	CAM0_MCLK|
|USB1_D_P|	117|	118|	GPIO01/GPIO3_A7/CAM1_PWDN|
|GND_34|	119|	120|	CAM2_MCLK/PCIE30X2_CLKREQN_M1|
|USB2_D_N|	121|	122|	CAM2_PWDN|
|USB2_D_P|	123|	124|	GPIO02/GPIO3_A3/MIPI_CAM2_PDN|
|GND_35|	125|	126|	GPIO03/GPIO3_D0/PCIE20X1_2_WAKEN_M0|
|GPIO04/GPIO4_A4/PCIE_30X1_0_WAKE|	127|	128|	GPIO05/GPIO4_B0/PCIE30X2_PERSTN_M1|
|GND_36|	129|	130|	GPIO06/GPIO4_A7/PCIE_30X2_WAKE|
|PCIE0_RX0_N|	131|	132|	GND_37|
|PCIE0_RX0_P|	133|	134|	PCIE0_TX0_N|
|GND_38|	135|	136|	PCIE0_TX0_P|
|PCIE0_RX1_N|	137|	138|	GND_39|
|PCIE0_RX1_P|	139|	140|	PCIE0_TX1_N|
|GND_40|	141|	142|	PCIE0_TX1_P|
|CAN_RX|	143|	144|	GND_41|
|CAN_TX|	145|	146|	GND_42|
|GND_43|	147|	148|	PCIE0_TX2_N|
|PCIE0_RX2_N|	149|	150|	PCIE0_TX2_P|
|PCIE0_RX2_P|	151|	152|	GND_44|
|GND_45|	153|	154|	PCIE0_TX3_N|
|PCIE0_RX3_N|	155|	156|	PCIE0_TX3_P|
|PCIE0_RX3_P|	157|	158|	GND_46|
|GND_47|	159|	160|	PCIE0_CLK_N|
|PCIE20_2_RXN/SATA30_2_RXN/USBSS_RX_N|	161|	162|	PCIE30_CLK_P|
|PCIE20_2_RXP/SATA30_2_RXP/USBSS_RX_P|	163|	164|	GND_48|
|GND_49|	165|	166|	PCIE20_2_TXN/SATA30_2_TXN/USBSS_TX_N|
|PCIE1_RX_N/SATA30_0_RXN|	167|	168|	PCIE20_2_TXP/SATA30_2_TXP/USBSS_TX_P|
|PCIE1_RX_P/SATA30_0_RXP|	169|	170|	GND_50|
|GND_51|	171|	172|	PCIE1_TX_N/SATA30_0_TXN|
|PCIE1_CLK_N|	173|	174|	PCIE1_TX_P/SATA30_0_TXP|
|PCIE1_CLK_P|	175|	176|	GND_52|
|GND_53|	177|	178|	MOD_SLEEP|
|PCIE_30X4_WAKE|	179|	180|	PCIE_30X4_CLKREQ|
|PCIE_30X4_RST|	181|	182|	PCIE_20X1_2_CLKREQ|
|PCIE_20X1_2_RST|	183|	184|	GBE_MDI0_N|
|I2C0_SCL|	185|	186|	GBE_MDI0_P|
|I2C0_SDA|	187|	188|	GBE_LED_LINK|
|I2C1_SCL|	189|	190|	GBE_MDI1_N|
|I2C1_SDA|	191|	192|	GBE_MDI1_P|
|I2S0_DOUT|	193|	194|	GBE_LED_ACT|
|I2S1_SDI0_M0/PCIE_30X1_0_RST|	195|	196|	GBE_MDI2_N|
|I2S1_LRCK_M0/PCIE_30X1_1_RST|	197|	198|	GBE_MDI2_P|
|I2S0_SCLK/PCIE_30X1_1_WAKE|	199|	200|	GND_54|
|GND_55|	201|	202|	GBE_MDI3_N|
|UART1_TXD|	203|	204|	GBE_MDI3_P|
|UART1_RXD|	205|	206|	GPIO07/GPIO3_A0/PWM10|
|UART1_RTS|	207|	208|	GPIO08/GPIO1_C6/PWM15_IR|
|UART1_CTS|	209|	210|	32KOUT|
|I2S1_MCLK_M0/PCIE30X1_1_CLKREQN_M1|211|212|GPIO10/GPIO4_A3/PCIE_30X1_0_CLKREQ|
|CAM_I2C_SCL|	213|	214|	RECOVERY_KEY|
|CAM_I2C_SDA|	215|	216|	GPIO11/GPIO3_B0/MIPI_CAM3_CLKOUT|
|GND_56|	217|	218|	GPIO12/I2S2_MCLK_M1/MIPI_CAM3_PDN|
|SDMMC_DAT0|	219|	220|	I2S1_DOUT|
|SDMMC_DAT1|	221|	222|	I2S1_DIN|
|SDMMC_DAT2|	223|	224|	I2S1_FS|
|SDMMC_DAT3|	225|	226|	I2S1_SCLK|
|SDMMC_CMD|	227|	228|	GPIO08|
|SDMMC_CLK|	229|	230|	GPIO14|
|GND_57|	231|	232|	I2C2_SCL|
|SHUTDOWN_REQ|	233|234|	I2C2_SDA|
|PMIC_BBAT|	235|	236|	UART2_TXD|
|POWER_EN|	237|	238|	UART2_RXD|
|SYS_RESET|	239|	240|	SLEEP/WAKE
|GND|	241|	242|	GND|
|GND|	243|	244|	GND|
|GND|	245|	246|	GND|
|GND|	247|	248|	GND|
|GND|	249|	250|	DND|
|VDD_IN|	251|	252|	VDD_IN|
|VDD_IN|	253|	254|	VDD_IN|
|VDD_IN|	255|	256|	VDD_IN|
|VDD_IN|	257|	258|	VDD_IN|
|VDD_IN|	259|	260|	VDD_IN  |

</details>


## Introduction du produit: AIM-IO {#aim-io}

**AIM-IO** est une carte IO de la série ArmSoM AIM, avec des dimensions de 100x80x29 mm, et est également compatible avec les modules actuels de noyau Nano Jetson. Il s'agit d'un mini ordinateur AI conçu pour les fabricants, les apprenants et les développeurs, capable de mettre rapidement en œuvre la technologie AI dans divers appareils intelligents.

<span id="aim-io-doc-section-1" className="armsom-section-anchor" />

## Matériel AIM-IO {#aim-io-hardware}

### Interface matérielle {#aim-io-hardware-interface}

![AIM-IO](/img/aim/aim-io.png)

<div className="armsom-image-caption">AIM-IO</div>


:::tip
 Le tableau AIM-IO est propulsé par 12V DC. 
:::

### Spécifications matérielles {#aim-io-hardware-spec}

Le Conseil AIM-IO est un conseil d'accompagnement pour les modules AIM conçus pour aider les développeurs à utiliser les modules AIM pour compléter le système et le développement de panneaux intégrés. Par rapport au kit de développeurs Nano Jetson (B01), le panneau AIM-IO est de la même taille mais ajoute des interfaces CSI 2 MIPI, 1 M.2 Key-E et 1 MIPI DSI.

* Port d'affichage 1x
* 1x HDMI-out
* 4x USB 3.0 Type-A
* Ethernet Gigabit
* GPIO: En-tête d'extension 40-PIN
* POE: Alimentation 5 V sur Ethernet
* Connecteur d'alimentation: prise de barrique DC pour entrée d'alimentation 12V
* Extension: M.2 (clé E, PCIe/USB/SDIO/UART), microSD
* MIPI DSI: 1x 4 voies MIPI DSI jusqu'à 4K@60fps (x4)
* MIPI CSI0/1: 2x 2 voies MIPI CSI, Maximum 2.5Gbps par voie.
* MIPI CSI2/3: 1x 4 voies MIPI CSI, Maximum 2.5Gbps par voie.
* Mode de flashage et de périphérique du micrologiciel via USB Type-C
* Dimensions: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 in)
* Poids : 78.4g

### Définition de la broche {#aim-io-pin-definition}

<details id="board-40pin">
    <summary>
       Connecteur AIM7 40-PIN
    </summary>


![ArmSoM AIM7 40Pin](/img/board-pinouts/aim7-40pin.svg)

[Ouvrir le picotement complet](/img/board-pinouts/aim7-40pin.svg)

Coché avec le schéma AIM-IO V1.1. Les chiffres du diagramme sont des broches physiques. NC signifie non connecté; DNP signifie non peuplé. Les fonctions alternatives nécessitent une configuration du système correspondante; les anciens numéros GPIO ne sont pas des offsets de ligne Linux gpiochip. Pin 15 est GPIO3_B0; pin 31 est GPIO3_B4.

<div className='gpio_style'>

| Numéro GPIO (légère) | Fonction | Pin physique | Pin physique | Fonction | Numéro GPIO (légère) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 20 | UART0_RX_M0 / I2C4_SDA_M2 / PWM2_M0 / GPIO0_C4 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 21 | UART0_TX_M0 / I2C4_SCL_M2 / PWM4_M0 / I2S1_SDI0_M1 / GPIO0_C5 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 128 | SPI0_MISO_M1 / UART9_RTSN_M1 / I2S1_MCLK_M0 / GPIO4_A0 | <div className='green'>7</div> | <div className='green'>8</div> | SPDIF0_TX_M0 / I2C5_SCL_M3 / UART1_TX_M1 / GPIO1_B6 | 46 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | PWM13_M2 / I2C5_SDA_M3 / UART1_RX_M1 / GPIO1_B7 | 47 |
| 62 | PWM14_M2 / I2C8_SCL_M2 / UART1_RTSN_M1 / GPIO1_D6 | <div className='green'>11</div> | <div className='green'>12</div> | SPI0_MOSI_M1 / UART9_CTSN_M1 / I2S1_SCLK_M0 / GPIO4_A1 | 129 |
| 58 | SPI1_CLK_M2 / UART4_TX_M0 / PWM0_M1 / I2C1_SCL_M4 / I2S0_SDO3 / I2S0_SDI2 / GPIO1_D2 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 104 | GPIO3_B0 / PWM9_M0 / MIPI_CAM3_CLKOUT | <div className='green'>15</div> | <div className='green'>16</div> | GPIO1_D5 / SPI1_CS1_M2 / PDM0_SDI0_M0 | 61 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | SPI1_CS0_M2 / UART4_RX_M0 / PWM1_M1 / I2C1_SDA_M4 / PDM0_SDI3_M0 / I2S0_SDI1 / GPIO1_D3 | 59 |
| 42 | SPI0_MOSI_M2 / PCIE30X4_PERSTN_M3 / UART4_RX_M2 / PDM1_SDI3_M1 / GPIO1_B2 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | SPI0_MISO_M2 / PCIE30X4_WAKEN_M3 / PDM1_SDI2_M1 / GPIO1_B1 | <div className='green'>21</div> | <div className='green'>22</div> | SPI1_MISO_M2 / UART6_TX_M2 / I2C7_SCL_M0 / I2S0_SDO1 / GPIO1_D0 | 56 |
| 43 | SPI0_CLK_M2 / SATA0_ACT_LED_M1 / PCIE30X1_0_WAKEN_M2 / PDM1_CLK1_M1 / UART4_TX_M2 / GPIO1_B3 | <div className='green'>23</div> | <div className='green'>24</div> | SPI0_CS0_M2 / PCIE30X1_0_PERSTN_M2 / PDM1_CLK0_M1 / UART7_RX_M2 / GPIO1_B4 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / UART7_TX_M2 / SPI0_CS1_M2 | 45 |
| 16 | I2C2_SDA_M0 / CAN0_RX_M0 / SPI0_MOSI_M0 / PWM1_M0 / GPIO0_C0 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO0_B7 / CAN0_TX_M0 / SPI0_CS1_M0 / I2C2_SCL_M0 / PWM0_M0 | 15 |
| 103 | PWM8_M0 / GPIO3_A7 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 108 | GPIO3_B4 / I2S2_MCLK_M1 / MIPI_CAM3_PDN | <div className='green'>31</div> | <div className='green'>32</div> | GPIO3_A0 / PWM10_M0 / SPI4_MISO_M1 / I2C6_SDA_M4 / I2S3_MCLK | 96 |
| 105 | UART2_TX_M2 / PWM2_M1 / GPIO3_B1 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 130 | I2S1_LRCK_M0 / SPI0_CLK_M1 / GPIO4_A2 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO1_D7 / I2C8_SDA_M2 / UART1_CTSN_M1 | 63 |
| 57 | UART6_RX_M2 / I2C7_SDA_M0 / GPIO1_D1 / SPI1_MOSI_M2 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO4_A5 / UART3_TX_M2 / I2C3_SDA_M2 / I2S1_SDI0_M0 | 133 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO4_B1 / SPI0_CS1_M1 / UART8_RX_M0 / I2C6_SCL_M3 / I2S1_SDO0_M0 | 137 |

</div>
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ressources {#resources}

### Code source du SDK {#source-code}

<SdkSourceCards model="aim7" />

### Images officielles   {#official-images}

Sur Google Drive, ouvrez le dossier de votre carte et choisissez une image. [Notes de version d’ArmSoM OS](../Getting%20Started/armsom-os.md#changelog) · [Flasher une image système](#aim-io-image-burning-options)

Les systèmes suivants ont été testés et vérifiés officiellement par ArmSoM:  

Lien de téléchargement:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Lien Google Drive</span>
</a>

| logo  | Descriptif  | Télécharger|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 pour AIM7:** <br/>Images système Debian 12 (Bookworm). Ouvrez le dossier correspondant du produit dans le lecteur partagé; les versions disponibles et les variantes de bureau sont listées là. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS pour AIM7:** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) images système. Sélectionnez l'image correspondante dans le dossier produit du lecteur partagé. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Systèmes tiers   {#third-party-systems}

| logo  | Descriptif  | Télécharger|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian pour AIM7 :** <br/>  Armbian est un cadre de construction informatique qui permet aux utilisateurs de créer des images prêtes à utiliser avec des noyaux de travail dans des configurations d'espaces variables pour différents ordinateurs à carte unique. Il fournit diverses images pré-construire pour certaines cartes prises en charge. Ce sont généralement Debian ou Ubuntu aromatisés. | [image armbian](https://armbian.com/boards/armsom-aim7-io) |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **ubuntu-rockchip pour AIM7 :** <br/> Ce projet vise à fournir une expérience Ubuntu par défaut pour les appareils Rockchip RK3588. Commencez dès aujourd'hui avec un serveur Ubuntu ou une image de bureau pour un environnement familier. | [ubuntu-rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |

### Ressources matérielles AIM7  {#aim7-hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Ressources matérielles AIM7</span>
</a>

<br/>

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>AIM7 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>AIM7 2D / 3D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>SMD AIM7</h2>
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
            <h2>Modèle 3D du boîtier</h2>
        </div>
    </div>
</a>
</div>
<br/>

<span id="aim-io-doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Manuel de l'utilisateur AIM7 {#aim-io-user-manual}

Le manuel d'utilisation AIM-IO aide les utilisateurs à comprendre l'utilisation de base des produits AIM et les préparatifs nécessaires pour commencer avec votre ArmSoM-AIM -.

<span id="aim-io-doc-section-3" className="armsom-section-anchor" />

### Commencer {#aim-io-getting-started}

#### Préparation des outils {#aim-io-tools-preparation}

Préparez l’alimentation du kit, puis choisissez la mémoire eMMC intégrée ou une carte microSD comme support de démarrage. Le reste du matériel dépend de votre utilisation.

| Utilisation | Matériel à prévoir |
| --- | --- |
| Alimenter le kit | AIM7 + AIM-IO V1.1 et un adaptateur secteur (12 V DC, 2–3 A) avec une fiche cylindrique de 5,5 mm de diamètre extérieur et de 2,0 mm de diamètre intérieur. |
| Écrire sur la mémoire eMMC intégrée | Reliez le port USB-C de AIM-IO à un ordinateur avec un câble USB-C de données. Laissez la carte sous tension pendant l’écriture. |
| Démarrer sur microSD | Une carte microSD (TF) d’au moins 8 Go, de classe 10 ou supérieure, et un lecteur de cartes. |
| Bureau local | Un écran avec entrée HDMI ou DisplayPort, le câble vidéo correspondant, un clavier et une souris. |
| Accès distant par SSH | Lors de l’installation initiale, configurez le nom d’hôte, le compte utilisateur, le réseau et SSH. Pour une connexion filaire, prévoyez un câble Ethernet. |
| Caméra | [IMX219](#aim-io-csi-imx219) / [ArmSoM Camera Module 1](./armsom-camera-module1) (OV13850) / [SC132GS](#aim-io-sc132gs) |
| Écran MIPI | [Display 10 HD](./armsom-display-10-hd) |

ArmSoM a testé ces cartes SanDisk : microSD de 32 Go pour le développement, cartes de 32 Go pour caméras embarquées ou de surveillance en fonctionnement continu, 8 Go de classe 10, et microSDXC de 128 Go de classe 10 (48 Mo/s).

#### Alimentation électrique {#aim-io-power-supply}

Branchez l’adaptateur sur la prise cylindrique de l’AIM-IO. Pour les exigences propres au module, consultez la rubrique [Alimentation du module](#module-power-supply).

#### Accessoires {#accessories}

<ProductAccessories model="aim7" />

<span id="aim-io-doc-section-4" className="armsom-section-anchor" />

### Modes de flashage {#aim-io-image-burning-options}

<FlashOptions model="aim7" />

Les images système de la série ArmSoM comprennent différents systèmes de fichiers racine, et vous pouvez choisir l'image appropriée pour vos besoins.

:::info
 L'image système comprend le noyau Linux, les programmes de base, etc., qui sont essentiels pour exécuter les produits de la série ArmSoM. Par conséquent, nous devons installer l'image avant de faire fonctionner le produit. 
:::

#### Obtenir l'image du système {#aim-io-obtaining-the-system-image}

Visitez la page d'introduction de la ressource Google Drive pour obtenir l'image du système : [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

:::tip
1. Le nom d'utilisateur/mot de passe par défaut pour les images officielles est armsom/armsom ou root/root.
2. Ubuntu, Armbian et OpenWrt offrent plus de choix pour les amateurs de sources ouvertes fournis par ArmSoM. 
:::

#### Systèmes de gravure Ubuntu, Armbian ou OpenWrt {#aim-io-burning-ubuntu-armbian-or-openwrt-systems}

<span id="flash-community-sd" className="armsom-section-anchor" />

##### Écrire l’image sur une carte microSD avec un lecteur de cartes {#aim-io-using-a-card-reader-to-burn-to-microsd}

**Utilisation d'Etcher pour écrire l'image du système d'exploitation à microSD**

Cette méthode est adaptée pour écrire le système sur une carte SD et est disponible sur Windows, macOS et Linux x64 systèmes d'exploitation.

:::tip
Préparation de l ' embout
1. Une carte microSD
2. Un lecteur de carte SD
3. Télécharger l'image correspondante du système Ubuntu / Armbian / OpenWrt
4. Insérez la carte SD dans le lecteur SD et connectez-la à votre ordinateur.Port USB 
:::

**Utilisation d'Etcher pour écrire l'image du système d'exploitation à microSD**

1. Télécharger balenaEtcher de la [site web balena](https://etcher.balena.io/), en sélectionnant la version pour votre système d'exploitation hôte. La version Linux est en format AppImage.
2. Insérez la carte microSD dans le lecteur microSD.
3. Ouvrez la fenêtre Etcher, sélectionnez « Flash à partir du fichier » et localisez votre image téléchargée. Double-cliquez pour le sélectionner.

![balenaEtcher-flash-from-file](/img/tools/balenaEtcher-flash-from-file.png)

<div className="armsom-image-caption">balenaEtcher-flash-from-file</div>


4. Cliquez sur « Sélectionner la cible » pour choisir la carte microSD à laquelle vous voulez graver.
5. Cliquez sur « Flash » et attendez que le processus soit terminé; cela peut prendre un certain temps.
6. Une fois que vous aurez réussi à graver, vous verrez un message de confirmation.

![balenaEtcher-flash-success](/img/tools/balenaEtcher-flash-success.png)

<div className="armsom-image-caption">balenaEtcher-flash-succès</div>


:::tip
 si les évanouissements clignotent
1. Sous Windows, le processus de gravure d'image doit être "Run en tant qu'administrateur." Certains utilisateurs Linux peuvent avoir besoin d'utiliser le `chmod` commande de le rendre exécutable.
2. Si l'écriture de l'image échoue, veuillez réessayer. 
:::

**Utilisation de Win32DiskImager pour écrire l'image du système d'exploitation à microSD**

1. [Télécharger](https://win32diskimager.org/) l'outil Win32DiskImager.
2. Ouvrez Win32DiskImager.
3. Cliquez sur l'icône du dossier et sélectionnez l'image à écrire.
4. Après avoir terminé les étapes précédentes, cliquez sur le bouton « Écrire » pour commencer à écrire l'image et attendre que le processus soit terminé.

<span id="flash-community-emmc" className="armsom-section-anchor" />

##### Flasher l’eMMC via USB {#aim-io-using-usb-cable-to-burn-to-emmc}

###### Acquisition et installation d'outils {#aim-io-tool-acquisition-and-installation}

La gravure de l'image sur eMMC nécessite l'outil de gravure RKDevTool et l'assistant de pilote RK (assistant de pilote).

Cliquez sur le lien & #160;: [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

![baidu-flash-tool](/img/general-tutorial/baidu-flash-tool.jpeg)

<div className="armsom-image-caption">outil-clic-boîte</div>


###### Installation de l'assistant conducteur {#aim-io-installing-driver-assistant}

Décompresser le logiciel Driver Assistant et double-cliquez sur DriverInstall.exe pour entrer dans l'interface d'installation du pilote.

Cliquez sur "Installer le pilote" pour démarrer l'installation. Si vous ne savez pas si une ancienne version du pilote est déjà installée, cliquez d'abord sur "Désinstaller le pilote" pour la supprimer, puis sur "Installer le pilote".

![Installation de Driver Assistant](/img/general-tutorial/install-driver-assitant.png)

<div className="armsom-image-caption">install-conducteur-assistant</div>


###### Installation de l'outil RKDev {#aim-io-installing-rkdevtool}

RKDevTool est un outil de gravure USB dédié aux produits Rockchip sur la plate-forme Windows, vous permettant de télécharger l'image système vers le produit via USB.

Après avoir dézippé le paquet, il peut être utilisé sans installation; double-cliquez sur RKDevTool.exe pour accéder à l'interface du logiciel.

Le logiciel comporte trois sections principales : télécharger l'image (pour graver l'image en fonction de l'adresse), mettre à jour le firmware et les fonctions avancées.

###### Mode Maskrom/Loader pour la gravure d'images {#aim-io-maskromloader-mode-for-image-burning}

Ce mode convient aux produits qui n'ont pas subi de combustion ou où le système est corrompu et ne peut pas fonctionner **(Applicable à toutes les situations)**.

Nous ouvrons l'outil de gravure RKDevTool et définissons le produit pour entrer en mode de gravure.

```
Please refer to the product-related instructions for operations; the methods to enter Maskrom mode are generally similar across different products.

1. Prepare a Type-C cable for image burning.
2. Disconnect all possible power connections to the product, such as power cables, USB cables, etc.
3. Connect one end of the Type-C cable to the product's OTG interface and the other end to your computer's USB port, then open the RKDevTool software.
4. Short the 10 and 11 pins on the 12-pin interface (as shown) to enter loader mode, then power the product using DC.
5. Wait for the software to prompt that a MASKROM/LOADER device has been found (as shown below), then you can release the button.
6. If it does not succeed, repeat steps 2-5.
```

Pins de raccourcis 10 et 11 pour entrer en mode chargeur.
![aimio-recovery](/img/aim/aimio-recovery.png)

<div className="armsom-image-caption">aspirio-recovery</div>


Maintenez le bouton maskrom enfoncé sur l'objectif7 pour entrer en mode maskrom.

![aimio-maskrom](/img/aim/aimio-maskrom.png)

<div className="armsom-image-caption">l'aimio-maskrom</div>


Commencez à brûler le système.

![rkdevtool-install-emmc](/img/general-tutorial/rkdevtool-install-emmc.png)

<div className="armsom-image-caption">rkdevtool-install-emmc</div>


1. Sélectionnez l'option "Télécharger l'image".
2. Confirmez que le tableau a entré le mode Maskrom.
3. Cliquez sur la cellule vide pour sélectionner les fichiers MiniLoaderAll et Image à utiliser; les fichiers MiniLoaderAll et Image correspondants sont stockés sur Google Drive.
4. Dans l'option "Storage", sélectionnez le support cible eMMC, puis sélectionnez "Force Write by Address", puis cliquez sur "Exécuter".
5. Attendez que l'écriture soit terminée, après quoi l'appareil redémarre automatiquement, comme indiqué dans le côté droit de l'image avec "Télécharger l'image OK."

#### Gravation du système Debian {#aim-io-burning-debian-system}

##### Utilisation d'un lecteur de cartes pour graver en microSD {#aim-io-using-a-card-reader-to-burn-to-microsd-1}

###### Installation de SDDiskTool {#aim-io-installing-sddisktool}

La gravure de l'image sur microSD nécessite l'utilisation de l'outil de gravure SDDiskTool_version.exe.

Cliquez sur le lien & #160;: [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

![baidu-SDDiskTool](/img/general-tutorial/baidu-sd-disk-tool.png)

<div className="armsom-image-caption">outil de baidu-SDDisk</div>


Après avoir dézippé le paquet, vous pouvez l'utiliser sans installation; double-cliquez sur SD_Firmware_Tool.exe pour accéder à l'interface du logiciel.

###### Graver l'image {#aim-io-burning-the-image}

Ouvrez le fichier exécutable SDDiskTool (SD_Firmware_Tool.exe) et insérez la carte SD.

Tout d'abord, sélectionnez la carte SD correcte à graver, puis définissez le mode de fonction à "SD Boot", sélectionnez l'image à graver, et finalement cliquez sur "Démarrer" pour créer l'image de gravure sur la carte SD.

![SDDiskTool](/img/general-tutorial/sd-disk-tool.png)

<div className="armsom-image-caption">Outil SDDisk</div>


Soyez patient pendant que la carte SD est brûlée. Si l'image est grande, le temps de gravure augmentera en conséquence.

:::tip
 rappel
1. En cliquant sur "Créer" peut parfois entraîner une erreur indiquant qu'il ne peut pas graver ; vous pouvez fermer la fenêtre d'erreur et essayer de recommencer à créer. Si cela ne fonctionne toujours pas, essayez de formater la carte SD.
2. Le firmware téléchargé à partir de Google Drive doit être extrait avant le chargement. Sur les PC Windows, l'outil doit être exécuté avec les privilèges de l'administrateur à exécuter. 
:::

##### Utilisation du câble USB pour graver vers eMMC {#aim-io-using-usb-cable-to-burn-to-emmc-1}

Nous ouvrons l'outil de gravure RKDevTool et définissons le produit pour entrer en mode de gravure.

```
1. Prepare a Type-C cable for image burning.
2. Disconnect all possible power connections to the product, such as power cables, USB cables, etc.
3. Connect one end of the Type-C cable to the product's OTG interface and the other end to your computer's USB port, then open the RKDevTool software.
4. Press and hold the Recovery button, then power the product using DC.
5. Wait for the software to prompt that a LOADER device has been found (as shown below), then you can release the button.
6. If it does not succeed, repeat steps 2-5.
```

![recovery-flash-tool](/img/general-tutorial/recovery-flash-update.png)

<div className="armsom-image-caption">outil de récupération-flash-tool</div>


![Outil de flashage Maskrom](/img/general-tutorial/maskroot-flash-update.jpg)

<div className="armsom-image-caption">outil de masque-flash-tool</div>


Les progrès de flashages seront affichés à droite, et une fois terminé, il vous incitera à:
![rkdevtool-success](/img/tools/rkdevtool-success.png)

<div className="armsom-image-caption">rkdevtool-succès</div>


:::tip
Analyse des pannes de flash Si une erreur de démarrage de téléchargement se produit pendant le processus de flash, ou s'il y a des erreurs pendant le processus, comme indiqué dans l'image, il est généralement dû à une mauvaise connexion avec le câble USB, des câbles de faible qualité, ou une alimentation insuffisante du port USB de l'ordinateur. Veuillez changer le câble USB ou le port USB de l'ordinateur pour le dépanner. 
:::

Bien sûr ! Voici la traduction:

---

## Tests des interfaces et des performances {#interface-performance-tests}

<span id="aim-io-doc-section-5" className="armsom-section-anchor" />

### Utilisation de l'interface {#aim-io-interface-usage}

**AIM5 (RK3576) et AIM7 (RK3588) partagent le support AIM-IO; utilisez cette page pour les connexions d'interface et le fonctionnement de base sur l'un ou l'autre module.** Les exemples de sortie utilisent AIM7 avec Debian 12 / Linux 6.1. Confirmez les noms de périphérique, les numéros GPIO et les superpositions pour votre module et votre image.

#### 1. Port de débogage en série {#aim-io-1-debug-serial-port}

Connectez un adaptateur série USB-to-TTL à l'en-tête de débogage du support comme indiqué ci-dessous. Traverser RX/TX et connecter GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Port UART de débogage AIM-IO avec RX sur la broche 3, TX sur la broche 4 et GND sur les broches 7, 9 et 11.](/img/aim/aim-io-debug-uart.svg)

<figcaption>Comptez de gauche à droite comme sur la photo. Reliez GND à l’une des broches 7, 9 ou 11.</figcaption>
</figure>

Ces numéros renvoient à l'en-tête de débogage de l'image, et non à l'en-tête 40-pin.

:::tip
Afficher les paramètres du port sériel

- Taux de baudrage: **1500000**
- bits de données: 8
- Boutons d'arrêt : 1
- Parité: Aucune
- Contrôle du débit: Aucun

:::

Configurez le terminal série, puis activez le tableau pour afficher les journaux de démarrage et se connecter.

| Nom d'utilisateur | Mot de passe par défaut |
| --- | --- |
| `root` | `root` |
| `armsom` | `armsom` |

#### 2. Port Ethernet {#aim-io-2-ethernet-port}

1. D'abord, branchez une extrémité du câble Ethernet dans le port Ethernet ArmSoM-AIM-S et connectez l'autre extrémité à un routeur, assurant ainsi le fonctionnement du réseau.
2. Après le démarrage, le système attribuera automatiquement une adresse IP à la carte Ethernet via DHCP sans configuration supplémentaire.
3. Pour vérifier l'adresse IP du système ArmSoM-AIM Linux, utilisez la commande suivante :

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c2:ed:bc:48:3b:7a brd ff:ff:ff:ff:ff:ff
    inet 192.168.10.106/24 brd 192.168.10.255 scope global dynamic noprefixroute eth0
       valid_lft 86396sec preferred_lft 86396sec
    inet6 fe80::7351:88a9:9b4c:11be/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

Après les bottes ArmSoM-AIM, il y a trois façons de vérifier l'adresse IP :

- Connectez-vous à un écran HDMI, connectez-vous au système et utilisez le terminal pour entrer dans le `ip a` commande.
- Utilisez le terminal de port série de débogage pour entrer dans le `ip a` commande pour vérifier l'adresse IP.
- S'il n'y a pas de port série de débogage ou d'affichage HDMI, vous pouvez vérifier l'adresse IP ArmSoM-AIM-S par l'interface de gestion du routeur. Cependant, cette méthode ne permet pas souvent d'afficher l'adresse IP ArmSoM-AIM. Si vous n'êtes pas visible, suivez ces étapes de dépannage :
    - Tout d'abord, vérifiez si le système Linux a démarré correctement. Si la LED verte de ArmSoM-AIM est solide, elle indique généralement une botte normale. Si seulement la LED rouge est allumée, le système n'a pas démarré correctement.
    - Assurez-vous que le câble Ethernet est connecté en toute sécurité ou essayez un câble différent.
    - Tester avec un autre routeur, car de nombreux problèmes surviennent lorsque les routeurs n'assignent pas correctement des adresses IP ou ne les assignent pas mais ne les affichent pas dans l'interface de gestion.
    - Si aucun routeur alternatif n'est disponible, connectez un écran HDMI ou utilisez le port série de débogage pour vérifier l'adresse IP.

:::tip
 Il est important de noter que le ArmSoM-AIM assigne automatiquement une adresse IP via DHCP sans aucun réglage requis. 
:::

4. Utilisez le `ping` commande pour vérifier la connectivité réseau.

La commande de tester la connectivité réseau est la suivante. Vous pouvez interrompre le `ping` commande en utilisant le raccourci Ctrl+C :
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

#### 3. Clé M.2 E (Wi-Fi / Bluetooth) {#aim-io-3-m2-key-e-wi-fi--bluetooth}

AIM-IO fournit une fente M.2 Key E. L'exemple suivant utilise le testé **Intel AX200**: Wi-Fi utilise PCIe, tandis que Bluetooth utilise USB. Installez la carte et connectez ses antennes avant de pouvoir alimenter le tableau.

##### Identifier l'AX200 {#aim-io-identify-the-ax200}

```bash
armsom@armsom:~$ lspci -nnk -s 01:00.0
```

Résultats obtenus auprès du conseil d'administration :

```text
01:00.0 Network controller [0280]: Intel Corporation Wi-Fi 6 AX200 [8086:2723] (rev 1a)
        Subsystem: Intel Corporation Wi-Fi 6 AX200NGW [8086:0084]
        Kernel driver in use: iwlwifi
        Kernel modules: iwlwifi
```

Utiliser `lspci -nn` pour trouver l'adresse réelle de PCIe d'abord. `Kernel driver in use: iwlwifi` confirme que le conducteur est lié. Si le journal des rapports `no suitable firmware found`, vérifiez que l'image contient `/lib/firmware/iwlwifi-cc-a0-72.ucode`.

##### Utiliser le Wi-Fi {#aim-io-use-wi-fi}

1. Démarrer NetworkManager, activer Wi-Fi, et vérifier le nom de l'interface sans fil (`wlp1s0` dans cet exemple):

```bash
armsom@armsom:~$ sudo systemctl start NetworkManager
armsom@armsom:~$ sudo nmcli radio wifi on
armsom@armsom:~$ nmcli device status
```

2. Scanner et lister les réseaux Wi-Fi à proximité :

```bash
armsom@armsom:~$ sudo nmcli device wifi list ifname wlp1s0 --rescan yes
```

3. Connectez-vous à un réseau et entrez le mot de passe lorsque vous êtes invité à :

```bash
armsom@armsom:~$ sudo nmcli --ask device wifi connect 'YourWiFiName' ifname wlp1s0
```

NetworkManager enregistre une connexion réussie et se reconnecte sur les bottes suivantes. Vérifiez l'état de la connexion & #160;:

```bash
armsom@armsom:~$ nmcli -f DEVICE,TYPE,STATE device
```

Extrait du tableau:

```text
DEVICE          TYPE      STATE
wlp1s0          wifi      connected
```

4. Déconnectez la connexion Wi-Fi actuelle :

```bash
armsom@armsom:~$ sudo nmcli device disconnect wlp1s0
```

##### Utiliser Bluetooth {#aim-io-use-bluetooth}

```bash
armsom@armsom:~$ lsusb -d 8087:0029
armsom@armsom:~$ bluetoothctl show
```

Extrait du tableau:

```text
Bus 004 Device 002: ID 8087:0029 Intel Corp. AX200 Bluetooth
Controller 38:7A:0E:75:1A:15 (public)
        Name: armsom
        Alias: armsom
        Class: 0x007c0000
        Powered: yes
```

Mettre le périphérique cible en mode découverte/paire, puis utiliser `bluetoothctl`- Oui. Remplacer l'adresse de l'exemple par l'adresse trouvée lors de la numérisation :

```text
armsom@armsom:~$ bluetoothctl
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair AA:BB:CC:DD:EE:FF
[bluetooth]# trust AA:BB:CC:DD:EE:FF
[bluetooth]# connect AA:BB:CC:DD:EE:FF
[bluetooth]# scan off
[bluetooth]# quit
```

#### 4. HDMI {#aim-io-4-hdmi}

| Modèle | AIM7 | AIM5  |
| ----- | ----- | ------ |
| Résolution | 8Kp60 | 4Kp120 |

1. Utilisez un câble HDMI pour connecter le ArmSoM-AIM à un écran HDMI.
2. Si l'affichage HDMI affiche une image après le démarrage du système Linux, l'interface HDMI fonctionne correctement.

:::tip
 Notez que de nombreux ordinateurs portables ont des ports HDMI qui ne prennent en charge que la fonctionnalité de sortie. Cela signifie qu'ils ne peuvent pas afficher la sortie HDMI d'autres appareils sur leurs écrans. Lorsque vous essayez de connecter le HDMI de la carte de développement à un port portable HDMI, veuillez confirmer si votre ordinateur supporte la fonctionnalité d'entrée HDMI. Si aucun affichage n'est affiché, vérifiez d'abord si la version système comprend un environnement de bureau, car les versions serveur n'affichent que le terminal. 
:::

#### 5. DP (Porte d'affichage) {#aim-io-5-dp-displayport}

| Modèle | AIM7 | AIM5  |
| ----- | ----- | ------ |
| Résolution | 4Kp60 | 4Kp60 |

1. Utilisez un câble DP pour connecter le ArmSoM-AIM à un écran DP.
2. Si l'affichage DP affiche une image après que le système Linux a démarré, l'interface DP fonctionne correctement.

#### 6. USB {#aim-io-6-usb}

AIM-IO fournit quatre ports USB 3.0 Type-A pour claviers, souris, lecteurs USB et caméras UVC.

##### Clavier, souris et vitesse USB {#aim-io-keyboard-mouse-and-usb-speed}

Connectez un clavier ou une souris pour l'utiliser sur le bureau. Inspectez la topologie USB avec :

```bash
armsom@armsom:~$ lsusb -t
```

Extrait du tableau:

```text
/:  Bus 03.Port 1: Dev 1, Class=root_hub, Driver=xhci-hcd/1p, 5000M
    |__ Port 1: Dev 2, If 0, Class=Hub, Driver=hub/4p, 5000M
        |__ Port 4: Dev 3, If 0, Class=Mass Storage, Driver=usb-storage, 5000M
```

Vérifiez la vitesse sur la ligne de l'appareil: `5000M` indique USB 3.0 pour ce lecteur; `480M` indique USB 2.0. Les vitesses inférieures sont normales pour les claviers et les souris. La vitesse du moyeu racine ne permet pas à elle seule d'établir la vitesse du périphérique.

##### Stockage USB {#aim-io-usb-storage}

```bash
armsom@armsom:~$ lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS /dev/sda
```

Résultats obtenus auprès du conseil d'administration :

```text
NAME    SIZE TYPE FSTYPE MOUNTPOINTS
sda    29.3G disk
└─sda1 29.3G part vfat
```

Confirmez le dispositif et la partition avant de monter. Cet exemple utilise `/dev/sda1`:

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/usb
armsom@armsom:~$ sudo mount /dev/sda1 /mnt/usb
armsom@armsom:~$ ls /mnt/usb
# Unmount before unplugging the drive.
armsom@armsom:~$ sudo umount /mnt/usb
```

##### Caméra USB {#aim-io-usb-camera}

Connectez une caméra USB compatible avec les UVC et localisez ses nœuds et formats pris en charge. Ne pas utiliser un nœud MIPI pour ce test.

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
armsom@armsom:~$ v4l2-ctl -d /dev/videoX --list-formats-ext
```

Remplacez `/dev/videoX` par le nœud de capture UVC réel. Sur une image de bureau, vous pouvez aussi prévisualiser la caméra dans Cheese.

Dans une session de bureau, utilisez la commande suivante pour afficher la prévisualisation avec le décodage matériel. Cet exemple utilise le nœud de capture `/dev/video40`.

```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>

##### Cliquant de type C USB {#aim-io-usb-type-c-flashing}

Le port Type-C du carte porteuse se connecte à un ordinateur pour clignoter en mode Chargeur/Maskrom. Voir [Options de gravure d'image](#aim-io-image-burning-options) sur cette page. Alimentez la carte à travers l'entrée 12V DC décrite ci-dessus.

#### 7. Carte TF {#aim-io-7-tf-card}

Démarrer depuis eMMC, insérer une carte TF/microSD et inspecter son appareil et ses partitions. Sur la carte testée, `/dev/mmcblk1` est la carte TF et `/dev/mmcblk0` est eMMC; ne les confondez pas.

```bash
armsom@armsom:~$ lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS /dev/mmcblk1
armsom@armsom:~$ cat /sys/class/block/mmcblk1/device/type
```

Résultats obtenus auprès du conseil d'administration :

```text
NAME         SIZE TYPE FSTYPE MOUNTPOINTS
mmcblk1     29.1G disk
├─mmcblk1p1    8M part
├─mmcblk1p2  128M part ext2
└─mmcblk1p3   29G part ext4
SD
```

Cette carte d'exemple contient une image système; une carte de données peut avoir des partitions différentes. Sélectionnez une partition avec un système de fichiers à partir `lsblk`- Oui. L'exemple suivant monte la troisième partition en lecture seule :

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/tfcard
armsom@armsom:~$ sudo mount -o ro /dev/mmcblk1p3 /mnt/tfcard
armsom@armsom:~$ ls /mnt/tfcard
armsom@armsom:~$ sudo umount /mnt/tfcard
```

#### 8. CCF {#aim-io-8-rtc}

Le AIM7 testé utilise un CCF compatible HYM8563 sur `i2c4`- Oui. Connectez la batterie de secours du CCF et confirmez l'enregistrement de l'appareil :

```bash
armsom@armsom:~$ cat /sys/class/rtc/rtc0/name
armsom@armsom:~$ dmesg | grep rtc-hym8563
```

Extrait du tableau:

```text
rtc-hym8563 4-0051
[    2.149494] rtc-hym8563 4-0051: rtc information is valid
[    2.156470] rtc-hym8563 4-0051: registered as rtc0
```

Vérifier que le temps du système est correct avant de l'écrire au CCF :

```bash
armsom@armsom:~$ date
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
armsom@armsom:~$ sudo poweroff
```

Laissez la batterie RTC connectée et déconnectez seulement la puissance principale. Puissance allumée après quelques minutes et utilisation `hwclock -r -f /dev/rtc0` pour vérifier que le temps a avancé. La déconnexion de la batterie de secours ne permet pas de tester le temps de travail soutenu par la batterie.

#### 9. MIPI-CSI {#aim-io-9-mipi-csi}

| Port | Module caméra | Résolution et cadence du capteur |
| --- | --- | --- |
| CAM0 (J13) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recadrage)<br/>640×480 @ 30 fps |
| CAM0 (J13) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recadrage)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recadrage)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recadrage)<br/>640×480 @ 30 fps |
| CAM2 (J12)<br/>pas de 0,3 mm | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM2 (J12) | [ArmSoM Camera Module 3 (SC132GS, couleur)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| CAM3 (J24)<br/>pas de 0,3 mm | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM3 (J24) | [ArmSoM Camera Module 3 (SC132GS, couleur)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Attention

- **Coupez l’alimentation avant de brancher ou de débrancher la nappe.** Choisissez l’overlay selon l’adresse I²C réelle de l’IMX219. Certains modules ArmSoM utilisent aussi `0x10`.
- Ne réutilisez pas ces signaux de caméra comme GPIO.
  - J12 · RESET → J41.11, STROBE / PWDN → M.2 Key E ALERT#
  - J24 · RESET → J41.36, STROBE / PWDN → J41.15

:::

<span id="aim-io-camera-ports-and-overlays" className="armsom-section-anchor" />

Sur les images Debian 12 et Ubuntu 22.04 créées avec la dernière version du SDK ArmSoM, choisissez l’une des deux méthodes pour activer la caméra.

**Méthode 1 : Utiliser le menu graphique**

Exécutez `sudo armsom-overlay` dans un terminal. Utilisez les flèches ↑/↓ et la barre d’espace pour décocher l’ancien module et sélectionner le nouveau sur le même port. Appuyez sur Esc, sélectionnez **OK** dans **Review**, puis appuyez sur Enter. Consultez le [guide des overlays](/advanced-manual/overlay#menu-config).

- J13 · Raspberry Pi Camera Module 2 (`0x10`) → `raspberrypi-camera-v2 (IMX219, J13, 0x10)`
- J13 · ArmSoM Camera Module 2 (`0x1a`) → `armsom-camera-m2 (IMX219, J13, 0x1a)`
- J49 · Raspberry Pi Camera Module 2 (`0x10`) → `raspberrypi-camera-v2 (IMX219, J49, 0x10)`
- J49 · ArmSoM Camera Module 2 (`0x1a`) → `armsom-camera-m2 (IMX219, J49, 0x1a)`
- J12 · ArmSoM Camera Module 1 → `armsom-camera-m1 (OV13850, J12 CAM2)`
- J12 · ArmSoM Camera Module 3 → `armsom-camera-m3 (SC132GS, J12 CAM2)`
- J24 · ArmSoM Camera Module 1 → `armsom-camera-m1 (OV13850, J24 CAM3)`
- J24 · ArmSoM Camera Module 3 → `armsom-camera-m3 (SC132GS, J24 CAM3)`

**Méthode 2 : Modifier uEnv manuellement**

Dans le fichier de démarrage, retirez le `#` en début de ligne pour le port et le module utilisés. Mettez en commentaire les autres lignes de caméra de ce port.

```bash
sudo nano /boot/uEnv/uEnvarmsom-aim7-io.txt
```

```ini
# CAM0 (J13)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-raspberrypi-camera-v2-imx219-j13-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-m2-imx219-j13-overlay.dtbo

# CAM1 (J49)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-raspberrypi-camera-v2-imx219-j49-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-m2-imx219-j49-overlay.dtbo

# CAM2 (J12)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-m1-ov13850-cs2-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-m3-sc132gs-cs2-overlay.dtbo

# CAM3 (J24)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-m1-ov13850-cs3-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-m3-sc132gs-cs3-overlay.dtbo
```

:::info Remarque

Après avoir enregistré les modifications par l’une ou l’autre méthode, exécutez `sudo reboot`. Si l’overlay est absent, mettez à jour le noyau et les fichiers de l’arbre de périphériques de la carte.

:::

<span id="aim-io-check-sensor-ids" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Identifier les caméras et les nœuds vidéo**

```bash
armsom-camera list
```

Repérez le nœud `/dev/videoN` par modèle et connecteur et utilisez-le dans les commandes ci-dessous.

<span id="aim-io-basic-commands-and-tools" className="armsom-section-anchor" />

<details>
<summary>Installer les outils de capture si nécessaire</summary>

Si la commande `gst-launch-1.0` est introuvable, exécutez les commandes suivantes.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Les éditions bureau et Server permettent la capture photo et vidéo. L’aperçu nécessite un bureau graphique. Quittez avec `Ctrl+C`. Arrêtez toutes les captures avant de changer de mode.

##### CAM0 (J13) / CAM1 (J49) {#aim-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#aim-io-imx219-camera}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

Lors de la réduction de l’aperçu, `bilinear2` atténue l’effet d’escalier sur les lignes fines et le texte. Si vous prenez des photos ou enregistrez des vidéos avec les deux caméras en même temps, utilisez un nom de fichier différent pour chacune.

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
    videoscale method=bilinear2 n-threads=2 ! \
    video/x-raw,width=820,height=616 ! \
    videoconvert ! ximagesink sync=false
```

Deux IMX219 partagent le même profil. Ajoutez `--all` à `set` et `reset` pour les régler ensemble.

<details>
<summary>Passer à 1920×1080 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30 --all
armsom-camera status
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
    videoscale method=bilinear2 n-threads=2 ! \
    video/x-raw,width=960,height=540 ! \
    videoconvert ! ximagesink sync=false
```

</details>

<details>
<summary>Passer à 1640×1232 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30 --all
armsom-camera status
```

Dans ce mode, seule la commande d’enregistrement vidéo désactive la conversion par RGA. MPP assure toujours l’encodage matériel H.264. La file d’attente de l’aperçu contient jusqu’à trois images.

**Capturer une image JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=1640,height=1232,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219-1640x1232.jpg
```

**Enregistrer environ 10 secondes de vidéo H.264 (MP4)**

```bash
GST_MPP_NO_RGA=1 gst-launch-1.0 -e \
    v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1640,height=1232,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1640x1232.mp4
```

**Aperçu sur le bureau (taille de la fenêtre : 820×616)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1640,height=1232,framerate=30/1 ! \
    queue max-size-buffers=3 max-size-bytes=0 max-size-time=0 ! \
    videoscale method=bilinear2 n-threads=2 ! \
    video/x-raw,width=820,height=616 ! \
    videoconvert ! ximagesink sync=false
```

</details>

<details>
<summary>Passer à 640×480 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 640x480 --fps 30 --all
armsom-camera status
```

**Capturer une image JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=640,height=480,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219-640x480.jpg
```

**Enregistrer environ 10 secondes de vidéo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=640,height=480,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-640x480.mp4
```

**Aperçu sur le bureau (taille de la fenêtre : 640×480)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=640,height=480,framerate=30/1 ! \
    videoconvert ! ximagesink sync=false
```

</details>

**Rétablir le mode par défaut**

```bash
sudo armsom-camera reset --camera imx219 --all
armsom-camera status
```

##### CAM2 (J12) / CAM3 (J24) {#aim-io-csi-ov13850-sc132gs}

###### ArmSoM Camera Module 1 (OV13850) {#aim-io-ov13850-camera}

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

Avec deux OV13850 actives, utilisez le mode par défaut.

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

###### ArmSoM Camera Module 3 (SC132GS) {#aim-io-sc132gs}

[ArmSoM Camera Module 3](/armsom-camera-module3)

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
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs.mp4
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

Arrêtez toutes les captures avant de changer de mode. L’outil redémarre le service 3A et choisit automatiquement le profil IQ. Pour 120 ips, le noyau et l’overlay doivent gérer 300 et 600 MHz.

Les deux SC132GS partagent un fichier IQ. `--all` applique le même mode à tous les SC132GS.

Remplacez `120` par la cadence souhaitée.

```bash
sudo armsom-camera set --camera sc132gs --fps 120 --all
armsom-camera status
```

Adaptez `framerate=60/1` à la fréquence choisie. Pour enregistrer environ 10 secondes, réglez `num-buffers` sur dix fois cette fréquence.

**Capturer une image JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**Enregistrer environ 10 secondes de vidéo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**Aperçu sur le bureau (taille de la fenêtre : 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

**Rétablir le mode par défaut**

À 120 fps, les cœurs rapides passent automatiquement en mode performance. Après la capture, changez de cadence ou exécutez `reset` pour rétablir la gestion de fréquence précédente.

```bash
sudo armsom-camera reset --camera sc132gs --all
```

</details>

<figure className="armsom-doc-figure">

![Aperçu de la caméra SC132GS sur le bureau du SiGE5](/img/general-tutorial/armsom-sc132gs.webp)

<figcaption>armsom-sc132gs</figcaption>
</figure>

##### Aperçu de quatre caméras simultanément {#aim-io-preview-four-cameras-simultaneously}

Cet exemple utilise deux IMX219 sur J13 et J49 et deux OV13850 sur J12 et J24. Activez ces quatre overlays et redémarrez.

Téléchargez le [script de prévisualisation de quatre fenêtres](/files/aim7-four-camera-preview.py) au conseil. Dans un terminal local de bureau, entrez son répertoire et lancez :

```bash
sudo apt-get install -y python3-gi gir1.2-gtk-3.0 gir1.2-gstreamer-1.0 gir1.2-gst-plugins-base-1.0
sudo systemctl restart rkaiq_3A.service
python3 aim7-four-camera-preview.py
```

Le script arrange quatre fenêtres égales sur un écran 1920×1080, avec des caméras IMX219 sur le dessus et des caméras OV13850 ci-dessous, en préservant les rapports d'aspect. La sortie ISP est mise à l'échelle de 640×480. Les taux mesurés étaient d'environ 15 FPS pour IMX219 et 25 FPS pour OV13850. Appuyez sur `Ctrl+C` pour sortir.

Le script utilise `/dev/video53`, `/dev/video62`, `/dev/video44`, et `/dev/video71` à partir de cette configuration à quatre caméras AIM7. Sur d'autres images, identifiez les nœuds de sortie ISP correspondants en utilisant `armsom-camera list`, puis mettre à jour la liste des caméras près du début du script. Cet exemple n'a pas été vérifié sur AIM5.

Capture d'écran du test (chaque image de la caméra a tourné 180° pour corriger son orientation, avec des titres inchangés; 1920×1080, compressé sans perte):

![AIM7 simultaneous four-camera preview](/img/aim/aim7-four-camera-preview.webp)

<div className="armsom-image-caption">Aperçu simultané de quatre caméras AIM7</div>

:::tip

Sur le bureau Debian 12, Cheese et guvcview permettent aussi de choisir la caméra et le mode. Voir [Applications de caméra ArmSoM](/advanced-manual/armsom-camera).

:::

#### 10. MIPI DSI {#aim-io-10-mipi-dsi}

Les deux modules connectent les écrans à travers le port DSI MIPI, en utilisant leurs propres panneaux. Utilisations de AIM5 `rk3576-armsom-aim5-display-800x1280-8hd-overlay.dtbo`, activé en `/boot/uEnv/uEnvarmsom-aim5-io.txt`- Oui. L'exemple ci-dessous utilise AIM7 et `rk3588-armsom-aim7-display-800x1280-8hd-overlay.dtbo`; il doit correspondre au panneau réel.

```bash
armsom@armsom:~$ ls /boot/dtb/overlay/rk3588-armsom-aim7-display-*.dtbo
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-aim7-io.txt
```

Activer la ligne correspondante :

```ini
dtoverlay=/dtb/overlay/rk3588-armsom-aim7-display-800x1280-8hd-overlay.dtbo
```

Enregistrer et redémarrer, puis inspecter la connexion d'affichage et toucher les périphériques d'entrée:

```bash
armsom@armsom:~$ ls /sys/class/drm/
armsom@armsom:~$ cat /sys/class/drm/card*-DSI-*/status
armsom@armsom:~$ cat /proc/bus/input/devices
```

L'entrée tactile nécessite un panneau, un contrôleur et une superposition assortis.

#### 11. FAN {#aim-io-11-fan}

Connectez un ventilateur au connecteur du ventilateur du panneau de support. L'arbre officiel de l'appareil `pwm-fan` pilote l'ajuste en fonction de la température. hwmon numérotation peut changer, donc localiser `pwmfan` Premièrement:

```bash
armsom@armsom:~$ grep -H '^pwmfan$' /sys/class/hwmon/hwmon*/name
```

La carte testée utilise `hwmon7`:

```bash
armsom@armsom:~$ cat /sys/class/hwmon/hwmon7/name
armsom@armsom:~$ cat /sys/class/hwmon/hwmon7/pwm1
```

```text
pwmfan
0
```

`pwm1` est une valeur de contrôle PWM de 0 à 255, et non une lecture RPM. Une valeur de 0 à basse température est normale.

#### 12. 40 PIN {#aim-io-12-40-pin}

L'en-tête AIM-IO 40-pin expose les signaux GPIO, I2C, SPI, UART et PWM multiplexés. **Le [table de broche](#aim-io-pin-definition) et les conflits ci-dessous sont des exemples AIM7**; utiliser la documentation du module AIM5 pour confirmer sa cartographie GPIO. Les fonctions disponibles dépendent de l'arborescence des périphériques et d'autres périphériques connectés.

| Fonction activée | Pins d'en-tête physiques à éviter |
| --- | --- |
| I2C4 (RTC, CAM1 et certains contrôleurs tactiles d'affichage) | 3, 5 |
| CAM0 I2C2 | 27, 28 |
| OV13850 Réinitialisation, PWDN et horloges | 11, 15, 31, 33, 36 |
| SC132GS · RESET / STROBE | 11, 15, 36 |
| La configuration d'affichage DSI MIPI ci-dessus | 7, 32 |

Ne pas changer les broches utilisées par une caméra ou un RTC en sorties GPIO. Vérifier la propriété actuelle avant utilisation :

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/gpio
armsom@armsom:~$ sudo cat /sys/kernel/debug/pinctrl/pinctrl-rockchip-pinctrl/pinmux-pins
```

Voir [Utilisation de GPIO](<../Interface Usage/2_gpio.md>), [Utilisation de UART](<../Interface Usage/5_uart.md>), [Utilisation de SPI](<../Interface Usage/7_spi.md>), et [Utilisation de PWM](<../Interface Usage/6_pwm.md>), en sélectionnant les signaux à partir de la définition de la broche de votre module. Éteignez avant de connecter les périphériques et confirmez la tension du signal par rapport à la définition et au schéma de la broche porteuse.


<span id="doc-section-5" className="armsom-section-anchor" />

## Certificat de produit {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

<span id="doc-section-6" className="armsom-section-anchor" />

## État des approvisionnements {#supply-statement}

Le ArmSoM-AIM7 sera produit au moins jusqu'en août 2034.

## Acheter des échantillons {#purchase-samples}

<PurchaseLinks product="aim7" />

Pour toute demande OEM ou ODM, écrivez à [sales@armsom.org](mailto:sales@armsom.org).

## Que disent les autres sur le AIM7 ? {#what-do-others-say-about-the-aim7}

- [sesfoss](https://itsfoss.com/armsom-aim7-review/): ArmSoM AIM7 : Un dispositif Rockchip prometteur pour le développement de l'IA
- [TAOofmac](https://taoofmac.com/space/blog/2025/03/12/2000): Le module ArmSoM AI 7
- [Techniquement incertain](https://www.youtube.com/watch?v=J9VmcyJ_t4g&list=PLtGrcSFVfrfRr9KafWQoh2wvKzP9F2bYs): ArmSoM AIM7 & AIMIO (RK3588) : Points de repère et recherche approfondie en action
- [Comparaison sbc](https://sbc.compare/5-armsom-aim7-8gb): Comparaison des repères AIM7 sur sbc.compare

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

Sans mesures de refroidissement efficaces, la température de surface de la puce principale peut dépasser les degrés 60. Lors de la manipulation de l'appareil, évitez tout contact direct avec la SoC et les inducteurs de puissance environnants pour prévenir les brûlures. Veiller à ce que l'environnement soit bien ventilé pendant l'exploitation afin d'éviter une accumulation de chaleur localisée, ce qui pourrait entraîner une surchauffe. De plus, ne placez pas l'appareil dans la lumière directe du soleil. Il est recommandé de choisir entre les [Résidus de chaleur dédié](./sige-active-cooling-kit#aim7), ou des kits de refroidissement tiers basés sur des conditions d'utilisation spécifiques pour assurer une performance de refroidissement optimale.

:::
