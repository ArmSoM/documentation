---
title: "armsom-sdk 사용 설명서"
description: "이 가이드에서는 ArmSoM 범용 Linux SDK를 사용하여 RK3528, RK3572, RK3576 및 RK3588/RK3588S 시리즈 개발 보드용 시스템 이미지를 빌드하는 방법을 설명합니다."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM SDK", RK3528, RK3572, RK3576, RK3588, RK3588S, RK3506J, Forge1, CM1]
image: /img/armsom-social-card.png
sidebar_label: "armsom-sdk 사용 설명서"
slug: /build-system-image/armsom-sdk
sidebar_position: 1
---

# armsom-sdk 사용 설명서

이 가이드에서는 ArmSoM 범용 Linux SDK를 사용하여 **RK3528, RK3572, RK3576 및 RK3588/RK3588S** 시리즈 개발 보드용 시스템 이미지를 빌드하는 방법을 설명합니다.

:::info Forge1 / CM1 (RK3506)

Forge1은 RK3506J를 사용합니다. Forge1과 CM1의 경우 [RK3506 SDK 가이드](https://github.com/ArmSoM/rk3506-rkr4.2-sdk#readme)에 따라 의존 패키지를 설치하고 소스 코드를 받아 빌드하세요. 이 페이지의 나머지 단계는 건너뛰세요.

microSD 이미지를 만들려면 `./build.sh lunch`를 실행하세요. Forge1은 `armsom_forge1_sd_defconfig`, CM1은 `armsom_cm1_sd_defconfig` 옆에 표시된 번호를 입력하세요.

:::

# 2. SDK 개발 환경 설정 {#2-sdk-development-environment-setup}
개발 환경 설명은 다음과 같습니다.
ArmSom-SDK는 Ubuntu 시스템을 기반으로 개발 및 테스트되었습니다. 개발 과정에서는 Ubuntu 22.04를 주로 사용합니다. 사용자는 Ubuntu 20.04 또는 Ubuntu 22.04를 사용하는 것이 좋습니다.
PC 시스템은 Windows 11가 기본으로 설정되어 있으며, Rockchip의 플래싱 툴을 사용할 경우에는 Windows 시스템이 필요합니다.
권장 하드웨어 구성: 64비트 시스템, 80GB보다 큰 하드 디스크 공간. 여러 빌드를 수행하는 경우 더 큰 하드 디스크 공간이 필요합니다.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 SDK 종속 소프트웨어 패키지 설치</a><a href="#doc-section-2">2.2 저장소 설치</a><a href="#doc-section-3">2.3 Git 구성</a><a href="#doc-section-4">2.4 Python으로 전환 3</a><a href="#doc-section-5">4.1 repo를 사용하여 전체 SDK 업데이트</a><a href="#doc-section-6">4.2 Git을 사용하여 개별 소스 코드 저장소 업데이트</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 SDK 종속 소프트웨어 패키지 설치 {#21-install-sdk-dependent-software-packages}
SDK 빌드에 필요한 소프트웨어 패키지를 설치합니다. 설치를 위해 다음 내용을 터미널에 완전히 복사합니다.
인덱스를 새로 고치기 전에 시스템 시계와 저장소를 확인하세요. [APT 패키지 소스 목록 업데이트](/ko/getting-start/apt-update#fresh-image-apt).

```
sudo apt-get update && sudo apt-get install git ssh make gcc libssl-dev \
liblz4-tool expect expect-dev g++ patchelf chrpath gawk texinfo chrpath \
diffstat binfmt-support qemu-user-static live-build bison flex fakeroot \
cmake gcc-multilib g++-multilib unzip device-tree-compiler ncurses-dev \
libgucharmap-2-90-dev bzip2 expat gpgv2 cpp-aarch64-linux-gnu libgmp-dev \
libmpc-dev bc python-is-python3 python3-pip python2 u-boot-tools curl \
python3-pyelftools dpkg-dev
```

<span id="doc-section-2" className="armsom-section-anchor" />

## 2.2 저장소 설치 {#22-install-repo}
ArmSom-SDK는 repo를 사용하여 프로젝트 소프트웨어 저장소를 다운로드하고 관리합니다.
```
mkdir ~/bin
curl https://storage.googleapis.com/git-repo-downloads/repo > ~/bin/repo
chmod a+x ~/bin/repo
echo PATH=~/bin:$PATH >> ~/.bashrc
source ~/.bashrc
```
위의 명령을 실행한 후 다음을 확인합니다. `repo -v` 성공적으로 설치되어 정상적으로 실행됩니다.

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 Git 구성 {#23-git-configuration}
후속 단계에서 정상적인 코드 풀링을 보장하기 위해 자신만의 Git 정보를 설정하세요. 코드를 제출할 필요가 없으면 사용자 이름과 이메일 주소를 설정할 수 있습니다.
```
git config --global user.name "your name"
git config --global user.email "your mail"
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 Python으로 전환 3 {#24-switch-to-python-3}
반환된 버전 번호가 Python3인 경우 Python 버전 전환이 더 이상 필요하지 않습니다. Python2 버전이거나 Python을 찾을 수 없는 경우 다음 방법을 사용하여 전환할 수 있습니다.
```
#Check which Python versions are installed in the current system
ls /usr/bin/python*

#Link python to python3
sudo ln -sf /usr/bin/python3 /usr/bin/python

#Re-check default Python version
python -V
```

# 3. SDK 소스코드 취득 {#3-sdk-source-code-acquisition}
ArmSom-SDK 코드는 버전 관리를 위해 여러 개의 git 저장소로 나누어져 있습니다. repo 도구는 이러한 git 리포지토리에 대한 통합 다운로드, 커밋, 분기 전환 및 기타 작업에 사용할 수 있습니다.

다음 명령을 실행하여 현재 사용자의 홈 디렉터리에 SDK 소스 코드를 저장하는 데 사용될 armsom-sdk라는 디렉터리를 생성합니다.
```
mkdir ~/armsom-sdk
cd armsom-sdk
repo init -u https://github.com/ArmSoM/manifests.git -b linux -m armsom_linux_generic.xml
.repo/repo/repo sync -c -j4
```
![python](/img/advanced_manual/armsom-build/python.png)

<div className="armsom-image-caption">파이썬</div>


:::tip

ubuntu24.04 저장소에서는 대용량 파일 관리를 위해 git-lfs를 활성화했습니다. 다음을 실행해야만 전체 코드를 가져올 수 있습니다. `git lfs pull`
:::

# 4. SDK 업데이트 {#4-sdk-updates}
ArmSom-SDK를 지속적으로 업데이트하고 수정된 콘텐츠를 GitHub에 실시간으로 동기화합니다. 우리는 모든 개발 애호가들이 오픈 소스 코드를 공동으로 관리하고 유지하는 것을 환영합니다. 업데이트된 콘텐츠를 로컬에서 동기화해야 하는 경우 repo 또는 git을 사용하여 이를 달성할 수 있습니다.

<span id="doc-section-5" className="armsom-section-anchor" />

## 4.1 repo를 사용하여 전체 SDK 업데이트 {#41-update-entire-sdk-using-repo}
먼저 repo 구성 파일이 포함되어 있고 리포지토리 버전 정보를 기록하는 .repo/manifests를 업데이트합니다.
```
# Enter .repo/manifests directory
cd .repo/manifests

# Switch branch to Linux
git checkout linux

# Pull latest manifests
git pull

#Enter SDK top-level folder
cd ~/armsom-sdk

# Synchronize remote repositories
.repo/repo/repo sync -c
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 4.2 Git을 사용하여 개별 소스 코드 저장소 업데이트 {#42-update-individual-source-code-repositories-using-git}
전체 SDK가 아닌 특정 저장소만 업데이트하려는 경우도 있습니다. 또는 일부 SDK 리포지토리를 이미 수정한 경우 리포지토리 동기화 사용이 실패합니다. 이러한 경우 개별 리포지토리를 업데이트해야 합니다.
여기 debian12 저장소를 예로 들어보겠습니다:
```
# Enter debian12 directory
cd debain12

# Checkout to corresponding repository's default branch
git checkout lbc-develop-5.10

# Pull git repository
git pull
```

# 5. 자동 펌웨어 빌드 {#5-automatic-firmware-build}
SDK 최상위 폴더에서 다음 명령을 실행하여 타겟 보드의 메인 칩 모델과 SDK 구성 파일을 선택합니다.

다음 명령을 실행하여 구성 칩과 구성 파일을 선택합니다.

`./build.sh chip`

구성 파일을 선택한 후 분홍색 프롬프트 텍스트는 현재 구성 파일에서 사용되는 커널 버전을 나타냅니다.
![build](/img/advanced_manual/armsom-build/build.png)

<div className="armsom-image-caption">빌드</div>


U-Boot, 커널, Rootfs를 원클릭으로 컴파일하고 update.img 이미지로 패키징:

`./build.sh`

빌드된 이미지는 다음 위치에 저장됩니다. `rockdev/` 디렉토리.

# 6. 단계별 펌웨어 구축 {#6-step-by-step-firmware-build}
처음으로 펌웨어를 컴파일하는 경우 원클릭 펌웨어 빌드를 실행해야 합니다. 그러나 펌웨어 개발 중에는 SDK의 단일 모듈 빌드 기능을 활용하여 분할된 빌드를 사용하는 것이 좋습니다.

## 6.1 SDK 구성 파일 선택 {#61-select-sdk-configuration-file}
먼저 SDK 구성 파일을 선택해야 합니다. 이미 자동 컴파일을 수행한 경우 이 단계를 건너뛸 수 있습니다. 다음은 sige7 보드의 Debian 시스템 XFCE 데스크탑 이미지를 예로 들어 보겠습니다.
SDK 구성 파일을 선택합니다.  
`./build.sh armsom-sige7_rk3588_debian_xfce_linux6.1_defconfig`

## 6.2 U-Boot 빌드 {#62-u-boot-build}
`./build.sh uboot`  
생성된 U-Boot 이미지는 u-boot/uboot.img입니다.

## 6.3 커널 빌드 {#63-kernel-build}
부팅 파티션 커널 이미지: 먼저 커널 deb 패키지를 생성한 다음 커널을 컴파일하고 생성된 deb 패키지를 부팅 파티션에 압축합니다.
커널 빌드 및 패키징을 자동으로 완료하려면 다음 명령을 실행하십시오.
`./build.sh kernel`  
생성된 커널 이미지는 kernel/extboot.img입니다.

## 6.4 rootfs 빌드 {#64-rootfs-build}
SDK는 주로 Ubuntu, Debian을 지원합니다. 물론 다른 시스템도 지원되지만 여기서는 설명하지 않습니다.
Ubuntu, Debian는 이전에 SDK 구성 파일을 선택할 때 지정한 다양한 데스크톱 버전을 지원합니다. 
빌드 Debian:  
`./build.sh debian`  
빌드 Ubuntu: 
`./build.sh ubuntu`  
시스템 이미지 이름이 linaro-(SOC 모델)-(데스크톱 버전)-rootfs.img(예: linaro-rk3576-gnome-rootfs.img)로 변경되었습니다.

## 6.5 이미지 패키징 {#65-image-packaging}
u-boot, kernel, Rootfs가 모두 빌드되면 펌웨어 패키징을 위해 ./build.sh 펌웨어를 실행해야 합니다. 주로 파티션 테이블 파일이 존재하는지, 각 파티션이 파티션 테이블 구성에 해당하는지 확인하고, 구성 파일에 따라 모든 파일을 rockdev/에 복사하거나 링크합니다.
펌웨어 패키징: 
`./build.sh firmware`  
update.img 생성: 
`./build.sh updateimg`

# 7. 커널 사용자 정의 {#7-customizing-the-kernel}
우리가 제공하는 커널은 이미 대부분의 기능을 지원하지만, 맞춤형 기능이 필요한 사용자의 경우 직접 사용하지 못할 수 있으므로 커널을 직접 구성해야 합니다.
드라이버를 추가하고 장치 트리를 구성하는 방법을 설명하기 위해 sige7 보드의 rtc 칩 hym8563을 예로 들어 보겠습니다.

## 7.1 커널 구성 수정 {#71-modifying-kernel-configuration}
Linux 커널 구성 시스템은 세 부분으로 구성됩니다.
- Makefile: Linux 커널 소스 코드의 최상위 디렉토리와 다양한 하위 디렉토리에 배포되며, Linux 커널에 대한 컴파일 규칙을 정의합니다.

- 구성 파일: 사용자에게 구성 옵션을 제공합니다. 예를 들어 Kconfig 파일은 구성 항목을 정의합니다. 컴파일하는 동안 arch/arm64/configs/armsom_linux_rk3588_defconfig 파일은 이러한 구성 항목에 값을 할당하는 데 사용됩니다.

- 구성 도구: 구성 명령 해석기 및 구성 사용자 인터페이스를 포함합니다(Linux는 각각 make config, make menuconfig 및 make xconfig에 해당하는 문자 인터페이스, Ncurses 그래픽 인터페이스 및 X Window System 그래픽 인터페이스를 기반으로 하는 사용자 구성 인터페이스를 제공합니다).

구성 파일을 사용자 정의하려면 보드의 device/rockchip/rk3588/에서 해당 파일의 RK_KERNEL_DEFCONFIG 정의를 수정하면 됩니다.
```
#Execute the command
make menuconfig KCONFIG_CONFIG=arch/arm64/configs/armsom_linux_rk3588_defconfig ARCH=arm64
```
![11](/img/advanced_manual/armsom-build/11.png)

<div className="armsom-image-caption">11</div>

우리는 보드에 대해 hym8563 드라이버를 구성하기로 선택했습니다. 영어 입력 모드에서 "/"를 누르면 검색이 가능합니다. 구성 옵션을 찾으려면 "8563"를 입력하세요.
![12](/img/advanced_manual/armsom-build/12.png)

<div className="armsom-image-caption">12</div>

"1"을 눌러 해당 옵션으로 바로 이동한 다음 스페이스바를 눌러 콘텐츠를 선택하세요.

수정 후 오른쪽 하단의 '저장'을 선택하세요. 참고: 원래 경로에 저장하지 마십시오. 대신 .config에 저장하세요. 그런 다음 다음 명령을 사용하여 defconfig 파일을 저장하고 원래 구성 파일을 덮어씁니다.
![13](/img/advanced_manual/armsom-build/13.png)

<div className="armsom-image-caption">13</div>

```
#Save the defconfig file
make savedefconfig ARCH=arm64

#Overwrite the original configuration file
cp defconfig arch/arm64/configs/armsom_linux_rk3588_defconfig
```
드라이버 이름을 알고 있다면 armsom_linux_rk3588_defconfig 파일에 직접 추가하거나 수정할 수도 있습니다.

## 7.2 장치 트리 파일 {#72-device-tree-files}
sige 시리즈 보드에서 각 보드에는 /boot/dtb에 위치한 자체 기본 장치 트리가 있습니다.
```
root@armsom:~# ls /boot/dtb/ -al
total 1708
drwxrwxr-x 3 root root   4096 Dec 23  2025 .
drwxr-xr-x 7 root root   4096 Aug 26 23:23 ..
drwxrwxr-x 2 root root   4096 Dec 23  2025 overlay
-rw-rw-r-- 1 root root 277578 Dec 23  2025 rk3576-armsom-cm5-io.dtb
-rw-rw-r-- 1 root root 280081 Dec 23  2025 rk3576-armsom-sige5.dtb
-rw-rw-r-- 1 root root 295991 Dec 23  2025 rk3576-evb1-v10-linux.dtb
-rw-rw-r-- 1 root root 278216 Dec 23  2025 rk3588-armsom-aim7-io.dtb
-rw-rw-r-- 1 root root 285123 Dec 23  2025 rk3588-armsom-sige7.dtb
-rw-rw-r-- 1 root root 286305 Dec 23  2025 rk3588-armsom-w3.dtb
```
보드가 사용하는 기본 장치 트리는 /boot/rk-kernel.dtb.에서 지정합니다. rk-kernel.dtb는 dtb/rk3588-armsom-sige7.dtb를 가리키는 심볼릭 링크입니다. 따라서 시스템은 이 장치 트리로 부팅됩니다.
장치 트리를 변경하려면:
```
#Navigate to the /boot directory
cd /boot

#Switch to boot with the rk3588-***.dtb device tree
ln -sf dtb/rk3588-***.dtb rk-kernel.dtb
```

## 7.3 구성 파일 {#73-configuration-files}
/boot/uEnv 아래의 구성 파일은 장치 트리 오버레이 활성화/비활성화, 커널 부팅 매개변수 및 부팅할 커널을 구성할 수 있습니다.
```
root@armsom:/boot# ls /boot/uEnv/ -la
total 24
drwxrwxr-x 2 root root 4096 Aug 26  2025 .
drwxr-xr-x 7 root root 4096 Aug 26 23:23 ..
lrwxrwxrwx 1 root root   20 Aug 26  2025 uEnv.txt -> uEnvarmsom-sige7.txt
-rw-rw-r-- 1 root root  228 Dec 23  2025 uEnvArmsom.txt
-rw-rw-r-- 1 root root 1794 Dec 23  2025 uEnvarmsom-aim7-io.txt
-rw-rw-r-- 1 root root 2058 Dec 23  2025 uEnvarmsom-sige7.txt
-rw-rw-r-- 1 root root 1794 Dec 23  2025 uEnvarmsom-w3.txt
```
구성 파일에는 커널 버전, 장치 트리 오버레이 및 부팅 매개변수와 같은 정보가 포함되어 있습니다.

## 7.4 장치 트리 오버레이 {#74-device-tree-overlays}
장치 트리 오버레이는 /boot/dtb/overlay에 있습니다.
```
root@armsom:/boot# ls /boot/dtb/overlay
rk3588-armsom-can1-m0.dtbo
rk3588-armsom-can1-m1.dtbo
......
```
현재는 보드의 40핀 헤더, 카메라 및 화면에 대한 구성만 포함됩니다. SDK의 Arch/arm64/boot/dts/rockchip/overlay에 있는 다른 장치 트리를 참조하여 필요한 기능을 추가할 수 있습니다.

최신 ArmSoM SDK로 빌드한 Debian 12 및 Ubuntu 22.04 이미지에서 [`sudo armsom-overlay`](/advanced-manual/overlay#menu-config)를 실행합니다. 보드에서 지원하는 오버레이 중 필요한 항목을 선택하고 변경 사항을 저장한 후 재부팅합니다.

아래 SiGE7 예시처럼 `/boot/uEnv/uEnv.txt` 파일을 직접 편집할 수도 있습니다.

```
#Modify the configuration file for your board
sudo vi /boot/uEnv/uEnv.txt

#Below is the content of the sige7 configuration file
uname_r=6.1.118-rk3588
initrd=initrd-6.1
size=0x1000000
cmdline="earlyprintk console=ttyFIQ0 console=tty1 consoleblank=0 loglevel=7 rootwait rw rootfstype=ext4"

enable_uboot_overlays=1
#overlay_start

#40pin
#dtoverlay=/dtb/overlay/rk3588-armsom-can1-m0.dtbo
......
#dtoverlay=/dtb/overlay/rk3588-armsom-uart7-m2.dtbo


# Display
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-display-1200x1900-10.1hd-overlay.dtbo

# CAM0
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-armsom-camera-m1-ov13850-csi0-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-armsom-camera-m3-sc132gs-csi0-overlay.dtbo
# CAM1
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-armsom-camera-m1-ov13850-csi1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-armsom-camera-m3-sc132gs-csi1-overlay.dtbo

#overlay_end

```

이 예시에서는 40핀 헤더, 카메라, 디스플레이 오버레이가 주석 처리되어 있습니다. 해당 `dtoverlay=` 줄 맨 앞의 `#`을 삭제하면 오버레이가 활성화되고 다시 추가하면 비활성화됩니다. 파일을 저장한 후 재부팅합니다.

## 7.5 커널 업데이트 중 {#75-updating-the-kernel}
커널 드라이버나 장치 트리를 수정한 후 SDK에서 컴파일된 deb 패키지를 설치할 수 있습니다.
실행 후 `./build.sh kernel`을 실행하면 현재 디렉터리에 4개의 설치 패키지가 생성됩니다.
```
lhd@armsom:~/customized_project/armsom-sdk$ ls *.deb
linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  linux-image-6.1.118-rk3588-dbg_6.1.118-rk3588-203_arm64.deb
linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb    linux-libc-dev_6.1.118-rk3588-203_arm64.deb
```
- linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb                         
이 패키지에는 커널 소스 코드가 포함됩니다. 설치 후 커널 소스 코드는 /usr/src/linux-headers-6.1.118-rk3588.에 복사됩니다.
- linux-image-6.1.118-rk3588-dbg_6.1.118-rk3588-203_arm64.deb                               
이 패키지에는 디버깅에 필요한 커널과 드라이버가 포함되어 있으며, 주로 시스템에 오류나 충돌이 발생할 때 디버깅하는 데 사용됩니다(선택적 설치).
- linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb                                   
이 패키지에는 커널, 드라이버, 장치 트리 관련 파일 및 업데이트 스크립트가 포함되어 있습니다.
- linux-libc-dev_6.1.118-rk3588-203_arm64.deb                                       
이 패키지에는 libc용 헤더 파일이 포함되어 있습니다(선택적 설치).

업그레이드에는 총 4개의 패키지가 있지만 2개만 설치하면 됩니다.                
1.linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  
2.linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  

이 두 업그레이드 패키지를 ADB 또는 SSH를 통해 개발 보드 파일 시스템의 디렉터리로 전송한 후 다음 명령을 실행하여 설치합니다.
```
armsom@armsom:~$ sudo dpkg -i linux-*.deb
```
설치 후 재부팅하세요.
