---
title: "Commencer"
description: "Rencontrez ArmSoM OS, un système Debian basé sur Linux personnalisé par l'équipe ArmSoM. Commencez par le flashing d'image, le premier démarrage, le réseau, la configuration du système et le développement d'applications."
image: /img/armsom-social-card.png
slug: /getting-start
toc_max_heading_level: 2
directory:
  cloud-disk: {label: "Télécharger l’image", summary: "Choisissez votre carte"}
  flash-img: {label: "Flasher l’image", summary: "Sur SD ou eMMC"}
  name: {label: "Identifiants", summary: "Consultez le nom et le mot de passe"}
  board-startup: {label: "Se connecter", summary: "Allumez la carte et ouvrez la session"}
  startup-network: {label: "Réseau", summary: "Configurer le Wi-Fi et une IP fixe"}
  vnc-connect: {label: "Bureau VNC", summary: "Accéder au bureau à distance"}
  file-cross-trans: {label: "Transfert de fichiers", summary: "Utiliser SSH ou NFS"}
  apt-update-sourcelist: {label: "Sources APT", summary: "Actualiser les listes et corriger les erreurs"}
  apt-update-kernel-packet: {label: "Noyau", summary: "Installer les paquets en ligne ou hors ligne"}
  armbian-config-tool: {label: "Paramètres", summary: "Configurer la carte avec armbian-config"}
  config-file_and_device-tree: {label: "Arbre de périphériques", summary: "Comprendre le lien avec les paramètres de démarrage"}
  check-board-information: {label: "Informations système", summary: "Consulter le processeur, la température et le stockage"}
  overlay: {label: "Overlays", summary: "Activer les périphériques nécessaires"}
  ubuntu-rockchip: {label: "Ubuntu Rockchip", summary: "Compiler et flasher le micrologiciel Ubuntu"}
  gcc-compile: {label: "GCC", summary: "Compiler en C et configurer le développement à distance"}
  windows-on-arm-cm5-io: {label: "Windows on Arm", summary: "Installer Windows 11 sur CM5-IO"}
  sige-family-started: {label: "Manuel Sige", summary: "Alimentation, flashage et interfaces"}
  aim-family-started: {label: "Manuel AIM", summary: "Alimentation, flashage et interfaces"}
  allegro-to-altium: {label: "Import de circuits", summary: "Importer depuis Allegro dans Altium Designer"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Commencer {#getting-started}

Vérifiez le modèle de votre carte, puis suivez ces quatre étapes pour installer le système et vous connecter.

## Premier démarrage {#1-preparation-and-first-boot}

<CategoryDocCards section="getting-start" group="setup" />

<details className="directory-os">
<summary>Découvrir ArmSoM OS et son environnement de bureau</summary>

**ArmSoM OS** est un système d'exploitation basé sur Debian personnalisé et entretenu par l'équipe ArmSoM pour ses ordinateurs mono-board et ses modules système-on-modules. Il intègre des pilotes spécifiques, des composants multimédias et des outils tels que [armsom-overlay](./Getting%20Started/14.overlay.md) et [Caméra ArmSoM](./Advanced%20Manual/2.armsom-camera.md) simplifier la configuration périphérique et le développement d'applications.

Selon les images disponibles de votre produit, choisissez un bureau GNOME ou XFCE, ou une édition Server, et installez des logiciels avec APT pour l'apprentissage, le développement intégré, les applications multimédias et le déploiement de service. Les développeurs peuvent également personnaliser le noyau, l'arborescence des périphériques et le système de fichiers racine en utilisant l'open-source [armsom-sdk](https://github.com/ArmSoM/manifests).

<figure>
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="Découvrir ArmSoM OS et son environnement de bureau · CM7S" width="1920" height="1080" loading="lazy" />
  <figcaption className="armsom-image-caption">ArmSoM OS · Debian 12 · XFCE</figcaption>
</figure>

</details>

## Connexion et transfert de fichiers {#2-connection-and-file-transfer}

<CategoryDocCards section="getting-start" group="connection" />

## Configuration et mises à jour {#3-system-configuration-and-updates}

<CategoryDocCards section="getting-start" group="system" />

## Développement et guides par série {#4-development-and-series-guides}

<CategoryDocCards section="getting-start" group="development" />
