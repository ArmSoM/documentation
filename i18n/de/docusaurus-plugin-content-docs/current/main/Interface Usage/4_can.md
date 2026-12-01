---
description: "Offizielle ArmSoM technische Dokumentation für die CAN-Nutzung. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungshinweise und Referenzen zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "CAN Usage"]
image: /img/armsom-social-card.png
sidebar_label: "4. CAN Verwendung"
sidebar_position: 4
---

# 4. CAN Verwendung {#4-can-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">4.1 Einführung in CAN</a><a href="#doc-section-2">4.2 Beispiel für die Verwendung von CAN</a><a href="#doc-section-3">4.3 CAN Kommunikationstest</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 4.1 Einführung in CAN {#41-introduction-to-can}

Das CAN-Protokoll wurde in den 1980-Jahren von Bosch entwickelt, um den Anforderungen der Automobilindustrie gerecht zu werden. Im Laufe der Zeit wurde es auch in anderen Bereichen weit verbreitet. CAN ist ein nachrichtenbasiertes Kommunikationsprotokoll, das es mehreren Geräten ermöglicht, über einen Bus zu kommunizieren. Jedes Gerät (Knoten) kann Nachrichten an den Bus senden und alle Geräte können diese Nachrichten empfangen.

**Hauptmerkmale:**
- **Multimaster**: CAN ist ein Multi-Master-Bussystem, bei dem alle Knoten die Kommunikation initiieren können.
- **Echtzeitfähigkeit**: Das CAN-Protokoll ist Echtzeit und eignet sich daher für Anwendungen mit hoher Zeitsensibilität.
- **Fehlertoleranz**: CAN verfügt über eine starke Fehlererkennung und Fehlertoleranz, sodass es auch in rauen Umgebungen zuverlässig funktioniert.
- **Priorität**: Die Nachrichtenpriorität wird durch die Nachrichten-ID bestimmt. Je niedriger die ID, desto höher die Priorität.

<span id="doc-section-2" className="armsom-section-anchor" />

## 4.2 Beispiel für die Verwendung von CAN {#42-example-of-using-can}

### 4.2.1 CAN Pins {#421-can-pins}

Für das Beispiel ArmSoM-Sige7 ist die Position von CAN im 40-Pin-Header wie folgt:

[Sige7 40PIN Pinbelegung](/de/interface-usage/40pin#16-armsom-sige7)

| Schnittstelle | Pin        | Funktion           |
|-----------|------------|--------------------|
| CAN1_TX_M1 | 3          | CAN1_M1 Datenübertragungs-Pin |
| CAN1_RX_M1 | 5          | CAN1_M1 Datenempfangs-Pin |
| CAN1_RX_M0 | 12         | CAN1_M0 Datenübertragungs-Pin |
| CAN1_TX_M0 | 35         | CAN1_M0 Datenempfangs-Pin |

### 4.2.2 Hardware-Verbindungen {#422-hardware-connections}
Verbindungen zwischen CAN Modulen: **CAN_TX** verbindet sich mit **CAN_TX**, und **CAN_RX** verbindet sich mit **CAN_RX**.

![can-real](/img/general-tutorial/interface-usage/can-real.png)

<div className="armsom-image-caption">kann-echt</div>


### 4.2.3 Kernel-Konfiguration {#423-kernel-configuration}

- **rockchip_linux_defconfig** Konfiguration:
```bash
CONFIG_CAN=y
CONFIG_CAN_DEV=y
CONFIG_CAN_ROCKCHIP=y
CONFIG_CANFD_ROCKCHIP=y
```

- Kernel-Konfiguration:
```bash
cd kernel
make ARCH=arm64 menuconfig
make savedefconfig
```

- Wählen Sie: 
  - **Netzwerkunterstützung** → **CAN Bus-Subsystem-Unterstützung** (`*`)
  - **CAN Gerätetreiber** (`*`) → **Plattform-CAN-Treiber mit Netlink-Unterstützung** (`*`)

![can-config](/img/general-tutorial/interface-usage/can-config.png)

<div className="armsom-image-caption">can-config</div>


### 4.2.4 DTS-Knotenkonfiguration {#424-dts-node-configuration}

**Hauptparameter**:
- **unterbricht**: Interrupt-Signal, das generiert wird, wenn eine Konvertierung abgeschlossen ist.
- **Uhr**: Uhreigenschaften, die zum Ansteuern des Uhrschalters verwendet werden, und die Reset-Eigenschaft wird zum Zurücksetzen des Busses verwendet.
- **pinctrl**: Konfiguriert die CAN-bezogenen Pin-Einstellungen und das Funktionsmultiplexing.

```bash
/* can1 */
&can1 {
    compatible = "rockchip,can-2.0";
    reg = <0x0 0xfea60000 0x0 0x1000>;
    interrupts = <GIC_SPI 342 IRQ_TYPE_LEVEL_HIGH>;
    clocks = <&cru CLK_CAN1>, <&cru PCLK_CAN1>;
    clock-names = "baudclk", "apb_pclk";
    resets = <&cru SRST_CAN1>, <&cru SRST_P_CAN1>;
    reset-names = "can", "can-apb";
    tx-fifo-depth = <1>;
    rx-fifo-depth = <6>;
    status = "okay";
    assigned-clocks = <&cru CLK_CAN1>;
    assigned-clock-rates = <200000000>;
    pinctrl-names = "default";
    pinctrl-0 = <&can1m0_pins>;  // Configured according to the schematic
};
```

- `compatible = "rockchip,can-1.0"` wird verwendet, um den Controller-Treiber CAN abzugleichen.
- `compatible = "rockchip,can-2.0"` wird zur Anpassung an den CANFD-Controller-Treiber verwendet.
- `assigned-clock-rates` wird verwendet, um die Taktrate CAN zu konfigurieren. Wenn die CAN-Bitrate kleiner oder gleich 3 Mbps ist, wird empfohlen, den CAN-Takt auf 100 MHz einzustellen, um stabilere Signale zu erhalten. Für Bitraten über 3 Mbps ist ein 200 MHz-Takt ausreichend.
- **pinctrl** Konfiguration: Konfigurieren Sie entsprechend dem tatsächlichen Platinenlayout die `can_h` und `can_l` Pins für die CAN-Funktionalität.

### 4.2.5 Aktivieren der CAN Kommunikationsschnittstelle {#425-enabling-can-communication-interface}

Standardmäßig ist die CAN-Schnittstelle deaktiviert und muss zur Verwendung aktiviert werden.

Im Betriebssystem Ubuntu/debian ist /boot/uEnv/uEnv. Die TXT-Datei wird zum Konfigurieren von Systemstartparametern und Gerätebaum-Plugins verwendet. Sie können die CAN-Gerätebaumüberlagerung aktivieren oder deaktivieren, indem Sie diese Datei bearbeiten, um sicherzustellen, dass der CAN-Bus beim Booten korrekt geladen wird.

**Zum Überprüfen oder Aktivieren der CAN-bezogenen Gerätebaum-Overlays**, befolgen Sie diese Schritte:

**Gerätebaum-Overlay-Konfiguration anzeigen**:
Datei öffnen: Öffnen Sie /boot/uEnv/uEnv. txt-Datei über das Terminal.

Um das zu aktivieren `rk3588-can1-m1`, fügen Sie die folgende Zeile hinzu (als Beispiel):

```
dtoverlay=/dtb/overlay/rk3588-armsom-can1-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c0-m1.dtbo
```

Entfernen Sie die `#` Speichern Sie vor dtoverlay und nach der Bearbeitung die Datei und verlassen Sie den Editor, um das System neu zu starten, damit die Konfiguration wirksam wird:

```bash
armsom@armsom:/boot$ sudo vi /boot/uEnv/uEnvarmsom-sige7.txt
cmdline="earlyprintk console=ttyFIQ0 console=tty1 consoleblank=0 loglevel=7 roott
wait rw rootfstype=ext4"

enable_uboot_overlays=1
#overlay_start

#40pin
#dtoverlay=/dtb/overlay/rk3588-armsom-can1-m0.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-can1-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c0-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c1-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c3-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c7-m3.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c8-m4.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm2-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm3-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm5-m2.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm6-m2.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm7-m3.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm8-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm12-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm13-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm13-m2.dtbo
```

Nachdem Sie die oben genannten Änderungen vorgenommen haben, starten Sie das System neu
```
armsom@armsom:/boot$ sync
armsom@armsom:/boot$ sudo reboot
```

:::tip
- F: Wenn das System durch direktes Ausschalten neu gestartet wird, ist es dann möglich, dass Dateien nicht aktualisiert werden oder das Overlay-System nicht startet?
- A: Wenn Sie plötzlich die Stromversorgung unterbrechen oder ein Herunterfahren erzwingen, besteht das Risiko, dass Dateien möglicherweise nicht ordnungsgemäß vom Arbeitsspeicher (RAM) mit dem Speichergerät (z. B. Festplatte oder SSD) synchronisiert werden. Dies liegt daran, dass das Betriebssystem normalerweise Daten im Speicher zwischenspeichert und sie regelmäßig auf die Festplatte schreibt. Um dieses Problem zu vermeiden, wird empfohlen, vor dem Herunterfahren den Befehl „sync“ auszuführen und sicherzustellen, dass alle Daten auf die Festplatte geschrieben werden, bevor der Strom abgeschaltet oder heruntergefahren wird.

:::

<span id="doc-section-3" className="armsom-section-anchor" />

## 4.3 CAN Kommunikationstest {#43-can-communication-testing}

- **Überprüfen Sie aktuelle Netzwerkgeräte**:
```bash
ifconfig -a
```

- **Start CAN**:
```bash
ip link set can0 down    # Disable CAN interface
ip link set can0 type can bitrate 500000   # Set bitrate to 500 Kbps
ip -details -statistics link show can0    # Show can0 details
ip link set can0 up      # Enable CAN interface
```

- **Senden Sie CAN Nachrichten**:
```bash
cansend can0 123#DEADBEEF            # Send (Standard Frame, Data Frame, ID: 123, Data: DEADBEEF)
cansend can0 123#R                   # Send (Standard Frame, Remote Frame, ID: 123)
cansend can0 00000123#12345678       # Send (Extended Frame, Data Frame, ID: 00000123, Data: DEADBEEF)
cansend can0 00000123#R              # Send (Extended Frame, Remote Frame, ID: 00000123)
```

- **Empfangen Sie CAN Nachrichten**:
```bash
candump can0       # Dump CAN messages from can0
```
