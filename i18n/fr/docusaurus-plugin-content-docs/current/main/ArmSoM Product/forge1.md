---
title: "ArmSoM Forge1 RK3506J – Images Linux et manuel"
description: "Choisissez une image Buildroot pour carte SD ou NAND, consultez l’arbre de périphériques du RK3506J dans Linux et vérifiez le noyau et les ports réseau."
keywords: [ArmSoM, Forge1, RK3506J, Linux, Buildroot, Device Tree]
sidebar_label: "Forge1"
sidebar_position: 10
slug: /armsom-forge1
image: /img/forge/armsom-forge1.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import SdkSourceCards from '@site/src/components/SdkSourceCards';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="forge1-product-introduction" className="armsom-section-anchor" />

<ProductIntro model="forge1" title="ArmSoM Forge1 – Guide du matériel et de Linux" />

[Caractéristiques et emplacement des connecteurs](https://www.armsom.org/fr/armsom-forge1) · [Noyau Linux principal et SDK ArmSoM](#linux-support) · [Télécharger les images](#flash-images)

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Aperçu général   {#overview}
Forge1 est un produit de qualité industrielle alimenté par le processeur d'application RK3506J triple-core Cortex-A7. Fonctionnant dans une plage de température de -40°C à 85°C, il est spécialement conçu pour les passerelles industrielles, les interfaces HMI (Human-Machine Interfaces), les PLC (Programmable Logic Controllers), les appareils POS (Point de Vente) portables et les applications d'affichage/de contrôle d'appareils ménagers.

Le moteur matériel 2D intégré et le moteur de sortie d'affichage réduisent les frais généraux du processeur pour répondre aux exigences de rendu graphique exigeant.

Avec un ensemble complet d'interfaces périphériques – dont RS485 , USB2 , RMII (Interface indépendante des médias réduits), CAN (Réseau de zone de contrôle), DSMC (Microcontrôleur de signal numérique), Flexbus , et plus – il répond à divers besoins de développement d'applications tout en réduisant la complexité matérielle et les coûts de développement.

![ArmSoM-Forge1](/img/forge/forge1-banner-en.jpg)

<div className="armsom-image-caption">ArmSoM-Forge1</div>

## Manuel de l’utilisateur du Forge1 {#forge1-user-manual}

<a href="#product-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>Manuel de l’utilisateur du Forge1</h2>
            <p>Comment commencer avec votre Forge1</p>
        </div>
    </div>
</a>

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Informations matérielles   {#hardware-information}

### Interfaces matérielles   {#hardware-interfaces}
![armsom-forge1-front-back](/img/forge/armsom-forge1-layout.jpg)  

<div className="armsom-image-caption">armsom-forge1-avant-arrière</div>


### Spécifications du matériel   {#hardware-specifications}

<table>  
    <thead>  
        <tr>  
            <th>Catégorie</th>  
            <th>Spécifications</th>  
        </tr>  
    </thead>  
    <tbody align="left">  
        <tr>  
            <th>SoC</th>
            <th><li>Rockchip RK3506J</li></th>
        </tr>  
        <tr>  
            <th>CPU</th>  
            <th><li>Processeur triple cœur Cortex-A7 RK3506</li></th>  
        </tr>  
        <tr>  
            <th>GPU</th>  
            <th><li>Moteur graphique 2D</li><li>Matériel d'accélération haute performance 2D embarqué</li></th>  
        </tr>  
        <tr>  
            <th>Mémoire</th>  
            <th><li>512MB DDR3L</li></th>  
        </tr>  
        <tr>  
            <th>Stockage</th>  
            <th><li>NAND 512MB</li><li>Prise en charge de l'extension de carte microSD</li></th>
        </tr>  
        <tr>  
            <th>Réseautage</th>  
            <th><li>2 × 100M Ethernet</li></th>  
        </tr>  
        <tr>  
            <th>Sortie vidéo</th>  
            <th><li>1 x MIPI DSI (2Lane 1.5Gbps)</li></th>  
        </tr>  
        <tr>  
            <th>Audio</th>  
            <th><li>1 × Haut-parleur</li><li>1 × MIC</li></th>  
        </tr>  
        <tr>  
            <th>Interfaces USB</th>  
            <th><li>1 × Type C (puissance et programmation seulement)</li>  
            <li>1 × USB2.0 HOST</li></th>  
        </tr>  
        <tr>  
            <th>40-PIN</th>  
            <th><li>Partiellement compatible avec Raspberry Pi 40-pin pour la connectivité périphérique</li><li>Supporte UART/SPI/I2C/I2S/PWM/5V Puissance/3.3V Puissance</li></th>  
        </tr>  
        <tr>  
            <th>Alimentation électrique</th>  
            <th><li>D. À 12V/1A</li><li>Typec 5V/2A</li></th>  
        </tr>  
        <tr>  
            <th>Boutons</th>  
            <th><li>1x Maskrom Key (enters maskrom mode de flashage)</li></th>  
        </tr>  
        <tr>  
            <th>OS</th>  
            <th><li>Officiellement supporté par Rockchip: Buildroot</li><li>Autres images: Ubuntu, Debian, Armbian</li></th>
        </tr>  
        <tr>  
            <th>Dimensions</th>  
            <th><li>92 mm x 62mm</li></th>  
        </tr>  
        <tr>  
            <th>Température de fonctionnement</th>  
            <th><li>-40℃ ~ 85℃</li></th>  
        </tr>  
    </tbody>  
</table>  

### Schéma de bloc RK3506J   {#rk3506j-block-diagram}
<details>  
    <summary>  
      Schéma de bloc RK3506J  
    </summary>  
        <img  
  src="/img/forge/rk3506j.png"  
  alt="rk3506j block diagram"  
  className="session-details-live-video"/>  
</details>  

### Définitions des épingles   {#pin-definitions}
<details>
    <summary>
     En-tête 40-PIN (2.54mm)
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
    En-tête 14-PIN (2.54mm)
    </summary>

| Épingle  | Attribution   | Descriptif                          | Épingle  | Attribution   | Descriptif                          |
    :--------: | :---------: | :--------: |  :--------: |  :--------: |  :--------: | 
| 1    | RS485_A      | RS485 Signal différentiel (positif) | 2    | RS485_B      | RS485 Signal différentiel (négatif) |
| 3    | CAN_L        | CAN Prime de bus faible             | 4    | CAN_H        | CAN Prime de bus élevée            |
| 5    | GND          | Système de base                        | 6    | GND          | Système au sol (conception des redondants)     |
| 7    | MICIN_P      | Entrée du microphone positive (differentiel) | 8    | MICIN_N      | Entrée du microphone négatif (differentiel) |
| 9    | MICIN_P      | Entrée du microphone positive (canal alternatif) | 10   | MICIN_N      | Entrée de micros négatif (canal alternatif) |
| 11   | GND          | Remplacement du signal audio                  | 12   | VBAT_RTC     | Entrée d'alimentation de la batterie du CCF              |
| 13   | SPK_P        | Sortie du haut-parleur positive (drive différentielle) | 14   | SPK_N        | Sortie du haut-parleur négatif (drive différentielle) |

</details>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ressources pour le développement   {#development-resources}

### Code source du SDK {#sdk-source-code}

<SdkSourceCards model="forge1" />

### Noyau Linux principal et SDK ArmSoM {#linux-support}

**Premier démarrage** — Choisissez l’image Buildroot de la Forge1 pour carte SD ou mémoire NAND. Toutes deux utilisent Linux 6.1. Conservez le noyau et l’arbre de périphériques fournis ensemble.

**Développement sur le noyau principal** — La branche principale de Linux contient le fichier [`rk3506j-armsom-forge1.dts`](https://github.com/torvalds/linux/blob/master/arch/arm/boot/dts/rockchip/rk3506j-armsom-forge1.dts). Il décrit les deux contrôleurs Ethernet, la mémoire SPI NAND, le lecteur SD et UART0. Vérifiez USB, CAN, RS485 et l’affichage sur la révision de carte et le noyau retenus.

**Vérifier le système en cours d’exécution** — Dans le terminal de la carte, relevez la version du noyau, le modèle indiqué par l’arbre chargé et les interfaces réseau. Le nom du modèle seul ne permet pas de connaître l’origine du noyau. Testez chaque port séparément.

```sh
uname -r
cat /proc/device-tree/model && echo
ls /sys/class/net
```

<span id="flash-images" className="armsom-section-anchor" />

### Image officielle {#official-image}

ArmSoM organise ses images officielles par carte. Sur Google Drive, ouvrez `ArmSoM-Forge1/software` pour trouver les images Forge1. [Guide d'affichage de l'image](/getting-start/flash-img)

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" className="btn">
  <span>Lien Google Drive</span>
</a>

| Logo | Image système | Télécharger |
| :---: | :---: | :---: |
| ![Buildroot](/img/forge/buildroot-logo.png) | **Buildroot pour Forge1**<br/>Linux 6.1 images pour cartes SD ou flash NAND. Le SDK prend en charge LVGL, RT-Thread 4.1, les applications de métaux nus et le multitraitement hétérogène (AMP), et comprend des patchs en temps réel pour PREEMPT_RT et Xenomai. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu pour Forge1**<br/>Sélectionnez l'image Ubuntu pour votre sortie du dossier produit Forge1 sur Google Drive. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Debian](/img/sige/debian12-1.png) | **Debian pour Forge1**<br/>Vérifiez les noms de fichiers dans le dossier produit Forge1 pour les versions et les variantes de bureau Debian disponibles. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Système de tiers {#third-party-system}

| Logo | Descriptif | Télécharger |
| :---: | :---: | :---: |
| ![Armbian](/img/armbian-logo.png) | **Armbian pour Forge1**<br/>Armbian est un cadre pour la construction d'images Linux pour les ordinateurs mono-board. Il combine un noyau spécifique à un tableau avec un choix d'espace utilisateur pour produire un système amorçable. Les images préconstruites basées sur Debian ou Ubuntu sont disponibles pour Forge1. | [Armbian Forge1 téléchargements](https://armbian.com/boards/armsom-forge1) |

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
                <h2>Forge1 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Forge1 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>SMD Forge1</h2>
        </div>
    </div>
</a>
</div>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Manuel de l'utilisateur   {#user-manual}

<span id="flash-tools" className="armsom-section-anchor" />

### Préparation des outils {#tools-preparation}

Préparez la carte ArmSoM-Forge1, choisissez une alimentation et réunissez le matériel nécessaire au support de démarrage retenu.

| Usage | Matériel à prévoir |
| --- | --- |
| Alimentation (au choix) | Adaptateur secteur 12 V CC (fiche cylindrique de 5,5 mm de diamètre extérieur, broche centrale de la prise J1 de 2,0 mm) ou alimentation USB-C 5 V / 2 A. |
| Démarrage sur microSD | Carte microSD (TF) contenant une image du système, de 8 Go minimum et de classe 10 ou supérieure. Pour écrire l’image, prévoyez un ordinateur et un lecteur de cartes. |
| Démarrage sur le stockage embarqué | Utilisez le stockage monté sur la carte. Pour écrire une image, reliez l’ordinateur au port de programmation USB-C de la Forge1 avec un câble de données USB-C. |

**Accessoires en option**

| Usage | Matériel à prévoir |
| --- | --- |
| Console série | Câble série USB–TTL pour consulter les messages de démarrage et accéder à la console. |
| Réseau filaire | Câble Ethernet pour relier la Forge1 à un routeur ou à un commutateur. |

#### Accessoires {#accessories}
Nous avons conçu l'accessoire officiel ArmSoM-Sige pour vous aider à obtenir des performances optimales de votre ordinateur.

<div class="cards">
  <a href="./armsom-display-7-hd" class="card-link">
    <div class="card">
      <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-7hd.png')} alt="Card Image"/>
      </div>
      <div class="card-content">
        <h2>Affichage-7-HD</h2>
        <p>Un écran tactile 7-inch conçu pour des projets interactifs tels que les systèmes de divertissement et les tableaux de bord d'information.</p>
      </div>
    </div>
  </a>
</div>

<span id="doc-section-5" className="armsom-section-anchor" />

### Modes de flashage {#image-flashing}

<FlashOptions model="forge1" />

<span id="doc-section-6" className="armsom-section-anchor" />

## Tests des interfaces et des performances {#interface-usage}

Si c'est la première fois que vous utilisez le produit ArmSoM-Forge1, veuillez vous familiariser avec ses interfaces matérielles pour mieux comprendre le contenu ultérieur.  

| Interface matérielle | [Forge1](./armsom-forge1#hardware-interfaces) |  
|--------------------|-----------------------------------------------|  

### Débogue en série    {#debug-serial}
Connectez le câble série USB-à-TTL comme indiqué ci-dessous:  

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)  

<div className="armsom-image-caption">armsom-sige7-debug</div>


| Pin Forge1       | Connexion | Module série |  
|------------------|------------|---------------|  
| **GND** (Pin 6)  | →          | GND           |  
| **TX** (Pin 8)   | →          | RX            |  
| **RX** (Pin 10)  | →          | TX            |  

### Ethernet   {#ethernet}
1. Connectez une extrémité d'un câble Ethernet au port Ethernet du Forge1 et l'autre extrémité à un routeur. S'assurer que le réseau est disponible.  
2. Le système attribuera automatiquement une adresse IP à l'interface Ethernet via DHCP au démarrage.  
3. Pour afficher l'adresse IP dans le système Forge1S Linux :  
```bash  
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000  
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00  
    inet 127.0.0.1/8 scope host lo  
       valid_lft forever preferred_lft forever  
2: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN group default qlen 10  
    link/can  
3: eth0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000  
    link/ether 9e:06:ad:d5:e3:91 brd ff:ff:ff:ff:ff:ff  
4: eth1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000  
    link/ether 7e:09:de:1d:0c:46 brd ff:ff:ff:ff:ff:ff  
    inet 192.168.1.150/24 brd 192.168.1.255 scope global dynamic noprefixroute eth1  
       valid_lft 43173sec preferred_lft 37773sec  
```  

4. Utilisez le `ping` commande pour vérifier la connectivité réseau (presser `Ctrl+C` à la sortie):  
```bash  
armsom@armsom:~$ ping www.baidu.com
PING www.baidu.com (183.2.172.17): 56 data bytes  
64 bytes from 183.2.172.17: seq=0 ttl=52 time=10.838 ms  
...  
^C  
--- www.baidu.com ping statistics ---  
6 packets transmitted, 6 received, 0% packet loss  
```  

### Interface USB   {#usb-interface}
| Modèle   | Forge1 |  
|---------|--------|  
| **USB** | 1× Type-C (PD et programmation), 1× USB 2.0 HOST |  

**Essai des périphériques de stockage USB**  
1. Insérez un lecteur flash ou un disque dur externe USB dans le port Forge1S USB.  
2. Vérifier la détection avec:  
```bash  
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name  
   8        0  122880000 sda  
```  
3. Montez le lecteur USB :  
```bash  
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```  
4. Vérifier l'utilisation et le point de montage:  
```bash  
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test  
```  

### Audio   {#audio}
**Liste des périphériques audio**  
```bash  
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****  
card 0: rockchiprk730 [rockchip-rk730], device 0: dailink-multicodecs HiFi-0  
```  

**Enregistrement**  
```bash  
arecord -D hw:0,0 -f S16_LE -t wav -c2 -r 16000 -d 3 t.wav  
```  

**Lecture**  
```bash  
aplay t.wav  
```  

### RTC   {#rtc}
• Forge1 comprend une **LK8563S RTC IC**.  
• Insérez une batterie RTC 2-pin pour alimenter le RTC.  

**Vérifier le périphérique RTC**  
```bash  
armsom@armsom:~$ sudo dmesg | grep rtc
[    6.407133] rtc-hym8563 6-0051: registered as rtc0  
```  

**Synchroniser le temps du système au CCF**  
```bash  
armsom@armsom:~$ sudo hwclock -r                # Read RTC time
armsom@armsom:~$ sudo hwclock -w                # Write system time to RTC
armsom@armsom:~$ sudo poweroff
```  

**Vérification après la reconnexion**  
Après avoir rebranché la batterie du CCF:  
```bash  
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:35:40.461910+00:00  
armsom@armsom:~$ date
Fri Nov 3 10:36:01 UTC 2023  
```  

### MIPI DSI   {#mipi-dsi}
**Résolution maximale**: 1280x1280@60fps.  

![armsom-forge1-display](/img/forge/armsom-forge1-display.jpg)

<div className="armsom-image-caption">armom-forge1-affichage</div>


### CAN FD   {#can-fd}
**Liste des interfaces réseau**  
```bash  
armsom@armsom:~$ ifconfig -a
can0: <NOARP,MTU=16> ...  
```  

**Configuration CAN**  
```bash  
ip link set can0 down  
ip link set can0 type can bitrate 1000000 dbitrate 3000000 fd on  
ip -details link show can0  
ip link set can0 up  
```  

**Essais FD CAN**  
• **Envoyer le cadre standard**:  
  ```bash  
  cansend can0 123##1DEADBEEF  
  ```  
• **Envoyer le cadre étendu**:  
  ```bash  
  cansend can0 00000123##1DEADBEEF  
  ```  
• **Surveiller les messages CAN**:  
  ```bash  
  candump can0 &  
  ```  

## Certificat de produit {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

## Disponibilité   {#availability}
Le **Forge1** restera en production jusqu'à ce qu'au moins **Mai 2035**.

## Acheter des échantillons {#purchase-samples}
Site officiel de ArmSoM : [https://www.armsom.org/product-page/forge1](https://www.armsom.org/product-page/forge1)

Magasin officiel AliExpress ArmSoM : [https://aliexpress.com/item/3256807356692995.html](https://aliexpress.com/item/3256807356692995.html) 

ArmSoM Taobao Officiel Store: [https://item.taobao.com/item.htm?id=895906881225](https://item.taobao.com/item.htm?id=895906881225)

Pour OEM et ODM, veuillez contacter : sales@armsom.org

## Que disent les autres sur le Forge1 ? {#what-do-others-say-about-the-forge1}

- [CNX](https://www.cnx-software.com/2025/03/26/armsom-forge1-industrial-rockchip-rk3506j-sbc/): $23 ArmSoM Forge1 industriel SBC est propulsé par Rockchip RK3506J SoC
- [sesfoss](https://news.itsfoss.com/armsom-forge1/): ArmSoM Forge1 ressemble à une solution polyvalente pour les applications intégrées et multimédias
- [électronique-lab](https://www.electronics-lab.com/armsom-forge1-sbc-features-rockchip-rk3506j-soc-with-cortex-a7-m0-cores-for-industrial-and-audio-applications/):ArmSoM Forge1 SBC Caractéristiques Rockchip RK3506J SoC avec Core Cortex-A7/M0 pour applications industrielles et audio
- [contrôle de l'ordinateur portable](https://www.notebookcheck.com/Forge1-Neue-IoT-Alternative-zum-Raspberry-Pi-startet-guenstig.986743.0.html):Forge1 : Neue IoT-Alternative zum Raspberry Pi startet günstig
- [TAOofmac](https://taoofmac.com/space/reviews/2025/07/26/2145):Le ArmSoM Forge1
- [Platima Tinkers](https://www.youtube.com/watch?v=dwth8_nQvG4): ArmSoM Forge1 et Sige7 - Le meilleur ARM SBC que j'ai jamais testé !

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
