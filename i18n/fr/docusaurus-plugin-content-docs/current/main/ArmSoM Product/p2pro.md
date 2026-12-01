---
title: "ArmSoM P2 Pro Ohio RK3308 Audio and IoT Development Board Documentation"
description: "Le ArmSoM-P2pro est alimenté par le processeur Rockchip RK3308B-S, qui est livré avec un processeur quad-core 64-bit ARM Cortex-A35, USB, Ethernet, Bluetooth, connectivité sans fil et un moteur de détection de la voix.Avec de riches interfaces audio (comme MIC/PDM/SPDIF/I2S), RK3308 est le produit idéal pour Applications IoT et vocaux." 
keywords: [armsom, armsom-p2pro, rockchip, open source router，open source hardware]
sidebar_label: "P2pro"
sidebar_position: 12
slug: /armsom-p2pro
image: /img/link/p2pro.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
---

# Présentation du produit {#product-introduction}

Voyons le P2pro en 5 quelques minutes.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">Aperçu général</a><a href="#doc-section-2">Matériel</a><a href="#doc-section-3">Ressources</a><a href="#doc-section-4">Manuel de l'utilisateur</a><a href="#doc-section-5">Acheter des échantillons</a><a href="#doc-section-6">Que disent les autres sur le P2 pro ?</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## Aperçu général {#overview}

Le ArmSoM-P2pro est alimenté par le processeur Rockchip RK3308B-S, qui est livré avec un processeur quad-core 64-bit ARM Cortex-A35, USB, Ethernet, Bluetooth, connectivité sans fil et un moteur de détection de la voix.Avec de riches interfaces audio (comme MIC/PDM/SPDIF/I2S), RK3308 est le produit idéal pour Applications IoT et vocaux. Le ArmSoM-p2pro utilise la RAM de 512MB DDR3 et utilise la carte eMMC (facultatif) ou SD comme système de stockage.

![ArmSoM-P2pro](/img/link/p2pro.jpg)

<div className="armsom-image-caption">ArmSoM-P2pro</div>


### Paramètres clés {#key-parameters}

- **SoC**: Rockchip RK3308
- **CPU**: Quad-core ARM Cortex-A35@ 1.2GHz, 28nm
- **RAM**: 512MB DDR3
- **Flash**: 8GB eMMC, en option
- **WiFi et Bluetooth**: 802.11 a/b/g/n/ac et BT5.0 (AP6256)
- **Tension de fonctionnement**: Tension d'entrée large, 5V (tolérance à la tension ±5%)  
- **Température de fonctionnement**: 0°C ~ 70°C
- **Système d'exploitation**: 
  - **Officiellement supporté par Rockchip**: Debian11, Buildroot
  - **Soutien de tiers**: istoreos (non enroulé)
- **Poids**: 42g
- **Taille**: 52.5mm × 65mm 

<span id="doc-section-2" className="armsom-section-anchor" />

## Matériel {#hardware}

### Interface matérielle {#hardware-interface}

![armsom-p2pro-layout](/img/link/armsom-p2pro-layout.png)  

<div className="armsom-image-caption">Armom-p2pro-layout</div>


:::tip
 Le module PoE et le module eMMC de P2pro sont des accessoires en option. 
:::

### Schéma de bloc rk3308b-s {#rk3308b-s-block-diagram}

<details>
    <summary>
      Schéma de bloc rk3308b-s
    </summary>
    <img
  src="/img/sige/rk3308b-s.png"
  alt="rk3308b-s block diagram"
  className="session-details-live-video"/>
</details>

### Spécifications matérielles   {#hardware-spec}

<details>
    <summary>
      Spécifications matérielles P2pro
    </summary>

|         Modèle         |                        ArmSoM-p2 pro                         |
| :-------------------: | :----------------------------------------------------------: |
|          SoC          |                      RockChip RK3308B-S                      |
|          CPU          |               MRA quadricore Cortex-A35@1.3GHz                |
|          RAM          |                      256MB/512MB, DDR3                       |
|         Flash         |      8GB, eMMC en option. Soutien expansion de carte MicroSD      |
|      Réseautage       | 1x 100Mbit/s Ethernet(PoE optional), 802.11 a/b/g/n/ac & BT5.0 (AP6256) |
|          USB          |                   1x USB 2.0,1x USB Type-C                   |
|      Entrée audio      |        8x MIC(40PIN Header),1x PDM/I2S(40PIN Header)         |
|     Sortie audio      | 2x Ligne sortie(40PIN Header), 1x SPDIF sortie(40PIN Header), 1x Audio Jack |
|   Autres interfaces    | 1x SPI/UART(12PIN Header),1x I2S(40PIN Header;8channel,SDI=4CH,SDO=4CH),1x En-tête I2C(12PIN),1x UART(12PIN Header),2x PWM(12PIN Header),1x ADC(40PIN Header) |
|        Boutons        |              Bouton de récupération 1x Reset, bouton de récupération 1x              |
|          LED          |                         1x LED(RGB)                          |
|     Alimentation électrique      |                      USB Type-C(5V/2A)                       |
|          OS           |                 Debian11, Buildroot, istoreos                 |
|      Dimensions       |                        65mm x 52.5mm                         |
|        Poids         |                             30g                              |
| Température de fonctionnement |                          0°C ~ 70°C                          |

</details>


### Définition de la broche de matériel    {#hardware-pin-definition}

<details>
    <summary>
        40-PIN GPIO
    </summary>
   
<div className='gpio_style'>

| Numéro GPIO |               Fonction               |               Épingle               |               Épingle               |            Fonction             | Numéro GPIO |
| :---------: | :----------------------------------: | :-----------------------------: | :-----------------------------: | :-----------------------------: | :---------: |
|             |                +3.3V                 |  <div className='red'>1</div>   |  <div className='red'>2</div>   |              +5.0V              |             |
|             |             ADC_KEY_IN1              | <div className='green'>3</div>  |  <div className='red'>4</div>   |              +5.0V              |             |
|     69      |       GPIO2_A5 / I2S0_SCLK_TX        | <div className='green'>5</div>  | <div className='black'>6</div>  |       SPDIF_TX / GPIO0_C1       |     17      |
|     70      |  I2S0_SCLK_RX / GPIO2_A6 / PDM_CLK   | <div className='green'>7</div>  | <div className='green'>8</div>  |     I2S0_LRCK_TX / GPIO2_A7     |     71      |
|     68      | I2S0_8CH_MCLK / GPIO2_A4 / I2S0_MCLK | <div className='black'>9</div>  | <div className='green'>10</div> |     I2S0_LRCK_RX / GPIO2_B0     |     72      |
|     73      |         GPIO2_B1 / I2S0_SDO0         | <div className='green'>11</div> | <div className='green'>12</div> | PDM_SDI0 / GPIO2_B5 / I2S0_SDI0 |     77      |
|     74      |         GPIO2_B2 / I2S0_SDO1         | <div className='green'>13</div> | <div className='black'>14</div> | PDM_SDI1 / GPIO2_B6 /I2S0_SDI1  |     78      |
|     75      |         GPIO2_B3 / I2S0_SDO2         | <div className='green'>15</div> | <div className='green'>16</div> | PDM_SDI2 / GPIO2_B7 / I2S0_SDI2 |     79      |
|     76      |         GPIO2_B4 / I2S0_SDO3         | <div className='green'>17</div> | <div className='green'>18</div> | GPIO2_C0 / PDM_SDI3 / I2S0_SDI3 |     80      |
|             |                 GND                  | <div className='green'>19</div> | <div className='black'>20</div> |               GND               |             |
|             |              LINEOUT_L               | <div className='green'>21</div> | <div className='green'>22</div> |            LINEOUT_R            |             |
|             |               MICBIAS1               | <div className='green'>23</div> | <div className='green'>24</div> |            MICBIAS2             |             |
|             |                MICP1                 | <div className='green'>25</div> | <div className='green'>26</div> |              MICN1              |             |
|             |                MICP2                 | <div className='green'>27</div> | <div className='green'>28</div> |              MICN2              |             |
|             |                MICP3                 | <div className='green'>29</div> | <div className='green'>30</div> |              MICN3              |             |
|             |                MICP4                 | <div className='green'>31</div> | <div className='green'>32</div> |              MICN4              |             |
|             |                MICP5                 | <div className='green'>33</div> | <div className='green'>34</div> |              MICN5              |             |
|             |                MICP6                 | <div className='green'>35</div> | <div className='green'>36</div> |              MICN6              |             |
|             |                MICP7                 | <div className='green'>37</div> | <div className='green'>38</div> |              MICN7              |             |
|             |                MICP8                 | <div className='green'>39</div> | <div className='green'>40</div> |              MICN8              |             |

</div>  
</details>
 
<details>
    <summary>
        12-PIN GPIO
    </summary>
   
<div className='gpio_style'>

| Numéro GPIO |                           Fonction                           |               Épingle               |               Épingle               |          Fonction          | Numéro GPIO |
| :---------: | :----------------------------------------------------------: | :-----------------------------: | :-----------------------------: | :------------------------: | :---------: |
|     65      |                UART0_TX / GPIO2_A1 / SPI0_TX                 | <div className='green'>1</div>  | <div className='green'>2</div>  |    I2C1_SDA / GPIO0_B3     |     11      |
|     64      |                UART0_RX / GPIO2_A0 / SPI0_RX                 | <div className='green'>3</div>  | <div className='green'>4</div>  |    I2C1_SCL / GPIO0_B4     |     12      |
| 57 |           SPI2_CS / I2C0_SCL / GPIO1_D1 / UART1_TX           | <div className='green'>5</div>  |  <div className='red'>6</div>   |        VCC_IO +3.3V        | |
| 56 |          SPI2_CLK / I2C0_SDA / GPIO1_D0 / UART1_RX           | <div className='green'>7</div>  | <div className='black'>8</div>  |            GND             |             |
|     55      | JTAG_TMS / <div className='orange-txt'>UART2_TX_M0</div> / GPIO1_C7 / SPI2_TX | <div className='green'>9</div>  | <div className='green'>10</div> | PWM2 / GPIO0_B7 / I2C3_SDA |     15      |
|     54      | JTAG_TCK / <div className='orange-txt'>UART2_RX_M0</div> / GPIO1_C6 / SPI2_RX | <div className='green'>11</div> | <div className='green'>12</div> |  PWM3 / GPIO0_C0 / IR_RX   |     16      |
</div>   
  
</details>

<span id="doc-section-3" className="armsom-section-anchor" />

## Ressources {#resources}

### Code source {#source-code}

<div class="cards">
<a href="https://github.com/ArmSoM/armsom-p2pro-bsp" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Code source</h2>
            <p>Cadre de construction Armbian Linux</p>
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
| ![Debian 11](/img/sige/debian11-1.png) | **Debian 11 pour P2pro:** <br/>Debian 11 (Bullseye) images système. Ouvrez le dossier correspondant du produit dans le lecteur partagé; les versions disponibles et les variantes de bureau sont listées là. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Système de tiers   {#third-party-system}

| logo  | Descriptif  | Télécharger|
|:--------: | :---------: | :--------:  | 
|C'est ouvert | **Openwrt pour P2pro :** <br/>Openwrt est un système Linux intégré hautement modulaire et automatisé, doté de composants réseau puissants et d'évolutivité. |[Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

### Matériel {#hardware-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>P2pro SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>p2pro 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>P2pro SMD</h2>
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
</div>
<br/>

:::tip
 Version Change History v1.0 est une version interne (ne pas divulguer maintenant)  
:::

<span id="doc-section-4" className="armsom-section-anchor" />

## Manuel de l'utilisateur {#user-manual}

Le manuel d'utilisation de P2pro aide les utilisateurs à comprendre l'utilisation et la préparation de base nécessaires pour P2pro. 

Son modèle et sa version matérielle peuvent être trouvés imprimés sur le tableau lorsque vous avez obtenu P2pro.

Cet article vous donne un aperçu des informations sur le produit dans le plus de détails possible.

### Commencer {#getting-started}

Avant de commencer à utiliser ArmSoM-P2pro, veuillez préparer les éléments suivants

#### Préparation des outils {#tool-preparation}

* Tableau principal P2pro
* Alimentation: USB Type-C
  * Support 5V/2A
* Installation du système (choisir une) 
  * Carte MicroSD/Fut démarrage de la carte
    * Carte microSD/carte FT, classe 10 ou plus, au moins 8GB SDHC et lecteur de cartes
    * Les cartes TF à grande vitesse suivantes ont été testées et vérifiées par l'équipe ArmSoM
      * SanDisk 32GB TF (MicroSD) (Développeur recommandé)
      * SanDisk 32GB TF (MicroSD) Enregistreur de conduite et de surveillance de sécurité Carte de stockage dédiée (Running à long terme recommandé)
      * Sandisk TF 8G Classe10 microSD
      * Sandisk TF 128G Classe10 microSD XC TF 128G 48MB/S:
  * Démarrer eMMC à bord  
    * Câble de données de type C USB, port typec P2pro connecté à l'ordinateur, image d'écriture.

#### Options facultatives {#optional-options}

* Câble Ethernet
  * P2pro prend en charge l'accès Ethernet, jusqu'à 100M.
  * Le câble réseau est utilisé pour connecter P2pro au réseau local et à Internet.
* WIFI sans fil
  * P2pro prend en charge l'accès à Internet sans fil et prend en charge 802.11 a/b/g/n/ac & BT5.0 (AP6256)
* Câble audio
  * Vous pouvez lire l'audio par haut-parleurs ou casque en utilisant une prise standard 3.5 mm.
* Câble de données USB-A à USB-C

### Image de flashage  {#image-flashing}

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


### Configuration de l'interface  {#interface-setup}

Si c'est votre première utilisation du ArmSoM-P2pro, veuillez vous familiariser avec le [Interfaces périphériques](#Interface de logiciels) d'abord pour mieux comprendre ce qui suit.

#### 100M Ethernet   {#100m-ethernet}

Si vous utilisez un accès Ethernet filaire, veuillez insérer le câble réseau dans le port RJ45 sur ArmSoM-P2pro, et les de flashages du port réseau, indiquant le matériel connecté correctement.  

Configuration manuelle Ethernet

- Basculer vers l'utilisateur racine  

```bash 
sudo su
```

- Vérifiez si Ethernet fonctionne correctement avec la commande ifconfig, et il affichera l'adresse IP eth0 de la carte réseau et Ethernet. De plus, utilisez l'outil ping pour déterminer si le réseau est connecté.

```bash
ifconfig
ping www.baidu.com  
```

- Si vous ne pouvez pas ping, essayez s'il vous plaît

```bash 
$ sudo dhclient eth0
```

#### Port de débogage en série    {#debug-serial-port}

L'emplacement du port série de débogage est la pin 9 et 11 de l'en-tête de la pin 12

| P2pro           | Connexion | Module série |
| --------------- | ---------- | ------------- |
| **GND** (pin 8) | --->      | GND           |
| **TX** (pin 9)  | --->      | RX            |
| **RX** (pin 11) | --->      | TX            |

![armsom-p2pro-debug](/img/link/armsom-p2pro-debug.png)  

<div className="armsom-image-caption">Armsom-p2pro-debug</div>


#### WIFI {#wifi}
```
# 1. Open the WIFI
root@linaro-alip:/# nmcli r wifi on
# 2. Scan WIFI
root@linaro-alip:/# nmcli dev wifi
# 3. Connect to WIFI network
root@linaro-alip:/# nmcli dev wifi connect "wifi_name" password "wifi_password"
```

| wifi p2pro       | 2.4G  | 5G |
| --------------- | ----- | ------ |
| debian | Tx 25 Mbps Rx 46 Mbps | Tx 130 Mbps Rx 132 Mbps  |
| istoreos  | Tx 131 Mbps Rx 130 Mbps | Tx 194 Mbps Rx 193 Mbps|

#### BT {#bt}

```
# 1. Activate Bluetooth
root@linaro-alip:/# service bluetooth start
# 2. Enter bluetoothctl
root@linaro-alip:/# bluetoothctl
# 3. Enter the following command to connect
root@linaro-alip:/# power on
root@linaro-alip:/# agent on
root@linaro-alip:/# default-agent
root@linaro-alip:/# scan on
root@linaro-alip:/# pair yourDeviceMAC
```

#### Audio {#audio}

**Afficher les cartes son dans le système: ** 

```bash
root@linaro-alip:~# aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchiprk3308a [rockchip,rk3308-acodec], device 0: dailink-multicodecs ff560000.acodec-0 [dailink-multicodecs ff560000.acodec-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 7: Loopback [Loopback], device 0: Loopback PCM [Loopback PCM]
  Subdevices: 8/8
  Subdevice #0: subdevice #0
  Subdevice #1: subdevice #1
  Subdevice #2: subdevice #2
  Subdevice #3: subdevice #3
  Subdevice #4: subdevice #4
  Subdevice #5: subdevice #5
  Subdevice #6: subdevice #6
  Subdevice #7: subdevice #7
card 7: Loopback [Loopback], device 1: Loopback PCM [Loopback PCM]
  Subdevices: 8/8
  Subdevice #0: subdevice #0
  Subdevice #1: subdevice #1
  Subdevice #2: subdevice #2
  Subdevice #3: subdevice #3
  Subdevice #4: subdevice #4
  Subdevice #5: subdevice #5
  Subdevice #6: subdevice #6
  Subdevice #7: subdevice #7

```

**jouer de la musique**

```
root@linaro-alip:/# aplay -D plughw:0,0  ./usr/share/sounds/alsa/Rear_Right.wav
```

#### Interface USB   {#usb-interface}

ArmSoM-P2pro fournit un port USB 2.0.

#### Interface micro {#mic-interface}

![armsom-p2pro-8mic](/img/link/armsom-p2pro-8mic.jpg)

<div className="armsom-image-caption">Armsom-p2pro-8mic</div>


**Voir tous les gains de codec intégrés**

```
amixer contents
```

Le son de sortie du casque est trop faible

Vérifiez le gain de sortie actuel du canal gauche et droit du codec :
```
amixer cget name='DAC HPOUT Left Volume'
amixer cget name='DAC HPOUT Right Volume'
```

Régler le gain de base selon les besoins :
```
amixer cset name='DAC HPOUT Left Volume' 18
amixer cset name='DAC HPOUT Right Volume' 18
```

Ajuster le volume (pourcentage) :

```
amixer cset name='Master Playback Volume' 40
```

**enregistrement**

Ajustement du gain de micro pour codec intégré

- Groupe 0: mic1/mic2; Groupe 1: mic3/mic4; Groupe 2: mic5/mic6; Groupe 3: mic7/mic8

- Le préfixe "ADC MIC" indique le réglage du gain linéaire du MIC PGA avant

- Le préfixe "ADC ALC" indique le réglage du gain linéaire de l'ALC en arrière-étape

```
amixer cset name='ADC MIC Group 0 Right Gain'  3
amixer cset name='ADC MIC Group 0 Left Gain'  3
amixer cset name='ADC ALC Group 0 Left Volume'  31
amixer cset name='ADC ALC Group 0 Right Volume'  31

amixer cset name='ADC MIC Group 1 Right Gain'  3
amixer cset name='ADC MIC Group 1 Left Gain'  3
amixer cset name='ADC ALC Group 1 Left Volume'  31
amixer cset name='ADC ALC Group 1 Right Volume'  31

amixer cset name='ADC MIC Group 2 Right Gain'  3
amixer cset name='ADC MIC Group 2 Left Gain'  3
amixer cset name='ADC ALC Group 2 Left Volume'  31
amixer cset name='ADC ALC Group 2 Right Volume'  31

amixer cset name='ADC MIC Group 3 Right Gain'  3
amixer cset name='ADC MIC Group 3 Left Gain'  3
amixer cset name='ADC ALC Group 3 Left Volume'  31
amixer cset name='ADC ALC Group 3 Right Volume'  31

export ALSA_LIB_ADD_GAIN=3

// When the sampling rate is greater than 16000hz, the recording command should add the parameters --period-size=1024 --buffer-size=4096
arecord -D hw:0,0 -c 8 -r 44100 -f S16_LE --period-size=1024 --buffer-size=4096 test.wav

```

<span id="doc-section-5" className="armsom-section-anchor" />

## Acheter des échantillons  {#purchase-samples}
ArmSoM boutique en ligne : [https://www.armsom.org/product-page/p2pro](https://www.armsom.org/product-page/p2pro)
 
ArmSoM Boutique en ligne Aliexpress : [https://www.aliexpress.com/item/3256805779421715.html](https://www.aliexpress.com/item/3256805779421715.html) 

ArmSoM Boutique Taobao : [https://item.taobao.com/item.htm?id=735000017740](https://item.taobao.com/item.htm?id=735000017740)

OEM et ODM, veuillez contacter : sales@armsom.org

<span id="doc-section-6" className="armsom-section-anchor" />

## Que disent les autres sur le P2 pro ? {#what-do-others-say-about-the-p2-pro}

- [morrolinux](https://www.youtube.com/watch?v=VpLqDEx-7H8): On dirait un Raspberry Pi, mais avec un NPU pour l'IA.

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
