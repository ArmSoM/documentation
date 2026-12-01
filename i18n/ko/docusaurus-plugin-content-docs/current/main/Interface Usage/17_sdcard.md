---
description: "스토리지 관리에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 임베디드 개발 참조를 찾아보세요."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Storage Management"]
image: /img/armsom-social-card.png
sidebar_label: "17. 스토리지 인터페이스 사용법"
slug: /interface-usage/sdcard
sidebar_position: 17
---
# 17. 스토리지 관리 {#17-storage-management}

이 문서는 스토리지 아키텍처 관점에서 ArmSoM 보드의 스토리지 분류 및 관리에 대한 체계적인 개요를 제공합니다.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">17.1 보관 시스템 개요</a><a href="#doc-section-2">17.2 저장소 유형 세부정보</a><a href="#doc-section-3">17.3 저장 장치 식별 및 보기</a><a href="#doc-section-4">17.4 저장 장치 파티션 나누기 및 포맷하기</a><a href="#doc-section-5">17.5 자동 장착 구성</a><a href="#doc-section-6">17.6 일반적인 저장소 관리 명령</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 17.1 보관 시스템 개요 {#171-storage-system-overview}
ArmSoM 보드는 4개의 레이어로 구성된 계층형 스토리지 아키텍처를 사용합니다.
* 기본 저장소(eMMC): 시스템 디스크
* 확장 스토리지(SD 카드): 데이터/백업 디스크
* 고속 스토리지(SSD): 고성능 스토리지
* 이동식 저장소(USB 드라이브): 임시 데이터 교환

이들은 Linux에서 다양한 유형의 블록 장치로 나타납니다.

| 저장 유형    | 장치 노드       | 인터페이스    |
| -------- | ----------- | ----------- |
| eMMC | /dev/mmcblk0           | 온보드 |
| SD 카드 | /dev/mmcblk1 | SD 카드 슬롯 |
| NVMe SSD | /dev/nvme0n1         | M.2 PCIe |
| USB 드라이브 | /dev/sda        | USB 항구 |


<span id="doc-section-2" className="armsom-section-anchor" />

## 17.2 저장소 유형 세부정보 {#172-storage-type-details}
이 섹션에서는 ArmSoM Sige7 보드를 예로 사용합니다.

### 17.2.1 eMMC 저장공간 {#1721-emmc-storage}
eMMC은 Sige7의 기본 시스템 저장 매체이며 보드에 직접 납땜되어 있습니다.

기본 구성 및 사양:

1. 용량 옵션: 32GB / 64GB / 128GB

2. 인터페이스 표준: eMMC 5.1

3. 일반적인 속도: 읽기 ~300MB/s, 쓰기 ~150MB/s

4. 장치 노드: /dev/mmcblk0

eMMC 파티션 레이아웃:
```
# Typical eMMC partition layout
/dev/mmcblk0       # eMMC main device
├─/dev/mmcblk0p1   # Boot partition (U-Boot)
├─/dev/mmcblk0p2   # System partition (rootfs)
├─/dev/mmcblk0p3   # Data partition
├─/dev/mmcblk0boot0 # Bootloader partition 1 (4MB)
└─/dev/mmcblk0boot1 # Bootloader partition 2 (4MB)
```

### 17.2.2 MicroSD 카드 저장 공간 {#1722-microsd-card-storage}
Sige7에는 온보드 MicroSD 카드 슬롯이 있습니다. 이론적으로 최대 2TB의 카드를 지원합니다. eMMC와 마찬가지로 MMC 하위 시스템에 의해 구동되며 다음과 같이 나타납니다. `/dev/mmcblk1`.

SD 카드 사용 사례:
1. 시스템 부팅 (우선순위는 eMMC보다 높음)

2. 데이터 백업 및 확장

3. 다중 시스템 부팅 및 테스트


### 17.2.3 NVMe SSD 스토리지 {#1723-nvme-ssd-storage}
Sige7는 NVMe 프로토콜 SSD를 지원하는 M.2 Key M 인터페이스를 제공합니다.
1. 인터페이스 유형: M.2 키 M

2. PCIe 사양: PCIe 3.0 x4

3. 이론 속도: ~3.5 GB/s

4. 장치 노드: /dev/nvme0n1

NVMe SSD 파티션 예:
```
/dev/nvme0n1       # NVMe main device
├─/dev/nvme0n1p1   # First partition
└─/dev/nvme0n1p2   # Second partition
```

### 17.2.4 USB 드라이브 스토리지 {#1724-usb-drive-storage}
Sige7는 USB 포트(1x USB 3.0, 1x USB 2.0, 1x USB Type-C)를 제공하며 다양한 포트를 지원합니다. USB 드라이브 및 외장 하드 드라이브.

USB 드라이브 장치 노드:
```
/dev/sda            # First USB storage device
├─/dev/sda1         # First partition
├─/dev/sda2         # Second partition

/dev/sdb            # Second USB storage device
└─/dev/sdb1
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 17.3 저장 장치 식별 및 보기 {#173-identifying-and-viewing-storage-devices}

모든 저장 장치를 트리 구조로 나열합니다.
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

자세한 디스크 정보 보기:
```
# View partition details for all disks
sudo fdisk -l

# View details for a specific device
sudo fdisk -l /dev/mmcblk0
sudo fdisk -l /dev/nvme0n1
sudo fdisk -l /dev/sda
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 17.4 저장 장치 파티션 나누기 및 포맷하기 {#174-partitioning-and-formatting-storage-devices}

### 17.4.1 기기 상태 확인 {#1741-check-device-status}
기기에 이미 파티션이 있는지 확인하세요.
```
lsblk /dev/mmcblk1
```
출력에 mmcblk1p1 항목 없이 mmcblk1만 표시되면 장치가 분할되지 않은 것입니다.

### 17.4.2 파티션 생성 {#1742-creating-a-partition}
SD 카드(/dev/mmcblk1) 사용 예:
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

### 17.4.3 파티션 포맷하기 {#1743-formatting-a-partition}
ext4 형식(Linux에 권장):
```
sudo mkfs.ext4 /dev/mmcblk1p1
```

FAT32로 포맷(Windows 호환성용):
```
sudo mkfs.vfat -F 32 /dev/mmcblk1p1
```

NTFS로 포맷(Windows, 대용량 파일):
```
sudo mkfs.ntfs -f /dev/mmcblk1p1
```

exFAT 형식(크로스 플랫폼, 대용량 파일):
```
sudo mkfs.exfat /dev/mmcblk1p1
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 17.5 자동 장착 구성 {#175-automatic-mounting-configuration}

### 17.5.1 udev 규칙을 사용한 자동 마운트 {#1751-automatic-mounting-with-udev-rules}
udev는 장치 파일을 동적으로 관리하는 Linux 장치 관리자입니다. 규칙 파일을 사용하면 자동 장치 처리 및 구성이 가능합니다.

udev 규칙 파일을 만듭니다.
```
sudo vi /etc/udev/rules.d/99-storage-auto-mount.rules
```
다음 콘텐츠를 추가합니다.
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

마운트 지점을 생성하고 권한을 설정합니다.
```
# Create mount directories
sudo mkdir -p /mnt/sd /mnt/ssd /mnt/usb

# Allow read/write for standard users
sudo chmod 777 /mnt/sd /mnt/ssd /mnt/usb
```

udev 규칙을 다시 로드합니다.
```
sudo udevadm control --reload-rules
sudo udevadm trigger
```

### 17.5.2 /etc/fstab을 사용한 고정 마운트 {#1752-fixed-mounting-with-etcfstab}
이 방법은 고정 탑재 지점(예: 시스템 디스크, 데이터 디스크)이 필요한 시나리오에 적합합니다.
1. 장치 UUID를 가져옵니다.
```
sudo blkid
```

2. fstab 파일을 편집합니다.
```
root@armsom:/# sudo cat /etc/fstab
# NVMe SSD (Data Disk) - Using UUID
UUID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx  /mnt/ssd  ext4  defaults,noatime  0  2

# SD Card (Backup Disk) - Using device path
/dev/mmcblk1p1  /mnt/sd  ext4  defaults,noatime  0  2

# USB Drive - Using UUID (FAT32 format)
UUID=XXXX-XXXX  /mnt/usb  vfat  defaults,uid=1000,gid=1000,umask=000,utf8  0  2
```

3. 마운트 구성을 테스트합니다.
```
# Create mount points
sudo mkdir -p /mnt/ssd /mnt/sd /mnt/usb

# Test all mount points
sudo mount -a

# Check mount status
df -h
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 17.6 일반적인 저장소 관리 명령 {#176-common-storage-management-commands}
다음은 일반적으로 사용되는 디스크 관리 명령을 요약한 것입니다.

<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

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


