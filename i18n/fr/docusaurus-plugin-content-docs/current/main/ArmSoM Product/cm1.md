---
title: "ArmSoM CM1 Ohio RK3506J Documentation du module de calcul industriel"
image: /img/armsom-social-card.png
description: "ArmSoM-CM1 est un produit de qualité industrielle doté du processeur d'applications tricore Cortex-A7 RK3506J. Il fonctionne dans une plage de température de -40°C à 85°C et est spécialement conçu pour les passerelles industrielles, HMI, PLC, les systèmes de PLV portables et les applications de contrôle d'affichage d'appareils ménagers."
keywords: [ArmSoM, armsom-CM1, RK3506J Development Boards, RK3506J Core board, Rockchip]
sidebar_label: "CM1"
sidebar_position: 5
slug: /armsom-cm1
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="armsom-cm1-and-cm1-io-development-kit" className="armsom-section-anchor" />

<ProductIntro model="cm1" title="Kit de développement ArmSoM-CM1 et CM1-IO" />

<span id="product-introduction" className="armsom-section-anchor" />

## Présentation du produit {#11-product-introduction}

ArmSoM-CM1 est un ordinateur sur module (COM) basé sur le Rockchip RK3506J (tri-core Cortex-A7 + un seul cœur Cortex-M0). Il dispose d'un riche ensemble d'interfaces périphériques telles que SAI, USB2 OTG, RMII et CAN. Ce module répond aux exigences minimales du système et comprend un port d'alimentation et de programmation de type C embarqué, une interface d'affichage MIPI DSI et une fente d'extension de carte SD.

Le kit ArmSoM-CM1 est composé du module CM1 associé au panneau porte-avions CM1-IO, offrant des ressources périphériques encore plus riches : deux ports Ethernet 10/100, deux ports USB2.0 Ports hôtes, Wi-Fi embarqué, interface d'affichage MIPI DSI, prise casque, entrée microphone, et 72 GPIOs a été acheminé depuis le module de base.

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1.jpg" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1.jpg" alt="CM1 module and development kit" loading="lazy" /></a><figcaption>Module et kit de développement CM1 · Cliquez pour voir l'image</figcaption></figure>

La suite de développement du kit ArmSoM-CM1 fournit **documentation complète de développement du système Linux** et **Ressources logicielles libres**- Oui. Les clients d'entreprise peuvent acheter directement le module de base pour le développement de produits finaux. ArmSoM livre **Code source du système complet** (y compris les correctifs de personnalisation du noyau, les pilotes périphériques et les chaînes d'outils) en tant que matériel open-source, accélérant considérablement les cycles de développement de produits clients.

Pour maximiser l'efficacité du développement des entreprises et raccourcir les cycles de R-D, nous intégrons systématiquement les éléments suivants : **Ressources pour le développement de la totalité du cycle de vie** pour les utilisateurs du module de base:

​1. **Matériel de conception d'actifs**
- Schéma de référence du module de base / du tableau de bord (y compris les lignes directrices sur l'intégrité du signal à grande vitesse)
- Structure mécanique Modèles 3D (format STEP)
- Éléments clés Bibliothèques d'empreintes de pas
- Spécifications du connecteur industriel et manuels de définition d'interface

​2. **Suite de livraison de logiciels**
- Images du système d'usine prévalidé (construire avec Buildroot)
- Chaîne d'outils de compilation croisée
- Configuration des modèles de configuration du bloc de support de carte (BSP) et de l'arborescence des périphériques
- Cadre de développement des moteurs périphériques modulaires

## Domaines d'application {#12-application-areas}

Le RK3506J trouve une application étendue dans différents domaines, notamment le contrôle industriel, le contrôle d'affichage intelligent des appareils, HMI (Human-Machine Interface), et l'information industrielle et le traitement des données.

<span id="product-hardware" className="armsom-section-anchor" />

## Informations matérielles {#hardware-information}

### Interfaces matérielles CM1 {#cm1-hardware-interfaces}

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1-front&back1.jpg" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1-front&back1.jpg" alt="CM1 module interfaces" loading="lazy" /></a><figcaption>Interfaces module CM1 · Cliquez pour afficher l'image</figcaption></figure>

### Spécifications matérielles CM1 {#cm1-hardware-specifications}

<table className="armsom-spec-table">
    <thead>
        <tr>
            <th>Catégorie</th>
            <th>Spécification</th>
            <th>Catégorie</th>
            <th>Spécification</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th scope="row">SOC</th>
            <td><li>Rockchip RK3506J</li></td>
            <th scope="row">CPU</th>
            <td><li>Processeur de cœurs de trois cœurs RK3506 et processeur de cœur unique Cortex-M0</li></td>
        </tr>
        <tr>
            <th scope="row">GPU</th>
            <td><li>Moteur graphique 2D</li><li>Matériel intégré d'accélération 2D haute performance</li></td>
            <th scope="row">Mémoire</th>
            <td><li>256/512MB DDR3L</li></td>
        </tr>
        <tr >
            <th scope="row">Stockage</th>
            <td><li>256/512MB Flash NAND</li><li>Prise en charge de l'extension de la carte microSD</li></td>
            <th scope="row">Sortie vidéo</th>
            <td><li>1 x MIPI DSI (2Lane, 1.5Gbps)</li></td>
        </tr>
        <tr>
            <th scope="row">40-PIN et 44-PIN</th>
            <td><li>Expose toutes les fonctions restantes de la puce RK3506J</li></td>
            <th scope="row">Boutons</th>
            <td><li>1x Maskrom Key (pour entrer dans le mode de programmation de maskrom)</li></td>
        </tr>
        <tr>
            <th scope="row">Alimentation électrique</th>
            <td><li>Type-C 5V</li></td>
            <th scope="row">Soutien OS</th>
            <td><li>Officiellement supporté par Rockchip: Buildroot</li></td>
        </tr>
        <tr>
            <th scope="row">Dimensions</th>
            <td><li>70 mm x 42mm</li></td>
            <th scope="row">Température de fonctionnement</th>
            <td><li>-40°C ~ 85°C</li></td>
        </tr>
    </tbody>
</table>

### Interface matérielle CM1-IO {#cm1-io-hardware-interface}
![ArmSoM CM1-IO](/img/cm/armsom-cm1-io.jpg)

<div className="armsom-image-caption">ArmSoM CM1-IO</div>


### Spécifications du matériel CM1-IO {#cm1-io-hardware-specifications}

<table className="armsom-spec-table">
    <thead>
        <tr>
            <th>Catégorie</th>
            <th>Spécification</th>
            <th>Catégorie</th>
            <th>Spécification</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th scope="row">40-PIN & 44-PIN En-tête féminin</th>
            <td><li>Expand les fonctions restantes du module central</li></td>
            <th scope="row">En-tête 40-PIN</th>
            <td><li>Partiellement compatible avec la broche avec Raspberry Pi 40pin pour connecter des périphériques accessoires riches</li><li>Supporte UART/SPI/I2C/I2S/PWM/5V Puissance/3.3V Puissance</li></td>
        </tr>
        <tr>
            <th scope="row">Interfaces USB</th>
            <td><li>1 × Type C (puissance et programmation seulement)</li>
            <li>2 × USB2.0 HOST</li></td>
            <th scope="row">Réseautage</th>
            <td><li>Ports Ethernet 2 × 10/100</li><li>1 × WiFi5/BT4.2</li></td>
        </tr>
        <tr>
            <th scope="row">Audio</th>
            <td><li>1 × Casque/Mic</li></td>
            <th scope="row">En-tête 12-PIN</th>
            <td><li>Supporte RS485/CAN/MICIN/SPK</li></td>
        </tr>
        <tr>
            <th scope="row">Alimentation électrique</th>
            <td><li>Type-C 5V</li><li>DC 12V Jack</li></td>
            <th scope="row">Soutien OS</th>
            <td><li>Officiellement supporté par Rockchip: Buildroot</li></td>
        </tr>
        <tr>
            <th scope="row">Dimensions</th>
            <td><li>100 mm x 70mm</li></td>
            <th scope="row">Température de fonctionnement</th>
            <td><li>-40°C ~ 85°C</li></td>
        </tr>
    </tbody>
</table>

### Schéma de bloc RK3506J {#rk3506j-block-diagram}
<details>
    <summary>
      Schéma de bloc RK3506J
    </summary>
        <img
  src="/img/forge/rk3506j.png"
  alt="rk3506j block diagram"
  className="session-details-live-video"/>
</details>

### Définitions des épingles {#pin-definitions}

<details>
    <summary>
     En-tête 40-PIN
    </summary>
       
<div className='gpio_style'>  

| Numéro GPIO |  Fonction  |   Épingle    |  Épingle     |  Fonction  | Numéro GPIO |  
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: |   
|             |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |             |  
|     4     |   RM_IO4/SAI0_SDI0/GPIO0_A4_d| <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |           |             |
|     5     | RM_IO5/SAI0_SDI1/GPIO0_A5_d  |  <div className='green'>5</div>  | <div className='black'>6</div>  |    GND    |           |             |
|59|DSMC_SLV_RDYN/RM_IO31/UART5_RX_M1<br/>FLEXBUS0_D0/DSMC_CSN3/VO_LCDC_D0<br/>GPIO1_D3_d |  <div className='green'>7</div>  | <div className='green'>8</div>  |<div className='orange-txt'>UART0_TX</div>RM_IO22/JTAG_TCK_M1/GPIO0_C6_u   |     22      |
||GND|  <div className='black'>9</div>  | <div className='green'>10</div> |<div className='orange-txt'>UART0_RX</div>RM_IO23/JTAG_TMS_M1/GPIO0_C7_u  |     23  |
|58|DSMC_SLV_CSN0/RM_IO30/UART5_TX_M1<br/>FLEXBUS0_D1/DSMC_CSN2/VO_LCDC_D1<br/>GPIO1_D2_d| <div className='green'>11</div>  |<div className='green'>12</div>|GPIO1_D1_d/DSMC_SLV_D7<br/>RM_IO29UART5_RTSN_M1/DSM_AUD_LP_M0<br/>FLEXBUS0_D2/DSMC_DQS1/VO_LCDC_D2|57|
| 52 |DSMC_SLV_D2/FLEXBUS0_D7<br/>DSMC_D11/VO_LCDC_D7<br/>GPIO1_C4_d | <div className='green'>13</div>  | <div className='green'>14</div> |GPIO1_C5_d<br/>DSMC_SLV_D3/FLEXBUS0_D6<br/>DSMC_D12/VO_LCDC_D6|53|
|51  |DSMC_SLV_D1/RM_IO28/SAI2_SDO_M1<br/>FLEXBUS1_CSN_M5/FLEXBUS0_D8<br/>DSMC_D10/VO_LCDC_D8<br/>GPIO1_C3_d | <div className='green'>15</div>  | <div className='green'>16</div> |GPIO1_C2_d<br/>DSMC_SLV_D0/RM_IO27SAI2_SDI_M1<br/>FLEXBUS0_CSN_M5/DSM_AUD_RP_M0<br/>FLEXBUS0_D9/DSMC_D9/VO_LCDC_D9| 50 |
|  |  +3.3V | <div className='red'>17</div> | <div className='green'>18</div> |GPIO1_C1_d/DSMC_SLV_DQS0/SAI2_MCLK_M1<br/>FLEXBUS1_CSN_M4/DSM_AUD_RN_M0<br/>FLEXBUS0_CLK/DSMC_D8/VO_LCDC_D10    |  49 |
| 48 |DSMC_SLV_CLK/FLEXBUS0_CSN_M4<br/>DSMC_INT1/FLEXBUS1_CLK<br/>DSMC_RESETN/VO_LCDC_D11<br/>GPIO1_C0_d| <div className='green'>19</div>  | <div className='green'>20</div> |SARADC_IN2/GPIO4_B2_z| 138  |
| 46 |FLEXBUS0_CSN_M3/FLEXBUS0_D11<br/>FLEXBUS1_D14/DSMC_CSN0<br/>VO_LCDC_D13/GPIO1_B6_d| <div className='green'>21</div>  | <div className='green'>22</div> |GPIO1_B7_d<br/>FLEXBUS1_CSN_M3/FLEXBUS0_D10<br/>FLEXBUS1_D15/DSMC_RDYN/VO_LCDC_D1 | 47  |
| 44 |FLEXBUS0_CSN_M2/FLEXBUS0_D13<br/>FLEXBUS1_D12/DSMC_D6<br/>VO_LCDC_D15GPIO1_B4_d| <div className='green'>23</div>  | <div className='green'>24</div> |GPIO1_B5_d<br/>FLEXBUS1_CSN_M2/FLEXBUS0_D12<br/>FLEXBUS1_D13/DSMC_D7/VO_LCDC_D14 | 45 |
| |  GND | <div className='black'>25</div>  | <div className='green'>26</div> |GPIO1_B3_d<br/>RM_IO26/SAI2_LRCK_M1FLEXBUS1_CSN_M1<br/>FLEXBUS0_D14/FLEXBUS1_D11<br/>DSMC_INT3/VO_LCDC_D16|     43      |
|  41 |RM_IO24/UART5_CTSN_M1<br/>FLEXBUS1_CSN_M0/FLEXBUS1_D9<br/>DSMC_CSN1/VO_LCDC_D184<br/>GPIO1_B1_d|  <div className='green'>27</div>  | <div className='green'>28</div> |GPIO1_B2_d<br/>RM_IO25/SAI2_SCLK_M1FLEXBUS0_CSN_M1<br/>FLEXBUS0_D15/FLEXBUS1_D10<br/>DSMC_INT2/VO_LCDC_D17| 42 |
|40  |FLEXBUS0_CSN_M0/FLEXBUS1_D8<br/>DSMC_D5/VO_LCDC_D19<br/>GPIO1_B0_d| <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |           |
|38 |FLEXBUS1_D6/DSMC_D3<br/>VO_LCDC_D21/GPIO1_A6_d| <div className='green'>31</div>  | <div className='green'>32</div> |GPIO1_A7_d/FLEXBUS1_D7<br/>DSMC_D4/VO_LCDC_D20|    39     |
| 37  |FLEXBUS1_D5/DSMC_D2VO_LCDC_D22<br/>GPIO1_A5_d| <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |      |
| 35  |FLEXBUS1_D3/DSMC_D0/VO_LCDC_CLK<br/>GPIO1_A3_d| <div className='green'>35</div>  | <div className='green'>36</div> |GPIO1_A4_d/FLEXBUS1_D4<br/>DSMC_D1/VO_LCDC_D23   |    36      |
|33 |DSMC_SLV_INT/DSMC_INT0<br/>FLEXBUS1_D1/DSMC_CLKN<br/>VO_LCDC_VSYNC/GPIO1_A1_d | <div className='green'>37</div>  | <div className='green'>38</div> |GPIO1_A2_d/FLEXBUS1_D2<br/>DSMC_DQS0/VO_LCDC_HSYNC|     34     |
| |  GND | <div className='black'>39</div>  | <div className='green'>40</div> |GPIO1_A0_d/FLEXBUS1_D0<br/>DSMC_CLKP/VO_LCDC_DEN|     32     |

</div>  
</details>

<details>
    <summary>
    En-tête 12-PIN
    </summary>

| Épingle  | Attribution   | Descriptif                  | Épingle  | Attribution   | Descriptif                  |
    :--------: | :---------: | :--------: |  :--------: |  :--------: |  :--------: | 
| 1    | RS485_A      | RS485 Signal différentiel (+) | 2    | RS485_B      | RS485 Signal différentiel (-) |
| 3    | CAN_L        | CAN Signal différentiel de bus (faible) | 4    | CAN_H        | CAN Signal différentiel de bus (haut) |
| 5    | GND          | Système de base              | 6    | VBAT_RTC    | Entrée de batterie en temps réel de l'horloge du CCF |
| 7    | MICIN_P      | Entrée du microphone (+) (Differentiel) | 8    | MICIN_N      | Entrée du microphone (-) (Differentiel) |
| 9    | MICIN_P      | Entrée du microphone (+) (canal alternatif) | 10   | MICIN_N      | Entrée du microphone (-) (canal alternatif) |
| 11   | SPK_P        | Sortie du haut-parleur (+) (Differentiel) | 12  | SPK_N        | Sortie du haut-parleur (-) (Differentiel) |
</details>

### FLEXBUS {#flexbus}
<details>
    <summary>
    Correspondance FLEXBUS
    </summary>

| Épingle J8002 | Attribution  |    Numéro GPIO     | FlexBUS0 |
 :--------: | :---------: | :--------: |  :--------: | 
| 1~8  | DSMC_* / FLEXBUS1_D0~D7  | GPIO1_A0~A7 | Entrée seulement       |
| 9    | DSMC_D5 / FLEXBUS1_D8    | GPIO1_B0    | FLEXBUS0_CSN_M0  |
|11    | CAN1_TX / FLEXBUS1_D10   | GPIO1_B2    | FLEXBUS0_D15
|12~16 | CAN1_RX … DSMC_RDYN      | GPIO1_B3~B7 | FLEXBUS0_D14~D10 |
|18    | DSM_AUD_RN               | GPIO1_C1    | FLEXBUS0_CLK     |
|19    | DSM_AUD_RP               | GPIO1_C2    | FLEXBUS0_D9      |
|20~24 | MIPI_DSI_TE ~ RMII1_RSTn | GPIO1_C3~C7 | FLEXBUS0_D8~D4   |
|25    | USB20_OTG1_DRV_H         | GPIO1_D0    | FLEXBUS0_D3      |
|26    | UART4_RTSN               | GPIO1_D1    | FLEXBUS0_D2      |
|27    | UART4_RX                 | GPIO1_D2    | FLEXBUS0_D1      |
|28    | UART4_TX                 | GPIO1_D3    | FLEXBUS0_D0      |
</details>

Nous avons toujours cru que les meilleurs produits proviennent de conversations profondes avec les utilisateurs. Grâce à un praticien de notre communauté open-source qui a soigneusement repéré les zones à améliorer dans notre documentation ArmSoM-CM1 et a construit de manière proactive la 
[ArmSoM CM1 — plugin Claude Code](https://github.com/savaughn/armsom) pour nous, ce qui facilite la compréhension claire de la cartographie FLEXBUS dans ArmSoM-CM1.

<span id="product-resources" className="armsom-section-anchor" />

## Ressources pour le développement {#development-resources}

### Code source SDK {#sdk-source-code}
<div class="cards">
    <a href="https://github.com/ArmSoM/rk3506-rkr4.2-sdk" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>Code source</h2>
                <p>Linux pour les conseils de développement ARM</p>
            </div>
        </div>
    </a>
</div>

<span id="flash-images" className="armsom-section-anchor" />

### Images officielles {#official-images}

L'équipe ArmSoM utilise Buildroot comme fondation du système d'exploitation officiel CM1. [Comment clignoter l'image du système ?](/getting-start/flash-img)📤

Les systèmes suivants ont été testés et validés par ArmSoM:

Adresse du lecteur Cloud :

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Lien Google Drive</span>
</a>

| logo | Descriptif | Télécharger|
|:--------: | :---------: | :--------: |
|buildroot | **buildroot pour CM1:** <br/> Linux Amande 6.1, support RT-Thread 4.1, <br/> soutenir les programmes de métal nu, soutenir les multi-cores hétérogènes AMP, <br/> les correctifs préempts-RT/Xenomai en temps réel, <br/> cadre léger UI LVGL. |[Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Matériel {#hardware-resources}

Obtenez CM1 Schematics, fichiers DXF et d'autres ressources matérielles.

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
                <h2>CM1 SCH</h2>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Dessin CM1 2D</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>Carte du concepteur de référence CM1</h2>
        </div>
    </div>
</a>
</div>

<span id="product-manual" className="armsom-section-anchor" />

## Manuel de l'utilisateur {#user-manual}

:::tip
 Le texte suivant utilise le kit CM1 pour représenter CM1+CM1-IO 
:::

<span id="flash-tools" className="armsom-section-anchor" />

### Préparation des outils {#tool-preparation}

Préparez l’alimentation du kit, puis choisissez la mémoire NAND intégrée ou une carte microSD comme support de démarrage. Le reste du matériel dépend de votre utilisation.

| Utilisation | Matériel à prévoir |
| --- | --- |
| Alimenter le kit | CM1 + CM1-IO V1.1 et un adaptateur secteur (12 V DC, 2 A) avec une fiche cylindrique de 5,5 mm de diamètre extérieur, adaptée à la broche centrale de 2,0 mm de la prise. |
| Écrire sur la mémoire NAND intégrée | Reliez le port USB-C de CM1 à un ordinateur avec un câble USB-C de données. Laissez la carte sous tension pendant l’écriture. |
| Démarrer sur microSD | Une carte microSD (TF) d’au moins 8 Go, de classe 10 ou supérieure, et un lecteur de cartes. |
| Périphériques en option | Pour la console série, utilisez un adaptateur USB-TTL. Selon l’usage, prévoyez un câble Ethernet, un écran LCD, un câble audio pour le connecteur de 0,8 mm ou un casque avec fiche de 3,5 mm. |

ArmSoM a testé ces cartes SanDisk : microSD de 32 Go pour le développement, cartes de 32 Go pour caméras embarquées ou de surveillance en fonctionnement continu, 8 Go de classe 10, et microSDXC de 128 Go de classe 10 (48 Mo/s).

#### Accessoires {#accessories}

Nos accessoires officiels conçus pour le kit ArmSoM-CM1 visent à vous aider à obtenir les meilleures performances de votre ordinateur.

<div class="cards">
<a href="./armsom-display-7-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-7hd.png')} alt="ArmSoM Display 7 HD"/>
    </div>
    <div class="card-content">
        <h2>Affichage-7-hd</h2>
        <p>Un écran tactile 7-inch adapté aux projets interactifs comme les systèmes de divertissement et les tableaux de bord d'information.</p>
    </div>
</div>
</a>
</div>

### Alimentation {#power-supply}

Pour alimenter le kit, branchez l’alimentation 12 V CC sur la prise cylindrique de la carte porteuse CM1-IO. Utilisé seul, le module CM1 peut être alimenté en 5 V par son port USB-C.

### Modes de flashage {#selection-of-burning-method}

<FlashOptions model="cm1" />

## Tests des interfaces et des performances {#interface-usage}

Si vous utilisez le kit CM1 pour la première fois, veuillez vous familiariser avec chaque produit [interface matérielle](#cm1-io-hardware-interface).

Si vous utilisez Buildroot avec le compte `root`, omettez `sudo` dans les commandes ci-dessous.

### Port de débogage {#debug-port}


<img src="/img/cm/armsom-cm1-debug.png" alt="CM1-IO USB to TTL serial connection" width="400" style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

Connectez le câble série USB au câble série TTL comme indiqué ci-dessous:

| CM1-IO       | se connecter  | port |
| --------------- | ----- | ------ |
| **GND** (pin 6) | ---> | GND |
| **TX** (pin 8)  | ---> | RX |
| **RX** (pin 10) | ---> | TX |

PC peut également se connecter à l'interface Type-C pour le débogage adb

### gmac {#gmac}

1. D'abord, insérer une extrémité du câble Ethernet dans l'interface Ethernet du kit CM1, connecter l'autre extrémité du câble au routeur et s'assurer que le réseau est déconnecté
2. Une fois le système démarré, il attribuera automatiquement une adresse IP à la carte Ethernet via DHCP, sans aucune autre configuration requise
3. La commande pour afficher les adresses IP dans le système Linux du kit CM1 est la suivante :
```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
2: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN group default qlen 10
    link/can
3: eth0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 16:b1:42:f4:f6:69 brd ff:ff:ff:ff:ff:ff
4: eth1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 32:81:2f:73:98:c8 brd ff:ff:ff:ff:ff:ff
5: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether cc:64:1a:61:e9:b5 brd ff:ff:ff:ff:ff:ff
```

4. Utilisez l'outil ping pour déterminer si le réseau est connecté.

La commande de tester la connectivité réseau est la suivante. La commande ping peut être interrompue en appuyant sur la touche raccourci Ctrl+C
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

### WIFI {#wifi}

#### Station WIFI {#wifi-station}

Le mode Wi-Fi Station est un mode d'exploitation qui permet à un appareil Wi-Fi de se connecter à un réseau Wi-Fi et de communiquer avec d'autres appareils.

<details className="armsom-terminal-details">
<summary>Afficher les commandes complètes et la sortie du terminal</summary>

```bash
armsom@armsom:~$ sudo ifconfig wlan0 up #Open wlan0
armsom@armsom:~$ ifconfig -a
armsom@armsom:~$ ifconfig -a
can0 Link encap:UNSPEC HWaddr 00-00-00-00-00-00-00-00-00-00-00-00-00-00-00-00
NOARP MTU:16 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:10
RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:45

eth0 Link encap:Ethernet HWaddr 9E:3C:0C:CC:4D:1D
UP BROADCAST MULTICAST MTU:1500 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000
RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:54 Base address:0x2000

eth1 Link encap:Ethernet HWaddr A2:3C:0C:CC:4D:1D
UP BROADCAST MULTICAST MTU:1500 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000 RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:56 Base address:0x2000

lo Link encap:Local Loopback
inet addr:127.0.0.1 Mask:255.0.0.0
UP LOOPBACK RUNNING MTU:65536 Metric:1
RX packets:578 errors:0 dropped:0 overruns:0 frame:0
TX packets:578 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000
RX bytes:28940 (28.2 KiB) TX bytes:28940 (28.2 KiB)

wlan0 Link encap:Ethernet HWaddr CC:64:1A:61:E8:19
BROADCAST MULTICAST MTU:1500 Metric: 1
RX packets: 0 errors: 0 dropped: 0 overruns: 0 frame: 0
TX packets: 0 errors: 0 dropped: 0 overruns: 0 carrier: 0
collisions: 0 txqueuelen: 1000
RX bytes: 0 (0.0 B) TX bytes: 0 (0.0 B)
armsom@armsom:~$ connmanctl #Enter the Wi-Fi console
connmanctl> enable wifi #Enable Wi-Fi, enabled by default
connmanctl> agent on #Turn on the agent
connmanctl> scan wifi #Turn on Wi-Fi scanning, supports multiple scans
connmanctl> services #List scanned Wi-Fi networks
connmanctl> services
 TP-Link_210A         wifi_cc641a61e819_54502d4c696e6b5f32313041_managed_psk
    lulu                 wifi_cc641a61e819_6c756c75_managed_psk
    Triductor_5GAp       wifi_cc641a61e819_547269647563746f725f35474170_managed_none
    OrayBox-2.4G-FD5C    wifi_cc641a61e819_4f726179426f782d322e34472d46443543_managed_none
    R4R-2G               wifi_cc641a61e819_5234522d3247_managed_psk
                         wifi_cc641a61e819_hidden_managed_psk
    R3mini_Router2G      wifi_cc641a61e819_52336d696e695f526f757465723247_managed_psk
    R4R-5G               wifi_cc641a61e819_5234522d3547_managed_psk
    lulu_5G              wifi_cc641a61e819_6c756c755f3547_managed_psk
    OrayBox-5G-FD5C      wifi_cc641a61e819_4f726179426f782d35472d46443543_managed_none
    ydtx                 wifi_cc641a61e819_79647478_managed_psk
    Tri_Mesh_FH_         wifi_cc641a61e819_5472695f4d6573685f46485f_managed_psk
    Triductor_2GAp       wifi_cc641a61e819_547269647563746f725f32474170_managed_none
    R3mini_Router5G      wifi_cc641a61e819_52336d696e695f526f757465723547_managed_psk
    DIRECT-a4-HP M227f LaserJet wifi_cc641a61e819_4449524543542d61342d4850204d32323766204c617365724a6574_managed_psk
    CFG_2G               wifi_cc641a61e819_4346475f3247_managed_psk
                         wifi_cc641a61e819_hidden_managed_none
    Kingstar-Lo          wifi_cc641a61e819_4b696e67737461722d4c6f_managed_psk
    jachunfree_5         wifi_cc641a61e819_6a616368756e667265655f35_managed_psk
    ChinaNet-mbCu-5G     wifi_cc641a61e819_4368696e614e65742d6d6243752d3547_managed_psk
    HH-V-1               wifi_cc641a61e819_48482d562d31_managed_psk
    ChinaNet-2MNZ        wifi_cc641a61e819_4368696e614e65742d324d4e5a_managed_psk
    ChinaNet-AtTi        wifi_cc641a61e819_4368696e614e65742d41745469_managed_psk
    ChinaNet-mbCu        wifi_cc641a61e819_4368696e614e65742d6d624375_managed_psk
    recynova             wifi_cc641a61e819_726563796e6f7661_managed_psk
    DIRECT-sk-HUAWEI PixLab X1 wifi_cc641a61e819_4449524543542d736b2d485541574549205069784c6162205831_managed_psk
    ChinaNet-AtTi-5G     wifi_cc641a61e819_4368696e614e65742d417454692d3547_managed_psk
    recynova-5G          wifi_cc641a61e819_726563796e6f76612d3547_managed_psk
    Eureka-office        wifi_cc641a61e819_457572656b612d6f6666696365_managed_psk
    BTWIFI6-042426       wifi_cc641a61e819_425457494649362d303432343236_managed_psk
    Eureka-guest         wifi_cc641a61e819_457572656b612d6775657374_managed_psk
    ACCO-TEST            wifi_cc641a61e819_4143434f2d54455354_managed_psk
    Kingstar-Lo-5G       wifi_cc641a61e819_4b696e67737461722d4c6f2d3547_managed_psk
    jachun_link5g        wifi_cc641a61e819_6a616368756e5f6c696e6b3567_managed_psk
    ChinaNet-Ns24        wifi_cc641a61e819_4368696e614e65742d4e733234_managed_psk
    CMCC-YM6M            wifi_cc641a61e819_434d43432d594d364d_managed_none
```

</details>
À partir de la liste Wi-Fi numérisée, utilisez Connect XXXX pour vous connecter.

```bash
connmanctl> connect wifi_cc641a61e819_79647478_managed_psk
connmanctl> exit #Exit the terminal.
```
Après avoir réussi la connexion, utilisez la commande ifconfig pour afficher l'adresse IP obtenue par wlan0.

```bash
armsom@armsom:~$ ping www.baidu.com
```

### BT {#bt}

**1. Afficher Bluetooth**

```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: USB
        BD Address: CC:64:1A:61:E9:B6  ACL MTU: 1021:6  SCO MTU: 255:12
        UP RUNNING
        RX bytes:824 acl:0 sco:0 events:63 errors:0
        TX bytes:2289 acl:0 sco:0 commands:63 errors:0
        Features: 0xff 0xff 0xff 0xfa 0xdb 0xbf 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV2 HV3
        Link policy: RSWITCH HOLD SNIFF PARK
        Link mode: PERIPHERAL ACCEPT
        Name: 'BlueZ 5.77'
        Class: 0x000414
        Service Classes: Unspecified
        Device Class: Audio/Video, Loudspeaker
        HCI Version: 5.2 (0xb)  Revision: 0xddc8
        LMP Version: 5.2 (0xb)  Subversion: 0x1141
        Manufacturer: Realtek Semiconductor Corporation (93)
```
**bleutoothctl**
```bash
armsom@armsom:~$ bluetoothctl
```
**Saisissez la commande suivante pour vous connecter**
```bash
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair yourDeviceMAC
```

### USB {#usb}

**Stockage USB**
1. D'abord, insérer le lecteur flash USB ou le disque dur portable USB dans l'interface USB du kit CM1
2. Si vous pouvez voir la sortie de sdX en exécutant la commande suivante, elle indique que la reconnaissance du lecteur USB est réussie
```
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. La commande mount peut être utilisée pour monter un lecteur USB vers/mnt, puis les fichiers du lecteur USB peuvent être consultés

```
armsom@armsom:~$ sudo mount /dev/sda1 /mnt
```

4. Après le montage, vous pouvez utiliser le `df - h` commande pour voir l'utilisation de la capacité et les points de montage du lecteur flash USB

```
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /mnt
```

### audio {#audio}

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1-sound.png" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1-sound.png" alt="CM1-IO audio wiring" loading="lazy" /></a><figcaption>Câblage audio CM1-IO · Cliquez pour voir l'image</figcaption></figure>
Vérifiez la carte son dans le système.

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchiprk730 [rockchip-rk730], device 0: dailink-multicodecs HiFi-0 [dailink-multicodecs HiFi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

enregistrement sonore
```bash
arecord -D hw:0,0 -f S16_LE -t wav -c2 -r 16000 -d 5 /userdata/t.wav
```

lecture
```bash
aplay /userdata/t.wav
```

## Énoncé de la longévité du produit {#product-longevity-statement}

ArmSoM-CM1 sera produit jusqu'au mois de juillet 2035.

## Acheter des échantillons {#purchase-samples}

ArmSoM Site indépendant : [https://item.taobao.com/item.htm?ft=t&id=965592864051](https://item.taobao.com/item.htm?ft=t&id=965592864051)

ArmSoM AliExpress Magasin Officiel:

ArmSoM Taobao Magasin Officiel: [https://item.taobao.com/item.htm?ft=t&id=965592864051](https://item.taobao.com/item.htm?ft=t&id=965592864051)

Pour les OEM et ODM, veuillez communiquer avec : sales@armsom.org

## Notes importantes {#important-notes}

:::caution [Protection contre les décharges électrostatiques (ESD)]
1. Portez toujours une sangle antistatique ou prenez des précautions ESD avant de manipuler le dispositif pour éviter les dommages.
2. L'assemblage doit être effectué dans un environnement contrôlé par l'EDD. Évitez l'opération dans des conditions sèches et à faible humidité.
3. Lorsqu'il n'est pas utilisé, conserver le dispositif dans un sac antistatique dans un environnement à basse humidité et à température contrôlée.
4. Éviter les frictions ou les collisions lors de la manipulation du dispositif pour empêcher la production d'électricité statique.
5. Manipulation de l'appareil par ses bords, évitant tout contact direct avec des copeaux sur la carte mère.
6. Ne pas brancher ou débrancher des câbles ou d'autres dispositifs pendant que le système est allumé pour éviter les dommages causés par les surtensions.
7. Avant de brancher/débrancher les interfaces GPIO/MIPI, éteindre le périphérique et débrancher le câble d'alimentation. 
:::

:::danger [Gestion thermique]

Sans mesures de refroidissement efficaces, la température de surface du SoC principal peut dépasser 60°C. Évitez tout contact direct avec la SoC et les incitateurs de puissance environnants pour prévenir les brûlures. Assurer une ventilation adéquate autour du dispositif pendant le fonctionnement. Ne placez pas le SBC en plein soleil. Il est recommandé d'utiliser le [Kit ventilateur et chauffe-eau](./sige-active-cooling-kit) ou [Cas de bricolage](./sige-diy-case1), ou des solutions de refroidissement tierces appropriées pour assurer une performance thermique optimale.

:::
