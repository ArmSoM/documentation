---
description: "Offizielle ArmSoM technische Dokumentation zur Systemsicherung. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungshinweise und Referenzen zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "System backup"]
image: /img/armsom-social-card.png
sidebar_label: "3. Systemsicherung"
sidebar_position: 3
slug: /build-system-image/backup
---

# 1. Systemsicherung {#1-system-backup}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">1.1 Debian Systemsicherung</a><a href="#doc-section-2">1.2 Vorgang auf Ubuntu Host</a><a href="#doc-section-3">1.3 Firmware bereitstellen</a><a href="#doc-section-4">2. Armbian Systemsicherung</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 1.1 Debian Systemsicherung {#11-debian-system-backup}

### 1.1.1 SSH rsync installieren {#111-installing-ssh-rsync}
```
sudo apt-get install ssh
sudo apt-get install rsync
```

### 1.1.2 Legen Sie das Root-Benutzerkennwort fest {#112-set-root-user-password}

```
sudo passwd root

#If the current user is already the root user, they can run it directly
passwd
```

### 1.1.3 Root-Login festlegen {#113-set-root-login}
**PermitRootLogin ist eines der Konfigurationselemente für den SSHD-Dienst, der bestimmt, ob Root-Benutzer sich über SSH beim System anmelden dürfen. PermitRootLogin hat die folgenden Werte:**

1. **ja: Root-Benutzer erlauben, sich über SSH anzumelden**
2. **Nein: Root-Benutzer daran hindern, sich über SSH anzumelden**
3. **ohne Passwort:Nur Root-Benutzer, die öffentliche Schlüssel zur Authentifizierung verwenden, dürfen sich über SSH anmelden**
4. **Nur erzwungene Befehle: Nur Root-Benutzer, die sich über erzwungene Befehle (z. B. scp) authentifizieren, dürfen sich über SSH anmelden**

Bearbeiten Sie die SSH-Konfigurationsdatei, um die Einstellung der Option PermitRootLogin zu überprüfen. Stellen Sie sicher, dass sich Root-Benutzer anmelden dürfen

```
vi /etc/ssh/sshd_config

The default is:
#PermitRootLogin prohibit-password
change to:
PermitRootLogin yes
```

**Starten Sie nach dem Speichern der Datei den SSH-Dienst neu:**

```
sudo systemctl restart sshd
```

### 1.1.4 Löschen Sie überschüssige Dateien vom System {#114-clear-excess-files-from-the-system}

**Beim Konfigurieren der Entwicklungsboard-Umgebung kann es zu großen Restcache- oder temporären Dateien kommen. Sie können zunächst den Platz auf der Tafel aufräumen**

**Verwenden Sie zunächst den Befehl, um die Nutzung des Speicherplatzes anzuzeigen**

```
du -sh /*
```

**Bereinigen Sie vom System generierte temporäre Dateien und den Cache**

```
sudo rm -rf /tmp/*
sudo rm -rf /var/tmp/*
sudo rm -rf /var/cache/
```

**Wenn in diesem Schritt keine Anforderungen an die Firmware-Größe bestehen, kann er auch ignoriert werden**

<span id="doc-section-2" className="armsom-section-anchor" />

## 1.2 Vorgang auf Ubuntu Host {#12-operation-on-ubuntu-host}

### 1.2.1 Installieren Sie SSH rsync {#121-install-ssh-rsync}

```
sudo apt-get install ssh
sudo apt-get install rsync
```

### 1.2.2 Entwicklungsboard-Dateien synchronisieren {#122-synchronize-development-board-files}

**Pingen Sie das Entwicklungsboard an, um die Kommunikation zwischen dem Ubuntu-Host und dem Entwicklungsboard sicherzustellen** **Erstellen Sie als Nächstes ein Verzeichnis auf dem Ubuntu-Host, um das exportierte Entwicklungsboard-Dateisystem zu speichern**

```
lhd@lhd:~/3576_rootfs_test$ mkdir rootfs
```

**Verwenden Sie den folgenden Befehl, um das Dateisystem auf dem Entwicklungsboard RK3576 zu synchronisieren**

```
sudo rsync -avx root@192.168.100.123:/ rootfs
```

**Unter ihnen:**

* **Root ist der Benutzername für das Entwicklungsboard**
* **192.168.100.123 ist die IP-Adresse des Entwicklungsboards, die von der tatsächlichen Situation des Boards abhängt**
* **/：Das Stammverzeichnis ist das Stammverzeichnis des Entwicklungsboards**
* **rootfs: Dies ist der Pfad zum Rootfs-Ordner, der auf dem Ubuntu-Host erstellt wurde**

**Um diesen Schritt auszuführen, ist der Root-Benutzer erforderlich, wie bereits oben bei der Konfiguration des Root-Benutzers für die SSH-Anmeldung erwähnt**

**Der Synchronisierungsvorgang dauert einige Zeit und nach Ausführung des Befehls kann das Dateisystem des Entwicklungsboards mit dem Ubuntu-Host synchronisiert werden**

### 1.2.3 Erstellen Sie eine Image-Datei {#123-create-an-image-file}

**Verwenden Sie zunächst den Befehl dd, um eine leere Image-Datei zu erstellen**

```
lhd@armsom:~/3576_rootfs_test$ dd if=/dev/zero of=rk3576_rootfs.img  bs=1M count=7168
```

**Wo:**

* **/dev/zero: Eine spezielle Gerätedatei, die zum Generieren einer Datei einer bestimmten Größe ohne Inhalt verwendet wird**
* **rk3576\_rootfs.img：Die zu erstellende Image-Datei**
* **bs=1M ：Jeder Block liest und schreibt 1M Daten**
* **count=4096：Jeder Block liest und schreibt 1M Daten**

**Die tatsächliche Größe der Zählung kann hier entsprechend der Systemgröße des Entwicklungsboards angepasst werden**

### 1.2.4 Image-Datei formatieren {#124-format-image-file}

**Formatieren Sie die Image-Datei mit dem folgenden Befehl und fügen Sie die Root-Volume-Bezeichnung Linux hinzu**

```
sudo mkfs.ext4 -F -L linuxroot rk3576_rootfs.img
```

**Dieser Befehl erstellt ein ext4-Dateisystem auf dem `rk3576_rootfs.img` Datei, die zum Speichern von Daten oder als Disk-Image-Datei verwendet werden kann.**

### 1.2.5 Image-Datei ausfüllen {#125-fill-in-image-file}

**Hängen Sie das Root-Datei-Image ein und kopieren Sie das geänderte Dateisystem hinein. Verwenden Sie den folgenden Befehl, um den Vorgang abzuschließen:**

```
mkdir rk3576_rootfs_mount
sudo mount rk3576_rootfs.img rk3576_rootfs_mount
sudo cp -rfp rootfs/* rk3576_rootfs_mount
```

**Nach der Ausführung des vorherigen Befehls muss das Image deinstalliert werden**

```
sudo umount rk3576_mork3576_rootfs_mountunt
```

### 1.2.6 Image-Dateien vereinfachen {#126-simplify-image-files}


**Überprüfen Sie die Integrität der Image-Datei und reduzieren Sie die Dateigröße**

```
lhd@armsom:~/3576_rootfs_test$ sudo e2fsck -p -f rk3576_rootfs.img
linuxroot: 97295/655360 files (0.1% non-contiguous), 1442978/2621440 blocks
lhd@armsom:~/3576_rootfs_test$ sudo resize2fs -M rk3576_rootfs.img
resize2fs 1.46.5 (30-Dec-2021)
Resizing the filesystem on rk3576_rootfs.img to 1556652 (4k) blocks.
The filesystem on rk3576_rootfs.img is now 1556652 (4k) blocks long.
```

**Auf diese Weise wurde ein Systemabbild erhalten, das das vollständige Original-Entwicklungsboard enthält**

<span id="doc-section-3" className="armsom-section-anchor" />

## 1.3 Firmware bereitstellen {#13-deploy-firmware}

**Nachdem Sie die Firmware erhalten haben, müssen Sie sie testen und bereitstellen, um das Root-Dateisystem-Image zum Testen erneut auf die Entwicklungsplatine zu brennen** 
![rkdevtool](/img/rkdevtool.png)

<div className="armsom-image-caption">rkdevtool</div>


**1.Firmware für Entwicklungsboards ohne bereitgestellte Anwendungen brennen**

**2. Schalten Sie das Entwicklungsboard ein und versetzen Sie es in den Loader-Modus. Verwenden Sie das Brenntool Rockchip RKDevToolv3.28, wählen Sie die RootFS-Partition aus, klicken Sie auf die Gerätepartitionstabelle, um den Speicherort der Partition zu bestätigen, und wählen Sie schließlich die Firmware aus, wie in der Abbildung oben gezeigt**

**3.Betreten Sie das System, um zu bestätigen, ob die zuvor bereitgestellten Dateien vorhanden sind**

<span id="doc-section-4" className="armsom-section-anchor" />

## 2. Armbian Systemsicherung {#2-armbian-system-backup}

Es wird empfohlen, das zu verwenden `armbian-config` Tool zum Sichern auf einer SD-Karte. [Armbian-config-Sicherung](/de/getting-start/armbian-config#103-example-usage)

Befolgen Sie das folgende Skript, um ein Backup-Image zu erstellen:


<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

```
#!/bin/bash

# The following operations are performed on the USB partition to avoid affecting local storage. The USB partition is mounted on/mnt

# Root partition type of GPT partition table
PARTITION_TYPE_UUID_ROOT="B921B045-1DF0-41C3-AF44-4C6F280D3FAE"

# Create an empty image
truncate --size=6500M sdcard.img

# Create a root partition starting from 16MiB
echo "1 : name=\"rootfs\", start=16MiB, type=${PARTITION_TYPE_UUID_ROOT}"|sfdisk --label gpt sdcard.img

# Create a loop device
losetup -fP ./sdcard.img

# Create root partition mount directory
mkdir -p rootfs_mount

# Create an ext4 partition
sudo mkfs.ext4 /dev/loop0p1

# Get root partition uuid
rootfs_uuid=$(blkid -s UUID -o value /dev/loop0p1)

# Mount root partition
sudo mount /dev/loop0p1 ./rootfs_mount/

# Transfer the local disk file rsync to the mounted root partition
sudo rsync -aHWh -X --exclude="/dev/*" --exclude="/proc/*" --exclude="/run/*" --exclude="/tmp/*" --exclude="/sys/*" --exclude="/mnt/*" --info=progress0,stats1 / ./rootfs_mount/

# Modify the root partition uuid in the kernel startup parameters
sudo sed -i "s|^rootdev=UUID.*$|rootdev=UUID=${rootfs_uuid}|g" ./rootfs_mount/boot/armbianEnv.txt
sudo sed -i "s|^UUID.*$|UUID=${rootfs_uuid}|g"  ./rootfs_mount/etc/fstab

# Automatically resize partition size upon startup
sudo chroot ./rootfs_mount/ systemctl --no-reload enable armbian-resize-filesystem.service

# Synchronize disk write operations
sudo sync

# Uninstall root partition
sudo umount ./rootfs_mount

# Install uboot onto the loop image
source /usr/lib/u-boot/platform_install.sh
write_uboot_platform $DIR /dev/loop0

# Uninstall loop device
losetup -D

# The generated sdcard.img is the same as a normal Armbian image, and can be written to both EMMC and SD cards. After entering the system, you need to run the command sudo systemctl start Armbian-resite-filesystem.service to expand the partition to its normal size
```

</details>


Auf SD-Kartenpartition brennen:

`sudo dd if=./sdcard.img of=/dev/mmcblk1 bs=4M status=progress conv=sync`
