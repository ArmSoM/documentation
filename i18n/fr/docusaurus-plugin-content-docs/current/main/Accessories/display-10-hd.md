---
description: "Documentation technique officielle de ArmSoM pour ArmSoM Display 10 HD. Retrouvez les spécifications du produit, les étapes de configuration, les instructions d’utilisation et les références pour le développement embarqué."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM Display 10 HD"]
image: /img/armsom-social-card.png
sidebar_label: "Afficher 10 HD"
sidebar_position: 18
slug: /armsom-display-10-hd
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Affichage 10 HD {#armsom-display-10-hd}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Présentation du produit</a><a href="#compatibility">Compatibilité</a><a href="#general-information">Informations générales</a><a href="#pinout">Brochage</a><a href="#resources">Ressources</a><a href="#purchase-samples">Acheter des échantillons</a></nav>

## 1. Présentation du produit {#product-introduction}

Le modèle d'affichage ArmSoM Display 10 HD1 est un module ALL O'clock TFT LCD (Thin Film Transistor Liquid Crystal Display). Ce modèle est composé d'un panneau LCD TFT, d'un circuit de commande et d'un rétroéclairage, et dispose également d'une zone d'affichage active mesurée en diagonale de 10.1 pouces avec une résolution FHD (1200 horizontale par 1920 pixel vertical) dans une disposition en bandes. Afficher les couleurs 16.7M par l'entrée de signal R.G.B 8 bits.

Convient aux projets interactifs tels que les tablettes, les systèmes de divertissement et les tableaux de bord d'informations.

<figure className="armsom-doc-figure">
  <a href="/img/accessories/armsom-display-10hd.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="armsom-display-10hd" /></a>
  <figcaption>armsom-display-10hd</figcaption>
</figure>


<span id="doc-section-1" className="armsom-section-anchor" />

## 2. Compatibilité {#compatibility}
- Taille 3/5/7
- CM5
- LM7 & W3

<span id="doc-section-2" className="armsom-section-anchor" />

## 3. Informations générales {#general-information}
- Dimension du contour : 143×228.70×2.25 (TYP.) mm 
- Zone d'affichage : 135.36(H)×216.58(V) mm 
- Nombre de pixels : 1200RVB(H)×1920(V) pixels 
- Pas de pixel : 0.1128 (H)×0.1128(V) mm 
- Disposition des pixels : bande verticale RVB 
- Mode d'affichage : IPS 
- Traitement de surface : AG 
- Rétroéclairage : LED blanche 
- Interface système : 4 voie MIPI 
- NTSC : 72（type） % 
- Direction de visualisation : TOUTES LES VUES 
- Consommation électrique : à déterminer mW


<span id="doc-section-3" className="armsom-section-anchor" />

## 4. Brochage {#pinout}
|Nº de broche| SYMBOL| Descriptif |
| -------- | ----------- | ----------- |
|1| NC| OPEN 
|2-3| VDDIN | ALIMENTATION 3.3V
|4| GND| Sol 
|5| RESET| Signal de réinitialisation globale, = VDDIN 
|6| NC| OPEN 
|7| GND |Sol 
|8| MIPI_TDN0| MIPI saisie de données. 
|9| MIPI_TDP0| MIPI saisie de données. 
|10| GND| Sol 
|11| MIPI_TDN1| MIPI saisie de données. 
|12| MIPI_TDP1 |MIPI saisie de données. 
|13| GND| Sol 
|14| MIPI_TCN |Entrée d'horloge MIPI. 
|15| MIPI_TCP| Entrée d'horloge MIPI. 
|16| GND| Sol 
|17| MIPI_TDN2| MIPI saisie de données. 
|18| MIPI_TDP2 |MIPI saisie de données. 
|19| GND| Sol 
|20| MIPI_TDN3 |MIPI saisie de données. 
|21| MIPI_TDP3| MIPI saisie de données. 
|22| GND | Sol
|23-24| NC| OPEN 
|25| GND| Sol 
|26| NC| OPEN 
|27| CABC |PWM signal de commande pour driver LED 
|28-29| NC |OPEN 
|30| GND| Sol 
|31-32| LEDK |Cathode LED 
|33-38| NC |OPEN 
|39-40| LEDA |Anode LED
<span id="doc-section-4" className="armsom-section-anchor" />

## 5. Ressources {#resources}
<div class="cards">
    <a href="https://drive.google.com/file/d/13BqkwRQGyNxGWXQ_LBf9IrNkQIbPgAB4/view?usp=drive_link" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>armsom-10HD.dwg</h2>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1thrBg90Zbeda20YROLaKWQCQYW65OX6S" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📜</i>
            </div>
            <div class="content">
                <h2>armsom-10HD.pdf</h2>
            </div>
        </div>
    </a>

</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## 6. Acheter des échantillons {#purchase-samples}

ArmSoM boutique en ligne : [https://www.armsom.org/product-page/armsom-display-10-hd](https://www.armsom.org/product-page/armsom-display-10-hd)
 
ArmSoM Boutique en ligne Aliexpress : [https://aliexpress.com/item/3256806439494827.html](https://aliexpress.com/item/3256806439494827.html) 

ArmSoM Boutique Taobao : [https://item.taobao.com/item.htm?id=770587380434](https://item.taobao.com/item.htm?id=770587380434)

OEM et ODM, veuillez contacter : sales@armsom.org
