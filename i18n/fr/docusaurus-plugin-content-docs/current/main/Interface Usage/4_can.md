---
description: "Documentation technique officielle de ArmSoM pour CAN Usage. Retrouvez les spécifications du produit, les étapes de configuration, les instructions d’utilisation et les références pour le développement embarqué."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "CAN Usage"]
image: /img/armsom-social-card.png
sidebar_label: "4. Utilisation de CAN"
sidebar_position: 4
---

# 4. Utilisation de CAN {#4-can-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">4.1 Introduction à CAN</a><a href="#doc-section-2">Exemple de 4.2 d'utilisation de CAN</a><a href="#doc-section-3">Essai de communication 4.3 CAN</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 4.1 Introduction à CAN {#41-introduction-to-can}

Le protocole CAN a été développé par Bosch dans les 1980s pour répondre aux besoins de l'industrie automobile. Au fil du temps, elle a été largement adoptée dans d'autres domaines également. CAN est un protocole de communication basé sur des messages qui permet à plusieurs appareils de communiquer sur un bus. Chaque périphérique (noeud) peut envoyer des messages au bus, et tous les appareils peuvent recevoir ces messages.

**Caractéristiques principales :**
- **Maîtres multiples**: CAN est un système de bus multi-master où tous les nœuds peuvent déclencher la communication.
- **Capacité en temps réel**: Le protocole CAN est en temps réel, ce qui le rend adapté aux applications avec une sensibilité au temps élevé.
- **Tolérance aux défauts**: CAN possède une forte détection d'erreur et une tolérance aux défauts, ce qui lui permet de fonctionner de manière fiable dans des environnements difficiles.
- **Priorité**: La priorité du message est déterminée par l'ID du message. Plus la priorité est faible, plus la priorité est élevée.

<span id="doc-section-2" className="armsom-section-anchor" />

## Exemple de 4.2 d'utilisation de CAN {#42-example-of-using-can}

### 4.2.1 Pins CAN {#421-can-pins}

Pour l'exemple ArmSoM-Sige7, la position de CAN dans l'en-tête 40-pin est la suivante :

[Pinout Sige7 40PIN](/fr/interface-usage/40pin#16-armsom-sige7)

| Interface | Épingle        | Fonction           |
|-----------|------------|--------------------|
| CAN1_TX_M1 | 3          | Pin de transmission de données CAN1_M1 |
| CAN1_RX_M1 | 5          | Pin de réception de données CAN1_M1 |
| CAN1_RX_M0 | 12         | Pin de transmission de données CAN1_M0 |
| CAN1_TX_M0 | 35         | Pin de réception de données CAN1_M0 |

### Connexions matérielles 4.2.2 {#422-hardware-connections}
Connexions entre modules CAN : **CAN_TX** se connecte à **CAN_TX**, et **CAN_RX** se connecte à **CAN_RX**.

![can-real](/img/general-tutorial/interface-usage/can-real.png)

<div className="armsom-image-caption">peut-être réel</div>


### Configuration du noyau 4.2.3 {#423-kernel-configuration}

- **rockchip_linux_defconfig** configuration:
```bash
CONFIG_CAN=y
CONFIG_CAN_DEV=y
CONFIG_CAN_ROCKCHIP=y
CONFIG_CANFD_ROCKCHIP=y
```

- Configuration du noyau:
```bash
cd kernel
make ARCH=arm64 menuconfig
make savedefconfig
```

- Choisir : 
  - **Appui au réseau** → **Prise en charge du sous-système bus CAN** (`*`)
  - **Pilotes de périphériques CAN** (`*`) → **Pilotes plate-forme CAN avec support Netlink** (`*`)

![can-config](/img/general-tutorial/interface-usage/can-config.png)

<div className="armsom-image-caption">can-config</div>


### Configuration du nœud DTS 4.2.4 {#424-dts-node-configuration}

**Principaux paramètres**:
- **interruptions**: Signal d'interruption généré quand une conversion est terminée.
- **horloge**: Propriétés de l'horloge utilisées pour le commutateur d'horloge, et la propriété de réinitialisation est utilisée pour réinitialiser le bus.
- **onctrl**: Configure les paramètres de broches CAN et le multiplexage des fonctions.

```bash
/* can1 */
&can1 {
    compatible = "rockchip,can-2.0";
    reg = <0x0 0xfea60000 0x0 0x1000>;
    interrupts = <GIC_SPI 342 IRQ_TYPE_LEVEL_HIGH>;
    clocks = <&cru CLK_CAN1>, <&cru PCLK_CAN1>;
    clock-names = "baudclk", "apb_pclk";
    resets = <&cru SRST_CAN1>, <&cru SRST_P_CAN1>;
    reset-names = "can", "can-apb";
    tx-fifo-depth = <1>;
    rx-fifo-depth = <6>;
    status = "okay";
    assigned-clocks = <&cru CLK_CAN1>;
    assigned-clock-rates = <200000000>;
    pinctrl-names = "default";
    pinctrl-0 = <&can1m0_pins>;  // Configured according to the schematic
};
```

- `compatible = "rockchip,can-1.0"` est utilisé pour correspondre au pilote de contrôleur CAN.
- `compatible = "rockchip,can-2.0"` est utilisé pour correspondre au pilote de contrôleur CANDD.
- `assigned-clock-rates` est utilisé pour configurer le taux d'horloge CAN. Si le débit de CAN est inférieur ou égal à 3 Mbps, il est recommandé de régler l'horloge CAN à 100 MHz pour des signaux plus stables. Pour les débits supérieurs à 3 Mbps, une horloge 200 MHz est suffisante.
- **onctrl** configuration: Selon la configuration réelle du tableau, configurer le `can_h` et `can_l` pins pour la fonctionnalité CAN.

### 4.2.5 Permettre CAN Interface de communication {#425-enabling-can-communication-interface}

Par défaut, l'interface CAN est désactivée et doit être activée pour une utilisation.

Dans le système d'exploitation Ubuntu/debian, le fichier txt/boot/uEnv/uEnv. est utilisé pour configurer les paramètres de démarrage du système et les plugins arborescence de périphériques. Vous pouvez activer ou désactiver l'arborescence de périphérique CAN en éditant ce fichier pour s'assurer que le bus CAN est correctement chargé au moment du démarrage.

**Pour vérifier ou activer les superpositions de périphériques liées à CAN**, suivez ces étapes:

**Configuration de superposition de l'arborescence des périphériques**: Ouvrir le fichier : Ouvrez le fichier /boot/uEnv/uEnv. txt à travers le terminal.

Pour permettre `rk3588-can1-m1`, ajouter la ligne suivante (à titre d ' exemple):

```
dtoverlay=/dtb/overlay/rk3588-armsom-can1-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c0-m1.dtbo
```

Supprimer `#` avant dtoverlay, après avoir édité, enregistrez le fichier et quittez l'éditeur pour redémarrer le système pour que la configuration prenne effet :

```bash
armsom@armsom:/boot$ sudo vi /boot/uEnv/uEnvarmsom-sige7.txt
cmdline="earlyprintk console=ttyFIQ0 console=tty1 consoleblank=0 loglevel=7 roott
wait rw rootfstype=ext4"

enable_uboot_overlays=1
#overlay_start

#40pin
#dtoverlay=/dtb/overlay/rk3588-armsom-can1-m0.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-can1-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c0-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c1-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c3-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c7-m3.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c8-m4.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm2-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm3-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm5-m2.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm6-m2.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm7-m3.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm8-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm12-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm13-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm13-m2.dtbo
```

Après avoir exécuté les modifications ci-dessus, redémarrez le système
```
armsom@armsom:/boot$ sync
armsom@armsom:/boot$ sudo reboot
```

:::tip
- Q: Si le système est redémarré en tirant directement la puissance, est-il possible que les fichiers ne soient pas mis à jour ou que le système de superposition ne démarre pas?
- R : Lorsque vous déconnectez brusquement la puissance ou forcez un arrêt, il y a un risque que les fichiers ne soient pas correctement synchronisés de la mémoire (RAM) au périphérique de stockage (p. ex. disque dur ou SSD). Cela se produit parce que le système d'exploitation cache généralement les données en mémoire et les écrit périodiquement sur le disque. Pour éviter ce problème, il est recommandé d'exécuter la commande « sync » avant de fermer, en s'assurant que toutes les données sont écrites sur le disque avant de tirer la puissance ou d'arrêter. 
:::

<span id="doc-section-3" className="armsom-section-anchor" />

## Essai de communication 4.3 CAN {#43-can-communication-testing}

- **Vérifier les périphériques réseau actuels**:
```bash
ifconfig -a
```

- **Démarrer CAN**:
```bash
ip link set can0 down    # Disable CAN interface
ip link set can0 type can bitrate 500000   # Set bitrate to 500 Kbps
ip -details -statistics link show can0    # Show can0 details
ip link set can0 up      # Enable CAN interface
```

- **Envoyer des messages CAN**:
```bash
cansend can0 123#DEADBEEF            # Send (Standard Frame, Data Frame, ID: 123, Data: DEADBEEF)
cansend can0 123#R                   # Send (Standard Frame, Remote Frame, ID: 123)
cansend can0 00000123#12345678       # Send (Extended Frame, Data Frame, ID: 00000123, Data: DEADBEEF)
cansend can0 00000123#R              # Send (Extended Frame, Remote Frame, ID: 00000123)
```

- **Recevez les messages CAN**:
```bash
candump can0       # Dump CAN messages from can0
```
