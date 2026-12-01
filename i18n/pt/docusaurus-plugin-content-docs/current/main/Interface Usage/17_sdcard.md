---
description: "Documentação técnica oficial ArmSoM para gerenciamento de armazenamento. Encontre especificações de produtos, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Storage Management"]
image: /img/armsom-social-card.png
sidebar_label: "17. Uso da interface de armazenamento"
slug: /interface-usage/sdcard
sidebar_position: 17
---
# 17. Gerenciamento de armazenamento {#17-storage-management}

Este documento fornece uma visão sistemática da classificação e gerenciamento de armazenamento na placa ArmSoM do ponto de vista da arquitetura de armazenamento.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">17.1 Visão geral do sistema de armazenamento</a><a href="#doc-section-2">17.2 Detalhes do tipo de armazenamento</a><a href="#doc-section-3">17.3 Identificação e visualização de dispositivos de armazenamento</a><a href="#doc-section-4">17.4 Particionamento e formatação de dispositivos de armazenamento</a><a href="#doc-section-5">17.5 Configuração de montagem automática</a><a href="#doc-section-6">17.6 Comandos comuns de gerenciamento de armazenamento</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 17.1 Visão geral do sistema de armazenamento {#171-storage-system-overview}
A placa ArmSoM usa uma arquitetura de armazenamento em camadas que consiste em quatro camadas:
* Armazenamento primário (eMMC): disco do sistema
* Armazenamento de expansão (cartão SD): disco de dados/backup
* Armazenamento de alta velocidade (SSD): armazenamento de alto desempenho
* Armazenamento removível (unidade USB): troca temporária de dados

Eles aparecem como diferentes tipos de dispositivos de bloco em Linux:

| Tipo de armazenamento    | Nó do dispositivo       | Interface    |
| -------- | ----------- | ----------- |
| eMMC | /dev/mmcblk0           | A bordo |
| Cartão SD | /dev/mmcblk1 | Slot para cartão SD |
| NVMe SSD | /dev/nvme0n1         | M.2 PCIe |
| USB Dirigir | /dev/sda        | USB Porto |


<span id="doc-section-2" className="armsom-section-anchor" />

## 17.2 Detalhes do tipo de armazenamento {#172-storage-type-details}
Esta seção usa a placa ArmSoM Sige7 como exemplo.

### 17.2.1 eMMC Armazenamento {#1721-emmc-storage}
eMMC é o meio de armazenamento padrão do sistema no Sige7 e é soldado diretamente na placa.

Configuração e especificações padrão:

1. Opções de capacidade: 32GB / 64GB / 128GB

2. Padrão de interface: eMMC 5.1

3. Velocidade típica: leitura ~300MB/s, gravação ~150MB/s

4. Nó do dispositivo: /dev/mmcblk0

eMMC Layout da partição:
```
# Typical eMMC partition layout
/dev/mmcblk0       # eMMC main device
├─/dev/mmcblk0p1   # Boot partition (U-Boot)
├─/dev/mmcblk0p2   # System partition (rootfs)
├─/dev/mmcblk0p3   # Data partition
├─/dev/mmcblk0boot0 # Bootloader partition 1 (4MB)
└─/dev/mmcblk0boot1 # Bootloader partition 2 (4MB)
```

### 17.2.2 Armazenamento em cartão MicroSD {#1722-microsd-card-storage}
O Sige7 possui um slot para cartão MicroSD integrado. Teoricamente, ele suporta cartões de até 2TB. Assim como eMMC, é conduzido pelo subsistema MMC e aparece como `/dev/mmcblk1`.

Casos de uso para cartões SD:
1. Inicializando o sistema (a prioridade é maior que eMMC)

2. Backup e expansão de dados

3. Inicialização e teste de vários sistemas


### 17.2.3 NVMe Armazenamento SSD {#1723-nvme-ssd-storage}
O Sige7 fornece uma interface M.2 Key M que suporta SSDs do protocolo NVMe.
1. Tipo de interface: M.2 Chave M

2. PCIe Especificação: PCIe 3.0 x4

3. Velocidade teórica: ~3.5 GB/s

4. Nó do dispositivo: /dev/nvme0n1

NVMe Exemplo de partição SSD:
```
/dev/nvme0n1       # NVMe main device
├─/dev/nvme0n1p1   # First partition
└─/dev/nvme0n1p2   # Second partition
```

### 17.2.4 USB Armazenamento na unidade {#1724-usb-drive-storage}
O Sige7 fornece portas USB (1x USB 3.0, 1x USB 2.0, 1x USB Type-C) e suporta vários USB unidades e discos rígidos externos.

USB Nós do dispositivo de acionamento:
```
/dev/sda            # First USB storage device
├─/dev/sda1         # First partition
├─/dev/sda2         # Second partition

/dev/sdb            # Second USB storage device
└─/dev/sdb1
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 17.3 Identificação e visualização de dispositivos de armazenamento {#173-identifying-and-viewing-storage-devices}

Liste todos os dispositivos de armazenamento em uma estrutura de árvore:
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

Veja informações detalhadas do disco:
```
# View partition details for all disks
sudo fdisk -l

# View details for a specific device
sudo fdisk -l /dev/mmcblk0
sudo fdisk -l /dev/nvme0n1
sudo fdisk -l /dev/sda
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 17.4 Particionamento e formatação de dispositivos de armazenamento {#174-partitioning-and-formatting-storage-devices}

### 17.4.1 Verifique o status do dispositivo {#1741-check-device-status}
Verifique se um dispositivo já possui partições:
```
lsblk /dev/mmcblk1
```
Se a saída mostrar apenas mmcblk1 sem uma entrada mmcblk1p1, o dispositivo não está particionado.

### 17.4.2 Criando uma partição {#1742-creating-a-partition}
Exemplo usando um cartão SD (/dev/mmcblk1):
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

### 17.4.3 Formatando uma partição {#1743-formatting-a-partition}
Formatar como ext4 (recomendado para Linux):
```
sudo mkfs.ext4 /dev/mmcblk1p1
```

Formatar como FAT32 (para compatibilidade com Windows):
```
sudo mkfs.vfat -F 32 /dev/mmcblk1p1
```

Formatar como NTFS (para Windows, arquivos grandes):
```
sudo mkfs.ntfs -f /dev/mmcblk1p1
```

Formatar como exFAT (arquivos grandes, multiplataforma):
```
sudo mkfs.exfat /dev/mmcblk1p1
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 17.5 Configuração de montagem automática {#175-automatic-mounting-configuration}

### 17.5.1 Montagem automática com regras do udev {#1751-automatic-mounting-with-udev-rules}
udev é o gerenciador de dispositivos Linux que gerencia dinamicamente arquivos de dispositivos. Os arquivos de regras permitem o manuseio e configuração automática de dispositivos.

Crie um arquivo de regras do udev:
```
sudo vi /etc/udev/rules.d/99-storage-auto-mount.rules
```
Adicione o seguinte conteúdo:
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

Crie pontos de montagem e defina permissões:
```
# Create mount directories
sudo mkdir -p /mnt/sd /mnt/ssd /mnt/usb

# Allow read/write for standard users
sudo chmod 777 /mnt/sd /mnt/ssd /mnt/usb
```

Recarregue as regras do udev:
```
sudo udevadm control --reload-rules
sudo udevadm trigger
```

### 17.5.2 Montagem fixa com /etc/fstab {#1752-fixed-mounting-with-etcfstab}
Este método é adequado para cenários que exigem pontos de montagem fixos (por exemplo, discos de sistema, discos de dados).
1. Obtenha o UUID do dispositivo:
```
sudo blkid
```

2. Edite o arquivo fstab:
```
root@armsom:/# sudo cat /etc/fstab
# NVMe SSD (Data Disk) - Using UUID
UUID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx  /mnt/ssd  ext4  defaults,noatime  0  2

# SD Card (Backup Disk) - Using device path
/dev/mmcblk1p1  /mnt/sd  ext4  defaults,noatime  0  2

# USB Drive - Using UUID (FAT32 format)
UUID=XXXX-XXXX  /mnt/usb  vfat  defaults,uid=1000,gid=1000,umask=000,utf8  0  2
```

3. Teste a configuração de montagem:
```
# Create mount points
sudo mkdir -p /mnt/ssd /mnt/sd /mnt/usb

# Test all mount points
sudo mount -a

# Check mount status
df -h
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 17.6 Comandos comuns de gerenciamento de armazenamento {#176-common-storage-management-commands}
Aqui está um resumo dos comandos de gerenciamento de disco comumente usados:

<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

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


