---
description: "Documentation technique officielle de ArmSoM pour ArmSoM  Camera Module 1. Retrouvez les spécifications du produit, les étapes de configuration, les instructions d’utilisation et les références pour le développement embarqué."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM  Camera Module 1"]
image: /img/accessories/armsom-camera-module1.png
sidebar_label: "Module caméra 1"
slug: /armsom-camera-module1
sidebar_position: 15
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Module caméra 1 {#armsom-camera-module-1}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Présentation du produit</a><a href="#compatibility">Compatibilité</a><a href="#pinout">Brochage</a><a href="#purchase-samples">Acheter des échantillons</a></nav>

## 1. Présentation du produit {#product-introduction}

ArmSoM utilise une caméra 4K ultra claire haute performance ov13850.

Le module OV13850 présente les caractéristiques suivantes :
* Taille des pixels : 1.12 μm × 1.12 μm
* 13 millions de pixels, 30fps
* Prend en charge les tailles d'image de 13.2MP (4224 x 3136), 10MP (4224 x 2376), 2K (2112 x 1568), EIS1080P (2112 x 1188), EIS 720P (1408 x 792), etc.
Contrôle de bus série à double fil (SCCB)
* Jusqu'à 4 canaux MIPI sortie série
* Plage de température de fonctionnement : 0 ℃~60 ℃, plage de température de stockage : -30 ℃~80 ℃

<figure className="armsom-doc-figure" style={{maxWidth: 310}}>
  <img src={useBaseUrl('/img/accessories/camera-module1-front.webp')} width="848" height="848" style={{height: 'auto'}} alt="Vue de face de l’ArmSoM Camera Module 1 avec l’objectif et le connecteur de nappe" />
  <figcaption>Vue de face du module caméra</figcaption>
</figure>


<span id="doc-section-1" className="armsom-section-anchor" />

## 2. Compatibilité {#compatibility}
- Sige 3/5/6/7
- LM7 & W3
- CM5 / CM7S
- AIM5 / AIM7

<span id="doc-section-2" className="armsom-section-anchor" />

## 3. Brochage {#pinout}

<figure className="armsom-doc-figure" style={{maxWidth: 1040}}>
  <img src={useBaseUrl('/img/accessories/camera-module1-ribbon.webp')} width="1640" height="365" style={{height: 'auto'}} alt="ArmSoM Camera Module 1 avec sa nappe FPC raccordée" />
  <figcaption>Module caméra avec la nappe FPC raccordée</figcaption>
</figure>

|Nº de broche| SYMBOL| Descriptif |
| -------- | ----------- | ----------- |
|1| GND| Sol
|2| CSI_RX_D3N| Canal 3 signal négatif différentiel
|3| CSI_RX_D3P| Canal 3 signal positif différentiel
|4| GND| Sol 
|5| CSI_RX_D2N| Canal 2 signal négatif différentiel
|6| CSI_RX_D2P| Canal 2 signal positif différentiel
|7| GND |Sol 
|8| NC | NC
|9| NC | NC
|10| GND| Sol 
|11| CSI_RX_D1N | Canal 1 signal négatif différentiel
|12| CSI_RX_D1P |Canal 1 signal positif différentiel
|13| GND| Sol 
|14| CSI_RX_D0N |Canal 0 signal négatif différentiel 
|15| CSI_RX_D0P| Canal 0 signal positif différentiel
|16| GND| Sol 
|17| CSI_RX_CLK0N|signal négatif différentiel d'horloge de sortie
|18| CSI_RX_CLK0P|signal positif différentiel d'horloge de sortie
|19| MIPI_VSYNC| Signal de synchronisation de trame
|20| MIPI_CLKOUT |signal d'horloge
|21| NC | NC
|22| NC | NC
|23| MIPI_CSI_PDN| signal de commande
|24| I2C_SCL| I2C signal d'horloge
|25| I2C_SDA| I2C signal de données 
|26|  NC | NC
|27| RESET| Signal de réinitialisation globale
|28-29| VCC_3V3 |VCCIO 
|30-31| VCC_5V0 |VCCIO 
<br/>
<div class="cards">
    <a href="https://drive.google.com/file/d/1A4pPL4b7qqqc8NED2NxWfeoRC7hlyvSu/view?usp=drive_link" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>ArmSoM Module caméra 1</h2>
            </div>
        </div>
    </a>
</div>

<span id="doc-section-3" className="armsom-section-anchor" />

## 4. Acheter des échantillons {#purchase-samples}
ArmSoM boutique en ligne : [https://www.armsom.org/product-page/camera-module-1](https://www.armsom.org/product-page/camera-module-1)
 
ArmSoM Boutique en ligne Aliexpress : [https://aliexpress.com/item/3256806937514891.html](https://aliexpress.com/item/3256806937514891.html) 

ArmSoM Boutique Taobao : [https://item.taobao.com/item.htm?ft=t&id=802634842391](https://item.taobao.com/item.htm?ft=t&id=802634842391)

OEM et ODM, veuillez contacter : sales@armsom.org
