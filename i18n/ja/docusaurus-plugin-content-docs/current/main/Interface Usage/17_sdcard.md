---
description: "ストレージ管理に関する公式 ArmSoM 技術文書。製品仕様、構成手順、使用上のガイダンス、および組み込み開発リファレンスを検索します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Storage Management"]
image: /img/armsom-social-card.png
sidebar_label: "17。ストレージインターフェイスの使用法"
slug: /interface-usage/sdcard
sidebar_position: 17
---
# 17。ストレージ管理 {#17-storage-management}

このドキュメントでは、ストレージ アーキテクチャの観点から、ArmSoM ボード上のストレージの分類と管理の体系的な概要を説明します。

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">17.1 ストレージ システムの概要</a><a href="#doc-section-2">17.2 ストレージタイプの詳細</a><a href="#doc-section-3">17.3 ストレージデバイスの識別と表示</a><a href="#doc-section-4">17.4 ストレージデバイスのパーティション化とフォーマット</a><a href="#doc-section-5">17.5 自動マウント構成</a><a href="#doc-section-6">17.6 一般的なストレージ管理コマンド</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 17.1 ストレージ システムの概要 {#171-storage-system-overview}
ArmSoM ボードは、4 つの層で構成される階層型ストレージ アーキテクチャを使用します。
* プライマリストレージ (eMMC): システムディスク
* 拡張ストレージ (SD カード): データ/バックアップ ディスク
* 高速ストレージ (SSD): 高性能ストレージ
* リムーバブルストレージ (USB ドライブ): 一時的なデータ交換

これらは、Linux ではさまざまなタイプのブロック デバイスとして表示されます。

| ストレージの種類    | デバイスノード       | インターフェース    |
| -------- | ----------- | ----------- |
| eMMC | /dev/mmcblk0           | 機内で |
| SDカード | /dev/mmcblk1 | SDカードスロット |
| NVMe SSD | /dev/nvme0n1         | M.2 PCIe |
| USB ドライブ | /dev/sda        | USB ポート |


<span id="doc-section-2" className="armsom-section-anchor" />

## 17.2 ストレージタイプの詳細 {#172-storage-type-details}
このセクションでは、例として ArmSoM Sige7 ボードを使用します。

### 17.2.1 eMMC ストレージ {#1721-emmc-storage}
eMMC は、Sige7 のデフォルトのシステム記憶媒体であり、ボードに直接はんだ付けされます。

デフォルトの構成と仕様:

1. 容量オプション: 32GB / 64GB / 128GB

2. インターフェース規格: eMMC 5.1

3. 標準速度: 読み取り ~300MB/秒、書き込み ~150MB/秒

4. デバイスノード: /dev/mmcblk0

eMMC パーティションのレイアウト:
```
# Typical eMMC partition layout
/dev/mmcblk0       # eMMC main device
├─/dev/mmcblk0p1   # Boot partition (U-Boot)
├─/dev/mmcblk0p2   # System partition (rootfs)
├─/dev/mmcblk0p3   # Data partition
├─/dev/mmcblk0boot0 # Bootloader partition 1 (4MB)
└─/dev/mmcblk0boot1 # Bootloader partition 2 (4MB)
```

### 17.2.2 MicroSD カードストレージ {#1722-microsd-card-storage}
Sige7 は、オンボード MicroSD カード スロットを備えています。理論的には、最大 2TB のカードをサポートします。 eMMC と同様、MMC サブシステムによって駆動され、次のように表示されます。 `/dev/mmcblk1`.

SD カードの使用例:
1. システムの起動 (優先度は eMMC より高い)

2. データのバックアップと拡張

3. マルチシステムのブートとテスト


### 17.2.3 NVMe SSDストレージ {#1723-nvme-ssd-storage}
Sige7 は、NVMe プロトコル SSD をサポートする M.2 Key M インターフェイスを提供します。
1. インターフェースタイプ: M.2 キー M

2. PCIe 仕様: PCIe 3.0 x4

3. 理論速度: ~3.5 GB/秒

4. デバイスノード: /dev/nvme0n1

NVMe SSD パーティションの例:
```
/dev/nvme0n1       # NVMe main device
├─/dev/nvme0n1p1   # First partition
└─/dev/nvme0n1p2   # Second partition
```

### 17.2.4 USB ドライブストレージ {#1724-usb-drive-storage}
Sige7 は、USB ポート (1x USB 3.0、1x USB 2.0、1x USB Type-C) を提供し、さまざまなポートをサポートします。 USB ドライブと外付けハードドライブ。

USB ドライブデバイスノード:
```
/dev/sda            # First USB storage device
├─/dev/sda1         # First partition
├─/dev/sda2         # Second partition

/dev/sdb            # Second USB storage device
└─/dev/sdb1
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 17.3 ストレージデバイスの識別と表示 {#173-identifying-and-viewing-storage-devices}

すべてのストレージ デバイスをツリー構造でリストします。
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

詳細なディスク情報を表示します。
```
# View partition details for all disks
sudo fdisk -l

# View details for a specific device
sudo fdisk -l /dev/mmcblk0
sudo fdisk -l /dev/nvme0n1
sudo fdisk -l /dev/sda
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 17.4 ストレージデバイスのパーティション化とフォーマット {#174-partitioning-and-formatting-storage-devices}

### 17.4.1 デバイスのステータスを確認する {#1741-check-device-status}
デバイスにすでにパーティションがあるかどうかを確認します。
```
lsblk /dev/mmcblk1
```
出力に mmcblk1p1 エントリがなく mmcblk1 のみが表示される場合、デバイスはパーティション分割されていません。

### 17.4.2 パーティションの作成 {#1742-creating-a-partition}
SD カード (/dev/mmcblk1) を使用した例:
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

### 17.4.3 パーティションをフォーマットする {#1743-formatting-a-partition}
ext4 としてフォーマットします (Linux に推奨):
```
sudo mkfs.ext4 /dev/mmcblk1p1
```

FAT32 としてフォーマットします (Windows との互換性のため):
```
sudo mkfs.vfat -F 32 /dev/mmcblk1p1
```

NTFS としてフォーマットします (Windows の場合、大きなファイル):
```
sudo mkfs.ntfs -f /dev/mmcblk1p1
```

exFAT としてフォーマットします (クロスプラットフォーム、大きなファイル):
```
sudo mkfs.exfat /dev/mmcblk1p1
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 17.5 自動マウント構成 {#175-automatic-mounting-configuration}

### 17.5.1 udev ルールによる自動マウント {#1751-automatic-mounting-with-udev-rules}
udev は、デバイス ファイルを動的に管理する Linux デバイス マネージャーです。ルール ファイルにより、デバイスの自動処理と構成が可能になります。

udev ルール ファイルを作成します。
```
sudo vi /etc/udev/rules.d/99-storage-auto-mount.rules
```
次のコンテンツを追加します。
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

マウント ポイントを作成し、アクセス許可を設定します。
```
# Create mount directories
sudo mkdir -p /mnt/sd /mnt/ssd /mnt/usb

# Allow read/write for standard users
sudo chmod 777 /mnt/sd /mnt/ssd /mnt/usb
```

udev ルールをリロードします。
```
sudo udevadm control --reload-rules
sudo udevadm trigger
```

### 17.5.2 /etc/fstab による固定マウント {#1752-fixed-mounting-with-etcfstab}
この方法は、固定マウント ポイント (システム ディスク、データ ディスクなど) を必要とするシナリオに適しています。
1. デバイスの UUID を取得します。
```
sudo blkid
```

2. fstab ファイルを編集します。
```
root@armsom:/# sudo cat /etc/fstab
# NVMe SSD (Data Disk) - Using UUID
UUID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx  /mnt/ssd  ext4  defaults,noatime  0  2

# SD Card (Backup Disk) - Using device path
/dev/mmcblk1p1  /mnt/sd  ext4  defaults,noatime  0  2

# USB Drive - Using UUID (FAT32 format)
UUID=XXXX-XXXX  /mnt/usb  vfat  defaults,uid=1000,gid=1000,umask=000,utf8  0  2
```

3. マウント構成をテストします。
```
# Create mount points
sudo mkdir -p /mnt/ssd /mnt/sd /mnt/usb

# Test all mount points
sudo mount -a

# Check mount status
df -h
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 17.6 一般的なストレージ管理コマンド {#176-common-storage-management-commands}
一般的に使用されるディスク管理コマンドの概要を次に示します。

<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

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


