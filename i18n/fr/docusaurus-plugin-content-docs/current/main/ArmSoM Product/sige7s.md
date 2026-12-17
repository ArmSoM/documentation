---
title: "ArmSoM Sige7S Ohio RK3588S Documentation informatique à un seul service"
description: "Le ArmSoM-Sige7s est alimenté par le Rockchip RK3588s, un processeur octacore phare de nouvelle génération 64-bit. Il dispose d'un riche éventail d'interfaces matérielles, couvrant les bus de communication couramment utilisés dans l'industrie intégrée, tels que I2C, SPI, UART et CAN. Pour le multimédia, le port micro HDMI prend en charge la sortie vidéo jusqu'à 8K sur 60fps. Son processeur octa-core, qui est monté jusqu'à 2.4GHz, répond aux besoins quotidiens de multitâche pour des applications telles que les serveurs et les passerelles. Le NPU intégré fournit 6 TOPS de puissance de calcul, améliorant considérablement les performances de différents algorithmes de modèles."
keywords: [armsom, armsom-sige7s, rk3588s maker kit, rockchip, rk3588s product overview]
sidebar_label: "Sige7s"
sidebar_position: 2
slug: /armsom-sige7s
image: /img/sige/sige7s-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';


import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige7s" className="armsom-section-anchor" />

<ProductIntro model="sige7s" title="Introduction du produit: Sige7s" />

Processeur Rockchip RK3588S à huit cœurs · 6 TOPS NPU · Jusqu’à 32 Go de RAM

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Aperçu général {#overview}

Les ArmSoM-Sige7s est alimenté par Rockchip le dernier phare RK3588s ,octa-core 64 -bit processeur, avec une fréquence maximale de 2.4GHz , un 6 TOPS NPU, et jusqu'à 32GB de la RAM. 

![ArmSoM-sige7s](/img/sige/sige7s-bananer.png)

<div className="armsom-image-caption">ArmSoM-sige7s</div>


Sige7s est appliqué pour diverses applications, telles que les PC ARM, l'informatique de bord, les serveurs cloud, l'IA, l'informatique de cloud, la réalité virtuelle/augmentée, la blockchain, les NVR intelligentes et plus encore.
 

Le SoC prend en charge jusqu'au décodage vidéo 8K et le codage vidéo 8K@30fps H.264/H.265; les modes réels dépendent du logiciel système.

### Paramètres clés {#key-parameter}

- **SoC**: Rockchip RK3588s
- **CPU**: 4x Cortex-A76 @ 2.4GHz + 4x Cortex-A55 @ 1.8GHz, 8nm
- **GPU**: ARM Mali-G610 MP4 
- **NPU**: Jusqu'à 6 TOPS (INT8), prend en charge le calcul mixte INT4/INT8/INT16
- **VPU/Codec**:
  - **Décoder le matériel**: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **Encoder le matériel**: 8K@30fps H.265 / H.264
- **RAM**: 2GB/4GB/8GB/16GB/32GB (max. 32GB) 64bit LPDDR4/LPDDR4x
- **Stockage**: module 16GB/32GB/64GB/128GB eMMC, à bord du flash 16MB SPI; voir le flash [64GB eMMC guide du module](./armsom-emmc-module) pour l'installation et l'achat des informations.
- **WIFI/BT**: IEEE 802.11a/b/g/n/ac/ax WIFI6 et BT5 
- **Tension de fonctionnement**: Tension d'entrée large, 5V à 23V (±5% de tolérance)
- **Température de fonctionnement**: 0°C ~ 80°C  
- **OS**: 
  - **Fonctionnaires**: Debian 12, Ubuntu 22.04
  - **3ème fête**: Armbian, Arche Linux, ouvre-t-on
- **PCB**: couche 12
- **Poids**: 46.6g
- **Taille**: 92mm × 62mm x 14.6mm

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Matériel {#hardware}

### Interface matérielle {#hardware-interface}

![ArmSoM-Sige7s front & back](/img/sige/armsom-sige7s-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige7s avant &amp; arrière</div>

 
### Spécifications matérielles {#hardware-spec}
<details>
    <summary>
        Spécifications matérielles Sige7s
    </summary>
<table>
    <thead>
        <tr>
            <th>Catégorie</th>
            <th>Paramètres fonctionnels</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>SOC</th>
            <th><li>Rockchip RK3588s</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588s Quad-core Cortex-A76 @ 2.4GHz + Quad-core Cortex-A55 @ 1.8GHz, 8nm process</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>Mali-G610 MP4 GPU (4x256Ko Cache L2)</li><li>Prend en charge OpenGL ES3.2 / OpenCL2.2 / Vulkan1.1</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS @ INT8 (noyaux NPU 3)</li><li>Supporte les opérations mixtes INT4 / INT8 / INT16</li><li>Supporte les cadres d'apprentissage profond : TensorFlow, MXNet, PyTorch, Caffe, Tflite, Onnx NN, Android NN, etc.</li></th>
        </tr>
         <tr>
            <th>VPU / Codec</th>
            <th><li>Décodage du matériel : 8K @ 60fps H.265 / VP9 / AVS2, 8K @ 30fps H.264 AVC/MVC, 4K @ 60fps AV1, 1080P @ 60fps MPEG-2/-1 / VC-1 / VP8</li><li>Encodage du matériel: 8K @ 30fps H.265 / H.264</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>ISP 48MP intégré avec HDR & 3DNR</li></th>
        </tr>
        <tr>
            <th>RAM</th>
            <th><li>2GB / 4GB / 8GB / 16GB / 32GB (configuration maximale jusqu'à 32GB) 64-bit LPDDR4 / LPDDR4x</li></th>
        </tr>
        <tr>
            <th>Flash</th>
            <th><li>16GB / 32GB / 64GB / 128GB eMMC</li><li>Prise en charge de l'extension de carte MicroSD</li></th>
        </tr>
        <tr>
            <th>Réseautage</th>
            <th><li>Wi-Fi 6 + BT5.0 (AIC8800)</li><li>Port Gigabit Ethernet avec fonction PoE (nécessite un module PoE supplémentaire)</li></th>
        </tr>
        <tr>
            <th>Sortie vidéo</th>
            <th><li>1x DP1.4 (2-Lane), prend en charge jusqu'à 4K @ 60fps</li><li>1x HDMI 2.1, supporte jusqu'à 8K @ 60fps</li><li>1x DSI (2-Lane), prend en charge la résolution d'affichage max 1280×800</li></th>
        </tr>
        <tr>
            <th>Entrée vidéo</th>
            <th><li>1 × MIPI CSI-2 (2 lanes) · IMX219 · 3280×2464 @ 15 fps</li></th>
        </tr>
        <tr>
            <th>Audio</th>
            <th><li>Sortie audio 1x HDMI</li><li>Sortie audio 1x HP-OUT (Headphone)</li><li>Sortie audio 1x USB Type-C 3.0 (DP1.4)</li></th>
        </tr>
        <tr>
            <th>Interfaces USB</th>
            <th><li>2x USB 3.0 (supporte USB 3.1 Gen1) avec des taux de données allant jusqu'à 5Gbps</li><li>2x USB 2.0, prenant en charge les modes à vitesse élevée (480Mbps), à vitesse totale (12Mbps) et à vitesse faible (1.5Mbps)</li></th>
        </tr>
        <tr>
            <th>40-PIN</th>
            <th><li>Entièrement compatible avec l'en-tête Raspberry Pi 40-pin, permettant de connecter une large gamme d'accessoires et de périphériques</li><li>Supporte UART / SPI / I2C / I2S / PWM / ADC / 5V Puissance / 3.3V Puissance</li></th>
        </tr>
        <tr>
            <th>Autres</th>
            <th><li>1x Connecteur d'entrée de batterie pour alimenter la puce RTC de faible puissance (LK8563S)</li><li>LEDs d'état 2x (Lignes LED vertes s'allument pendant le fonctionnement normal du système)</li></th>
        </tr>
        <tr>
            <th>Alimentation électrique</th>
            <th><li>Tension d'entrée large gamme: 5V – 23V</li></th>
        </tr>
        <tr>
            <th>Boutons</th>
            <th><li>bouton 1x PWRON (supporte la fonctionnalité sommeil/éveil)</li><li>bouton de Maskrom 1x (supporte l'entrée en mode de flash de Maskrom)</li></th>
        </tr>
        <tr>
            <th>Soutien OS</th>
            <th><li>Support officiel: Debian 12, Ubuntu 22.04</li><li>Support tiers: Armbian</li></th>
        </tr>
        <tr>
            <th>Dimensions</th>
            <th><li>85 mm × 56 mm × 17 mm</li></th>
        </tr>
        <tr>
            <th>Temps d'exploitation</th>
            <th><li>0°C ~ 80°C</li></th>
        </tr>
    </tbody>
</table>
</details>

### Schéma de bloc RK3588s {#rk3588s-block-diagram}

<details>
    <summary>
        Schéma de bloc RK3588s
    </summary>
    <img
  src="/img/sige/rk3588s.png"
  alt="rk3588s block diagram"
  className="session-details-live-video"/>
</details>

### Définitions des épingles de matériel {#hardware-pin-definitions}

<details id="board-40pin">
    <summary>
        En-tête 40-PIN
    </summary>
   


![ArmSoM SIGE7S 40Pin](/img/board-pinouts/sige7s-40pin.svg)

[Ouvrir le picotement complet](/img/board-pinouts/sige7s-40pin.svg)

Cocher le schéma V1.0. Les chiffres du diagramme sont des broches physiques. NC signifie non connecté; DNP signifie non peuplé. Les fonctions alternatives nécessitent une configuration du système correspondante; les anciens numéros GPIO ne sont pas des offsets de ligne Linux gpiochip. Pin 7 est GPIO1_B7; PWM3_IR_M3 est sur pin 12, GPIO1_A7.

Exemples de nœuds de périphériques du tableau précédent: `/dev/i2c1`, `/dev/i2c6`, `/dev/ttyS2`- Oui. Les noms dépendent de l'arborescence OS et des périphériques et ne sont pas des définitions de pin.

<div className='gpio_style'>

| Numéro GPIO (légère) | Fonction | Pin physique | Pin physique | Fonction | Numéro GPIO (légère) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 29 | GPIO0_D5 / I2C1_SDA_M2 / SPI3_CS1_M2 / I2S1_SDO3_M1 / CAN2_TX_M1 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 28 | GPIO0_D4 / I2C1_SCL_M2 / SPI3_CS0_M2 / I2S1_SDO2_M1 / CAN2_RX_M1 / PWM3_IR_M0 / PDM0_SDI2_M1 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 47 | GPIO1_B7 / SPDIF1_TX_M0 / PWM13_M2 / UART1_RX_M1 / I2C5_SDA_M3 | <div className='green'>7</div> | <div className='green'>8</div> | GPIO0_B5 / UART2_TX_M0 / I2S1_MCLK_M1 / I2C1_SCL_M0 / JTAG_TCK_M2 | 13 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | GPIO0_B6 / UART2_RX_M0 / I2S1_SCLK_M1 / I2C1_SDA_M0 / JTAG_TMS_M2 | 14 |
| 128 | GPIO4_A0 / I2S1_MCLK_M0 / SPI0_MISO_M1 / UART9_RTSN_M1 | <div className='green'>11</div> | <div className='green'>12</div> | GPIO1_A7 / PWM3_IR_M3 / SPI2_CS0_M0 / PDM1_SDI0_M1 | 39 |
| 129 | GPIO4_A1 / I2S1_SCLK_M0 / SPI0_MOSI_M1 / UART9_CTSN_M1 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 130 | GPIO4_A2 / I2S1_LRCK_M0 / SPI0_CLK_M1 | <div className='green'>15</div> | <div className='green'>16</div> | UART6_TX_M1 / GPIO1_A1 / SPI4_MOSI_M2 / I2C2_SCL_M4 | 33 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | GPIO1_A0 / UART6_RX_M1 / SPI4_MISO_M2 / I2C2_SDA_M4 | 32 |
| 42 | GPIO1_B2 / SPI0_MOSI_M2 / UART4_RX_M2 / PDM1_SDI3_M1 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | GPIO1_B1 / SPI0_MISO_M2 / PDM1_SDI2_M1 | <div className='green'>21</div> | <div className='green'>22</div> | GPIO1_B0 / SPI2_CS1_M0 / PDM1_SDI1_M1 | 40 |
| 43 | GPIO1_B3 / SPI0_CLK_M2 / UART4_TX_M2 / PDM1_CLK1_M1 | <div className='green'>23</div> | <div className='green'>24</div> | GPIO1_B4 / SPI0_CS0_M2 / UART7_RX_M2 / PDM1_CLK0_M1 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / SPI0_CS1_M2 / UART7_TX_M2 | 45 |
| 136 | GPIO4_B0 / I2C6_SDA_M3 / I2S1_SDI3_M0 / UART8_TX_M0 / SPI2_CS1_M1 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO4_B1 / I2C6_SCL_M3 / I2S1_SDO0_M0 / UART8_RX_M0 / SPI0_CS1_M1 / SPDIF1_TX_M1 | 137 |
| 131 | GPIO4_A3 / UART0_TX_M2 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 132 | GPIO4_A4 / UART0_RX_M2 / SPI2_MISO_M1 / I2C3_SCL_M2 | <div className='green'>31</div> | <div className='green'>32</div> | GPIO3_B1 / PWM2_M1 / UART2_TX_M2 | 105 |
| 133 | GPIO4_A5 / UART3_TX_M2 / I2S1_SDI0_M0 / SPI2_MOSI_M1 / I2C3_SDA_M2 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 134 | GPIO4_A6 / UART3_RX_M2 / I2S1_SDI1_M0 / SPI2_CLK_M1 / I2C5_SCL_M2 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO4_B2 / CAN1_RX_M1 / PWM14_M1 / I2S1_SDO1_M0 / UART8_RTSN_M0 / SPI0_CS0_M1 / I2C7_SCL_M3 | 138 |
| 135 | GPIO4_A7 / I2S1_SDI2_M0 / SPI2_CS0_M1 / I2C5_SDA_M2 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO4_B3 / CAN1_TX_M1 / PWM15_IR_M1 / I2S1_SDO2_M0 / UART8_CTSN_M0 / I2C7_SDA_M3 | 139 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO3_C3 / PWM15_IR_M0 / UART7_CTSN_M1 / SPI1_CS1_M1 / I2C8_SDA_M4 | 115 |

</div>


#### Autres fonctions et limites d'utilisation {#alternate-functions-and-usage-limits}

Le diagramme et le tableau comprennent les options communes UART, SPI, I2C, I2S, PWM, CAN, PDM, SPDIF et JTAG à partir des symboles SoC sur les feuilles schématiques 2 et 10, cartographiés sur des broches physiques à travers la feuille 23. **Ce sont des fonctionnalités SoC configurables, pas une revendication que chaque mode est activé ou testé sur cette carte.** Les fonctions partageant une broche ne peuvent pas fonctionner simultanément. L'affichage dédié, la caméra, PCIe, les modes GMAC et la gestion de puissance sont hors de la portée de ce diagramme d'interface commune.

| Groupe de signalisation | Pins physiques exposés sur l'en-tête | Limitation |
| --- | --- | --- |
| SPI4_M2 | 16: MOSI; 18: MISO | CLK et CS0 ne sont pas exposés ici ; il ne s'agit pas d'une interface complète SPI4 |
| SPI3_M2 | 5: CS0; 3: CS1 | Chip sélectionne seulement, pas un bus complet SPI3 |
| SPI1_M1 | 40: CS1 | Un seul signal de sélection de puce |
| I2C8_M4 | 40: SDA | SCL n'est pas exposé ici |
| UART9_M1 | 11: RTSN; 13: CTSN | Régulateur de débit seulement; TX/RX ne sont pas exposés ici |
| UART7_M1 | 40: CTSN | Un signal de contrôle du débit; distinct de UART7_M2 sur les broches 24/26 |
| UART2_M2 | 32: TX | RX n'est pas exposé ici; distinct de UART2_M0 sur les broches 8/10 |

Les broches 3/5 passent par U34, les broches 32/40 par U35 et les broches 8/10 par U36 (RS0102YH8), traduisant entre 1.8V et 3.3V. Avant de sélectionner d'autres modes sur ces broches, vérifiez la direction, la vitesse, le chargement et les exigences de retrait des traducteurs. Vérifiez également les paramètres de l'arbre de périphérique et les fonctions partagées à bord. Configurer I2S/PDM avec les groupes complets de signaux d'horloge et de données requis.

</details>

<details>
    <summary>
        MIPI CSI
    </summary>
    
Connecteur 0.5mm FPC (J10)

| PIN | Nom |
| :---: | :--- |
| 1 | VCC_CAM(3.3v) |
| 2 | I2C8_SDA_M2 |
| 3 | I2C8_SCL_M2 |
| 4 | CIF_CLKOUT |
| 5 | PWDN_GPIO1_A6 |
| 6 | GND |
| 7 | MIPI_CSI_RX_CLK0P |
| 8 | MIPI_CSI_RX_CLK0N |
| 9 | GND |
| 10 | MIPI_CSI_RX_D1P |
| 11 | MIPI_CSI_RX_D1N |
| 12 | GND |
| 13 | MIPI_CSI_RX_D0P |
| 14 | MIPI_CSI_RX_D0N |
| 15 | GND |
</details>

<details>
    <summary>
        MIPI DSI
    </summary>

Connecteur FPC 0.5mm (J11)

| PIN | Nom |
| :---: | :--- |
| 1 | VCC_MIPI |
| 2 | VCC_MIPI |
| 3 | GND |
| 4 | I2C4_SDA_M3 |
| 5 | I2C4_SCL_M3 |
| 6 | GND |
| 7 | MIPI_DSI_TX1_D0P |
| 8 | MIPI_DSI_TX1_D0N |
| 9 | GND |
| 10 | MIPI_DSI_TX1_CLKP |
| 11 | MIPI_DSI_TX1_CLKN |
| 12 | GND |
| 13 | MIPI_DSI_TX1_D1P |
| 14 | MIPI_DSI_TX1_D1N |
| 15 | GND |
</details>

<details>
    <summary>
        VRTC
    </summary>

Connecteur 0.8mm(J18)

|Épingle        | Attribution  | Descriptif|
 :--------: | :---------: | :--------: | 
|1          | +         | Pôle positif      |
|2          | -         | Pôle négatif    |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ressources {#resources}

### Code source {#source-code}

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
            <h2>noyau Sige7s</h2>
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
            <h2>Sige7s uboot</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-sige7s.dts" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige7s linux principal ligne</h2>
            <p>torvalds linux</p>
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
`Google Drive links in general`, y compris les matériaux logiciels et matériels
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Lien Google Drive</span>
</a>

<span id="flash-images" className="armsom-section-anchor" />

### Miroir officiel {#official-mirror}

ArmSoM fournit les images système officielles suivantes. Sélectionnez le dossier de produit et la version d'image correspondant dans le lecteur partagé. [Comment faire pour flasher l'image](#2-choose-burning-method)📤

#### Télécharger {#download}

Les systèmes suivants ont été testés et vérifiés par le responsable ArmSoM:

| Logo | Descriptif | Télécharger |
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 pour Sige7s:** <br/>Images système Debian 12 (Bookworm). Ouvrez le dossier correspondant du produit dans le lecteur partagé; les versions disponibles et les variantes de bureau sont listées là. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS pour Sige7s:** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) images système. Sélectionnez l'image correspondante dans le dossier produit du lecteur partagé. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Système de tiers {#third-party-system}

| logo  | Descriptif  | Télécharger|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian pour Sige7s:** <br/> Armbian est un framework de construction informatique qui permet aux utilisateurs de créer des images prêtes à utiliser avec un noyau de travail basé sur les configurations d'espaces variables des différents ordinateurs mono-board. Il fournit une variété d'images pré-construites pour certains ordinateurs pris en charge à une seule carte, généralement basés sur Debian ou Ubuntu. | [téléchargement de firmware armbian](https://armbian.com/boards?vendor=armsom)     |

### Matériel {#hardware-resources}

Obtenez les schémas Sige7s, DXF et autres fichiers matériels. `Cloud drive path: ArmSoM-Sige7s → hardware Files`

:::tip
 Historique des modifications de version V1.1 
* VOL_IC: U27/U7/U6301 broche de changement de pièce;
* USB:U15 fr o m TypeC1 change t o TypeC0; CN31 fr o m USB3. 0 changement t o USB2. 0;
* 40PIN:add UART Pr ot ect; J 2&CN2&CN32 changement t o WF0. 8;
* CAM:DEL R6352, CSI _1 I2C3 changement t o I2C4;
* Module WIFI: AP6275S changement à AP6275P; 
:::

<span id="doc-section-5" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Manuel d'utilisation {#user-manual}

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="getting-started" className="armsom-section-anchor" />

### 1. Début {#1-preparation-for-getting-started}

Si un système amorçable est déjà installé, préparez l’alimentation et le matériel correspondant au mode d’accès choisi. Pour installer un système, choisissez l’eMMC ou la carte microSD et téléchargez l’image de votre modèle.

#### Outils prêts {#tools-ready}

| Utilisation | Matériel à prévoir |
| --- | --- |
| Écrire sur l’eMMC | Un module eMMC installé, un ordinateur et un câble de données USB-A mâle vers USB-A mâle. Reliez l’ordinateur au port bleu USB 3.0 supérieur (le plus éloigné du circuit imprimé) et branchez séparément l’alimentation USB-C. Prévoir un cavalier ou un fil Dupont pour relier les broches de programmation. |
| Démarrer sur microSD | Un ordinateur, un lecteur de cartes et une microSD (TF) d’au moins 8 Go, de classe 10 ou supérieure. |
| Bureau local | Un écran HDMI ou DisplayPort, un câble ou adaptateur HDMI ou Mini DisplayPort adapté, un clavier USB et une souris. |
| Accès distant par SSH | Lors de la configuration initiale, définissez le nom d’hôte et le compte utilisateur, configurez le réseau et activez SSH. Prévoyez un câble Ethernet pour une connexion filaire. |

**Cartes SanDisk testées par ArmSoM**

8 Go classe 10, 32 Go pour le développement, 32 Go pour caméras embarquées ou de surveillance en fonctionnement continu, et 128 Go microSDXC classe 10 (48 Mo/s).

**Accessoires en option**

- En option, prévoyez un module caméra IMX219, un écran DSI Waveshare de 7 pouces (800 × 480) ou un casque-micro filaire de 3,5 mm.

#### Alimentation électrique {#power-supply}

Le tableau ci-dessous indique les caractéristiques de puissance requises pour alimenter le ArmSoM-Sige7s. Vous pouvez utiliser toute alimentation de haute qualité qui fournit le mode de puissance correct.

| Modèle | Alimentation recommandée (Voltage/current)  | Mode d'alimentation électrique
| ---- | :---: | --- |
| Sige7s | 5V/3A |  Type-C de USB |


Branchez l'alimentation dans le port marqué "POWER IN", et assurez-vous d'utiliser le port correct!

#### Compte nécessaire pour se connecter {#account-needed-to-log-in}
| Nom d'utilisateur | Mot de passe
| :----: | :----: |
| root | root | 
| armsom | armsom | 

#### Accessoires {#accessories}

<div class="cards cards--two-column">
<a href="./armsom-camera-module2" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module2.webp')} alt="Camera Module 2" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 2</h2>
        <p>Module caméra MIPI CSI-2 de 8 mégapixels avec capteur Sony IMX219.</p>
    </div>
</div>
</a>

<a href="./armsom-emmc-module" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/emmc-module.webp')} alt="64GB eMMC" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>64GB eMMC</h2>
        <p>Module eMMC amovible de 64 Go pour Sige7S.</p>
    </div>
</div>
</a>

<a href="#314-mipi-dsi" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/general-tutorial/display-7-hd-sige7s.jpg')} alt="Waveshare 7-inch DSI" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Waveshare 7-inch DSI</h2>
        <p>Câblage et configuration de l’écran DSI de 800 × 480.</p>
    </div>
</div>
</a>
</div>

### 2. Modes de flashage {#2-choose-burning-method}

<FlashOptions model="sige7s" />
ArmSoM-sige7s prend en charge le démarrage à partir de la carte eMMC ou SD. Ci-dessous, nous allons introduire deux façons de flasher le firmware sur eMMC ou carte SD, et comment effacer le flash SPI.

<span id="emmc-flashing" className="armsom-section-anchor" />

<span id="flash-emmc" className="armsom-section-anchor" />

#### 2.1 Flasher l’eMMC via USB {#21-flash-the-firmware-to-the-emmc}
- Pour passer en mode Maskrom, reliez Maskrom à GND avec un cavalier ou un câble Dupont femelle-femelle. Pour le mode Loader, reliez Recovery à GND de la même manière.
- Reliez l’ordinateur au **port supérieur du double connecteur USB 3.0 bleu** (celui qui est le plus éloigné du circuit imprimé) avec un câble de données USB-A vers USB-A. Branchez l’alimentation sur le port USB-C marqué POWER IN.

<div className="sige7s-flash-figure">

[![Branchements du Sige7S pour le flashage. Le port USB 3.0 supérieur se relie à l’ordinateur et le port USB-C alimente la carte. De gauche à droite, les broches du cavalier sont Loader (Recovery), GND et Maskrom.](/img/sige/sige7s-flashing.webp)](/img/sige/sige7s-flashing.webp)

</div>

                                                                                        
1. Après avoir connecté tout ce qui est décrit ci-dessus, installez d'abord le pilote USB. Ouvrez l'assistant de conduite RK et suivez les étapes 123 :           

<div className="sige7s-flash-figure">

![armsom-sige7s-usb-driver](/img/general-tutorial/armsom-sige7s-usb-driver_en.png)

<div className="armsom-image-caption">armsom-sige7s-usb-driver</div>

</div>


2. Après avoir installé le pilote, ouvrez l'outil de flashage RKDevTool et vérifiez quel mode est reconnu à 4. Si elle affiche le mode Maskrom ou le mode Loader, vous pouvez cliquer sur 1 pour sélectionner le firmware, puis cliquez sur 2 pour mettre à niveau, et continuer jusqu'à ce que la barre d'information de droite montre que la mise à niveau du firmware est terminée.                                  

<div className="sige7s-flash-figure">

![armsom-sige7s-rkdevtool](/img/general-tutorial/armsom-sige7s-rkdevtool_en.png)

<div className="armsom-image-caption">Armom-sige7s-rkdevtool</div>

</div>


3. Si l'endroit marqué 4 ci-dessus affiche 'ADB device found' et que vous voulez passer en mode de flashage, cliquez sur l'interrupteur à 3 dans l'image jusqu'à ce qu'il montre 'Switch to Rockusb success'. Attendez un instant, et vous verrez 4 affichages en mode Maskrom ou mode Loader. À ce stade, vous pouvez retourner à l'étape deux pour mettre à niveau le firmware.             

<div className="sige7s-flash-figure">

![armsom-sige7s-returnmode](/img/general-tutorial/armsom-sige7s-returnmode_en.png)

<div className="armsom-image-caption">armom-sige7s-mode de retour</div>

</div>


<span id="flash-sd" className="armsom-section-anchor" />

#### 2.2 Écrire l’image sur une carte microSD avec un lecteur de cartes {#22-flash-the-firmware-to-the-sd-card}
- Insérez la carte SD dans le lecteur de carte SD, connectez-la à l'ordinateur, puis double-cliquez pour exécuter SD_Firmware_Tool.exe et suivez les étapes 123:                                             

<div className="sige7s-flash-figure">

![armsom-sige7s-sdflash](/img/general-tutorial/armsom-sige7s-sdflash_en.png)

<div className="armsom-image-caption">Armom-sige7s-sdflash</div>

</div>


<span id="flash-erase" className="armsom-section-anchor" />

#### 2.3 Effacer la mémoire flash SPI {#23-erase-spi-flash}
- Parfois, vous pouvez rencontrer des défaillances ou des anomalies de mise à niveau du firmware, ou des données de démarrage restantes dans le eMMC ou SPI Nor Flash interfère avec le démarrage du nouveau système. Dans de tels cas, nous pouvons essayer d'effacer les données Flash d'abord pour forcer l'appareil en mode Maskrom, puis recharger le firmware. Vous pouvez le faire comme suit:                                         

1. 1 Ouvrez l'outil de gravure RKDevTool, 2 sélectionnez Caractéristiques avancées, 3 choisissez le firmware MiniLoaderAll.bin, 4 cliquez sur Télécharger et attendez qu'il finisse.

<div className="sige7s-flash-figure">

![armsom-sige7s-loadbin](/img/general-tutorial/armsom-sige7s-loadbin_en.png)

<div className="armsom-image-caption">Armom-sige7s-chargeuse</div>

</div>


2. 5 Sélectionnez le périphérique de stockage comme SPINOR, 6 clics de stockage de commutateur, 7 clics d'effacement tout, et attendez que l'effacement soit terminé         

<div className="sige7s-flash-figure">

![armsom-sige7s-eraseflash](/img/general-tutorial/armsom-sige7s-eraseflash_en.png)

<div className="armsom-image-caption">armsom-sige7s-eraseflash</div>

</div>



## Tests des interfaces et des performances {#interface-performance-tests}

### 3. Utilisation de l'interface {#3-interface-usage}

Si c'est votre première utilisation du produit ArmSoM-Sige7s, veuillez vous familiariser avec les interfaces matérielles du produit d'abord afin que vous puissiez mieux comprendre le contenu qui suit.

| Interfaces matérielles  | [Sige7s](./armsom-sige7s#hardware-interface) |
| --------------- | ----- | 

<span id="debug-uart" className="armsom-section-anchor" />

#### 3.1 Déboguage du port série {#31-debugging-the-serial-port}

Connectez le câble série USB à TTL à la prise de broche 40 sur la carte comme indiqué :

![armsom-sige7s-debug](/img/sige/armsom-sige7s-debug.jpg)

<div className="armsom-image-caption">armsom-sige7s-debug</div>


| Sige7s   | Connexion | Module de port série |
| -------- | ----- | ------ |
| **GND(Pin6)** | ---> | GND |
| **TX(Pin8)**  | ---> | RX |
| **RX(Pin10)** | ---> | TX |

:::tip
 Paramètres de communication série
 - Taux de port: 1500000
 - bits de données: 8
 - Position d'arrêt: 1
 - Morceaux de contrôle : Néant
 - Contrôle du débit: Aucun 
:::

#### Port Ethernet 3.2 {#32-ethernet-port}

1. D'abord, branchez une extrémité du câble Ethernet dans le port Ethernet ArmSoM-Sige7s et connectez l'autre extrémité au routeur, en veillant à ce que le réseau fonctionne correctement.
2. Une fois le système démarré, il attribuera automatiquement une adresse IP à la carte Ethernet via DHCP, aucune autre configuration n'est nécessaire.
3. La commande de vérifier l'adresse IP du système Linux de ArmSoM-Sige7s est affichée ci-dessous, où enP4p65s0 est le nom du périphérique de carte Ethernet.

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: dummy0: <BROADCAST,NOARP> mtu 1500 qdisc noop state DOWN group default qlen 1000
    link/ether e2:98:22:4b:3e:f1 brd ff:ff:ff:ff:ff:ff
3: enP4p65s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 00:55:7b:b5:7d:f7 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.132/24 brd 192.168.1.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 43178sec preferred_lft 43178sec
    inet6 fd45:d3b4:e549::467/128 scope global dynamic noprefixroute
       valid_lft 43176sec preferred_lft 43176sec
    inet6 fd45:d3b4:e549:0:3ea4:eaca:17e4:ad67/64 scope global dynamic noprefixroute
       valid_lft 5377sec preferred_lft 2677sec
    inet6 fe80::465b:fc4c:ca13:37e4/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
```
Il y a trois façons de vérifier l'adresse IP après le démarrage de ArmSoM-Sige7s :

- Connectez un moniteur HDMI ou DP, puis connectez-vous au système et utilisez le terminal pour taper la commande 'ip a' pour vérifier l'adresse IP
- Connectez-vous à la [debug port série](#31-debugging-the-serial-port) et entrez la commande 'ip a' dans le terminal pour vérifier l'adresse IP
- Si vous n'avez pas de port série de débogage ou de moniteur HDMI, vous pouvez toujours vérifier l'adresse IP du port réseau ArmSoM-Sige7s via l'interface de gestion du routeur. Cependant, beaucoup de gens ne peuvent pas voir l'adresse IP ArmSoM-Sige7s de cette façon. Si vous ne pouvez pas le voir, la méthode de débogage est la suivante :
    - Tout d'abord, vérifiez si le système Linux a commencé normalement. Si le feu vert du ArmSoM-Sige7s est stable, cela signifie généralement qu'il a commencé correctement. Si seulement la lumière rouge est allumée, cela signifie que le système n'a pas démarré correctement. 
    - Vérifiez si le câble réseau est branché correctement, ou essayez un câble différent.
    - Essayez un autre routeur. Les problèmes de routeur sont assez fréquents, comme le routeur n'assiquant pas correctement une adresse IP, ou même s'il a attribué une adresse IP, vous pourriez ne pas le voir dans le routeur.
    - Si vous n'avez pas un autre routeur, vous devrez connecter un écran HDMI ou utiliser le port série de débogage pour vérifier l'adresse IP.

:::tip
 Une autre chose à noter est que ArmSoM-Sige7s assigne automatiquement des adresses IP via DHCP, donc aucune configuration n'est nécessaire. 
:::


4. Utilisez l'outil ping pour vérifier si le réseau est connecté.

La commande de test de connectivité réseau est la suivante, et la commande ping peut être interrompue en utilisant le raccourci Ctrl+C.
```bash
armsom@armsom:~$ sudo ping -I enP4p65s0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.132 enP4p65s0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=2 ttl=47 time=157 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=7 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=11 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=12 ttl=47 time=158 ms
^C
--- www.wshifen.com ping statistics ---
12 packets transmitted, 5 received, 58.3333% packet loss, time 11087ms
rtt min/avg/max/mdev = 155.723/156.571/157.717/0.699 ms
```
:::tip
 Seuls les utilisateurs réguliers doivent utiliser le sudo; l'utilisateur root ne le fait pas. 
:::

#### 3.3 WIFI {#33-wifi}

ArmSoM-Sige7s est un module WiFi et une antenne embarqués, pas besoin d'un périphérique réseau externe ou d'une antenne externe.

**L'image de la version du serveur se connecte au Wi-Fi via la commande**

1. Tout d'abord, connectez-vous au système Linux; il y a trois façons de le faire:
 - Si le ArmSoM-Sige7s est connecté à un câble réseau, vous pouvez utiliser SSH pour vous connecter à distance au système Linux.
 - Si le ArmSoM-Sige7s est connecté à un port série de débogage, vous pouvez utiliser un terminal série pour vous connecter au système Linux.
 - Si le ArmSoM-Sige7s est connecté à un moniteur HDMI, vous pouvez vous connecter au système Linux à travers le terminal affiché sur HDMI.

2. Utilisez la commande nmcli dev wifi pour scanner les points d'accès Wi-Fi à proximité

```bash
# 1. Open the WIFI
armsom@armsom:~$ sudo nmcli r wifi on
# 2. Scan WIFI
armsom@armsom:~$ sudo nmcli dev wifi
# 3. Connect to WIFI network
armsom@armsom:~$ sudo nmcli dev wifi connect "wifi_name" password "wifi_password"
```

![wifi-nmcli-scan](/img/general-tutorial/sige6-wifi.png)

<div className="armsom-image-caption">wifi-nmclli-scan</div>


3. Utilisez la commande nmcli pour vous connecter à une connexion Wi-Fi scannée

 - Changez wifi_name pour le nom du point d'accès Wi-Fi auquel vous voulez vous connecter
 - Changez wifi_passwd au mot de passe du point d'accès Wi-Fi auquel vous voulez vous connecter

```bash
armsom@armsom:~$ sudo nmcli dev wifi connect "wifi_name" password "wifi_password"
Device 'wlan0' successfully activated with '31dbde81-1528-4d2b-839b-422cf88cb7d4'.
```

4. Vous pouvez vérifier l'adresse IP Wi-Fi en utilisant la commande 'ip addr show wlan0'

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.205/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43029sec preferred_lft 43029sec
    inet6 fd45:d3b4:e549::468/128 scope global dynamic noprefixroute
       valid_lft 43028sec preferred_lft 43028sec
    inet6 fd45:d3b4:e549:0:20df:5d70:a5e:c43c/64 scope global dynamic noprefixroute
       valid_lft 5229sec preferred_lft 2529sec
    inet6 fe80::86c0:175a:be0d:28e1/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

5. Vous pouvez utiliser la commande ping pour tester la connectivité réseau Wi-Fi, et vous pouvez l'arrêter en appuyant sur Ctrl+C.

```bash
armsom@armsom:~$ sudo ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.205 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=193 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=4 ttl=47 time=161 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=5 ttl=47 time=169 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=6 ttl=47 time=162 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 5047ms
rtt min/avg/max/mdev = 160.909/171.260/193.269/13.133 ms
```

6.Après avoir utilisé le Wi-Fi, si vous voulez vous déconnecter, vous pouvez exécuter la commande suivante, où wifi_name est le nom du Wi-Fi auquel vous êtes connecté.
```bash
armsom@armsom:~$ sudo nmcli con down "wifi_name"
Connection 'wifi_name' successfully deactivated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/3)
```


**L'image de l'édition serveur se connecte par une interface graphique WIFI**

1. Il y a trois façons de se connecter à un système Linux
- Si la carte de développement est connectée à un câble réseau, vous pouvez vous connecter au système Linux à distance via SSH. 
- Si la carte de développement a un port série de débogage connecté, vous pouvez utiliser un terminal série pour vous connecter au système Linux (s'il vous plaît utiliser MobaXterm pour le logiciel série, minicom ne peut pas afficher l'interface graphique). 
- Si la carte de développement est connectée à un moniteur HDMI, vous pouvez vous connecter au système Linux via le terminal affiché sur HDMI.

2. Saisissez la commande 'nmtui' dans la ligne de commande pour ouvrir l'interface de connexion Wi-Fi.

![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

<div className="armsom-image-caption">wifi-nmcli</div>


```bash
armsom@armsom:~$ sudo nmtui
```

3. Sélectionnez «Activer une connexion» et appuyez sur Entrée

![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

<div className="armsom-image-caption">Connexion wifi-nmcli</div>


4. Choisissez le point d'accès Wi-Fi auquel vous voulez vous connecter et entrez le mot de passe. Une fois connecté, un '*' apparaîtra devant le nom Wi-Fi.

![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

<div className="armsom-image-caption">wifi-nmclli-succès</div>


5. Vous pouvez vérifier l'adresse IP Wi-Fi en utilisant la commande 'ip addr show wlan0'

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.205/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43029sec preferred_lft 43029sec
    inet6 fd45:d3b4:e549::468/128 scope global dynamic noprefixroute
       valid_lft 43028sec preferred_lft 43028sec
    inet6 fd45:d3b4:e549:0:20df:5d70:a5e:c43c/64 scope global dynamic noprefixroute
       valid_lft 5229sec preferred_lft 2529sec
    inet6 fe80::86c0:175a:be0d:28e1/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

6. Vous pouvez utiliser la commande ping pour tester la connectivité réseau Wi-Fi, et vous pouvez l'arrêter en appuyant sur Ctrl+C.

```bash
armsom@armsom:~$ sudo ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.205 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=193 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=4 ttl=47 time=161 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=5 ttl=47 time=169 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=6 ttl=47 time=162 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 5047ms
rtt min/avg/max/mdev = 160.909/171.260/193.269/13.133 ms

```

**Méthodes d'essai pour l'image de version de bureau**

1. Cliquez sur l'icône de configuration du réseau dans le coin supérieur droit du bureau [Réseau disponible]- Oui. Lors du test Wi-Fi, veuillez ne pas brancher un câble Ethernet.
2. Après vous être connecté au Wi-Fi, vous pouvez ouvrir le navigateur pour vérifier si vous pouvez accéder à Internet.

![wifi-desktop-sig7s](/img/general-tutorial/wifi-desktop-sig7s.jpg)

<div className="armsom-image-caption">wifi-desktop-sig7s</div>


**Paramètres du réseau**
<div class="cards">
<a href="./getting-start/startup/#43-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>Méthode de connexion</h2>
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
            <h2>WIFI Hotspot</h2>
        </div>
    </div>
</a>
</div>


#### 3.4 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT2 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT2 NT1 NT1 NT2 NT2 NT2 NT2 NT2 NT2 NT2 NT2 NT1 NT1 NT1 NT2 NT2 NT1 NT2 NT2 NT2 NT2 NT1 NT1 NT2 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT {#34-bt}
1. Avant d'utiliser la fonction Bluetooth, vérifions d'abord si le nœud du périphérique Bluetooth existe pour s'assurer que Bluetooth initialise correctement.
```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: UART
        BD Address: 0C:CD:D0:E0:96:D4  ACL MTU: 1021:9  SCO MTU: 255:4
        UP RUNNING
        RX bytes:918 acl:0 sco:0 events:71 errors:0
        TX bytes:5480 acl:0 sco:0 commands:71 errors:0
        Features: 0xbf 0xee 0xcd 0xfe 0xd8 0x3f 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV3
        Link policy: RSWITCH SNIFF
        Link mode: PERIPHERAL ACCEPT
        Name: 'armsom'
        Class: 0x7c0000
        Service Classes: Rendering, Capturing, Object Transfer, Audio, Telephony
        Device Class: Miscellaneous,
        HCI Version: 5.2 (0xb)  Revision: 0x14
        LMP Version: 5.2 (0xb)  Subversion: 0x14
        Manufacturer: RivieraWaves S.A.S (96)
```

2. Ensuite, vous pouvez utiliser bluetoothctl pour connecter Bluetooth.

<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

```bash
armsom@armsom:~$ bluetoothctl
Agent registered
1. Enable Bluetooth controller
[bluetooth]# power on    
Changing power on succeeded
2. Set the controller to be discoverable
[bluetooth]# discoverable on
Changing discoverable on succeeded
[CHG] Controller 0C:CD:D0:E0:96:D4 Discoverable: yes
3. Set the controller to pairable
[bluetooth]# pairable on
Changing pairable on succeeded
4. Turn on Bluetooth device scanning
[bluetooth]# scan on
Discovery started
[NEW] Device 53:18:0C:5D:37:D7 53-18-0C-5D-37-D7
[CHG] Device 5E:16:CF:E1:CF:8A RSSI: -79
[NEW] Device 24:2A:EA:61:0F:28 Donleon  # Jot down the MAC address of the device you want to connect
[NEW] Device 20:45:30:42:40:8A V9
5. Turn off scanning
[bluetooth]# scan off
Discovery stopped
[CHG] Device 24:2A:EA:61:0F:28 RSSI is nil
[CHG] Controller 0C:CD:D0:E0:96:D4 Discovering: no
6. Set this device as a trusted device
[bluetooth]# trust 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Trusted: yes  
Changing 24:2A:EA:61:0F:28 trust succeeded
7. Pair with the device via MAC address
[bluetooth]# pair 24:2A:EA:61:0F:28
Attempting to pair with 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Request confirmation
[agent] Confirm passkey 514608 (yes/no): yes     # Enter yes here, and you also need to confirm the pairing on your phone
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes
[CHG] Device 24:2A:EA:61:0F:28 Paired: yes
Pairing successful    # When it shows pairing successful here, we can exit (might need to wait a bit)
8. Connect Bluetooth device
[bluetooth]# connect 24:2A:EA:61:0F:28
Attempting to connect to 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Connection successful
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes  # Just show that the connection is successful here
9. View paired devices
[Donleon]# devices
Device 24:2A:EA:61:0F:28 Donleon
10. Check the details of a device
[Donleon]# info 24:2A:EA:61:0F:28
11. Remove a device
[Donleon]# remove 24:2A:EA:61:0F:28
12. Exit
[Donleon]# exit
```

</details>

Vérifiez que votre téléphone est jumelé avec la carte de développement dans les paramètres Bluetooth:            
![sige7s-bt-pair](/img/general-tutorial/sige7s-bt-pair_en.png)

<div className="armsom-image-caption">Sige7s-bt-pair</div>


Après une connexion réussie, il affiche connecté au téléphone:         
![sige7s-bt-connect](/img/general-tutorial/sige7s-bt-connect_en.png)

<div className="armsom-image-caption">sige7s-bt-connect</div>


#### 3.5 HDMI &DP {#35-hdmidp}
Il y a deux façons de connecter le Sige7s à un moniteur HDMI ou DP :

| Interface embarquée | HDMI sortie | PDD hors |
| :-------: | :-----: | :------: |
| Résolution  | 8Kp60 | 4Kp60 |

##### 1. Utilisez un câble Micro HDMI pour connecter le port extérieur de HDMI du Sige7s et le moniteur HDMI {#1-use-a-micro-hdmi-cable-to-connect-the-hdmi-out-port-of-the-sige7s-and-the-hdmi-monitor}
- Utilisez un câble de bus Micro HDMI à HDMI (qui nécessite un câble HDMI supplémentaire).               
![sige7s-MicroHDMI-a](/img/general-tutorial/sige7s-MicroHDMI-a.jpg)

<div className="armsom-image-caption">Sige7s-MicroHDMI-a</div>


- Utiliser un câble public Micro HDMI vers HDMI (peut se connecter directement aux écrans HDMI)                              
![sige7s-MicroHDMI-b](/img/general-tutorial/sige7s-MicroHDMI-b.jpg)

<div className="armsom-image-caption">Sige7s-MicroHDMI-b</div>


##### 2. Utilisez un câble Mini DP pour connecter le port sortie DP de Sige7s et le moniteur HDMI ou le moniteur DP: {#2-use-a-mini-dp-cable-to-connect-the-sige7ss-dp-out-port-and-the-hdmi-monitor-or-dp-monitor}
- Utilisation d'un câble mâle Mini DP à HDMI actif (peut se connecter directement à l'écran HDMI)                                                              
![sige7s-MiniDP-a](/img/general-tutorial/sige7s-MiniDP-a.jpg)

<div className="armsom-image-caption">Sige7s-MiniDP-a</div>


- Utiliser un mini bus DP à DP (qui nécessite un câble DP supplémentaire double)                                                                            
![sige7s-MiniDP-b](/img/general-tutorial/sige7s-MiniDP-b.jpg)

<div className="armsom-image-caption">Sige7s-MiniDP-b</div>


##### 3. Après le démarrage du système Linux, si le moniteur affiche des images, cela signifie que les ports HDMI et DP fonctionnent normalement {#3-after-starting-the-linux-system-if-the-monitor-outputs-images-it-means-hdmi-and-dp-ports-are-working-normally}

:::tip
- De nombreux ordinateurs portables ont des ports HDMI, mais leurs ports HDMI ne fournissent généralement que des fonctions de sortie et n'ont pas de fonctionnalité HDMI IN, ce qui signifie qu'ils ne peuvent pas afficher les sorties HDMI d'autres appareils sur l'écran de l'ordinateur portable.
- Si HDMI ne s'affiche pas, veuillez d'abord vérifier si le système que vous utilisez est la version du bureau; si c'est la version du serveur, seul le terminal est visible
- Le câble Mini DP à HDMI doit être actif et ne peut pas être passif 
:::

#### 3.6 USB {#36-usb}

|  Modèle  |Sige7s |
| ----- |  ----- | 
| USB   |  2x USB3.0, 2x USB2.0 |

:::info
 Les ports USB vous permettent de connecter un hub USB pour augmenter le nombre de ports USB. 
:::

##### Connectez une souris ou un clavier USB pour tester {#connect-a-usb-mouse-or-keyboard-for-testing}
1. Insérez le clavier USB dans le port Sige7s de USB
2. Connectez le Sige7s à un moniteur HDMI ou DP
3. Si la souris ou le clavier fonctionne correctement, le système d'exploitation signifie que le port USB fonctionne correctement (la souris ne peut être utilisée que sur les systèmes de bureau).

##### Essais en connectant les périphériques de stockage USB {#testing-by-connecting-usb-storage-devices}
1. D'abord, insérer un disque dur externe USB ou USB dans le port USB du ArmSoM-Sige7s
2. Si vous voyez la sortie de sdX en exécutant la commande suivante, cela signifie que le lecteur USB a été reconnu avec succès
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. Vous pouvez utiliser la commande mount pour monter le lecteur USB dans /mnt, puis vous pouvez afficher les fichiers sur le lecteur USB

```bash
armsom@armsom:~$ mkdir -p /test
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. Après le montage, vous pouvez utiliser la commande df -h pour vérifier la capacité du lecteur USB et les points de montage

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /test
```

##### Caméra USB {#sige7s-usb-camera}

1. Branchez une caméra USB compatible UVC sur un port USB hôte de Sige7s.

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

#### 3.7 Micro emplacement de carte SD {#37-micro-sd-card-slot}

Le Sige7s est livré avec un emplacement de carte microSD standard, principalement utilisé comme disque de démarrage du système ou pour élargir l'espace de stockage.

1. Lorsque vous utilisez une carte SD comme disque de démarrage du système, il suffit d'insérer la carte de démarrage SD préparée dans la fente de carte Micro SD avant de démarrer, puis de démarrer. Le Sige7s priorise le démarrage à partir de la carte SD.

2. Lorsque vous utilisez une carte SD pour élargir l'espace de stockage, vous pouvez suivre ces étapes. Tout d'abord, vérifiez le journal d'insertion de la carte SD:
```bash
armsom@armsom:~$ [  293.228591] mmc_host mmc1: Bus speed (slot 0) = 148500000Hz (slot req 150000000Hz, actual 148500000HZ div = 0)
[  293.309039] dwmmc_rockchip fe2c0000.mmc: Successfully tuned phase to 155
[  293.309114] mmc1: new ultra high speed SDR104 SDHC card at address 0001
[  293.310505] mmcblk1: mmc1:0001 ASTC 7.44 GiB
[  293.326321]  mmcblk1: p1 p2
```
À partir des informations de sortie, on peut voir que le système a reconnu la carte SD insérée (mmcblk1, capacité 7.44 GiB, partitions p1 et p2), et ensuite nous confirmons les informations du périphérique de carte SD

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
Vous pouvez voir la partition système de fichiers est /dev/mmcblk1p2. Suivant, nous joignons notre carte SD comme suit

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

##### 1. Vérifiez la carte son dans le système. {#1-check-the-sound-card-in-the-system}

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchipdp0 [rockchip-dp0], device 0: rockchip-dp0 spdif-hifi-0 [rockchip-dp0 spdif-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 1: rockchiphdmi0 [rockchip-hdmi0], device 0: rockchip-hdmi0 i2s-hifi-0 [rockchip-hdmi0 i2s-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 2: rockchipes8316c [rockchip,es8316-codec], device 0: dailink-multicodecs ES8316 HiFi-0 [dailink-multicodecs ES8316 HiFi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```
Parmi les informations sur les cartes sonores énumérées, `card 2: rockchipes8316c` est le codec audio à bord de l'ES8316, utilisé pour l'entrée de prise casque 3.5mm (microphone) et la sortie (lecture audio).

##### 2. Activer les services audio {#2-enable-audio-services}
Avant de tester l'enregistrement et la lecture, nous avons d'abord lancé la commande suivante pour automatiser la configuration audio
```bash
armsom@armsom:~$ sudo systemctl start es8316-audio-setup
```

##### 3. Enregistrement audio {#3-record-audio}
Cette fonctionnalité nécessite que le casque supporte la fonctionnalité du microphone et enregistre l'audio en utilisant la commande arecord.
```bash
armsom@armsom:~$ arecord -D hw:2,0 -f S16_LE -r 44100 -c 2 -d 5 /tmp/record.wav
Recording WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
```
##### 4. Lecture audio {#4-play-audio}
```bash
armsom@armsom:~$ aplay -D hw:2,0 /tmp/record.wav
Playing WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
```

#### 3.9 40 PIN {#39-40-pin}

Sige propose une prise 40-pin GPIO compatible avec la plupart des applications de capteurs sur le marché.

##### Méthode câblée-armbien {#wiring-armbian-method}

Téléchargez le code de câblage OP sur la carte de développement. [Câblage-armbien](https://github.com/ArmSoM/wiring-armbian)

- Après avoir téléchargé le code creadingOP, compilez et installez-le, puis exécutez la commande suivante :
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ ./build clean
armsom@armsom:~$ ./build
```

- Après compilation, la sortie de la commande test gpio readall est la suivante:
```bash
 armsom@armsom:~$ gpio readall
 +------+-----+----------+--------+---+  ArmSoM-Sige7s +---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |   29 |   0 | I2C1_SDA |   ALT9 | 1 |  3 || 4  |   |        | 5V       |     |      |
 |   28 |   1 | I2C1_SCL |   ALT9 | 1 |  5 || 6  |   |        | GND      |     |      |
 |   47 |   2 | GPIO1_B7 |   ALT3 | 0 |  7 || 8  | 1 | ALT10  | UART2_TX | 3   | 13   |
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | UART2_RX | 4   | 14   |
 |  128 |   5 | GPIO4_A0 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO1_A7 | 6   | 39   |
 |  129 |   7 | GPIO4_A1 |     IN | 0 | 13 || 14 |   |        | GND      |     |      |
 |  130 |   8 | GPIO4_A2 |     IN | 0 | 15 || 16 | 1 | ALT10  | UART6_TX | 9   | 33   |
 |      |     |     3.3V |        |   | 17 || 18 | 1 | ALT10  | UART6_RX | 10  | 32   |
 |   43 |  11 |  SPI0_TX |     IN | 0 | 19 || 20 |   |        | GND      |     |      |
 |   42 |  12 |  SPI0_RX |     IN | 0 | 21 || 22 | 1 | IN     | GPIO1_B0 | 13  | 40   |
 |   44 |  14 | SPI0_CLK |     IN | 1 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 45   |
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 46   |
 |  136 |  17 | I2C6_SDA |   ALT9 | 1 | 27 || 28 | 1 | ALT9   | I2C6_SCL | 18  | 137  |
 |  131 |  19 | GPIO4_A3 |     IN | 0 | 29 || 30 |   |        | GND      |     |      |
 |  132 |  20 | GPIO4_A4 |     IN | 0 | 31 || 32 | 1 | ALT11  | PWM2     | 21  | 105  |
 |  133 |  22 | GPIO4_A5 |     IN | 0 | 33 || 34 |   |        | GND      |     |      |
 |  134 |  23 | GPIO4_A6 |     IN | 0 | 35 || 36 | 1 | IN     | GPIO4_B2 | 24  | 138  |
 |  135 |  25 | GPIO4_A7 |     IN | 0 | 37 || 38 | 1 | IN     | GPIO4_B3 | 26  | 139  |
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | GPIO3_C3 | 27  | 115  |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+  ArmSoM-Sige7s +---+--------+----------+-----+------+
```

- Définir le port GPIO comme mode de sortie, où le troisième paramètre nécessite l'indice WPI correspondant à l'entrée de la broche

```bash
armsom@armsom:~$ gpio mode 5 out
```

- Lire l'état actuel du niveau de la broche correspondante
```bash
armsom@armsom:~$ gpio read 5
0
```

- Réglez la sortie du port GPIO à un niveau élevé. Après le réglage, vous pouvez utiliser un multimètre pour mesurer la tension aux broches. Si c'est 3.3V, cela signifie que le réglage de haut niveau a été réussi

```bash
armsom@armsom:~$ gpio write 5 1
armsom@armsom:~$ gpio read 5
1
```

- Réglez la sortie du port GPIO à faible. Après le réglage, vous pouvez utiliser un multimètre pour mesurer la tension sur les broches. Si c'est 0V, cela signifie que le niveau bas a été réglé avec succès
```bash
armsom@armsom:~$ gpio write 5 0
armsom@armsom:~$ gpio read 5
0
```                                 
- Les autres paramètres de la broche sont similaires; il suffit de modifier le numéro de série wPi pour correspondre au numéro de série de la broche

#### 3.10 LED RGB {#310-rgb-led}

Le Sige7s a un utilisateur (lumière verte) et un indicateur de puissance (lumière rouge).

- Lumière utilisateur Par défaut, elle est désactivée et peut être contrôlée par l'utilisateur.

- Feu indicateur de puissance Par défaut, son mode toujours activé signifie que le système fonctionne normalement.

Les lumières de l'utilisateur peuvent être contrôlées par commande

```bash
armsom@armsom:~$ echo 1 | sudo tee /sys/class/leds/led2-green-usr/brightness （Light up）
armsom@armsom:~$ echo 0 | sudo tee /sys/class/leds/led2-green-usr/brightness （Close）
armsom@armsom:~$ echo heartbeat | sudo tee /sys/class/leds/led2-green-usr/trigger （Heartbeat light）
```

#### 3.12 RTC {#312-rtc}

- Le Sige7s intègre une puce d'horloge RTC **LK8563** dans le tableau. 

```bash
armsom@armsom:~$ dmesg | grep -w rtc
[    1.774649] rtc-hym8563 6-0051: rtc information is invalid
[    1.783043] rtc-hym8563 6-0051: registered as rtc0
[    1.784043] rtc-hym8563 6-0051: setting system clock to 2021-01-01T12:00:00 UTC (1609502400)
```

- Trouvez rtc0, puis utilisez la commande suivante pour définir l'heure du système et synchroniser vers rtc0.

```bash
# Read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 04:10:12.869672+08:00

# Check the system's current time
armsom@armsom:~$ date
Tue Apr 28 04:11:21 AM CST 2026

# Set system time
armsom@armsom:~$ sudo date -s "2026-07-13 10:30:00"
Mon Jul 13 10:30:00 AM CST 2026

# Write the system's current time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

# Then read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-07-13 10:30:58.518923+08:00
```

- Éteignez la batterie du RTC (arrêtez l'alimentation), attendez des minutes ou plus de 10, puis redémarrez le Sige7s et vérifiez l'heure du RTC.

```bash
# Because the RTC lost power and the data was lost, when I use the hwclock command to check the RTC clock, it goes back to the previous initial date.
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 03:50:21.479385+08:00
```

#### 3.13 MIPI-CSI {#313-mipi-csi}

| Port | Module caméra | Résolution et cadence du capteur | Pont CIF |
| --- | --- | --- | --- |
| MIPI-CSI (J10) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#sige7s-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recadrage)<br/>640×480 @ 30 fps | `rkcif-mipi-lvds2` |
| MIPI-CSI (J10) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#sige7s-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recadrage)<br/>640×480 @ 30 fps | `rkcif-mipi-lvds2` |

:::caution Attention

**Coupez l’alimentation avant de brancher ou de débrancher la nappe.** Désactivez `I2C8-M4`.

:::

![armsom-sige7s-mipi-csi](/img/lm/armsom-sige7s-mipi-csi.png)

**Activer la caméra en ligne de commande (tous les systèmes)**

J10 utilise `0x10` par défaut. Pour passer à `0x1a`, ajoutez un `#` au début de la première ligne `dtoverlay` et retirez-le de la seconde.

```bash
sudo nano /boot/uEnv/uEnvarmsom-sige7s.txt
```

```ini
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
dtoverlay=/dtb/overlay/rk3588s-armsom-sige7s-camera-imx219-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588s-armsom-sige7s-armsom-camera-module2-imx219-j10-overlay.dtbo
```

**Menu graphique · ArmSoM OS uniquement (Debian 12 personnalisé)**

Exécutez `sudo armsom-overlay` dans un terminal. Utilisez les flèches ↑/↓ et la barre d’espace pour décocher l’ancien module et sélectionner le nouveau sur le même port. Appuyez sur Esc, sélectionnez **OK** dans **Review**, puis appuyez sur Enter. Consultez le [guide des overlays](/advanced-manual/overlay#menu-config).

Après avoir enregistré les modifications par l’une ou l’autre méthode, exécutez `sudo reboot`. Si l’overlay est absent, mettez à jour le noyau et les fichiers de l’arbre de périphériques de la carte.

**Identifier la sortie de l’ISP**

Vérifiez que `/dev/media1` correspond au nom CIF du tableau. Remplacez `/dev/video11` par le nœud renvoyé pour `rkisp_mainpath`.

```bash
v4l2-ctl --list-devices
media-ctl -d /dev/media1 -p
media-ctl -d /dev/media1 -e rkisp_mainpath
sudo systemctl start rkaiq_3A.service
```

<details>
<summary>Installer les outils de capture si nécessaire</summary>

Si la commande `gst-launch-1.0` est introuvable, exécutez les commandes suivantes.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

La capture photo et vidéo fonctionne sur les éditions bureau et Server. L’aperçu nécessite un bureau graphique. Quittez avec `Ctrl+C`. [Applications de caméra ArmSoM](/advanced-manual/armsom-camera)

<span id="armsom-sige7s-is-compatible-with-the-following-two-imx219-cameras" className="armsom-section-anchor" />

##### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#sige7s-csi-imx219}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

La caméra démarre en 3280×2464 @ 15 fps. Pour changer de mode, arrêtez toutes les captures et exécutez une des commandes ci-dessous. Le changement redémarre le service 3A.

| IMX219 | Debian 12 / Ubuntu 22.04 | Fenêtre d’aperçu |
| --- | --- | --- |
| 3280×2464 @ 15 fps | `sudo armsom-camera-mode 3280x2464` | 820×616 |
| 1640×1232 @ 30 fps | `sudo armsom-camera-mode 1640x1232` | 820×616 |
| 1920×1080 @ 30 fps | `sudo armsom-camera-mode 1920x1080` | 960×540 |
| 640×480 @ 30 fps | `sudo armsom-camera-mode 640x480` | 640×480 |

Vérifiez le mode et le nœud vidéo avec `armsom-camera-mode --camera imx219 status`. Les exemples utilisent le mode par défaut. Après un changement, adaptez `width`, `height` et `framerate`.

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
<summary>Enregistrer en 1920×1080 à 30 fps (environ 10 secondes)</summary>

```bash
sudo armsom-camera-mode 1920x1080
armsom-camera-mode --camera imx219 status
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
```

</details>

Arrêtez la capture et exécutez `sudo armsom-camera-mode --camera imx219 reset` ou redémarrez la carte pour revenir à 3280×2464 à 15 fps.

<details>
<summary>Changement de mode sur les anciennes images</summary>

Si `armsom-camera-mode` est absent, installez une image RK3588S qui inclut cet outil. `export GST_V4L2SRC_MAX_RESOLUTION=3840x2464` augmente uniquement la hauteur maximale dans le terminal actuel.

</details>

![IMX219 · ISP](/img/lm/armsom-sige7s-isp.jpg)

#### 3.14 MIPI DSI {#314-mipi-dsi}

Interface DSI ArmSoM-Sige7s MIPI compatible avec l'écran de partage de marchandises (compatible avec Raspberry Pi) 7-inch, lien d'achat:           
https://item.taobao.com/item.htm?id=646210381978

##### 1. Connectez le câble flex comme indiqué dans le diagramme ci-dessous {#1-connect-the-flex-cable-as-shown-in-the-diagram-below}
- #### Connecteur DSI {#dsi-connector}
  Utilisez les canaux 15 de câble flexible plat (FFC) pour connecter 1 le connecteur FFC écran et 2 les SIGE7s MIPI DSI
- #### En-têtes de broches GPIO {#gpio-pin-headers}
  Utilisez un câble d'alimentation GPIO pour connecter l'écran 3 à l'interface 5V & GND et 4 les broches 5V & GND dans le 40pin Sige7s, telles que la broche 4 et la broche 6 (si la broche 6 est utilisée ici, le port série La broche GND doit être connectée à d'autres broches GND.

![sige7s-display-7-hd](/img/general-tutorial/display-7-hd-sige7s.jpg)

<div className="armsom-image-caption">Sige7s-affichage-7-hd</div>


##### 2. Par défaut, le système éteint l'écran MIPI-DSI. Pour l'activer, suivez ces étapes pour activer l'affichage LCD superposition {#2-by-default-the-system-turns-off-the-mipi-dsi-screen-to-turn-it-on-follow-these-steps-to-enable-the-lcd-display-overlay}
```bash
armsom@armsom:~$ sudo vi /boot/uEnv/uEnvarmsom-sige7s.txt
#Find this part and just uncomment the line below to enable the overlay:
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7s-display-800x480-7hd-overlay.dtbo
armsom@armsom:~$ sudo reboot  #Save and restart after exiting
```
Après l'activation de la superposition, observez si l'écran LCD s'affiche et entre dans le bureau

#### CPU/GPU/NPU/DDR de 3.15 {#315-cpugpunpuddr}

Voici les méthodes pour définir le CPU, le GPU, le DDR NPU, la fixation de fréquence et les paramètres de mode de performance pour le ArmSoM-Sige7s

##### Fréquence fixe {#fixed-frequency}
###### Fréquence fixe du processeur {#cpu-fixed-frequency}
Les processeurs ArmSoM-Sige7s sont constitués de processeurs 4 A55 + 4 A76, gérés séparément dans les groupes 3. Les nœuds sont:


<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

```bash
armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy0  （Corresponding to 4 A55：CPU0-3）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy4  （Corresponding to 2 A76：CPU4-5）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy6   （Corresponding to 2 A76：CPU6-7）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies # Get the current CPU-supported frequency points
408000 600000 816000 1008000 1200000 1416000 1608000 1800000 2016000 2208000 2256000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors # Get the CPU's running mode
interactive conservative ondemand userspace powersave performance schedutil 
# The default is the on-demand frequency scaling mode: ondemand (if you want to restore it, just set it to this mode)
```

</details>

**<font color='red'>Note : Les opérations suivantes doivent être effectuées en tant qu'utilisateur racine</font>**

###### Régler la fréquence manuelle {#set-manual-frequency}
```bash
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq
600000   # Check current frequency
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed-frequency mode:userspace
armsom@armsom:~$ echo 1608000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set the frequency to 1,608,000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq    # Check if the setup was successful
1608000
```
Les deux autres groupes CPU sont configurés de la même façon ; il suffit de faire fonctionner le nœud correspondant.

###### Fréquence fixe GPU {#gpu-fixed-frequency}
###### Piste du nœud GPU {#gpu-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/fb000000.gpu
available_frequencies  governor  name              target_freq
available_governors    load      polling_interval  timer
cur_freq               max_freq  power             trans_stat
device                 min_freq  subsystem         uevent
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_frequencies  # Get GPU-supported frequency bands
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000  
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_governors  # Get the mode in which the GPU is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
La valeur par défaut est le mode général de mise à l'échelle de fréquence à la demande : simple_ondemand (pour restaurer, il suffit de le régler sur ce mode).

###### Régler la fréquence manuelle {#set-manual-frequency-1}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq # Check current frequency
300000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/fb000000.gpu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq  # Check if it's set up successfully
600000000
```

###### Fréquence fixe NPU {#npu-fixed-frequency}
###### Chemin du noeud NPU {#npu-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  device    max_freq  power        trans_stat
available_governors    governor  min_freq  subsystem    uevent
cur_freq               load      name      target_freq
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_frequencies  # Get the frequency bands supported by the NPU
300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_governors # Get the mode in which the NPU is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
La valeur par défaut est le mode fréquence à la demande : rknpu_ondemand (pour restaurer, il suffit de le régler sur ce mode).

###### Régler la fréquence manuelle {#set-manual-frequency-2}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq # Check current NPU frequency
1000000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null  # Manual Frequency Mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/fdab0000.npu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq  # Check if it's set up successfully
600000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load # Check the NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

###### Fréquence fixe du DDR {#ddr-fixed-frequency}
###### Chemin du nœud de DDR {#ddr-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/dmc/
available_frequencies  downdifferential  min_freq   system_status  upthreshold
available_governors    governor          name       target_freq
cur_freq               load              power      trans_stat
device                 max_freq          subsystem  uevent
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_frequencies # Get DDR-supported frequency bands
528000000 1068000000 1560000000 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_governors # Get the mode in which DDR is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
La valeur par défaut est le mode fréquence à la demande : dmc_ondemand (pour le restaurer, il suffit de le régler sur ce mode).

###### Régler la fréquence manuelle {#set-manual-frequency-3}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq # Check current frequency
528000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/dmc/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1560000000 | sudo tee /sys/class/devfreq/dmc/userspace/set_freq > /dev/null  # Set the frequency to 1560000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq   # Check if the setup was successful
1560000000
```

##### Mode de fonctionnement {#performance-mode}
```bash
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/dmc/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null
```

<span id="doc-section-6" className="armsom-section-anchor" />

## Certificat de produit {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

## État des approvisionnements {#supply-statement}

Le ArmSoM-Sige7s sera produit au moins jusqu'en janvier 2034.

## Acheter des échantillons {#purchase-samples}
ArmSoM boutique en ligne : [https://www.armsom.org/product-page/sige7s](https://www.armsom.org/product-page/sige7s)
 
ArmSoM Boutique en ligne Aliexpress : [https://www.aliexpress.com/item/1005013466912805.html?gatewayAdapt=4itemAdapt](https://www.aliexpress.com/item/1005013466912805.html?gatewayAdapt=4itemAdapt)

ArmSoM Boutique Taobao : [https://item.taobao.com/item.htm?id=1094853240285](https://item.taobao.com/item.htm?id=1094853240285)

OEM et ODM, veuillez contacter : sales@armsom.org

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

Sans mesures de refroidissement efficaces, la température de surface de la puce principale peut dépasser les degrés 60. Lors de la manipulation de l'appareil, évitez tout contact direct avec la SoC et les inducteurs de puissance environnants pour prévenir les brûlures. Veiller à ce que l'environnement soit bien ventilé pendant l'exploitation afin d'éviter une accumulation de chaleur localisée, ce qui pourrait entraîner une surchauffe. De plus, ne placez pas l'appareil dans la lumière directe du soleil. Sélectionnez une solution de refroidissement tierce adaptée aux conditions d'exploitation.

:::
