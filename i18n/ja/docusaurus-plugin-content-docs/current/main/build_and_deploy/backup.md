---
description: "システム バックアップに関する公式 ArmSoM 技術文書。製品仕様、構成手順、使用上のガイダンス、および組み込み開発リファレンスを検索します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "System backup"]
image: /img/armsom-social-card.png
sidebar_label: "3。システムバックアップ"
sidebar_position: 3
slug: /build-system-image/backup
---

# 1。システムバックアップ {#1-system-backup}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">1.1 Debian システムバックアップ</a><a href="#doc-section-2">1.2 Ubuntu ホストでの操作</a><a href="#doc-section-3">1.3 ファームウェアの展開</a><a href="#doc-section-4">2。 Armbian システムバックアップ</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 1.1 Debian システムバックアップ {#11-debian-system-backup}

### 1.1.1 SSH rsync のインストール {#111-installing-ssh-rsync}
```
sudo apt-get install ssh
sudo apt-get install rsync
```

### 1.1.2 root ユーザーのパスワードを設定します {#112-set-root-user-password}

```
sudo passwd root

#If the current user is already the root user, they can run it directly
passwd
```

### 1.1.3 root ログインを設定する {#113-set-root-login}
**PermitRootLogin は sshd サービスの構成項目の 1 つで、root ユーザーが SSH 経由でシステムにログインできるかどうかを決定します。 PermitRootLogin には次の値があります。**

1. **yes:root ユーザーに SSH 経由でのログインを許可します**
2. **no:root ユーザーによる SSH 経由のログインを禁止します。**
3. **without-password:認証に公開キーを使用する root ユーザーのみが SSH 経由でログインを許可されます。**
4. **forced-commands-only:強制コマンド (scp など) によって認証された root ユーザーのみが SSH 経由でログインできます。**

SSH 設定ファイルを編集して、PermitRootLogin オプションの設定を確認します。 root ユーザーがログインを許可されていることを確認してください

```
vi /etc/ssh/sshd_config

The default is:
#PermitRootLogin prohibit-password
change to:
PermitRootLogin yes
```

**ファイルを保存した後、SSH サービスを再起動します。**

```
sudo systemctl restart sshd
```

### 1.1.4 余分なファイルをシステムから削除します {#114-clear-excess-files-from-the-system}

**開発ボードの環境を構築する際、キャッシュや一時ファイルが大量に残る場合があります。まずボード上のスペースをクリーンアップできます**

**まず、コマンドを使用してディスク領域の使用状況を表示します。**

```
du -sh /*
```

**システムによって生成された一時ファイルとキャッシュをクリーンアップします。**

```
sudo rm -rf /tmp/*
sudo rm -rf /var/tmp/*
sudo rm -rf /var/cache/
```

**このステップでファームウェアのサイズに関する要件がない場合は、無視することもできます。**

<span id="doc-section-2" className="armsom-section-anchor" />

## 1.2 Ubuntu ホストでの操作 {#12-operation-on-ubuntu-host}

### 1.2.1 SSH rsync をインストールする {#121-install-ssh-rsync}

```
sudo apt-get install ssh
sudo apt-get install rsync
```

### 1.2.2 開発ボードファイルを同期します {#122-synchronize-development-board-files}

**開発ボードに ping を実行して、Ubuntu ホストと開発ボード間の通信を確保します。** **次に、エクスポートされた開発ボード ファイル システムを保存するディレクトリを Ubuntu ホスト上に作成します。**

```
lhd@lhd:~/3576_rootfs_test$ mkdir rootfs
```

**次のコマンドを使用して、RK3576 開発ボード上のファイル システムを同期します。**

```
sudo rsync -avx root@192.168.100.123:/ rootfs
```

**その中には:**

* **root は開発ボードのユーザー名です。**
* **192.168.100.123 は開発ボードの IP アドレスで、ボードの実際の状況によって異なります。**
* **/：ルートディレクトリは開発ボードのルートディレクトリです**
* **rootfs：これは、Ubuntu ホスト上に作成された rootfs フォルダーへのパスです。**

**SSH ログイン用に root ユーザーを構成する方法について前述したように、この手順を実行するには root ユーザーが必要です。**

**同期プロセスには時間がかかりますが、コマンドの実行後、開発ボードのファイル システムを Ubuntu ホストと同期できます。**

### 1.2.3 画像ファイルを作成する {#123-create-an-image-file}

**まず、ddコマンドを使用して空のイメージファイルを作成します。**

```
lhd@armsom:~/3576_rootfs_test$ dd if=/dev/zero of=rk3576_rootfs.img  bs=1M count=7168
```

**場所:**

* **/dev/zero：内容がゼロの指定サイズのファイルを生成するために使用される特別なデバイス ファイル**
* **rk3576\_rootfs.img：作成する画像ファイル**
* **bs=1M ：各ブロックは1M 個のデータを読み書きします**
* **count=4096：各ブロックは1M 個のデータを読み書きします**

**ここでのカウントの実際のサイズは、開発ボードのシステム サイズに応じて調整できます。**

### 1.2.4 画像ファイルのフォーマット {#124-format-image-file}

**次のコマンドを使用してイメージ ファイルをフォーマットし、Linux ルート ボリューム ラベルを追加します**

```
sudo mkfs.ext4 -F -L linuxroot rk3576_rootfs.img
```

**このコマンドは、ext4 ファイルシステムを `rk3576_rootfs.img` ファイル。データの保存またはディスク イメージ ファイルとして使用できます。**

### 1.2.5 画像ファイルを入力してください {#125-fill-in-image-file}

**ルート ファイル イメージをマウントし、変更したファイル システムをそこにコピーします。次のコマンドを使用して操作を完了します。**

```
mkdir rk3576_rootfs_mount
sudo mount rk3576_rootfs.img rk3576_rootfs_mount
sudo cp -rfp rootfs/* rk3576_rootfs_mount
```

**前のコマンドを実行した後、イメージをアンインストールする必要があります**

```
sudo umount rk3576_mork3576_rootfs_mountunt
```

### 1.2.6 画像ファイルを簡素化する {#126-simplify-image-files}


**画像ファイルの整合性をチェックし、ファイルサイズを削減します。**

```
lhd@armsom:~/3576_rootfs_test$ sudo e2fsck -p -f rk3576_rootfs.img
linuxroot: 97295/655360 files (0.1% non-contiguous), 1442978/2621440 blocks
lhd@armsom:~/3576_rootfs_test$ sudo resize2fs -M rk3576_rootfs.img
resize2fs 1.46.5 (30-Dec-2021)
Resizing the filesystem on rk3576_rootfs.img to 1556652 (4k) blocks.
The filesystem on rk3576_rootfs.img is now 1556652 (4k) blocks long.
```

**このようにして、完全なオリジナル開発ボードを含むシステム イメージが取得されました。**

<span id="doc-section-3" className="armsom-section-anchor" />

## 1.3 ファームウェアの展開 {#13-deploy-firmware}

**ファームウェアを入手したら、それをテストし、ファームウェアを展開して、テストのためにルート ファイル システム イメージを開発ボードに再書き込みする必要があります。** 
![rkdevtool](/img/rkdevtool.png)

<div className="armsom-image-caption">rkdevtool</div>


**1.アプリケーションを展開せずに開発ボードのファームウェアを書き込む**

**2.開発ボードの電源を入れ、ローダー モードにします。 Rockchip RKDevToolv3.28 書き込みツールを使用し、rootfs パーティションを選択し、デバイス パーティション テーブルをクリックしてパーティションの場所を確認し、最後に上図に示すようにファームウェアを選択します。**

**3.システムに入って、以前にデプロイされたファイルが存在するかどうかを確認します**

<span id="doc-section-4" className="armsom-section-anchor" />

## 2。 Armbian システムバックアップ {#2-armbian-system-backup}

を使用することをお勧めします。 `armbian-config` SDカードにバックアップするツールです。 [Armbian-config バックアップ](/ja/getting-start/armbian-config#103-example-usage)

以下のスクリプトに従ってバックアップ イメージを生成します。


<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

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


SD カード パーティションに書き込む:

`sudo dd if=./sdcard.img of=/dev/mmcblk1 bs=4M status=progress conv=sync`
