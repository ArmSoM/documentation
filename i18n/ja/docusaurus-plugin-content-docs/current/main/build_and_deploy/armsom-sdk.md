---
title: "armsom-sdk ユーザーマニュアル"
description: "このガイドでは、ArmSoM 汎用 Linux SDK を使って、RK3528、RK3572、RK3576 および RK3588/RK3588S シリーズの開発ボード向けにシステムイメージをビルドする方法を説明します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM SDK", RK3528, RK3572, RK3576, RK3588, RK3588S, RK3506J, Forge1, CM1]
image: /img/armsom-social-card.png
sidebar_label: "armsom-sdk ユーザーマニュアル"
slug: /build-system-image/armsom-sdk
sidebar_position: 1
---

# armsom-sdk ユーザーマニュアル

このガイドでは、ArmSoM 汎用 Linux SDK を使って、**RK3528、RK3572、RK3576 および RK3588/RK3588S** シリーズの開発ボード向けにシステムイメージをビルドする方法を説明します。

:::info Forge1 / CM1 (RK3506)

Forge1 は RK3506J を搭載しています。Forge1 と CM1 では、依存パッケージのインストールからソースコードの取得、ビルドまで、[RK3506 SDK ガイド](https://github.com/ArmSoM/rk3506-rkr4.2-sdk#readme)に従ってください。このページの以降の手順は不要です。

microSD 用イメージを作成するには `./build.sh lunch` を実行し、Forge1 では `armsom_forge1_sd_defconfig`、CM1 では `armsom_cm1_sd_defconfig` の横に表示された番号を入力します。

:::

# 2。 SDK開発環境のセットアップ {#2-sdk-development-environment-setup}
開発環境の説明は以下の通りです。
ArmSom-SDK は、Ubuntu システムに基づいて開発およびテストされています。開発プロセスでは、Ubuntu 22.04 が主に使用されます。 Ubuntu 20.04 または Ubuntu 22.04 を使用することをお勧めします。
PC システムのデフォルトは Windows 11 で、Rockchip のフラッシュ ツールを使用する場合は Windows システムが必要です。
推奨ハードウェア構成: 64 ビット システム、80GB より大きいハードディスク容量。複数のビルドを実行する場合、より大きなハードディスク容量が必要になります。

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 SDK に依存するソフトウェア パッケージをインストールする</a><a href="#doc-section-2">2.2 リポジトリをインストールする</a><a href="#doc-section-3">2.3 Git 構成</a><a href="#doc-section-4">2.4 Python に切り替える 3</a><a href="#doc-section-5">4.1 リポジトリを使用して SDK 全体を更新する</a><a href="#doc-section-6">4.2 Git を使用して個々のソース コード リポジトリを更新する</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 SDK に依存するソフトウェア パッケージをインストールする {#21-install-sdk-dependent-software-packages}
SDKビルドに必要なソフトウェアパッケージをインストールします。次のコンテンツ全体をインストール用の端末にコピーします。
インデックスを更新する前に、システム クロックとリポジトリを確認してください。 [APTパッケージのソースリストを更新する](/ja/getting-start/apt-update#fresh-image-apt).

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

## 2.2 リポジトリをインストールする {#22-install-repo}
ArmSom-SDK は、リポジトリを使用してプロジェクト ソフトウェア リポジトリをダウンロードおよび管理します。
```
mkdir ~/bin
curl https://storage.googleapis.com/git-repo-downloads/repo > ~/bin/repo
chmod a+x ~/bin/repo
echo PATH=~/bin:$PATH >> ~/.bashrc
source ~/.bashrc
```
上記のコマンドを実行した後、次のことを確認します。 `repo -v` は正常にインストールされ、正常に実行されます。

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 Git 構成 {#23-git-configuration}
独自の git 情報を設定して、後続のステップでコードが正常にプルされるようにします。コードを送信する必要がない場合は、任意のユーザー名とメール アドレスを設定できます。
```
git config --global user.name "your name"
git config --global user.email "your mail"
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 Python に切り替える 3 {#24-switch-to-python-3}
返されたバージョン番号が Python3 の場合、それ以上 Python バージョンを切り替える必要はありません。 Python2 バージョンの場合、または Python が見つからない場合は、次の方法で切り替えることができます。
```
#Check which Python versions are installed in the current system
ls /usr/bin/python*

#Link python to python3
sudo ln -sf /usr/bin/python3 /usr/bin/python

#Re-check default Python version
python -V
```

# 3。 SDKソースコードの取得 {#3-sdk-source-code-acquisition}
ArmSom-SDK コードは、バージョン管理のために複数の git リポジトリに分割されています。リポジトリ ツールは、これらの Git リポジトリ上で統合されたダウンロード、コミット、ブランチ切り替え、およびその他の操作に使用できます。

次のコマンドを実行して、現在のユーザーのホーム ディレクトリに armsom-sdk という名前のディレクトリを作成します。このディレクトリは、SDK ソース コードを保存するために使用されます。
```
mkdir ~/armsom-sdk
cd armsom-sdk
repo init -u https://github.com/ArmSoM/manifests.git -b linux -m armsom_linux_generic.xml
.repo/repo/repo sync -c -j4
```
![python](/img/advanced_manual/armsom-build/python.png)

<div className="armsom-image-caption">パイソン</div>


:::tip

ubuntu24.04 リポジトリでは、大きなファイルを管理するために git-lfs が有効になりました。完全なコードを取得するには、次を実行する必要があります。 `git lfs pull`
:::

# 4。 SDKのアップデート {#4-sdk-updates}
ArmSom-SDK を継続的に更新し、変更されたコンテンツをリアルタイムで GitHub に同期します。私たちは、すべての開発愛好家がオープンソース コードを共同で管理および保守することを歓迎します。更新されたコンテンツをローカルで同期する必要がある場合は、リポジトリまたは git を使用してこれを実現できます。

<span id="doc-section-5" className="armsom-section-anchor" />

## 4.1 リポジトリを使用して SDK 全体を更新する {#41-update-entire-sdk-using-repo}
まず、.repo/manifests を更新します。これには、リポジトリ構成ファイルが含まれ、リポジトリのバージョン情報が記録されます。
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

## 4.2 Git を使用して個々のソース コード リポジトリを更新する {#42-update-individual-source-code-repositories-using-git}
SDK 全体ではなく、特定のリポジトリのみを更新したい場合があります。または、一部の SDK リポジトリをすでに変更している場合、リポジトリ同期の使用は失敗します。このような場合は、個々のリポジトリを更新する必要があります。
ここでは例として debian12 リポジトリを取り上げます。
```
# Enter debian12 directory
cd debain12

# Checkout to corresponding repository's default branch
git checkout lbc-develop-5.10

# Pull git repository
git pull
```

# 5。ファームウェアの自動ビルド {#5-automatic-firmware-build}
SDK の最上位フォルダーで次のコマンドを実行して、ターゲット ボードのメイン チップ モデルと SDK 構成ファイルを選択します。

次のコマンドを実行して、構成チップと構成ファイルを選択します。

`./build.sh chip`

構成ファイルを選択すると、ピンク色のプロンプト テキストが、現在の構成ファイルで使用されているカーネルのバージョンを示します。
![build](/img/advanced_manual/armsom-build/build.png)

<div className="armsom-image-caption">構築する</div>


U-Boot、カーネル、Rootfs をワンクリックでコンパイルし、update.img イメージにパッケージ化します。

`./build.sh`

構築されたイメージは次の場所に保存されます。 `rockdev/` ディレクトリ。

# 6。段階的なファームウェアのビルド {#6-step-by-step-firmware-build}
初めてファームウェアをコンパイルするときは、ワンクリック ファームウェア ビルドを実行する必要があります。ただし、ファームウェア開発中は、SDK の単一モジュール ビルド機能を利用して、パーティション化されたビルドを使用することをお勧めします。

## 6.1 SDK 構成ファイルの選択 {#61-select-sdk-configuration-file}
まず、SDK 構成ファイルを選択する必要があります。すでに自動コンパイルを実行している場合は、この手順を省略できます。ここでは、sige7 ボードの Debian システム XFCE デスクトップ イメージを例として取り上げます。
SDK 構成ファイルを選択します。  
`./build.sh armsom-sige7_rk3588_debian_xfce_linux6.1_defconfig`

## 6.2 U-Boot ビルド {#62-u-boot-build}
`./build.sh uboot`  
生成された U-Boot イメージは u-boot/uboot.img です。

## 6.3 カーネルビルド {#63-kernel-build}
ブート パーティションのカーネル イメージ: 最初にカーネル deb パッケージを生成し、次にカーネルをコンパイルして、生成された deb パッケージをブート パーティションにパックします。
カーネルの構築とパッケージ化を自動的に完了するには、次のコマンドを実行します。
`./build.sh kernel`  
生成されるカーネル イメージは kernel/extboot.img です。

## 6.4 rootfs ビルド {#64-rootfs-build}
SDK は主に Ubuntu、Debian をサポートしていますが、もちろん他のシステムもサポートされていますが、ここでは説明しません。
Ubuntu、Debian は、以前に SDK 構成ファイルを選択したときに指定されている、異なるデスクトップ バージョンをサポートしています。 
ビルドDebian:  
`./build.sh debian`  
Ubuntu を構築: 
`./build.sh ubuntu`  
システム イメージ名は、linaro-(SOC モデル)-(デスクトップ バージョン)-rootfs.img (linaro-rk3576-gnome-rootfs.img など) に変更されます。

## 6.5 画像のパッケージ {#65-image-packaging}
u-boot、カーネル、および Rootfs がすべてビルドされたら、ファームウェアをパッケージ化するために ./build.sh ファームウェアを実行する必要があります。これは主に、パーティション テーブル ファイルが存在するかどうか、各パーティションがパーティション テーブル構成に対応しているかどうかを確認し、構成ファイルに従ってすべてのファイルを Rockdev/ にコピーまたはリンクします。
ファームウェアのパッケージ化: 
`./build.sh firmware`  
update.imgを生成: 
`./build.sh updateimg`

# 7。カーネルのカスタマイズ {#7-customizing-the-kernel}
当社が提供するカーネルはすでにほとんどの機能をサポートしていますが、カスタマイズされた機能が必要な場合は、直接使用できない場合があるため、カーネルを自分で設定する必要があります。
sige7 ボード上の rtc チップ hym8563 を例として、ドライバーの追加方法とデバイス ツリーの構成方法を説明します。

## 7.1 カーネル構成の変更 {#71-modifying-kernel-configuration}
Linux カーネル構成システムは 3 つの部分で構成されます。
- Makefile: Linux カーネル ソース コードの最上位ディレクトリおよびさまざまなサブディレクトリに配布され、Linux カーネルのコンパイル ルールを定義します。

- 構成ファイル: ユーザーに構成オプションを提供します。たとえば、Kconfig ファイルは構成項目を定義します。コンパイル中に、arch/arm64/configs/armsom_linux_rk3588_defconfig ファイルを使用して、これらの構成項目に値が割り当てられます。

- 構成ツール: 構成コマンド・インタープリターと構成ユーザー・インターフェースが含まれます (Linux は、キャラクター・インターフェース、Ncurses グラフィカル・インターフェース、および X Window System グラフィカル・インターフェースに基づいたユーザー構成インターフェースを提供し、それぞれ make config、make menuconfig、および make xconfig に対応します)。

構成ファイルをカスタマイズするには、ボード上の device/rockchip/rk3588/ にある対応するファイル内の RK_KERNEL_DEFCONFIG の定義を変更できます。
```
#Execute the command
make menuconfig KCONFIG_CONFIG=arch/arm64/configs/armsom_linux_rk3588_defconfig ARCH=arm64
```
![11](/img/advanced_manual/armsom-build/11.png)

<div className="armsom-image-caption">11</div>

ボード用に hym8563 ドライバーを構成することを選択します。英語入力モードで「/」を押すと検索できます。 「8563」と入力して構成オプションを見つけます。
![12](/img/advanced_manual/armsom-build/12.png)

<div className="armsom-image-caption">12</div>

「1」を押して対応するオプションに直接ジャンプし、スペースバーを押してコンテンツを選択します。

変更後、右下の「保存」を選択します。注: 元のパスに保存しないでください。代わりに、.config に保存します。次に、次のコマンドを使用して defconfig ファイルを保存し、元の構成ファイルを上書きします。
![13](/img/advanced_manual/armsom-build/13.png)

<div className="armsom-image-caption">13</div>

```
#Save the defconfig file
make savedefconfig ARCH=arm64

#Overwrite the original configuration file
cp defconfig arch/arm64/configs/armsom_linux_rk3588_defconfig
```
ドライバー名がわかっている場合は、armsom_linux_rk3588_defconfig ファイルに直接追加または変更することもできます。

## 7.2 デバイスツリーファイル {#72-device-tree-files}
sige シリーズのボードでは、各ボードに独自のメイン デバイス ツリーがあり、/boot/dtb にあります。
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
ボードが使用するメインのデバイスツリーは /boot/rk-kernel.dtb. で指定されます。rk-kernel.dtb は dtb/rk3588-armsom-sige7.dtb を指すシンボリックリンクです。そのため、システムはこのデバイスツリーを使用して起動します。
デバイスツリーを切り替える場合：
```
#Navigate to the /boot directory
cd /boot

#Switch to boot with the rk3588-***.dtb device tree
ln -sf dtb/rk3588-***.dtb rk-kernel.dtb
```

## 7.3 設定ファイル {#73-configuration-files}
/boot/uEnv にある構成ファイルでは、デバイス ツリー オーバーレイの有効化/無効化、カーネル ブート パラメータ、およびブートするカーネルを構成できます。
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
構成ファイルには、カーネルのバージョン、デバイス ツリー オーバーレイ、ブート パラメーターなどの情報が含まれています。

## 7.4 デバイスツリーオーバーレイ {#74-device-tree-overlays}
デバイス ツリー オーバーレイは /boot/dtb/overlay にあります。
```
root@armsom:/boot# ls /boot/dtb/overlay
rk3588-armsom-can1-m0.dtbo
rk3588-armsom-can1-m1.dtbo
......
```
現在、ボードの 40 ピン ヘッダー、カメラ、および画面の構成のみが含まれています。 SDK の Arch/arm64/boot/dts/rockchip/overlay にある他のデバイス ツリーを参照して、必要な機能を追加できます。

最新版の ArmSoM SDK で作成した Debian 12 と Ubuntu 22.04 のイメージでは、[`sudo armsom-overlay`](/advanced-manual/overlay#menu-config) を実行します。ボードが対応するオーバーレイの中から必要なものを選択し、設定を保存して再起動します。

次の SiGE7 の例のように、`/boot/uEnv/uEnv.txt` を手動で編集することもできます。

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

この例では、40 ピンヘッダー、カメラ、ディスプレイのオーバーレイがコメントアウトされています。該当する `dtoverlay=` 行の先頭の `#` を削除すると有効になり、`#` を戻すと無効になります。ファイルを保存して再起動します。

## 7.5 カーネルを更新しています {#75-updating-the-kernel}
カーネル ドライバーまたはデバイス ツリーを変更した後、SDK からコンパイルされた deb パッケージをインストールできます。
実行後 `./build.sh kernel`, 現在のディレクトリに 4 つのインストール パッケージが生成されます。
```
lhd@armsom:~/customized_project/armsom-sdk$ ls *.deb
linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  linux-image-6.1.118-rk3588-dbg_6.1.118-rk3588-203_arm64.deb
linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb    linux-libc-dev_6.1.118-rk3588-203_arm64.deb
```
- linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb                         
このパッケージにはカーネルのソースコードが含まれます。インストール後、ソースコードは /usr/src/linux-headers-6.1.118-rk3588. にコピーされます。
- linux-image-6.1.118-rk3588-dbg_6.1.118-rk3588-203_arm64.deb                               
このパッケージには、デバッグに必要なカーネルとドライバーが含まれており、主にシステムでエラーやクラッシュが発生した場合のデバッグに使用されます (オプションのインストール)。
- linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb                                   
このパッケージには、カーネル、ドライバー、デバイス ツリー関連ファイル、および更新スクリプトが含まれています。
- linux-libc-dev_6.1.118-rk3588-203_arm64.deb                                       
このパッケージには、libc (オプションのインストール) 用のいくつかのヘッダー ファイルが含まれています。

アップグレードには合計 4 つのパッケージがありますが、インストールする必要があるのは 2 つだけです。                
1.linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  
2.linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  

これら 2 つのアップグレード パッケージを ADB または SSH 経由で開発ボードのファイル システム内の任意のディレクトリに転送し、次のコマンドを実行してインストールします。
```
armsom@armsom:~$ sudo dpkg -i linux-*.deb
```
インストール後、再起動します。
