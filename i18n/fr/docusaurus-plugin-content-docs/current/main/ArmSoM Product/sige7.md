---
title: "ArmSoM Sige7 Ohio RK3588 Documentation informatique à un seul service"
description: "ArmSoM Sige7 est un RK3588 ordinateur mono-board pour l'IA bord, 8 K multimédia et développement intégré à grande vitesse, avec un 8 - le processeur de base, jusqu'à 6 TOPS Performances NPU, double 2.5 GbE et PCIe développement. "
keywords: [ArmSoM Sige7, RK3588 SBC, edge AI computer, 8K multimedia, dual 2.5GbE, PCIe]
sidebar_label: "Sige7"
sidebar_position: 2
slug: /armsom-sige7
image: /img/sige/sige7-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';


import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige7" className="armsom-section-anchor" />

<ProductIntro model="sige7" title="Introduction du produit: Sige7" />

Voyons voir Sige7 en 5 minutes.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Aperçu général {#overview}

Les ArmSoM-Sige7 est alimenté par Rockchip le dernier phare RK3588 ,octa-core 64 -bit processeur, avec une fréquence maximale de 2.4GHz , un 6 TOPS NPU, et jusqu'à 32GB de la RAM. 

![ArmSoM-sige7](/img/sige/sige7-bananer.png)

<div className="armsom-image-caption">ArmSoM-sige7</div>


:::tip
 Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) SBC avec IA;
- [ArmSoM-AIM7](./armsom-aim7) carte centrale AIM7, [ArmSoM-AIM-IO](./armsom-aim7#aim-io)  Conseil d'administration de l'OI de l'AIM;
- [ArmSoM-LM7](./armsom-lm7) Tableau de base de la LGA, [ArmSoM-W3](./armsom-w3) kit de fabrication de panneaux de base LGA;

Avec le puissant écosystème et la variété des modules d'extension, ArmSoM peut aider les utilisateurs à passer facilement des idées aux prototypes en production de masse, en faisant une plateforme créative idéale pour les créateurs, les rêveurs et les amateurs. 
:::

Sige 7 est appliqué pour différentes applications, telles que les PC ARM, l'informatique de bord, les serveurs cloud, l'IA, l'informatique de cloud, la réalité virtuelle/augmentée, la blockchain, les NVR intelligentes et plus encore.
 

### Paramètres clés {#key-parameter}

- **SoC**: Rockchip RK3588
- **CPU**: 4x Cortex-A76 @ 2.4GHz + 4x Cortex-A55 @ 1.8GHz, 8nm
- **GPU**: ARM Mali-G610 MP4 
- **NPU**: Jusqu'à 6 TOPS (INT8), prend en charge le calcul mixte INT4/INT8/INT16
- **VPU/Codec**:
  - **Décoder le matériel**: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **Encoder le matériel**: 8K@30fps H.265 / H.264
- **RAM**: 8GB/16GB/32GB (max. 32GB) 64bit LPDDR4/LPDDR4x
- **Stockage**: 64GB/128GB eMMC
- **WIFI/BT**: IEEE 802.11a/b/g/n/ac/ax WIFI6 et BT5 [AP6275P](https://www.ampak.com.tw/tw/product/WiFi-Bluetooth/Stamp-Type-2T2R/AP6275P)
- **Tension de fonctionnement**: Tension d'entrée large, 5V à 23V (±5% de tolérance)
- **Température de fonctionnement**: 0°C ~ 80°C  
- **OS**: 
  - **Fonctionnaires**: Android 12.0, Debian 11, Buildroot
  - **3ème fête**: Armbian, Ubuntu 22.04, Ubuntu 24.04, Arch Linux, ouvertSUSE
- **PCB**: couche 12
- **Poids**: 46.6g
- **Taille**: 92mm × 62mm x 14.6mm

<span id="doc-section-2" className="armsom-section-anchor" />

## Début {#getting-started}

<a href="#sige-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>Manuel de l'utilisateur Sige7</h2>
            <p>Comment commencer à utiliser votre Sige</p>
        </div>
    </div>
</a>





<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Matériel {#hardware}

### Interface matérielle {#hardware-interface}

![ArmSoM-Sige7 front & back](/img/sige/armsom-sige7-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige7 avant &amp; arrière</div>

![ArmSoM-sige7-Metal-shell](/img/sige/sige7-Metal-shell.jpeg)

<div className="armsom-image-caption">ArmSoM-sige7-Coque-métal</div>


:::tip
 Il y a deux ports de type C identiques sur Sige7, mais seul le port de type C (PD seulement) est pour l ' entrée de puissance. 
:::
 
### Spécifications matérielles {#hardware-spec}
<details>
    <summary>
        Spécifications matérielles Sige7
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
            <th><li>RockChip RK3588</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588 Quad-Core Cortex-A76@ 2.4GHz+Quad-CoreCortex-A55@ 1.8GHz,8nm process</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>GPU Mali-G610 MP4 (4x256Ko Cache L2)</li><li>Prend en charge OpenGL ES3.2/OpenCL2.2/Vulkan1.1</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8(noyau NPU 3)</li><li>Prise en charge du calcul mixte INT4/INT8/INT16</li><li>Prend en charge des cadres tels que TensorFlow, MXNet, PyTorch, Caffe, Tflite, Onnx NN, Android NN, etc.</li></th>
        </tr>
         <tr>
            <th>VPU/Codec</th>
            <th><li>Décodage du matériel: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1 et 1080P@60fps MPEG-2/-1/VC-1/VP8</li><li>Encodage matériel : 8K@30fps H.265 / H.264</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>ISP 48MP intégré avec HDR&3DNR</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>8GB/16GB/32GB(max 32GB )64bit LPDDR4/LPDDR4x</li></th>
        </tr>
        <tr >
            <th>Flash</th>
            <th><li>32GB/64GB/128GB eMMC</li><li>Prise en charge de l'extension de carte MicroSD</li><li>M.2 M-KEY Douille:PCIe3.0 NVMe SSD</li></th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>1x M.2 Key M (lanes PCIe 3.0 4). Support SSD extensible pour les cartes SSD 2280/2260/2242/2230 M.2 </li></th>
        </tr>
        <tr>
            <th>Réseautage</th>
            <th><li>2x 2.5G Ethernet</li><li>VOIR 802.11a/b/g/n/ac/ax WIFI6 et BT5 (AP6275P)</li></th>
        </tr>
        <tr>
            <th>Sortie de la vidéo</th>
            <th><li>1x HDMI 2.1, prend en charge 8K@60fps</li><li>1x MIPI DSI jusqu'à 4K@60fps</li><li>1x DP 1.4 jusqu'à 8K@30fps</li></th>
        </tr>
        <tr>
            <th>Vidéo en</th>
            <th><li>2x 4-lane MIPI CSI, jusqu'à 2.5Gbps par voie</li></th>
        </tr>
        <tr>
            <th>Audio</th>
            <th><li>1x HDMI audio out</li><li>1x sortie audio HP</li><li>1x USB Type-C 3.0 (DP1.4) sortie audio</li></th>
        </tr>
        <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (USB 3.1 Gen 1), jusqu'à 5Gbps</li><li>1x USB Type-C 3.0(DP1.4/OTG)</li><li>Modes 1x USB 2.0 High(480Mbps)/Full(12Mbps)/Low-Speed(1.5Mbps) </li></th>
        </tr>
        <tr>
            <th>40-PIN</th>
            <th><li>Entièrement compatible avec l'en-tête Raspberry Pi 40-PIN pour connecter de nombreux modules supplémentaires </li><li>Prise en charge de UART/SPI/I2C/I2S/PWM/ADC/5V Puissance/3.3V Puissance</li></th>
        </tr>
        <tr>
            <th>Autres</th>
            <th><li>Interface de ventilateur 1x 5V</li><li>Connecteur de batterie 1x pour puce RTC de faible puissance HYM8563TS </li><li>LEDs 2x - LED verte clignote sur le démarrage du système, LED rouge contrôlable par l'utilisateur</li></th>
        </tr>
        <tr>
            <th>Puissance</th>
            <th><li>Large plage de tension d'entrée 5V-23V: supporte USB Type-C PD 2.0, 9V/2A, 12V/2A, 15V/2A, 20V/2A</li></th>
        </tr>
        <tr>
            <th>Boutons</th>
            <th><li>1x bouton PWRON pour dormir/éveil</li><li>bouton de réinitialisation 1x pour redémarrer</li><li>1x bouton Maskrom pour mode burn-in maskrom</li></th>
        </tr>
        <tr>
            <th>Soutien OS</th>
            <th><li>Officiel: : Android 12.0,Debian11, Buildroot</li><li>3rd Party:Armbian,Ubuntu 20.04,Ubuntu22.04,Kylin OS</li></th>
        </tr>
        <tr>
            <th>Dimensions</th>
            <th><li>92 mm x 62mm</li></th>
        </tr>
        <tr>
            <th>Température de fonctionnement</th>
            <th><li>0℃ ~ 80℃</li></th>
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

### Schéma de bloc RK3588 {#rk3588-block-diagram}

<details>
    <summary>
        Schéma de bloc RK3588
    </summary>
    <img
  src="/img/sige/rk3588.png"
  alt="rk3588 block diagram"
  className="session-details-live-video"/>
</details>

### Définitions des épingles de matériel {#hardware-pin-definitions}

<details>
    <summary>
        En-tête 40-PIN
    </summary>
   
<div className='gpio_style'>

| Numéro GPIO |  Fonction |   Épingle    |  Épingle     |  Fonction  | Numéro GPIO |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
|             |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |             |
|     139     | I2S1_SDO2_M0 / I2C7_SDA_M3 / UART8_CTSN_M0 / PWM15_IR_M1 / CAN1_TX_M1 / GPIO4_B3 /| <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |           |             |
|     138     | I2S1_SDO1_M0 / I2C7_SCL_M3 / UART8_RTSN_M0 /  PWM14_M1   / CAN1_RX_M1 / GPIO4_B2  |  <div className='green'>5</div>  | <div className='black'>6</div>  |    GND    |           |             |
|     115     | SPI1_CS1_M1 / I2C8_SDA_M4 / UART7_CTSN_M1 / PWM15_IR_M0 / GPIO3_C3  |  <div className='green'>7</div>  | <div className='green'>8</div>  |  GPIO0_B5 / <div className='orange-txt'>UART2_TX_M0</div> / I2C1_SCL_M0 / I2S1_MCLK_M1  / JTAG_TCK_M2|     13      |
|             |   GND    |  <div className='black'>9</div>  | <div className='green'>10</div> |  GPIO0_B6  / <div className='orange-txt'>UART2_RX_M0</div> / I2C1_SDA_M0 / I2S1_SCLK_M1 /  JTAG_TMS_M2  |     14      |
|     113     |  SPI1_CLK_M1 / UART7_RX_M1 / GPIO3_C1  | <div className='green'>11</div>  | <div className='green'>12</div> |  GPIO3_B5  / CAN1_RX_M0 / PWM12_M0  /UART3_TX_M1 / I2S2_SCLK_M1 |     109     |
| 112 |  SPI1_MISO_M1 / I2C3_SDA_M1 / UART7_TX_M1 / GPIO3_C0  | <div className='green'>13</div>  | <div className='black'>14</div> |    GND     |             |
| 111 |   SPI1_MOSI_M1 / I2C3_SCL_M1 / GPIO3_B7   | <div className='green'>15</div>  | <div className='green'>16</div> |  GPIO3_A4 / SPI4_CS1_M1 / I2S3_SDI / UART8_RTSN_M1  |     100     |
|             |   +3.3V   | <div className='red'>17</div> | <div className='green'>18</div> |  GPIO4_C4 / PWM5_M2 / SPI3_MISO_M0 |    148     |
|     42      | SPI0_MOSI_M2 / UART4_RX_M2 / GPIO1_B2  | <div className='green'>19</div>  | <div className='black'>20</div> |    GND     |             |
|     41      | SPI0_MISO_M2 / GPIO1_B1  | <div className='green'>21</div>  | <div className='green'>22</div> | SARADC_IN4          |             |
|     43      | SPI0_CLK_M2 / UART4_TX_M2 / GPIO1_B3  | <div className='green'>23</div>  | <div className='green'>24</div> |  GPIO1_B4 / UART7_RX_M2  /SPI0_CS0_M2 |     44      |
|             |   GND    | <div className='black'>25</div>  | <div className='green'>26</div> |  GPIO1_B5  / UART7_TX_M2 / SPI0_CS1_M2 |     45      |
|     150     | SPI3_CLK_M0 / I2C0_SDA_M1 / PWM7_IR_M3 / GPIO4_C6  |  <div className='green'>27</div>  | <div className='green'>28</div>  |  GPIO4_C5 / PWM6_M2 / I2C0_SCL_M1 |     149     | 
|     63      | UART1_CTSN_M1 / PWM15_IR_M3 / GPIO1_D7  | <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |  |             |
|     47      | SPDIF_TX_M0 / UART1_RX_M1 / PWM13_M2 / GPIO1_B7  | <div className='green'>31</div>  | <div className='green'>32</div> |  GPIO3_C2 / PWM14_M0 / UART7_RTSN_M1 / I2C8_SCL_M4 / SPI1_CS0_M1  |    114     |
|     103     | PWM8_M0 / GPIO3_A7  | <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |             |
|     110     | I2S2_LRCK_M1 / UART3_RX_M1 / PWM13_M0 / CAN1_TX_M0 / GPIO3_B6  | <div className='green'>35</div>  | <div className='green'>36</div> |  GPIO3_B1 / PWM2_M1 / UART2_TX_M2 |     105     |
|      0      | REFCLK_OUT / GPIO0_A0	    | <div className='green'>37</div>  | <div className='green'>38</div> |  GPIO3_B2 /PWM3_IR_M1 / UART2_RX_M2 / I2S2_SDI_M1   |     106     |
|             |   GND    | <div className='black'>39</div>  | <div className='green'>40</div> |  GPIO3_B3 /  UART2_RTSN / I2S2_SDO_M1   |     107     |

</div>
</details>

<details>
    <summary>
        MIPI CSI0
    </summary>
    
Connecteur FPC 0.5mm (J12)

| Épingle       | Nom du signal                | Descriptif                                                                 |
|-----------|---------------------------|-----------------------------------------------------------------------------|
| 1,4,7,10,13,16 | PGND/SGND          | **Plans terrestres**<br/>- PGND: Power Ground (chemin de retour à courant élevé)<br/>- SGND: sol signal (référence à faible bruit) |
| 2         | MIPI_CSI0_RX_D3N           | **MIPI CSI-2 Recevoir le canal 3**<br/>- Entrée négative différentielle (termination 100 ↓ ±10%) |
| 3         | MIPI_CSI0_RX_D3P           | **MIPI CSI-2 Recevoir le canal 3**<br/>- Input positif différentiel          |
| 5         | MIPI_CSI0_RX_D2N           | **MIPI CSI-2 Recevoir le canal 2**<br/>- Input négatif différentiel          |
| 6         | MIPI_CSI0_RX_D2P           | **MIPI CSI-2 Recevoir le canal 2**<br/>- Input positif différentiel          |
| 8         | MIPI_CSI0_RX_CLK1N         | **Chaîne secondaire d'horloge**<br/>- Défaut différentiel (jusqu'à 1.5GHz)      |
| 9         | MIPI_CSI0_RX_CLK1P         | **Chaîne secondaire d'horloge**<br/>- Différence positive                     |
| 11        | MIPI_CSI0_RX_D1N           | **MIPI CSI-2 Recevoir le canal 1**<br/>- Input négatif différentiel          |
| 12        | MIPI_CSI0_RX_D1P           | **MIPI CSI-2 Recevoir le canal 1**<br/>- Input positif différentiel         |
| 14        | MIPI_CSI0_RX_D0N           | **MIPI CSI-2 Recevoir le canal 0**<br/>- Input négatif différentiel          |
| 15        | MIPI_CSI0_RX_D0P           | **MIPI CSI-2 Recevoir le canal 0**<br/>- Input positif différentiel          |
| 17        | MIPI_CSI0_RX_CLK0N         | **Chaîne primaire d'horloge**<br/>- Différence négative                       |
| 18        | MIPI_CSI0_RX_CLK0P         | **Chaîne primaire d'horloge**<br/>- Différence positive                       |
| 19        | MIPI_VSYNC                 | **Signal de synchronisation verticale**<br/>- Niveau 1.8V LVCMOS                            |
| 20        | MIPI_CAM3_CLKOUT           | **Entrée de l'horloge du capteur**<br/>- 1.8V ±5%                                      |
| 21        | MIPI_HSYNC                 | **Signal de synchronisation horizontale**<br/>- Niveau 1.8V LVCMOS                          |
| 22        | MIPI_CAM1_CLKOUT           | **Entrée de l'horloge du capteur**<br/>- 1.8V ±5%                                      |
| 23        | MIPI_CSI0_PDN0_H(GPIO1_B0) | **Contrôle de puissance-à bas**<br/>- 1.8V GPIO, haute activité                          |
| 24        | I2C3_SCL_M0_MIPI           | **Ligne d'horloge I2C**<br/>- Sortie 1.8V à écoulement ouvert                             |
| 25        | I2C3_SDA_M0_MIPI           | **Ligne de données I2C**<br/>- Sortie 1.8V à écoulement ouvert                              |
| 26        | MIPI_CSI0_PDN1_H(GPIO1_A7) | **Contrôle secondaire de puissance-à bas**<br/>- 1.8V GPIO, haute activité               |
| 27        | CM_RST_L(GPIO4_A0)         | **Module Caméra Réinitialiser**<br/>- Niveau 3.3V LVCMOS<br/>- Faible            |
| 28,29     | VCC_RX                     | **3.3V Power Rail**<br/>- Sortie, ±5%                            |
| 30,31     | VCC_5V0                    | **5.0V Power Rail**<br/>- Sortie, ±5%      
</details>

<details>
    <summary>
        MIPI CSI1
    </summary>
Connecteur FPC 0.5mm(J25)

|Épingle |   MIPI-CSI |   Descriptif   |
|:--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16 |  GND  |   Sol de puissance et sol de signal |
|2     | MIPI_CSI1_RX_D3N   |     MIPI RX Lane3 iuput N |
|3     | MIPI_CSI1_RX_D3P   |   MIPI RX Lane3 iuput P |
|5     | MIPI_CSI1_RX_D2N |   MIPI RX Lane2 iuput N |
|6     | MIPI_CSI1_RX_D2P|   MIPI RX Lane2 iuput P |
|8     | MIPI_CSI1_RX_CLK1N|   MIPI RX Horloge iuput N |
|9     | MIPI_CSI1_RX_CLK1P |   MIPI RX Horloge iuput P |
|11    | MIPI_CSI1_RX_D1N |   MIPI RX Lane1 iuput N |
|12    | MIPI_CSI1_RX_D1P |   MIPI RX Lane1 iuput P |
|14    | MIPI_CSI1_RX_D0N|    MIPI RX Lane0 iuput N |
|15    | MIPI_CSI1_RX_D0P |    MIPI RX Lane0 iuput P |
|17    | MIPI_CSI1_RX_CLK0N|   MIPI RX Horloge iuput N |
|18    | MIPI_CSI1_RX_CLK0P|  MIPI RX Horloge iuput P |
|19    | MIPI_VSYNC        |    |
|20    | MIPI_CAM3_CLKOUT / GPIO1_B7 |    1.8V, sortie de la carte pour capteur / GPIO |
|21    | MIPI_HSYNC        |    |
|22    | MIPI_CAM0_CLKOUT |   1.8V, sortie de la carte pour capteur |
|23    | MIPI_CSI1_PDN0_H(GPIO1_B0) |    1.8V, GPIO |
|24    | I2C3_SCL_M0_MIPI |   1.8V, I2C Horloge, tiré jusqu'à 1.8V avec 2.2K sur Sige7 |
|25    | I2C3_SDA_M0_MIPI |  1.8V, I2C Horloge, tiré jusqu'à 1.8V avec 2.2K sur Sige7 |
|26    | MIPI_CSI0_PDN1_H(GPIO1_A7)|  1.8V, GPIO |
|27    | CM2_RST_L(GPIO4_A0)|   3.3V, GPIO |
|28,29 | VCC_RX|   Puissance ouput 3.3V |
|30,31 | VCC_5V0|   Puissance ouput 5V |
</details>

<details>
    <summary>
        MIPI DSI
    </summary>

Connecteur FPC 0.5mm (J23)

|Épingle |   MIPI-DSI  |   Descriptif     |
 :--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16,27,33,34      | GND                |   Puissance et signal au sol | 
|2                            | MIPI_DPHY1_TX_D0N  |  MIPI1 TX Lane0 ouput N | 
|3                            | MIPI_DPHY1_TX_D0P      |   MIPI1 TX Lane0 ouput P |
|5                            | MIPI_DPHY1_TX_D1N        |    MIPI1 TX Lane1 ouput N |
|6                            | MIPI_DPHY1_TX_D1P         |   MIPI1 TX Lane1 output P | 
|8                            | MIPI_DPHY1_TX_CLKN   |   Détecteur MIPI1 TX | 
|9                            | MIPI_DPHY1_TX_CLKP           |    MIPI1 TX Clock ouput P |
|11                           | MIPI_DPHY1_TX_D2N                |   MIPI1 TX Lane2 output N |
|12                           | MIPI_DPHY1_TX_D2P                |   MIPI1 TX Lane2 output P |
|14                           | MIPI_DPHY1_TX_D3N |   MIPI1 TX Lane3 ouput N | 
|15                           | MIPI_DPHY1_TX_D3P |   MIPI1 TX Lane3 ouput P | 
|17                           | LCD_PWM (PWM2_M2/GPIO4_C2) |   1.8V, GPIO/PWM |
|18,19                        | VCC3V3_LCD |   Puissance ouput 3.3V | 
|20                           | LCD_RESET (GPIO2_C1) |   1.8V, GPIO |
|21                           | /NC |   Pas de connexion | 
|22                           | LCD_BL_EN (GPIO3_A1) |   3.3V, GPIO |
|23                           | I2C6_SCL_M0 |  1.8V, I2C Horloge, tiré jusqu'à 1.8V avec 2.2K sur Sige7 |
|24                           | I2C6_SDA_M0 |  1.8V, I2C Données, extraites jusqu'à 1.8V avec 2.2K sur Sige7 |
|25                           | TP_INT (GPIO0_D3) |    1.8V, GPIO |
|26                           | TP_RST (GPIO0_C6)|   1.8V, GPIO |
|28,29                        | VCC5V0_LCD |  Puissance ouput 5V |
|31,32                        | VCC_1V8 |  Puissance ouput 1.8V |
</details>
<details>
    <summary>
        FAN
    </summary>

Connecteur 0.8mm(CN32)

|Épingle |Attribution |   Descriptif |
 :--------: | :---------: | :--------: | 
|1    | VCC_5V0 | Puissance ouput 5V |
|2    | GND | GND |
|3 | FAN retour commuté | Retour bas côté avec commutation PWM, pas une sortie logique autonome PWM |
</details>
<details>
    <summary>
        HPOUT
    </summary>

Connecteur 0.8mm(CN2)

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

Connecteur 0.8mm(J2)

|Épingle        | Attribution  | Descriptif|
 :--------: | :---------: | :--------: | 
|1          | +         | Pôle positif      |
|2          | -         | Pôle négatif    |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ressources {#resources}

### Système de bras prêt {#arm-systemready}

- Je ne sais pas. [SystèmeReady](https://github.com/ArmSoM/SystemReady) 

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
            <h2>noyau Sige7</h2>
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
            <h2>Sige7 uboot</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-sige7.dts" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige7 linux principal ligne</h2>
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
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 pour Sige7:** <br/>Images système Debian 12 (Bookworm). Ouvrez le dossier correspondant du produit dans le lecteur partagé; les versions disponibles et les variantes de bureau sont listées là. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android12 pour Sige7 :** <br/>Android est un système d'exploitation open-source basé sur le noyau Linux, principalement utilisé pour les appareils mobiles, tablettes et montres intelligentes, entre autres. |[Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS pour Sige7:** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) images système. Sélectionnez l'image correspondante dans le dossier produit du lecteur partagé. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Système de tiers   {#third-party-system}

| logo  | Descriptif  | Télécharger|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian pour Sige7(bpi-m7) :** <br/>  Armbian est un cadre de construction informatique qui permet aux utilisateurs de créer des images prêtes à utiliser avec des noyaux de travail dans des configurations d'espaces variables pour différents ordinateurs à carte unique. Il fournit diverses images pré-construire pour certaines cartes prises en charge. Ce sont généralement Debian ou Ubuntu aromatisés. | [Armbienne](https://armbian.com/boards/armsom-sige7)     |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **ubuntu-rockchip pour Sige7 :** <br/> Ce projet vise à fournir une expérience Ubuntu par défaut pour les appareils Rockchip RK3588. Commencez dès aujourd'hui avec un serveur Ubuntu ou une image de bureau pour un environnement familier. | [ubuntu-rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
|Arch Linux | **Arch Linux Installateur Par kwankiu :** <br/>Arch Linux est un logiciel développé indépendamment avec l'usage général de la distribution GNU/Linux qui s'efforce de fournir les dernières versions stables de la plupart des logiciels en suivant un modèle de version enrouleuse. L'installation par défaut est un système de base minimal, configuré par l'utilisateur pour ajouter uniquement ce qui est nécessaire. |Il suffit de clignoter l'image et de suivre les instructions de l'installateur.<br/>NOTE: Cet installateur nécessite une connexion Internet. (Les pilotes Ethernet peuvent prendre un certain temps pour charger et l'installateur réessayera plusieurs fois, c'est normal.) [télécharger](https://github.com/kwankiu/archlinux-installer/releases) |
| ![openSUSE](https://static.opensuse.org/favicon.svg) | **- C'est pas vrai.** <br/>Un choix raffiné pour les utilisateurs de bureau, les développeurs et les administrateurs de système. | [télécharger](https://download.opensuse.org/ports/aarch64/tumbleweed/appliances/) |
|[lede](https://github.com/coolsnowwolf/lede) | **lede pour Sige7 :** <br/>lede est un système Linux intégré hautement modulaire et automatisé avec de puissants composants réseau et une évolutivité. |[Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |
| [Libre-elec](https://github.com/coolsnowwolf/lede) | **LibreELEC.tv pour Sige7 :** <br/>LibreELEC est une distribution minimaliste « Juste assez OS » Linux pour exécuter Kodi. | [LibreELEC.tv](https://github.com/ShigeakiAsai/LibreELEC.tv/releases)  |

### Matériel  {#hardware-resources}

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
                <h2>Sige7 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Sige7 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>SMD Sige7</h2>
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


:::tip
 Historique des modifications de version V1.1 
* VOL_IC: U27/U7/U6301 broche de changement de pièce;
* USB:U15 fr o m TypeC1 change t o TypeC0; CN31 fr o m USB3. 0 changement t o USB2. 0;
* 40PIN:add UART Pr ot ect; J 2&CN2&CN32 changement t o WF0. 8;
* CAM:DEL R6352, CSI _1 I2C3 changement t o I2C4;
* Module WIFI: AP6275S changement à AP6275P; 
:::

<!-- SIGE_MANUAL_START -->
<span id="sige-manual" />

:::note
 Le manuel complet de la famille Sige est inclus ci-dessous. Les interfaces varient selon le modèle; utilisez les spécifications matérielles de cette page pour sélectionner les sections applicables. Les étiquettes et exemples originaux des modèles sont conservés. 
:::

<span id="product-manual" className="armsom-section-anchor" />

## Manuel de l'utilisateur Sige7 {#sige-manual-sige-family-user-manual}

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

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#sige-manual-doc-section-1">Commencer</a><a href="#sige-manual-doc-section-2">Modes de flashage</a><a href="#sige-manual-doc-section-3">Utilisation de l'interface</a><a href="#sige-manual-doc-section-4">CPU/GPU/NPU/DDR</a></nav>

<span id="sige-manual-doc-section-1" className="armsom-section-anchor" />

### Commencer {#sige-manual-getting-started}

Si un système amorçable est déjà installé, préparez l’alimentation et le matériel correspondant au mode d’accès choisi. Pour installer un système, choisissez l’eMMC ou la carte microSD et téléchargez l’image de votre modèle.

#### Outils requis {#sige-manual-tools-required}

| Utilisation | Matériel à prévoir |
| --- | --- |
| Écrire sur l’eMMC | Un ordinateur et un câble USB-C de données pour le relier au port USB-C OTG de la carte. |
| Démarrer sur microSD | Un ordinateur, un lecteur de cartes et une microSD (TF) d’au moins 8 Go, de classe 10 ou supérieure. |
| Bureau local | Un écran HDMI et son câble, un clavier USB et une souris. |
| Accès distant par SSH | Lors de la configuration initiale, définissez le nom d’hôte et le compte utilisateur, configurez le réseau et activez SSH. Prévoyez un câble Ethernet pour une connexion filaire. |

**Cartes SanDisk testées par ArmSoM**

8 Go classe 10, 32 Go pour le développement, 32 Go pour caméras embarquées ou de surveillance en fonctionnement continu, et 128 Go microSDXC classe 10 (48 Mo/s).

**Accessoires en option**

- Pour une caméra ou un écran MIPI, utilisez le [Camera Module 1](./armsom-camera-module1) / [SC132GS](#sige-manual-sc132gs) ou le [Display 10 HD](./armsom-display-10-hd).
- Le câble audio, la pile RTC et le ventilateur se branchent au besoin sur les connecteurs verticaux de 0,8 mm correspondants.

#### Alimentation électrique {#sige-manual-power-supply}

Le tableau ci-dessous présente les caractéristiques de puissance requises pour alimenter la série ArmSoM-Sige. Vous pouvez utiliser toute alimentation de haute qualité qui fournit le mode de puissance correct.

| Modèle    | Puissance recommandée (Voltage/current) | Mode de puissance |
| -------- | ---------------------------------- | ---------- |
| Sige7    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige5    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige3    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige1    | 5V/2.5A, 12V/2A                    | Non-PD     |

Insérez l'alimentation dans le port marqué "PD Only". Assurez-vous d'utiliser le bon port!

#### Accessoires {#accessories}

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

<span id="sige-manual-doc-section-2" className="armsom-section-anchor" />

### Modes de flashage {#sige-manual-image-flashing}

<FlashOptions />

## Tests des interfaces et des performances {#interface-performance-tests}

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
armsom@armsom:~$ ip a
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
   armsom@armsom:~$ nmcli r wifi on
   # 2. Scan for WIFI
   armsom@armsom:~$ nmcli dev wifi
   # 3. Connect to a WIFI network
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![wifi-nmcli-scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. Utilisez le `nmcli` commande pour se connecter au WIFI scanné:

   - Remplacer `wifi_name` avec le nom du hotspot WIFI auquel vous voulez vous connecter.
   - Remplacer `wifi_password` avec le mot de passe pour le hotspot WIFI.

   ```bash
   armsom@armsom:~$ nmcli dev wifi connect "ydtx_5G" password "ydtx123456"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. Utilisez le `ip addr show wlan0` commande pour afficher l'adresse IP WIFI:

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. Utilisez le `ping` commande pour tester la connectivité réseau WIFI. Vous pouvez interrompre le `ping` commande avec le raccourci Ctrl+C :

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

**Connexion à WIFI via l'interface graphique sur l'image du serveur**

1. Connectez-vous au système Linux en utilisant l'une des méthodes suivantes :
   - Si la carte de développement est connectée à un câble réseau, vous pouvez vous connecter à distance via SSH.
   - Si la carte de développement est connectée via un port série de débogage, utilisez un terminal série pour vous connecter au système Linux (utilisez MobaXterm pour le logiciel série, car minicom ne peut pas afficher l'interface graphique).
   - Si la carte de développement est connectée à un moniteur HDMI, connectez-vous au système Linux via l'écran HDMI.

2. Entrez la `nmtui` commande dans le terminal pour ouvrir l'interface de connexion WIFI:

   ![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom:~$ nmtui
   ```

3. Sélectionnez «Activer une connexion» et appuyez sur Entrée :

   ![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. Choisissez le hotspot WIFI auquel vous voulez vous connecter et entrez le mot de passe. Après une connexion réussie, un astérisque -*- apparaît à côté du nom WIFI connecté :

   ![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

5. Utilisez le `ip addr show wlan0` commande pour afficher l'adresse IP WIFI:

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. Utilisez le `ping` commande pour tester la connectivité réseau WIFI. Vous pouvez interrompre le `ping` commande avec le raccourci Ctrl+C :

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
armsom@armsom:~$ service bluetooth start
# 2. Enter to bluetoothctl
armsom@armsom:~$ bluetoothctl
# 3. Input the below commands to connect
armsom@armsom:~$ power on
armsom@armsom:~$ agent on
armsom@armsom:~$ default-agent
armsom@armsom:~$ scan on
armsom@armsom:~$ pair yourDeviceMAC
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
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. Utilisez le `mount` commande pour monter le lecteur USB vers `/mnt` et afficher les fichiers sur le lecteur USB :
```
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```
4. Après le montage, utiliser le `df -h` commande pour vérifier l'utilisation de la capacité du lecteur USB et le point de montage:
```
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

##### Caméra USB {#sige-manual-usb-camera}

1. Préparer une USB caméra qui prend en charge le protocole UVC et le connecter au ArmSoM -Produits en bois USB port.

2. Utilisez `v4l2-ctl --list-devices` pour trouver le nœud de capture de la caméra USB. Cet exemple utilise `/dev/video40`.
```
armsom@armsom:~$ v4l2-ctl --list-devices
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
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ mount /dev/nvme0n1 temp
```

#### Audio {#sige-manual-audio}

Branchez le casque sur CN2.

Le système configure automatiquement la carte son analogique au démarrage. Les commandes ci-dessous la sélectionnent par son identifiant.

**Lister les cartes son**

```bash
aplay -l
arecord -l
```

Repérez `rockchipes8316` dans la liste des périphériques de lecture. Le numéro de carte peut changer au redémarrage.

**Tester les canaux gauche et droit**

La première commande teste chaque canal une fois. La seconde joue un extrait sur le canal droit. Vous pouvez remplacer le chemin par celui de votre fichier WAV.

```bash
speaker-test -D plughw:CARD=rockchipes8316,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8316,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

**Enregistrer le son**

:::tip Branchement du microphone

La carte comporte deux pastilles de test pour le microphone, `T34` et `T35`. Pour enregistrer avec le codec audio intégré, vous devez souder un microphone externe sur ces deux pastilles. La prise casque sert uniquement à la lecture.

:::

Parlez dans le microphone pendant cinq secondes.

```bash
arecord -D plughw:CARD=rockchipes8316,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

**Écouter l’enregistrement**

```bash
aplay -D plughw:CARD=rockchipes8316,DEV=0 /tmp/mic.wav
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
armsom@armsom:~$ cat /sys/class/hwmon/hwmon9/pwm1
```

#### PIN 40 {#sige-manual-40-pin}

Les produits Sige fournissent un en-tête 40-PIN GPIO compatible avec la plupart des capteurs du marché.   

##### Instructions pour les bras de fer {#sige-manual-wiring-armbian-instructions}

Télécharger le code de câblage de [Câblage-armbien](https://github.com/ArmSoM/wiring-armbian).

- Essaie la sortie de la `gpio readall` commande comme indiqué ci-dessous:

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

- Réglez la broche GPIO en mode sortie. Le troisième paramètre nécessite le numéro wPi correspondant à la broche.

```
armsom@armsom:~$ sudo gpio mode 2 out
```

- Définissez la broche GPIO pour obtenir un niveau bas. Après réglage, vous pouvez mesurer la tension sur la broche avec un multimètre; si elle lit 0V, le niveau bas est réglé avec succès.

```
armsom@armsom:~$ sudo gpio write 2 0
```

- Réglez la broche GPIO pour obtenir un niveau élevé. Après le réglage, vous pouvez mesurer la tension sur la broche avec un multimètre; si elle lit 3.3V, le niveau élevé est réglé avec succès.

```
armsom@armsom:~$ sudo gpio write 2 1
```

- La méthode de configuration pour les autres broches est similaire ; il suffit de changer le numéro wPi en numéro correspondant de la broche.

#### RGB LED {#sige-manual-rgb-led}

Sige dispose de deux LEDs indicateurs d'utilisateur: une LED verte et une LED rouge. 

- LED verte de l'utilisateur  
  Indique constamment l'exécution du noyau par défaut.   

- Utilisateur Red LED Off par défaut, peut être contrôlé par l'utilisateur.  

Les utilisateurs peuvent contrôler avec des commandes :   

```  
armsom@armsom:~$ sudo su
armsom@armsom:~$ echo timer > /sys/class/leds/red/trigger
armsom@armsom:~$ echo activity > /sys/class/leds/red/trigger
```

#### RTC {#sige-manual-rtc}

- Le sige est composé d'un **hymne8563** Une puce du CCF.  
- D'abord, insérez la batterie RTC en utilisant l'en-tête 2-pin pour alimenter le circuit d'alimentation du circuit d'alimentation.
- Notez que nous devons garder la batterie du RTC dans le connecteur du RTC et confirmer le dispositif rtc hym8563 qui a été créé. 

```bash 
armsom@armsom:~$ dmesg | grep rtc
[ 6.407133] rtc-hym8563 6-0051: rtc information is valid  
[ 6.412731] rtc-hym8563 6-0051: registered as rtc0  
[ 6.413779] rtc-hym8563 6-0051: setting system clock to 2022-06-22T01:22:26 UTC (1655860946)  
```

- Trouvez rtc0, puis utilisez les commandes suivantes pour définir l'heure du système et synchroniser vers rtc0 :  

```bash
armsom@armsom:~$ hwclock -r
2023-11-03 10:32:40.461910+00:00  
armsom@armsom:~$ date
Fri 3rd Nov 10:33:12 UTC 2023
armsom@armsom:~$ hwclock -w
armsom@armsom:~$ hwclock -r
armsom@armsom:~$ poweroff
```

- Éteignez la batterie RTC pendant les minutes 10+, insérez la batterie à nouveau et démarrez Sige7, et vérifiez si RTC est synchronisé avec l'horloge système:   

```bash
armsom@armsom:~$ hwclock -r
2023-11-03 10:35:40.461910+00:00  
armsom@armsom:~$ date
Fri 3rd Nov 10:36:01 UTC 2023
```

#### MIPI-CSI {#sige-manual-mipi-csi}

| Port | Module caméra | Résolution et cadence du capteur |
| --- | --- | --- |
| MIPI-CSI0 · CAM0 (J12) | [ArmSoM Camera Module 1 (OV13850)](#sige-manual-using-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI0 · CAM0 (J12) | [SC132GS (DC132, couleur)](#sige-manual-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| MIPI-CSI1 · CAM1 (J25) | [ArmSoM Camera Module 1 (OV13850)](#sige-manual-using-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI1 · CAM1 (J25) | [SC132GS (DC132, couleur)](#sige-manual-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Attention

**Coupez l’alimentation avant de brancher ou de débrancher la nappe.** Désactivez `PWM13-M2` (broche 31 de J4) pour utiliser l’OV13850 sur J25.

:::

**Activer la caméra en ligne de commande (tous les systèmes)**

Dans le fichier de démarrage, retirez le `#` en début de ligne pour le port et le module utilisés. Mettez en commentaire les autres lignes de caméra de ce port.

```bash
sudo nano /boot/uEnv/uEnvarmsom-sige7.txt
```

```ini
# MIPI-CSI0 · CAM0 (J12)
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-ov13850-csi0-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-sc132gs-csi0-overlay.dtbo

# MIPI-CSI1 · CAM1 (J25)
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-ov13850-csi1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-sc132gs-csi1-overlay.dtbo
```

**Menu graphique · ArmSoM OS uniquement**

Exécutez `sudo armsom-overlay` dans un terminal. Utilisez les flèches ↑/↓ et la barre d’espace pour décocher l’ancien module et sélectionner le nouveau sur le même port. Appuyez sur Esc, sélectionnez **OK** dans **Review**, puis appuyez sur Enter. Consultez le [guide des overlays](/advanced-manual/overlay#menu-config).

Après avoir enregistré les modifications par l’une ou l’autre méthode, exécutez `sudo reboot`. Si l’overlay est absent, mettez à jour le noyau et les fichiers de l’arbre de périphériques de la carte.

<span id="camera-list" className="armsom-section-anchor" />

**Identifier les caméras et les nœuds vidéo**

```bash
armsom-camera list
```

<details>
<summary>Exemple de sortie</summary>

```text
ov13850-m00  OV13850  J12  /dev/video22  /dev/v4l-subdev2
  2112x1568 @ 30 fps  (default 30 fps)
  4224x3136 @ 7.5 fps
sc132gs-m01  SC132GS  J25  /dev/video31  /dev/v4l-subdev7
  1080x1280 @ 15, 25, 30, 60, 120 fps  (default 60 fps)
  ISP scale (preview/photo/video only): 540x640@30, 540x640@60
```

</details>

Repérez le nœud `/dev/videoN` par modèle et connecteur et utilisez-le dans les commandes ci-dessous.

<details>
<summary>Installer les outils de capture si nécessaire</summary>

Si la commande `gst-launch-1.0` est introuvable, exécutez les commandes suivantes.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Les éditions bureau et Server permettent la capture photo et vidéo. L’aperçu nécessite un bureau graphique. Quittez avec `Ctrl+C`. Arrêtez toutes les captures avant de changer de mode.

##### ArmSoM Camera Module 1 (OV13850) {#sige-manual-using-armsom-camera-module1}

[ArmSoM Camera Module 1](/armsom-camera-module1)

**Mode au démarrage · 2112×1568 @ 30 fps**

L’exposition automatique peut réduire la cadence et allonger l’enregistrement pour un même nombre d’images.

<span id="sige-manual-capture-images-using-v4l2-ctl" className="armsom-section-anchor" />

**Capturer une image JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

<span id="sige-manual-record-video-using-gst-launch-10" className="armsom-section-anchor" />

**Enregistrer en H.264 (MP4, 300 images)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**Aperçu sur le bureau (taille de la fenêtre : 1056×784)**

```bash
gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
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
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**Enregistrer environ 10 secondes de vidéo H.264 (MP4)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=60 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**Aperçu sur le bureau (taille de la fenêtre : 1056×784)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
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

##### SC132GS (DC132) {#sige-manual-sc132gs}

**Mode au démarrage · 1080×1280 @ 60 fps**

**Capturer une image JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=120 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs.jpg
```

**Enregistrer environ 10 secondes de vidéo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=600 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs.mp4
```

**Aperçu sur le bureau (taille de la fenêtre : 756×896)**

```bash
gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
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
gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**Enregistrer environ 10 secondes de vidéo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**Aperçu sur le bureau (taille de la fenêtre : 756×896)**

```bash
gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
    videoconvert ! ximagesink sync=false
```

**Rétablir le mode par défaut**

À 120 fps, les cœurs rapides passent automatiquement en mode performance. Après la capture, changez de cadence ou exécutez `reset` pour rétablir la gestion de fréquence précédente.

```bash
sudo armsom-camera reset --camera sc132gs --all
```

</details>

:::tip

Sur le bureau Debian 12, Cheese et guvcview permettent aussi de choisir la caméra et le mode. Voir [Applications de caméra ArmSoM](/advanced-manual/armsom-camera).

:::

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

armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies // Get current supported CPU frequencies
408000 600000 816000 1008000 1200000 1416000 1608000 1800000 2016000 2208000 2400000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors // Get CPU operating modes
conservative ondemand userspace powersave performance schedutil 
```

La valeur par défaut est le mode de calibrage automatique de fréquence : scheduil (pour restaurer, régler ce mode).

###### Configuration manuelle de fréquence fixe {#sige-manual-manual-fixed-frequency-settings}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 2016000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set frequency to 2016000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq  # Verify if set successfully
2016000
```
Les deux autres groupes CPU peuvent être définis de la même façon en utilisant les nœuds correspondants.

##### GPU Fréquence fixe {#sige-manual-gpu-fixed-frequency}
###### Piste du nœud GPU {#sige-manual-gpu-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/fb000000.gpu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_frequencies  // Get supported GPU frequencies
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000 200000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_governors // Get GPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
La valeur par défaut est le mode de calibrage automatique de fréquence : simple_ondemand (pour restaurer, régler ce mode).

###### Configuration manuelle de fréquence fixe {#sige-manual-manual-fixed-frequency-settings-1}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1000000000 | sudo tee /sys/class/devfreq/fb000000.gpu/userspace/set_freq > /dev/null  # Set frequency to 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq  // Verify if set successfully
1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/load   // Check GPU load
28@300000000Hz
```

##### DDR Fréquence fixe {#sige-manual-ddr-fixed-frequency}
###### Voie de nœuds de DDR {#sige-manual-ddr-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/dmc/
available_frequencies  cur_freq  downdifferential  load      min_freq  polling_interval  subsystem      target_freq  trans_stat  upthreshold
available_governors    device    governor          max_freq  name      power             system_status  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_frequencies // Get supported DDR frequencies
528000000 1068000000 1560000000 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_governors // Get DDR operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
La valeur par défaut est le mode de calibrage automatique de fréquence : dmc_ondemand (pour restaurer, régler ce mode).

###### Configuration manuelle de fréquence fixe {#sige-manual-manual-fixed-frequency-settings-2}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/dmc/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 2112000000 | sudo tee /sys/class/devfreq/dmc/userspace/set_freq > /dev/null  # Set frequency to 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq   // Verify if set successfully
2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/load  // Check DDR load
7@528000000Hz
```

##### Fréquence NPU fixe {#sige-manual-npu-fixed-frequency}
###### Piste du nœud NPU {#sige-manual-npu-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat  userspace
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_frequencies     // Get supported NPU frequencies
200000000 300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_governors // Get NPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
La valeur par défaut est le mode de calibrage automatique de fréquence : simple_ondemand (pour restaurer, régler ce mode).

###### Configuration manuelle de fréquence fixe {#sige-manual-manual-fixed-frequency-settings-3}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1000000000 | sudo tee /sys/class/devfreq/fdab0000.npu/userspace/set_freq > /dev/null  # Set frequency to 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq  // Verify if set successfully
1000000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load  # Check NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

#### Modes de performance {#sige-manual-performance-modes}

```
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/dmc/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null
```

<!-- SIGE_MANUAL_END -->

<span id="doc-section-5" className="armsom-section-anchor" />

## Certificat de produit {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

![sige7-sige7-ce-fc-rohs](/img/sige/sige7-ce-fc-rohs.jpeg)

<div className="armsom-image-caption">Sige7-sige7-ce-fc-rohs</div>


<span id="doc-section-6" className="armsom-section-anchor" />

## État des approvisionnements {#supply-statement}

Le ArmSoM-Sige7 sera produit au moins jusqu'en janvier 2034.

## Acheter des échantillons  {#purchase-samples}
ArmSoM boutique en ligne : [https://www.armsom.org/product-page/sige7](https://www.armsom.org/product-page/sige7)

ArmSoM Boutique en ligne Aliexpress : [https://aliexpress.com/item/3256806184323776.html](https://aliexpress.com/item/3256806184323776.html)

ArmSoM Boutique Taobao : [https://item.taobao.com/item.htm?id=757023687970](https://item.taobao.com/item.htm?id=757023687970)

OEM et ODM, veuillez contacter : sales@armsom.org

## Que disent les autres sur le Sige7 ? {#what-do-others-say-about-the-sige7}

- [bras](https://www.arm.com/zh-TW/architecture/system-architectures/systemready-certification-program/ir): SystemReady IR est adapté pour répondre aux besoins de l'écosystème Linux/BSD embarqué sur des systèmes basés sur des SoCs Arm embarqués.
- [Logiciel cnx](https://www.cnx-software.com/2024/01/30/banana-pi-bpi-m7-thin-rockchip-rk3588-sbc-dual-2-5gbe-m-2-nvme-storage-hdmi-2-1): ArmSoM-Sige7 – Un Rockchip mince RK3588 SBC avec double 2.5GbE, M.2 NVMe stockage, HDMI 2.1, et plus
- [contrôle de l'ordinateur portable](https://www.notebookcheck.net/Banana-Pi-BPI-M7-debuts-as-new-Pico-ITX-sized-single-board-computer-with-8K-video-outputs.768533.0.html): ArmSoM-Sige7 commence comme nouveau Pico-ITX format mono-ordinateur avec des sorties vidéo 8K
- [liliputage](https://liliputing.com/banana-pi-bpi-m7-router-board-now-available-for-165-rk3588-processor-dual-2-5-gb-ethernet-wifi-6-and-bt-5-2): carte routeur ArmSoM-Sige7 disponible pour $165 (processeur RK3588, double Ethernet 2.5 Gb, WiFi 6 et BT 5.2)
- [sesfoss](https://itsfoss.com/arosom-sige7-review/): Ce SBC met la Raspberry Pi 5 à l'abri
- [électronique-lab](https://www.electronics-lab.com/armsom-sige7-review-a-rockchip-rk3588-sbc-with-dual-2-5gbe-ethernet-nvme-storage-and-triple-display-output): ArmSom Sige7 Review- A Rockchip RK3588 SBC avec double 2.5GbE Ethernet, stockage NVMe et sortie triple affichage
- [Magazinmehatronika](https://magazinmehatronika.com/banana-pi-bpi-m7-a-k-a-armsom-sige7-recenzija): Armsom Sige7 recenzija
- [sk](https://www.sk.rs/arhiva/clanak/33374/armsom-sige7-lici-na-bananu-ali-nije): Armom Sige7
- [Techniquement incertain](https://www.youtube.com/watch?v=Cw91DFgMFQQ): ArmSoM Sige7 vs Raspberry Pi 5 : L'ultime bataille d'un conseil d'administration – Qui règne le Suprême ?
- [- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -](https://habr.com/ru/companies/selectel/articles/774782/): Une seule carte qui prend en charge 32 GB de RAM. C'est quoi, ce truc ?
- [Platima Tinkers](https://www.youtube.com/watch?v=dwth8_nQvG4): ArmSoM Forge1 et Sige7 - Le meilleur ARM SBC que j'ai jamais testé !
- [Comparaison sbc](https://sbc.compare/18-armsom-sige7-8gb): Comparaison des repères Sige7 sur sbc.compare

## Cas d'utilisation {#use-case}

- [Optimiser le SBC Rockchip RK3588 pour le frégate NVR : CPU, GPU, NPU et VPU.](https://medium.com/@beegeenz/optimising-the-rockchip-rk3588-sbc-for-frigate-nvr-cpu-gpu-npu-and-vpu-offloading-ee226ee85cf1): Optimisation du Rockchip RK3588 SBC pour la Frigate NVR : CPU, GPU, NPU et VPU.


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
