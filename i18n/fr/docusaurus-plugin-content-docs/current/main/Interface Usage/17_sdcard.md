---
description: "Documentation technique officielle de ArmSoM pour Storage Management. Retrouvez les spécifications du produit, les étapes de configuration, les instructions d’utilisation et les références pour le développement embarqué."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Storage Management"]
image: /img/armsom-social-card.png
sidebar_label: "Interface de stockage 17. Utilisation"
slug: /interface-usage/sdcard
sidebar_position: 17
---
# 17. Gestion du stockage {#17-storage-management}

Ce document donne un aperçu systématique de la classification et de la gestion du stockage sur la carte ArmSoM dans une perspective d'architecture de stockage.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">Présentation du système de stockage 17.1</a><a href="#doc-section-2">Détails du type de stockage 17.2</a><a href="#doc-section-3">17.3 Identifier et visualiser les périphériques de stockage</a><a href="#doc-section-4">17.4 Dispositifs de séparation et de formatage</a><a href="#doc-section-5">Configuration de montage automatique 17.5</a><a href="#doc-section-6">Commandes de gestion de stockage communes 17.6</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## Présentation du système de stockage 17.1 {#171-storage-system-overview}
La carte ArmSoM utilise une architecture de stockage à plusieurs niveaux composée de quatre couches :
* Stockage primaire (eMMC): disque système
* Stockage d'extension (carte SD): Disque de données/d'enregistrement
* Stockage haute vitesse (SSD): Stockage haute performance
* Stockage amovible (USB Drive): Échange temporaire de données

Ces types de blocs apparaissent comme différents types de périphériques dans Linux:

| Type de stockage    | Noeud du périphérique       | Interface    |
| -------- | ----------- | ----------- |
| eMMC | /dev/mmcblk0           | à bord |
| Carte SD | /dev/mmcblk1 | Fente de la carte SD |
| NVMe SSD | /dev/nvme0n1         | M.2 PCIe |
| Lecteur USB | /dev/sda        | Port USB |


<span id="doc-section-2" className="armsom-section-anchor" />

## Détails du type de stockage 17.2 {#172-storage-type-details}
Cette section utilise la carte ArmSoM Sige7 comme exemple.

### Stockage 17.2.1 eMMC {#1721-emmc-storage}
eMMC est le support de stockage système par défaut sur le Sige7 et est soudé directement sur la carte.

Configuration et spécifications par défaut :

1. Options de capacité: 32GB / 64GB / 128GB

2. Norme d'interface: eMMC 5.1

3. Vitesse typique: Lire ~300MB/s, écrire ~150MB/s

4. Noeud du périphérique: /dev/mmcblk0

Structure de la partition eMMC:
```
# Typical eMMC partition layout
/dev/mmcblk0       # eMMC main device
├─/dev/mmcblk0p1   # Boot partition (U-Boot)
├─/dev/mmcblk0p2   # System partition (rootfs)
├─/dev/mmcblk0p3   # Data partition
├─/dev/mmcblk0boot0 # Bootloader partition 1 (4MB)
└─/dev/mmcblk0boot1 # Bootloader partition 2 (4MB)
```

### Stockage de cartes microSD 17.2.2 {#1722-microsd-card-storage}
Le Sige7 dispose d'un emplacement de carte MicroSD embarqué. Théoriquement, il supporte les cartes jusqu'à 2TB. Comme eMMC, il est piloté par le sous-système MMC et apparaît comme `/dev/mmcblk1`.

Cas d'utilisation pour les cartes SD :
1. Démarrer le système (la priorité est supérieure à eMMC)

2. Sauvegarde et extension de données

3. Mise en marche et essais multisystèmes


### Stockage SSD 17.2.3 NVMe {#1723-nvme-ssd-storage}
Le Sige7 fournit une interface M.2 Key M qui prend en charge les SSD du protocole NVMe.
1. Type d'interface: M.2 Clé M

2. PCIe Spécification: PCIe 3.0 x4

3. Vitesse théorique: ~3.5 GB/s

4. Noeud du périphérique: /dev/nvme0n1

Exemple de partition SSD NVMe :
```
/dev/nvme0n1       # NVMe main device
├─/dev/nvme0n1p1   # First partition
└─/dev/nvme0n1p2   # Second partition
```

### Stockage d'entraînement 17.2.4 USB {#1724-usb-drive-storage}
Le Sige7 fournit des ports USB (1x USB 3.0, 1x USB 2.0, 1x USB Type-C) et prend en charge divers disques USB et disques durs externes.

Noeuds du périphérique d'entraînement USB:
```
/dev/sda            # First USB storage device
├─/dev/sda1         # First partition
├─/dev/sda2         # Second partition

/dev/sdb            # Second USB storage device
└─/dev/sdb1
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 17.3 Identifier et visualiser les périphériques de stockage {#173-identifying-and-viewing-storage-devices}

Lister tous les périphériques de stockage dans une structure arborescente:
```
lsblk

# Example output on Sige7:
# mmcblk0        179:0    0  58.3G  0 disk
# ├─mmcblk0p1    179:1    0    16M  0 part  /boot
# ├─mmcblk0p2    179:2    0   128M  0 part
# └─mmcblk0p3    179:3    0  58.1G  0 part  /
# mmcblk1        179:8    0  29.7G  0 disk
# └─mmcblk1p1    179:9    0  29.7G  0 part  /mnt/sd
# nvme0n1        259:0    0   512G  0 disk
# └─nvme0n1p1    259:1    0   512G  0 part  /mnt/ssd
# sda              8:0    0  57.6G  0 disk
# └─sda1           8:1    0  57.6G  0 part  /mnt/usb
```

Afficher les informations détaillées sur le disque:
```
# View partition details for all disks
sudo fdisk -l

# View details for a specific device
sudo fdisk -l /dev/mmcblk0
sudo fdisk -l /dev/nvme0n1
sudo fdisk -l /dev/sda
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 17.4 Dispositifs de séparation et de formatage {#174-partitioning-and-formatting-storage-devices}

### 17.4.1 Vérifier l'état du périphérique {#1741-check-device-status}
Vérifiez si un périphérique a déjà des partitions :
```
lsblk /dev/mmcblk1
```
Si la sortie ne montre que mmcblk1 sans entrée mmcblk1p1, le dispositif n'est pas cloisonné.

### 17.4.2 Création d'une partition {#1742-creating-a-partition}
Exemple d'utilisation d'une carte SD (/dev/mmcblk1):
```
sudo fdisk /dev/mmcblk1

# Interactive fdisk commands:
# n - Create new partition
# p - Select primary partition type
# 1 - Partition number
# Enter - Accept default first sector
# Enter - Accept default last sector (use all space)
# w - Write changes and exit
```

### 17.4.3 Formatage d'une partition {#1743-formatting-a-partition}
Format en tant qu'ext4 (recommandé pour Linux) :
```
sudo mkfs.ext4 /dev/mmcblk1p1
```

Format FAT32 (pour la compatibilité Windows):
```
sudo mkfs.vfat -F 32 /dev/mmcblk1p1
```

Format comme NTFS (pour Windows, les grands fichiers):
```
sudo mkfs.ntfs -f /dev/mmcblk1p1
```

Format en exFAT (plateforme croisée, fichiers volumineux) :
```
sudo mkfs.exfat /dev/mmcblk1p1
```

<span id="doc-section-5" className="armsom-section-anchor" />

## Configuration de montage automatique 17.5 {#175-automatic-mounting-configuration}

### 17.5.1 Montage automatique avec les règles udev {#1751-automatic-mounting-with-udev-rules}
udev est le gestionnaire de périphériques Linux qui gère dynamiquement les fichiers de périphériques. Les fichiers de règles permettent la manipulation et la configuration automatiques des appareils.

Créer un fichier de règles udev :
```
sudo vi /etc/udev/rules.d/99-storage-auto-mount.rules
```
Ajouter le contenu suivant:
```
# 1. Automount SD card to /mnt/sd
ACTION=="add", KERNEL=="mmcblk1p1", RUN+="/usr/bin/systemd-mount --no-block --options=sync,noatime $env{DEVNAME} /mnt/sd"
ACTION=="remove", KERNEL=="mmcblk1p1", RUN+="/bin/sh -c 'sync && sleep 0.5 && /usr/bin/systemd-umount /mnt/sd 2>/dev/null || true'"

# 2. Automount NVMe SSD to /mnt/ssd
ACTION=="add", KERNEL=="nvme0n1p1", RUN+="/usr/bin/systemd-mount --no-block --options=noatime $env{DEVNAME} /mnt/ssd"
ACTION=="remove", KERNEL=="nvme0n1p1", RUN+="/usr/bin/systemd-umount /mnt/ssd"

# 3. Automount USB drives (FAT32/exFAT/NTFS) to /mnt/usb
ACTION=="add", KERNEL=="sd[a-z][0-9]", SUBSYSTEM=="block", RUN+="/usr/bin/systemd-mount --no-block --options=uid=1000,gid=1000,iocharset=utf8 $env{DEVNAME} /mnt/usb"
ACTION=="remove", KERNEL=="sd[a-z][0-9]", SUBSYSTEM=="block", RUN+="/usr/bin/systemd-umount /mnt/usb"
```

Créer des points de montage et définir les permissions :
```
# Create mount directories
sudo mkdir -p /mnt/sd /mnt/ssd /mnt/usb

# Allow read/write for standard users
sudo chmod 777 /mnt/sd /mnt/ssd /mnt/usb
```

Rechargez les règles udev :
```
sudo udevadm control --reload-rules
sudo udevadm trigger
```

### 17.5.2 Montage fixe avec /etc/fstab {#1752-fixed-mounting-with-etcfstab}
Cette méthode est adaptée aux scénarios nécessitant des points de montage fixes (par exemple, disques système, disques de données).
1. Obtenez l'UUID de l'appareil:
```
sudo blkid
```

2. Modifier le fichier fstab & #160;:
```
root@armsom:/# sudo cat /etc/fstab
# NVMe SSD (Data Disk) - Using UUID
UUID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx  /mnt/ssd  ext4  defaults,noatime  0  2

# SD Card (Backup Disk) - Using device path
/dev/mmcblk1p1  /mnt/sd  ext4  defaults,noatime  0  2

# USB Drive - Using UUID (FAT32 format)
UUID=XXXX-XXXX  /mnt/usb  vfat  defaults,uid=1000,gid=1000,umask=000,utf8  0  2
```

3. Testez la configuration du montage:
```
# Create mount points
sudo mkdir -p /mnt/ssd /mnt/sd /mnt/usb

# Test all mount points
sudo mount -a

# Check mount status
df -h
```

<span id="doc-section-6" className="armsom-section-anchor" />

## Commandes de gestion de stockage communes 17.6 {#176-common-storage-management-commands}
Voici un résumé des commandes de gestion de disque couramment utilisées:

<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

```
# View all storage devices
lsblk

# View detailed disk partition information
sudo fdisk -l

# View filesystem mount status
df -h

# View device UUIDs
sudo blkid

# View eMMC information
mmc-utils mmc extcsd read /dev/mmcblk0 2>/dev/null

# View NVMe SSD information
sudo nvme list

# View USB devices
lsusb

# Test disk read speed
sudo hdparm -t /dev/mmcblk0
sudo hdparm -t /dev/nvme0n1

# Test disk write speed
sudo dd if=/dev/zero of=/mnt/ssd/test bs=1M count=1000 conv=fdatasync

# Unmount a specified device
sudo umount /mnt/sd

# Check and repair a filesystem
sudo fsck.ext4 -f /dev/mmcblk1p1
```

</details>


