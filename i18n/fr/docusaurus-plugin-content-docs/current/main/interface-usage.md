---
title: "Périphériques et interfaces"
description: "Connectez et utilisez les périphériques de carte via des broches d'expansion, des bus de communication, des interfaces multimédias et du stockage. Vérifiez la documentation du produit pour les interfaces et les assignations de broches disponibles sur votre carte."
image: /img/armsom-social-card.png
slug: /interface-usage
toc_max_heading_level: 2
directory:
  1_40pin: {label: "Connecteur 40 broches", summary: "Vérifier la fonction des broches par carte"}
  gpio: {label: "GPIO", summary: "Calculer les numéros de broche et régler les niveaux"}
  I2c: {label: "I²C", summary: "Activer le bus et vérifier les connexions"}
  can: {label: "CAN", summary: "Câbler le bus et tester la communication"}
  uart: {label: "UART", summary: "Configurer le port série et le débit"}
  pwm: {label: "PWM", summary: "Régler le rapport cyclique et le rétroéclairage"}
  spi: {label: "SPI", summary: "Activer SPI et effectuer un test de bouclage"}
  hp: {label: "Casque", summary: "Brancher un casque et tester la sortie audio"}
  camera: {label: "Caméra", summary: "Activer la caméra et vérifier les nœuds de périphérique"}
  screen: {label: "Écran et tactile", summary: "Tester les sorties MIPI, HDMI et DP"}
  hdmi-in: {label: "HDMI IN", summary: "Configurer et tester l’entrée HDMI"}
  ethernet: {label: "Ethernet", summary: "Tester la connexion et le débit"}
  pcie: {label: "PCIe", summary: "Détecter les SSD NVMe et tester la lecture et l’écriture"}
  sdcard: {label: "Stockage", summary: "Partitionner et monter les disques"}
  fan: {label: "Ventilateur", summary: "Adapter la vitesse à la température"}
  rtc: {label: "RTC", summary: "Configurer et tester l’horloge temps réel"}
  watchdog: {label: "Chien de garde", summary: "Régler le délai et tester la réinitialisation"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# Périphériques et interfaces {#peripherals-and-interfaces}

Retrouvez le câblage, la configuration et les tests par interface. Vérifiez le brochage de votre carte avant tout branchement.

## Broches d’extension et bus {#1-expansion-pins-and-buses}

<CategoryDocCards section="interface-usage" group="buses" />

## Audio, vidéo et écrans {#2-audio-cameras-and-displays}

<CategoryDocCards section="interface-usage" group="multimedia" />

## Réseau et stockage {#3-networking-and-storage}

<CategoryDocCards section="interface-usage" group="storage" />

## Gestion de la carte {#4-board-management}

<CategoryDocCards section="interface-usage" group="management" />
