---
title: "Benutzerhandbuch für armsom-sdk"
description: "Diese Anleitung zeigt, wie Sie mit dem allgemeinen ArmSoM Linux SDK Systemabbilder für Entwicklungsboards der Serien RK3528, RK3572, RK3576 und RK3588/RK3588S erstellen."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM SDK", RK3528, RK3572, RK3576, RK3588, RK3588S, RK3506J, Forge1, CM1]
image: /img/armsom-social-card.png
sidebar_label: "Benutzerhandbuch für armsom-sdk"
slug: /build-system-image/armsom-sdk
sidebar_position: 1
---

# Benutzerhandbuch für armsom-sdk

Diese Anleitung zeigt, wie Sie mit dem allgemeinen ArmSoM Linux SDK Systemabbilder für Entwicklungsboards der Serien **RK3528, RK3572, RK3576 und RK3588/RK3588S** erstellen.

:::info Forge1 / CM1 (RK3506)

Das Forge1 verwendet den RK3506J. Für Forge1 und CM1 finden Sie die Abhängigkeiten, den Quellcode und die Build-Schritte in der [Anleitung zum RK3506 SDK](https://github.com/ArmSoM/rk3506-rkr4.2-sdk#readme). Überspringen Sie die folgenden Abschnitte dieser Seite.

Führen Sie für ein microSD-Image `./build.sh lunch` aus. Geben Sie die angezeigte Nummer für `armsom_forge1_sd_defconfig` (Forge1) oder `armsom_cm1_sd_defconfig` (CM1) ein.

:::

# 2. Einrichtung der SDK-Entwicklungsumgebung {#2-sdk-development-environment-setup}
Die Beschreibung der Entwicklungsumgebung lautet wie folgt:
ArmSom-SDK wurde auf Basis des Ubuntu-Systems entwickelt und getestet. Während des Entwicklungsprozesses wird hauptsächlich Ubuntu 22.04 verwendet. Es wird empfohlen, dass Benutzer Ubuntu 20.04 oder Ubuntu 22.04 verwenden.
Das PC-System ist standardmäßig auf Windows 11 eingestellt, und wenn Sie die Flash-Tools von Rockchip verwenden, ist das Windows-System erforderlich.
Empfohlene Hardwarekonfiguration: 64-Bit-System, Festplattenspeicher größer als 80GB. Wenn Sie mehrere Builds durchführen, ist mehr Festplattenspeicher erforderlich.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 SDK-abhängige Softwarepakete installieren</a><a href="#doc-section-2">2.2 Repo installieren</a><a href="#doc-section-3">2.3 Git-Konfiguration</a><a href="#doc-section-4">2.4 Wechseln Sie zu Python 3</a><a href="#doc-section-5">4.1 Gesamtes SDK mit Repo aktualisieren</a><a href="#doc-section-6">4.2 Aktualisieren Sie einzelne Quellcode-Repositorys mit Git</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 SDK-abhängige Softwarepakete installieren {#21-install-sdk-dependent-software-packages}
Installieren Sie die für die SDK-Erstellung erforderlichen Softwarepakete. Kopieren Sie den folgenden Inhalt zur Installation vollständig in das Terminal:
Überprüfen Sie vor dem Aktualisieren des Index die Systemuhr und die Repositorys [Aktualisieren Sie die APT-Paketquellenliste](/de/getting-start/apt-update#fresh-image-apt).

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

## 2.2 Repo installieren {#22-install-repo}
ArmSom-SDK verwendet Repo, um Projektsoftware-Repositorys herunterzuladen und zu verwalten.
```
mkdir ~/bin
curl https://storage.googleapis.com/git-repo-downloads/repo > ~/bin/repo
chmod a+x ~/bin/repo
echo PATH=~/bin:$PATH >> ~/.bashrc
source ~/.bashrc
```
Überprüfen Sie dies, nachdem Sie die oben genannten Befehle ausgeführt haben `repo -v` wurde erfolgreich installiert und läuft normal.

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 Git-Konfiguration {#23-git-configuration}
Legen Sie Ihre eigenen Git-Informationen fest, um sicherzustellen, dass der Code in den folgenden Schritten normal abgerufen wird. Wenn Sie keinen Code einreichen müssen, können Sie einen beliebigen Benutzernamen und eine beliebige E-Mail-Adresse festlegen.
```
git config --global user.name "your name"
git config --global user.email "your mail"
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 Wechseln Sie zu Python 3 {#24-switch-to-python-3}
Wenn die zurückgegebene Versionsnummer Python3 ist, ist kein weiterer Python-Versionswechsel erforderlich. Wenn es sich um die Python2-Version handelt oder kein Python gefunden wird, können Sie mit der folgenden Methode wechseln:
```
#Check which Python versions are installed in the current system
ls /usr/bin/python*

#Link python to python3
sudo ln -sf /usr/bin/python3 /usr/bin/python

#Re-check default Python version
python -V
```

# 3. Erwerb des SDK-Quellcodes {#3-sdk-source-code-acquisition}
Der ArmSom-SDK-Code ist zur separaten Versionsverwaltung in mehrere Git-Repositorys unterteilt. Das Repo-Tool kann für einheitliches Herunterladen, Festschreiben, Verzweigungswechsel und andere Vorgänge in diesen Git-Repositorys verwendet werden.

Führen Sie die folgenden Befehle aus, um im Home-Verzeichnis des aktuellen Benutzers ein Verzeichnis mit dem Namen „armsom-sdk“ zu erstellen, das zum Speichern des SDK-Quellcodes verwendet wird.
```
mkdir ~/armsom-sdk
cd armsom-sdk
repo init -u https://github.com/ArmSoM/manifests.git -b linux -m armsom_linux_generic.xml
.repo/repo/repo sync -c -j4
```
![python](/img/advanced_manual/armsom-build/python.png)

<div className="armsom-image-caption">Python</div>


:::tip

Das ubuntu24.04-Repository hat git-lfs für die Verwaltung großer Dateien aktiviert. Sie können den vollständigen Code nur durch Ausführen abrufen `git lfs pull`
:::

# 4. SDK-Updates {#4-sdk-updates}
Wir aktualisieren ArmSom-SDK kontinuierlich und synchronisieren geänderte Inhalte in Echtzeit mit GitHub. Wir heißen alle Entwicklungsbegeisterten willkommen, den Open-Source-Code gemeinsam zu verwalten und zu pflegen. Wenn Sie aktualisierte Inhalte lokal synchronisieren müssen, können Sie dazu Repo oder Git verwenden.

<span id="doc-section-5" className="armsom-section-anchor" />

## 4.1 Gesamtes SDK mit Repo aktualisieren {#41-update-entire-sdk-using-repo}
Aktualisieren Sie zunächst .repo/manifests, das Repo-Konfigurationsdateien enthält und Repository-Versionsinformationen aufzeichnet.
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

## 4.2 Aktualisieren Sie einzelne Quellcode-Repositorys mit Git {#42-update-individual-source-code-repositories-using-git}
Manchmal möchten Sie nur ein bestimmtes Repository und nicht das gesamte SDK aktualisieren. Wenn Sie bereits einige SDK-Repositorys geändert haben, schlägt die Verwendung der Repo-Synchronisierung fehl. In solchen Fällen müssen Sie einzelne Repositorys aktualisieren.
Hier am Beispiel des Debian12-Repositorys:
```
# Enter debian12 directory
cd debain12

# Checkout to corresponding repository's default branch
git checkout lbc-develop-5.10

# Pull git repository
git pull
```

# 5. Automatischer Firmware-Build {#5-automatic-firmware-build}
Führen Sie im SDK-Ordner der obersten Ebene die folgenden Befehle aus, um das Hauptchipmodell und die SDK-Konfigurationsdatei der Zielplatine auszuwählen.

Führen Sie den folgenden Befehl aus, um den Konfigurationschip und die Konfigurationsdatei auszuwählen:

`./build.sh chip`

Nach Auswahl der Konfigurationsdatei zeigt ein rosafarbener Eingabeaufforderungstext die von der aktuellen Konfigurationsdatei verwendete Kernelversion an.
![build](/img/advanced_manual/armsom-build/build.png)

<div className="armsom-image-caption">bauen</div>


Kompilierung von U-Boot, Kernel, Rootfs und Verpackung in update.img-Image mit einem Klick:

`./build.sh`

Die erstellten Bilder werden im gespeichert `rockdev/` Verzeichnis.

# 6. Schritt-für-Schritt-Firmware-Build {#6-step-by-step-firmware-build}
Wenn Sie die Firmware zum ersten Mal kompilieren, müssen Sie den Ein-Klick-Firmware-Build ausführen. Während der Firmware-Entwicklung empfiehlt es sich jedoch, eine partitionierte Erstellung zu verwenden und dabei die Einzelmodul-Build-Funktionalität des SDK zu nutzen.

## 6.1 Wählen Sie SDK-Konfigurationsdatei {#61-select-sdk-configuration-file}
Zunächst müssen Sie noch die SDK-Konfigurationsdatei auswählen. Wenn Sie bereits eine automatische Kompilierung durchgeführt haben, kann dieser Schritt übersprungen werden. Hier am Beispiel des Debian-System-XFCE-Desktop-Images des Sige7-Boards:
Wählen Sie die SDK-Konfigurationsdatei aus:  
`./build.sh armsom-sige7_rk3588_debian_xfce_linux6.1_defconfig`

## 6.2 U-Boot-Build {#62-u-boot-build}
`./build.sh uboot`  
Das generierte U-Boot-Image ist u-boot/uboot.img.

## 6.3 Kernel-Build {#63-kernel-build}
Kernel-Image der Boot-Partition: Generieren Sie zuerst das Kernel-Deb-Paket, kompilieren Sie dann den Kernel und packen Sie das generierte Deb-Paket in die Boot-Partition.
Führen Sie die folgenden Befehle aus, um die Kernel-Erstellung und -Paketierung automatisch abzuschließen:
`./build.sh kernel`  
Das generierte Kernel-Image ist kernel/extboot.img.

## 6.4 rootfs Build {#64-rootfs-build}
Das SDK unterstützt hauptsächlich Ubuntu, Debian, natürlich werden auch andere Systeme unterstützt, aber hier nicht erklärt.
Ubuntu, Debian unterstützen verschiedene Desktop-Versionen, die zuvor bei der Auswahl der SDK-Konfigurationsdatei angegeben wurden. 
Build Debian:  
`./build.sh debian`  
Build Ubuntu: 
`./build.sh ubuntu`  
Der System-Image-Name wird in linaro-(SOC-Modell)-(Desktop-Version)-rootfs.img umbenannt, z. B. linaro-rk3576-gnome-rootfs.img.

## 6.5 Bildverpackung {#65-image-packaging}
Wenn U-Boot, Kernel und Rootfs alle erstellt sind, müssen Sie ./build.sh Firmware für die Firmware-Paketierung ausführen. Dabei wird hauptsächlich überprüft, ob die Partitionstabellendatei vorhanden ist, ob jede Partition der Partitionstabellenkonfiguration entspricht, und alle Dateien werden gemäß der Konfigurationsdatei nach rockdev/ kopiert oder verknüpft.
Firmware-Verpackung: 
`./build.sh firmware`  
update.img generieren: 
`./build.sh updateimg`

# 7. Anpassen des Kernels {#7-customizing-the-kernel}
Der von uns bereitgestellte Kernel unterstützt bereits die meisten Funktionen, aber für diejenigen, die angepasste Funktionalitäten benötigen, ist er möglicherweise nicht direkt nutzbar, weshalb der Kernel selbst konfiguriert werden muss.
Als Beispiel nehmen wir den RTC-Chip hym8563 auf der Sige7-Karte, um zu erklären, wie man Treiber hinzufügt und den Gerätebaum konfiguriert.

## 7.1 Ändern der Kernel-Konfiguration {#71-modifying-kernel-configuration}
Das Linux-Kernel-Konfigurationssystem besteht aus drei Teilen:
- Makefile: Verteilt im obersten Verzeichnis und verschiedenen Unterverzeichnissen des Linux-Kernel-Quellcodes, definiert es die Kompilierungsregeln für den Linux-Kernel.

- Konfigurationsdateien: Stellen Sie Benutzern Konfigurationsoptionen zur Verfügung. Beispielsweise definieren die Kconfig-Dateien Konfigurationselemente. Während der Kompilierung wird die Datei arch/arm64/configs/armsom_linux_rk3588_defconfig verwendet, um diesen Konfigurationselementen Werte zuzuweisen.

- Konfigurationstools: Enthalten den Konfigurationsbefehlsinterpreter und die Konfigurationsbenutzeroberfläche (Linux bietet Benutzerkonfigurationsschnittstellen basierend auf der Zeichenschnittstelle, der grafischen Ncurses-Schnittstelle und der grafischen X Window System-Schnittstelle, entsprechend make config, make menuconfig bzw. make xconfig).

Um die Konfigurationsdatei anzupassen, können Sie die Definition von RK_KERNEL_DEFCONFIG in der entsprechenden Datei unter device/rockchip/rk3588/ auf der Platine ändern.
```
#Execute the command
make menuconfig KCONFIG_CONFIG=arch/arm64/configs/armsom_linux_rk3588_defconfig ARCH=arm64
```
![11](/img/advanced_manual/armsom-build/11.png)

<div className="armsom-image-caption">11</div>

Wir entscheiden uns für die Konfiguration des hym8563-Treibers für das Board. Durch Drücken von „/“ im englischen Eingabemodus können Sie suchen. Geben Sie „8563“ ein, um die Konfigurationsoption zu finden:
![12](/img/advanced_manual/armsom-build/12.png)

<div className="armsom-image-caption">12</div>

Drücken Sie „1“, um direkt zur entsprechenden Option zu springen, und drücken Sie dann die Leertaste, um den Inhalt auszuwählen.

Wählen Sie nach der Änderung unten rechts „Speichern“. Hinweis: Speichern Sie nicht im ursprünglichen Pfad. Speichern Sie stattdessen in .config. Verwenden Sie dann die folgenden Befehle, um die Defconfig-Datei zu speichern und die ursprüngliche Konfigurationsdatei zu überschreiben.
![13](/img/advanced_manual/armsom-build/13.png)

<div className="armsom-image-caption">13</div>

```
#Save the defconfig file
make savedefconfig ARCH=arm64

#Overwrite the original configuration file
cp defconfig arch/arm64/configs/armsom_linux_rk3588_defconfig
```
Wenn Sie den Treibernamen kennen, können Sie ihn auch direkt in der Datei armsom_linux_rk3588_defconfig hinzufügen oder ändern.

## 7.2 Gerätebaumdateien {#72-device-tree-files}
Bei den Boards der Sige-Serie verfügt jedes Board über einen eigenen Hauptgerätebaum, der sich in /boot/dtb befindet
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
Der von der Platine verwendete Haupt-Device-Tree wird durch /boot/rk-kernel.dtb. festgelegt. rk-kernel.dtb ist ein symbolischer Link auf dtb/rk3588-armsom-sige7.dtb. Daher startet das System mit diesem Device-Tree.
Wenn Sie den Device-Tree wechseln möchten:
```
#Navigate to the /boot directory
cd /boot

#Switch to boot with the rk3588-***.dtb device tree
ln -sf dtb/rk3588-***.dtb rk-kernel.dtb
```

## 7.3 Konfigurationsdateien {#73-configuration-files}
Die Konfigurationsdateien unter /boot/uEnv können das Aktivieren/Deaktivieren von Gerätebaum-Overlays, Kernel-Boot-Parametern und den zu bootenden Kernel konfigurieren.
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
Die Konfigurationsdateien enthalten Informationen wie die Kernel-Version, Gerätebaum-Overlays und Boot-Parameter.

## 7.4 Gerätebaum-Overlays {#74-device-tree-overlays}
Gerätebaum-Overlays befinden sich in /boot/dtb/overlay
```
root@armsom:/boot# ls /boot/dtb/overlay
rk3588-armsom-can1-m0.dtbo
rk3588-armsom-can1-m1.dtbo
......
```
Derzeit enthalten sie nur Konfigurationen für den 40-Pin-Header, die Kamera und den Bildschirm des Boards. Sie können auf andere Gerätebäume in arch/arm64/boot/dts/rockchip/overlay im SDK verweisen, um erforderliche Funktionen hinzuzufügen.

Auf Images für Debian 12 und Ubuntu 22.04 aus dem aktuellen ArmSoM SDK führen Sie [`sudo armsom-overlay`](/advanced-manual/overlay#menu-config) aus. Wählen Sie die gewünschten Overlays für Ihr Board aus, speichern Sie die Änderungen und starten Sie das Board neu.

Alternativ können Sie `/boot/uEnv/uEnv.txt` wie im folgenden Beispiel für das SiGE7 manuell bearbeiten.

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

Im Beispiel sind die Overlays für die 40-polige Stiftleiste, die Kamera und das Display auskommentiert. Entfernen Sie das `#` am Anfang der jeweiligen `dtoverlay=`-Zeile, um das Overlay zu aktivieren. Fügen Sie es zum Deaktivieren wieder ein. Speichern Sie die Datei und starten Sie das Board neu.

## 7.5 Aktualisierung des Kernels {#75-updating-the-kernel}
Nachdem Sie die Kernel-Treiber oder den Gerätebaum geändert haben, können Sie die aus dem SDK kompilierten Deb-Pakete installieren.
Nach der Ausführung `./build.sh kernel`, werden im aktuellen Verzeichnis vier Installationspakete generiert.
```
lhd@armsom:~/customized_project/armsom-sdk$ ls *.deb
linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  linux-image-6.1.118-rk3588-dbg_6.1.118-rk3588-203_arm64.deb
linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb    linux-libc-dev_6.1.118-rk3588-203_arm64.deb
```
- linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb                         
Dieses Paket enthält den Kernel-Quellcode. Nach der Installation wird der Kernel-Quellcode nach /usr/src/linux-headers-6.1.118-rk3588. kopiert.
- linux-image-6.1.118-rk3588-dbg_6.1.118-rk3588-203_arm64.deb                               
Dieses Paket enthält den Kernel und die Treiber, die zum Debuggen benötigt werden und hauptsächlich zum Debuggen verwendet werden, wenn das System auf Fehler oder Abstürze stößt (optionale Installation).
- linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb                                   
Dieses Paket enthält den Kernel, Treiber, Dateien im Zusammenhang mit der Gerätestruktur und Aktualisierungsskripts.
- linux-libc-dev_6.1.118-rk3588-203_arm64.deb                                       
Dieses Paket enthält einige Header-Dateien für libc (optionale Installation).

Für das Upgrade gibt es insgesamt vier Pakete, es müssen aber nur zwei installiert werden:                
1.linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  
2.linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  

Übertragen Sie diese beiden Upgrade-Pakete über ADB oder SSH in ein beliebiges Verzeichnis im Dateisystem des Entwicklungsboards und führen Sie dann den folgenden Befehl aus, um sie zu installieren:
```
armsom@armsom:~$ sudo dpkg -i linux-*.deb
```
Starten Sie nach der Installation neu.
