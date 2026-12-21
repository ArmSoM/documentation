---
title: "ArmSoM Sige6 Exclusivité Allwinner A733 Documentation informatique à un seul service"
description: "ArmSoM-Sige6 est propulsé par le processeur Allwinner A733 octa-core, avec une architecture haute performance avec un bras double Cortex-A76 et un bras hexa-core Cortex-A55. Construit sur un procédé 12nm avec une fréquence de pointe de 2.0GHz, il intègre un processeur NPU 3 TOPS et un processeur BXM-4-64 MC1 GPU offrant de puissantes capacités de traitement d'IA et multimédia."
keywords: [ArmSoM, armsom-sige6, maker kit, allwinner, A733 Product Introduction]
sidebar_label: "Sige6"
sidebar_position: 2
slug: /armsom-sige6
image: /img/sige/sige6-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';


import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige6" className="armsom-section-anchor" />

<ProductIntro model="sige6" title="Introduction du produit: Sige6" />

Processeur Allwinner A733 à huit cœurs · 3 TOPS NPU · Imagination BXM-4-64 MC1 GPU

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Présentation {#introduction}

Le **ArmSoM-Sige6** est alimenté par le **Allwinner A733** processeur octa-core, avec une architecture haute performance avec un **Cortex-A76 du bras double-cœur** et a **hexa-core bras Cortex-A55** (configuration de grande taille). Construit sur une **Processus 12nm** avec une fréquence de pointe de **2.0GHz**, il intègre une **NPU 3 TOPS** et une **Imagination BXM-4-64 MC1 GPU** fournir des capacités de traitement robustes en matière d'IA et multimédia. 

Il est idéal pour les PC ARM, l'informatique de bord, les serveurs cloud, l'intelligence artificielle, l'informatique de cloud, VR/AR, blockchain et les applications NVR intelligentes.

![ArmSoM-sige6](/img/sige/sige6-bananer.jpg)

<div className="armsom-image-caption">ArmSoM-sige6</div>


### Caractéristiques principales {#key-specifications}

- **SoC**: Allwinner A733-HN3
- **CPU**: Cortex-A76 double cœur @ 2.0GHz + hexacore Cortex-A55 @ 1.8GHz (processus 12nm)
- **GPU**: Imagination BXM-4-64 MC1 ; prend en charge OpenGL ES 3.2, Vulkan 1.3 et OpenCL 3.0
- **NPU**: Moteur d'accélération de 3 TOPS AI
- **VPU / Codec**:
  - **Décodage du matériel**: H.265/VP9/AVS2 jusqu'à 4K@60fps, H.264 jusqu'à 4K@30fps
  - **Encodage du matériel**: H.264/H.265 jusqu'à 4K@30fps
- **RAM**: 2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 (supports jusqu'à 16GB)
- **Flash**: 32GB/64GB/128GB eMMC, réserve SPI flash (assemblage dépend de la variante achetée)
- **WIFI/BT**: Wi-Fi embarqué 6 + BT 5.4
- **Tension de fonctionnement**: 5V (±5% de tolérance à la tension)
- **Température de fonctionnement**: -25℃ ~ 115℃
- **Systèmes d'exploitation**:
  - **Appui public**: Debian Linux, Android 13
  - **Soutien de tiers**: Armbian
- **PCB**: Conception de PCB à couche 8 à trous
- **Poids**: 47.2g
- **Dimensions**: 89mm x 56mm x 21.6mm

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Matériel {#hardware}

### Interface matérielle {#hardware-interface}

![ArmSoM-Sige6 front & back](/img/sige/armsom-sige6-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige6 avant &amp; arrière</div>


### Spécifications matérielles {#hardware-spec}
<details>
<summary>
Spécifications matérielles Sige6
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
<th>SoC</th>
<th><li>Allwinner A733</li></th>
</tr>
<tr>
<th>CPU</th>
<th><li>Dual-core Cortex-A76 @ 2.0GHz + hexa-core Cortex-A55 @ 1.8GHz; 12nm Process</li></th>
</tr>
<tr>
<th>GPU</th>
<th><li>Imagination BXM-4-64 MC1; prend en charge OpenGL ES 3.2, Vulkan 1.3, OpenCL 3.0</li></th>
</tr>
<tr>
<th>NPU</th>
<th><li> Moteur d'accélération d'IA 3 TOPS</li></th>
</tr>
<tr>
<th>VPU/Codec</th>
<th><li>Décodage du matériel: H.265/VP9/AVS2 4K@60fps, H.264 4K@30fps</li><li>Encodage matériel: H.264/H.265 4K@30fps</li></th>
</tr>
<tr >
<th>RAM</th>
<th><li>2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 (jusqu'à la configurable 16GB)</li></th>
</tr>
<tr >
<th>Flash</th>
<th><li>32GB/64GB/128GB eMMC</li>SPI Flash: 64Mb, 128Mb, 256Mb (facultatif)<li>Prise en charge de l'extension de carte microSD</li><li>M.2 M-KEY Douille: PCIe 3.0 NVMe SSD</li></th>
</tr>
<tr>
<th>PCIe</th> 
<th><li>1x M.2 Clé M Fente (PCIe 3.0 2-lanes), prend en charge l'extension SSD: Types 2280/2260/2242/2230</li></th>
</tr>
<tr>
<th>Réseautage</th>
<th><li>Port Ethernet 1x Gigabit (supporte PoE; nécessite une HAT PoE externe)</li><li>Wi-Fi 6, BT 5, Connecteur d'antenne externe</li></th>
</tr>
<tr>
<th>Sortie vidéo</th>
<th><li>1x HDMI 2.0 OUT, supporte 4K@60fps</li><li>1x 4-lane MIPI DSI</li></th>
</tr>
<tr>
<th>Entrée vidéo</th>
<th><li>1x 4-lane et 1×2-lane MIPI CSI, jusqu'à 2.0Gbps par voie</li></th>
</tr>
<tr>
<th>Audio</th>
<th><li>1x Sortie audio HP-OUT</li><li>Jack audio 1x</li></th>
</tr>
<tr>
<th>Ports USB</th>
<th><li>1x USB 3.1, jusqu'à la vitesse de données 5Gbps</li><li>1 x USB Type C (OTG/puissance)</li><li>1x USB 2.0, prend en charge les modes à grande vitesse (480Mbps), à pleine vitesse (12Mbps) et à basse vitesse (1.5Mbps)</li></th>
</tr>
<tr>
<th>En-tête 40-PIN</th>
<th><li>Supporte GPIO / UART / SPI / I2C / PWM / 5V Puissance / 3.3V Puissance</li></th>
</tr>
<tr>
<th>Autres</th>
<th><li>Port de débogage en série 1x 3-pin</li><li>En-tête du ventilateur 1x 5V</li><li>Connecteur d'entrée de batterie 1x (pour alimenter la puce RTC de faible puissance, LK8563S)</li><li>LEDs 2x: La LED verte clignote lorsque le système fonctionne normalement; la LED rouge est contrôlable par l'utilisateur</li></th>
</tr>
<tr>
<th>Alimentation électrique</th>
<th><li>Prise en charge de l'alimentation 5V via USB Type-C</li><li>Supporte l'alimentation électrique du PoE (exige un PoE HAT externe)</li><li>Prise en charge de l'alimentation 5V via les broches GPIO (en-tête 40-pin: Pin 2 et 4)</li></th>
</tr>
<tr>
<th>Boutons</th>
<th><li>Bouton 1x PWRON (supporte le réveil du sommeil)</li><li>bouton de réinitialisation 1x (supporte le redémarrage du système)</li><li>bouton de démarrage 1x (supporte l'entrée en mode démarrage/flash)</li></th>
</tr>
<tr>
<th>Système</th>
<th><li>Support Allwinner officiel: Android 12.0, Debian 11, Buildroot</li><li>Support tiers: Armbian, Ubuntu 20.04, Ubuntu 22.04, Kylin OS</li></th>
</tr>
<tr>
<th>Dimensions</th>
<th><li>89mm x 56mm x 21.6mm</li></th>
</tr>
<tr>
<th>Température de fonctionnement</th>
<th><li>-25°C ~ 115°C</li></th>
</tr>
</tbody>
</table>
</details>

<details>
   <summary>
    Tableau de comparaison des ordinateurs de bord simples (SBC) basés sur le SOC A733
    </summary>

| Catégorie | ArmSoM-Sige6 | Orange Pi 4 Pro | Radxa Cubie A7A |
| :--- | :--- | :--- | :--- |
| **SoC** | Allwinner A733 | Allwinner A733 | Allwinner A733 |
| **Architecture du processeur** | Dual-core Cortex-A76@2.0GHz + hexacore Cortex-A55@1.8GHz | Dual-core Cortex-A76@2.0GHz + hexacore Cortex-A55@1.8GHz | Dual-core Cortex-A76@2.0GHz + hexacore Cortex-A55@1.8GHz |
| **GPU / NPU** | BXM-4-64 / 3 TOPS | BXM-4-64 / 3 TOPS | BXM-4-64 / 3 TOPS |
| **RAM (LPDDR5)** | 2GB/4GB/6GB/8GB/12GB/16GB (jusqu'à 16GB) | Jusqu'à 16GB pris en charge | 2GB / 4GB / 6GB / 8GB / 12GB / 16GB |
| **Stockage (eMMC)** | 16GB/32GB/64GB/128GB optionnel | 16GB/32GB/64GB/128GB optionnel | 16GB/32GB/64GB/128GB optionnel |
| **Flash embarqué (SPI)** | 64Mb, 128Mb, 256Mb en option | 128Mb (par défaut) / 256Mb optionnel | 8MB SPI NOR Flash |
| **Haute vitesse M.2** | **1x M.2 Clé M (PCIe 3.0 2-lanes)** | **1x M.2 Clé M (PCIe 3.0 2-lanes)** | 1x M.2 Clé M (PCIe 3.0 1-lane) |
| **Ethernet** | 1x Gigabit (PoE pris en charge par HAT externe) | 1x Gigabit (PoE pris en charge par HAT externe) | 1x Gigabit (PoE pris en charge par HAT externe) |
| **Sans fil** | Wi-Fi 6, BT 5.0 (antenne extérieure) | Wi-Fi 6 + BT 5.4 (antenne extérieure) | Wi-Fi 6, BT 5.4 (antenne extérieure) |
| **Sortie vidéo** | HDMI 2.0 (4K@60fps) | HDMI 2.0 (4K@60fps) | HDMI 2.0 (4K@60fps) |
| **MIPI DSI** | 1x 4-lane MIPI DSI | 1x 4-lane MIPI DSI | 1x 4-lane MIPI DSI |
| **Caméra (CSI)** | **1x 2-lane + 1x 4-lane MIPI CSI** | **1x 2-lane + 1x 4-lane MIPI CSI** | 1x 4-lane ou 2x 2-lane MIPI CSI |
| **Interfaces USB** | 1x USB 3.1, 1x USB 2.0, 1x Type-C OTG | 1x USB 3.0, 3x USB 2.0 | 1x USB 3.1, 3x USB 2.0, 1x Type-C OTG |
| **Audio** | Jack audio + HP-OUT | Audio Jack | Jack audio (Stereo) |
| **Expansion** | En-tête standard 40-Pin | En-tête standard 40-Pin | En-tête standard 40-Pin |
| **Puissance** | USB Type-C 5V / PoE / GPIO 5V | USB Type-C 5V / PoE / GPIO 5V | USB Type-C 5V / PoE / GPIO 5V |
| **Dimensions** | 89mm * 56mm | 89mm * 56mm | 89mm * 56mm |
| **Soutien OS** | Debian, Android 13 | Ubuntu, Debian, Android 13 | Debian, Android 13 |
</details>

### Allwinner a733 Diagramme {#allwinner-a733-diagram}
<details>
    <summary>
      Allwinner a733 Diagramme
    </summary>
        <img
  src="/img/sige/a733-block-diagram.png"
  alt="a733 block diagram"
  className="session-details-live-video"/>
</details>

### Définitions des épingles de matériel {#hardware-pin-definitions}

<details id="board-40pin">
    <summary>
        En-tête 40-PIN
    </summary>
   


![ArmSoM SIGE6 40Pin](/img/board-pinouts/sige6-40pin.svg)

[Ouvrir le picotement complet](/img/board-pinouts/sige6-40pin.svg)

Cocher le schéma V1.0. Les chiffres du diagramme sont des broches physiques. NC signifie non connecté; DNP signifie non peuplé. Les fonctions alternatives nécessitent une configuration du système correspondante; les anciens numéros GPIO ne sont pas des offsets de ligne Linux gpiochip.

<div className='gpio_style'>

| Numéro GPIO (légère) | Fonction | Pin physique | Pin physique | Fonction | Numéro GPIO (légère) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| — | PJ25 / PWM1-7 / UART4-RX / TWI4-SDA / SPI3-MOSI | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| — | PJ24 / PWM1-6 / UART4-TX / TWI4-SCK / SPI3-CLK | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| — | PL4 / S-TWI2-SCK / S-PWM0-2 | <div className='green'>7</div> | <div className='green'>8</div> | PL2 / S-UART1-TX / S-UART0-TX / S-TWI1-SDA / S-PWM0-0 | — |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | PL3 / S-UART1-RX / S-UART0-RX / S-TWI1-SCK / S-IR-RX / S-PWM0-1 | — |
| — | PL5 / S-TWI2-SDA / S-SPI0-CLK / S-PWM0-3 | <div className='green'>11</div> | <div className='green'>12</div> | PK0 / UART6-DCD / I2S4-BCLK | — |
| — | PL6 / S-UART0-TX / S-SPI0-MOSI / S-IR-RX / S-PWM0-4 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| — | PL7 / S-UART0-RX / S-SPI0-MISO / S-PWM0-5 | <div className='green'>15</div> | <div className='green'>16</div> | PB0 / UART2-TX / UART0-TX / SPI2-CS0 | — |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | PB1 / UART2-RX / UART0-RX / SPI2-CLK | — |
| — | PD12 / SPI1-MOSI | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| — | PD13 / SPI1-MISO | <div className='green'>21</div> | <div className='green'>22</div> | PK6 / TWI2-SCK / UART4-TX / UART2-RTS / SPI3-MOSI | — |
| — | PD11 / SPI1-CLK | <div className='green'>23</div> | <div className='green'>24</div> | PD10 / SPI1-CS0 / PWM1-0 | — |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | PD15 / SPI1-CS1 / UART3-CTS | — |
| — | PJ27 / PWM1-9 / UART4-CTS / UART2-RX / TWI5-SDA | <div className='green'>27</div> | <div className='green'>28</div> | PJ26 / PWM1-8 / UART4-RTS / UART2-TX / TWI5-SCK / SPI3-MISO | — |
| — | PL10 / S-UART0-TX / S-TWI2-SCK / S-UART1-TX / S-PWM0-8 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| — | PK1 / UART6-DSR / I2S4-MCLK / TWI1-SCK | <div className='green'>31</div> | <div className='green'>32</div> | PL9 / S-TWI1-SDA / S-UART1-RX / S-TWI0-SDA / S-TWI2-SDA / S-PWM0-7 | — |
| — | PL8 / S-TWI1-SCK / S-UART1-TX / S-TWI0-SCK / S-TWI2-SCK / S-PWM0-6 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| — | PK2 / UART6-DTR / I2S4-LRCK / HDMI-SDA / TWI5-SDA | <div className='green'>35</div> | <div className='green'>36</div> | PD14 / LCD0-D20 / SPI1-OLD / UART3-RTS | — |
| — | PK5 / PWM1-8 / PWM1-9 / SPI3-CLK | <div className='green'>37</div> | <div className='green'>38</div> | PK4 / I2S4-DOUT0 / I2S4-DIN1 | — |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | PK3 / UART6-RI / I2S4-DIN0 / I2S4-DOUT1 / TWI5-SCK | — |

</div>
</details>

Les directions sont relatives à la carte/SoC: I = entrée, O = sortie, P = puissance. Données/heure CSI entrer dans la carte; MCLK, PDN et RST sont entraînés par la carte.

<details>
    <summary>
      MIPI CSI0
    </summary>
Connecteur FPC 0.5mm (J12)

| Épingle | Signal | Type | Descriptif |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | Sol |
| **3** | MCSIC-D0N | I | Voie de données MIPI 0 (négative) |
| **5** | MCSIC-D0P | I | Voie de données MIPI 0 (positif) |
| **7** | GND | P | Sol |
| **9** | MCSIC-D1N | I | Voie de données MIPI 1 (négative) |
| **11** | MCSIC-D1P | I | Voie de données MIPI 1 (positif) |
| **13** | GND | P | Sol |
| **15** | MCSIC-CKN | I | MIPI voie d'horloge (négative) |
| **17** | MCSIC-CKP | I | MIPI voie d'horloge (positif) |
| **19** | GND | P | Sol |
| **21** | MCSI-PDN-R2 | O | Commande de la caméra (Power Down) |
| **23** | MCSI-MCLK-2 | O | Caméra horloge maître (Maître Horloge) |
| **25** | TWI4-SCK | I/O | Horloge de configuration I2C (SCL) |
| **27** | TWI4-SDA | I/O | Données de configuration I2C (SDA) |
| **29** | VCC33-LCD | P | Alimentation de la caméra 3.3V |
</details>

<details>
    <summary>
      MIPI CSI1
    </summary>
Connecteur FPC 0.5mm (J13)

| Épingle | Signal | Type | Descriptif |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | Sol |
| **2** | MCSIB-D3N | I | Voie de données MIPI 3 (négative) |
| **3** | MCSIB-D3P | I | Voie de données MIPI 3 (positif) |
| **4** | GND | P | Sol |
| **5** | MCSIB-D2N | I | Voie de données MIPI 2 (négative) |
| **6** | MCSIB-D2P | I | Voie de données MIPI 2 (positif) |
| **7** | GND | P | Sol |
| **8** | NC | - | Non connecté (pas de connexion) |
| **9** | NC | - | Non connecté (pas de connexion) |
| **10** | GND | P | Sol |
| **11** | MCSIB-D1N | I | Voie de données MIPI 1 (négative) |
| **12** | MCSIB-D1P | I | Voie de données MIPI 1 (positif) |
| **13** | GND | P | Sol |
| **14** | MCSIB-D0N | I | Voie de données MIPI 0 (négative) |
| **15** | MCSIB-D0P | I | Voie de données MIPI 0 (positif) |
| **16** | GND | P | Sol |
| **17** | MCSIB-CKN | I | MIPI voie d'horloge (négative) |
| **18** | MCSIB-CKP | I | MIPI voie d'horloge (positif) |
| **19** | GND | P | Sol |
| **20** | MCSI-MCLK | O | Horloge de commande de caméra (série 22ш R147) |
| **21** | NC | - | Non connecté (pas de connexion) |
| **22** | NC | - | Non connecté (pas de connexion) |
| **23** | MCSI-PDN-R | O | Régulation de l'alimentation de la caméra (Power Down) |
| **24** | TWI3-SCK | I/O | Horloge de configuration I2C (série 22 ↓ R151) |
| **25** | TWI3-SDA | I/O | Données de configuration I2C (série 22 ↓ R148) |
| **26** | NC | - | Non connecté (pas de connexion) |
| **27** | MCSI-RST-R | O | Réinitialisation du matériel de l'appareil photo (Réinitialisation) |
| **28** | NC | - | Non connecté (pas de connexion) |
| **29** | NC | - | Non connecté (pas de connexion) |
| **30** | GND | P | Sol |
| **31** | PS (puissance) | P | Alimentation de la caméra (avec condensateurs filtrants) |
| **32** | GND | P | Sol |
| **33** | GND | P | Sol |

</details>

<details>
    <summary>
      MIPI DSI
    </summary>
Connecteur FPC 0.5mm (J15)

| Épingle | Signal | Type | Descriptif |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | Sol |
| **2** | MIPI-DSI0-DN0 | O | Voie de données DSI 0 (négative) |
| **3** | MIPI-DSI0-DP0 | O | Voie de données DSI 0 (positif) |
| **4** | GND | P | Sol |
| **5** | MIPI-DSI0-DN1 | O | Voie de données DSI 1 (négative) |
| **6** | MIPI-DSI0-DP1 | O | Voie de données DSI 1 (positif) |
| **7** | GND | P | Sol |
| **8** | MIPI-DSI0-CKN | O | Voie d'horloge DSI (négative) |
| **9** | MIPI-DSI0-CKP | O | Voie de l'horloge DSI (positif) |
| **10** | GND | P | Sol |
| **11** | MIPI-DSI0-DN2 | O | Voie de données DSI 2 (négative) |
| **12** | MIPI-DSI0-DP2 | O | Voie de données DSI 2 (positif) |
| **13** | GND | P | Sol |
| **14** | MIPI-DSI0-DN3 | O | Voie de données DSI 3 (négative) |
| **15** | MIPI-DSI0-DP3 | O | Voie de données DSI 3 (positif) |
| **16** | GND | P | Sol |
| **17** | LCD-PWM | O | Contrôle de luminosité du rétroéclairage (PWM) |
| **18** | BL-PWR-EN | O | Puissance du rétroéclairage activée |
| **19** | LcD-3V3 | P | 3.3V alimentation logique (maximum 300mA) |
| **20** | LCD-RST | O | Réinitialisation du matériel d'affichage |
| **21** | GPADC5 | I | Entrée de signal analogique (série 22ш R270) |
| **22** | LCD-PWR-EN | O | Puissance d'affichage activée |
| **23** | TWI2-SCK | I/O | Horloge I2C (configuration de la touche ou du panneau) |
| **24** | TWI2-SDA | I/O | Données I2C (configuration de la touche ou du panneau) |
| **25** | TP-INT | I | Touchez l'interruption |
| **26** | TP-RST | O | Toucher la réinitialisation du matériel |
| **27** | GND | P | Sol |
| **28** | LCD-5V | P | Alimentation en 5V (driver de rétroéclairage ou d'affichage) |
| **29** | LCD-5V | P | Alimentation en 5V (driver de rétroéclairage ou d'affichage) |
| **30** | GND | P | Sol |

</details>

<details>
    <summary>
        Débogues
    </summary>
Connecteur 2.54(J17)

|Épingle |Attribution |   Descriptif |
 :--------: | :---------: | :--------: |
|1    | GND  | GND          |
|2    | CPUX-RX | UART recevoir |
|3    | CPUX-TX | Transmission de UART |
</details>

<details>
    <summary>
        FAN
    </summary>
Connecteur 0.8mm(J19)

|Épingle |Attribution |   Descriptif |
 :--------: | :---------: | :--------: |
|1    | VCC_5V0 | Puissance output 5V |
|2 | FAN retour commuté | Retour bas côté avec interrupteur PWM; connectez ici le plomb négatif du ventilateur, pas une sortie logique PWM |
</details>

<details>
    <summary>
        HPOUT
    </summary>

Connecteur 0.8mm(J10)

|Épingle        | Attribution  | Descriptif|
 :--------: | :---------: | :--------: |
|1          | SPKR1+         | Sortie du haut-parleur (positif)     |
|2          | SPKR1-         | Sortie du haut-parleur (négatif)      |
</details>

<details>
    <summary>
        VRTC
    </summary>
[Connecteur 0.8mm](https://item.taobao.com/item.htm?id=742624228081)(J16)

|Épingle        | Attribution  | Descriptif|
 :--------: | :---------: | :--------: |
|1          | +         | Positif  |
|2          | -         | Négatif  |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ressources {#resources}

### Code source {#source-code}
<div class="cards">
<a href="https://cnb.cool/armsom-2025/T527_AIOT_V1.4.8" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Allwinner-sdk </h2>
            <p>Construction d'un système Linux</p>
        </div>
    </div>
</a>
</div>

#### Comment obtenir le SDK : {#how-to-obtain-the-sdk}
```bash
armsom@armsom:~$ git clone https://cnb.cool/armsom-2025/T527_AIOT_V1.4.8
armsom@armsom:~$ cd ~/T527_AIOT_V1.4.8
```
#### Méthode de construction SDK: {#sdk-construction-method}
1. Avant de compiler SDK, vous devez configurer les informations pertinentes comme suit

<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

```bash
armsom@armsom:~$ ./build.sh config
========ACTION List: mk_config ;========
options :
All available platform: //Choose a Linux system
   0. android
   1. linux
Choice [linux]: 1
All available linux_dev: //Choose the OS you need
   0. bsp
   1. dragonboard
   2. buildroot
   3. debian
   4. yocto
Choice [debian]: 3
All available kern_name: //Select the kernel version, currently only 5.15 is supported
   0. linux-5.10
   1. linux-5.15
   2. linux-6.6
Choice [linux-5.15]: 1
All available ic: //Choose the chip platform you need
   0. a523
   1. a527
   2. a733
   3. t527
   4. t736
Choice [a733]: 2
All available board: //Choose the board card plan you need
   0. QA
   1. armsom_sige6
   2. cubie_a7a
   3. cubie_a7z
   4. evb1
   5. fpga
   6. perf1
   7. pro2
   8. pro3
Choice [armsom_sige6]: 1
All available flash: //Choose the storage media you need
   0. default
   1. nor
Choice [default]: 0
All available rootfs files: //Choose the system version you need
   0. linaro-bullseye-gnome-arm64.tar.gz
   1. linaro-bullseye-xfce-arm64.tar.gz
   2. linaro-bullseye-xfce-ros2-humble-arm64.tar.gz
Choice [linaro-bullseye-gnome-arm64.tar.gz]: 0
Setup BSP files
```

</details>

2. Après avoir configuré les informations pertinentes, commencez à compiler le SDK
```bash
armsom@armsom:~$ ./build.sh
```
3. Après avoir compilé le SDK, empaquetez l'image
```bash
armsom@armsom:~$ ./build.sh pack
```
Chemin de génération du firmware : ~/T527_AIOT_V1.4.8/out/a733_linux_armsom_sige6_uart0.img
#### Comment compiler une partition spécifique sur son propre {#how-to-compile-a-specific-partition-on-its-own}
1.Compilez U‐boot
```bash
armsom@armsom:~$ ./build.sh bootloader
```
2.Amandes de compilation
```bash
armsom@armsom:~$ ./build.sh kernel
```
3.Compile Debian
```bash
armsom@armsom:~$ ./build.sh debian_rootfs
```
4.Compile Buildroot
```bash
armsom@armsom:~$ ./build.sh buildroot_rootfs
```
### Lien de lecteur de nuages {#cloud-drive-link}

`Google Drive links in general`, y compris les matériaux logiciels et matériels
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Lien Google Drive</span>
</a>

<span id="flash-images" className="armsom-section-anchor" />

### Images système officielles {#official-mirror}

L'équipe ArmSoM utilise Debian Bullseye comme système d'exploitation officiel.[Comment faire pour flasher l'image](./armsom-sige6#2-programming-method-selection)📤

Les systèmes suivants ont été testés et vérifiés par le responsable ArmSoM:

| Logo | Descriptif | Télécharger |
|:--------: | :---------: | :--------:  | 
| ![Debian 11](/img/sige/debian11-1.png) | **Debian 11 pour Sige6:** <br/>Debian 11 (Bullseye) images système. Ouvrez le dossier correspondant du produit dans le lecteur partagé; les versions disponibles et les variantes de bureau sont listées là. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Système de tiers   {#third-party-system}

| logo  | Descriptif  | Télécharger|
|:--------: | :---------: | :--------:  | 
| ![Armbian](/img/armbian-logo.png) | **Armbian pour Sige6:** <br/>Armbian est un cadre de construction informatique qui permet aux utilisateurs de créer des images prêtes à utiliser avec des noyaux de travail dans des configurations d'espaces variables pour différents ordinateurs à carte unique. Il fournit diverses images préconçues pour les cartes prises en charge, généralement basées sur Debian ou Ubuntu. | [Images Armbian](https://armbian.com/boards/armsom-sige6) |


### Matériel  {#hardware-resources}
Obtenez les schémas Sige6, DXF et autres fichiers matériels. `Cloud drive path: ArmSoM-Sige6 → hardware Files`

### Outils de développement {#development-tools}
Obtenez des outils pour le débogage, le flashage, les ports série et la création de cartes SD. `Cloud drive path: ArmSoM-Sige6 → software → Development tools`

![armsom-sige6-Developtools](/img/general-tutorial/armsom-sige6-Devtools.png)

<div className="armsom-image-caption">armom-sige6-Développeurs</div>


<span id="doc-section-5" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Manuel de l'utilisateur {#user-manual}

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="getting-started" className="armsom-section-anchor" />

### 1. Début {#1-preparation-for-getting-started}

Si un système amorçable est déjà installé, préparez l’alimentation et le matériel correspondant au mode d’accès choisi. Pour installer un système, choisissez l’eMMC ou la carte microSD et téléchargez l’image de votre modèle.

#### Outils prêts {#tools-ready}

| Utilisation | Matériel à prévoir |
| --- | --- |
| Écrire sur l’eMMC | Un ordinateur et un câble USB-C de données relié au port USB-C OTG/alimentation de la carte. |
| Démarrer sur microSD | Un ordinateur, un lecteur de cartes et une microSD (TF) d’au moins 8 Go, de classe 10 ou supérieure. |
| Bureau local | Un écran HDMI et son câble, un clavier USB et une souris. |
| Accès distant par SSH | Lors de la configuration initiale, définissez le nom d’hôte et le compte utilisateur, configurez le réseau et activez SSH. Prévoyez un câble Ethernet pour une connexion filaire. |

**Cartes SanDisk testées par ArmSoM**

8 Go classe 10, 32 Go pour le développement, 32 Go pour caméras embarquées ou de surveillance en fonctionnement continu, et 128 Go microSDXC classe 10 (48 Mo/s).

**Accessoires en option**

- Pour une caméra ou un écran MIPI, utilisez le [Camera Module 1](./armsom-camera-module1) ou le [Display 10 HD](./armsom-display-10-hd).
- Le câble audio, la pile RTC et le ventilateur se branchent au besoin sur les connecteurs verticaux de 0,8 mm correspondants.

#### Alimentation électrique {#power-supply}

Le tableau ci-dessous indique les caractéristiques de puissance requises pour alimenter le ArmSoM-Sige6. Vous pouvez utiliser toute alimentation de haute qualité qui fournit le mode de puissance correct.

| Modèle | Alimentation recommandée (Voltage/current)  | Mode d'alimentation électrique
| ---- | :---: | --- |
| Sige6 | 5V/3A |  Type-C de USB |

Branchez l'alimentation dans le port marqué "PWR IN", et assurez-vous d'utiliser le port correct!

#### Compte nécessaire pour se connecter {#account-needed-to-log-in}
| Nom d'utilisateur | Mot de passe
| :----: | :----: |
| root | root | 

#### Accessoires {#accessories}

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/display-10-hd.webp')} alt="Display 10 HD" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Display 10 HD</h2>
        <p>Écran tactile MIPI DSI de 10,1 pouces.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module1.webp')} alt="Camera Module 1" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 1</h2>
        <p>Module caméra OV13850 avec interface MIPI CSI-2.</p>
    </div>
</div>
</a>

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

<a href="./sige-active-cooling-kit#sige6" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/sige6-front-optimized.webp')} alt="Kit de refroidissement actif ArmSoM · Sige6" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Kit de refroidissement actif ArmSoM</h2>
        <p>Kit avec dissipateur thermique et ventilateur pour Sige6.</p>
    </div>
</div>
</a>
</div>

### 2. Modes de flashage {#2-programming-method-selection}

<FlashOptions model="sige6" />

<span id="flash-tools" className="armsom-section-anchor" />

#### Outils de flashage 2.1 {#21-flashing-tools}
| outils | Système d'exploitation  | Descriptif
| :----: | :---: | --- |
| PhoenixSuit | fenêtres |  Mise à niveau de partition et outil complet de mise à niveau du firmware |
| Carte Phoenix | fenêtres |  Outil de micrologiciel de carte SD |
| PhoenixUSBpro | fenêtres |  Outil de mise à niveau de production de masse, prend en charge la programmation de USB un à huit |

#### Méthode de gravure 2.2 {#22-burning-method}
Il y a deux façons de flasher : utiliser un câble USB pour flasher sur eMMC ou utiliser un lecteur de carte pour flasher sur microSD. Vous pouvez choisir l'un ou l'autre.
<span id="flash-emmc" className="armsom-section-anchor" />

#### 2.2.1 Flasher l’eMMC via USB {#221-burning-to-emmc-via-usb-cable}
Flasher une image sur le eMMC nécessite l'utilisation de l'outil de flashing PhoenixSuit et du pilote USB (InstallUSBDrv.bat)
1. D'abord, installez le pilote USB en double-cliquant et en exécutant InstallUSBDrv.bat.
![armsom-sige6-USBDRV](/img/general-tutorial/armsom-sige6-USBDRV.png)

<div className="armsom-image-caption">Armom-sige6-USBDRV</div>


2. Après avoir installé le pilote USB, vous pouvez ouvrir le Gestionnaire de périphériques dans Windows et voir le périphérique USB (VID_1f3a_PID_efe8) listé.
![armsom-sige6-DevManager](/img/general-tutorial/armsom-sige6-DevManager.png)

<div className="armsom-image-caption">Armom-sige6-DevManager</div>


3. Ensuite, ouvrez l'outil flashing (exécuter PhoenixSuit.exe)
![armsom-sige6-Flashingtool](/img/general-tutorial/armsom-sige6-Flashingtool.png)

<div className="armsom-image-caption">Armom-sige6-Flashingtool</div>


4. Cliquez sur 'One-Click Flash', puis sur 'Browse' et choisissez le chemin du firmware que vous voulez flasher
![armsom-sige6-ChooseImage](/img/general-tutorial/armsom-sige6-ChooseImage.png)

<div className="armsom-image-caption">armsom-sige6-ChoisirImage</div>


5. Maintenez le bouton Récupération sur le tableau de développement, puis l'alimentation sur le tableau jusqu'à ce que PhoenixSuit apparaît avec 'Cela effacera toutes les données sur le flash. Voulez-vous commencer une effacement et une mise à jour complète?' Puis il suffit de cliquer sur Oui et attendre que le firmware finisse la gravure.
![armsom-sige6-Flashing](/img/general-tutorial/armsom-sige6-Flashing.png)

<div className="armsom-image-caption">Armom-sige6-Flashing</div>


<span id="flash-sd" className="armsom-section-anchor" />

#### 2.2.2 Écrire l’image sur une carte microSD avec un lecteur de cartes {#222-program-the-card-reader-to-mirosd}
1. Ouvrez l'outil de création de carte SD amorçable et double-cliquez sur PhoenixCard.exe pour l'exécuter.
![armsom-sige6-SDFlashing](/img/general-tutorial/armsom-sige6-SDFlashing.png)

<div className="armsom-image-caption">armsom-sige6-SDF</div>

2. Cliquez sur le firmware, choisissez le chemin du firmware que vous voulez clignoter; cochez la case 'Mass Production Card', puis cliquez simplement sur 'Burn Card'.
![armsom-sige6-FlashSD](/img/general-tutorial/armsom-sige6-FlashSD.png)

<div className="armsom-image-caption">armement-sige6-FlashSD</div>

3. Insérez la carte SD préparée dans le slot de carte TF de la carte de développement, et la carte peut démarrer à partir de la carte SD.

## Tests des interfaces et des performances {#interface-performance-tests}

### 3. Utilisation de l'interface {#3-interface-usage}

Si c'est votre première utilisation du produit ArmSoM-Sige6, veuillez vous familiariser avec les interfaces matérielles du produit d'abord afin que vous puissiez mieux comprendre le contenu qui suit.

| Interfaces matérielles  | [Sige6](./armsom-sige6#hardware-interface) |
| --------------- | ----- | 

#### 3.1 Déboguage du port série {#31-debugging-the-serial-port}

Branchez l’adaptateur USB vers TTL sur le connecteur à trois broches marqué Debug (J17) de la carte Sige6. Croisez TX et RX et reliez les deux bornes GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Port UART de débogage J17 de la carte Sige6. Reliez la broche 1 (GND) à GND, la broche 2 (RX) à TX et la broche 3 (TX) à RX.](/img/sige/sige6-debug-uart.svg)

<figcaption>Avec les ports USB en bas, les broches de J17 sont, de gauche à droite, GND, RX et TX.</figcaption>
</figure>

:::tip
 Paramètres de communication série
 - Taux de port: 115200
 - bits de données: 8
 - Position d'arrêt: 1
 - Morceaux de contrôle : Néant
 - Contrôle du débit: Aucun 
:::

#### Port Ethernet 3.2 {#32-ethernet-port}

1. D'abord, branchez une extrémité du câble réseau dans le port Ethernet ArmSoM-Sige6, connectez l'autre extrémité au routeur et assurez-vous de le faire.
2. Après le démarrage du système, il assigne automatiquement une adresse IP à la carte Ethernet via DHCP, ne nécessitant aucune configuration supplémentaire
3. La commande pour afficher les adresses IP dans le système ArmSoM-Sige6 Linux est la suivante, où eth0 est le nom du périphérique de carte Ethernet

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: sit0@NONE: <NOARP> mtu 1480 qdisc noop state DOWN group default qlen 1000
    link/sit 0.0.0.0 brd 0.0.0.0
3: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 60:f1:6b:3a:2b:fc brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.181/24 brd 192.168.1.255 scope global dynamic noprefixroute eth0
       valid_lft 43198sec preferred_lft 43198sec
    inet6 fd85:d322:c276:0:a827:46f6:9747:d4b1/64 scope global noprefixroute
       valid_lft forever preferred_lft forever
    inet6 fe80::7a4f:2a6b:3dcd:6d6a/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 66:03:a5:e0:d5:da brd ff:ff:ff:ff:ff:ff permaddr f0:bf:bc:f6:3a:8e
```
Il y a trois façons de vérifier l'adresse IP après le démarrage de ArmSoM-Sige6 :

- Connectez-vous au moniteur HDMI, puis connectez-vous au système et utilisez le terminal pour saisir une commande ip pour vérifier l'adresse IP
- Se connecter à [le port série de débogage](#31-debugging-the-serial-port) terminal et entrez une commande ip pour vérifier l'adresse IP
- S'il n'y a pas de port série de débogage et pas d'affichage HDMI, vous pouvez également vérifier l'adresse IP du port ArmSoM-Sige6 via l'interface de gestion du routeur. Cependant, cette méthode fait souvent que les gens ne voient pas correctement l'adresse IP ArmSoM-Sige6. Si vous ne pouvez pas le voir, la méthode de débogage est la suivante :
    - Premièrement, vérifiez si le système Linux a démarré normalement. Si le feu vert ArmSoM-SigeX reste allumé, il commence normalement. Si seule la lumière rouge est allumée, cela signifie que le système n'a pas démarré correctement.
    - Vérifiez si le câble réseau est branché en toute sécurité, ou essayez de le remplacer.
    - Essayez de changer de routeurs. J'ai rencontré de nombreux problèmes, comme le routeur qui n'assigne pas correctement les adresses IP, ou les adresses IP qui ont été attribuées correctement mais qui ne sont pas visibles dans le routeur.
    - Si vous n'avez pas de routeur à remplacer, vous pouvez seulement connecter un moniteur HDMI ou utiliser un port série de débogage pour vérifier l'adresse IP.

:::tip
 De plus, notez que ArmSoM-Sige6 DHCP alloue automatiquement des adresses IP sans aucune configuration. 
:::


4. Utilisez l'outil ping pour vérifier si le réseau est connecté.

La commande de tester la connectivité réseau est la suivante. La commande ping peut être interrompue en appuyant sur le raccourci Ctrl+C
```bash
armsom@armsom:~$ ping -I eth0 www.baidu.com
PING www.a.shifen.com (103.235.46.115) from 192.168.1.181 eth0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=3 ttl=47 time=160 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=4 ttl=47 time=171 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=5 ttl=47 time=159 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=6 ttl=47 time=154 ms
^C
--- www.a.shifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 5055ms
rtt min/avg/max/mdev = 153.526/160.843/170.917/6.311 ms
```

#### 3.3 WIFI {#33-wifi}

Tous les produits de la série ArmSoM-Sige sont des modules Wi-Fi embarqués, ne nécessitent pas de ports réseau externes et utilisent[Antennes standard de la génération 4](https://www.armsom.org/product-page/sige7-metal-shell)

**Le miroir de version serveur se connecte au Wi-Fi via la commande**

1. Tout d'abord, connectez-vous au système Linux. Il y a trois façons de faire cela
 - Si ArmSoM-SigeX est connecté à un câble réseau, vous pouvez vous connecter à distance au système Linux via SSH
 - Si ArmSoM-SigeX est connecté au port série de débogage, vous pouvez vous connecter au système Linux en utilisant le port terminal série
 - Si vous connectez ArmSoM-SigeX à un moniteur HDMI, vous pouvez vous connecter à Linux via le terminal d'affichage HDMI Système

2. Utilisez la commande nmcli dev Wi-Fi pour scanner les points d'accès Wi-Fi à proximité

```bash
# 1. Open the WIFI
armsom@armsom:~$ nmcli r wifi on
# 2. Scan WIFI
armsom@armsom:~$ nmcli dev wifi
# 3. Connect to WIFI network
armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
```

![wifi-nmcli-scan](/img/general-tutorial/sige6-wifi.png)

<div className="armsom-image-caption">wifi-nmclli-scan</div>


3. Utilisez la commande nmcli pour vous connecter au Wi-Fi scanné

- wifi_name Changer le nom du point d'accès Wi-Fi auquel vous souhaitez vous connecter
- wifi_passwd Changez le mot de passe pour le point d'accès Wi-Fi auquel vous voulez vous connecter

```bash
armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_passwd"
Device 'wlan0' successfully activated with '6f6c5ce0-7fd3-4ff7-a72f-94a2424600f3'.
```

4. Vous pouvez voir l'adresse IP Wi-Fi en utilisant la commande ip addr show wlan0

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether f0:bf:bc:f6:3a:8e brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.239/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43081sec preferred_lft 43081sec
    inet6 fd85:d322:c276:0:50f8:7f68:84ea:2d9d/64 scope global noprefixroute
       valid_lft forever preferred_lft forever
    inet6 fe80::ad1f:8848:5dda:9c06/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

5. La commande ping peut tester la connectivité du réseau Wi-Fi, et vous pouvez interrompre la commande ping en appuyant sur le raccourci Ctrl+C
```bash
armsom@armsom:~$ ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.102) from 192.168.1.239 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=3 ttl=47 time=167 ms
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=4 ttl=47 time=167 ms
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=5 ttl=47 time=189 ms
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=6 ttl=47 time=177 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 9398ms
rtt min/avg/max/mdev = 166.592/175.017/189.455/9.216 ms
```

6.Après avoir utilisé le Wi-Fi, si vous voulez vous déconnecter, vous pouvez exécuter la commande suivante, où wifi_name est le nom du Wi-Fi auquel vous vous êtes connecté.
```bash
armsom@armsom:~$ nmcli con down "wifi_name"
Connection 'wifi_name' successfully deactivated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/1)
```


**Le miroir de version serveur se connecte graphiquement au Wi-Fi**

1. Il y a trois façons de se connecter au système Linux
- Si la carte de développement est connectée à un câble réseau, vous pouvez vous connecter à distance au système Linux via SSH
- Si la carte de développement est connectée pour déboguer le port série, vous pouvez vous connecter au système Linux en utilisant le terminal série (s'il vous plaît utiliser MobaXterm pour le logiciel de port série; minicom ne peut pas afficher l'interface graphique).
- Si la carte de développement est connectée à un moniteur HDMI, vous pouvez vous connecter au système Linux via le terminal d'affichage HDMI

2. Saisissez la commande nmtui dans la ligne de commande pour ouvrir l'interface de connexion Wi-Fi

![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

<div className="armsom-image-caption">wifi-nmcli</div>


```bash
armsom@armsom:~$ nmtui
```

3. Sélectionnez «Activer une connexion» et appuyez sur Entrée

![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

<div className="armsom-image-caption">Connexion wifi-nmcli</div>


4. Sélectionnez le point d'accès Wi-Fi auquel vous voulez vous connecter et entrez le mot de passe. Après une connexion Wi-Fi réussie, un "*" apparaîtra avant le nom du Wi-Fi connecté.

![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

<div className="armsom-image-caption">wifi-nmclli-succès</div>


5. Vous pouvez voir l'adresse IP Wi-Fi en utilisant la commande ip addr show wlan0

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether f0:bf:bc:f6:3a:8e brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.239/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43173sec preferred_lft 43173sec
    inet6 fd85:d322:c276:0:50f8:7f68:84ea:2d9d/64 scope global noprefixroute
       valid_lft forever preferred_lft forever
    inet6 fe80::ad1f:8848:5dda:9c06/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

6. La commande ping peut tester la connectivité du réseau Wi-Fi, et vous pouvez interrompre la commande ping en appuyant sur le raccourci Ctrl+C

```bash
armsom@armsom:~$ ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.239 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=195 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=2 ttl=47 time=164 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=3 ttl=47 time=188 ms
^C
--- www.wshifen.com ping statistics ---
4 packets transmitted, 3 received, 25% packet loss, time 3004ms
rtt min/avg/max/mdev = 164.471/182.364/194.691/12.950 ms

```

**Méthodes d'essai pour les images de bureau**

1. Cliquez sur l'icône de configuration du réseau [Sélectionner un réseau] en haut à droite du bureau. Lors du test Wi-Fi, veuillez ne pas vous connecter à un câble réseau.
2. Après vous être connecté au Wi-Fi, vous pouvez ouvrir un navigateur pour vérifier si vous pouvez accéder à Internet

![wifi-desktop-sig6](/img/general-tutorial/wifi-desktop-sig6.jpg)

<div className="armsom-image-caption">wifi-desktop-sig6</div>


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
            <h2>Wi-Fi Hotspot</h2>
        </div>
    </div>
</a>
</div>


#### 3.4 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT2 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT2 NT1 NT1 NT2 NT2 NT2 NT2 NT2 NT2 NT2 NT2 NT1 NT1 NT1 NT2 NT2 NT1 NT2 NT2 NT2 NT2 NT1 NT1 NT2 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT1 NT {#34-bt}
1. Avant d'utiliser la fonction Bluetooth, vérifions d'abord si le nœud du périphérique Bluetooth existe pour s'assurer que Bluetooth initialise correctement.
```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: UART
        BD Address: 67:B8:13:D7:E7:A4  ACL MTU: 1021:9  SCO MTU: 255:4
        UP RUNNING
        RX bytes:895 acl:0 sco:0 events:68 errors:0
        TX bytes:4499 acl:0 sco:0 commands:68 errors:0
        Features: 0xbf 0x2e 0x4d 0xfe 0xd8 0x3f 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV3
        Link policy: RSWITCH SNIFF
        Link mode: SLAVE ACCEPT
        Name: 'localhost'
        Class: 0x3c0000
        Service Classes: Rendering, Capturing, Object Transfer, Audio
        Device Class: Miscellaneous,
        HCI Version:  (0xd)  Revision: 0xb
        LMP Version:  (0xd)  Subversion: 0xb
        Manufacturer: not assigned (2875)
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
[CHG] Controller 67:B8:13:D7:E7:A4 Discoverable: yes
3. Set the controller to pairable
[bluetooth]# pairable on
Changing pairable on succeeded
4. Turn on Bluetooth device scanning
[bluetooth]# scan on
Discovery started
[CHG] Controller 67:B8:13:D7:E7:A4 Discovering: yes
[NEW] Device 46:A8:19:66:89:E0 xxxx
[NEW] Device 7D:E3:17:23:A6:6E xxxx
[NEW] Device 24:2A:EA:61:0F:28 Donleon  #Jot down the MAC address of the device you want to connect
5. Turn off scanning
[bluetooth]# scan off
Discovery stopped
[CHG] Device 24:2A:EA:61:0F:28 RSSI is nil
[CHG] Controller 67:B8:13:D7:E7:A4 Discovering: no
6. Set this device as a trusted device
[bluetooth]# trust 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Trusted: yes  
Changing 24:2A:EA:61:0F:28 trust succeeded
7. Pair with the device via MAC address
[bluetooth]# pair 24:2A:EA:61:0F:28
Attempting to pair with 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Request confirmation
[agent] Confirm passkey 227858 (yes/no): yes     #Enter 'yes' here, and you also need to confirm the pairing on your phone
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes
[CHG] Device 24:2A:EA:61:0F:28 Paired: yes
Pairing successful    #When it shows that the pairing is successful here, we can exit (might need to wait a bit)
8. Exit
[Donleon]# exit
```

</details>

![sige-bt-pair](/img/general-tutorial/sige-bt-pairen.png)

<div className="armsom-image-caption">Sige-bt-pair</div>


3. Si le périphérique Bluetooth que nous devons connecter est un téléphone, vous devrez télécharger et activer le service audio. (Si le périphérique Bluetooth que vous voulez connecter est un casque / haut-parleur Bluetooth, vous n'avez pas besoin de faire les étapes suivantes.)

Avant d'actualiser l'index, vérifiez l'horloge système et les référentiels dans [Mettre à jour la liste des sources du package APT](/fr/getting-start/apt-update#fresh-image-apt).

```bash
armsom@armsom:~$ sudo apt update
armsom@armsom:~$ sudo apt -y install pulseaudio-module-bluetooth
armsom@armsom:~$ pulseaudio --start --system=false --realtime=false --log-target=journal
```

4. Ensuite, nous pouvons démarrer la connexion Bluetooth.
```bash
armsom@armsom:~$ bluetoothctl #Re-enter bluetoothctl
Agent registered
1. View connected devices
[bluetooth]# paired-devices
Device 24:2A:EA:61:0F:28 Donleon
2. Connect Bluetooth device
[bluetooth]# connect 24:2A:EA:61:0F:28
Attempting to connect to 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Connection successful
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes  #Just show that the connection is successful here
3. Remove Bluetooth device
[bluetooth]# remove 24:2A:EA:61:0F:28
[DEL] Device 24:2A:EA:61:0F:28 Donleon
Device has been removed

```
Si vous rencontrez l'erreur suivante lors de la connexion, essayez de vous connecter activement à un appareil nommé 'localhost' sur votre téléphone :

![sige-bt-error](/img/general-tutorial/sige-bt-error.png)

<div className="armsom-image-caption">Sige-bt-error</div>


Après une connexion réussie, il affiche connecté au téléphone:          
![sige-bt-connect](/img/general-tutorial/sige-bt-connecten.png)

<div className="armsom-image-caption">Sige-bt-connect</div>


#### 3.5 HDMI {#35-hdmi}

| Modèle |Sige7 | Sige6 | Sige5  | Sige3 | Sige1 |
| ----- |  ----- | ------ | ------ |----- | ----- |
| Résolution  | 8Kp60 |4Kp60| 4Kp120 |4Kp60|4Kp60|

1. Connectez le moniteur ArmSoM-Sige et HDMI à l'aide d'un câble HDMI
2. Après le démarrage du système Linux, si le moniteur HDMI produit des images, cela signifie que le port HDMI fonctionne correctement

:::tip
 Notez que bien que de nombreux ordinateurs portables aient des ports HDMI, leurs ports HDMI ne fournissent généralement que des fonctions de sortie et n'ont pas de HDMI dans la fonctionnalité, ce qui signifie qu'ils ne peuvent pas afficher les sorties HDMI d'autres appareils sur l'écran de l'ordinateur portable. Lorsque vous voulez connecter le port HDMI de la carte de développement au port HDMI de l'ordinateur portable, veuillez d'abord confirmer que votre ordinateur portable supporte la fonctionnalité HDMI IN. Si HDMI ne s'affiche pas, veuillez vérifier si le système que vous utilisez est la version du bureau; si c'est la version du serveur, seul le terminal est visible 
:::

##### Essai d'affichage de HDMI à VGA {#hdmi-to-vga-display-test}
1. Vous devez préparer les accessoires suivants
- convertisseur HDMI vers VGA
- Un câble VGA prenant en charge un moniteur d'interface VGA

2. L'essai d'affichage HDMI à VGA est le suivant:

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">Sige-hdmi-vga</div>


:::tip
 Lorsque vous utilisez l'écran HDMI vers VGA, les produits ArmSoM-Sige et les systèmes Linux ne nécessitent aucune configuration; le port HDMI de la carte de développement peut s'afficher normalement. Donc, si le test affiche des problèmes, vérifiez le convertisseur HDMI vers VGA, le câble VGA et le moniteur pour tout problème. 
:::

#### 3.6 USB {#36-usb}

|  Modèle  |Sige6 |
| ----- |  ----- | 
| USB   | 1* Type-C 3.0, 1x USB3.0, 3x USB2.0 |

:::info
 Les ports USB vous permettent de connecter un hub USB pour augmenter le nombre de ports USB. 
:::

##### Connectez une souris ou un clavier USB pour tester {#connect-a-usb-mouse-or-keyboard-for-testing}
1. Insérez le clavier avec une interface USB dans le port USB du produit ArmSoM-Sige
2. Connectez les produits ArmSoM-Sige aux moniteurs HDMI
3. Si la souris ou le clavier fonctionne correctement, le système d'exploitation signifie que le port USB fonctionne correctement (la souris ne peut être utilisée que sur les systèmes de bureau).

:::tip
 Note: Lors de la connexion d'une souris ou d'un clavier, seuls les ports USB 2.0 sont autorisés; les ports USB 3.0 ne sont pas autorisés 
:::

##### Essais en connectant les périphériques de stockage USB {#testing-by-connecting-usb-storage-devices}
1. D'abord, insérer un disque dur externe USB ou USB dans le port USB du produit ArmSoM-Sige
2. Si vous voyez la sortie de sdX en exécutant la commande suivante, cela signifie que le lecteur USB a été reconnu avec succès
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. Vous pouvez utiliser la commande mount pour monter le lecteur USB dans /mnt, puis vous pouvez afficher les fichiers sur le lecteur USB

```bash
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. Après le montage, vous pouvez utiliser la commande df -h pour vérifier la capacité du lecteur USB et les points de montage

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /mnt
```

#### 3.7 M.2 Clé M {#37-m2-key-m}

ArmSoM-Sige6 fournit un connecteur M.2 Key M:

- L'arrière du produit est muni d'un connecteur M.2 Key M. La carte possède un trou de montage standard M.2 2280, permettant le déploiement de SSD M.2 2280 NVMe.  
  **<font color='red'>Note : Cette interface M.2 ne supporte pas les SSD M.2 SATA.</font>**

Vous pouvez utiliser lsblk pour vérifier nos périphériques de disque dur. Dans les informations énumérées ci-dessous, nvme0n1 est notre disque NVMe.
```bash
armsom@armsom:~$ lsblk
NAME        MAJ:MIN RM  SIZE RO TYPE MOUNTPOINT
mtdblock0    31:0    0   16M  0 disk
mmcblk1     179:0    0 29.1G  0 disk
├─mmcblk1p1 179:1    0   32M  0 part
├─mmcblk1p2 179:2    0   16M  0 part
├─mmcblk1p3 179:3    0   96M  0 part
├─mmcblk1p4 179:4    0  7.3G  0 part /
├─mmcblk1p5 179:5    0   16M  0 part
└─mmcblk1p6 179:6    0 21.7G  0 part
nvme0n1     259:0    0 13.4G  0 disk
```
Nous pouvons essayer de monter le disque NVMe dans un répertoire vide.
```bash
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```
Si le montage ne fonctionne pas, il se peut que ce soit parce que votre lecteur NVMe est complètement vide (pas de table de partition) et n'a pas de système de fichiers. Vous pouvez exécuter la commande suivante pour formater le lecteur vers un système de fichiers ext4 et essayer de le monter à nouveau.

```bash
armsom@armsom:~$ sudo mkfs.ext4 /dev/nvme0n1
```

#### 3.8 Audio {#38-audio}

Vérifiez la carte son dans le système.

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: allwinnerac101b [allwinner-ac101b], device 0: sunxi-snd-plat-i2s-ac101b-codec sunxi-ac101b.7-003e-0 []
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 1: allwinnerhdmi [allwinner-hdmi], device 0: sunxi-snd-plat-i2s-sunxi-snd-codec-hdmi soc@3000000:hdmi_codec- []
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```
:::tip
 Par défaut, l ' enregistrement du microphone de bord est activé, les microphones casque sont désactivés et les haut-parleurs et l ' oreillette sont allumés. 
:::

Enregistrez en utilisant le microphone de bord et exécutez la commande suivante

```bash
armsom@armsom:~$ arecord -D hw:0,0 -f S16_LE -r 44100 -c 2 -d 10 /tmp/test_mic1.wav
```

Si vous enregistrez avec un microphone casque, éteignez d'abord le microphone de bord, puis allumez le microphone casque et suivez la commande
```bash
armsom@armsom:~$ amixer -c 0 cset name='MIC1 Switch' off  //The onboard microphone is mic1
armsom@armsom:~$ amixer -c 0 cset name='MIC4 Switch' on  //The headset microphone is mic4
```
Après avoir allumé le microphone du casque, vous pouvez exécuter la commande suivante pour tester (comme la commande d'enregistrement ci-dessus).
```bash
armsom@armsom:~$ arecord -D hw:0,0 -f S16_LE -r 44100 -c 2 -d 10 /tmp/test_mic2.wav
```
Lire les fichiers audio

```bash
armsom@armsom:~$ aplay -D hw:0,0 /tmp/test_mic1.wav (Playing the audio recorded with the headphones is replaced with test_mic2.wav)
```

#### 3.9 FAN {#39-fan}

Les produits Sige sont équipés d'un ventilateur 5V et utilisent un connecteur 0.8mm

Utilisez la commande écho pour régler la vitesse du ventilateur : la plage de contrôle PWM est généralement 0~255 (0 = stop, 255 = pleine vitesse).
- Comme le système a un contrôle de température, quand nous allumerons le ventilateur, si il atteint une certaine température, il cessera automatiquement de fonctionner. Par conséquent, lors du test suivant, nous pouvons d'abord désactiver le contrôle de température et exécuter la commande suivante

```bash
armsom@armsom:~$ cat /sys/class/thermal/thermal_zone0/mode
enabled
armsom@armsom:~$ cat /sys/class/thermal/thermal_zone1/mode
enabled
armsom@armsom:~$ echo disabled | sudo tee /sys/class/thermal/thermal_zone0/mode > /dev/null
armsom@armsom:~$ echo disabled | sudo tee /sys/class/thermal/thermal_zone1/mode > /dev/null
```

- Après l'avoir éteint, vous pouvez suivre ces étapes pour ajuster la vitesse du ventilateur
```bash
// Check current speed 
armsom@armsom:~$ cat /sys/class/hwmon/hwmon0/pwm1

//Set the fan to full speed
armsom@armsom:~$ echo 255 | sudo tee /sys/class/hwmon/hwmon0/pwm1 > /dev/null

//Turn off the fan
armsom@armsom:~$ echo 0 | sudo tee /sys/class/hwmon/hwmon0/pwm1 > /dev/null

```

#### 3.10 40 PIN {#310-40-pin}

Sige6 offre une prise 40-pin GPIO compatible avec la plupart des applications de capteurs sur le marché.

##### Méthode câblée-armbien {#wiring-armbian-method}

Télécharger le code de câblageOP sur la carte de développement [Câblage-armbien](https://github.com/ArmSoM/wiring-armbian)

- Après avoir téléchargé le code creadingOP, compilez et installez-le, puis exécutez la commande suivante :
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ sudo ./build clean
armsom@armsom:~$ sudo ./build
```

- Après compilation, la sortie de la commande test gpio readall est la suivante:
```bash
 armsom@armsom:~$ sudo gpio readall
 +------+-----+--------+--------+---+   ARMSOM-SIGE6   +---+--------+--------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |  313 |   0 |    SDA.4 |    OFF | 0 |  3 || 4  |   |        | 5V       |     |      |
 |  312 |   1 |    SCL.4 |    OFF | 0 |  5 || 6  |   |        | GND      |     |      |
 |  356 |   2 |   PWM0-2 |    OFF | 0 |  7 || 8  | 0 | OFF    | TXD.1    | 3   | 354  |
 |      |     |      GND |        |   |  9 || 10 | 0 | OFF    | RXD.1    | 4   | 355  |
 |  357 |   5 |   PWM0-3 |    OFF | 0 | 11 || 12 | 0 | OFF    | PK0      | 6   | 320  |
 |  358 |   7 |   PWM0-4 |    OFF | 0 | 13 || 14 |   |        | GND      |     |      |
 |  359 |   8 |   PWM0-5 |    OFF | 0 | 15 || 16 | 0 | ALT7   | TXD.2    | 9   | 32   |
 |      |     |     3.3V |        |   | 17 || 18 | 0 | ALT7   | TXD.2    | 10  | 33   |
 |  108 |  11 |   MOSI.1 |    OFF | 0 | 19 || 20 |   |        | GND      |     |      |
 |  109 |  12 |   MISO.1 |    OFF | 0 | 21 || 22 | 0 | OFF    | PK6      | 13  | 326  |
 |  107 |  14 |   SCLK.1 |    OFF | 0 | 23 || 24 | 0 | OFF    | PD10     | 15  | 106  |
 |      |     |      GND |        |   | 25 || 26 | 0 | OFF    | PD15     | 16  | 111  |
 |  315 |  17 |    SDA.5 |    OFF | 0 | 27 || 28 | 0 | OFF    | SCL.5    | 18  | 314  |
 |  362 |  19 |   PWM0-8 |    OFF | 0 | 29 || 30 |   |        | GND      |     |      |
 |  321 |  20 |      PK1 |    OFF | 0 | 31 || 32 | 0 | OFF    | PWM0-7   | 21  | 361  |
 |  360 |  22 |   PWM0-6 |    OFF | 0 | 33 || 34 |   |        | GND      |     |      |
 |  322 |  23 |      PK2 |    OFF | 0 | 35 || 36 | 0 | OFF    | PD14     | 24  | 110  |
 |  325 |  25 |      PK5 |    OFF | 0 | 37 || 38 | 0 | OFF    | PK4      | 26  | 324  |
 |      |     |      GND |        |   | 39 || 40 | 0 | OFF    | Pk3      | 27  | 323  |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+--------+--------+---+  ARMSOM-SIGE6  +---+-------+---------+-----+------+
```

- Définir le port GPIO comme mode de sortie, où le troisième paramètre nécessite l'indice WPI correspondant à l'entrée de la broche

```bash
armsom@armsom:~$ sudo gpio mode 1 out
```

- Réglez la sortie du port GPIO à un niveau élevé. Après le réglage, vous pouvez utiliser un multimètre pour mesurer la tension aux broches. Si c'est 3.3V, cela signifie que le réglage de haut niveau a été réussi

```bash
armsom@armsom:~$ sudo gpio write 1 1
```

- Réglez la sortie du port GPIO à faible. Après le réglage, vous pouvez utiliser un multimètre pour mesurer la tension sur les broches. Si c'est 0V, cela signifie que le niveau bas a été réglé avec succès
```bash
armsom@armsom:~$ sudo gpio write 1 0
```

- Vous pouvez également lire l'état actuel du niveau de la broche correspondante
```bash
armsom@armsom:~$ sudo gpio read 1
0
```

- Les autres paramètres de la broche sont similaires; il suffit de modifier le numéro de série wPi pour correspondre au numéro de série de la broche

#### 3.11 LED RGB {#311-rgb-led}

Le Sige6 est équipé d'une lumière utilisateur (lumière rouge) et d'un indicateur de puissance (lumière verte).

- Lumière rouge de l'utilisateur Par défaut, c'est une lampe à battement de cœur, qui peut être contrôlée par l'utilisateur.

- L'indicateur de puissance est vert Par défaut, son mode toujours en marche signifie que le système fonctionne normalement.

Les utilisateurs peuvent le contrôler par commande

```bash
armsom@armsom:~$ echo 0 | sudo tee /sys/class/leds/armsom:red:user/brightness > /dev/null  # (Close)
armsom@armsom:~$ echo 1 | sudo tee /sys/class/leds/armsom:red:user/brightness > /dev/null  # (Light up)
armsom@armsom:~$ echo heartbeat | sudo tee /sys/class/leds/armsom:red:user/trigger > /dev/null  # (heartbeat light)
```

#### 3.12 RTC {#312-rtc}

- Sige est équipé d'un IC LK8563S.
- Premièrement, utilisez un en-tête 2-pin pour insérer une batterie RTC pour alimenter le circuit d'alimentation du circuit d'alimentation.
- Notez que nous devons garder la batterie du RTC dans le connecteur du RTC et confirmer que le dispositif du RTC LK8563S a été créé

```bash
armsom@armsom:~$ sudo dmesg | grep rtc
[    3.247864] axp8191-rtcldo: supplied by regulator-dummy
[    9.306125] [drm] sunxi_de_bind crtc init for de 0 ok
[    9.306154] [drm] sunxi_de_bind crtc init for de 1 ok
[    9.972865] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_enable
[   15.562369] rtc-hym8563 14-0051: no valid clock/calendar values available
[   15.592873] rtc-hym8563 14-0051: registered as rtc0
[   15.623103] rtc-hym8563 14-0051: no valid clock/calendar values available
[   15.642351] rtc-hym8563 14-0051: hctosys: unable to read the hardware clock
[   27.269249] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_disable
[   27.298550] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_enable
[   27.778616] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_enable
[   28.317457] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_disable
[  266.074667] rtc-hym8563 14-0051: no valid clock/calendar values available
[  347.201648] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_disable
```

- Trouvez rtc0, puis utilisez la commande suivante pour définir l'heure du système et synchroniser vers rtc0.

```bash
//Read the current time from the RTC chip; the first time you read it, there’s no clock
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
[  164.582991][ T2179] rtc-hym8563 14-0051: no valid clock/calendar values available
hwclock: ioctl(RTC_RD_TIME) to /dev/rtc0 to read the time failed: Invalid argument

//Check the system's current time
armsom@armsom:~$ date
Thu Jun 26 01:00:52 UTC 2025

//Set system time
armsom@armsom:~$ sudo date -s "2026-06-16 10:30:00"
Tue Jun 16 10:30:00 UTC 2026

//Write the system's current time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

//Then read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-06-16 10:31:02.465724+00:00
```

- Éteignez la batterie RTC, attendez les minutes 10 ou plus, puis insérez la batterie RTC et démarrez Sige6 pour vérifier l'heure RTC.

```bash
//Because the RTC lost power and its data, using the hwclock command can't read the clock.
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
[  164.582991][ T2179] rtc-hym8563 14-0051: no valid clock/calendar values available
hwclock: ioctl(RTC_RD_TIME) to /dev/rtc0 to read the time failed: Invalid argument

//After resyncing the RTC with the system time, check the RTC clock again.
armsom@armsom:~$ date  //Check the current system clock
Thu Jun 26 00:52:28 UTC 2025
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0  # Write
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0  # Read the RTC clock
2025-06-26 00:52:45.272526+00:00
```

#### 3.13 MIPI-CSI {#313-mipi-csi}
L'interface MIPI-CSI prend en charge 0v13850 [appareil photo-module1](./armsom-camera-module1) et caméras imx219
- Connectez le module caméra1 à l'interface MIPI-CSI1 au dos du tableau de développement, comme montré dans l'image:

![armsom-sige6-mipi1](/img/lm/armsom-sige6-mipi1.jpg)

<div className="armsom-image-caption">armsom-sige6-mipi1</div>


- Connectez la caméra IMX219 à l'interface MIPI-CSI0 à l'avant de la carte de développement, comme le montre l'image :

![armsom-sige6-mipi0](/img/lm/armsom-sige6-mipi0.jpg)

<div className="armsom-image-caption">armsom-sige6-mipi0</div>


##### 3.13.1 Utilisation du module caméra ArmSoM1 {#3131-using-the-armsom-camera-module1}

Vous pouvez télécharger les fichiers de test csi_test_mplane `Cloud drive path:ArmSoM-Sige6 → software → Camera testing program` et le pousser au conseil de développement pour l'exécution.

```bash
armsom@armsom:~$ chmod +x csi_test_mplane
armsom@armsom:~$ ./csi_test_mplane 8 0 2112 1568 ./ 5 5
open /dev/video8 fd = 3
resolution got from sensor = 2112*1568 num_planes = 1
VIDIOC_STREAMON ok
file length = 6623232 0 0
file start = 0x7fb7f1f000 (nil) (nil)
file length = 6623232 0 0
file start = 0x7fb78ce000 (nil) (nil)
file length = 6623232 0 0
file start = 0x7fb727d000 (nil) (nil)
file length = 6623232 0 0
file start = 0x7fb6c2c000 (nil) (nil)
VIDIOC_STREAMOFF ok
mode 5 test done at the 0 time!!
time cost 0.339447(s)
```
Après avoir exécuté la commande ci-dessus, vous pouvez voir que certains fb8_y5_2112_1568_*.bin fichiers ont été générés dans le répertoire actuel. Nous pouvons utiliser le logiciel 7yuv pour afficher les images RAW et sélectionner les paramètres correspondants comme indiqué dans la figure ci-dessous:

![armsom-w3-imx415-camera](/img/lm/armsom-sige6-ov13850-camera.png)

<div className="armsom-image-caption">Armsom-w3-imx415-caméra</div>

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### 3.13.2 Utilisation de la caméra IMX219 {#3132--using-the-imx219-camera}

Vous pouvez utiliser le [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) ou le [ArmSoM Camera Module 2](./armsom-camera-module2). Ces deux modules utilisent le capteur Sony IMX219.

La méthode de test est la même que ci-dessus, en utilisant la commande suivante
```bash
armsom@armsom:~$ ./csi_test_mplane 0 0 1920 1080 ./ 5 5
```
Après avoir terminé les tests ci-dessus, vous pouvez vérifier les nœuds de la caméra

<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/mpp/vi
*****************************************************
VIN hardware feature list:
mcsi 3, ncsi 2, parser 3, isp 1, vipp 4, dma 6
CSI_VERSION: CSI300_500, ISP_VERSION: ISP602_100
CSI_CLK: 324000000, ISP_CLK: 324000000
*****************************************************
vi0:
imx219 => mipi2 => csi2 => isp0 => vipp0
input => hoff: 0, voff: 0, w: 1920, h: 1080, fmt: RGGB10
output => width: 1920, height: 1080, fmt: RAW10
interface: MIPI, isp_mode: NORMAL, hflip: 0, vflip: 0
prs_in => x: 1920, y: 1080, hb: 2738, hs: 3407
bkuf => cnt: 5 size: 4177920 rest: 5, work_mode: online
frame => cnt: 21, lost_cnt: 0, error_cnt: 0
internal => avg: 33(ms), max: 33(ms), min: 33(ms)
CSI Bandwidth: 0
*****************************************************
vi8:
ov13850_mipi => mipi1 => csi1 => isp0 => vipp8
input => hoff: 0, voff: 0, w: 2112, h: 1568, fmt: BGGR10
output => width: 2112, height: 1568, fmt: RAW10
interface: MIPI, isp_mode: NORMAL, hflip: 0, vflip: 0
prs_in => x: 2112, y: 1568, hb: 3811, hs: 2667
bkuf => cnt: 5 size: 6623232 rest: 4, work_mode: online
frame => cnt: 6, lost_cnt: 0, error_cnt: 0
internal => avg: 33(ms), max: 33(ms), min: 33(ms)
CSI Bandwidth: 0
*****************************************************
```

</details>


#### 3.14 MIPI DSI {#314-mipi-dsi}

J15 sur Sige6 expose un lien DSI0 de la voie 4. La feuille de données V1.01 précise jusqu'à 1920×1200@60fps sans DSC, ou 2000×1200@120fps avec DSC (DSC 1.1 est supporté uniquement sur DSI0). Les modes disponibles dépendent de la configuration du panneau, du pilote et du timing; la spécification HDMI 4K@60Hz ne s'applique pas à ce connecteur.

1. Connectez le câble ruban comme indiqué dans l'image ci-dessous

![Sige6 connected to a 10-inch display](/img/general-tutorial/display-10-hd-sige6.png)

<div className="armsom-image-caption">Sige6 connecté à un écran 10-inch</div>


2. Par défaut, le système éteint l'écran MIPI-DSI. Pour l'activer, vous devez aller au SDK pour ouvrir le nœud correspondant dans l'arborescence de l'appareil

#### CPU/GPU/NPU/DDR de 3.15 {#315-cpugpunpuddr}

Voici les méthodes de réglage du CPU, du GPU, du NPU, du DDR, de la fixation de fréquence et des réglages du mode de fonctionnement pour le ArmSoM-Sige6

##### Fréquence fixe {#fixed-frequency}
###### Changer la fréquence du processeur {#change-cpu-frequency}
Les processeurs ArmSoM-Sige6 sont constitués de processeurs 6 A55 + 2 A76, divisés en groupes 3 gérés séparément. Les nœuds sont:

```bash
armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy0:(Corresponding to 6 A55: CPU0-5)
affected_cpus                  scaling_cur_freq
cpuinfo_cur_freq               scaling_driver
cpuinfo_max_freq               scaling_governor
cpuinfo_min_freq               scaling_max_freq
cpuinfo_transition_latency     scaling_min_freq
related_cpus                   scaling_setspeed
scaling_available_frequencies  stats
scaling_available_governors

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy6:(Corresponding to 2 A76: CPU6-7)
affected_cpus                  scaling_cur_freq
cpuinfo_cur_freq               scaling_driver
cpuinfo_max_freq               scaling_governor
cpuinfo_min_freq               scaling_max_freq
cpuinfo_transition_latency     scaling_min_freq
related_cpus                   scaling_setspeed
scaling_available_frequencies  stats
scaling_available_governors


armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies //Get the current CPU-supported frequency points
416000 780000 1014000 1196000 1404000 1508000 1612000 1716000 1794000 1898000 1950000 2002000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors // Get the CPU running mode
conservative ondemand userspace powersave performance schedutil 
```

La valeur par défaut est le mode de fréquence automatique : schedutil (si vous voulez le restaurer, il suffit de le régler sur ce mode)

###### Régler la fréquence manuelle {#set-manual-frequency}
```bash
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq
416000   //Check current frequency
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 1612000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set the frequency to 1612000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq  # Check if it's set up successfully
1612000
#
```
Les deux autres jeux de processeurs sont configurés de la même manière, il suffit de faire fonctionner les nœuds correspondants.

###### Changer la fréquence GPU {#change-gpu-frequency}
###### Piste du nœud GPU {#gpu-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/1800000.gpu
available_frequencies  max_freq               subsystem
available_governors    min_freq               target_freq
cur_freq               name                   timer
device                 polling_interval       trans_stat
governor               power                  uevent
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/available_frequencies // Get GPU-supported frequency bands
400000000 600000000 800000000 1008000000  
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/available_governors // Get the GPU running mode
sunxi_actmon userspace performance simple_ondemand
```
La valeur par défaut est le mode de conversion automatique de fréquence : simple_ondemand (pour le restaurer, il suffit de le régler sur ce mode).

###### Régler la fréquence manuelle {#set-manual-frequency-1}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/cur_freq //Check current frequency
400000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/1800000.gpu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/1800000.gpu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/cur_freq  // Check if it's set up successfully
600000000
```
  **<font color='red'>Remarque : Lors du réglage de la fréquence GPU, vous devez continuer à cliquer ou glisser sur l'écran tactile (pour rafraîchir le GPU)</font>**

###### Changer la fréquence de DDR {#change-ddr-frequency}
###### Chemin du nœud de DDR {#ddr-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/a020000.dmcfreq/
available_frequencies  max_freq               target_freq
available_governors    min_freq               trans_stat
cur_freq               name                   uevent
device                 power
governor               subsystem
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/available_frequencies // Get DDR-supported frequency points
400000000 800000000 1200000000 2400000000
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/available_governors // Get the DDR operating mode
sunxi_actmon userspace performance simple_ondemand
```
La valeur par défaut est le mode de fréquence automatique : performance (si vous voulez le restaurer, il suffit de le régler sur ce mode)

###### Régler la fréquence manuelle  {#set-manual-frequency-2}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/cur_freq // Check current frequency
2400000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/a020000.dmcfreq/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 1200000000 | sudo tee /sys/class/devfreq/a020000.dmcfreq/userspace/set_freq > /dev/null  # Set the frequency to 1200000000
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/cur_freq   // Check if the setup was successful
1200000000
```

###### Changer la fréquence NPU {#change-npu-frequency}
###### Le chemin du nœud de la NPU {#npus-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/3600000.npu/
available_frequencies  max_freq               target_freq
available_governors    min_freq               trans_stat
cur_freq               name                   uevent
device                 power
governor               subsystem
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/available_frequencies     // Get the frequency bands supported by the NPU
492000000 852000000 1008000000
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/available_governors // Get the mode in which the NPU is running
sunxi_actmon userspace performance simple_ondemand
```
La valeur par défaut est le mode fréquence automatique : performance (si vous voulez le restaurer, il suffit de le régler sur ce mode).

###### Régler la fréquence manuelle  {#set-manual-frequency-3}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/cur_freq //Check current NPU frequency
1008000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/3600000.npu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ sudo mount -t debugfs none /sys/kernel/debug
armsom@armsom:~$ echo 852000000 | sudo tee /sys/kernel/debug/viplite/clk_freq > /dev/null  # Set the frequency to 852000000
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/cur_freq  // Check if the setup was successful
852000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load  # Check the NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

##### Mode de fonctionnement {#performance-mode}

```bash
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy0/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/1800000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/a020000.dmcfreq/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/3600000.npu/governor > /dev/null
```

<span id="doc-section-6" className="armsom-section-anchor" />

## Certificat de produit {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

## État des approvisionnements {#supply-statement}

Le ArmSoM-Sige6 sera produit au moins jusqu'en janvier 2036.

## Acheter des échantillons  {#purchase-samples}
Boutique en ligne ArmSoM: ArmSoM Boutique en ligne Aliexpress: 

ArmSoM Boutique Taobao : https://item.taobao.com/item.htm?id=1091107450553

OEM et ODM, veuillez contacter : sales@armsom.org

## Que disent les autres sur le Sige6 ? {#what-do-others-say-about-the-sige6}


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

Sans mesures de refroidissement efficaces, la température de surface de la puce principale peut dépasser les degrés 60. Lors de la manipulation de l'appareil, évitez tout contact direct avec la SoC et les inducteurs de puissance environnants pour prévenir les brûlures. Veiller à ce que l'environnement soit bien ventilé pendant l'exploitation afin d'éviter une accumulation de chaleur localisée, ce qui pourrait entraîner une surchauffe. De plus, ne placez pas l'appareil dans la lumière directe du soleil. Voir [Variante Sige6 du kit de refroidissement actif ArmSoM](./sige-active-cooling-kit#sige6) pour les points de montage, les photos et les conseils d'installation correspondants.

:::
