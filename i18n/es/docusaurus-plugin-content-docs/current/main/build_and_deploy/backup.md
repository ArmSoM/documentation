---
description: "Documentación técnica oficial ArmSoM para respaldo del sistema. Encuentre especificaciones de productos, pasos de configuración, guías de uso y referencias de desarrollo integradas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "System backup"]
image: /img/armsom-social-card.png
sidebar_label: "3. Copia de seguridad del sistema"
sidebar_position: 3
slug: /build-system-image/backup
---

# 1. Copia de seguridad del sistema {#1-system-backup}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">1.1 Debian copia de seguridad del sistema</a><a href="#doc-section-2">1.2 Operación en el host Ubuntu</a><a href="#doc-section-3">1.3 Implementar firmware</a><a href="#doc-section-4">2. Armbian copia de seguridad del sistema</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 1.1 Debian copia de seguridad del sistema {#11-debian-system-backup}

### 1.1.1 Instalando SSH rsync {#111-installing-ssh-rsync}
```
sudo apt-get install ssh
sudo apt-get install rsync
```

### 1.1.2 Establecer contraseña de usuario root {#112-set-root-user-password}

```
sudo passwd root

#If the current user is already the root user, they can run it directly
passwd
```

### 1.1.3 Establecer inicio de sesión raíz {#113-set-root-login}
**PermitRootLogin es uno de los elementos de configuración del servicio sshd, que determina si los usuarios root pueden iniciar sesión en el sistema a través de SSH. PermitRootLogin tiene los siguientes valores:**

1. **sí: permitir que el usuario root inicie sesión a través de SSH**
2. **no: Prohibir al usuario root iniciar sesión a través de SSH**
3. **sin contraseña: solo los usuarios root que usan claves públicas para la autenticación pueden iniciar sesión a través de SSH**
4. **Solo comandos forzados: solo los usuarios root que se autentican mediante comandos forzados (como scp) pueden iniciar sesión a través de SSH.**

Edite el archivo de configuración SSH para verificar la configuración de la opción PermitRootLogin. Asegúrese de que los usuarios root puedan iniciar sesión

```
vi /etc/ssh/sshd_config

The default is:
#PermitRootLogin prohibit-password
change to:
PermitRootLogin yes
```

**Después de guardar el archivo, reinicie el servicio SSH:**

```
sudo systemctl restart sshd
```

### 1.1.4 Borrar archivos sobrantes del sistema {#114-clear-excess-files-from-the-system}

**Al configurar el entorno de la placa de desarrollo, puede haber una gran cantidad de caché residual o archivos temporales. Primero puedes limpiar el espacio en el tablero.**

**En primer lugar, utilice el comando para ver el uso del espacio en disco.**

```
du -sh /*
```

**Limpiar archivos temporales y caché generados por el sistema.**

```
sudo rm -rf /tmp/*
sudo rm -rf /var/tmp/*
sudo rm -rf /var/cache/
```

**Si no hay ningún requisito para el tamaño del firmware en este paso, también se puede ignorar**

<span id="doc-section-2" className="armsom-section-anchor" />

## 1.2 Operación en el host Ubuntu {#12-operation-on-ubuntu-host}

### 1.2.1 Instalar SSH rsync {#121-install-ssh-rsync}

```
sudo apt-get install ssh
sudo apt-get install rsync
```

### 1.2.2 Sincronizar archivos de la placa de desarrollo {#122-synchronize-development-board-files}

**Haga ping a la placa de desarrollo para garantizar la comunicación entre el host Ubuntu y la placa de desarrollo** **A continuación, cree un directorio en el host Ubuntu para almacenar el sistema de archivos de la placa de desarrollo exportado.**

```
lhd@lhd:~/3576_rootfs_test$ mkdir rootfs
```

**Utilice el siguiente comando para sincronizar el sistema de archivos en la placa de desarrollo RK3576**

```
sudo rsync -avx root@192.168.100.123:/ rootfs
```

**Entre ellos:**

* **Root es el nombre de usuario de la placa de desarrollo.**
* **192.168.100.123 es la dirección IP de la placa de desarrollo, que depende de la situación real de la placa**
* **/：El directorio raíz es el directorio raíz de la placa de desarrollo.**
* **rootfs: esta es la ruta a la carpeta rootfs creada en el host Ubuntu**

**Para realizar este paso, se requiere el usuario root, como se mencionó anteriormente sobre cómo configurar el usuario root para el inicio de sesión SSH.**

**El proceso de sincronización lleva algún tiempo y, después de ejecutar el comando, el sistema de archivos de la placa de desarrollo se puede sincronizar con el host Ubuntu.**

### 1.2.3 Crear un archivo de imagen {#123-create-an-image-file}

**Primero, use el comando dd para crear un archivo de imagen vacío**

```
lhd@armsom:~/3576_rootfs_test$ dd if=/dev/zero of=rk3576_rootfs.img  bs=1M count=7168
```

**donde:**

* **/dev/zero: un archivo de dispositivo especial utilizado para generar un archivo de un tamaño específico sin contenido**
* **rk3576\_rootfs.img：El archivo de imagen que se creará**
* **bs=1M: cada bloque lee y escribe 1M datos**
* **count=4096：Cada bloque lee y escribe 1M datos**

**El tamaño real del recuento aquí se puede ajustar de acuerdo con el tamaño del sistema de la placa de desarrollo.**

### 1.2.4 Formatear archivo de imagen {#124-format-image-file}

**Formatee el archivo de imagen usando el siguiente comando y agregue la etiqueta del volumen raíz Linux**

```
sudo mkfs.ext4 -F -L linuxroot rk3576_rootfs.img
```

**Este comando crea un sistema de archivos ext4 en el `rk3576_rootfs.img` archivo, que se puede utilizar para almacenar datos o como un archivo de imagen de disco.**

### 1.2.5 Complete el archivo de imagen {#125-fill-in-image-file}

**Monte la imagen del archivo raíz y copie el sistema de archivos modificado en ella. Utilice el siguiente comando para completar la operación:**

```
mkdir rk3576_rootfs_mount
sudo mount rk3576_rootfs.img rk3576_rootfs_mount
sudo cp -rfp rootfs/* rk3576_rootfs_mount
```

**Después de ejecutar el comando anterior, es necesario desinstalar la imagen.**

```
sudo umount rk3576_mork3576_rootfs_mountunt
```

### 1.2.6 Simplificar archivos de imagen {#126-simplify-image-files}


**Verifique la integridad del archivo de imagen y reduzca el tamaño del archivo**

```
lhd@armsom:~/3576_rootfs_test$ sudo e2fsck -p -f rk3576_rootfs.img
linuxroot: 97295/655360 files (0.1% non-contiguous), 1442978/2621440 blocks
lhd@armsom:~/3576_rootfs_test$ sudo resize2fs -M rk3576_rootfs.img
resize2fs 1.46.5 (30-Dec-2021)
Resizing the filesystem on rk3576_rootfs.img to 1556652 (4k) blocks.
The filesystem on rk3576_rootfs.img is now 1556652 (4k) blocks long.
```

**De esta forma se ha obtenido una imagen del sistema que contiene la placa de desarrollo original completa.**

<span id="doc-section-3" className="armsom-section-anchor" />

## 1.3 Implementar firmware {#13-deploy-firmware}

**Después de obtener el firmware, es necesario probarlo e implementarlo para volver a grabar la imagen del sistema de archivos raíz en la placa de desarrollo para realizar pruebas.** 
![rkdevtool](/img/rkdevtool.png)

<div className="armsom-image-caption">rkdevtool</div>


**1.Graba firmware para placas de desarrollo sin aplicaciones implementadas**

**2. Encienda la placa de desarrollo y póngala en modo Cargador. Utilice la herramienta de grabación Rockchip RKDevToolv3.28, seleccione la partición rootfs, haga clic en la tabla de particiones del dispositivo para confirmar la ubicación de la partición y finalmente seleccione el firmware como se muestra en la figura anterior.**

**3.Ingrese al sistema para confirmar si existen los archivos previamente implementados**

<span id="doc-section-4" className="armsom-section-anchor" />

## 2. Armbian copia de seguridad del sistema {#2-armbian-system-backup}

Se recomienda utilizar el `armbian-config` herramienta para realizar copias de seguridad en una tarjeta SD. [Armbian-config Copia de seguridad](/es/getting-start/armbian-config#103-example-usage)

Siga el siguiente script para generar una imagen de respaldo:


<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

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


Grabar en la partición de la tarjeta SD:

`sudo dd if=./sdcard.img of=/dev/mmcblk1 bs=4M status=progress conv=sync`
