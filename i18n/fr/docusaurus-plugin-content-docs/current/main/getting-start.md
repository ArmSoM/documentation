---
title: "Commencer"
description: "Rencontrez ArmSoM OS, un système Debian basé sur Linux personnalisé par l'équipe ArmSoM. Commencez par le flashing d'image, le premier démarrage, le réseau, la configuration du système et le développement d'applications."
image: /img/armsom-social-card.png
slug: /getting-start
toc_max_heading_level: 2
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Commencer {#getting-started}

**Système d'exploitation ArmSoM** est un système d'exploitation basé sur Debian personnalisé et entretenu par l'équipe ArmSoM pour ses ordinateurs mono-board et ses modules système-on-modules. Il intègre des pilotes spécifiques, des composants multimédias et des outils tels que [arrimage](./Getting%20Started/14.overlay.md) et [ArmSoM Applications de caméra](./Advanced%20Manual/2.armsom-camera.md) simplifier la configuration périphérique et le développement d'applications.

Selon les images disponibles de votre produit, choisissez un bureau GNOME ou XFCE, ou une édition Server, et installez des logiciels avec APT pour l'apprentissage, le développement intégré, les applications multimédias et le déploiement de service. Les développeurs peuvent également personnaliser le noyau, l'arborescence des périphériques et le système de fichiers racine en utilisant l'open-source [Armom-sdk](https://github.com/ArmSoM/manifests).

<figure style={{maxWidth: '860px', margin: '1.5rem auto'}}>
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="ArmSoM OS Debian 12 XFCE desktop running on CM7S" width="1920" height="1080" style={{width: '100%', height: 'auto', borderRadius: '12px'}} />
  <figcaption className="armsom-image-caption">Bureau d'exploitation ArmSoM : Debian 12 · XFCE</figcaption>
</figure>

Pour votre première configuration, choisissez une image correspondante dans votre documentation produit, puis suivez --Préparation et Premier démarrage ci-dessous pour flasher et se connecter. Se référer aux guides de connexion, de maintenance et de développement au besoin.

## 1. Préparation et premier démarrage {#1-preparation-and-first-boot}

<CategoryDocCards section="getting-start" group="setup" />

## 2. Connexion et transfert de fichiers {#2-connection-and-file-transfer}

<CategoryDocCards section="getting-start" group="connection" />

## 3. Configuration et mises à jour du système {#3-system-configuration-and-updates}

<CategoryDocCards section="getting-start" group="system" />

## 4. Guides de développement et de série {#4-development-and-series-guides}

<CategoryDocCards section="getting-start" group="development" />
