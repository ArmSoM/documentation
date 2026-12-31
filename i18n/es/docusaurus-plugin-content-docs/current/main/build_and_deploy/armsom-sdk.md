---
title: "Manual de usuario de armsom-sdk"
description: "Esta guía explica cómo usar el SDK genérico de Linux de ArmSoM para compilar imágenes del sistema para placas de desarrollo de las series RK3528, RK3572, RK3576 y RK3588/RK3588S."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM SDK", RK3528, RK3572, RK3576, RK3588, RK3588S, RK3506J, Forge1, CM1]
image: /img/armsom-social-card.png
sidebar_label: "Manual de usuario de armsom-sdk"
slug: /build-system-image/armsom-sdk
sidebar_position: 1
---

# Manual de usuario de armsom-sdk

Esta guía explica cómo usar el SDK genérico de Linux de ArmSoM para compilar imágenes del sistema para placas de desarrollo de las series **RK3528, RK3572, RK3576 y RK3588/RK3588S**.

:::info Forge1 / CM1 (RK3506)

La Forge1 incorpora el RK3506J. Para Forge1 y CM1, sigue la [guía del SDK de RK3506](https://github.com/ArmSoM/rk3506-rkr4.2-sdk#readme) para instalar las dependencias, descargar el código y compilar el sistema. Omite el resto de esta página.

Para crear una imagen microSD, ejecuta `./build.sh lunch` e introduce el número que aparece junto a `armsom_forge1_sd_defconfig` para Forge1 o `armsom_cm1_sd_defconfig` para CM1.

:::

# 2. Configuración del entorno de desarrollo del SDK {#2-sdk-development-environment-setup}
La descripción del entorno de desarrollo es la siguiente:
ArmSom-SDK está desarrollado y probado en base al sistema Ubuntu. Durante el proceso de desarrollo, se utiliza principalmente Ubuntu 22.04. Se recomienda que los usuarios utilicen Ubuntu 20.04 o Ubuntu 22.04.
El sistema de la PC está predeterminado en Windows 11, y cuando se utilizan las herramientas de actualización de Rockchip, se requiere el sistema Windows.
Configuración de hardware recomendada: sistema de 64 bits, espacio en el disco duro mayor que 80GB. Si realiza varias compilaciones, se necesitará más espacio en el disco duro.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 Instalar paquetes de software dependientes del SDK</a><a href="#doc-section-2">2.2 Instalar repositorio</a><a href="#doc-section-3">2.3 Configuración de Git</a><a href="#doc-section-4">2.4 Cambiar a Python 3</a><a href="#doc-section-5">4.1 Actualizar todo el SDK usando el repositorio</a><a href="#doc-section-6">4.2 Actualizar repositorios de código fuente individuales usando Git</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 Instalar paquetes de software dependientes del SDK {#21-install-sdk-dependent-software-packages}
Instale los paquetes de software necesarios para la compilación del SDK. Copie el siguiente contenido por completo en la terminal para su instalación:
Antes de actualizar el índice, verifique el reloj del sistema y los repositorios en [Actualizar la lista de fuentes del paquete APT](/es/getting-start/apt-update#fresh-image-apt).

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

## 2.2 Instalar repositorio {#22-install-repo}
ArmSom-SDK utiliza repositorio para descargar y administrar repositorios de software de proyectos.
```
mkdir ~/bin
curl https://storage.googleapis.com/git-repo-downloads/repo > ~/bin/repo
chmod a+x ~/bin/repo
echo PATH=~/bin:$PATH >> ~/.bashrc
source ~/.bashrc
```
Después de ejecutar los comandos anteriores, verifique que `repo -v` se instala correctamente y se ejecuta normalmente.

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 Configuración de Git {#23-git-configuration}
Configure su propia información de git para garantizar la extracción normal del código en los pasos siguientes. Si no necesita enviar el código, puede configurar cualquier nombre de usuario y dirección de correo electrónico.
```
git config --global user.name "your name"
git config --global user.email "your mail"
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 Cambiar a Python 3 {#24-switch-to-python-3}
Si el número de versión devuelto es Python3, no es necesario cambiar más de versión de Python. Si es la versión Python2 o no se encuentra Python, puede cambiar utilizando el siguiente método:
```
#Check which Python versions are installed in the current system
ls /usr/bin/python*

#Link python to python3
sudo ln -sf /usr/bin/python3 /usr/bin/python

#Re-check default Python version
python -V
```

# 3. Adquisición del código fuente del SDK {#3-sdk-source-code-acquisition}
El código ArmSom-SDK se divide en varios repositorios git para la gestión de versiones por separado. La herramienta de repositorio se puede utilizar para descargas unificadas, confirmaciones, cambios de rama y otras operaciones en estos repositorios de git.

Ejecute los siguientes comandos para crear un directorio llamado armsom-sdk en el directorio de inicio del usuario actual, que se utilizará para almacenar el código fuente del SDK.
```
mkdir ~/armsom-sdk
cd armsom-sdk
repo init -u https://github.com/ArmSoM/manifests.git -b linux -m armsom_linux_generic.xml
.repo/repo/repo sync -c -j4
```
![python](/img/advanced_manual/armsom-build/python.png)

<div className="armsom-image-caption">pitón</div>


:::tip

El repositorio ubuntu24.04 ha habilitado git-lfs para administrar archivos grandes. Sólo puedes extraer el código completo ejecutando `git lfs pull`
:::

# 4. Actualizaciones del SDK {#4-sdk-updates}
Actualizamos continuamente ArmSom-SDK y sincronizamos el contenido modificado con GitHub en tiempo real. Damos la bienvenida a todos los entusiastas del desarrollo para que gestionen y mantengan conjuntamente el código fuente abierto. Si necesita sincronizar contenido actualizado localmente, puede usar repo o git para lograrlo.

<span id="doc-section-5" className="armsom-section-anchor" />

## 4.1 Actualizar todo el SDK usando el repositorio {#41-update-entire-sdk-using-repo}
Primero, actualice .repo/manifests, que contiene archivos de configuración del repositorio y registra información de la versión del repositorio.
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

## 4.2 Actualizar repositorios de código fuente individuales usando Git {#42-update-individual-source-code-repositories-using-git}
A veces solo deseas actualizar un repositorio específico en lugar de todo el SDK. O si ya modificó algunos repositorios de SDK, el uso de la sincronización de repositorios fallará. En tales casos, es necesario actualizar los repositorios individuales.
Aquí tomando el repositorio debian12 como ejemplo:
```
# Enter debian12 directory
cd debain12

# Checkout to corresponding repository's default branch
git checkout lbc-develop-5.10

# Pull git repository
git pull
```

# 5. Creación automática de firmware {#5-automatic-firmware-build}
En la carpeta de nivel superior del SDK, ejecute los siguientes comandos para seleccionar el modelo de chip principal de la placa de destino y el archivo de configuración del SDK.

Ejecute el siguiente comando para seleccionar el chip de configuración y el archivo de configuración:

`./build.sh chip`

Después de seleccionar el archivo de configuración, un mensaje de texto rosa indicará la versión del kernel utilizada por el archivo de configuración actual.
![build](/img/advanced_manual/armsom-build/build.png)

<div className="armsom-image-caption">construir</div>


Compilación con un clic de U-Boot, kernel, Rootfs y empaquetado en una imagen update.img:

`./build.sh`

Las imágenes construidas se guardan en el `rockdev/` directorio.

# 6. Creación de firmware paso a paso {#6-step-by-step-firmware-build}
Al compilar el firmware por primera vez, es necesario ejecutar la compilación del firmware con un solo clic. Sin embargo, durante el desarrollo del firmware, se recomienda utilizar la compilación particionada, utilizando la funcionalidad de compilación de módulo único del SDK.

## 6.1 Seleccione el archivo de configuración del SDK {#61-select-sdk-configuration-file}
Primero, aún necesita seleccionar el archivo de configuración del SDK. Si ya ha realizado la compilación automática, puede omitir este paso. Aquí tomamos como ejemplo la imagen de escritorio XFCE del sistema Debian de la placa sige7:
Seleccione el archivo de configuración del SDK:  
`./build.sh armsom-sige7_rk3588_debian_xfce_linux6.1_defconfig`

## 6.2 Construcción de arranque en U {#62-u-boot-build}
`./build.sh uboot`  
La imagen de U-Boot generada es u-boot/uboot.img.

## 6.3 Construcción del núcleo {#63-kernel-build}
Imagen del kernel de la partición de inicio: primero genere el paquete deb del kernel, luego compile el kernel y empaquete el paquete deb generado en la partición de inicio.
Ejecute los siguientes comandos para completar automáticamente la construcción y el empaquetado del kernel:
`./build.sh kernel`  
La imagen del kernel generada es kernel/extboot.img.

## 6.4 compilación de rootfs {#64-rootfs-build}
El SDK admite principalmente Ubuntu, Debian; por supuesto, también se admiten otros sistemas, pero no se explican aquí.
Ubuntu, Debian admiten diferentes versiones de escritorio, que se especificaron al seleccionar el archivo de configuración del SDK anteriormente. 
Construir Debian:  
`./build.sh debian`  
Construir Ubuntu: 
`./build.sh ubuntu`  
El nombre de la imagen del sistema pasa a llamarse linaro-(modelo SOC)-(versión de escritorio)-rootfs.img, como linaro-rk3576-gnome-rootfs.img.

## 6.5 Imagen Empaquetado {#65-image-packaging}
Cuando u-boot, kernel y Rootfs estén compilados, deberá ejecutar el firmware ./build.sh para empaquetar el firmware. Esto verifica principalmente si el archivo de la tabla de particiones existe, si cada partición corresponde a la configuración de la tabla de particiones y copia o vincula todos los archivos a rockdev/ de acuerdo con el archivo de configuración.
Embalaje de firmware: 
`./build.sh firmware`  
Generar update.img: 
`./build.sh updateimg`

# 7. Personalizando el kernel {#7-customizing-the-kernel}
El kernel que proporcionamos ya admite la mayoría de las funciones, pero para aquellos que necesitan funcionalidades personalizadas, es posible que no se pueda utilizar directamente, de ahí la necesidad de configurar el kernel nosotros mismos.
Tomamos el chip rtc hym8563 en la placa sige7 como ejemplo para explicar cómo agregar controladores y configurar el árbol de dispositivos.

## 7.1 Modificando la configuración del kernel {#71-modifying-kernel-configuration}
El sistema de configuración del kernel Linux consta de tres partes:
- Makefile: distribuido en el directorio de nivel superior y varios subdirectorios del código fuente del kernel Linux, define las reglas de compilación para el kernel Linux.

- Archivos de configuración: proporcionan a los usuarios opciones de configuración. Por ejemplo, los archivos Kconfig definen elementos de configuración. Durante la compilación, el archivo arch/arm64/configs/armsom_linux_rk3588_defconfig se utiliza para asignar valores a estos elementos de configuración.

- Herramientas de configuración: incluye el intérprete de comandos de configuración y la interfaz de usuario de configuración (Linux proporciona interfaces de configuración de usuario basadas en la interfaz de caracteres, la interfaz gráfica de Ncurses y la interfaz gráfica de X Window System, correspondientes a make config, make menuconfig y make xconfig respectivamente).

Para personalizar el archivo de configuración, puede modificar la definición de RK_KERNEL_DEFCONFIG en el archivo correspondiente en dispositivo/rockchip/rk3588/ en la placa.
```
#Execute the command
make menuconfig KCONFIG_CONFIG=arch/arm64/configs/armsom_linux_rk3588_defconfig ARCH=arm64
```
![11](/img/advanced_manual/armsom-build/11.png)

<div className="armsom-image-caption">11</div>

Elegimos configurar el controlador hym8563 para la placa. Presionar "/" mientras está en el modo de entrada en inglés permite realizar la búsqueda. Ingrese "8563" para ubicar la opción de configuración:
![12](/img/advanced_manual/armsom-build/12.png)

<div className="armsom-image-caption">12</div>

Presione "1" para saltar directamente a la opción correspondiente, luego presione la barra espaciadora para seleccionar el contenido.

Después de la modificación, seleccione "Guardar" en la esquina inferior derecha. Nota: No guarde en la ruta original. En su lugar, guárdelo en .config. Luego use los siguientes comandos para guardar el archivo defconfig y sobrescribir el archivo de configuración original.
![13](/img/advanced_manual/armsom-build/13.png)

<div className="armsom-image-caption">13</div>

```
#Save the defconfig file
make savedefconfig ARCH=arm64

#Overwrite the original configuration file
cp defconfig arch/arm64/configs/armsom_linux_rk3588_defconfig
```
Si conoce el nombre del controlador, también puede agregarlo o modificarlo directamente en el archivo armsom_linux_rk3588_defconfig.

## 7.2 Archivos del árbol de dispositivos {#72-device-tree-files}
En las placas de la serie sige, cada placa tiene su propio árbol de dispositivos principal, ubicado en /boot/dtb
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
El árbol de dispositivos principal utilizado por la placa se especifica en /boot/rk-kernel.dtb. rk-kernel.dtb es un enlace simbólico que apunta a dtb/rk3588-armsom-sige7.dtb. Por lo tanto, el sistema utiliza este árbol de dispositivos para arrancar.
Si desea cambiar el árbol de dispositivos:
```
#Navigate to the /boot directory
cd /boot

#Switch to boot with the rk3588-***.dtb device tree
ln -sf dtb/rk3588-***.dtb rk-kernel.dtb
```

## 7.3 Archivos de configuración {#73-configuration-files}
Los archivos de configuración en /boot/uEnv pueden configurar la habilitación/deshabilitación de superposiciones del árbol de dispositivos, los parámetros de arranque del kernel y el kernel para arrancar.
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
Los archivos de configuración contienen información como la versión del kernel, superposiciones del árbol de dispositivos y parámetros de arranque.

## 7.4 Superposiciones del árbol de dispositivos {#74-device-tree-overlays}
Las superposiciones del árbol de dispositivos se encuentran en /boot/dtb/overlay
```
root@armsom:/boot# ls /boot/dtb/overlay
rk3588-armsom-can1-m0.dtbo
rk3588-armsom-can1-m1.dtbo
......
```
Actualmente, solo incluyen configuraciones para el encabezado, la cámara y la pantalla de 40 pines de la placa. Puede consultar otros árboles de dispositivos en arch/arm64/boot/dts/rockchip/overlay en el SDK para agregar las funcionalidades necesarias.

En las imágenes de Debian 12 y Ubuntu 22.04 creadas con la última versión del SDK de ArmSoM, ejecute [`sudo armsom-overlay`](/advanced-manual/overlay#menu-config). Elija los overlays que necesite entre los disponibles para su placa, guarde los cambios y reinicie la placa.

También puede editar `/boot/uEnv/uEnv.txt` manualmente, como en el siguiente ejemplo para la SiGE7.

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

En este ejemplo, los overlays del conector de 40 pines, la cámara y la pantalla están comentados. Quite el `#` al principio de la línea `dtoverlay=` para activar el overlay o vuelva a colocarlo para desactivarlo. Guarde el archivo y reinicie la placa.

## 7.5 Actualizando el kernel {#75-updating-the-kernel}
Después de modificar los controladores del kernel o el árbol de dispositivos, puede instalar los paquetes deb compilados desde el SDK.
Después de ejecutar `./build.sh kernel`, se generarán cuatro paquetes de instalación en el directorio actual.
```
lhd@armsom:~/customized_project/armsom-sdk$ ls *.deb
linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  linux-image-6.1.118-rk3588-dbg_6.1.118-rk3588-203_arm64.deb
linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb    linux-libc-dev_6.1.118-rk3588-203_arm64.deb
```
- linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb                         
Este paquete contiene el código fuente del kernel. Después de la instalación, el código fuente del kernel se copiará en /usr/src/linux-headers-6.1.118-rk3588.
- linux-image-6.1.118-rk3588-dbg_6.1.118-rk3588-203_arm64.deb                               
Este paquete contiene el kernel y los controladores necesarios para la depuración, que se utilizan principalmente para depurar cuando el sistema encuentra errores o fallas (instalación opcional).
- linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb                                   
Este paquete incluye el kernel, los controladores, los archivos relacionados con el árbol de dispositivos y los scripts de actualización.
- linux-libc-dev_6.1.118-rk3588-203_arm64.deb                                       
Este paquete contiene algunos archivos de encabezado para libc (instalación opcional).

Hay cuatro paquetes en total para la actualización, pero sólo es necesario instalar dos:                
1.linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  
2.linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  

Transfiera estos dos paquetes de actualización a cualquier directorio en el sistema de archivos de la placa de desarrollo a través de ADB o SSH y luego ejecute el siguiente comando para instalarlos:
```
armsom@armsom:~$ sudo dpkg -i linux-*.deb
```
Después de la instalación, reinicie.
