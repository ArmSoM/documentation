---
title: "ArmSoM Sige5 Ohio RK3576 Documentation informatique à un seul service"
description: "ArmSoM Sige5 est un ordinateur mono-board RK3576 pour le développement de bords AI et Linux embarqué, avec un processeur 8-core, jusqu'à la performance NPU 6 TOPS, double Ethernet Gigabit, Wi-Fi 6 et interfaces d'extension."
keywords: [ArmSoM Sige5, RK3576 SBC, edge AI computer, single-board computer, embedded Linux]
sidebar_label: "Sige5"
sidebar_position: 2
slug: /armsom-sige5
image: /img/sige/sige5.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige5" className="armsom-section-anchor" />

<ProductIntro model="sige5" title="Introduction du produit: Sige5" />

Voyons voir Sige5 en 5 minutes.

<span id="product-introduction" className="armsom-section-anchor" />

## Aperçu général {#overview}

ArmSoM-Sige5 adopte la deuxième génération 8 nm plate-forme haute performance AIOT Rockchip RK3576 , avec un 6 TOPS puissance de calcul NPU et support jusqu'à 16GB De la mémoire. Il soutient 4 Encodage vidéo K et décodage, offre de riches interfaces, y compris les ports Ethernet double gigabit, WiFi 6 & BT5, et diverses sorties vidéo. Compatible avec plusieurs systèmes d'exploitation, il est adapté aux PC basés sur ARM, aux périphériques informatiques de bord, aux périphériques Internet mobiles personnels et aux autres applications multimédias numériques.

![ArmSoM-sige5](/img/sige/sige5.png)

<div className="armsom-image-caption">ArmSoM-sige5</div>


:::tip
 Rockchip RK3576
- [ArmSoM-Sige5](./armsom-sige5) Ordinateur de table unique;
- [ArmSoM-CM5](./armsom-cm5) Module de calcul RK3576 CM5, [ArmSoM-CM5-IO](./armsom-cm5#cm5-io) Tableau d'IR de la compagnie CM5;

En exploitant un écosystème robuste et une variété d'accessoires d'expansion, ArmSoM aide les utilisateurs à passer facilement du concept au prototype à la production de masse, en faisant une plateforme créative idéale pour les fabricants, les rêveurs et les amateurs. 
:::

### Paramètres clés {#key-parameter}

- **SoC**: Rockchip RK3576
- **CPU**: Intégré avec quatre cœurs Cortex-A72 @ 2.2GHz et quatre cœurs Cortex-A53 @ 1.8GHz, ainsi qu'un co-processeur NEON séparé.
- **GPU**: ARM Mali G52 MC3 GPU
- **NPU**: Jusqu'à 6 TOPs puissance de calcul (INT8), supporte les opérations mixtes INT4/INT8/INT16.
- **VPU/Codec**:
  - **Décodage du matériel**: Supporte H.264, H.265, VP9, AV1 et AVS2 jusqu'à 8K@30fps ou 4K@120fps, et le décodage JPEG de haute qualité jusqu'à 4K@60fps.
  - **Encodage du matériel**: Prise en charge de H.264 et H.265, JPEG jusqu'à 4K@60fps.
- **RAM**: 8/16GB 32-bit LPDDR4x. RK3576 supporte un maximum de 16GB.
- **Flash**: 32/64/128GB eMMC.
- **WIFI/BT**: embarqués IEEE 802.11a/b/g/n/ac/ax WIFI6 et BT5.3 [Syn43752](https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo)
- **Tension de fonctionnement**: Large plage de tension d'entrée, de 5V à 23V (erreur de tension ±5%).
- **Température de fonctionnement**: 0°C à 80°C
- **Systèmes d'exploitation**:
  - **Support officiel Rockchip**: Android 14, Debian 12, Buildroot
  - **Soutien de tiers**: Armbian
- **PCB**: Conception de panneaux PCB de couche 8
- **Poids**: 43g
- **Dimensions**: 92mm × 62mm x 14.6mm


<span id="doc-section-1" className="armsom-section-anchor" />

## Début {#getting-started}

<a href="#sige-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>Manuel de l'utilisateur Sige5</h2>
            <p>Comment commencer à utiliser votre Sige</p>
        </div>
    </div>
</a>





<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Matériel {#hardware}

### Interface matérielle {#hardware-interface}

![ArmSoM-Sige5 front & back](/img/sige/sige5-layout-1.jpg)

<div className="armsom-image-caption">ArmSoM-Sige5 avant &amp; arrière</div>

![ArmSoM-sige7-Metal-shell](/img/sige/sige7-Metal-shell.jpeg)

<div className="armsom-image-caption">ArmSoM-sige7-Coque-métal</div>


:::tip
 Il y a deux ports de type C identiques sur Sige5, mais seul le port de type C (PD seulement) est pour l ' entrée de puissance. 
:::

### Spécifications matérielles {#hardware-spec}

<details>
    <summary>
        Spécifications matérielles Sige5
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
            <th><li>RockChip RK3576</li></th>
        </tr>
       <tr>
             <th>CPU</th>
             <th><li>RK3576 Quad-core Cortex-A72@ 2.2GHz et Quad-core Cortex-A53@ 1.8GHz, 8nm process</li></th>
         </tr>
         <tr>
             <th>GPU</th>
             <th><li>ARM Mali G52 MC3 GPU</li><li>Entièrement compatible avec OpenGL ES 1.1, 2.0 et 3.2, OpenCL jusqu'à 2.0 et Vulkan 1.1</li><li>Le moteur matériel dédié 2D avec MMU maximisera les performances d'affichage et assure un fonctionnement très fluide. </li></th>
         </tr>
         <tr>
             <th>NPU</th>
             <th><li>6 TOPS@INT8</li><li>Soutient les opérations hybrides INT4, INT8, INT16, FP16, BF16 et TF32</li><li>Supporte les cadres d'apprentissage profond : TensorFlow, Caffe, Tflite, Pytorch, Onnx NNAndroid NN, etc. </li></th>
         </tr>
         <tr>
            <th>VPU/Codec</th>
            <th><li>Le décodeur vidéo prend en charge H.264, H.265, VP9, AV1 et AVS2 jusqu'à 8K@30fps ou 4K@120fps, et le décodage JPEG de haute qualité jusqu'à 4K@60fps.</li><li>Encodeur vidéo prend en charge H.264 et H.265,JPEG jusqu'à 4K@60fps.</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>ISP canal 1, 16 millions de pixels</li></th>
        </tr>
       <tr >
            <th>RAM</th>
            <th><li>8GB/16GB(max 16GB )32bit LPDDR4/LPDDR4x</li></th>
        </tr>
        <tr >
            <th>Flash</th>
            <th><li>32GB/64GB/128GB eMMC</li><li>Prise en charge de l'extension de carte MicroSD</li><li>M.2 M-KEY Socket:PCIe2.1 NVMe SSD</li></th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>Interface 1x M.2 Key M (PCIe 2.1, 1-lane), SSD extensible: Type 2280/2260/2242/2230</li></th>
        </tr>
        <tr>
            <th>Réseau</th>
            <th>
                <li>Port Ethernet Gigabit 2x</li>
                <li>A bord de l'IEEE 802.11a/b/g/n/ac/ax WIFI6 et BT5.3  <a href="https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo">Syn43752</a></li>
            </th>
        </tr>
        <tr>
            <th>Sortie vidéo</th>
            <th><li>1x HDMI OUT2.1, prend en charge 4K@120fps</li><li> 1x MIPI DSI, résolution maximale jusqu'à 2K@60fps</li><li>1x DP1.4, résolution maximale jusqu'à 4K@120fps </li></th>
        </tr>
        
        <tr>
            <th>Vidéo en</th>
            <th><li>2x 4-lane MIPI CSI, jusqu'à 2.5Gbps par voie</li></th>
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
            <th><li>Interface de ventilateur 1x 5V</li><li>Connecteur de batterie 1x pour puce RTC de faible puissance LK8563S </li><li>LEDs 2x - LED verte clignote sur le démarrage du système, LED rouge contrôlable par l'utilisateur</li></th>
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
            <th><li>Officiel:Android 14.0,Debian12,Buildroot</li><li>3rd Party:Armbian</li></th>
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

<details id="board-40pin">
    <summary>
        En-tête 40-PIN
    </summary>


![ArmSoM SIGE5 40Pin](/img/board-pinouts/sige5-40pin.svg)

[Ouvrir le picotement complet](/img/board-pinouts/sige5-40pin.svg)

Cocher le schéma V1.3. Les chiffres du diagramme sont des broches physiques. NC signifie non connecté; DNP signifie non peuplé. Les fonctions alternatives nécessitent une configuration du système correspondante; les anciens numéros GPIO ne sont pas des offsets de ligne Linux gpiochip.

<div className='gpio_style'>

| Numéro GPIO (légère) | Fonction | Pin physique | Pin physique | Fonction | Numéro GPIO (légère) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 111 | GPIO3_B7 / I2C4_SDA_M3 / UART3_CTSN_M1 / UART2_RX_M2 / SAI1_SDI0_M1 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 112 | GPIO3_C0 / I2C4_SCL_M3 / UART3_RTSN_M1 / UART2_TX_M2 / SAI1_SDO3_M1 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 100 | GPIO3_A4 / PWM1_CH0_M3 / SPI2_CLK_M2 / UART1_CTSN_M2 / SAI4_SDI_M1 | <div className='green'>7</div> | <div className='green'>8</div> | GPIO0_D4 / JTAG_TCK_M1 / UART0_TX_M0 | 28 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | GPIO0_D5 / JTAG_TMS_M1 / UART0_RX_M0 | 29 |
| — | NC | <div className='black'>11</div> | <div className='green'>12</div> | GPIO0_C6 / SPI0_CSN0_M0 / I2C3_SCL_M1 / SAI0_SCLK_M1 | 22 |
| — | NC | <div className='black'>13</div> | <div className='black'>14</div> | GND | — |
| — | NC | <div className='black'>15</div> | <div className='green'>16</div> | GPIO2_B7 / I2C8_SDA_M2 / UART8_CTSN_M1 / UART7_RX_M0 / SAI0_LRCK_M0 | 79 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | GPIO2_B6 / I2C8_SCL_M2 / UART8_RTSN_M1 / UART7_TX_M0 / SAI0_SCLK_M0 | 78 |
| 149 | GPIO4_C5 / PWM2_CH5_M1 / UART6_RX_M3 / SPI4_MOSI_M0 / I2C3_SDA_M3 / SAI4_SDO_M2 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 150 | GPIO4_C6 / PWM2_CH2_M1 / CAN1_TX_M1 / SPI4_MISO_M0 / I2C6_SCL_M3 / SAI4_SDI_M2 | <div className='green'>21</div> | <div className='green'>22</div> | SARADC_VIN4 | — |
| 151 | GPIO4_C7 / PWM2_CH3_M1 / CAN1_RX_M1 / SPI4_CLK_M0 / I2C6_SDA_M3 / SAI4_SCLK_M2 | <div className='green'>23</div> | <div className='green'>24</div> | GPIO4_C4 / PWM2_CH6_M1 / UART6_TX_M3 / SPI4_CSN0_M0 / I2C3_SCL_M3 / DP_HPDIN_M0 / SAI4_LRCK_M2 | 148 |
| — | GND | <div className='black'>25</div> | <div className='black'>26</div> | NC | — |
| 104 | GPIO3_B0 / PWM0_CH0_M3 / SPI2_MOSI_M2 / UART10_RX_M0 / SAI4_MCLK_M1 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO2_D6 / PWM2_CH6_M2 / I3C1_SDA_PU_M0 / UART9_RTSN_M0 / SPDIF_RX0_M2 / SAI3_MCLK_M2 | 94 |
| 119 | GPIO3_C7 / SPI1_CLK_M2 / UART8_RTSN_M0 / SAI1_SCLK_M1 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 124 | GPIO3_D4 / I2C3_SCL_M2 / SPI3_CLK_M1 / UART5_RX_M0 / SAI1_SDI1_M1 | <div className='green'>31</div> | <div className='black'>32</div> | NC | — |
| 95 | GPIO2_D7 / PWM2_CH7_M2 / SPI3_CSN1_M0 / UART9_CTSN_M0 / SPDIF_TX0_M2 / SAI0_SDO3_M0 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 20 | GPIO0_C4 / PWM0_CH0_M0 / UART10_TX_M2 / PDM0_CLK0_M0 / SAI0_MCLK_M1 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO0_C7 / SPI0_CLK_M0 / I2C3_SDA_M1 / SAI0_LRCK_M1 | 23 |
| 96 | GPIO3_A0 / I2C7_SCL_M1 / SPI3_CLK_M0 / UART3_TX_M0 / SAI3_SCLK_M2 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO0_D0 / SPI0_MOSI_M0 / PDM0_SDI0_M0 / SAI0_SDI0_M1 | 24 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO0_C5 / I3C0_SDA_PU_M0 / UART10_RX_M2 / DP_HPDIN_M1 / SAI0_SDO0_M1 | 21 |

</div>
</details>

<details>
    <summary>
        MIPI CSI0
    </summary>
Connecteur FPC 0.5mm (J12)

| Épingle | MIPI-CSI | Descriptif |
 :--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16,24,25,26,27,32,33        |  GND       |   Sol de puissance et sol de signal |
|2     | MIPI_DPHY_CSI1_RX_D3N   |     MIPI RX Lane3 iuput N |
|3     | MIPI_DPHY_CSI1_RX_D3P   |   MIPI RX Lane3 iuput P |
|5     | MIPI_DPHY_CSI1_RX_D2N |   MIPI RX Lane2 iuput N |
|6     | MIPI_DPHY_CSI1_RX_D2P|   MIPI RX Lane2 iuput P |
|8     | MIPI_DPHY_CSI2_RX_CLKN|   MIPI RX Horloge iuput N |
|9     | MIPI_DPHY_CSI2_RX_CLKP |   MIPI RX Horloge iuput P |
|11    |  MIPI_DPHY_CSI1_RX_D1N |   MIPI RX Lane1 iuput N |
|12    | MIPI_DPHY_CSI1_RX_D1P |   MIPI RX Lane1 iuput P |
|14    | MIPI_DPHY_CSI1_RX_D0N|    MIPI RX Lane0 iuput N |
|15    | MIPI_DPHY_CSI1_RX_D0P |    MIPI RX Lane0 iuput P |
|17    | MIPI_DPHY_CSI1_RX_CLKN|   MIPI RX Horloge iuput N |
|18    | MIPI_DPHY_CSI1_RX_CLKP|  MIPI RX Horloge iuput P |
|19    | MIPI_CSI1_RX_XVS        |    |
|20    | MIPI_DPHY_CSI2_CAM_CLKOUT_CON |    1.8V, sortie de la carte pour capteur |
|21    | MIPI_CSI1_RX_XHS        |    |
|22    | MIPI_DPHY_CSI1_CAM_CLKOUT |   1.8V, sortie de la carte pour capteur |
|23    | MIPI_DPHY_CSI1_PDN_H(GPIO3_D0) |    1.8V, GPIO |
|24    | I2C5_SCL_M3_MIPI_CSI1 |   1.8V, I2C Horloge, tiré jusqu'à 1.8V avec 2.2K sur sige5 |
|25    | I2C5_SDA_M3_MIPI_CSI1 |  1.8V, I2C Horloge, tiré jusqu'à 1.8V avec 2.2K sur sige5 |
|26    | MIPI_DPHY_CSI2_PDN_H(GPIO3_C7)|  1.8V, GPIO |
|27    | MIPI_DPHY_CSI1/2_RST(GPIO3_C6)|   3.3V, GPIO |
|28,29 | VCC_RX|   Puissance ouput 3.3V |
|30,31 | VCC_5V0|   Puissance ouput 5V |
</details>

<details>
    <summary>
        MIPI CSI1
    </summary>
Connecteur FPC 0.5mm(J25)

|Épingle |   MIPI-CSI |   Descriptif   |
|:--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16,24,25,26,27,32,33        |  GND       |   Sol de puissance et sol de signal |
|2     | MIPI_DPHY_CSI1_RX_D3N   |     MIPI RX Lane3 iuput N |
|3     | MIPI_DPHY_CSI1_RX_D3P                  |   MIPI RX Lane3 iuput P |
|5          | MIPI_DPHY_CSI1_RX_D2N |   MIPI RX Lane2 iuput N |
|6          | MIPI_DPHY_CSI1_RX_D2P|   MIPI RX Lane2 iuput P |
|8          | MIPI_DPHY_CSI2_RX_CLKN|   MIPI RX Horloge iuput N |
|9         | MIPI_DPHY_CSI2_RX_CLKP |   MIPI RX Horloge iuput P |
|11         |  MIPI_DPHY_CSI1_RX_D1N |   MIPI RX Lane1 iuput N |
|12         | MIPI_DPHY_CSI1_RX_D1P |   MIPI RX Lane1 iuput P |
|14         | MIPI_DPHY_CSI1_RX_D0N|    MIPI RX Lane0 iuput N |
|15         | MIPI_DPHY_CSI1_RX_D0P |    MIPI RX Lane0 iuput P |
|17         | MIPI_DPHY_CSI1_RX_CLKN|   MIPI RX Horloge iuput N |
|18         | MIPI_DPHY_CSI1_RX_CLKP|  MIPI RX Horloge iuput P |
|19         | MIPI_CSI1_RX_XVS        |    |
|20         | MIPI_DPHY_CSI2_CAM_CLKOUT_CON |    1.8V, sortie de la carte pour capteur |
|21         | MIPI_CSI1_RX_XHS        |    |
|22         | MIPI_DPHY_CSI1_CAM_CLKOUT |   1.8V, sortie de la carte pour capteur |
|23         | MIPI_DPHY_CSI1_PDN_H(GPIO3_D0) |    1.8V, GPIO |
|24         | I2C5_SCL_M3_MIPI_CSI1 |   1.8V, I2C Horloge, tiré jusqu'à 1.8V avec 2.2K sur sige5 |
|25         | I2C5_SDA_M3_MIPI_CSI1 |  1.8V, I2C Horloge, tiré jusqu'à 1.8V avec 2.2K sur sige5 |
|26         | MIPI_DPHY_CSI2_PDN_H(GPIO3_C7)|  1.8V, GPIO |
|27         | MIPI_DPHY_CSI1/2_RST(GPIO3_C6)|   3.3V, GPIO |
|28,29      | VCC_RX|   Puissance ouput 3.3V |
|30,31      | VCC_5V0|   Puissance ouput 5V |
</details>

<details>
    <summary>
       MIPI DSI
    </summary>
Connecteur FPC 0.5mm (J23)

|Épingle |   MIPI-DSI  |   Descriptif     |
 :--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16,27,33,34      | GND                |   Puissance et signal au sol | 
|2                            | MIPI_DPHY_DSI_TX_D0N  |  MIPI1 TX Lane0 ouput N | 
|3                            | MIPI_DPHY_DSI_TX_D0P      |   MIPI1 TX Lane0 ouput P |
|5                            | MIPI_DPHY_DSI_TX_D1N        |    MIPI1 TX Lane1 ouput N |
|6                            | MIPI_DPHY_DSI_TX_D1P         |   MIPI1 TX Lane1 output P | 
|8                            | MIPI_DPHY_DSI_TX_CLKN   |   Détecteur MIPI1 TX | 
|9                            | MIPI_DPHY_DSI_TX_CLKP           |    MIPI1 TX Clock ouput P |
|11                           | MIPI_DPHY_DSI_TX_D2N                |   MIPI1 TX Lane2 output N |
|12                           | MIPI_DPHY_DSI_TX_D2P                |   MIPI1 TX Lane2 output P |
|14                           | MIPI_DPHY_DSI_TX_D3N |   MIPI1 TX Lane3 ouput N | 
|15                           | MIPI_DPHY_DSI_TX_D3P |   MIPI1 TX Lane3 ouput P | 
|17                           | LCD_BL_PWM1_CH1_M0  |   1.8V, GPIO/PWM |
|18,19                        | VCC3V3_LCD |   Puissance ouput 3.3V | 
|20                           | LCD_RESET|   1.8V, GPIO |
|21                           | /NC |   Pas de connexion | 
|22                           | LCD_BL_EN_H  |   3.3V, GPIO |
|23                           | I2C0_SCL_M1_TP |  1.8V, I2C Horloge, tiré jusqu'à 1.8V avec 2.2K sur sige5 |
|24                           | I2C0_SDA_M1_TP |  1.8V, I2C Données, extraites jusqu'à 1.8V avec 2.2K sur sige5 |
|25                           | TP_INT_L   |    1.8V, GPIO |
|26                           | TP_RST_L  |   1.8V, GPIO |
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
Connecteur 0.8mm(J26)

|Épingle        | Attribution  | Descriptif|
 :--------: | :---------: | :--------: | 
|1          | +         | Pôle positif      |
|2          | -         | Pôle négatif    |
</details>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ressources {#resourcess}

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
            <h2>noyau</h2>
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
            <h2> uboot</h2>
            <p>ArmSoM/u-boot</p>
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
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 pour Sige5:** <br/>Images système Debian 12 (Bookworm). Ouvrez le dossier correspondant du produit dans le lecteur partagé; les versions disponibles et les variantes de bureau sont listées là. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android14 pour Sige5 :** <br/>Rendez votre appareil plus personnel, protégé et accessible avec la dernière mise à jour OS. Amélioration de la qualité des photos, de nouveaux thèmes et fonds d'écran générés par l'IA. Mise à jour de la confidentialité pour votre santé, sécurité et données. Et des fonctionnalités d'accessibilité élargies. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS pour Sige5:** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) images système. Sélectionnez l'image correspondante dans le dossier produit du lecteur partagé. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Système de tiers   {#third-party-system}

| logo  | Descriptif  | Télécharger|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian pour Sige5 :** <br/>  Armbian est un cadre de construction informatique qui permet aux utilisateurs de créer des images prêtes à utiliser avec des noyaux de travail dans des configurations d'espaces variables pour différents ordinateurs à carte unique. Il fournit diverses images pré-construire pour certaines cartes prises en charge. Ce sont généralement Debian ou Ubuntu aromatisés. | [image armbian](https://armbian.com/boards/armsom-sige5)     |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **ubuntu-rockchip pour Sige5 :** <br/> Ce projet vise à fournir une expérience Ubuntu par défaut pour les appareils Rockchip RK3588. Commencez dès aujourd'hui avec un serveur Ubuntu ou une image de bureau pour un environnement familier. | [image ubuntu-rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
|[lede](https://github.com/coolsnowwolf/lede) | **lede pour Sige5 :** <br/>lede est un système Linux intégré hautement modulaire et automatisé avec de puissants composants réseau et une évolutivité. |[Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

### Matériel  {#hardware-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>Sige5 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Sige5 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>SMD Sige5</h2>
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

<!-- SIGE_MANUAL_START -->
<span id="sige-manual" />

:::note
 Le manuel complet de la famille Sige est inclus ci-dessous. Les interfaces varient selon le modèle; utilisez les spécifications matérielles de cette page pour sélectionner les sections applicables. Les étiquettes et exemples originaux des modèles sont conservés. 
:::

<span id="product-manual" className="armsom-section-anchor" />

## Manuel de l'utilisateur Sige5 {#sige-manual-sige-family-user-manual}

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

- Pour une caméra ou un écran MIPI, utilisez le [Camera Module 1](./armsom-camera-module1) ou le [Display 10 HD](./armsom-display-10-hd).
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

<span id="doc-section-6" className="armsom-section-anchor" />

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

Affichez les cartes son détectées par le système.

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchipdp0 [rockchip-dp0], device 0: rockchip-dp0 spdif-hifi-0 [rockchip-dp0 spdif-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 1: rockchiphdmi [rockchip-hdmi], device 0: rockchip-hdmi i2s-hifi-0 [rockchip-hdmi i2s-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 2: rockchipes8388c [rockchip,es8388-codec], device 0: 2a610000.sai-ES8323 HiFi ES8323 HiFi-0 [2a610000.sai-ES8323 HiFi ES8323 HiFi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

Utilisez les fichiers audio fournis avec le système pour tester une fois le canal gauche, puis le canal droit. `CARD=rockchipes8388c` sélectionne la carte son intégrée.

```bash
speaker-test -D plughw:CARD=rockchipes8388c,DEV=0 -c 2 -t wav -l 1
```

Vous pouvez aussi lire un fichier WAV. Remplacez `/path/to/youraudio.wav` par le chemin du fichier.

```bash
# plughw:2,0 sélectionne la carte rockchipes8388c, d’indice 2.
aplay -D plughw:2,0 /path/to/youraudio.wav
```

:::tip Branchement du microphone

La carte comporte deux pastilles de test pour le microphone, `T34` et `T35`. Pour enregistrer avec le codec audio intégré, vous devez souder un microphone externe sur ces deux pastilles. La prise casque sert uniquement à la lecture.

:::

#### FAN {#sige-manual-fan}

La Sige5 dispose d’un connecteur de 0,8 mm pour un ventilateur de 5 V. Par défaut, le système régule le ventilateur en fonction de la température.

Le tableau présente les seuils de température et les valeurs PWM du SDK. Ces valeurs peuvent varier selon le noyau et l’arbre de périphériques.

| Température | État de refroidissement | PWM |
| --- | --- | --- |
| Moins de 50 °C | 0 | 0 |
| 50–55 °C | 1 | 50 |
| 55–60 °C | 2 | 100 |
| 60–65 °C | 3 | 150 |
| 65–70 °C | 4 | 200 |
| À partir de 70 °C | 5 | 255 |

Relevez la valeur PWM actuelle (0 à 255).

```bash
cd /sys/devices/platform/pwm-fan/hwmon/hwmon*
cat pwm1
```

Réglez la valeur PWM sur 255 pour tester le ventilateur à pleine vitesse.

```bash
echo 255 | sudo tee pwm1
```

Après le test, rétablissez la valeur PWM que vous avez relevée. Par exemple, si elle était de `0`, exécutez la commande suivante.

```bash
echo 0 | sudo tee pwm1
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

- **Coupez l’alimentation avant de brancher ou de débrancher la nappe.** Si le marquage diffère, fiez-vous à J12 (CAM0) et J25 (CAM1).
- Désactivez `PWM2_CH6_M2` pour l’OV13850 sur J12 et `UART2-M2` pour toute caméra sur J25.

:::

**Activer la caméra en ligne de commande (tous les systèmes)**

Dans le fichier de démarrage, retirez le `#` en début de ligne pour le port et le module utilisés. Mettez en commentaire les autres lignes de caméra de ce port.

```bash
sudo nano /boot/uEnv/uEnvarmsom-sige5.txt
```

```ini
# MIPI-CSI0 · CAM0 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs0-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-sc132gs-cs0-overlay.dtbo

# MIPI-CSI1 · CAM1 (J25)
#dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-sc132gs-cs1-overlay.dtbo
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
ov13850-m00  OV13850  J12  /dev/video31  /dev/v4l-subdev2
  2112x1568 @ 30 fps  (default 30 fps)
  4224x3136 @ 7.5 fps
sc132gs-m01  SC132GS  J25  /dev/video22  /dev/v4l-subdev7
  1080x1280 @ 15, 25, 30, 60, 120 fps  (default 60 fps)
  ISP scale (preview/photo/video only): 540x640@30, 540x640@60
```

</details>

Repérez le nœud `/dev/videoN` par modèle et connecteur et utilisez-le dans les commandes ci-dessous. Avec deux caméras identiques, remplacez le modèle par l’identifiant ou le nœud indiqué par `list`.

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
gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

<span id="sige-manual-record-video-using-gst-launch-10" className="armsom-section-anchor" />

**Enregistrer en H.264 (MP4, 300 images)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**Aperçu sur le bureau (taille de la fenêtre : 1056×784)**

```bash
gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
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
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**Enregistrer environ 10 secondes de vidéo H.264 (MP4)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=52 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**Aperçu sur le bureau (taille de la fenêtre : 1056×784)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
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
gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=120 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs.jpg
```

**Enregistrer environ 10 secondes de vidéo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=mmap num-buffers=600 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    identity drop-allocation=true ! queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs.mp4
```

**Aperçu sur le bureau (taille de la fenêtre : 756×896)**

```bash
gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Passer à 1080×1280 @ 120 fps</summary>

Les cinq cadences utilisent le même fichier IQ pour ISP39. À 120 fps, le noyau et l’overlay doivent prendre en charge les fréquences de 300 et 600 MHz. Les cadences de 15, 25 et 30 fps nécessitent une seule SC132GS.

```bash
sudo armsom-camera set --camera sc132gs --fps 120
armsom-camera status --camera sc132gs
```

**Capturer une image JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**Enregistrer environ 10 secondes de vidéo H.264 (MP4)**

```bash
taskset -c 4-7 gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=dmabuf num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**Aperçu sur le bureau (taille de la fenêtre : 756×896)**

```bash
gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
    videoconvert ! ximagesink sync=false
```

Remplacez `120` par la cadence souhaitée et réglez `framerate` dans GStreamer en conséquence.

**Rétablir le mode par défaut**

À 120 fps, les cœurs rapides passent automatiquement en mode performance. Après la capture, changez de cadence ou exécutez `reset` pour rétablir la gestion de fréquence précédente.

```bash
sudo armsom-camera reset --camera sc132gs
```

</details>

:::tip

Sur le bureau Debian 12, Cheese et guvcview permettent aussi de choisir la caméra et le mode. Voir [Applications de caméra ArmSoM](/advanced-manual/armsom-camera).

:::

#### MIPI DSI {#sige-manual-mipi-dsi}

Le ArmSoM-Sige7/5/3 prend en charge une résolution maximale jusqu'à 4K@60Hz.

1. Connectez les câbles comme indiqué dans l'image ci-dessous.

<div className="sige5-dsi-wiring">

[![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)](/img/general-tutorial/display-10-hd.png)

</div>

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

<span id="doc-section-4" className="armsom-section-anchor" />

## Certificats de produit {#product-certificates}

### CE / FCC / RoHS {#ce--fcc--rohs}

![sige5-ce-fc-rohs](/img/sige/sige5-ce-fc-rohs.webp)

<div className="armsom-image-caption">Sige5-ce-fc-rohs</div>


<span id="doc-section-5" className="armsom-section-anchor" />

## État des approvisionnements {#supply-statement}

Le ArmSoM-Sige5 sera produit au moins jusqu'en juillet 2034.

### Changement de version {#version-change}

- À partir de septembre 25, 2024, les commandes de ArmSoM-Sige5 seront livrées avec la version 1.2, avec un module WiFi mis à jour (SYN43752 remplaçant RTL8852BS).

## Acheter des échantillons {#purchase-samples}

Site officiel de ArmSoM : [https://www.armsom.org/product-page/sige5](https://www.armsom.org/product-page/sige5)

Magasin officiel AliExpress ArmSoM : [https://aliexpress.com/item/3256806760032306.html](https://aliexpress.com/item/3256806760032306.html)

ArmSoM Taobao Officiel Store: [https://item.taobao.com/item.htm?id=790341533736](https://item.taobao.com/item.htm?id=790341533736)

Pour OEM et ODM, veuillez contacter : sales@armsom.org

## Que disent les autres sur le Sige5 ? {#what-do-others-say-about-the-sige5-}

- [morrolinux](https://www.youtube.com/watch?v=VpLqDEx-7H8): On dirait un Raspberry Pi, mais avec un NPU pour l'IA.
- [Comparaison sbc](https://sbc.compare/4-armsom-sige5-8gb): Comparaison des repères Sige5 sur sbc.compare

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
