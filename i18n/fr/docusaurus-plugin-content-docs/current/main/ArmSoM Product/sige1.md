---
title: "ArmSoM Sige1 Ohio RK3528 Documentation informatique à un seul service"
description: "ArmSoM-Sige1 adopte la Rockchip RK3528, une nouvelle génération de décodeurs intelligents et de puces d'application multimédia. Il peut être utilisé dans les boîtes IPTV/OTT, les terminaux cloud et les produits convergents. Il est un lecteur 4K de haute performance et de faible puissance avec une capacité de décodage jusqu'à 4K@60fps, et il prend également en charge les normes AVS2 et HDR Vivid."
keywords: [armsom, armsom-sige1, maker kit, rockchip, rk3528 product introduction]
sidebar_label: "Sige1"
sidebar_position: 2
slug: /armsom-sige1
image: /img/sige/sige1-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Introduction du produit: Sige1 {#product-introduction-sige1}

Voyons voir Sige1 en 5 minutes.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">Aperçu général</a><a href="#doc-section-2">Début</a><a href="#doc-section-3">Matériel</a><a href="#doc-section-4">Ressources</a><a href="#doc-section-5">Certificats de produit</a><a href="#doc-section-6">État des approvisionnements</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## Aperçu général {#overview}

ArmSoM-Sige1 adopte la Rockchip RK3528, une nouvelle génération de décodeurs intelligents et de puces d'application multimédia. Il peut être utilisé dans les boîtes IPTV/OTT, les terminaux cloud et les produits convergents. Il est un lecteur 4K de haute performance et de faible puissance avec une capacité de décodage jusqu'à 4K@60fps, et il prend également en charge les normes AVS2 et HDR Vivid.

![ArmSoM-sige1](/img/sige/sige1-bananer.png)

<div className="armsom-image-caption">ArmSoM-sige1</div>


### Paramètres clés {#key-parameter}

- **SoC**: Rockchip RK3528
- **CPU**: RK3528 Cortex-A53 à quatre cœurs jusqu'à 2.0GHz
- **GPU**: ARM Mali-450 GPU
- **VPU/Décodage**:
  - **Décodage du matériel**: Prise en charge de la lecture 60fps de la vidéo ultra haute définition 4K avec jusqu'à 10-bit pixels. Prend en charge les normes vidéo, y compris H.265, H.264, AVS2, etc.
  - **Encodage du matériel**: Prend en charge la capture 60fps de la vidéo haute définition 1080p. Prend en charge l'encodage H.265 et H.264.
- **RAM**: 1GB / 2GB / 4GB 32-bit LPDDR4x
- **Flash**: 0GB / 8GB / 16GB / 32GB / 64GB eMMC
- **WIFI/BT**: embarqués IEEE 802.11a/b/g/n/ac/ax WIFI6 et BT5.3 [Syn43752](https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo)
- **Tension de fonctionnement**: Tension d'entrée large, de 4.5V à 18V (erreur de tension ±5%)
- **Température de fonctionnement**: 0°C à 80°C
- **Système d'exploitation**:
  - **Officiellement pris en charge par Rockchip**: Android 9.0_box, Debian11, Buildroot
  - **Soutien de tiers**: Armbian
- **PCB**: Conception de panneaux PCB de couche 6
- **Poids**: 38.9g
- **Dimensions**: 92mm × 62mm x 14.6mm

<span id="doc-section-2" className="armsom-section-anchor" />

## Début {#getting-started}

<a href="#sige-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>Manuel de l'utilisateur Sige1</h2>
            <p>Comment commencer à utiliser votre Sige</p>
        </div>
    </div>
</a>





<span id="doc-section-3" className="armsom-section-anchor" />

## Matériel {#hardware}

### Interface matérielle {#hardware-interface}

![ArmSoM-Sige1 front & back](/img/sige/sige1-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige1 avant &amp; arrière</div>

![ArmSoM-sige7-Metal-shell](/img/sige/sige7-Metal-shell.jpeg)

<div className="armsom-image-caption">ArmSoM-sige7-Coque-métal</div>


:::tip
 Sur le Sige1, il y a deux interfaces Type-C qui semblent identiques, mais une seule d ' entre elles (Type-C DC IN) sert d ' interface d ' entrée de puissance. 
:::

### Spécifications matérielles {#hardware-spec}

<details>
    <summary>
        Spécifications matérielles Sige1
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
            <th><li>RockChip RK3528</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3528 Cortex-A53 à quatre cœurs</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>ARM Mali-450 GPU</li><li>Prend en charge OpenGL ES 1.1/2.0 et OpenVG.</li></th>
        </tr>
         <tr>
            <th>VPU/Codec</th>
            <th><li>décodeur vidéo:supporte la lecture 60fps de la vidéo ultra-haute définition 4K avec jusqu'à 10-bit pixels. Il prend en charge les normes vidéo H.265, H.264, AVS2, etc.</li><li>Encodeur vidéo:supporte la capture 60fps de la vidéo haute définition 1080p. Il prend en charge l'encodage H.265 et H.264.</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>1GB / 2GB / 4GB 32-bit LPDDR4x, prise en charge maximale 4GB</li></th>
        </tr>
        <tr >
            <th>Flash</th>
            <th><li>0GB / 8GB / 16GB / 32GB / 64GB eMMC</li><li> prend en charge l'extension de carte MicroSD</li></th>
        </tr>
         <tr>
            <th>Réseau</th>
            <th>
                <li>Port Ethernet 1x 2.5G</li>
                <li>Port Ethernet Gigabit 1x</li>
                <li>A bord de l'IEEE 802.11a/b/g/n/ac/ax WIFI6 et BT5.3 <a href="https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo">Syn43752</a></li>
            </th>
        </tr>
        <tr>
            <th>Sortie vidéo</th>
            <th>
                <li>1x HDMI OUT2.0b, supporte 4K@60fps</li>
            </th>
        </tr>
        <tr>
            <th>Audio</th>
            <th>
                <li>Sortie audio 1x HDMI</li>
                <li>Sortie audio 1x HP-OUT</li>
            </th>
        </tr>
        <tr>
            <th>Ports USB</th>
            <th>
                <li>2x USB2.0, prend en charge les modes haute vitesse (480Mbps), pleine vitesse (12Mbps) et basse vitesse (1.5Mbps)</li>
                <li>1x USB Type-C 2.0, prend en charge OTG, prend en charge les modes à haute vitesse (480Mbps), à pleine vitesse (12Mbps) et à basse vitesse (1.5Mbps)</li>
            </th>
        </tr>
        <tr>
            <th>40-PIN</th>
            <th>
                <li>Compatible avec Raspberry Pi 40-PIN GPIO, supporte divers périphériques accessoires</li>
                <li>Supporte UART/SPI/I2C/I2S/PWM/5V Puissance/3.3V Puissance</li>
            </th>
        </tr>
        <tr>
            <th>Autres</th>
            <th>
                <li>Interface de ventilateur 1x 5V</li>
                <li>Connecteur d'entrée de batterie 1x pour puce RTC de faible puissance HYM8563TS</li>
                <li>2x lumières LED, lumière verte commence à clignoter lorsque le système est normal, lumière rouge contrôlée par l'utilisateur</li>
            </th>
        </tr>
        <tr>
            <th>Puissance</th>
            <th>
                <li>Prend en charge USB Type-C, 5V/2.5A, 12V/2A</li>
            </th>
        </tr>
        <tr>
            <th>Boutons</th>
            <th>
                <li>bouton de réinitialisation 1x, prend en charge le redémarrage</li>
                <li>1x bouton Maskrom, prend en charge l'entrée de mode de gravure de masquerom</li>
            </th>
        </tr>
        <tr>
            <th>Système</th>
            <th>
                <li>Supporté officiellement par Rockchip: Android 9.0_box, Debian11, Buildroot</li>
                <li>Support tiers: Armbian, Istoreos</li>
            </th>
        </tr>
        <tr>
            <th>Dimensions</th>
            <th>
                <li>92 mm x 62mm</li>
            </th>
        </tr>
        <tr>
            <th>Température de fonctionnement</th>
            <th>
                <li>0℃ ~ 80℃</li>
            </th>
        </tr>
    </tbody>
</table>
</details>

<details>
    <summary>
       Comparaison des spécifications pour Sige7/5/3/1
    </summary>

|        | Sige7  | Sige5 | Sige3 |Sige1 |
| --------- | ----- | --- |--- | --- | 
| Processus SoC | 8nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz et Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz et Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 @2GHz | Rockchip RK3528 <br/> Cortex-A53 x4 @2GHz | 
| GPU | ARM Mali-G610 MP4  | ARM Mali G52 MC3 GPU | Arm Mali‐G52‐2EE | ARM Mali-450 GPU |
| NPU | 6TOPS@INT8(noyau NPU 3)  | 6TOPS@INT8(noyau NPU 2) | 1TOP@INT8 | - |
| RAM | 4GB/8GB/16GB/32GB 64-bit LPDDR4x | 4/8/16GB 32-bit LPDDR4x | 2/4GB 32-bit LPDDR4x |  2/4GB 32-bit LPDDR4x|
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| Carte TF | Slot Molex, version Spec 2.x/3.x/4.x(SDSC/SDHC/SDXC)| Oui| Oui |   Oui|
| Produit | 1x HDMI 2.1, prend en charge 8K@60fps <br/> 1x MIPI DSI jusqu'à 4K@60fps <br/> 1x DP 1.4 jusqu'à 8K@30fps | 1x HDMI 2.1, prend en charge 4K@120fps <br/> 1x MIPI DSI, jusqu'à 2K@60fps <br/>  1x DP1.4, jusqu'à 4K@120fps | 1x MIPI DSI jusqu'à 2K@60fps <br/> 1x HDMI OUT2.0, prend en charge 4K@60fps |  1x HDMI OUT2.0b, supporte 4K@60fps|
| Décoder |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 et AVS2, etc. jusqu'à 8K@30fps or4K@120fps| 4KP60 H.265/H.264/VP9  |  H.265, H.264, AVS2 4K@60fps|
| Encodeur | 8K@30fps H.265 / H.264| H.264 et H.265 jusqu'à 4K@60fps| 1080P60 H.264/H.265 | H.264 et H.265 jusqu'à to1080@60fps|
| Wi-Fi | Module AP6275P Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO avec RSDB | Module SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO avec RSDB |   Module SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO avec des RSDB | Module SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO avec des RSDB|
| PCIE | PCIe 3.0 4-lanes <br/> Clé M.2 M 2280 NVMe SSD pris en charge | PCIe 2.1 1-lanes <br/> Clé M.2 M 2280 NVMe SSD pris en charge | PCIe 3.0 2-lanes <br/> Clé M.2 M 2280 NVMe SSD pris en charge |  - |
| Ethernet | 2x 2.5G Ethernet |   2x Ethernet Gigabit| Ethernet Gigabit et Ethernet 2.5G| Ethernet Gigabit et Ethernet 2.5G|
| Hôte USB | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C | 1x USB-C Prise d'alimentation et 1x USB Type-C 3.0(DP1.4/OTG) | 1x USB-C Prise d'alimentation et 1x USB Type-C 3.0(DP1.4/OTG)| 1x USB-C Prise d'alimentation et 1x USB3.0 OTG |  1x USB-C Prise d'alimentation et 1x USB2.0 OTG|
| MIPI CSI/DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | 1x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI  |   -|
| En-tête 40-PIN| oui | oui | oui | oui |
| LED | LEDs 2x | LEDs 2x |LEDs 2x |  LEDs 2x|
|Dimensions du tableau| 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

### Schéma de bloc RK3528 {#rk3528-block-diagram}

<details>
    <summary>
        Schéma de bloc RK3528
    </summary>
    <img
  src="/img/sige/rk3528.png"
  alt="rk3528 block diagram"
  className="session-details-live-video"/>
</details>

### Définitions des épingles de matériel {#hardware-pin-definitions}

<details id="board-40pin">
    <summary>
        En-tête 40-PIN
    </summary>


![ArmSoM SIGE1 40Pin](/img/board-pinouts/sige1-40pin.svg)

[Ouvrir le picotement complet](/img/board-pinouts/sige1-40pin.svg)

Coté avec le V1. 0 schématique. Les chiffres du diagramme sont des broches physiques. NC signifie non connecté; DNP signifie non peuplé. Les fonctions alternatives nécessitent une configuration du système correspondante; legs GPIO nombres ne sont pas Linux Des offsets de ligne gpiochip. Épingle 38 atteint GPIO4_B4 par R3116, qui n'est pas peuplé par défaut, et partage son net avec pin 23 - Oui. Il n'est pas disponible GPIO par défaut.

<div className='gpio_style'>

| Numéro GPIO (légère) | Fonction | Pin physique | Pin physique | Fonction | Numéro GPIO (légère) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 130 | I2C1_SDA_M0 / UART3_RTSN / I2S1_SDI3 / GPIO4_A2 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 131 | I2C1_SCL_M0 / UART3_CTSN / I2S1_SDI2 / GPIO4_A3 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 1 | REF_CLK_OUT_M0 / GPIO0_A1 | <div className='green'>7</div> | <div className='green'>8</div> | UART0_TX_M0 / JTAG_MCU_TCK_M1 / JTAG_CPU_TCK_M1 / GPIO4_D0 | 152 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | UART0_RX_M0 / JTAG_MCU_TMS_M1 / JTAG_CPU_TMS_M1 / GPIO4_C7 | 151 |
| 0 | GPIO0_A0 | <div className='green'>11</div> | <div className='green'>12</div> | I2S1_SCLK / UART1_RTSN / GPIO4_A5 | 133 |
| — | NC | <div className='black'>13</div> | <div className='black'>14</div> | GND | — |
| — | NC | <div className='black'>15</div> | <div className='black'>16</div> | NC | — |
| — | +3.3V | <div className='red'>17</div> | <div className='black'>18</div> | NC | — |
| 138 | SPI0_MOSI / PDM_SDI0 / I2S1_SDO3 / GPIO4_B2 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 139 | SPI0_MISO / PDM_SDI2 / I2S1_SDI1 / GPIO4_B3 | <div className='green'>21</div> | <div className='black'>22</div> | NC | — |
| 140 | SPI0_CLK / I2S1_SDI0 / GPIO4_B4 | <div className='green'>23</div> | <div className='green'>24</div> | SPI0_CSN0 / PWR_CTRL1 / GPIO4_B6 | 142 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | PWM6_M0 / SPI0_CSN1 / PDM_SDI3 / GPIO4_C1 | 145 |
| 147 | I2C0_SDA_M0 / PWM0_M0 / GPU_AVS / GPIO4_C3 | <div className='green'>27</div> | <div className='green'>28</div> | ARM_AVS / PWM1_M0 / I2C0_SCL_M0 / GPIO4_C4 | 148 |
| — | NC | <div className='black'>29</div> | <div className='black'>30</div> | GND | — |
| — | NC | <div className='black'>31</div> | <div className='green'>32</div> | GPIO4_C0 / PWM5_M0 / FEPHY_LED_LINK_M0 / UART3_TX_M1 | 144 |
| 143 | GPIO4_B7 / PWM4_M0 / FEPHY_LED_SPD_M0 / UART3_RX_M1 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 134 | UART1_TX_M0 / I2S1_LRCK / GPIO4_A6 | <div className='green'>35</div> | <div className='black'>36</div> | NC | — |
| — | NC | <div className='black'>37</div> | <div className='green'>38</div> | DNP R3116 / GPIO4_B4 / SPI0_CLK / I2S1_SDI0 | 140 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO4_A7 / UART1_RX_M0 / I2S1_SDO0 | 135 |

</div>
</details>

<details>
    <summary>
        FAN
    </summary>

Connecteur 0.8mm(CON3102)

|Épingle |Attribution |   Descriptif |
 :--------: | :---------: | :--------: | 
|1    | VCC_5V0 | Puissance ouput 5V |
|2    | GND | GND |
|3    | PWM | Contrôle PWM |
</details>

<details>
    <summary>
        HPOUT
    </summary>

Connecteur 0.8mm(CON3101)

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

Connecteur 0.8mm(CON2200)

|Épingle        | Attribution  | Descriptif|
 :--------: | :---------: | :--------: | 
|1          | +         | Pôle positif      |
|2          | -         | Pôle négatif    |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

## Ressources {#resources}

### Code source {#source-code}

<div class="cards">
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
            <h2>noyau Sige1</h2>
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
            <h2>Sige1 uboot</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>
</div>

### Image officielle {#official-image}

L'équipe ArmSoM utilise Debian Bullseye comme système d'exploitation officiel.[Comment faire pour flasher l'image](https://docs.armsom.org/getting-start/flash-img)📤

#### Télécharger {#download}

Les systèmes suivants ont été testés et vérifiés par le responsable ArmSoM:

Adresse du disque réseau : 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Lien Google Drive</span>
</a>

| logo  | Descriptif  | Télécharger|
|:--------: | :---------: | :--------:  | 
| ![Debian 11](/img/sige/debian11-1.png) | **Debian 11 pour Sige1:** <br/>Debian 11 (Bullseye) images système. Ouvrez le dossier correspondant du produit dans le lecteur partagé; les versions disponibles et les variantes de bureau sont listées là. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android9-box](/img/sige/Android9-box-1.png) | **Boîte Android9 pour Sige1 :** <br/>La version Android 9 Box est un système d'exploitation Android spécialement conçu pour les boîtes de télévision. Il est basé sur Android 9 Pie, en mettant l'accent sur l'optimisation de l'expérience utilisateur et des performances pour les appareils grand écran. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)      |

### Système de tiers   {#third-party-system}

| logo  | Descriptif  | Télécharger|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian pour Sige1 :** <br/>  Armbian est un cadre de construction informatique qui permet aux utilisateurs de créer des images prêtes à utiliser avec des noyaux de travail dans des configurations d'espaces variables pour différents ordinateurs à carte unique. Il fournit diverses images pré-construire pour certaines cartes prises en charge. Ce sont généralement Debian ou Ubuntu aromatisés. | [image armbian](https://armbian.com/boards/armsom-sige1)     |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **ubuntu-rockchip pour Sige1 :** <br/> Ce projet vise à fournir une expérience Ubuntu par défaut pour les appareils Rockchip RK3588. Commencez dès aujourd'hui avec un serveur Ubuntu ou une image de bureau pour un environnement familier. | [image ubuntu-rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
|[lede](https://github.com/coolsnowwolf/lede) | **lede pour Sige1 :** <br/>lede est un système Linux intégré hautement modulaire et automatisé avec de puissants composants réseau et une évolutivité. |[Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

### Matériel  {#hardware-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>Sige1 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Sige1 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>SMD Sige1</h2>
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
<a href="https://www.printables.com/model/1234582-armsom-sige7-case" class="card-link">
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

<span id="doc-section-5" className="armsom-section-anchor" />

## Certificats de produit {#product-certificates}

<span id="doc-section-6" className="armsom-section-anchor" />

## État des approvisionnements {#supply-statement}

Le ArmSoM-Sige1 sera produit au moins jusqu'en août 2034.

## Accessoires {#accessories}

Les accessoires officiels conçus pour le ArmSoM-Sige sont destinés à vous aider à atteindre des performances optimales sur votre ordinateur.

<div class="cards cards--two-column">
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
<a href="./sige-diy-case1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/sige-diy-case.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Sige Étui DIY 1</h2>
        <p>Combinant une construction de haute qualité avec un design propre et minimaliste, le boîtier métallique ajoute une touche de qualité supérieure.</p>
    </div>
</div>
</a>
<a href="./sige-active-cooling-kit#sige-blower" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/sige-active-cooling-fan-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Kit de refroidissement actif</h2>
        <p>Le kit de refroidissement actif assure un fonctionnement harmonieux de Sige même pendant les tâches les plus exigeantes.</p>
    </div>
</div>
</a>
</div>

[Connecteurs 0.8mm](https://item.taobao.com/item.htm?id=742624228081)

## Acheter des échantillons {#purchase-samples}
Site officiel de ArmSoM : [https://www.armsom.org/product-page/Sige1](https://www.armsom.org/product-page/Sige1)

Magasin officiel AliExpress ArmSoM : [https://aliexpress.com/item/3256807356692995.html](https://aliexpress.com/item/3256807356692995.html) 

ArmSoM Taobao Officiel Store: [https://item.taobao.com/item.htm?id=824590173298](https://item.taobao.com/item.htm?id=824590173298)

Pour OEM et ODM, veuillez contacter : sales@armsom.org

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

Sans mesures de refroidissement efficaces, la température de surface de la puce principale peut dépasser les degrés 60. Lors de la manipulation de l'appareil, évitez tout contact direct avec la SoC et les inducteurs de puissance environnants pour prévenir les brûlures. Veiller à ce que l'environnement soit bien ventilé pendant l'exploitation afin d'éviter une accumulation de chaleur localisée, ce qui pourrait entraîner une surchauffe. De plus, ne placez pas l'appareil dans la lumière directe du soleil. Il est recommandé de choisir entre les [ventilateur de refroidissement](./sige-active-cooling-kit), [Évier thermique](./sige-diy-case1), ou des kits de refroidissement tiers basés sur des conditions d'utilisation spécifiques pour assurer une performance de refroidissement optimale.

:::

<!-- SIGE_MANUAL_START -->
<span id="sige-manual" />

:::note
 Le manuel complet de la famille Sige est inclus ci-dessous. Les interfaces varient selon le modèle; utilisez les spécifications matérielles de cette page pour sélectionner les sections applicables. Les étiquettes et exemples originaux des modèles sont conservés. 
:::

## Manuel de l'utilisateur Sige1 {#sige-manual-sige-family-user-manual}

Le manuel d'utilisation de Sige aide les utilisateurs à comprendre l'utilisation de base des produits Sige et les préparatifs nécessaires pour commencer à utiliser votre ArmSoM-Sige.

<details>
    <summary>
       Comparaison des spécifications pour Sige7/5/3/1
    </summary>

|        | Sige7  | Sige5 | Sige3 |Sige1 |
| --------- | ----- | --- |--- | --- | 
| Processus SoC | 8nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz et Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz et Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 @2GHz | Rockchip RK3528 <br/> Cortex-A53 x4 @2GHz | 
| GPU | ARM Mali-G610 MP4  | ARM Mali G52 MC3 GPU | Arm Mali‐G52‐2EE | ARM Mali-450 GPU |
| NPU | 6TOPS@INT8(noyau NPU 3)  | 6TOPS@INT8(noyau NPU 2) | 1TOP@INT8 | - |
| RAM | 4GB/8GB/16GB/32GB 64-bit LPDDR4x | 4/8/16GB 32-bit LPDDR4x | 2/4GB 32-bit LPDDR4x |  2/4GB 32-bit LPDDR4x|
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| Carte TF | Slot Molex, version Spec 2.x/3.x/4.x(SDSC/SDHC/SDXC)| Oui| Oui |   Oui|
| Produit | 1x HDMI 2.1, prend en charge 8K@60fps <br/> 1x MIPI DSI jusqu'à 4K@60fps <br/> 1x DP 1.4 jusqu'à 8K@30fps | 1x HDMI 2.1, prend en charge 4K@120fps <br/> 1x MIPI DSI, jusqu'à 2K@60fps <br/>  1x DP1.4, jusqu'à 4K@120fps | 1x MIPI DSI jusqu'à 2K@60fps <br/> 1x HDMI OUT2.0, prend en charge 4K@60fps |  1x HDMI OUT2.0b, supporte 4K@60fps|
| Décoder |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 et AVS2, etc. jusqu'à 8K@30fps or4K@120fps| 4KP60 H.265/H.264/VP9  |  H.265, H.264, AVS2 4K@60fps|
| Encodeur | 8K@30fps H.265 / H.264| H.264 et H.265 jusqu'à 4K@60fps| 1080P60 H.264/H.265 | H.264 et H.265 jusqu'à to1080@60fps|
| Wi-Fi | Module AP6275P Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO avec RSDB | Module SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO avec RSDB |   Module SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO avec des RSDB | Module SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO avec des RSDB|
| PCIE | PCIe 3.0 4-lanes <br/> Clé M.2 M 2280 NVMe SSD pris en charge | PCIe 2.1 1-lanes <br/> Clé M.2 M 2280 NVMe SSD pris en charge | PCIe 3.0 2-lanes <br/> Clé M.2 M 2280 NVMe SSD pris en charge |  - |
| Ethernet | 2x 2.5G Ethernet |   2x Ethernet Gigabit| Ethernet Gigabit et Ethernet 2.5G| Ethernet Gigabit et Ethernet 2.5G|
| Hôte USB | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C | 1x USB-C Prise d'alimentation et 1x USB Type-C 3.0(DP1.4/OTG) | 1x USB-C Prise d'alimentation et 1x USB Type-C 3.0(DP1.4/OTG)| 1x USB-C Prise d'alimentation et 1x USB3.0 OTG |  1x USB-C Prise d'alimentation et 1x USB2.0 OTG|
| MIPI CSI/DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | 1x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI  |   -|
| En-tête 40-PIN| oui | oui | oui | oui |
| LED | LEDs 2x | LEDs 2x |LEDs 2x |  LEDs 2x|
|Dimensions du tableau| 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

<!-- ## Comparison of Sige7/5 and RPI5 Specifications
|        | Sige7  | Sige5 | Raspberry Pi5 |
| --------- | ----- | --- |--- | 
| SoC Process | 8nm | 8nm | 16nm |
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz and Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz and Cortex-A53 x4 @1.8GHz  | BCM2712 Cortex-A76x4 @2.4GHz |
| GPU | ARM Mali-G610 MP4  | ARM Mali G52 MC3 GPU |VideoCore VII GPU @ 800 MHz| 
| NPU | 6TOPS@INT8(3 NPU core)  | 6TOPS@INT8(2 NPU core) | - |
| RAM | 4GB/8GB/16GB/32GB 64-bit LPDDR4x | 4/8/16GB 32-bit LPDDR4x | 1/2/4/8 GB LPDDR4X-4267 SDRAM |
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC | - | 
| TF Card | Molex Slot, Spec Version 2.x/3.x/4.x(SDSC/SDHC/SDXC)| Yes| Yes|
| Output | 1x HDMI 2.1, supports 8K@60fps <br/> 1x MIPI DSI up to 4K@60fps <br/> 1x DP 1.4 up to 8K@30fps | 1x HDMI 2.1, supports 4K@120fps <br/> 1x MIPI DSI, up to 2K@60fps <br/>  1x DP1.4, up to 4K@120fps | Dual 4kp60 HDMI display output|
| Decoder |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 and AVS2 etc. up to 8K@30fps or4K@120fps| 4kp60 HEVC decoder|
| Encoder | 8K@30fps H.265 / H.264| H.264 and H.265 up to 4K@60fps| - |
| Wi-Fi | AP6275P Wi-Fi 6 Module <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO with RSDB | SYN43752 Wi-Fi 6 Module <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO with RSDB | Dual-band 802.11ac Wi-Fi 5|
| PCIE | PCIe 3.0 4-lanes <br/> M.2 Key M 2280 NVMe SSD Supported | - | 
| Ethernet | 2x 2.5G Ethernet | 2x Gigabit Ethernet| Gigabit Ethernet|
| USB Host | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 2× USB 3.0 (capable of simultaneous full throughput) <br/> 2× USB 2.0 |
| USB-C | 1x USB-C Power jack & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C Power jack & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C Power jack | 
| MIPI CSI/DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | Dual 4-lane MIPI CSI/DSI transceivers |
| 40-PIN Header| yes | yes | yes | 
| LEDs | 2x LEDs | 2x LEDs | - | 2x LEDs|
|Board Dimensions| 92mm × 62mm | 92mm × 62mm | 85.0 x 56.0 mm |  -->

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#sige-manual-doc-section-1">Commencer</a><a href="#sige-manual-doc-section-2">Image de flashage</a><a href="#sige-manual-doc-section-3">Utilisation de l'interface</a><a href="#sige-manual-doc-section-4">CPU/GPU/NPU/DDR</a></nav>

<span id="sige-manual-doc-section-1" className="armsom-section-anchor" />

### Commencer {#sige-manual-getting-started}

Avant de commencer à utiliser le produit ArmSoM-Sige, veuillez préparer les éléments suivants :

#### Outils requis {#sige-manual-tools-required}
* Alimentation électrique
* Installation du système (choisir un système):
  * Démarrer eMMC à bord
    * Câble de type C USB pour l'écriture d'images à la série Sige depuis le port de typec, vous avez besoin d'un câble de données Type-C pour connecter la série Sige et PC.
  * Carte MicroSD/Fut démarrage de la carte
    * Carte microSD/carte FT, classe 10 ou plus, avec au moins 8GB SDHC et un lecteur de carte
    * Les cartes TF à grande vitesse suivantes ont été testées et vérifiées par l'équipe ArmSoM :
      * SanDisk 32GB TF (MicroSD) (recommandé pour les développeurs)
      * SanDisk 32GB TF (MicroSD) pour les dashcams et la surveillance de la sécurité carte de stockage dédiée (recommandée pour une exploitation à long terme)
      * SanDisk TF 8G Classe 10 microSD
      * SanDisk TF 128G Classe 10 microSD XC TF 128G 48MB/S

Vous pouvez configurer Sige comme un ordinateur interactif avec un bureau ou comme un ordinateur sans tête accessible uniquement par réseau. Pour configurer Sige comme un ordinateur sans tête, configurer le nom d'hôte, le compte utilisateur, la connexion réseau et SSH lors de l'installation initiale de l'OS. Si vous souhaitez utiliser Sige directement, vous aurez besoin des accessoires supplémentaires suivants:

**Accessoires en option**
* Clavier & Souris
* Moniteur HDMI et câble HDMI
* Câble Ethernet
* Module caméra
  * Recommandé : [appareil photo-module1](./armsom-camera-module1) module.
* Affichage LCD
  * Recommandé : [Afficher 10 HD](./armsom-display-10-hd).
* Câble audio, prise verticale 0.8mm.
* Batterie RTC, prise verticale 0.8mm.
* Ventilateur, prise verticale 0.8mm.

#### Alimentation électrique {#sige-manual-power-supply}

Le tableau ci-dessous présente les caractéristiques de puissance requises pour alimenter la série ArmSoM-Sige. Vous pouvez utiliser toute alimentation de haute qualité qui fournit le mode de puissance correct.

| Modèle    | Puissance recommandée (Voltage/current) | Mode de puissance |
| -------- | ---------------------------------- | ---------- |
| Sige7    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige5    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige3    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige1    | 5V/2.5A, 12V/2A                    | Non-PD     |

Insérez l'alimentation dans le port marqué "DCIN". Assurez-vous d'utiliser le bon port!

<span id="sige-manual-doc-section-2" className="armsom-section-anchor" />

### Image de flashage {#sige-manual-image-flashing}

<div class="cards">
    <a href="./getting-start/flash-img" class="card-link">
        <div class="card">
            <div class="icon">
                <i>🎇</i>
            </div>
            <div class="content">
                <h2>Image du système Flash</h2>
            </div>
        </div>
    </a>
</div>

<span id="sige-manual-doc-section-3" className="armsom-section-anchor" />

### Utilisation de l'interface {#sige-manual-interface-usage}

Si vous utilisez pour la première fois des produits ArmSoM-Sige, veuillez vous familiariser avec les interfaces matérielles de chaque produit pour mieux comprendre le contenu suivant.

| Interface matérielle | [Sige7](./armsom-sige7#hardware-interface) | [Sige5](./armsom-sige5#hardware-interface) | [Sige1](./armsom-sige1#hardware-interface) |
| ------------------ | ------------------------------------------ | ----------------------------------------- | ----------------------------------------- |

#### Port de débogage en série {#sige-manual-debug-serial-port}

Connectez le câble série USB au câble série TTL comme suit:

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)

<div className="armsom-image-caption">armsom-sige7-debug</div>


| Sige7/5/3/1       | Connexion | Module série |
| ----------------- | ---------- | ------------- |
| **GND** (pin 6)   | --->       | GND           |
| **TX** (pin 8)    | --->       | RX            |
| **RX** (pin 10)   | --->       | TX            |

#### Port Ethernet {#sige-manual-ethernet-port}

1. D'abord, branchez une extrémité du câble réseau dans le port Ethernet du ArmSoM-SigeX et connectez l'autre extrémité à un routeur. Veiller à ce que le réseau soit fonctionnel.
2. Après les démarrages du système, il attribuera automatiquement une adresse IP au port Ethernet via DHCP sans configuration supplémentaire.
3. Pour vérifier l'adresse IP du système ArmSoM-SigeX Linux, utilisez la commande suivante :

```bash
armsom@armsom-sige7:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: enP4p65s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c6:9c:b0:7e:2b:1f brd ff:ff:ff:ff:ff:ff permaddr aa:a6:84:1b:0d:21
    inet 192.168.10.54/24 brd 192.168.10.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 86221sec preferred_lft 86221sec
    inet6 fe80::5bb0:d96f:926d:b334/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
3: enP2p33s0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether be:ed:22:01:47:d9 brd ff:ff:ff:ff:ff:ff permaddr a2:fb:fa:79:de:fb
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state DORMANT group default qlen 1000
    link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
```

Il y a trois façons de vérifier l'adresse IP de ArmSoM-SigeX après le démarrage :

- Connectez un moniteur HDMI, connectez-vous au système et utilisez la commande terminal `ip a` pour voir l'adresse IP.
- Utilisez le [debug port série](#sige-manual-debug-serial-port) terminal et entrez dans le `ip a` commande pour vérifier l'adresse IP.
- Si ni le port série de débogage ni le moniteur HDMI n'est disponible, vous pouvez vérifier l'adresse IP du port Ethernet ArmSoM-SigeX via l'interface de gestion du routeur. Cependant, cette méthode peut parfois échouer à afficher l'adresse IP ArmSoM-SigeX. Si vous ne pouvez pas le voir, essayez les étapes suivantes de dépannage :
  - Vérifiez si le système Linux a démarré correctement. Si la lumière verte du ArmSoM-SigeX est stable, cela signifie généralement que le système a démarré correctement; si seul le feu rouge est allumé, le système n'a pas démarré correctement.
  - Assurez-vous que le câble réseau est bien branché ou essayez un autre câble.
  - Essayez d'utiliser un routeur différent. Les problèmes courants avec les routeurs incluent l'incapacité d'attribuer des adresses IP ou de les assigner correctement, mais ne pas les montrer dans l'interface du routeur.
  - Si aucun routeur alternatif n'est disponible, utilisez un moniteur HDMI ou le port série de débogage pour vérifier l'adresse IP.

:::tip
 Notez que l ' attribution automatique d ' une adresse IP à la ArmSoM-SigeX par DHCP n ' exige aucune configuration supplémentaire. 
:::

4. Utilisez le `ping` outil pour vérifier la connectivité réseau.

La commande de tester la connectivité réseau est montrée ci-dessous. Tu peux arrêter le `ping` commande avec le raccourci Ctrl+C.

```bash
armsom@armsom-sige7:~$ ping www.baidu.com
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

#### WIFI {#sige-manual-wifi}

Les produits de la série ArmSoM-Sige sont équipés d'un module WIFI embarqué, donc il n'est pas nécessaire de disposer d'appareils réseau externes. Ils utilisent un [antenne standard de la 4ème génération](https://www.armsom.org/product-page/sige7-metal-shell).

**Connexion à WIFI via la ligne de commande sur l'image du serveur**

1. Tout d'abord, connectez-vous au système Linux en utilisant l'une des méthodes suivantes:
   - Si le ArmSoM-SigeX est connecté à un câble réseau, vous pouvez vous connecter à distance via SSH.
   - Si le ArmSoM-SigeX est connecté via un port série de débogage, utilisez un terminal série pour vous connecter au système Linux.
   - Si le ArmSoM-SigeX est connecté à un moniteur HDMI, vous pouvez vous connecter au système Linux via l'écran HDMI.

2. Utilisez le `nmcli dev wifi` commande pour rechercher les points d'accès WIFI disponibles:

   ```bash
   # 1. Enable WIFI
   armsom@armsom-sige:/# nmcli r wifi on
   # 2. Scan for WIFI
   armsom@armsom-sige:/# nmcli dev wifi
   # 3. Connect to a WIFI network
   armsom@armsom-sige:/# nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![wifi-nmcli-scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. Utilisez le `nmcli` commande pour se connecter au WIFI scanné:

   - Remplacer `wifi_name` avec le nom du hotspot WIFI auquel vous voulez vous connecter.
   - Remplacer `wifi_password` avec le mot de passe pour le hotspot WIFI.

   ```bash
   armsom@armsom-sige7:~$ nmcli dev wifi connect "ydtx_5G" password "ydtx123456"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. Utilisez le `ip addr show wlan0` commande pour afficher l'adresse IP WIFI:

   ```bash
   armsom@armsom-sige7:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. Utilisez le `ping` commande pour tester la connectivité réseau WIFI. Vous pouvez interrompre le `ping` commande avec le raccourci Ctrl+C :

   ```bash
   armsom@armsom-sige7:~$ ping www.baidu.com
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

**Connexion à WIFI via l'interface graphique sur l'image du serveur**

1. Connectez-vous au système Linux en utilisant l'une des méthodes suivantes :
   - Si la carte de développement est connectée à un câble réseau, vous pouvez vous connecter à distance via SSH.
   - Si la carte de développement est connectée via un port série de débogage, utilisez un terminal série pour vous connecter au système Linux (utilisez MobaXterm pour le logiciel série, car minicom ne peut pas afficher l'interface graphique).
   - Si la carte de développement est connectée à un moniteur HDMI, connectez-vous au système Linux via l'écran HDMI.

2. Entrez la `nmtui` commande dans le terminal pour ouvrir l'interface de connexion WIFI:

   ![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom-sige7:~$ nmtui
   ```

3. Sélectionnez «Activer une connexion» et appuyez sur Entrée :

   ![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. Choisissez le hotspot WIFI auquel vous voulez vous connecter et entrez le mot de passe. Après une connexion réussie, un astérisque -*- apparaît à côté du nom WIFI connecté :

   ![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

5. Utilisez le `ip addr show wlan0` commande pour afficher l'adresse IP WIFI:

   ```bash
   armsom@armsom-sige7:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. Utilisez le `ping` commande pour tester la connectivité réseau WIFI. Vous pouvez interrompre le `ping` commande avec le raccourci Ctrl+C :

   ```bash
   armsom@armsom-sige7:~$ ping www.baidu.com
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

1. Cliquez sur l'icône de configuration du réseau sur le bureau (pour éviter de connecter un câble réseau lors du test WIFI).
2. Après vous être connecté au WIFI, ouvrez un navigateur pour vérifier si vous pouvez accéder à Internet :

   ![wifi-desktop-set](/img/general-tutorial/wifi-desktop-set.png)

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
            <h2>WIFI Hotspot</h2>
        </div>
    </div>
</a>
</div>

#### BT {#sige-manual-bt}

```
# 1. Activate bluetooth  
armsom@armsom-sige7:/# service bluetooth start
# 2. Enter to bluetoothctl
armsom@armsom-sige7:/# bluetoothctl
# 3. Input the below commands to connect
armsom@armsom-sige7:/# power on
armsom@armsom-sige7:/# agent on
armsom@armsom-sige7:/# default-agent
armsom@armsom-sige7:/# scan on
armsom@armsom-sige7:/# pair yourDeviceMAC
```
#### HDMI {#sige-manual-hdmi}

| Modèle | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| Résolution | 8Kp60 | 4Kp120 | 4Kp60 | 4Kp60 |

1. Connectez le ArmSoM-Sige à un écran HDMI à l'aide d'un câble HDMI.
2. Après le démarrage du système Linux, si l'affichage HDMI affiche une image, l'interface HDMI fonctionne correctement.

:::tip
 Notez que de nombreux ordinateurs portables, bien que possédant des ports HDMI, ont généralement une sortie HDMI uniquement et ne prennent pas en charge HDMI. Cela signifie que vous ne pouvez pas afficher la sortie HDMI depuis un autre périphérique sur l'écran de l'ordinateur portable. Avant de connecter le HDMI de la carte de développement au port HDMI d'un ordinateur portable, assurez-vous que votre ordinateur portable supporte HDMI dans la fonctionnalité. S'il n'y a pas d'affichage, vérifiez d'abord si votre système est une version de bureau; les versions du serveur peuvent seulement afficher un terminal. 
:::

##### Essai d'affichage HDMI vers VGA {#sige-manual-hdmi-to-vga-display-test}
1. Accessoires requis:
- convertisseur HDMI vers VGA
- Un câble VGA et un écran avec un port VGA

2. Le test d'affichage HDMI à VGA est montré ci-dessous:

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">Sige-hdmi-vga</div>


:::tip
 Lors de l ' utilisation de la conversion HDMI en VGA, aucune configuration supplémentaire n ' est nécessaire pour les produits ArmSoM-Sige ou le système Linux. Si vous rencontrez des problèmes, vérifiez le convertisseur HDMI vers VGA, le câble VGA et l'affichage pour les problèmes. 
:::
#### USB {#sige-manual-usb}

| Modèle | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| USB | 1x Type-C 3.0, 1x USB3.0, 1x USB2.0 | 1x Type-C 3.0, 1x USB3.0, 1x USB2.0 | 1x Type-C 3.0, 1x USB3.0, 1x USB2.0 | 2x USB2.0 |

:::info
 Les interfaces USB peuvent être développées en utilisant un hub USB. 
:::

##### Essai de la souris ou du clavier USB {#sige-manual-testing-usb-mouse-or-keyboard}
1. Insérer un USB clavier dans le ArmSoM -Produits en bois USB port.
2. Connectez le produit ArmSoM-Sige à un écran HDMI.
3. Si la souris ou le clavier actionne normalement le système, l'interface USB fonctionne correctement (la souris ne fonctionnera que dans les versions de bureau du système).

##### Essai du périphérique de stockage USB {#sige-manual-testing-usb-storage-device}
1. Insérer un USB lecteur flash ou USB disque dur externe dans le ArmSoM -Produits en bois USB port.
2. Exécutez la commande suivante; si vous voyez `sdX` sortie, le lecteur USB est reconnu avec succès:
```
armsom@armsom-sige7:/# cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. Utilisez le `mount` commande pour monter le lecteur USB vers `/mnt` et afficher les fichiers sur le lecteur USB :
```
armsom@armsom-sige7:/# sudo mount /dev/sda1 /test/
```
4. Après le montage, utiliser le `df -h` commande pour vérifier l'utilisation de la capacité du lecteur USB et le point de montage:
```
armsom@armsom-sige7:/test# df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

##### Caméra USB {#sige-manual-usb-camera}

1. Préparer une USB caméra qui prend en charge le protocole UVC et le connecter au ArmSoM -Produits en bois USB port.

2. Utilisez `v4l2-ctl --list-devices` pour trouver le nœud de capture de la caméra USB. Cet exemple utilise `/dev/video40`.
```
armsom@armsom-sige7:/# v4l2-ctl --list-devices
Logitech HD Webcam C93 (usb-xhci-hcd.5.auto-1):
        /dev/video40
        /dev/video41
        /dev/media4
```

3. Dans une session de bureau, vous pouvez ouvrir directement la caméra USB avec Cheese/guvcview. Consultez [ArmSoM Applications de caméra](../Advanced%20Manual/2.armsom-camera.md) pour les instructions.

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">Sige-usb-cam</div>

Pour capturer une photo :
```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! jpegenc ! multifilesink location=/home/armsom/test.jpg;
```

Pour enregistrer une vidéo :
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


#### Clé M.2 {#sige-manual-m2-key-m}

Le ArmSoM-Sige7/5/3 fournit un connecteur M.2 Key M:

- Le produit dispose d'un connecteur M.2 Key M à l'arrière. Le panneau comprend un trou de montage standard M.2 2280 pour déployer un SSD M.2 2280 NVMe.  
  **<font color='red'>Note : Cette interface M.2 ne supporte pas les SSD M.2 SATA.</font>**

```
armsom@armsom-sige:/# mkdir temp
armsom@armsom-sige:/# mount /dev/nvme0n1 temp
```

#### Audio {#sige-manual-audio}

Afficher les cartes son dans le système:  

```bash 
armsom@armsom-sige:/# aplay -l  
**** List of PLAYBACK Hardware Devices ****  
card 0: rockchipdp0 [rockchip,dp0], device 0: rockchip,dp0 spdif-hifi-0 [rockchip,dp0 spdif-hifi-0]  
 Subdevices: 1/1  
 Subdevice #0: subdevice #0  
card 1: rockchipes8316 [rockchip-es8316], device 0: fe470000.i2s-ES8316 HiFi es8316.7-0011-0 [fe470000.i2s-ES8316 HiFi es8316.7-0011-0]  
  Subdevices: 1/1  
  Subdevice #0: subdevice #0  
card 2: rockchiphdmi0 [rockchip-hdmi0], device 0: rockchip-hdmi0 i2s-hifi-0 [rockchip-hdmi0 i2s-hifi-0]  
  Subdevices: 1/1  
  Subdevice #0: subdevice #0
```

#### FAN {#sige-manual-fan}

Les produits Sige sont équipés d'un ventilateur 5V utilisant un connecteur 0.8mm.

Le ventilateur fonctionne actuellement dans cinq états par défaut:

| Plage de température | État | PWM Vitesse |
| ----------------- | ----- | --------- |
| inférieur à 50°C    | 0     | 0         |
| 50°C - 55°C       | 1     | 50        |
| 55°C - 60°C       | 2     | 100       |
| 60°C - 65°C       | 3     | 150       |
| 65°C - 70°C       | 4     | 200       |
| Au-dessus de 70°C        | 5     | 250       |

```
// Check current fan speed
armsom@armsom-sige:/# cat /sys/class/hwmon/hwmon9/pwm1
```

#### PIN 40 {#sige-manual-40-pin}

Les produits Sige fournissent un en-tête 40-PIN GPIO compatible avec la plupart des capteurs du marché.   

##### Instructions pour les bras de fer {#sige-manual-wiring-armbian-instructions}

Télécharger le code de câblage de [Câblage-armbien](https://github.com/ArmSoM/wiring-armbian).

- Essaie la sortie de la `gpio readall` commande comme indiqué ci-dessous:

<details>
<summary>Sortie historique (autre carte; pas cette carte)</summary>

Retenu pour référence historique. Utilisez la table 40Pin ci-dessus pour le câblage. Confirmez les indices wPi avec un outil qui supporte cette carte.

:::note
 La sortie Sige7 historique de WiringOP, et non une référence de câblage pour les cartes actuelles, est la suivante. Son ancienne cartographie pour les pins 13/15 diffère du schéma V1.1: 13=GPIO3_C0 (112), 15=GPIO3_B7 (111). Suivez la définition de la broche de produit et vérifiez la cartographie de carte WiringOP installée. Ne pas réutiliser ces numéros d'exemple sur d'autres modèles Sige. 
:::

```
 +------+-----+----------+--------+---+  ArmSoM-Sige7(BPI-M7) +---+--------+----------+-----+------+  
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |  
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+  
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |  
 |  139 |   0 |    SDA.7 |     IN | 1 |  3 || 4  |   |        | 5V       |     |      |  
 |  138 |   1 |    SCL.7 |     IN | 1 |  5 || 6  |   |        | GND      |     |      |  
 |  115 |   2 |    PWM15 |    OUT | 0 |  7 || 8  | 1 | ALT10  | GPIO0_B5 | 3   | 13   |  
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | GPIO0_B6 | 4   | 14   |  
 |  113 |   5 | GPIO3_C1 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO3_B5 | 6   | 109  |  
 |  111 |   7 | GPIO3_B7 |     IN | 0 | 13 || 14 |   |        | GND      |     |      |  
 |  112 |   8 | GPIO3_C0 |     IN | 0 | 15 || 16 | 0 | IN     | GPIO3_A4 | 9   | 100  |  
 |      |     |     3.3V |        |   | 17 || 18 | 1 | IN     | GPIO4_C4 | 10  | 148  |  
 |   42 |  11 | SPI0_TXD |     IN | 1 | 19 || 20 |   |        | GND      |     |      |  
 |   41 |  12 | SPI0_RXD |     IN | 1 | 21 || 22 |   |        | SARADC_IN4 |     |      |  
 |   43 |  14 | SPI0_CLK |     IN | 1 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 44   |  
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 45   |  
 |  150 |  17 | GPIO4_C6 |     IN | 1 | 27 || 28 | 0 | OUT    | GPIO4_C5 | 18  | 149  |  
 |   63 |  19 | GPIO1_D7 |     IN | 1 | 29 || 30 |   |        | GND      |     |      |  
 |   47 |  20 | GPIO1_B7 |     IN | 1 | 31 || 32 | 0 | IN     | GPIO3_C2 | 21  | 114  |  
 |  103 |  22 | GPIO3_A7 |     IN | 1 | 33 || 34 |   |        | GND      |     |      |  
 |  110 |  23 | GPIO3_B6 |     IN | 0 | 35 || 36 | 0 | IN     | GPIO3_B1 | 24  | 105  |  
 |    0 |  25 | GPIO0_A0 |     IN | 1 | 37 || 38 | 0 | IN     | GPIO3_B2 | 26  | 106  |  
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | GPIO3_B3 | 27  | 107  |  
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+  
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |  
 +------+-----+----------+--------+---+  ArmSoM-Sige7(BPI-M7) +---+--------+----------+-----+------+  
```

</details>

- Réglez la broche GPIO en mode sortie. Le troisième paramètre nécessite le numéro wPi correspondant à la broche.

```
root@armsom-sige7:~/wiring-armbian# gpio mode 2 out
```

- Définissez la broche GPIO pour obtenir un niveau bas. Après réglage, vous pouvez mesurer la tension sur la broche avec un multimètre; si elle lit 0V, le niveau bas est réglé avec succès.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 0
```

- Réglez la broche GPIO pour obtenir un niveau élevé. Après le réglage, vous pouvez mesurer la tension sur la broche avec un multimètre; si elle lit 3.3V, le niveau élevé est réglé avec succès.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 1
```

- La méthode de configuration pour les autres broches est similaire ; il suffit de changer le numéro wPi en numéro correspondant de la broche.

#### RGB LED {#sige-manual-rgb-led}

Sige dispose de deux LEDs indicateurs d'utilisateur: une LED verte et une LED rouge. 

- LED verte de l'utilisateur  
  Indique constamment l'exécution du noyau par défaut.   

- Utilisateur Red LED Off par défaut, peut être contrôlé par l'utilisateur.  

Les utilisateurs peuvent contrôler avec des commandes :   

```  
armsom@armsom-sige:/# sudo su  
armsom@armsom-sige:/# echo timer > /sys/class/leds/red/trigger  
armsom@armsom-sige:/# echo activity > /sys/class/leds/red/trigger
```

#### RTC {#sige-manual-rtc}

- Le sige est composé d'un **hymne8563** Une puce du CCF.  
- D'abord, insérez la batterie RTC en utilisant l'en-tête 2-pin pour alimenter le circuit d'alimentation du circuit d'alimentation.
- Notez que nous devons garder la batterie du RTC dans le connecteur du RTC et confirmer le dispositif rtc hym8563 qui a été créé. 

```bash 
armsom@armsom-sige:/# dmesg | grep rtc  
[ 6.407133] rtc-hym8563 6-0051: rtc information is valid  
[ 6.412731] rtc-hym8563 6-0051: registered as rtc0  
[ 6.413779] rtc-hym8563 6-0051: setting system clock to 2022-06-22T01:22:26 UTC (1655860946)  
```

- Trouvez rtc0, puis utilisez les commandes suivantes pour définir l'heure du système et synchroniser vers rtc0 :  

```bash
armsom@armsom-sige7:/# hwclock -r  
2023-11-03 10:32:40.461910+00:00  
armsom@armsom-sige7:/# date  
Fri 3rd Nov 10:33:12 UTC 2023
armsom@armsom-sige7:/# hwclock -w  
armsom@armsom-sige7:/# hwclock -r  
armsom@armsom-sige7:/# poweroff  
```

- Éteignez la batterie RTC pendant les minutes 10+, insérez la batterie à nouveau et démarrez Sige7, et vérifiez si RTC est synchronisé avec l'horloge système:   

```bash
armsom@armsom-sige7:/# hwclock -r  
2023-11-03 10:35:40.461910+00:00  
armsom@armsom-sige7:/# date
Fri 3rd Nov 10:36:01 UTC 2023
```

#### MIPI CSI {#sige-manual-mipi-csi}
##### Utilisation de ArmSoM Camera-Module1 {#sige-manual-using-armsom-camera-module1}

La caméra utilise la [appareil photo-module1](./armsom-camera-module1)- Oui. Après avoir connecté et alimenté le module de la caméra, vous pouvez voir le journal de démarrage.

```bash
root@armsom-sige7:/# dmesg | grep ov13850
[    2.302905] ov13850 5-0010: driver version: 00.01.05
[    2.302944] ov13850 5-0010: Failed to get power-gpios, maybe no use
[    2.303067] ov13850 5-0010: supply avdd not found, using dummy regulator
[    2.303153] ov13850 5-0010: supply dovdd not found, using dummy regulator
[    2.303186] ov13850 5-0010: supply dvdd not found, using dummy regulator
[    2.303213] ov13850 5-0010: could not get default pinstate
[    2.303220] ov13850 5-0010: could not get sleep pinstate
[    2.308532] ov13850 5-0010: Detected OV00d850 sensor, REVISION 0xb2
[    2.332058] ov13850 5-0010: Consider updating driver ov13850 to match on endpoints
[    2.332084] rockchip-csi2-dphy csi2-dphy0: dphy0 matches m00_b_ov13850 5-0010:bus type 5
```

##### Capturer des images en utilisant `v4l2-ctl` {#sige-manual-capture-images-using-v4l2-ctl}

```bash
# MIPI-CSI1
v4l2-ctl -d /dev/video31 --set-selection=target=crop,top=0,left=0,width=2112,height=1568 --set-fmt-video=width=2112,height=1568,pixelformat=NV12 --stream-mmap=3 --stream-to=/nv12.bin --stream-count=1 --stream-poll
# MIPI-CSI0
v4l2-ctl -d /dev/video22 --set-selection=target=crop,top=0,left=0,width=2112,height=1568 --set-fmt-video=width=2112,height=1568,pixelformat=NV12 --stream-mmap=3 --stream-to=/nv12.bin --stream-count=1 --stream-poll
```

##### Enregistrez la vidéo en utilisant `gst-launch-1.0` {#sige-manual-record-video-using-gst-launch-10}

```bash
# MIPI-CSI1
gst-launch-1.0 v4l2src device=/dev/video31 ! video/x-raw,format=NV12,width=2112,height=1568, framerate=30/1 ! xvimagesink
# MIPI-CSI0
gst-launch-1.0 v4l2src device=/dev/video22 ! video/x-raw,format=NV12,width=2112,height=1568, framerate=30/1 ! xvimagesink
gst-launch-1.0 v4l2src device=/dev/video0 ! video/x-raw,format=NV12,width=2112,height=1568, framerate=30/1 ! xvimagesink
```

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>


[ArmSoM Caméra-Module1](./armsom-camera-module1)
 
#### MIPI DSI {#sige-manual-mipi-dsi}

Le ArmSoM-Sige7/5/3 prend en charge une résolution maximale jusqu'à 4K@60Hz.

1. Connectez les câbles comme indiqué dans l'image ci-dessous.

![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)

<div className="armsom-image-caption">Sige7-affichage-10-hd</div>


2. Configuration de l'écran LCD 10.1-inch MIPI

- Par défaut, l'image Linux n'a pas la configuration de l'écran LCD MIPI activée. Pour utiliser l'écran LCD MIPI, vous devez l'activer manuellement.

- Utiliser `nano` pour ouvrir la `/boot/armbianEnv.txt` fichier & #160;:

```bash
sudo nano /boot/armbianEnv.txt
```

- Dans ce fichier, trouvez ou ajoutez le mot-clé "overlays".

```bash
// Choose according to your product
overlays=armsom-sige7-display-10hd // Sige7
overlays=armsom-sige5-display-10hd // Sige5
overlays=armsom-sige3-display-10hd // Sige3
```

Clés raccourcies : Ctrl + S pour enregistrer Ctrl + X pour sortir

Après l'édition, redémarrez le périphérique pour appliquer les paramètres de Overlays et prendre en charge l'affichage 10 HD.

<span id="sige-manual-doc-section-4" className="armsom-section-anchor" />

### CPU/GPU/NPU/DDR {#sige-manual-cpugpunpuddr}

L'exemple suivant utilise Sige7 pour illustrer comment définir les modes de fréquence et de performance fixes pour CPU, GPU, NPU et DDR.

#### Paramètres de fréquence fixes {#sige-manual-fixed-frequency-settings}
##### CPU Fréquence fixe {#sige-manual-cpu-fixed-frequency}
Le processeur ArmSoM-Sige7 est composé de noyaux 4 A55 et 4 A76, gérés en trois groupes distincts. Les nœuds sont les suivants:

```
/sys/devices/system/cpu/cpufreq/policy0: (corresponding to 4 A55: CPU0-3)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

/sys/devices/system/cpu/cpufreq/policy4: (corresponding to 2 A76: CPU4-5)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

/sys/devices/system/cpu/cpufreq/policy6: (corresponding to 2 A76: CPU6-7)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

root@armsom-sige7:/ # cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies // Get current supported CPU frequencies
408000 600000 816000 1008000 1200000 1416000 1608000 1800000 2016000 2208000 2400000 
root@armsom-sige7:/ # cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors // Get CPU operating modes
conservative ondemand userspace powersave performance schedutil 
```

La valeur par défaut est le mode de calibrage automatique de fréquence : scheduil (pour restaurer, régler ce mode).

###### Configuration manuelle de fréquence fixe {#sige-manual-manual-fixed-frequency-settings}
```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo userspace > /sys/devices/system/cpu/cpufreq/policy6/scaling_governor // Manual fixed frequency mode: userspace
root@armsom-sige7:/ # echo 2016000 > /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed // Set frequency to 2016000
root@armsom-sige7:/ # cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq // Verify if set successfully
2016000
```
Les deux autres groupes CPU peuvent être définis de la même façon en utilisant les nœuds correspondants.

##### GPU Fréquence fixe {#sige-manual-gpu-fixed-frequency}
###### Piste du nœud GPU {#sige-manual-gpu-node-path}
```
root@armsom-sige7:/ # ls /sys/class/devfreq/fb000000.gpu/    
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
root@armsom-sige7:/ # cat /sys/class/devfreq/fb000000.gpu/available_frequencies  // Get supported GPU frequencies
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000 200000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fb000000.gpu/available_governors // Get GPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
La valeur par défaut est le mode de calibrage automatique de fréquence : simple_ondemand (pour restaurer, régler ce mode).

###### Configuration manuelle de fréquence fixe {#sige-manual-manual-fixed-frequency-settings-1}
```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo userspace > /sys/class/devfreq/fb000000.gpu/governor // Manual fixed frequency mode: userspace
root@armsom-sige7:/ # echo 1000000000 > /sys/class/devfreq/fb000000.gpu/userspace/set_freq // Set frequency to 1000000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fb000000.gpu/cur_freq  // Verify if set successfully
1000000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fb000000.gpu/load   // Check GPU load
28@300000000Hz
```

##### DDR Fréquence fixe {#sige-manual-ddr-fixed-frequency}
###### Voie de nœuds de DDR {#sige-manual-ddr-node-path}
```
root@armsom-sige7:/ # ls /sys/class/devfreq/dmc/  
available_frequencies  cur_freq  downdifferential  load      min_freq  polling_interval  subsystem      target_freq  trans_stat  upthreshold
available_governors    device    governor          max_freq  name      power             system_status  timer        uevent
root@armsom-sige7:/ # cat /sys/class/devfreq/dmc/available_frequencies // Get supported DDR frequencies
528000000 1068000000 1560000000 2112000000
root@armsom-sige7:/ # cat /sys/class/devfreq/dmc/available_governors // Get DDR operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
La valeur par défaut est le mode de calibrage automatique de fréquence : dmc_ondemand (pour restaurer, régler ce mode).

###### Configuration manuelle de fréquence fixe {#sige-manual-manual-fixed-frequency-settings-2}
```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo userspace > /sys/class/devfreq/dmc/governor // Manual fixed frequency mode: userspace
root@armsom-sige7:/ # echo 2112000000 > /sys/class/devfreq/dmc/userspace/set_freq  // Set frequency to 2112000000
root@armsom-sige7:/ # cat /sys/class/devfreq/dmc/cur_freq   // Verify if set successfully
2112000000
root@armsom-sige7:/ # cat /sys/class/devfreq/dmc/load  // Check DDR load
7@528000000Hz
```

##### Fréquence NPU fixe {#sige-manual-npu-fixed-frequency}
###### Piste du nœud NPU {#sige-manual-npu-node-path}
```
root@armsom-sige7:/ # ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat  userspace
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
root@armsom-sige7:/ # cat /sys/class/devfreq/fdab0000.npu/available_frequencies     // Get supported NPU frequencies       
200000000 300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fdab0000.npu/available_governors // Get NPU operating modes 
dmc_ondemand userspace powersave performance simple_ondemand
```
La valeur par défaut est le mode de calibrage automatique de fréquence : simple_ondemand (pour restaurer, régler ce mode).

###### Configuration manuelle de fréquence fixe {#sige-manual-manual-fixed-frequency-settings-3}
```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo userspace > /sys/class/devfreq/fdab0000.npu/governor // Manual fixed frequency mode: userspace
root@armsom-sige7:/ # echo 1000000000 > /sys/class/devfreq/fdab0000.npu/userspace/set_freq // Set frequency to 1000000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fdab0000.npu/cur_freq  // Verify if set successfully
1000000000
root@armsom-sige7:/ # cat /sys/kernel/debug/rknpu/load // Check NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

#### Modes de performance {#sige-manual-performance-modes}

```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo performance > /sys/devices/system/cpu/cpufreq/policy6/scaling_governor
root@armsom-sige7:/ # echo performance > /sys/class/devfreq/fb000000.gpu/governor
root@armsom-sige7:/ # echo performance > /sys/class/devfreq/dmc/governor
root@armsom-sige7:/ # echo performance > /sys/class/devfreq/fdab0000.npu/governor
```

<!-- SIGE_MANUAL_END -->
