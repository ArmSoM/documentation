---
description: "Documentación técnica oficial ArmSoM para la Gestión de Almacenamiento. Encuentre especificaciones de productos, pasos de configuración, guías de uso y referencias de desarrollo integradas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Storage Management"]
image: /img/armsom-social-card.png
sidebar_label: "17. interfaz de almacenamiento"
slug: /interface-usage/sdcard
sidebar_position: 17
---
# 17. Gestión de almacenamiento {#17-storage-management}

Este documento proporciona una descripción general sistemática de la clasificación y gestión del almacenamiento en la placa ArmSoM desde una perspectiva de arquitectura de almacenamiento.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">17.1 Descripción general del sistema de almacenamiento</a><a href="#doc-section-2">17.2 Detalles del tipo de almacenamiento</a><a href="#doc-section-3">17.3 Identificación y visualización de dispositivos de almacenamiento</a><a href="#doc-section-4">17.4 Partición y formato de dispositivos de almacenamiento</a><a href="#doc-section-5">17.5 Configuración de montaje automático</a><a href="#doc-section-6">17.6 Comandos comunes de gestión de almacenamiento</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 17.1 Descripción general del sistema de almacenamiento {#171-storage-system-overview}
La placa ArmSoM utiliza una arquitectura de almacenamiento por niveles que consta de cuatro capas:
* Almacenamiento primario (eMMC): disco del sistema
* Almacenamiento de expansión (tarjeta SD): disco de datos/respaldo
* Almacenamiento de alta velocidad (SSD): almacenamiento de alto rendimiento
* Almacenamiento extraíble (USB Unidad): intercambio de datos temporal

Estos aparecen como diferentes tipos de dispositivos de bloque en Linux:

| Tipo de almacenamiento    | Nodo del dispositivo       | Interfaz    |
| -------- | ----------- | ----------- |
| eMMC | /dev/mmcblk0           | A bordo |
| Tarjeta SD | /dev/mmcblk1 | Ranura para tarjeta SD |
| NVMeSSD | /dev/nvme0n1         | M.2 PCIe |
| USB Conducir | /dev/sda        | USB Puerto |


<span id="doc-section-2" className="armsom-section-anchor" />

## 17.2 Detalles del tipo de almacenamiento {#172-storage-type-details}
Esta sección utiliza el tablero ArmSoM Sige7 como ejemplo.

### 17.2.1 eMMC Almacenamiento {#1721-emmc-storage}
eMMC es el medio de almacenamiento predeterminado del sistema en el Sige7 y está soldado directamente a la placa.

Configuración y especificaciones predeterminadas:

1. Opciones de capacidad: 32GB / 64GB / 128GB

2. Estándar de interfaz: eMMC 5.1

3. Velocidad típica: lectura ~300MB/s, escritura ~150MB/s

4. Nodo del dispositivo: /dev/mmcblk0

eMMC Diseño de partición:
```
# Typical eMMC partition layout
/dev/mmcblk0       # eMMC main device
├─/dev/mmcblk0p1   # Boot partition (U-Boot)
├─/dev/mmcblk0p2   # System partition (rootfs)
├─/dev/mmcblk0p3   # Data partition
├─/dev/mmcblk0boot0 # Bootloader partition 1 (4MB)
└─/dev/mmcblk0boot1 # Bootloader partition 2 (4MB)
```

### 17.2.2 Almacenamiento en tarjeta MicroSD {#1722-microsd-card-storage}
El Sige7 cuenta con una ranura para tarjeta MicroSD integrada. En teoría, admite tarjetas de hasta 2TB. Como eMMC, está controlado por el subsistema MMC y aparece como `/dev/mmcblk1`.

Casos de uso para tarjetas SD:
1. Arrancar el sistema (la prioridad es superior a eMMC)

2. Copia de seguridad y expansión de datos.

3. Arranque y prueba de múltiples sistemas


### 17.2.3 NVMe Almacenamiento SSD {#1723-nvme-ssd-storage}
El Sige7 proporciona una interfaz M.2 Key M que admite SSD del protocolo NVMe.
1. Tipo de interfaz: M.2 Tecla M

2. PCIe Especificación: PCIe 3.0 x4

3. Velocidad teórica: ~3.5 GB/s

4. Nodo del dispositivo: /dev/nvme0n1

NVMe Ejemplo de partición SSD:
```
/dev/nvme0n1       # NVMe main device
├─/dev/nvme0n1p1   # First partition
└─/dev/nvme0n1p2   # Second partition
```

### 17.2.4 USB Almacenamiento en disco {#1724-usb-drive-storage}
El Sige7 proporciona puertos USB (1x USB 3.0, 1x USB 2.0, 1x USB Tipo-C) y admite varios USB unidades y discos duros externos.

USB Nodos del dispositivo de accionamiento:
```
/dev/sda            # First USB storage device
├─/dev/sda1         # First partition
├─/dev/sda2         # Second partition

/dev/sdb            # Second USB storage device
└─/dev/sdb1
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 17.3 Identificación y visualización de dispositivos de almacenamiento {#173-identifying-and-viewing-storage-devices}

Enumere todos los dispositivos de almacenamiento en una estructura de árbol:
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

Ver información detallada del disco:
```
# View partition details for all disks
sudo fdisk -l

# View details for a specific device
sudo fdisk -l /dev/mmcblk0
sudo fdisk -l /dev/nvme0n1
sudo fdisk -l /dev/sda
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 17.4 Partición y formato de dispositivos de almacenamiento {#174-partitioning-and-formatting-storage-devices}

### 17.4.1 Verificar estado del dispositivo {#1741-check-device-status}
Compruebe si un dispositivo ya tiene particiones:
```
lsblk /dev/mmcblk1
```
Si el resultado muestra solo mmcblk1 sin una entrada mmcblk1p1, el dispositivo no está particionado.

### 17.4.2 Creando una partición {#1742-creating-a-partition}
Ejemplo usando una tarjeta SD (/dev/mmcblk1):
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

### 17.4.3 Formatear una partición {#1743-formatting-a-partition}
Formatee como ext4 (recomendado para Linux):
```
sudo mkfs.ext4 /dev/mmcblk1p1
```

Formatee como FAT32 (para compatibilidad con Windows):
```
sudo mkfs.vfat -F 32 /dev/mmcblk1p1
```

Formatee como NTFS (para Windows, archivos grandes):
```
sudo mkfs.ntfs -f /dev/mmcblk1p1
```

Formatee como exFAT (multiplataforma, archivos grandes):
```
sudo mkfs.exfat /dev/mmcblk1p1
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 17.5 Configuración de montaje automático {#175-automatic-mounting-configuration}

### 17.5.1 Montaje Automático con Reglas udev {#1751-automatic-mounting-with-udev-rules}
udev es el administrador de dispositivos Linux que administra dinámicamente los archivos del dispositivo. Los archivos de reglas permiten el manejo y la configuración automáticos del dispositivo.

Cree un archivo de reglas udev:
```
sudo vi /etc/udev/rules.d/99-storage-auto-mount.rules
```
Añade el siguiente contenido:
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

Cree puntos de montaje y establezca permisos:
```
# Create mount directories
sudo mkdir -p /mnt/sd /mnt/ssd /mnt/usb

# Allow read/write for standard users
sudo chmod 777 /mnt/sd /mnt/ssd /mnt/usb
```

Recargar reglas de udev:
```
sudo udevadm control --reload-rules
sudo udevadm trigger
```

### 17.5.2 Montaje fijo con /etc/fstab {#1752-fixed-mounting-with-etcfstab}
Este método es adecuado para escenarios que requieren puntos de montaje fijos (por ejemplo, discos del sistema, discos de datos).
1. Obtenga el UUID del dispositivo:
```
sudo blkid
```

2. Edite el archivo fstab:
```
root@armsom:/# sudo cat /etc/fstab
# NVMe SSD (Data Disk) - Using UUID
UUID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx  /mnt/ssd  ext4  defaults,noatime  0  2

# SD Card (Backup Disk) - Using device path
/dev/mmcblk1p1  /mnt/sd  ext4  defaults,noatime  0  2

# USB Drive - Using UUID (FAT32 format)
UUID=XXXX-XXXX  /mnt/usb  vfat  defaults,uid=1000,gid=1000,umask=000,utf8  0  2
```

3. Pruebe la configuración de montaje:
```
# Create mount points
sudo mkdir -p /mnt/ssd /mnt/sd /mnt/usb

# Test all mount points
sudo mount -a

# Check mount status
df -h
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 17.6 Comandos comunes de gestión de almacenamiento {#176-common-storage-management-commands}
A continuación se muestra un resumen de los comandos de administración de discos más utilizados:

<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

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


