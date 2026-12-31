---
title: "Руководство пользователя armsom-sdk"
description: "В этом руководстве описано, как с помощью универсального ArmSoM Linux SDK собрать системные образы для отладочных плат серий RK3528, RK3572, RK3576 и RK3588/RK3588S."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM SDK", RK3528, RK3572, RK3576, RK3588, RK3588S, RK3506J, Forge1, CM1]
image: /img/armsom-social-card.png
sidebar_label: "Руководство пользователя armsom-sdk"
slug: /build-system-image/armsom-sdk
sidebar_position: 1
---

# Руководство пользователя armsom-sdk

В этом руководстве описано, как с помощью универсального ArmSoM Linux SDK собрать системные образы для отладочных плат серий **RK3528, RK3572, RK3576 и RK3588/RK3588S**.

:::info Forge1 / CM1 (RK3506)

В плате Forge1 используется RK3506J. Для Forge1 и CM1 установите зависимости, загрузите исходный код и соберите образ по [руководству к SDK для RK3506](https://github.com/ArmSoM/rk3506-rkr4.2-sdk#readme). Остальные разделы этой страницы можно пропустить.

Для сборки образа microSD выполните `./build.sh lunch` и введите номер, указанный в меню рядом с `armsom_forge1_sd_defconfig` для Forge1 или `armsom_cm1_sd_defconfig` для CM1.

:::

# 2. Настройка среды разработки SDK {#2-sdk-development-environment-setup}
Описание среды разработки следующее:
АрмСом-SDK разработан и протестирован на базе системы Ubuntu. В процессе разработки в основном используется Ubuntu 22.04. Пользователям рекомендуется использовать Ubuntu 20.04 или Ubuntu 22.04.
По умолчанию используется система ПК Windows 11, а при использовании инструментов прошивки Rockchip требуется система Windows.
Рекомендуемая конфигурация оборудования: 64-битная система, место на жестком диске больше 80GB. Если вы выполняете несколько сборок, потребуется больше места на жестком диске.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 Установка пакетов программного обеспечения, зависящих от SDK.</a><a href="#doc-section-2">2.2 Установить репозиторий</a><a href="#doc-section-3">2.3 Конфигурация Git</a><a href="#doc-section-4">2.4 Переключиться на Python 3</a><a href="#doc-section-5">4.1 Обновить весь SDK с помощью репозитория</a><a href="#doc-section-6">4.2 Обновление отдельных репозиториев исходного кода с помощью Git</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 Установка пакетов программного обеспечения, зависящих от SDK. {#21-install-sdk-dependent-software-packages}
Установите пакеты программного обеспечения, необходимые для сборки SDK. Полностью скопируйте следующий контент в терминал для установки:
Прежде чем обновлять индекс, проверьте системные часы и репозитории в [Обновите список источников пакетов APT.](/ru/getting-start/apt-update#fresh-image-apt).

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

## 2.2 Установить репозиторий {#22-install-repo}
ArmSom-SDK использует репозиторий для загрузки и управления репозиториями программного обеспечения проекта.
```
mkdir ~/bin
curl https://storage.googleapis.com/git-repo-downloads/repo > ~/bin/repo
chmod a+x ~/bin/repo
echo PATH=~/bin:$PATH >> ~/.bashrc
source ~/.bashrc
```
После выполнения вышеуказанных команд убедитесь, что `repo -v` устанавливается успешно и работает нормально.

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 Конфигурация Git {#23-git-configuration}
Установите свою собственную информацию git, чтобы обеспечить нормальное извлечение кода на последующих шагах. Если вам не нужно отправлять код, вы можете указать любое имя пользователя и адрес электронной почты.
```
git config --global user.name "your name"
git config --global user.email "your mail"
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 Переключиться на Python 3 {#24-switch-to-python-3}
Если возвращенный номер версии — Python3, дальнейшее переключение версий Python не требуется. Если это версия Python2 или Python не найден, вы можете переключиться, используя следующий метод:
```
#Check which Python versions are installed in the current system
ls /usr/bin/python*

#Link python to python3
sudo ln -sf /usr/bin/python3 /usr/bin/python

#Re-check default Python version
python -V
```

# 3. Получение исходного кода SDK {#3-sdk-source-code-acquisition}
Код ArmSom-SDK разделен на несколько git-репозиториев для отдельного управления версиями. Инструмент репо можно использовать для унифицированной загрузки, фиксации, переключения ветвей и других операций в этих репозиториях git.

Выполните следующие команды, чтобы создать каталог с именем Armom-sdk в домашнем каталоге текущего пользователя, который будет использоваться для хранения исходного кода SDK.
```
mkdir ~/armsom-sdk
cd armsom-sdk
repo init -u https://github.com/ArmSoM/manifests.git -b linux -m armsom_linux_generic.xml
.repo/repo/repo sync -c -j4
```
![python](/img/advanced_manual/armsom-build/python.png)

<div className="armsom-image-caption">питон</div>


:::tip

Репозиторий ubuntu24.04 включил git-lfs для управления большими файлами. Вы можете получить полный код, только выполнив `git lfs pull`
:::

# 4. Обновления SDK {#4-sdk-updates}
Мы постоянно обновляем ArmSom-SDK и синхронизируем измененный контент с GitHub в режиме реального времени. Мы приглашаем всех энтузиастов разработки совместно управлять и поддерживать открытый исходный код. Если вам нужно синхронизировать обновленный контент локально, вы можете использовать для этого repo или git.

<span id="doc-section-5" className="armsom-section-anchor" />

## 4.1 Обновить весь SDK с помощью репозитория {#41-update-entire-sdk-using-repo}
Сначала обновите файл .repo/manifests, который содержит файлы конфигурации репозитория и записывает информацию о версии репозитория.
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

## 4.2 Обновление отдельных репозиториев исходного кода с помощью Git {#42-update-individual-source-code-repositories-using-git}
Иногда вам нужно обновить только конкретный репозиторий, а не весь SDK. Или, если вы уже изменили некоторые репозитории SDK, синхронизация репо не удастся использовать. В таких случаях необходимо обновить отдельные репозитории.
В качестве примера возьмем репозиторий debian12:
```
# Enter debian12 directory
cd debain12

# Checkout to corresponding repository's default branch
git checkout lbc-develop-5.10

# Pull git repository
git pull
```

# 5. Автоматическая сборка прошивки {#5-automatic-firmware-build}
В папке верхнего уровня SDK выполните следующие команды, чтобы выбрать основную модель чипа целевой платы и файл конфигурации SDK.

Выполните следующую команду, чтобы выбрать конфигурационный чип и файл конфигурации:

`./build.sh chip`

После выбора файла конфигурации розовый текст подсказки будет указывать версию ядра, используемую текущим файлом конфигурации.
![build](/img/advanced_manual/armsom-build/build.png)

<div className="armsom-image-caption">строить</div>


Компиляция U-Boot, ядра, Rootfs в один клик и упаковка в образ update.img:

`./build.sh`

Построенные изображения сохраняются в папке `rockdev/` каталог.

# 6. Пошаговая сборка прошивки {#6-step-by-step-firmware-build}
При первой компиляции прошивки необходимо запустить сборку прошивки в один клик. Однако во время разработки встроенного ПО рекомендуется использовать секционированную сборку, используя функцию сборки одного модуля SDK.

## 6.1 Выберите файл конфигурации SDK. {#61-select-sdk-configuration-file}
Во-первых, вам все равно нужно выбрать файл конфигурации SDK. Если вы уже выполнили автоматическую компиляцию, этот шаг можно пропустить. В качестве примера возьмем образ рабочего стола XFCE системы Debian платы sige7:
Выберите файл конфигурации SDK:  
`./build.sh armsom-sige7_rk3588_debian_xfce_linux6.1_defconfig`

## 6.2 Сборка U-Boot {#62-u-boot-build}
`./build.sh uboot`  
Сгенерированный образ U-Boot имеет вид u-boot/uboot.img.

## 6.3 Сборка ядра {#63-kernel-build}
Образ ядра загрузочного раздела: сначала сгенерируйте пакет deb ядра, затем скомпилируйте ядро и упакуйте сгенерированный пакет deb в загрузочный раздел.
Выполните следующие команды, чтобы автоматически завершить сборку и упаковку ядра:
`./build.sh kernel`  
Сгенерированный образ ядра — kernel/extboot.img.

## 6.4 Сборка rootfs {#64-rootfs-build}
SDK в основном поддерживает Ubuntu, Debian, конечно, другие системы также поддерживаются, но здесь они не описаны.
Ubuntu, Debian поддерживают разные версии рабочего стола, которые были указаны при выборе файла конфигурации SDK ранее. 
Сборка Debian:  
`./build.sh debian`  
Сборка Ubuntu: 
`./build.sh ubuntu`  
Имя образа системы будет переименовано в linaro-(модель SOC)-(версия для настольного компьютера)-rootfs.img, например linaro-rk3576-gnome-rootfs.img.

## 6.5 Упаковка изображений {#65-image-packaging}
Когда u-boot, ядро и Rootfs собраны, вам необходимо выполнить прошивку ./build.sh для упаковки прошивки. В основном это проверяет, существует ли файл таблицы разделов, соответствует ли каждый раздел конфигурации таблицы разделов, а также копирует или связывает все файлы с rockdev/ в соответствии с файлом конфигурации.
Упаковка прошивки: 
`./build.sh firmware`  
Сгенерировать update.img: 
`./build.sh updateimg`

# 7. Настройка ядра {#7-customizing-the-kernel}
Ядро, которое мы предоставляем, уже поддерживает большинство функций, но для тех, кому нужны индивидуальные функции, оно может быть невозможно использовать напрямую, поэтому необходимо настроить ядро самостоятельно.
В качестве примера мы возьмем rtc-чип hym8563 на плате sige7, чтобы объяснить, как добавлять драйверы и настраивать дерево устройств.

## 7.1 Изменение конфигурации ядра {#71-modifying-kernel-configuration}
Система конфигурации ядра Linux состоит из трёх частей:
- Makefile: Распространяется в каталоге верхнего уровня и различных подкаталогах исходного кода ядра Linux. Он определяет правила компиляции для ядра Linux.

- Файлы конфигурации: предоставьте пользователям параметры конфигурации. Например, файлы Kconfig определяют элементы конфигурации. Во время компиляции файл Arch/arm64/configs/armsom_linux_rk3588_defconfig используется для присвоения значений этим элементам конфигурации.

- Инструменты настройки: включают интерпретатор команд конфигурации и пользовательский интерфейс конфигурации (Linux предоставляет интерфейсы пользовательской конфигурации на основе символьного интерфейса, графического интерфейса Ncurses и графического интерфейса X Window System, соответствующих make config, make Menuconfig и make xconfig соответственно).

Чтобы настроить файл конфигурации, вы можете изменить определение RK_KERNEL_DEFCONFIG в соответствующем файле device/rockchip/rk3588/ на плате.
```
#Execute the command
make menuconfig KCONFIG_CONFIG=arch/arm64/configs/armsom_linux_rk3588_defconfig ARCH=arm64
```
![11](/img/advanced_manual/armsom-build/11.png)

<div className="armsom-image-caption">11</div>

Мы выбираем настройку драйвера hym8563 для платы. Нажатие «/» в режиме ввода на английском языке позволяет выполнить поиск. Введите «8563», чтобы найти параметр конфигурации:
![12](/img/advanced_manual/armsom-build/12.png)

<div className="armsom-image-caption">12</div>

Нажмите «1», чтобы напрямую перейти к соответствующей опции, затем нажмите клавишу пробела, чтобы выбрать содержимое.

После внесения изменений выберите «Сохранить» в правом нижнем углу. Примечание. Не сохраняйте исходный путь. Вместо этого сохраните в .config. Затем используйте следующие команды, чтобы сохранить файл defconfig и перезаписать исходный файл конфигурации.
![13](/img/advanced_manual/armsom-build/13.png)

<div className="armsom-image-caption">13</div>

```
#Save the defconfig file
make savedefconfig ARCH=arm64

#Overwrite the original configuration file
cp defconfig arch/arm64/configs/armsom_linux_rk3588_defconfig
```
Если вы знаете имя драйвера, вы также можете напрямую добавить или изменить его в файле armsom_linux_rk3588_defconfig.

## 7.2 Файлы дерева устройств {#72-device-tree-files}
В платах серии sige каждая плата имеет собственное основное дерево устройств, расположенное в /boot/dtb.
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
Основное дерево устройств, используемое платой, указывается в файле /boot/rk-kernel.dtb. rk-kernel.dtb — это символическая ссылка, указывающая на dtb/rk3588-armsom-sige7.dtb. Поэтому система использует это дерево устройств для загрузки.
Если вы хотите переключить дерево устройств:
```
#Navigate to the /boot directory
cd /boot

#Switch to boot with the rk3588-***.dtb device tree
ln -sf dtb/rk3588-***.dtb rk-kernel.dtb
```

## 7.3 Файлы конфигурации {#73-configuration-files}
Файлы конфигурации в /boot/uEnv позволяют настроить включение/отключение наложений дерева устройств, параметры загрузки ядра и загрузку ядра.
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
Файлы конфигурации содержат такую информацию, как версия ядра, наложения дерева устройств и параметры загрузки.

## 7.4 Наложения дерева устройств {#74-device-tree-overlays}
Оверлеи дерева устройств расположены в /boot/dtb/overlay.
```
root@armsom:/boot# ls /boot/dtb/overlay
rk3588-armsom-can1-m0.dtbo
rk3588-armsom-can1-m1.dtbo
......
```
В настоящее время они включают только конфигурации для разъема 40, камеры и экрана платы. Вы можете обратиться к другим деревьям устройств в Arch/arm64/boot/dts/rockchip/overlay в SDK, чтобы добавить необходимые функции.

В образах Debian 12 и Ubuntu 22.04, собранных с помощью последней версии ArmSoM SDK, выполните команду [`sudo armsom-overlay`](/advanced-manual/overlay#menu-config). Выберите нужные оверлеи из списка доступных для вашей платы, сохраните изменения и перезагрузите плату.

Можно также отредактировать файл `/boot/uEnv/uEnv.txt` вручную, как в примере для SiGE7 ниже.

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

В этом примере строки с оверлеями для 40-контактного разъёма, камеры и дисплея закомментированы. Чтобы включить оверлей, удалите `#` в начале строки `dtoverlay=`. Чтобы отключить его, верните `#` на место. Сохраните файл и перезагрузите плату.

## 7.5 Обновление ядра {#75-updating-the-kernel}
После изменения драйверов ядра или дерева устройств вы можете установить пакеты deb, скомпилированные из SDK.
После выполнения `./build.sh kernel`, в текущем каталоге будут созданы четыре установочных пакета.
```
lhd@armsom:~/customized_project/armsom-sdk$ ls *.deb
linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  linux-image-6.1.118-rk3588-dbg_6.1.118-rk3588-203_arm64.deb
linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb    linux-libc-dev_6.1.118-rk3588-203_arm64.deb
```
- linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb                         
Этот пакет содержит исходный код ядра. После установки исходный код ядра будет скопирован в /usr/src/linux-headers-6.1.118-rk3588.
- linux-image-6.1.118-rk3588-dbg_6.1.118-rk3588-203_arm64.deb                               
Этот пакет содержит ядро и драйверы, необходимые для отладки, которые в основном используются для отладки, когда система обнаруживает ошибки или сбои (необязательная установка).
- linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb                                   
Этот пакет включает ядро, драйверы, файлы, связанные с деревом устройств, и сценарии обновления.
- linux-libc-dev_6.1.118-rk3588-203_arm64.deb                                       
Этот пакет содержит несколько заголовочных файлов для libc (необязательная установка).

Всего для обновления имеется четыре пакета, но установить нужно только два:                
1.linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  
2.linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  

Перенесите эти два пакета обновления в любой каталог файловой системы платы разработки через ADB или SSH, а затем выполните следующую команду для их установки:
```
armsom@armsom:~$ sudo dpkg -i linux-*.deb
```
После установки перезагрузитесь.
