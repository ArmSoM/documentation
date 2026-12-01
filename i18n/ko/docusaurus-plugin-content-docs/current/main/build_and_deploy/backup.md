---
description: "시스템 백업에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 임베디드 개발 참조를 찾아보세요."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "System backup"]
image: /img/armsom-social-card.png
sidebar_label: "3. 시스템 백업"
sidebar_position: 3
slug: /build-system-image/backup
---

# 1. 시스템 백업 {#1-system-backup}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">1.1 Debian 시스템 백업</a><a href="#doc-section-2">1.2 Ubuntu 호스트에서의 작업</a><a href="#doc-section-3">1.3 펌웨어 배포</a><a href="#doc-section-4">2. Armbian 시스템 백업</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 1.1 Debian 시스템 백업 {#11-debian-system-backup}

### 1.1.1 SSH rsync 설치 {#111-installing-ssh-rsync}
```
sudo apt-get install ssh
sudo apt-get install rsync
```

### 1.1.2 루트 사용자 비밀번호 설정 {#112-set-root-user-password}

```
sudo passwd root

#If the current user is already the root user, they can run it directly
passwd
```

### 1.1.3 루트 로그인 설정 {#113-set-root-login}
**PermitRootLogin은 sshd 서비스의 구성 항목 중 하나로 루트 사용자가 SSH를 통해 시스템에 로그인할 수 있는지 여부를 결정합니다. PermitRootLogin의 값은 다음과 같습니다.**

1. **예: 루트 사용자가 SSH를 통해 로그인하도록 허용합니다.**
2. **no: 루트 사용자가 SSH를 통해 로그인하는 것을 금지합니다.**
3. **Without-password: 인증을 위해 공개 키를 사용하는 루트 사용자만 SSH를 통해 로그인할 수 있습니다.**
4. **force-commands-only: 강제 명령(예: scp)을 통해 인증한 루트 사용자만 SSH를 통해 로그인할 수 있습니다.**

PermitRootLogin 옵션의 설정을 확인하려면 SSH 구성 파일을 편집하세요. 루트 사용자가 로그인할 수 있는지 확인

```
vi /etc/ssh/sshd_config

The default is:
#PermitRootLogin prohibit-password
change to:
PermitRootLogin yes
```

**파일을 저장한 후 SSH 서비스를 다시 시작하세요.：**

```
sudo systemctl restart sshd
```

### 1.1.4 시스템에서 초과 파일 삭제 {#114-clear-excess-files-from-the-system}

**개발보드 환경을 구성하다 보면 잔여 캐시나 임시 파일이 많이 생길 수 있습니다. 먼저 보드의 공간을 정리할 수 있습니다.**

**먼저, 명령을 사용하여 디스크 공간 사용량을 확인하세요.**

```
du -sh /*
```

**시스템에서 생성된 임시 파일 및 캐시 정리**

```
sudo rm -rf /tmp/*
sudo rm -rf /var/tmp/*
sudo rm -rf /var/cache/
```

**이 단계에서 펌웨어 크기에 대한 요구 사항이 없으면 무시할 수도 있습니다.**

<span id="doc-section-2" className="armsom-section-anchor" />

## 1.2 Ubuntu 호스트에서의 작업 {#12-operation-on-ubuntu-host}

### 1.2.1 SSH rsync 설치 {#121-install-ssh-rsync}

```
sudo apt-get install ssh
sudo apt-get install rsync
```

### 1.2.2 개발 보드 파일 동기화 {#122-synchronize-development-board-files}

**Ubuntu 호스트와 개발 보드 간의 통신을 보장하기 위해 개발 보드에 ping을 실행합니다.** **다음으로, 내보낸 개발 보드 파일 시스템을 저장할 디렉터리를 Ubuntu 호스트에 생성합니다.**

```
lhd@lhd:~/3576_rootfs_test$ mkdir rootfs
```

**RK3576 개발 보드의 파일 시스템을 동기화하려면 다음 명령을 사용하십시오.**

```
sudo rsync -avx root@192.168.100.123:/ rootfs
```

**그 중에는:**

* **루트는 개발 보드의 사용자 이름입니다.**
* **192.168.100.123는 개발 보드의 IP 주소로, 보드의 실제 상황에 따라 달라집니다.**
* **/: 루트 디렉터리는 개발 보드의 루트 디렉터리입니다.**
* **rootfs： Ubuntu 호스트에 생성된 rootfs 폴더의 경로입니다.**

**이 단계를 수행하려면 SSH 로그인을 위해 루트 사용자를 구성하는 방법에 대해 앞서 언급한 대로 루트 사용자가 필요합니다.**

**동기화 과정은 다소 시간이 걸리며, 명령을 실행한 후 개발보드의 파일 시스템을 Ubuntu 호스트에 동기화할 수 있습니다.**

### 1.2.3 이미지 파일 만들기 {#123-create-an-image-file}

**먼저 dd 명령을 사용하여 빈 이미지 파일을 만듭니다.**

```
lhd@armsom:~/3576_rootfs_test$ dd if=/dev/zero of=rk3576_rootfs.img  bs=1M count=7168
```

**어디에:**

* **/dev/zero: 내용이 0인 지정된 크기의 파일을 생성하는 데 사용되는 특수 장치 파일**
* **rk3576\_rootfs.img：생성할 이미지 파일**
* **bs=1M ：각 블록은 1M 데이터를 읽고 씁니다.**
* **count=4096：각 블록은 1M 데이터를 읽고 씁니다.**

**여기서 카운트의 실제 크기는 개발 보드의 시스템 크기에 따라 조정될 수 있습니다.**

### 1.2.4 이미지 파일 형식 지정 {#124-format-image-file}

**다음 명령을 사용하여 이미지 파일의 형식을 지정하고 Linux 루트 볼륨 레이블을 추가합니다.**

```
sudo mkfs.ext4 -F -L linuxroot rk3576_rootfs.img
```

**이 명령은 다음에 ext4 파일 시스템을 생성합니다. `rk3576_rootfs.img` 데이터를 저장하거나 디스크 이미지 파일로 사용할 수 있는 파일입니다.**

### 1.2.5 이미지 파일을 입력하세요 {#125-fill-in-image-file}

**루트 파일 이미지를 마운트하고 수정된 파일 시스템을 여기에 복사합니다. 작업을 완료하려면 다음 명령을 사용하십시오.：**

```
mkdir rk3576_rootfs_mount
sudo mount rk3576_rootfs.img rk3576_rootfs_mount
sudo cp -rfp rootfs/* rk3576_rootfs_mount
```

**이전 명령을 실행한 후 이미지를 제거해야 합니다.**

```
sudo umount rk3576_mork3576_rootfs_mountunt
```

### 1.2.6 이미지 파일 단순화 {#126-simplify-image-files}


**이미지 파일의 무결성을 확인하고 파일 크기를 줄이세요**

```
lhd@armsom:~/3576_rootfs_test$ sudo e2fsck -p -f rk3576_rootfs.img
linuxroot: 97295/655360 files (0.1% non-contiguous), 1442978/2621440 blocks
lhd@armsom:~/3576_rootfs_test$ sudo resize2fs -M rk3576_rootfs.img
resize2fs 1.46.5 (30-Dec-2021)
Resizing the filesystem on rk3576_rootfs.img to 1556652 (4k) blocks.
The filesystem on rk3576_rootfs.img is now 1556652 (4k) blocks long.
```

**따라서 완전한 원본 개발 보드가 포함된 시스템 이미지를 얻었습니다.**

<span id="doc-section-3" className="armsom-section-anchor" />

## 1.3 펌웨어 배포 {#13-deploy-firmware}

**펌웨어를 얻은 후에는 이를 테스트하고 펌웨어를 배포하여 테스트를 위해 루트 파일 시스템 이미지를 개발 보드에 다시 구워야 합니다.** 
![rkdevtool](/img/rkdevtool.png)

<div className="armsom-image-caption">rkdevtool</div>


**1.배포된 애플리케이션 없이 개발 보드용 펌웨어 굽기**

**2.개발 보드의 전원을 켜고 로더 모드로 전환합니다. Rockchip RKDevToolv3.28 굽기 도구를 사용하여 rootfs 파티션을 선택하고 장치 파티션 테이블을 클릭하여 파티션 위치를 확인한 후 마지막으로 위 그림과 같이 펌웨어를 선택합니다.**

**3.시스템에 들어가서 이전에 배포한 파일이 있는지 확인하세요.**

<span id="doc-section-4" className="armsom-section-anchor" />

## 2. Armbian 시스템 백업 {#2-armbian-system-backup}

다음을 사용하는 것이 좋습니다. `armbian-config` SD 카드에 백업하는 도구입니다. [Armbian-구성 백업](/ko/getting-start/armbian-config#103-example-usage)

백업 이미지를 생성하려면 아래 스크립트를 따르십시오.：


<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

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


SD 카드 파티션에 굽기:

`sudo dd if=./sdcard.img of=/dev/mmcblk1 bs=4M status=progress conv=sync`
