---
description: "Offizielle ArmSoM technische Dokumentation für Storage Management. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungshinweise und Referenzen zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Storage Management"]
image: /img/armsom-social-card.png
sidebar_label: "17. Verwendung der Speicherschnittstelle"
slug: /interface-usage/sdcard
sidebar_position: 17
---
# 17. Speicherverwaltung {#17-storage-management}

Dieses Dokument bietet einen systematischen Überblick über die Speicherklassifizierung und -verwaltung auf dem ArmSoM-Board aus Sicht der Speicherarchitektur.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">17.1 Speichersystemübersicht</a><a href="#doc-section-2">17.2 Details zum Speichertyp</a><a href="#doc-section-3">17.3 Identifizieren und Anzeigen von Speichergeräten</a><a href="#doc-section-4">17.4 Partitionieren und Formatieren von Speichergeräten</a><a href="#doc-section-5">17.5 Automatische Montagekonfiguration</a><a href="#doc-section-6">17.6 Allgemeine Speicherverwaltungsbefehle</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 17.1 Speichersystemübersicht {#171-storage-system-overview}
Das ArmSoM-Board verwendet eine mehrstufige Speicherarchitektur, die aus vier Schichten besteht:
* Primärspeicher (eMMC): Systemfestplatte
* Erweiterungsspeicher (SD-Karte): Daten-/Sicherungsfestplatte
* High-Speed-Speicher (SSD): Hochleistungsspeicher
* Wechselspeicher (USB-Laufwerk): Temporärer Datenaustausch

Diese erscheinen als verschiedene Arten von Blockgeräten in Linux:

| Speichertyp    | Geräteknoten       | Schnittstelle    |
| -------- | ----------- | ----------- |
| eMMC | /dev/mmcblk0           | An Bord |
| SD-Karte | /dev/mmcblk1 | SD-Kartensteckplatz |
| NVMe SSD | /dev/nvme0n1         | M.2 PCIe |
| USB Fahren | /dev/sda        | USB Port |


<span id="doc-section-2" className="armsom-section-anchor" />

## 17.2 Details zum Speichertyp {#172-storage-type-details}
In diesem Abschnitt wird die Platine ArmSoM Sige7 als Beispiel verwendet.

### 17.2.1 eMMC Lagerung {#1721-emmc-storage}
eMMC ist das Standard-Systemspeichermedium auf dem Sige7 und wird direkt auf die Platine gelötet.

Standardkonfiguration und Spezifikationen:

1. Kapazitätsoptionen: 32GB / 64GB / 128GB

2. Schnittstellenstandard: eMMC 5.1

3. Typische Geschwindigkeit: Lesen ~300MB/s, Schreiben ~150MB/s

4. Geräteknoten: /dev/mmcblk0

eMMC Partitionslayout:
```
# Typical eMMC partition layout
/dev/mmcblk0       # eMMC main device
├─/dev/mmcblk0p1   # Boot partition (U-Boot)
├─/dev/mmcblk0p2   # System partition (rootfs)
├─/dev/mmcblk0p3   # Data partition
├─/dev/mmcblk0boot0 # Bootloader partition 1 (4MB)
└─/dev/mmcblk0boot1 # Bootloader partition 2 (4MB)
```

### 17.2.2 MicroSD-Kartenspeicher {#1722-microsd-card-storage}
Der Sige7 verfügt über einen integrierten MicroSD-Kartensteckplatz. Theoretisch werden Karten bis zu 2TB unterstützt. Wie eMMC wird es vom MMC-Subsystem gesteuert und erscheint als `/dev/mmcblk1`.

Anwendungsfälle für SD-Karten:
1. Booten des Systems (Priorität ist höher als eMMC)

2. Datensicherung und -erweiterung

3. Booten und Testen mehrerer Systeme


### 17.2.3 NVMe SSD-Speicher {#1723-nvme-ssd-storage}
Der Sige7 bietet eine M.2 Key M-Schnittstelle, die NVMe-Protokoll-SSDs unterstützt.
1. Schnittstellentyp: M.2 Schlüssel M

2. PCIe Spezifikation: PCIe 3.0 x4

3. Theoretische Geschwindigkeit: ~3.5 GB/s

4. Geräteknoten: /dev/nvme0n1

NVMe SSD-Partitionsbeispiel:
```
/dev/nvme0n1       # NVMe main device
├─/dev/nvme0n1p1   # First partition
└─/dev/nvme0n1p2   # Second partition
```

### 17.2.4 USB Laufwerksspeicher {#1724-usb-drive-storage}
Der Sige7 bietet USB-Ports (1x USB 3.0, 1x USB 2.0, 1x USB Typ-C) und unterstützt verschiedene USB Laufwerke und externe Festplatten.

USB Antriebsgeräteknoten:
```
/dev/sda            # First USB storage device
├─/dev/sda1         # First partition
├─/dev/sda2         # Second partition

/dev/sdb            # Second USB storage device
└─/dev/sdb1
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 17.3 Identifizieren und Anzeigen von Speichergeräten {#173-identifying-and-viewing-storage-devices}

Listen Sie alle Speichergeräte in einer Baumstruktur auf:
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

Detaillierte Festplatteninformationen anzeigen:
```
# View partition details for all disks
sudo fdisk -l

# View details for a specific device
sudo fdisk -l /dev/mmcblk0
sudo fdisk -l /dev/nvme0n1
sudo fdisk -l /dev/sda
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 17.4 Partitionieren und Formatieren von Speichergeräten {#174-partitioning-and-formatting-storage-devices}

### 17.4.1 Überprüfen Sie den Gerätestatus {#1741-check-device-status}
Prüfen Sie, ob ein Gerät bereits Partitionen hat:
```
lsblk /dev/mmcblk1
```
Wenn in der Ausgabe nur „mmcblk1“ ohne den Eintrag „mmcblk1p1“ angezeigt wird, ist das Gerät nicht partitioniert.

### 17.4.2 Erstellen einer Partition {#1742-creating-a-partition}
Beispiel mit einer SD-Karte (/dev/mmcblk1):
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

### 17.4.3 Formatieren einer Partition {#1743-formatting-a-partition}
Format als ext4 (empfohlen für Linux):
```
sudo mkfs.ext4 /dev/mmcblk1p1
```

Als FAT32 formatieren (für Windows-Kompatibilität):
```
sudo mkfs.vfat -F 32 /dev/mmcblk1p1
```

Als NTFS formatieren (für Windows, große Dateien):
```
sudo mkfs.ntfs -f /dev/mmcblk1p1
```

Formatieren als exFAT (plattformübergreifend, große Dateien):
```
sudo mkfs.exfat /dev/mmcblk1p1
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 17.5 Automatische Montagekonfiguration {#175-automatic-mounting-configuration}

### 17.5.1 Automatisches Mounten mit udev-Regeln {#1751-automatic-mounting-with-udev-rules}
udev ist der Linux Gerätemanager, der Gerätedateien dynamisch verwaltet. Regeldateien ermöglichen die automatische Geräteverwaltung und -konfiguration.

Erstellen Sie eine udev-Regeldatei:
```
sudo vi /etc/udev/rules.d/99-storage-auto-mount.rules
```
Fügen Sie den folgenden Inhalt hinzu:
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

Mountpunkte erstellen und Berechtigungen festlegen:
```
# Create mount directories
sudo mkdir -p /mnt/sd /mnt/ssd /mnt/usb

# Allow read/write for standard users
sudo chmod 777 /mnt/sd /mnt/ssd /mnt/usb
```

Udev-Regeln neu laden:
```
sudo udevadm control --reload-rules
sudo udevadm trigger
```

### 17.5.2 Festes Mounten mit /etc/fstab {#1752-fixed-mounting-with-etcfstab}
Diese Methode eignet sich für Szenarien, die feste Bereitstellungspunkte erfordern (z. B. Systemfestplatten, Datenfestplatten).
1. Rufen Sie die Geräte-UUID ab:
```
sudo blkid
```

2. Bearbeiten Sie die fstab-Datei:
```
root@armsom:/# sudo cat /etc/fstab
# NVMe SSD (Data Disk) - Using UUID
UUID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx  /mnt/ssd  ext4  defaults,noatime  0  2

# SD Card (Backup Disk) - Using device path
/dev/mmcblk1p1  /mnt/sd  ext4  defaults,noatime  0  2

# USB Drive - Using UUID (FAT32 format)
UUID=XXXX-XXXX  /mnt/usb  vfat  defaults,uid=1000,gid=1000,umask=000,utf8  0  2
```

3. Testen Sie die Mount-Konfiguration:
```
# Create mount points
sudo mkdir -p /mnt/ssd /mnt/sd /mnt/usb

# Test all mount points
sudo mount -a

# Check mount status
df -h
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 17.6 Allgemeine Speicherverwaltungsbefehle {#176-common-storage-management-commands}
Hier ist eine Zusammenfassung häufig verwendeter Befehle zur Datenträgerverwaltung:

<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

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


