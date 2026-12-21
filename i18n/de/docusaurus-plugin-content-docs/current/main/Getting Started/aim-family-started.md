--- 
keywords: [ArmSoM, armsom-aim, som, maker kit, Rockchip]
sidebar_label: "Erste Schritte mit der AIM-Serie"
sidebar_position: 18
slug: /aim-family-started
description: "Offizielle ArmSoM technische Dokumentation für das Benutzerhandbuch der AIM-Familie. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungsanleitungen und eingebettete Entwicklungsreferenzen."
image: /img/armsom-social-card.png
---

# Benutzerhandbuch der AIM-Familie  {#aim-family-user-manual}

**AIM-Benutzerhandbuch:** Dieses Handbuch hilft Benutzern, die grundlegende Verwendung des AIM-Entwicklungskits und die notwendigen Vorbereitungen zu verstehen. Beginnen Sie mit der Nutzung Ihres KI-Moduls 🚀

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">Erste Schritte</a><a href="#doc-section-2">Schnittstellennutzung</a><a href="#doc-section-3">Brennen von Systemabbildern</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## Erste Schritte {#getting-started}

### Werkzeugvorbereitung {#tools-preparation}

Für das Kit benötigen Sie ein Netzteil. Wählen Sie zum Starten entweder den integrierten eMMC-Speicher oder eine microSD-Karte. Das weitere Zubehör richtet sich nach dem Einsatz.

| Einsatz | Benötigte Ausstattung |
| --- | --- |
| Stromversorgung | (AIM5 / AIM7) + AIM-IO V1.1 und ein Netzteil (12 V DC, 2–3 A) mit Hohlstecker mit 5,5 mm Außen- und 2,0 mm Innendurchmesser. |
| Integrierten eMMC-Speicher beschreiben | Verbinden Sie den USB-C-Anschluss von AIM-IO über ein USB-C-Datenkabel mit einem Computer. Lassen Sie die Stromversorgung während des Schreibens angeschlossen. |
| Von microSD starten | Eine microSD-Karte (TF) mit mindestens 8 GB und Class 10 oder höher sowie ein Kartenleser. |
| Lokaler Desktop | Monitor mit HDMI oder DisplayPort, passendes Videokabel, Tastatur und Maus. |
| Fernzugriff per SSH | Richten Sie bei der Erstinstallation Hostnamen, Benutzerkonto, Netzwerk und SSH ein. Für eine Kabelverbindung benötigen Sie ein Ethernet-Kabel. |
| Kamera | [ArmSoM Camera Module 1](./armsom-camera-module1) (OV13850) |
| MIPI-Display | [Display 10 HD](./armsom-display-10-hd) |

ArmSoM hat folgende SanDisk-Karten getestet: 32 GB microSD für die Entwicklung, 32 GB für Dashcams oder Überwachung im Dauerbetrieb, 8 GB Class 10 und 128 GB Class 10 microSDXC (48 MB/s).

### Stromversorgung {#power-supply}

Für AIM5 und AIM7 auf AIM-IO verwenden Sie ein 12-V-Gleichspannungsnetzteil mit 2–3 A an der Hohlbuchse der Trägerplatine.

<span id="doc-section-2" className="armsom-section-anchor" />

## Schnittstellennutzung {#interface-usage}

Das AIM-Entwicklungskit unterstützt mehrere System-Images, und Sie können je nach Bedarf das entsprechende Image zum Herunterladen auswählen.

:::info

Ein Systemabbild enthält den Linux-Kernel, grundlegende Programme usw., die für die Ausführung des AIM-Entwicklungskits unerlässlich sind. Sie müssen daher das Abbild installieren, bevor Sie das Produkt ausführen.

:::

### 1. Debuggen Sie die serielle Schnittstelle {#1-debug-serial-port}

Schließen Sie einen seriellen USB-zu-TTL-Adapter wie folgt an:

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![AIM-IO-Debug-UART mit RX an Pin 3, TX an Pin 4 und GND an den Pins 7, 9 und 11.](/img/aim/aim-io-debug-uart.svg)

<figcaption>Wie abgebildet von links nach rechts zählen. GND mit einem der Pins 7, 9 oder 11 verbinden.</figcaption>
</figure>

### 2. Ethernet {#2-ethernet}

1. Verbinden Sie ein Ende eines Ethernet-Kabels mit dem ArmSoM-AIM-Ethernet-Port und das andere Ende mit einem Router mit funktionierender Netzwerkverbindung.
2. Nach dem Start weist DHCP der Ethernet-Schnittstelle automatisch eine IP-Adresse zu; Es ist keine zusätzliche Konfiguration erforderlich.
3. Verwenden Sie den folgenden Befehl auf dem ArmSoM-AIM Linux-System, um die IP-Adresse anzuzeigen:

```bash
armsom@armsom:~$ ip a
```

Sie können die IP-Adresse ermitteln, indem Sie ein HDMI-Display anschließen und ausführen `ip a`, mit der [Debuggen Sie die serielle Schnittstelle](#1-debug-serial-port), oder sehen Sie sich die Administrationsseite des Routers an. Wenn die Karte nicht im Router angezeigt wird, überprüfen Sie, ob Linux gestartet wurde, überprüfen oder ersetzen Sie das Ethernet-Kabel und versuchen Sie es nach Möglichkeit mit einem anderen Router.

:::tip

Für die DHCP-Adresszuweisung auf ArmSoM-AIM ist keine zusätzliche Einrichtung erforderlich.

:::

Benutzen `ping` um die Netzwerkkonnektivität zu überprüfen. Drücken Sie <kbd>Strg</kbd>+<kbd>C</kbd> um es zu stoppen.

```bash
armsom@armsom:~$ ping www.baidu.com
```

### 3. HDMI {#3-hdmi}

| Modell | AIM7 | AIM5 |
| --- | --- | --- |
| Auflösung | 8Kp60 | 4Kp120 |

1. Verbinden Sie ArmSoM-AIM mit einem HDMI-Kabel mit einem HDMI-Display.
2. Nach dem Start von Linux bestätigt die Bildausgabe auf dem Display, dass HDMI funktioniert.

:::tip

Die meisten HDMI-Ports von Laptops unterstützen nur die Ausgabe, nicht die HDMI-Eingabe. Bevor Sie den HDMI-Ausgang des Boards an einen Laptop anschließen, vergewissern Sie sich, dass der Laptop den HDMI-Eingang unterstützt. Wenn kein Bild angezeigt wird, stellen Sie sicher, dass Sie ein Desktop-Bild verwenden. Server-Images stellen nur Terminalausgaben bereit.

:::

### 4. DisplayPort {#4-displayport}

| Modell | AIM7 | AIM5 |
| --- | --- | --- |
| Auflösung | 4Kp60 | 4Kp60 |

1. Verbinden Sie ArmSoM-AIM mit einem DP-Kabel mit einem DisplayPort-Display.
2. Nach dem Start von Linux bestätigt die Bildausgabe auf dem Display, dass die DP-Schnittstelle funktioniert.

### 5. USB {#5-usb}

| Modell | AIM7 |
| --- | --- |
| USB | 1 × Typ-C 2.0, 4 × USB 3.0 |

:::info

Sie können einen USB-Hub anschließen, um die Anzahl der USB-Ports zu erweitern.

:::

#### Testen Sie eine USB Maus oder Tastatur {#test-a-usb-mouse-or-keyboard}

1. Schließen Sie eine USB-Tastatur oder -Maus an einen ArmSoM-AIM USB-Port an.
2. Verbinden Sie ArmSoM-AIM mit einem HDMI-Display.
3. Wenn Sie das System mit Tastatur oder Maus bedienen können, funktioniert der USB-Port. Eine Maus erfordert ein Desktop-Bild.

#### Testen Sie ein USB Speichergerät {#test-a-usb-storage-device}

1. Schließen Sie ein USB-Flash-Laufwerk oder eine externe USB-Festplatte an einen ArmSoM-AIM USB-Port an.
2. Der folgende Befehl sollte eine anzeigen `sdX` Gerät, wenn das Laufwerk erkannt wird:

```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
```

3. Mounten Sie das Laufwerk, um seine Dateien anzuzeigen:

```bash
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```

4. Benutzen `df -h` um die Kapazität und den Mount-Punkt zu überprüfen.

#### USB Kamera {#usb-camera}

1. Schließen Sie eine USB-Kamera, die UVC unterstützt, an einen ArmSoM-AIM USB-Port an.
2. Benutzen `v4l2-ctl --list-devices` um den Kamerageräteknoten zu identifizieren, z `/dev/video0`.
3. In einer Desktop-Sitzung können Sie die USB-Kamera direkt mit Cheese/guvcview öffnen. Eine Anleitung finden Sie unter [ArmSoM Kameraanwendungen](../Advanced%20Manual/2.armsom-camera.md).

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-cam</div>

Sie können mit GStreamer auch eine Vorschau anzeigen, ein Bild aufnehmen oder ein Video aufnehmen:

```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! xvimagesink
```


<span id="doc-section-3" className="armsom-section-anchor" />

## Brennen von Systemabbildern {#system-image-burning}

### 1. Erhalten des Systemabbilds {#1-obtaining-the-system-image}

Besuchen Sie die Baidu Cloud-Ressourcenseite, um das Systemabbild zu erhalten: [Baidu-Cloud-Link](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

:::tip
1. Das Standardkonto/Passwort für das offizielle Bild ist armsom/armsom, root/root.
2. Das Debian-System wird mithilfe des von RK bereitgestellten SDK angepasst und kompiliert, wodurch es besser für Benutzer mit ISP-, GPU-, Codec- und NPU-Anforderungen geeignet ist. Es kann mit RKDevTool auf eMMC oder mit SDDiskTool auf eine SD-Karte gebrannt werden.
3. Ubuntu, Armbian und OpenWrt sind zusätzliche Optionen, die ArmSoM für Open-Source-Enthusiasten bereitstellt.

:::

### 2. Brennende Ubuntu-, Armbian-, OpenWrt-Systeme {#2-burning-ubuntu-armbian-openwrt-systems}

#### 2.1. Mit einem Kartenleser auf microSD brennen {#21-burning-to-microsd-using-a-card-reader}

**Brennen des Betriebssystem-Images über Etcher auf microSD**

Diese Methode eignet sich zum Brennen des Systems auf eine SD-Karte und ist auf den Betriebssystemen Windows, macOS und Linux x64 verfügbar.

:::tip
 Vorbereitung
    1. A microSD card
    2. An SD card reader
    3. Download the Ubuntu/Armbian/OpenWrt system image for the respective product.
    4. Insert the SD card into the SD card reader, then insert the SD card reader into the computer's USB port.
:::

**Brennen des Betriebssystem-Images über Etcher auf microSD**

1. Laden Sie balenaEtcher herunter [Offizielle Balena-Website](https://etcher.balena.io/), und wählen Sie das entsprechende Hostsystem aus. Die Linux-Version liegt im AppImage-Format vor.

2. Legen Sie die MicroSD-Karte in den MicroSD-Kartenleser ein.

3. Öffnen Sie das Etcher-Fenster, wählen Sie zunächst „Flash aus Datei“, suchen Sie den Speicherort, an den Sie das Bild heruntergeladen haben, und doppelklicken Sie, um es auszuwählen.

![balenaEtcher-flash-from-file](/img/tools/balenaEtcher-flash-from-file.png)

<div className="armsom-image-caption">balenaEtcher-flash-from-file</div>


4. Klicken Sie dann auf „Ziel auswählen“ und wählen Sie die MicroSD-Karte aus, die Sie brennen möchten.
5. Klicken Sie auf „Flash“ und warten Sie, bis der Brennvorgang abgeschlossen ist. Dies wird einige Zeit dauern.
6. Sobald das Brennen erfolgreich war, wird es wie unten abgebildet angezeigt:

![balenaEtcher-flash-success](/img/tools/balenaEtcher-flash-success.png)

<div className="armsom-image-caption">balenaEtcher-Flash-Erfolg</div>


:::tip
 Brennen fehlgeschlagen
    1. On Windows, burning the image requires running "as administrator," and some Linux users may need to use the chmod command to make it executable.
    2. If there is an error during the burning process, please try again.
:::

**Brennen des Betriebssystem-Images auf microSD über Win32DiskImager**

1. [Herunterladen](https://win32diskimager.org/) das Win32DiskImager-Tool.
2. Öffnen Sie Win32DiskImager.
3. Klicken Sie auf die Schaltfläche mit dem Ordnersymbol und wählen Sie dann das Bild aus, das Sie brennen möchten.
4. Klicken Sie nach Abschluss der oben genannten Schritte auf die Schaltfläche „Schreiben“, um mit dem Brennen des Bildes zu beginnen, und warten Sie dann, bis der Brennvorgang abgeschlossen ist.

#### 2.2. Brennen auf eMMC über USB-Kabel (Windows) {#22-burning-to-emmc-via-usb-cable-windows}

##### 2.2.1. Werkzeugbeschaffung und -installation {#221-tool-acquisition-and-installation}

Das Brennen eines Images auf eMMC erfordert die Verwendung des RKDevTool und des RK Driver Assistant (DriverAssistant).

Klicken Sie hier, um den Link einzugeben: [Baidu-Cloud-Link](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

![baidu-flash-tool](/img/general-tutorial/baidu-flash-tool.jpeg)

<div className="armsom-image-caption">Baidu-Flash-Tool</div>


###### 2.2.2. DriverAssistant installieren {#222-installing-driverassistant}

Entpacken Sie das DriverAssistant-Softwarepaket und doppelklicken Sie auf DriverInstall.exe, um die Treiberinstallationsoberfläche aufzurufen.

Klicken Sie auf „Treiber installieren“, um mit der Installation des Treibers zu beginnen. Wenn Sie nicht sicher sind, ob eine frühere Version des Treibers installiert wurde, klicken Sie zunächst auf „Treiber deinstallieren“, um die alte Version zu entfernen, und klicken Sie dann auf „Treiber installieren“.

![Driver Assistant installieren](/img/general-tutorial/install-driver-assitant.png)

<div className="armsom-image-caption">Install-Driver-Assistant</div>


###### 2.2.3. RKDevTool installieren {#223-installing-rkdevtool}

RKDevTool ist ein spezielles USB-Brenntool für Rockchip, das auf der Windows-Plattform verfügbar ist und zum Herunterladen von Systemabbildern auf das Produkt über die USB-Schnittstelle verwendet werden kann.

Nach dem Entpacken des Pakets können Sie es ohne Installation verwenden. Doppelklicken Sie auf RKDevTool.exe, um die Softwareschnittstelle aufzurufen.

Die Software besteht hauptsächlich aus drei Abschnitten: Bild herunterladen (Bild nach Adresse brennen), Firmware aktualisieren und erweiterte Funktionen.

##### 2.1.4. Bild im Maskrom/Loader-Modus brennen {#214-burning-image-in-maskromloader-mode}

Dieser Modus eignet sich für Produkte, die noch nicht mit einem System gebrannt wurden oder bei denen das gebrannte System beschädigt ist und nicht laufen kann **(für alle Situationen geeignet).**

Öffnen Sie das Brenntool RKDevTool und versetzen Sie das Produkt in den Brennmodus.

**Aufrufen des Loader-Modus**
```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cable, USB cable, etc.
3. Use a Type-C cable to connect the product's OTG interface to a USB port on the computer, then open the RKDevTool software.
4. Short pin 10 (FC REC) and pin 9 (GND) on the 12-pin connector, then power the product via DC.
5. Wait for the software to prompt "Loader device found" (as shown below), then release the buttons.
6. If unsuccessful, repeat steps 2-5.
```

**Eintritt in den MASKROM-Modus**
```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cable, USB cable, etc.
3. Use a Type-C cable to connect the product's OTG interface to a USB port on the computer, then open the RKDevTool software.
4. Short the solder points on the core board, then power the product via DC.
5. Wait for the software to prompt "Loader device found" (as shown below), then release the buttons.
6. If unsuccessful, repeat steps 2-5.
```

![aim7-maskrom](/img/aim/aim7-maskrom.png)

<div className="armsom-image-caption">Aim7-Maskrom</div>


Beginnen Sie mit dem Brennen des Systems:

![rkdevtool-install-emmc](/img/general-tutorial/rkdevtool-install-emmc.png)

<div className="armsom-image-caption">rkdevtool-install-emmc</div>


1. Wählen Sie die Option „Bild herunterladen“.
2. Bestätigen Sie, dass die Karte in den Maskrom/Loader-Modus gewechselt ist.
3. Klicken Sie auf die leeren Zellen, um die zu verwendenden MiniLoaderAll- und Image-Dateien auszuwählen. Die entsprechenden MiniLoaderAll- und Image-Dateien werden in der Baidu Cloud gespeichert.
4. Wählen Sie in der Option „Speicher“ das Zielmedium „eMMC“ aus

### 3. Brennendes Debian System {#3-burning-debian-system}

#### 3.1. Verwenden eines Kartenlesers zum Brennen auf microSD {#31-using-a-card-reader-to-burn-to-microsd}
##### SDDiskTool installieren {#installing-sddisktool}

Um das Bild auf eMMC zu brennen, verwenden Sie die `SDDiskTool_<version>.exe` Werkzeug.

Klicken Sie auf den folgenden Link, um darauf zuzugreifen: [Baidu-Cloud-Link](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

![baidu-SDDiskTool](/img/general-tutorial/baidu-sd-disk-tool.png)

<div className="armsom-image-caption">baidu-SDDiskTool</div>


Nach dem Extrahieren der komprimierten Datei können Sie die Software ohne Installation verwenden. Doppelklicken Sie einfach auf die Datei SD_Firmware_Tool.exe, um das Tool zu öffnen.

##### Das Bild brennen {#burning-the-image}

Öffnen Sie die ausführbare SDDiskTool-Datei (SD_Firmware_Tool.exe) und legen Sie die SD-Karte ein.

Wählen Sie zunächst die richtige SD-Karte aus, die Sie brennen möchten. Stellen Sie dann den Funktionsmodus auf ein **SD-Boot** und wählen Sie das Bild aus, das Sie brennen möchten. Klicken Sie abschließend auf die Schaltfläche „Erstellen“, um mit der Erstellung der bootfähigen SD-Karte zu beginnen.

![SDDiskTool](/img/general-tutorial/sd-disk-tool.png)

<div className="armsom-image-caption">SDDiskTool</div>


Bitte haben Sie etwas Geduld, während die SD-Karte gebrannt wird. Je größer das Bild, desto länger dauert der Brennvorgang.

:::tip
 Hinweis
1. Wenn nach dem Klicken auf „Erstellen“ eine Fehlermeldung angezeigt wird, die besagt, dass das Image nicht gebrannt werden kann, versuchen Sie, das Fehlerfenster zu schließen und den Erstellungsprozess erneut zu starten. Wenn das nicht funktioniert, versuchen Sie, die SD-Karte zu formatieren.
2. Die von Baidu Cloud heruntergeladene Firmware muss extrahiert werden, bevor sie geladen werden kann. Auf einem Windows-PC müssen Sie das Tool mit Administratorrechten ausführen.

:::

#### 3.2. Verwenden eines USB-Kabels zum Brennen auf eMMC {#32-using-a-usb-cable-to-burn-to-emmc}

Wir werden das RKDevTool verwenden, um das Image zu brennen und das Produkt in den Brennmodus zu versetzen.

```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cord and USB cables.
3. Connect one end of the Type-C cable to the OTG port on the product and the other end to the USB port on the computer, then open the RKDevTool software.
4. Hold down the Recovery button and power the product using the DC supply.
5. Wait for the software to indicate that a LOADER device has been detected (as shown below), then release the button.
6. If unsuccessful, repeat steps 2-5.
```

![recovery-flash-tool](/img/general-tutorial/recovery-flash-update.png)

<div className="armsom-image-caption">Wiederherstellungs-Flash-Tool</div>


![Maskrom-Flash-Tool](/img/general-tutorial/maskroot-flash-update.jpg)

<div className="armsom-image-caption">Maskrom-Flash-Tool</div>


Der Brennfortschritt wird rechts angezeigt. Sobald der Vorgang abgeschlossen ist, benachrichtigt Sie das Tool:

![rkdevtool-success](/img/tools/rkdevtool-success.png)

<div className="armsom-image-caption">rkdevtool-success</div>


:::tip
 zur Fehlerbehebung bei Brennfehlern
Wenn während des Brennvorgangs ein „Download Boot Fail“-Fehler oder andere Fehler auftreten (wie unten gezeigt), liegt dies normalerweise an einer schlechten USB-Verbindung, minderwertigen Kabeln oder unzureichender Stromversorgung über den USB-Anschluss des Computers. Versuchen Sie, das USB-Kabel auszutauschen oder einen anderen USB-Anschluss am Computer zu verwenden, um den Fehler zu beheben.

:::

:::note
 Was ist der Unterschied zwischen Maskrom-Modus und Loader-Modus?
* **Maskrom-Modus**: Wenn der Flash noch nicht mit Firmware gebrannt ist, wechselt der Chip für das erste Brennen der Firmware in den Maskrom-Modus. Wenn der Loader-Modus während der Entwicklung nicht ordnungsgemäß startet, kann auch der Maskrom-Modus zum Brennen der Firmware verwendet werden.
* **Loader-Modus**: Dieser Modus wird während des Uboot-Starts ausgelöst, wenn ein bestimmter Pin gedrückt wird. Im Loader-Modus können Firmware-Brennen und -Upgrades durchgeführt werden. Sie können auch einzelne Partitionsbilder brennen, um das Debuggen zu erleichtern.

:::
