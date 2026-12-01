---
description: "Официальная техническая документация ArmSoM по резервному копированию системы. Найдите спецификации продукта, этапы настройки, руководство по использованию и ссылки на встроенные разработки."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "System backup"]
image: /img/armsom-social-card.png
sidebar_label: "3. Резервное копирование системы"
sidebar_position: 3
slug: /build-system-image/backup
---

# 1. Резервное копирование системы {#1-system-backup}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">1.1 Debian резервная копия системы</a><a href="#doc-section-2">1.2 Операция на хосте Ubuntu</a><a href="#doc-section-3">1.3 Развернуть прошивку</a><a href="#doc-section-4">2. Armbian резервная копия системы</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 1.1 Debian резервная копия системы {#11-debian-system-backup}

### 1.1.1 Установка SSH rsync {#111-installing-ssh-rsync}
```
sudo apt-get install ssh
sudo apt-get install rsync
```

### 1.1.2 Установить пароль пользователя root. {#112-set-root-user-password}

```
sudo passwd root

#If the current user is already the root user, they can run it directly
passwd
```

### 1.1.3 Установить root-логин {#113-set-root-login}
**PermitRootLogin — это один из элементов конфигурации службы sshd, который определяет, разрешено ли пользователям root входить в систему через SSH. PermitRootLogin имеет следующие значения:**

1. **да: Разрешить пользователю root входить в систему через SSH**
2. **no: Запретить пользователю root вход в систему через SSH.**
3. **без пароля: только пользователи root, использующие открытые ключи для аутентификации, могут входить в систему через SSH.**
4. **только для принудительных команд: только пользователи root, прошедшие аутентификацию с помощью принудительных команд (например, scp), могут входить в систему через SSH.**

Отредактируйте файл конфигурации SSH, чтобы проверить настройку параметра PermitRootLogin. Убедитесь, что пользователям root разрешен вход в систему.

```
vi /etc/ssh/sshd_config

The default is:
#PermitRootLogin prohibit-password
change to:
PermitRootLogin yes
```

**После сохранения файла перезапустите службу SSH:**

```
sudo systemctl restart sshd
```

### 1.1.4 Удалить лишние файлы из системы. {#114-clear-excess-files-from-the-system}

**При настройке среды платы разработки может быть много остаточного кеша или временных файлов. Сначала можно очистить место на доске.**

**Во-первых, используйте команду для просмотра использования дискового пространства.**

```
du -sh /*
```

**Очистите временные файлы и кеш, сгенерированные системой.**

```
sudo rm -rf /tmp/*
sudo rm -rf /var/tmp/*
sudo rm -rf /var/cache/
```

**Если на этом этапе не требуется размер прошивки, его также можно игнорировать.**

<span id="doc-section-2" className="armsom-section-anchor" />

## 1.2 Операция на хосте Ubuntu {#12-operation-on-ubuntu-host}

### 1.2.1 Установите SSH rsync {#121-install-ssh-rsync}

```
sudo apt-get install ssh
sudo apt-get install rsync
```

### 1.2.2 Синхронизировать файлы платы разработки. {#122-synchronize-development-board-files}

**Пропингуйте плату разработки, чтобы обеспечить связь между хостом Ubuntu и платой разработки.** **Затем создайте каталог на хосте Ubuntu для хранения экспортированной файловой системы платы разработки.**

```
lhd@lhd:~/3576_rootfs_test$ mkdir rootfs
```

**Используйте следующую команду для синхронизации файловой системы на плате разработки RK3576.**

```
sudo rsync -avx root@192.168.100.123:/ rootfs
```

**Среди них:**

* **Root — это имя пользователя для платы разработки.**
* **192.168.100.123 — это IP-адрес платы разработки, который зависит от фактического состояния платы.**
* **/: Корневой каталог — это корневой каталог платы разработки.**
* **rootfs: это путь к папке rootfs, созданной на хосте Ubuntu.**

**Для выполнения этого шага требуется пользователь root, как упоминалось ранее о том, как настроить пользователя root для входа по SSH.**

**Процесс синхронизации занимает некоторое время, и после выполнения команды файловая система макетной платы может быть синхронизирована с хостом Ubuntu.**

### 1.2.3 Создать файл изображения. {#123-create-an-image-file}

**Сначала используйте команду dd, чтобы создать пустой файл изображения.**

```
lhd@armsom:~/3576_rootfs_test$ dd if=/dev/zero of=rk3576_rootfs.img  bs=1M count=7168
```

**Где:**

* **/dev/zero: специальный файл устройства, используемый для создания файла указанного размера с нулевым содержимым.**
* **rk3576\_rootfs.img: файл изображения, который необходимо создать.**
* **bs=1M ：Каждый блок считывает и записывает 1M данных.**
* **count=4096: Каждый блок считывает и записывает 1M данных.**

**Фактический размер счетчика здесь можно регулировать в соответствии с размером системы платы разработки.**

### 1.2.4 Форматировать файл изображения. {#124-format-image-file}

**Отформатируйте файл образа с помощью следующей команды и добавьте метку корневого тома Linux.**

```
sudo mkfs.ext4 -F -L linuxroot rk3576_rootfs.img
```

**Эта команда создает файловую систему ext4 на `rk3576_rootfs.img` файл, который можно использовать для хранения данных или в качестве файла образа диска.**

### 1.2.5 Заполните файл изображения. {#125-fill-in-image-file}

**Смонтируйте образ корневого файла и скопируйте в него измененную файловую систему. Используйте следующую команду для завершения операции:**

```
mkdir rk3576_rootfs_mount
sudo mount rk3576_rootfs.img rk3576_rootfs_mount
sudo cp -rfp rootfs/* rk3576_rootfs_mount
```

**После выполнения предыдущей команды необходимо удалить образ**

```
sudo umount rk3576_mork3576_rootfs_mountunt
```

### 1.2.6 Упрощение файлов изображений {#126-simplify-image-files}


**Проверьте целостность файла изображения и уменьшите размер файла.**

```
lhd@armsom:~/3576_rootfs_test$ sudo e2fsck -p -f rk3576_rootfs.img
linuxroot: 97295/655360 files (0.1% non-contiguous), 1442978/2621440 blocks
lhd@armsom:~/3576_rootfs_test$ sudo resize2fs -M rk3576_rootfs.img
resize2fs 1.46.5 (30-Dec-2021)
Resizing the filesystem on rk3576_rootfs.img to 1556652 (4k) blocks.
The filesystem on rk3576_rootfs.img is now 1556652 (4k) blocks long.
```

**Таким образом, получен образ системы, содержащий полную оригинальную макетную плату.**

<span id="doc-section-3" className="armsom-section-anchor" />

## 1.3 Развернуть прошивку {#13-deploy-firmware}

**После получения прошивки необходимо протестировать ее и развернуть прошивку для перезаписи образа корневой файловой системы на макетную плату для тестирования.** 
![rkdevtool](/img/rkdevtool.png)

<div className="armsom-image-caption">rkdevtool</div>


**1.Записать прошивку для макетных плат без развернутых приложений.**

**2. Включите плату разработки и переведите ее в режим загрузчика. Используйте инструмент записи Rockchip RKDevToolv3.28, выберите раздел rootfs, щелкните таблицу разделов устройства, чтобы подтвердить местоположение раздела, и, наконец, выберите прошивку, как показано на рисунке выше.**

**3.Войдите в систему, чтобы подтвердить, существуют ли ранее развернутые файлы.**

<span id="doc-section-4" className="armsom-section-anchor" />

## 2. Armbian резервная копия системы {#2-armbian-system-backup}

Рекомендуется использовать `armbian-config` инструмент для резервного копирования на SD-карту. [Armbian-Резервная копия конфигурации](/ru/getting-start/armbian-config#103-example-usage)

Следуйте приведенному ниже сценарию, чтобы создать резервную копию:


<details className="armsom-long-code"><summary>Развернуть полный код/команды и вывод (полный оригинал)</summary>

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


Записать на раздел SD-карты:

`sudo dd if=./sdcard.img of=/dev/mmcblk1 bs=4M status=progress conv=sync`
