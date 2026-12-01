---
description: "Официальная техническая документация ArmSoM по Storage Management. Найдите спецификации продукта, этапы настройки, руководство по использованию и ссылки на встроенные разработки."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Storage Management"]
image: /img/armsom-social-card.png
sidebar_label: "17. Интерфейс хранилища Использование"
slug: /interface-usage/sdcard
sidebar_position: 17
---
# 17. Управление хранилищем {#17-storage-management}

В этом документе представлен систематический обзор классификации и управления хранилищем на плате ArmSoM с точки зрения архитектуры хранилища.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">17.1 Обзор системы хранения данных</a><a href="#doc-section-2">17.2 Подробности о типе хранилища</a><a href="#doc-section-3">17.3 Идентификация и просмотр устройств хранения данных</a><a href="#doc-section-4">17.4 Разметка и форматирование устройств хранения данных</a><a href="#doc-section-5">17.5 Автоматическая конфигурация установки</a><a href="#doc-section-6">17.6 Общие команды управления хранилищем</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 17.1 Обзор системы хранения данных {#171-storage-system-overview}
Плата ArmSoM использует многоуровневую архитектуру хранения данных, состоящую из четырех уровней:
* Основное хранилище (eMMC): системный диск.
* Расширенное хранилище (SD-карта): Диск для данных/резервного копирования.
* Высокоскоростное хранилище (SSD): Высокопроизводительное хранилище.
* Съемное хранилище (USB Диск): временный обмен данными.

В Linux они появляются как различные типы блочных устройств:

| Тип хранилища    | Узел устройства       | Интерфейс    |
| -------- | ----------- | ----------- |
| eMMC | /dev/mmcblk0           | На борту |
| SD-карта | /dev/mmcblk1 | Слот для SD-карты |
| NVMe SSD | /dev/nvme0n1         | M.2 PCIe |
| USB Диск | /dev/sda        | USB Порт |


<span id="doc-section-2" className="armsom-section-anchor" />

## 17.2 Подробности о типе хранилища {#172-storage-type-details}
В этом разделе в качестве примера используется плата ArmSoM Sige7.

### 17.2.1 eMMC Хранение {#1721-emmc-storage}
eMMC является системным носителем данных по умолчанию на Sige7 и припаян непосредственно к плате.

Конфигурация и характеристики по умолчанию:

1. Варианты емкости: 32GB / 64GB / 128GB

2. Стандарт интерфейса: eMMC 5.1

3. Типичная скорость: чтение ~300MB/с, запись ~150MB/с.

4. Узел устройства: /dev/mmcblk0

eMMC Структура раздела:
```
# Typical eMMC partition layout
/dev/mmcblk0       # eMMC main device
├─/dev/mmcblk0p1   # Boot partition (U-Boot)
├─/dev/mmcblk0p2   # System partition (rootfs)
├─/dev/mmcblk0p3   # Data partition
├─/dev/mmcblk0boot0 # Bootloader partition 1 (4MB)
└─/dev/mmcblk0boot1 # Bootloader partition 2 (4MB)
```

### 17.2.2 Карта памяти MicroSD {#1722-microsd-card-storage}
Sige7 имеет встроенный слот для карт MicroSD. Теоретически он поддерживает карты объемом до 2TB. Как и eMMC, он управляется подсистемой MMC и выглядит как `/dev/mmcblk1`.

Варианты использования SD-карт:
1. Загрузка системы (приоритет выше eMMC)

2. Резервное копирование и расширение данных

3. Мультисистемная загрузка и тестирование


### 17.2.3 NVMe SSD-накопитель {#1723-nvme-ssd-storage}
Sige7 предоставляет интерфейс M.2 Key M, который поддерживает твердотельные накопители с протоколом NVMe.
1. Тип интерфейса: M.2 Ключ M

2. PCIe Спецификация: PCIe 3.0 x4

3. Теоретическая скорость: ~3.5 GB/с.

4. Узел устройства: /dev/nvme0n1

NVMe Пример раздела SSD:
```
/dev/nvme0n1       # NVMe main device
├─/dev/nvme0n1p1   # First partition
└─/dev/nvme0n1p2   # Second partition
```

### 17.2.4 USB Хранилище на диске {#1724-usb-drive-storage}
Sige7 предоставляет порты USB (1x USB 3.0, 1x USB 2.0, 1x USB Type-C) и поддерживает различные USB диски и внешние жесткие диски.

USB Узлы приводных устройств:
```
/dev/sda            # First USB storage device
├─/dev/sda1         # First partition
├─/dev/sda2         # Second partition

/dev/sdb            # Second USB storage device
└─/dev/sdb1
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 17.3 Идентификация и просмотр устройств хранения данных {#173-identifying-and-viewing-storage-devices}

Перечислите все устройства хранения в древовидной структуре:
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

Посмотреть подробную информацию о диске:
```
# View partition details for all disks
sudo fdisk -l

# View details for a specific device
sudo fdisk -l /dev/mmcblk0
sudo fdisk -l /dev/nvme0n1
sudo fdisk -l /dev/sda
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 17.4 Разметка и форматирование устройств хранения данных {#174-partitioning-and-formatting-storage-devices}

### 17.4.1 Проверить состояние устройства. {#1741-check-device-status}
Проверьте, есть ли на устройстве уже разделы:
```
lsblk /dev/mmcblk1
```
Если выходные данные показывают только mmcblk1 без записи mmcblk1p1, устройство не разбито на разделы.

### 17.4.2 Создание раздела {#1742-creating-a-partition}
Пример использования SD-карты (/dev/mmcblk1):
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

### 17.4.3 Форматирование раздела {#1743-formatting-a-partition}
Форматировать как ext4 (рекомендуется для Linux):
```
sudo mkfs.ext4 /dev/mmcblk1p1
```

Форматировать как FAT32 (для совместимости с Windows):
```
sudo mkfs.vfat -F 32 /dev/mmcblk1p1
```

Форматировать как NTFS (для Windows, большие файлы):
```
sudo mkfs.ntfs -f /dev/mmcblk1p1
```

Форматировать как exFAT (кроссплатформенный, большие файлы):
```
sudo mkfs.exfat /dev/mmcblk1p1
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 17.5 Автоматическая конфигурация установки {#175-automatic-mounting-configuration}

### 17.5.1 Автоматическое монтирование с помощью правил udev {#1751-automatic-mounting-with-udev-rules}
udev — это диспетчер устройств Linux, который динамически управляет файлами устройств. Файлы правил позволяют автоматически обрабатывать и настраивать устройства.

Создайте файл правил udev:
```
sudo vi /etc/udev/rules.d/99-storage-auto-mount.rules
```
Добавьте следующий контент:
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

Создайте точки монтирования и установите разрешения:
```
# Create mount directories
sudo mkdir -p /mnt/sd /mnt/ssd /mnt/usb

# Allow read/write for standard users
sudo chmod 777 /mnt/sd /mnt/ssd /mnt/usb
```

Перезагрузите правила udev:
```
sudo udevadm control --reload-rules
sudo udevadm trigger
```

### 17.5.2 Исправлено монтирование с помощью /etc/fstab {#1752-fixed-mounting-with-etcfstab}
Этот метод подходит для сценариев, требующих фиксированных точек монтирования (например, системных дисков, дисков данных).
1. Получите UUID устройства:
```
sudo blkid
```

2. Отредактируйте файл fstab:
```
root@armsom:/# sudo cat /etc/fstab
# NVMe SSD (Data Disk) - Using UUID
UUID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx  /mnt/ssd  ext4  defaults,noatime  0  2

# SD Card (Backup Disk) - Using device path
/dev/mmcblk1p1  /mnt/sd  ext4  defaults,noatime  0  2

# USB Drive - Using UUID (FAT32 format)
UUID=XXXX-XXXX  /mnt/usb  vfat  defaults,uid=1000,gid=1000,umask=000,utf8  0  2
```

3. Проверьте конфигурацию монтирования:
```
# Create mount points
sudo mkdir -p /mnt/ssd /mnt/sd /mnt/usb

# Test all mount points
sudo mount -a

# Check mount status
df -h
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 17.6 Общие команды управления хранилищем {#176-common-storage-management-commands}
Вот краткий обзор часто используемых команд управления дисками:

<details className="armsom-long-code"><summary>Развернуть полный код/команды и вывод (полный оригинал)</summary>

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


