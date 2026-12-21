---
title: "ArmSoM AIM5 | RK3576 Calculer la documentation du module "
description: "ArmSoM-AIM5 adopte Rockchip RK3576 deuxième génération 8nm haute performance processeur de plate-forme AIoT"
keywords: [ArmSoM, armsom-aim5, RK3576  Development Boards, RK3576 Core board, Rockchip]
sidebar_label: "AIM5"
sidebar_position: 3
slug: /armsom-aim5
image: /img/aim/aim5.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-aim5" className="armsom-section-anchor" />

<ProductIntro model="aim5" title="Introduction du produit: AIM5" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Aperçu général {#overview}
ArmSoM-AIM5 adopte Rockchip RK3576 deuxième génération 8nm haute performance processeur de plate-forme AIOT, intégrant 4 Cortex-A72 et 4 Cortex-A53 et les coprocesseurs NEON indépendants; Construit dans plusieurs puissants moteurs matériels intégrés, offrant une excellente performance pour les applications haut de gamme et supportant 4K@120fps H.265, VP9, AVS2 et AV1, qui prennent en charge les décodeurs 4k@60fps H.264; également pris en charge les encodeurs 4K@60fps H.264 et H.265, intégrés au processeur 3D GPU, entièrement compatibles avec OpenGL ES1.1/2.0/3.2, OpenCL 2.0 et Vulkan 1.1.

Il est applicable aux PC ARM, aux ordinateurs de bord, aux appareils Internet mobiles personnels et aux autres produits multimédias.
![ArmSoM-AIM5](/img/aim/aim5.jpg)

<div className="armsom-image-caption">ArmSoM-AIM5</div>


### Paramètres clés {#key-parameters}

- SoC: Rockchip RK3576
- CPU: Intégré avec le cœur quad Cortex-A72 @ 2.2GHz et le cœur quad Cortex-A53 @ 1.8GHz, ainsi qu'un coprocesseur NEON séparé.
- GPU: ARM Mali G52 MC3 GPU.
- NPU: Avec une puissance de calcul allant jusqu'à 6TOPs (INT8), il supporte les opérations mixtes de INT4/INT8/INT16.
- VPU/codec:
  - Décodage dur: supporte entre autres H.264, H.265, VP9, AV1 et AVS2, 8K@30fps ou 4K@120fps Le décodeur JPEG de la plus haute qualité 4K@60fps
  - Coded dur: supporte H.264 et H.265, JPEG étant le plus haut 4K@60fps .
- RAM: 8/16GB 32-bit LPDDR5, RK3576 prend en charge jusqu'à 16GB.
- Flash: 32/64/128GB eMMC.
- **Tension d’entrée du module**: 4.0V recommandés ; ne pas dépasser 5.5V. Courant d’entrée de crête: 3A.
- Température de travail:0°C ~ 80°C
- Système d'exploitation
  - Support officiel Rockchip:Android 14,Debian12,Buildroot
  - Support tiers:Armbian
- Taille:69.6 mm x 45 mm

### Alimentation du module {#module-power-supply}

| Paramètre | Recommandation |
| --- | --- |
| Tension d’alimentation recommandée | 4.0V DC |
| Limite supérieure de la tension d’entrée | 5.5V : limite à ne pas dépasser, et non tension de fonctionnement recommandée |
| Courant d’entrée de crête | 3A à l’entrée du module, hors carte porteuse et périphériques |

**Peut-on alimenter directement le module en 5V ?**

Concevez l’alimentation pour une tension régulée de 4.0V plutôt que de retenir 5V par défaut. L’entrée du PMIC ne doit pas dépasser 5.5V. L’erreur de sortie du convertisseur DC-DC, le dépassement au démarrage ou les transitoires de charge peuvent franchir cette limite et endommager le PMIC. Prévoyez une marge de tension ; la valeur nominale de l’alimentation ne suffit pas.

L’alimentation doit fournir le courant de crête de 3A du module, avec une marge supplémentaire pour la carte porteuse, les périphériques et les transitoires. Vérifiez la tension, l’ondulation et les dépassements au démarrage et lors des changements de charge à l’entrée du module. Ces valeurs concernent uniquement le module. Respectez les spécifications propres aux connecteurs DC, à l’USB et aux périphériques. Ne raccordez pas une entrée de carte porteuse telle que 12V directement aux broches d’alimentation du module.


<span id="doc-section-2" className="armsom-section-anchor" />

## Début {#getting-started}

<a href="#aim-io-user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>Manuel de l'utilisateur AIM5</h2>
            <p>Comment commencer à utiliser votre module AI</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Matériel {#hardware}

### Interface matérielle {#hardware-interface}

![ArmSoM-AIM5-front & back](/img/aim/armsom-aim5-front&back.png)

<div className="armsom-image-caption">ArmSoM-AIM5-front &amp; retour</div>


:::tip
 Toutes les broches de AIM5 sont compatibles avec NVIDIA Jetson TX2 & NVIDIA Jetson Nano, avec les mêmes dimensions 
:::

### Schéma de produit {#product-diagram}


**Topologie USB:** USBHUB_HOST1–4 dans la table de connecteurs de module sont des ports en aval du hub module, et non quatre contrôleurs SoC indépendants. AIM-IO V1.1 possède également un hub RTS5411S; ses ports USB-A partagent la bande passante en amont. L'exploitation simultanée USB3, PCIe et SATA dépend du module PHY muxing et de l'image du système.

### Spécifications du matériel {#hardware-specifications}
<details>
    <summary>
        AIM5 Caractéristiques du matériel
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
            <th><li>Interface 1x DP</li><li>Interface de combo 1x HDMI/eDP</li> <li>Port DSI 2-lane MIPI </li></th>
        </tr>
        <tr>
            <th>caméra</th>
            <th><li>1x 4-lane + 4x 2-lane MIPI interface CSI, jusqu'à 2.5Gbps par ligne</li></th>
        </tr>
        <tr>
            <th>Réseau</th>
            <th>
              <li>1 GMAC, avec interface RGMII / RMII</li>
              <li>taux de transfert de données supports 10/100/1000Mbps</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>2 sélectionnables Interfaces PCIe 2.1 ×1, jusqu'à 5 Gbps chacune; pas un seul lien ×2. Les fonctions PCIe/SATA/USB3 partageant un PHY sont mutuellement exclusives.</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (Gen1)</li><li>3x USB 2.0</li></th>
        </tr>
         <tr>
            <th rowspan="3">Autres</th>
            <th ><li>UART DEBUG x1, UART+contrôle de débit x2</li><li>SPI x2</li><li>I2C 1.8V x1，I2C 3.3V x3</li><li>peut x1</li><li>I2S x2</li><li>SD 4.0, SDHOST 4.0 et SDIO 3.0</li><li>PWM x4, multiple GPIO</li></th>
        </tr>
    </tbody>
</table>

</details>

### Comparaison des caractéristiques des concurrents {#competitor-specifications-comparison}

<details>
    <summary>
        Spécifications matérielles AIM5
    </summary>

| Spécification                        | ArmSoM-AIM5               | Jetson Nano (NVIDIA)                |
|--------------------------------------|-----------------------------------|--------------------------------|
| CPU  |<div className='armsom-color'>ARM®Cortex®-A72 + ARM®Cortex®-A53</div> | Processeur ARM® Cortex®-A57 MPCore Quad-core  | 
| GPU        |  ARM Mali G52 MC3 GPU  |128-core GPU Maxwell  |
| NPU | 6TOPS(INT8) | - |
| Mémoire           |8/16GB 32bit LPDDR4X, 2112MHz   | 4GB 64-bit LPDDR4, 1600MHz                                   |
| Stockage          |  carte microSD, 32/64/128GB eMMC 5.1 stockage flash | carte microSD, stockage flash 16GB eMMC 5.1                    |
| Encodage vidéo   | <div className='armsom-color'>Prend en charge H.264 et H.265, avec JPEG étant le plus haut 4K@60fps</div>| 250 MP/sec, 1x 4K@30 (HEVC), 2x 1080p@60 (HEVC), 4x 1080p@30 (HEVC) | 
| Décodage vidéo   | <div className='armsom-color'>8K@30fps ou 4K@120fps H.264, H.265, VP9, AV1 et AVS2, maximum 4K JPEG</div> | 500 MP/s, 1x 4K@60 (HEVC), 2x 4K@30 (HEVC), 4x 1080p@60 (HEVC), 8x 1080p@30 (HEVC) |
| Ports USB        | 1 USB 3.0,  3 USB 2.0       | 1 USB 3.0, 3 USB 2.0                                         | 
| Ethernet         | 1 10/100/1000 BASE-T   | 1 10/100/1000 BASE-T                                         | 
| Interfaces CSI   |1x 4-lane + 4x 2-lane MIPI interface CSI, maximum 2.5Gbps par ligne, maximum 2.5Gbps par ligne| Chaînes 12 (3x4 ou 4x2) MIPI CSI-2 D-PHY 1.1 (18 Gbps)      |
| I/O               |3 UARTs, 2 SPIs, 2 I2S, 4 I2Cs, multiples GPIOs               | 3 UARTs, 2SPIs, 2 I2S, 4 I2Cs , multiples GPIOs  | 
| PCIE             |<div className='armsom-color'>2 × PCIe 2.1 ×1 (mux)</div>| 1 1/2/4lane PCIE2.0 |
| Sortie HDMI      |<div className='armsom-color'>1 HDMI OUT2.1 / 1 eDP 1.3 </div>| 1 HDMI 2.0                                                   |
| Interface DP     | 1 DP1.4a | 1 DP1.2                                                      |
| Interface eDP/DP | <div className='armsom-color'>1 eDP 1.3 / 1 HDMI OUT2.1</div>| 1 eDP 1.4 / 1 DP                                             |
| Interface DSI    | 1 DSI ( 1 x2) 2 synchronisation|1 DSI ( 1 x2) 2 synchronisation                                          | 
| Soutien OS       | <div className='armsom-color'>Support Debian,Ubuntu,Armbian</div>  | Suite logicielle NVIDIA JetPack                                | 
| Taille             | 69.6 mm x 45 mm  | 69.6 mm x 45 mm                                              | 
| Facteur de forme      | Connecteur de bord de broche 260                                       | Connecteur de bord de broche 260     |

</details>

### Définition de l'interface de fonction {#function-interface-definition}

<details>
    <summary>
       40-PIN
    </summary>
AIM5 utilise le même support AIM-IO que AIM7. Ce tableau montre la carte J41 sur AIM-IO V1.1 vers RK3576 GPIOs sur AIM5; n'utilisez pas les numéros AIM7/RK3588 GPIO. Les numéros utilisent la banque × 32 + groupe × 8 + offset. Sélectionnez les fonctions mux dans l'arborescence des appareils; les signaux acheminés par les sélecteurs de niveau sont également limités par le circuit de porte-avions.

<div className='gpio_style'>

| Numéro GPIO | Fonction | Épingle | Épingle | Fonction | Numéro GPIO |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
|  | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V |  |
| 23 | SAI0_LRCK_M1/I2C3_SDA_M1/SPI0_CLK_M0/GPIO0_C7_d | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V |  |
| 22 | SAI0_SCLK_M1/I2C3_SCL_M1/SPI0_CSN0_M0/GPIO0_C6_d | <div className='green'>5</div> | <div className='black'>6</div> | GND |  |
| 60 | UART10_RTSN_M1/I2C5_SCL_M1/GPIO1_D4_d | <div className='green'>7</div> | <div className='green'>8</div> | UART5_TX_M0/SPI3_MISO_M1/I2C3_SDA_M2/GPIO3_D5_d | 125 |
|  | GND | <div className='black'>9</div> | <div className='green'>10</div> | UART5_RX_M0/SPI3_CLK_M1/I2C3_SCL_M2/GPIO3_D4_d | 124 |
| 127 | UART5_RTSN_M0/SPI3_CSN1_M1/PWM2_CH7_M3/GPIO3_D7_d | <div className='green'>11</div> | <div className='green'>12</div> | SAI2_SCLK_M0/UART10_RX_M1/I3C0_SDA_PU_M1/GPIO1_D1_d | 57 |
| 75 | UART1_RTSN_M1/SPI4_CLK_M3/GPIO2_B3_d | <div className='green'>13</div> | <div className='black'>14</div> | GND |  |
| 49 | SAI3_MCLK_M1/UART3_RX_M2/GPIO1_C1_d | <div className='green'>15</div> | <div className='green'>16</div> | UART8_TX_M1/SPI4_CSN1_M3/I2C4_SCL_M2/GPIO2_A6_d | 70 |
|  | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | UART1_CTSN_M1/SPI4_CSN0_M3/GPIO2_B2_d | 74 |
| 82 | UART11_CTSN_M1/SPI1_MOSI_M1/PWM1_CH2_M2/GPIO2_C2_d | <div className='green'>19</div> | <div className='black'>20</div> | GND |  |
| 83 | UART11_RTSN_M1/SPI1_MISO_M1/PWM0_CH0_M2/GPIO2_C3_d | <div className='green'>21</div> | <div className='green'>22</div> | UART7_RTSN_M0/SPI4_MISO_M3/GPIO2_B5_d | 77 |
| 85 | UART11_RX_M1/SPI1_CLK_M1/PWM1_CH4_M2/GPIO2_C5_d | <div className='green'>23</div> | <div className='green'>24</div> | UART11_TX_M1/SPI1_CSN0_M1/PWM1_CH3_M2/GPIO2_C4_d | 84 |
|  | GND | <div className='black'>25</div> | <div className='green'>26</div> | UART9_TX_M0/SPI1_CSN1_M1/PWM1_CH1_M2/GPIO2_C1_d | 81 |
| 16 | I2C2_SDA_M0/UART1_RX_M0/PWM1_CH3_M0/GPIO0_C0_d | <div className='green'>27</div> | <div className='green'>28</div> | I2C2_SCL_M0/UART1_TX_M0/PWM1_CH4_M0/GPIO0_B7_d | 15 |
| 98 | UART3_CTSN_M0/SPI3_MISO_M0/CAN1_TX_M3/GPIO3_A2_d | <div className='green'>29</div> | <div className='black'>30</div> | GND |  |
| 0 | GPIO0_A0_d | <div className='green'>31</div> | <div className='green'>32</div> | UART6_RX_M1/I3C1_SDA_M0/PWM2_CH3_M2/GPIO2_D3_d | 91 |
| 95 | UART9_CTSN_M0/SPI3_CSN1_M0/PWM2_CH7_M2/GPIO2_D7_d | <div className='green'>33</div> | <div className='black'>34</div> | GND |  |
| 58 | SAI2_LRCK_M0/I3C0_SCL_M1/PWM1_CH3_M1/GPIO1_D2_d | <div className='green'>35</div> | <div className='green'>36</div> | UART5_CTSN_M0/SPI3_MOSI_M1/PWM2_CH6_M3/GPIO3_D6_d | 126 |
| 76 | UART7_CTSN_M0/SPI4_MOSI_M3/GPIO2_B4_d | <div className='green'>37</div> | <div className='green'>38</div> | SAI2_SDI_M0/I3C0_SDA_M1/PWM1_CH4_M1/GPIO1_D3_d | 59 |
|  | GND | <div className='black'>39</div> | <div className='green'>40</div> | SAI2_SDO_M0/UART10_TX_M1/GPIO1_D0_d | 56 |
</div>
</details>

<details>
    <summary>
        Définition de la broche
    </summary>

:::caution
 Dans le schéma AIM5 V1.0, les étiquettes réseau DP et les noms de fonctions de connecteur ne sont pas d ' accord sur la polarité aux broches 41/47/53/59. Le tableau conserve les étiquettes nettes d'origine pour la traçabilité. N'utilisez pas ces étiquettes DP comme référence de routage des PCB sans vérifier la liste nette CAO originale. Ceci est séparé de l'utilisation confirmée du carte porteuse AIM-IO. 
:::

|Fonction ArmSoM-AIM5 |	Numéro de la broche	|Numéro de la broche|	Fonction ArmSoM-AIM5|
|------------------|-------------------------|-------------------------|-------------------------|
|GND_1|	1|	2|	GND_2|
|MIPI_DPHY_CSI3_RX_D0N|	3|	4|	MIPI_DPHY_CSI1_RX_D0N|
|MIPI_DPHY_CSI3_RX_D0P|	5|	6|	MIPI_DPHY_CSI1_RX_D0P|
|GND_3|	7|	8|	GND_4|
|MIPI_DPHY_CSI3_RX_CLKN|	9|	10|	MIPI_DPHY_CSI1_RX_CLKN|
|MIPI_DPHY_CSI3_RX_CLKP|	11|	12|	MIPI_DPHY_CSI1_RX_CLKP|
|GND_5|	13|	14|	GND_6|
|MIPI_DPHY_CSI3_RX_D1N|	15|	16|	MIPI_DPHY_CSI1_RX_D1N|
|MIPI_DPHY_CSI3_RX_D1P|	17|	18|	MIPI_DPHY_CSI1_RX_D1P|
|GND_7|	19|	20|	GND_8|
|MIPI_DPHY_CSI3_RX_D2N|	21|	22|	MIPI_DPHY_CSI1_RX_D2N|
|MIPI_DPHY_CSI3_RX_D2P|	23|	24|	MIPI_DPHY_CSI1_RX_D2P|
|GND_9|	25|	26|	GND_10|
|MIPI_DPHY_CSI4_RX_CLKN|	27|	28|	MIPI_DPHY_CSI2_RX_CLKN|
|MIPI_DPHY_CSI4_RX_CLKP|	29|	30|	MIPI_DPHY_CSI2_RX_CLKP|
|GND_11|	31|	32|	GND_12|
|MIPI_DPHY_CSI3_RX_D3N|	33|	34|	MIPI_DPHY_CSI1_RX_D3N|
|MIPI_DPHY_CSI3_RX_D3P|	35|	36|	MIPI_DPHY_CSI1_RX_D3P|
|GND_13|	37|	38|	GND_14|
|DP_TX_D0N/USB3_OTG0_SSRX1N|	39|	40|	MIPI_DPHY_CSI1_RX_D2N|
|DP_TX_D0N/USB3_OTG0_SSRX1P|	41|	42|	MIPI_DPHY_CSI1_RX_D2P|
|GND_15|	43|	44|	GND_16|
|DP_TX_D1N/USB3_OTG0_SSTX1N|	45|	46|	MIPI_DPHY_CSI1_RX_D0N|
|DP_TX_D1N/USB3_OTG0_SSTX1P|	47|	48|	MIPI_DPHY_CSI1_RX_D0P|
|GND_17|	49|	50|	GND_18|
|DP_TX_D2N/USB3_OTG0_SSRX2N|	51|	52|	MIPI_DPHY_CSI0_RX_CLKN|
|DP_TX_D2N/USB3_OTG0_SSRX2P|	53|	54|	MIPI_DPHY_CSI0_RX_CLKP|
|GND_19|	55|	56|	GND_20|
|DP_TX_D3N/USB3_OTG0_SSTX2N|	57|	58|	MIPI_DPHY_CSI0_RX_D1N|
|DP_TX_D3N/USB3_OTG0_SSTX2P|	59|	60|	MIPI_DPHY_CSI0_RX_D1P|
|GND_21|61|	62|	GND_22|
|HDMI_TX_D2N/EDP_TX_D2N|	63|	64|	MIPI_DPHY_CSI0_RX_D3N|
|HDMI_TX_D2P/EDP_TX_D2P|	65|	66|	MIPI_DPHY_CSI0_RX_D3P|
|GND_23|	67|	68|	GND_24|
|HDMI_TX_D1N/EDP_TX_D1N|	69|	70|	DSI_D0_N|
|HDMI_TX_D1P/EDP_TX_D1P|	71|	72|	DSI_D0_P|
|GND_25|	73|	74|	GND_26|
|HDMI_TX_D0N/EDP_TX_D0N|	75|	76|	DSI_CLK_N|
|HDMI_TX_D0P/EDP_TX_D0P|	77|	78|	DSI_CLK_P|
|GND_27|	79|	80|	GND_28|
|HDMI_TX_D3N/EDP_TX_D3N|	81|	82|	DSI_D1_N|
|HDMI_TX_D3P/EDP_TX_D3P|	83|	84|	DSI_D1_P|
|GND_29|	85|	86|	GND_30|
|GPIO2_B0|	87|	88|	DP_HPDIN_M0|
|SPI1_MOSI_M1|	89|	90|	DP_TX_AUXN|
|SPI1_CLK_M1|	91|	92|	DP_TX_AUXP|
|SPI1_MISO_M1|	93|	94|	HDMI_TX_CEC_M0|
|SPI1_CSN0_M1|	95|	96|	HDMI_TX_HPDIN_M0|
|SPI1_CSN1_M1|	97|	98|	CON98|
|UART3_TX_M1|	99|	100|	CON100|
|UART3_RX_M1|	101|	102|	GND_31|
|UART3_RTSN_M1|	103|	104|	SPI4_MOSI_M3|
|UART3_CTSN_M1|	105|	106|	SPI4_CLK_M3|
|GND_32|	107|	108|	SPI4_MISO_M3|
|USB0_DM|	109|	110|	SPI4_CSN0_M3|
|USB0_DP|	111|	112|	SPI4_CSN1_M3|
|GND_33|	113|	114|	MIPI_DCPHY_CSI_CAM0_PDN_H|
|USBHUB_HOST1_DM|	115|	116|	MIPI_DCPHY_CSI_CAM0_CLKOUT|
|USBHUB_HOST1_DP|	117|	118|	GPIO3_A2/VI_CIF_CLKO|
|GND_34|	119|	120|	MIPI_DPHY_CSI_CAM1_PDN_H|
|USBHUB_HOST2_DM|	121|	122|	MIPI_DPHY_CSI_CAM1_CLKOUT|
|USBHUB_HOST2_DP|	123|	124|	GPIO4_A3/PCIE1_WAKEn_M2|
|GND_35|	125|	126|	GPIO0_A7/SDMMC0_DET_L|
|GPIO2_B1|	127|	128|	GPIO2_B6|
|GND_36|	129|	130|	GPIO2_B7|
|PCIE0_RXN/SATA0_RXN|	131|	132|	GND_37|
|PCIE0_RXP/SATA0_RXP|	133|	134|	PCIE0_TXN/SATA0_TXN|
|GND_38|	135|	136|	PCIE0_TXP/SATA0_TXP|
|USBHUB_HOST3_DM|	137|	138|	GND_39|
|USBHUB_HOST3_DP|	139|	140|	USBHUB_HOST4_DM|
|GND_40|	141|	142|	USBHUB_HOST4_DP|
|CAN1_RX_M1|	143|	144|	GND_41|
|CAN1_TX_M1|	145|	146|	GND_42|
|GND_43|	147|	148|	UART4_CTSN_M0|
|UART4_TX_M0|	149|	150|	UART4_RTSN_M0|
|UART4_RX_M0|	151|	152|	GND_44|
|GND_45|	153|	154|	UART8_CTSN_M0|
|UART8_TX_M0|	155|	156|	UART8_RTSN_M0|
|UART8_RX_M0|	157|	158|	GND_46|
|GND_47|	159|	160|	PCIE0_REFCLKN|
|USB3_HOST1_SSRXN|	161|	162|	PCIE0_REFCLKP|
|USB3_HOST1_SSRXP|	163|	164|	GND_48|
|GND_49|	165|	166|	USB3_HOST1_SSTXN|
|PCIE1_RXN|	167|	168|	USB3_HOST1_SSTXP|
|PCIE1_RXP|	169|	170|	GND_50|
|GND_51|	171|	172|	PCIE1_TXN|
|PCIE1_REFCLKN|	173|	174|	PCIE1_TXP|
|PCIE1_REFCLKP|	175|	176|	GND_52|
|GND_53|	177|	178|	MOD_SLEEP|
|PCIE0_WAKEn_M2|	179|	180|	PCIE0_CLKREQn_M2|
|PCIE0_PERSTn|	181|	182|	PCIE1_CLKREQn_M2|
|PCIE1_PERSTn|	183|	184|	PHY0_MDI0-|
|I2C2_SCL_M0_CC_RTC|	185|	186|	PHY0_MDI0+|
|I2C2_SDA_M0_CC_RTC|	187|	188|	PHY0_LED2/CFG_LDO1|
|I2C3_SCL_M1|	189|	190|	PHY0_MDI1-|
|I2C3_SDA_M1|	191|	192|	PHY0_MDI1+|
|SAI2_SDO_M0|	193|	194|	PHY0_LED0/CFG_EXT|
|SAI2_SDI_M0|	195|	196|	PHY0_MDI2-|
|SAI2_LRCK_M0|	197|	198|	PHY0_MDI2+|
|SAI2_SCLK_M0|	199|	200|	GND_54|
|GND_55|	201|	202|	PHY0_MDI3-|
|UART5_TX_M0|	203|	204|	PHY0_MDI3+|
|UART5_RX_M0|	205|	206|	GPIO2_D3/PWM2_CH3_M2|
|UART5_RTSN_M0|	207|	208|	GPIO2_D4/PWM2_CH4_M2|
|UART5_CTSN_M0|	209|	210|	CLK1_32K_OUT|
|GPIO1_D4/SAI2_MCLK_M0| 211| 212|  GPIO2_C0|
|I2C4_SCL_M1|	213|	214|	RECOVERY_KEY|
|I2C4_SDA_M1|	215|	216|	GPIO0_A0/REF_CLK0_OUT|
|GND_56|	217|	218|	GPIO1_C1/SAI3_MCLK_M1|
|SDMMC_DAT0|	219|	220|	SAI3_SDO_M1|
|SDMMC_DAT1|	221|	222|	SAI3_SDI_M1|
|SDMMC_DAT2|	223|	224|	SAI3_LRCK_M1|
|SDMMC_DAT3|	225|	226|	SAI3_SCLK_M1|
|SDMMC_CMD|	227|	228|	GPIO2_D7/CAM2_CLKOUT|
|SDMMC_CLK|	229|	230|	GPIO2_D5/PWM2_CH5_M2|
|GND_57|	231|	232|	I2C0_SCL_M0|
|SHUTDOWN_REQ|	233|234|	I2C0_SDA_M0|
|PMIC_BBAT|	235|	236|	UART0_TX_M0_DEBUG|
|POWER_EN|	237|	238|	UART0_RX_M0_DEBUG|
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
            <h2>noyau AIM5</h2>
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
            <h2>AIM5 uboot</h2>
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

### Images officielles {#official-images}

ArmSoM fournit les images système officielles suivantes. Sélectionnez le dossier de produit et la version d'image correspondant dans le lecteur partagé.

Les systèmes suivants ont été testés et vérifiés officiellement par ArmSoM: 

Le lecteur de Google & #160;:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive</span>
</a>

| logo  | Descriptif  | Télécharger|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 pour AIM5:** <br/>Images système Debian 12 (Bookworm). Ouvrez le dossier correspondant du produit dans le lecteur partagé; les versions disponibles et les variantes de bureau sont listées là. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android 14 pour AIM5 :** <br/>Rendez votre appareil plus personnel, protégé et accessible avec la dernière mise à jour OS. Amélioration de la qualité des photos, de nouveaux thèmes et fonds d'écran générés par l'IA. Mise à jour de la confidentialité pour votre santé, sécurité et données. Et des fonctionnalités d'accessibilité élargies. |[Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Systèmes tiers {#third-party-systems}

| logo  | Descriptif  | Télécharger|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian pour AIM5 :** <br/>  Armbian est un cadre de construction informatique qui permet aux utilisateurs de créer des images prêtes à utiliser avec un noyau de travail basé sur la configuration de l'espace utilisateur variable de différents ordinateurs de carte unique. Il fournit diverses images préconstruites pour certains ordinateurs pris en charge à une seule carte, généralement basés sur Debian ou Ubuntu. | [image armbian](https://armbian.com/boards?vendor=armsom)     |

### Matériel {#hardware-material}

Obtenir des informations matérielles telles que les schémas de kit de développement, les PCB, les DXF, etc., et investir rapidement dans le développement

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Lien de téléchargement</span>
</a>

<br/>

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>AIM5 Schémas</h2>
            </div>
        </div>
    </a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>AIM5 2D</h2>
        </div>
    </div>
</a>

</div>

<span id="aim-io-doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Manuel de l'utilisateur AIM5 {#aim-io-user-manual}

Le manuel d'utilisation AIM-IO aide les utilisateurs à comprendre l'utilisation de base des produits AIM et les préparatifs nécessaires pour commencer avec votre ArmSoM-AIM -.

<span id="aim-io-doc-section-3" className="armsom-section-anchor" />

### Commencer {#aim-io-getting-started}

#### Préparation des outils {#aim-io-tools-preparation}

Préparez l’alimentation du kit, puis choisissez la mémoire eMMC intégrée ou une carte microSD comme support de démarrage. Le reste du matériel dépend de votre utilisation.

| Utilisation | Matériel à prévoir |
| --- | --- |
| Alimenter le kit | AIM5 + AIM-IO V1.1 et un adaptateur secteur (12 V DC, 2–3 A) avec une fiche cylindrique de 5,5 mm de diamètre extérieur et de 2,0 mm de diamètre intérieur. |
| Écrire sur la mémoire eMMC intégrée | Reliez le port USB-C de AIM-IO à un ordinateur avec un câble USB-C de données. Laissez la carte sous tension pendant l’écriture. |
| Démarrer sur microSD | Une carte microSD (TF) d’au moins 8 Go, de classe 10 ou supérieure, et un lecteur de cartes. |
| Bureau local | Un écran avec entrée HDMI ou DisplayPort, le câble vidéo correspondant, un clavier et une souris. |
| Accès distant par SSH | Lors de l’installation initiale, configurez le nom d’hôte, le compte utilisateur, le réseau et SSH. Pour une connexion filaire, prévoyez un câble Ethernet. |
| Caméra | [ArmSoM Camera Module 1](./armsom-camera-module1) (OV13850) |
| Écran MIPI | [Display 10 HD](./armsom-display-10-hd) |

ArmSoM a testé ces cartes SanDisk : microSD de 32 Go pour le développement, cartes de 32 Go pour caméras embarquées ou de surveillance en fonctionnement continu, 8 Go de classe 10, et microSDXC de 128 Go de classe 10 (48 Mo/s).

#### Alimentation électrique {#aim-io-power-supply}

Branchez l’adaptateur sur la prise cylindrique de l’AIM-IO. Pour les exigences propres au module, consultez la rubrique [Alimentation du module](#module-power-supply).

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
</div>

<span id="aim-io-doc-section-4" className="armsom-section-anchor" />

### Modes de flashage {#aim-io-image-burning-options}

<FlashOptions model="aim5" />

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


Maintenez le bouton maskrom enfoncé sur le AIM5 pour entrer en mode maskrom.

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

Les exemples de sortie utilisent AIM7 avec Debian 12 / Linux 6.1. Confirmez les noms de périphérique, les numéros GPIO et les superpositions pour votre module et votre image.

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
| CAM0 (J13) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recadrage)<br/>640×480 @ 30 fps |
| CAM0 (J13) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recadrage)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recadrage)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recadrage)<br/>640×480 @ 30 fps |
| CAM2 (J12) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM2 (J12) | [SC132GS (DC132, couleur)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| CAM3 (J24) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM3 (J24) | [SC132GS (DC132, couleur)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Attention

- **Coupez l’alimentation avant de brancher ou de débrancher la nappe.** Choisissez l’overlay selon l’adresse I²C réelle de l’IMX219.
- CAM2 partage des broches avec `I²C4-M3` sur le connecteur à 40 broches. Désactivez `PWM2_CH7_M2` si vous utilisez l’OV13850 sur CAM3.

:::

<span id="aim-io-camera-ports-and-overlays" className="armsom-section-anchor" />

**Activer la caméra en ligne de commande (tous les systèmes)**

Dans le fichier de démarrage, retirez le `#` en début de ligne pour le port et le module utilisés. Mettez en commentaire les autres lignes de caméra de ce port.

```bash
sudo nano /boot/uEnv/uEnvarmsom-aim5-io.txt
```

```ini
# CAM0 (J13)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-armsom-camera-module2-imx219-j13-overlay.dtbo

# CAM1 (J49)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-imx219-cs1-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-armsom-camera-module2-imx219-j49-overlay.dtbo

# CAM2 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-ov13850-cs2-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-sc132gs-cs2-overlay.dtbo

# CAM3 (J24)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-ov13850-cs3-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-sc132gs-cs3-overlay.dtbo
```

**Menu graphique · ArmSoM OS uniquement**

Exécutez `sudo armsom-overlay` dans un terminal. Utilisez les flèches ↑/↓ et la barre d’espace pour décocher l’ancien module et sélectionner le nouveau sur le même port. Appuyez sur Esc, sélectionnez **OK** dans **Review**, puis appuyez sur Enter. Consultez le [guide des overlays](/advanced-manual/overlay#menu-config).

Après avoir enregistré les modifications par l’une ou l’autre méthode, exécutez `sudo reboot`. Si l’overlay est absent, mettez à jour le noyau et les fichiers de l’arbre de périphériques de la carte.

<span id="aim-io-check-sensor-ids" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Identifier les caméras et les nœuds vidéo**

```bash
armsom-camera list
```

Repérez le nœud `/dev/videoN` par modèle et connecteur et utilisez-le dans les commandes ci-dessous. Avec deux caméras identiques, remplacez le modèle par l’identifiant ou le nœud indiqué par `list`.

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

Deux IMX219 partagent le même profil. Ajoutez `--all` à `set` et `reset` pour les régler ensemble.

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
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30 --all` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30 --all` |

**Rétablir le mode par défaut**

```bash
sudo armsom-camera reset --camera imx219 --all
```

</details>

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

###### SC132GS (DC132) {#aim-io-sc132gs}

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

Les cinq cadences utilisent le même fichier IQ pour ISP39. À 120 fps, le noyau et l’overlay doivent prendre en charge les fréquences de 300 et 600 MHz. Les cadences de 15, 25 et 30 fps nécessitent une seule SC132GS.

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

<span id="aim-io-preview-four-cameras-simultaneously" className="armsom-section-anchor" />

L’[aperçu de quatre caméras sur l’AIM7](/armsom-aim7#aim-io-preview-four-cameras-simultaneously) est fourni à titre indicatif. Les numéros de périphériques de l’AIM7 ne s’appliquent pas à l’AIM5. Vérifiez chaque port de l’AIM5 avant de combiner les flux.

:::tip

Sur le bureau Debian 12, Cheese et guvcview permettent aussi de choisir la caméra et le mode. Voir [Applications de caméra ArmSoM](/advanced-manual/armsom-camera).

:::

#### 10. MIPI DSI {#aim-io-10-mipi-dsi}

Utilisez la superposition AIM5 pour votre panneau. L'exemple ci-dessous utilise le panneau 800 × 1280.

```bash
armsom@armsom:~$ ls /boot/dtb/overlay/rk3576-armsom-aim5-display-*.dtbo
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-aim5-io.txt
```

Activer la ligne correspondante :

```ini
dtoverlay=/dtb/overlay/rk3576-armsom-aim5-display-800x1280-8hd-overlay.dtbo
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

L'en-tête AIM-IO 40-pin expose les signaux GPIO, I2C, SPI, UART et PWM multiplexés. **Le [table de broche](./armsom-aim7#aim-io-pin-definition) et les conflits ci-dessous sont des exemples AIM7**; utiliser la documentation du module AIM5 pour confirmer sa cartographie GPIO. Les fonctions disponibles dépendent de l'arborescence des périphériques et d'autres périphériques connectés.

| Fonction activée | Pins d'en-tête physiques à éviter |
| --- | --- |
| I2C4 (RTC, CAM1 et certains contrôleurs tactiles d'affichage) | 3, 5 |
| CAM0 I2C2 | 27, 28 |
| OV13850 Réinitialisation, PWDN et horloges | 11, 15, 31, 33, 36 |
| La configuration d'affichage DSI MIPI ci-dessus | 7, 32 |

Ne pas changer les broches utilisées par une caméra ou un RTC en sorties GPIO. Vérifier la propriété actuelle avant utilisation :

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/gpio
armsom@armsom:~$ sudo cat /sys/kernel/debug/pinctrl/pinctrl-rockchip-pinctrl/pinmux-pins
```

Voir [Utilisation de GPIO](<../Interface Usage/2_gpio.md>), [Utilisation de UART](<../Interface Usage/5_uart.md>), [Utilisation de SPI](<../Interface Usage/7_spi.md>), et [Utilisation de PWM](<../Interface Usage/6_pwm.md>), en sélectionnant les signaux à partir de la définition de la broche de votre module. Éteignez avant de connecter les périphériques et confirmez la tension du signal par rapport à la définition et au schéma de la broche porteuse.


<span id="doc-section-5" className="armsom-section-anchor" />

## Certifications de produits {#product-certifications}

### CE / FCC / RoHS {#ce--fcc--rohs}

<span id="doc-section-6" className="armsom-section-anchor" />

## État des approvisionnements {#supply-statement}

ArmSoM-AIM5 restera en production jusqu'au mois d'août 2034.


## Acheter des échantillons  {#purchase-samples}

Fourniture de foule : [https://www.crowdsupply.com/armsom/rk3588-ai-module5](https://www.crowdsupply.com/armsom/rk3588-ai-module7)

ArmSoM boutique en ligne : [https://www.armsom.org/product-page/aim5](https://www.armsom.org/product-page/aim7)
 
ArmSoM Boutique en ligne Aliexpress : [https://www.aliexpress.com/item/3256805434864544.html](https://www.aliexpress.com/item/3256805434864544.html) 

ArmSoM Boutique Taobao : [https://item.taobao.com/item.htm?id=714794342755](https://item.taobao.com/item.htm?id=714794342755)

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

Sans mesures de refroidissement efficaces, la température de surface de la puce principale peut dépasser les degrés 60. Lors de la manipulation de l'appareil, évitez tout contact direct avec la SoC et les inducteurs de puissance environnants pour prévenir les brûlures. Veiller à ce que l'environnement soit bien ventilé pendant l'exploitation afin d'éviter une accumulation de chaleur localisée, ce qui pourrait entraîner une surchauffe. De plus, ne placez pas l'appareil dans la lumière directe du soleil. Il est recommandé de choisir entre les [ventilateur de refroidissement](./sige-active-cooling-kit), [Évier thermique](./sige-diy-case1), ou des kits de refroidissement tiers basés sur des conditions d'utilisation spécifiques pour assurer une performance de refroidissement optimale.

:::
