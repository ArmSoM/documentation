---
description: "Offizielle ArmSoM technische Dokumentation für die PCIe-Nutzung. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungshinweise und Referenzen zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "PCIe Usage"]
image: /img/armsom-social-card.png
sidebar_label: "16. PCIe Verwendung"
slug: /interface-usage/pcie
sidebar_position: 16
---

# 16. PCIe Verwendung {#16-pcie-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">16.1 Einführung in PCIe</a><a href="#doc-section-2">16.2 PCIe Controller auf RK3588</a><a href="#doc-section-3">16.3 RK3588 DTS-Konfiguration</a><a href="#doc-section-4">16.4 So verwenden Sie PCIe-Geräte</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 16.1 Einführung in PCIe {#161-introduction-to-pcie}

PCIe (Peripheral Component Interconnect Express) ist ein serieller Hochgeschwindigkeitsschnittstellenstandard, der zur Verbindung des Motherboards und externer Geräte verwendet wird. Es ist der Nachfolger der PCI-Technologie und zielt darauf ab, eine höhere Bandbreite und eine bessere Leistung bereitzustellen.

- Hochgeschwindigkeitsübertragung: Die PCIe-Schnittstelle bietet einen Hochgeschwindigkeits-Datenübertragungskanal, der zum Anschluss verschiedener Hardwaregeräte wie Grafikkarten, Speichergeräte, Netzwerkadapter usw. verwendet werden kann. Die Geschwindigkeit wird normalerweise in der Anzahl der pro Sekunde übertragenen Datenbits ausgedrückt (z. B. PCIe x1, x4, x8, x16 usw.), und die Bandbreite jedes Kanals kann nach Bedarf erweitert werden.
- Punkt-zu-Punkt-Verbindung: PCIe verwendet eine Punkt-zu-Punkt-Verbindungsarchitektur, was bedeutet, dass jedes Gerät direkt mit dem PCIe-Steckplatz auf dem Motherboard verbunden ist, ohne die Bandbreite mit anderen Geräten zu teilen. Dies trägt dazu bei, die Latenz zu reduzieren und die Leistung zu verbessern.
- Hot-Plug-Unterstützung: Die PCIe-Schnittstelle unterstützt Hot-Plugging, sodass Benutzer PCIe-Geräte hinzufügen oder entfernen können, während der Computer läuft, ohne dass der Computer neu gestartet werden muss.
- Breite Anwendung: Die PCIe-Schnittstelle wird häufig zum Anschluss von Grafikkarten, Solid-State-Laufwerken (SSDs), Erweiterungskarten, Netzwerkadaptern und anderen Hochleistungsgeräten verwendet. Dadurch können Computerbenutzer die Leistung und Funktionalität des Systems nach Bedarf erweitern und aktualisieren.

Zusammenfassend lässt sich sagen, dass PCIe ein schneller, flexibler und weit verbreiteter serieller Schnittstellenstandard ist, der in modernen Computersystemen eine entscheidende Rolle spielt und eine zuverlässige Lösung für den Anschluss verschiedener externer Geräte bietet.

<span id="doc-section-2" className="armsom-section-anchor" />

## 16.2 PCIe Controller auf RK3588 {#162-pcie-controllers-on-rk3588}

- RK3588 verfügt über insgesamt 5 PCIe Controller mit derselben Hardware-IP, aber unterschiedlichen Konfigurationen. Einer davon ist ein 4-Lane-DM-Modus, der die Verwendung als EP unterstützt, während die anderen 2-Lane- und 3 1-Lane-Controller nur als RCs verwendet werden können.
- RK3588 hat zwei Arten von PCIe PHYs, von denen einer ein PCIe 3.0 PHY mit 2 Ports und 4 Lanes ist, während der andere ein PCIe 2.0 PHY mit ist 3-Ports, die jeweils eine 2.0 1-Lane sind, kombiniert mit SATA und USB.
- Die 4 Spuren des PCIe 3.0 PHY können je nach tatsächlichem Bedarf aufgeteilt werden, und nach der Aufteilung muss der entsprechende Controller sinnvoll konfiguriert werden. Alle Konfigurationen werden im DTS vorgenommen, ohne dass der Treiber geändert werden muss.
  ![pcie-control](/img/general-tutorial/interface-usage/pcie-control.png)

Die Hardwareressourcen von RK3588 PCIe und die entsprechenden Beziehungen zwischen den PCIe Controller-Knoten und PHY-Knoten in der Software sind in der folgenden Abbildung dargestellt:

![pcie-node](/img/general-tutorial/interface-usage/pcie-node.png)

<div className="armsom-image-caption">PCIe-Knoten</div>


<span id="doc-section-3" className="armsom-section-anchor" />

## 16.3 RK3588 DTS-Konfiguration {#163-rk3588-dts-configuration}

### 16.3.1 PCIe Schnittstellen auf ArmSoM-W3 {#1631-pcie-interfaces-on-armsom-w3}

- Hier verwenden wir das Entwicklungsboard ArmSoM-W3 als Beispiel, um die PCIe-Konfiguration von RK3588 zu erläutern.
- Das ArmSoM-W3-Entwicklungsboard verfügt über eine 1 PCIe 3.0 x4-Schnittstelle und zwei PCIe 2.0-Schnittstellen, wie in der Abbildung dargestellt:

![pcie-armsom-w3](/img/general-tutorial/interface-usage/pcie-armsom-w3.png)

<div className="armsom-image-caption">pcie-armsom-w3</div>


### 16.3.2 PCIe-bezogene DTS-Konfiguration auf dem ArmSoM-W3-Entwicklungsboard: {#1632-pcie-related-dts-configuration-on-the-armsom-w3-development-board}

Im Allgemeinen sind gemäß dem Schaltplan die Stromversorgungs-Pins, Reset-Pins sowie der richtige PCIe-Controller-Knoten und PHY-Knoten im DTS konfiguriert.

- Konfigurieren Sie in kernel/arch/arm64/boot/dts/rockchip/rk3588-armsom-w3.dts wie folgt:


<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

```bash
/ {
	vcc12v_dcin: vcc12v-dcin {
		compatible = "regulator-fixed";
		regulator-name = "vcc12v_dcin";
		regulator-always-on;
		regulator-boot-on;
		regulator-min-microvolt = <12000000>;
		regulator-max-microvolt = <12000000>;
	};

	vcc5v0_sys: vcc5v0-sys {
		compatible = "regulator-fixed";
		regulator-name = "vcc5v0_sys";
		regulator-always-on;
		regulator-boot-on;
		regulator-min-microvolt = <5000000>;
		regulator-max-microvolt = <5000000>;
		vin-supply = <&vcc12v_dcin>;
	};

	vcc3v3_pcie2x1l0: vcc3v3-pcie2x1l0 {
		compatible = "regulator-fixed";
		regulator-name = "vcc3v3_pcie2x1l0";
		regulator-min-microvolt = <3300000>;
		regulator-max-microvolt = <3300000>;
		enable-active-high;
		regulator-boot-on;
		regulator-always-on;
		gpios = <&gpio1 RK_PD2 GPIO_ACTIVE_HIGH>;
		startup-delay-us = <50000>;
		vin-supply = <&vcc5v0_sys>;
	};

	vcc3v3_pcie2x1l2: vcc3v3-pcie2x1l2 {
		compatible = "regulator-fixed";
		regulator-name = "vcc3v3_pcie2x1l2";
		regulator-min-microvolt = <3300000>;
		regulator-max-microvolt = <3300000>;
		startup-delay-us = <5000>;
		vin-supply = <&vcc_3v3_s3>;
	};

	vcc3v3_pcie30: vcc3v3-pcie30 {
		compatible = "regulator-fixed";
		regulator-name = "vcc3v3_pcie30";
		regulator-min-microvolt = <3300000>;
		regulator-max-microvolt = <3300000>;
		enable-active-high;
		gpios = <&gpio1 RK_PA4 GPIO_ACTIVE_HIGH>;
		startup-delay-us = <5000>;
		vin-supply = <&vcc5v0_sys>;
	};
}

&pcie2x1l0 {
	reset-gpios = <&gpio4 RK_PA5 GPIO_ACTIVE_HIGH>;
	vpcie3v3-supply = <&vcc3v3_pcie2x1l0>;
	status = "okay";
};

&pcie2x1l2 {
	reset-gpios = <&gpio3 RK_PB0 GPIO_ACTIVE_HIGH>;
	vpcie3v3-supply = <&vcc3v3_pcie2x1l2>;
	status = "okay";
};

&combphy1_ps {
	status = "okay";
};

&pcie30phy {
	rockchip,pcie30-phymode = <PHY_MODE_PCIE_AGGREGATION>;
	status = "okay";
};

&pcie3x4 {
	reset-gpios = <&gpio4 RK_PB6 GPIO_ACTIVE_HIGH>;
	vpcie3v3-supply = <&vcc3v3_pcie30>;
	status = "okay";
};
```

</details>


- pcie30phy, combphy1_ps: PHY-Knoten

- pcie3x4, pcie2x1l0, pcie2x1l2: PCIe Controller-Knoten

- reset-gpios: Pin-Attribut zurücksetzen

- vcc3v3_pcie2x1l0, vcc3v3_pcie2x1l2, vcc3v3_pcie30: Stromversorgungs-Pin-Knoten

<span id="doc-section-4" className="armsom-section-anchor" />

## 16.4 So verwenden Sie PCIe-Geräte {#164-how-to-use-pcie-devices}

Ausführen der `lspci` Der Befehl listet Informationen zu allen PCI-Geräten auf, einschließlich Hersteller, Modell, PCI-Adresse usw. Die Ausgabe erfolgt normalerweise in Textform und sortiert nach Busadresse (BDF: Bus, Gerät, Funktion).

```bash
armsom@armsom:~$ lspci
0000:00:00.0 PCI bridge: Rockchip Electronics Co., Ltd Device 3588 (rev 01)
0000:01:00.0 Non-Volatile memory controller: Intel Corporation NVMe Optane Memory Series
0002:20:00.0 PCI bridge: Rockchip Electronics Co., Ltd Device 3588 (rev 01)
0002:21:00.0 Ethernet controller: Realtek Semiconductor Co., Ltd. RTL8125 2.5GbE Controller (rev 05)
0003:30:00.0 PCI bridge: Rockchip Electronics Co., Ltd Device 3588 (rev 01)
0003:31:00.0 Network controller: Broadcom Inc. and subsidiaries Device 449d (rev 02)
0004:40:00.0 PCI bridge: Rockchip Electronics Co., Ltd Device 3588 (rev 01)
0004:41:00.0 Ethernet controller: Realtek Semiconductor Co., Ltd. RTL8125 2.5GbE Controller (rev 05)
```

Die PCIe-Schnittstelle wird häufig zum Anschluss von Hochgeschwindigkeits-Solid-State-Laufwerken (SSDs) verwendet. Hier verwenden wir den Non-Volatile Memory (NVMe)-Controller der Intel Corporation als Beispiel, um die Verwendung des NVMe-Controllers zu erläutern.

### 16.4.1 Verwendung des NVMe Controllers {#1641-using-the-nvme-controller}

1. Überprüfen Sie, ob das Gerät NVMe erkannt wird:

  - Führen Sie den folgenden Befehl aus, um zu überprüfen, ob das System das NVMe-Gerät richtig erkennt:

```bash
armsom@armsom:/$  lspci | grep NVMe
0000:01:00.0 Non-Volatile memory controller: Intel Corporation NVMe Optane Memory Series
```

Wenn Sie Informationen zu einem NVMe-Gerät im Zusammenhang mit der Intel Corporation sehen, bedeutet dies, dass das Gerät erkannt wurde.

2. Suchen Sie den Geräteknoten:

```bash
ls /dev/nvme*
/dev/nvme0  /dev/nvme0n1
```

3. Sehen Sie sich die Partitionsinformationen des Geräts an:

```bash
armsom@armsom:/$ lsblk
NAME         MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
mmcblk0      179:0    0 58.3G  0 disk
├─mmcblk0p1  179:1    0    4M  0 part
├─mmcblk0p2  179:2    0    4M  0 part
├─mmcblk0p3  179:3    0   64M  0 part
├─mmcblk0p4  179:4    0  128M  0 part
├─mmcblk0p5  179:5    0   32M  0 part
├─mmcblk0p6  179:6    0   14G  0 part
├─mmcblk0p7  179:7    0  128M  0 part
└─mmcblk0p8  179:8    0 43.9G  0 part
mmcblk0boot0 179:32   0    4M  1 disk
mmcblk0boot1 179:64   0    4M  1 disk
mmcblk1      179:96   0 29.7G  0 disk
├─mmcblk1p1  179:97   0  512M  0 part /boot/firmware
└─mmcblk1p2  179:98   0 29.2G  0 part /
nvme0n1      259:0    0 13.4G  0 disk /mnt
```


   NVMe-Geräte werden normalerweise im Format /dev/nvmeXnY dargestellt, wobei X die Nummer des NVMe-Geräts und Y die Partitionsnummer ist. In diesem Fall lautet der Gerätename NVMe nvme0n1.

4. Als EXT4-Dateisystem formatieren (führen Sie den Formatierungsvorgang entsprechend Ihren Anforderungen aus)

```bash
sudo mkfs.ext4 /dev/nvme0n1
```

5. Montieren Sie das Gerät

```bash
armsom@armsom:~$ sudo mount /dev/nvme0n1 /mnt
```

6. Zeigen Sie den Mount-Pfad an

```bash
df -h
/dev/nvme0n1     14G   24K   13G   1% /mnt
```

oder

```bash
cat /proc/mounts  | grep nvme
/dev/nvme0n1 /mnt ext4 rw,relatime 0 0
```


7. Hängen Sie das Gerät aus


```bash
umount /mnt
```

### 16.4.2 Lese- und Schreibgeschwindigkeitstest {#1642-read-and-write-speed-test}


 Verwenden Sie den Befehl dd für Lese- und Schreibtests:

  - Testbefehl schreiben:

```
sudo dd if=/dev/zero of=/dev/nvme0n1 bs=1M count=1000
```

Der if-Parameter ist die Eingabedatei (normalerweise /dev/zero, wird für Schreibtests verwendet), der of-Parameter ist die Ausgabedatei (normalerweise Ihr NVMe-Gerät), der bs-Parameter ist die Blockgröße und der count-Parameter ist die Anzahl der auszuführenden Blöcke.

 -  Testbefehl lesen:

```
sudo dd if=/dev/nvme0n1 of=/dev/null bs=1M count=1000
```

Die Lese- und Schreibleistung kann durch verschiedene Faktoren beeinflusst werden, darunter das Gerätemodell, die Hardwarekonfiguration und die Testbedingungen.
