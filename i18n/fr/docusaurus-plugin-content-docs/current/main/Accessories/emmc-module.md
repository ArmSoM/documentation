---
description: "Module ArmSoM 64GB eMMC pour Sige7S : présentation du produit, installation, flashage d'image, contrôles de stockage et informations d'achat."
keywords: [ArmSoM, Sige7S, RK3588S, eMMC, 64GB, storage module]
image: /img/accessories/armsom-emmc-module.png
sidebar_label: "eMMC Module"
sidebar_position: 20
slug: /armsom-emmc-module
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM eMMC Module {#armsom-emmc-module}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Présentation du produit</a><a href="#specifications">Spécifications</a><a href="#compatibility">Compatibilité</a><a href="#installation-and-use">Installation et utilisation</a><a href="#purchase-samples">Acheter des échantillons</a></nav>

## 1. Présentation du produit {#product-introduction}

Le module ArmSoM eMMC fournit un stockage système amovible pour [Sige7S](./armsom-sige7s). Une fois installé et flashé avec une image compatible, il stocke le système d'exploitation, les applications et les données utilisateur. Le module peut être remplacé séparément de la carte lors d'un changement de stockage ou de la préparation d'un autre environnement système.

eMMC intègre une mémoire flash et un contrôleur de stockage dans un seul package. Le système d'exploitation y accède en tant que périphérique bloc ; les applications utilisent le système de fichiers monté sans gérer directement le flash.

<figure className="armsom-doc-figure">
  <a href="/img/accessories/armsom-emmc-module.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/armsom-emmc-module-optimized.webp')} alt="ArmSoM eMMC module: chip side on the left and connector side on the right" /></a>
  <figcaption>Côté puce (à gauche) et côté connecteur carte à carte (à droite).</figcaption>
</figure>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2. Spécifications {#specifications}

| Article | Descriptif |
| --- | --- |
| Marque | ArmSoM |
| Choix du produit | Module 64GB eMMC |
| Connexion | Se branche sur le connecteur Sige7S eMMC ; deux connecteurs carte à carte sur le module |
| Utilisation | Démarrage du système, installation des applications et stockage des données |

:::tip
Capacité du pourboire
64GB est la capacité nominale de l'option de produit liée. Les outils Linux peuvent afficher la capacité en Gio ; le partitionnement et la surcharge du système de fichiers réduisent également l'espace disponible pour les fichiers.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 3. Compatibilité {#compatibility}

- ArmSoM Sige7S (Rockchip RK3588S)
- Utilisez une image système Sige7S, comprenant les images Debian 12 et Ubuntu 22.04 répertoriées dans le [documentation du conseil d'administration](./armsom-sige7s).

<span id="doc-section-3" className="armsom-section-anchor" />

## 4. Installation et utilisation {#installation-and-use}

### 4.1 Installer le module {#install-the-module}

1. Arrêtez Sige7S, débranchez son alimentation et débranchez les câbles connectés avant d'installer le module.
2. Localisez le connecteur eMMC à l'aide du [Sige7S disposition matérielle](./armsom-sige7s#hardware-interface). Alignez les deux connecteurs situés sous le module avec les connecteurs correspondants sur la carte.
3. Appuyez uniformément sur les zones des connecteurs jusqu'à ce que le module soit bien en place. Vérifiez que les deux côtés sont de niveau et complètement engagés avant de rebrancher l'alimentation.

:::warning
 Précautions d'installation
N'insérez pas et ne retirez pas le module lorsqu'il est sous tension. Si les connecteurs ne s'alignent pas, vérifiez l'orientation au lieu de forcer le module à se mettre en place. Utilisez le module avec la carte compatible spécifiée.

:::

### 4.2 Wécrire une image système {#write-a-system-image}

Préparez une image système Sige7S, un câble de données USB-A mâle-mâle, l'alimentation de la carte et les outils de flashage Rockchip sur un PC Windows. Suivez l'illustration [Sige7S eMMC instructions de flashagees](./armsom-sige7s#emmc-flashing) pour passer en mode Maskrom ou Loader et écrire l'image avec RKDevTool.

Le câble USB-A connecte le port de flashage USB 3.0 désigné de la carte au PC. Le port USB Type-C alimente ; reportez-vous au guide de la carte pour connaître l'emplacement des broches de sélection de port et de mode.

:::warning
 Sauvegarder avant de flasher
L'écriture d'une image système écrase les données sur le stockage cible. Sauvegardez les fichiers existants et utilisez une image destinée à Sige7S. Attendez que l'outil signale l'achèvement avant de débrancher l'alimentation ou le câble de données.

:::

Après avoir clignoté, éteignez et débranchez l'alimentation, retirez toute carte microSD amorçable, puis allumez-la pour vérifier le démarrage eMMC.

### 4.3 Vérifier le stockage dans Linux {#check-storage-in-linux}

Exécutez ce qui suit dans le terminal de la carte :

```bash
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS
findmnt -no SOURCE /
df -h /
```

`lsblk` répertorie les périphériques de stockage et les partitions, `findmnt` montre la source du système de fichiers racine, et `df` signale son espace disponible. Faites correspondre la partition racine à son périphérique parent dans `lsblk` pour vérifier où le système en cours d'exécution est stocké. La numérotation des appareils dépend de l'image et du stockage connecté ; ne supposez pas que le eMMC est toujours `mmcblk0`.

Si le module n'est pas détecté, éteignez et vérifiez d'abord les deux connecteurs, puis confirmez que l'image correspond à Sige7S. En cas d'échec de démarrage, utilisez le [port série de débogage de la carte](./armsom-sige7s#debug-uart) pour inspecter le journal de démarrage.

<span id="doc-section-4" className="armsom-section-anchor" />

## 5. Acheter des échantillons {#purchase-samples}

<PurchaseLinks product="emmc-module" />

Pour toute demande OEM ou ODM, écrivez à [sales@armsom.org](mailto:sales@armsom.org).

Sélectionnez **eMMC模块（64GB）** sur la page produit. Si vous achetez un kit, vérifiez qu’il ne contient pas déjà le module avant de le commander séparément. Vous pouvez aussi écrire à l’adresse ci-dessus pour les commandes en volume.
