---
description: "Offizielle ArmSoM technische Dokumentation für die Verwendung von Bildschirm und Touch. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungshinweise und Referenzen zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Screen&Touch Usage"]
image: /img/armsom-social-card.png
sidebar_label: "12. Bildschirm- und Touch-Nutzung"
slug: /interface-usage/screen
sidebar_position: 12
---

# 12.  Bildschirm- und Touch-Nutzung {#12--screentouch-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">12.1 Mipi-Bildschirm</a><a href="#doc-section-2">12.2 HDMI</a><a href="#doc-section-3">12.3 Typc (DP-Anzeige)</a><a href="#doc-section-4">12.4 Bildschirm-Debugging-Methoden</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 12.1 Mipi-Bildschirm {#121-mipi-screen}

ArmSoM Produkte mit MIPI-DSI unterstützen die Anpassung an die [ArmSoM Anzeige 10 HD] Modul

Schließen Sie die Verkabelung gemäß dem folgenden Diagramm an

![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)

<div className="armsom-image-caption">sige7-display-10-hd</div>


:::caution

Die MIPI-DSI-Schnittstelle unterstützt keine Hot-Swapping-Vorgänge. Schließen Sie den Bildschirm nicht an oder trennen Sie ihn nicht, während das System eingeschaltet ist. Das Anschließen oder Trennen während des Einschaltens kann zu einem Kurzschluss im Stromkreis führen, der dazu führen kann, dass der Schutzmechanismus der Platine automatisch abgeschaltet wird. In schweren Fällen kann es zu einer Beschädigung der Chipschnittstelle oder einem Durchbrennen des Chips kommen.

:::

### 12.1.2 Aktivieren Sie die MIPI-DSI-Kommunikationsschnittstelle {#1212-enable-mipi-dsi-communication-interface}

Die MIPI-DSI-Schnittstelle ist standardmäßig deaktiviert und muss zur Verwendung aktiviert werden

Für Images von Debian 12 und Ubuntu 22.04, die mit dem aktuellen ArmSoM SDK erstellt wurden, wählen Sie eine der folgenden Methoden.

**Menü** — Führen Sie [`sudo armsom-overlay`](/advanced-manual/overlay#menu-config) im Terminal aus. Wählen Sie den MIPI-DSI-Eintrag, der zu Ihrem Board und Ihrer Verkabelung passt. Speichern Sie die Änderungen und starten Sie das Board neu.

**Manuelle Konfiguration** — Öffnen Sie `/boot/uEnv/uEnv.txt` in einem Texteditor und passen Sie das folgende Beispiel an Ihr Board an.

```bash
sudo vi /boot/uEnv/uEnv.txt
```

Am Beispiel der Aktivierung von armsom sige5-display-10hd öffnen Sie armsom sige5-display-10hd wie folgt:

```bash
# Display
dtoverlay=/dtb/overlay/rk3588-armsom-sige7-display-1200x1900-10.1hd-overlay.dtbo
```

Entfernen Sie die `#` Speichern Sie vor dtoverlay und nach der Bearbeitung die Datei und verlassen Sie den Editor, um das System neu zu starten, damit die Konfiguration wirksam wird:

```bash
// Run sync first
armsom@armsom:~$ sync
armsom@armsom:~$ sudo reboot
```

-Überprüfen Sie, ob ArmSoM Display 10 HD aktiviert ist**

Nachdem Sie das Gerätebaum-Plugin armsom-sige7-display-10hd aktiviert haben, starten Sie das Board neu, um den Mipi-DSI-Bildschirm mit den Systembildschirm-/Terminalprotokollen anzuzeigen

:::tip

-F1: Wenn der Strom direkt vom Stromnetz getrennt und neu gestartet wird, kann dies zu unveränderten Dateien oder einem Overlay-Systemstartfehler führen?
-A1: Beim direkten Trennen oder gewaltsamen Herunterfahren kann es vorkommen, dass Dateien nicht rechtzeitig vom Speicher (RAM) auf Speichergeräte (z. B. Festplatten, SSDs) synchronisiert werden. Dies liegt daran, dass Betriebssysteme Daten typischerweise vorübergehend im Speicher speichern und diese Daten regelmäßig auf die Festplatte schreiben. Um dieses Problem zu vermeiden, wird empfohlen, vor dem Herunterfahren den Befehl „sync“ auszuführen, um sicherzustellen, dass alle Daten auf die Festplatte geschrieben wurden, und dann die Verbindung zu trennen oder herunterzufahren.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 12.2 HDMI {#122-hdmi}

HDMI ist standardmäßig aktiviert

|Modell | Sige7 | Sige5 | Sige3 | Sige1 | LM7 (w3) | CM5|
| ----- |  ----- | ------ |----- | ----- |----- |----- |
|Auflösung | 8Kp60 | 4Kp120 | 4Kp60 | 4Kp60 | 8Kp60 | 4Kp120|

1. Verbinden Sie ArmSoM-Produkte und HDMI-Monitore mit HDMI-Kabeln
2. Wenn der HDMI-Monitor nach dem Start des Linux-Systems eine Bildausgabe hat, deutet dies darauf hin, dass die HDMI-Schnittstelle ordnungsgemäß funktioniert

:::tip

Beachten Sie, dass viele Laptops mit einer HDMI-Schnittstelle ausgestattet sind, die HDMI-Schnittstelle des Laptops jedoch im Allgemeinen nur über eine Ausgabefunktion und nicht über die HDMI-In-Funktion verfügt, was bedeutet, dass sie die HDMI-Ausgabe anderer Geräte nicht auf dem Laptop-Bildschirm anzeigen kann.
Wenn Sie den HDMI des Entwicklungsboards mit der HDMI-Schnittstelle Ihres Laptops verbinden möchten, bestätigen Sie bitte zunächst, dass Ihr Laptop die HDMI-Funktion unterstützt.
Wenn HDMI nicht angezeigt wird, prüfen Sie bitte zunächst, ob das von Ihnen verwendete System über eine Desktop-Version verfügt. Handelt es sich um eine Serverversion, ist nur das Terminal zu sehen

:::

#### 12.2.1 HDMI zum VGA-Anzeigetest {#1221-hdmi-to-vga-display-test}
1. Das folgende Zubehör muss vorbereitet werden
-HDMI zu VGA-Konverter
-Ein VGA-Kabel, das die VGA-Schnittstellenanzeige unterstützt

2. Der HDMI-zu-VGA-Anzeigetest läuft wie folgt ab

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

Bei Verwendung von HDMI zur VGA-Anzeige erfordern ArmSoM Sige-Produkte und Linux-Systeme keine Einstellungen, solange die HDMI-Schnittstelle des Entwicklungsboards normal angezeigt werden kann. Sollten beim Testen also Probleme auftreten, überprüfen Sie bitte, ob Probleme mit dem HDMI-zu-VGA-Konverter, dem VGA-Kabel und dem Monitor vorliegen.

:::

<span id="doc-section-3" className="armsom-section-anchor" />

## 12.3 Typc (DP-Anzeige) {#123-typec-dp-display}

Die Unterstützung von DP-Displays hängt von der Platine, dem Carrier-Routing und dem System-Image ab.

|Modell | Sige7 | Sige5 | Sige3 | Sige1 | LM7 (w3) | CM5|
| ----- |  ----- | ------ |----- | ----- |----- |----- |
| Auflösungsgrenze | 7680×4320@30Hz | 4K@120Hz | Kein Typ-C-DP | Kein Typ-C-DP | W3: 7680×4320@30Hz | CM5: 4K@120Hz, Carrier-Routing erforderlich |

Hierbei handelt es sich um Schnittstellenspezifikationsgrenzen und nicht um garantierte Modi für jedes Panel/Bild. LM7 und CM5 sind Module und erfordern einen Träger, der die DP-Signale weiterleitet. Ein Typ-C-Anschluss allein bedeutet noch keine DP-Unterstützung.

1. Verbinden Sie ArmSoM-Produkte und Typc-Displays mit einem Typc-Kabel
2. Wenn nach dem Start des Linux-Systems eine Bildausgabe vom TypeC-Monitor erfolgt, weist dies darauf hin, dass die TypeC-Schnittstelle ordnungsgemäß funktioniert

:::tip

Beachten Sie, dass die TypeC-Ausgabefunktion des ArmSoM-Produkts 5V/2A ist. Für Typ-C-Displays außerhalb dieses Bereichs wird die Verwendung einer externen Stromversorgung empfohlen. Wenn die DP-Schnittstelle des Anzeigegeräts eine externe Stromversorgung benötigt, müssen Sie einen geeigneten Netzadapter finden.
Normalerweise sind in der Bedienungsanleitung eines Anzeigegeräts die Spezifikationen der erforderlichen Stromversorgung angegeben, beispielsweise Spannung, Strom und andere Parameter. Stellen Sie sicher, dass Sie ein Netzteil verwenden, das den Anforderungen entspricht, um eine Beschädigung des Geräts zu vermeiden.

:::

<span id="doc-section-4" className="armsom-section-anchor" />

## 12.4 Bildschirm-Debugging-Methoden {#124-screen-debugging-methods}

### 12.4.1 Mipi-Bildschirm {#1241-mipi-screen}

Beim Debuggen von MIPI-Bildschirmen muss im Allgemeinen besonders auf die Initialisierungssequenz beim Einschalten des Bildschirms geachtet werden (` panel in sequence `) und Ausschalt-Initialisierungssequenz (` panel exit sequence `).

**Vorbereitungsarbeiten**

Beim Erwerb eines neuen MIPI-Bildschirms stellen Bildschirmhersteller normalerweise zwei wichtige Dokumente zur Verfügung: * * Bildschirm-Spezifikationsblatt * * und * * Bildschirminitialisierungssequenz * *. Diese Dokumente sind wichtige Materialien zum Debuggen und Konfigurieren von Bildschirmen. Im Folgenden wird der HD-Bildschirm ArmSoM Display 10 als Beispiel verwendet, um die Verwendung dieser Materialien zu veranschaulichen.

-Bildschirmspezifikationsbuch: Im Bildschirmspezifikationsbuch finden Sie detaillierte Parameter zum Bildschirm, wie Auflösung, Farbtiefe, Schnittstellentyp usw.
-Initialisierungssequenz: Der Bildschirmhersteller stellt eine Initialisierungssequenz bereit, die Steuerbefehle und Zeitvorgaben für den Start des Bildschirms umfasst. Die Initialisierungssequenz umfasst * * Panel nacheinander * * (Einschaltinitialisierung) und * * Panel-Ausgangssequenz * * (Initialisierung beim Ausschalten) Codes. Durch die richtige Konfiguration dieser Sequenzen kann sichergestellt werden, dass der Bildschirm beim Starten und Herunterfahren ordnungsgemäß funktioniert.

Informationen zum HD-Bildschirm ArmSoM Display 10 finden Sie beispielsweise in der entsprechenden Dokumentation [ArmSoM Anzeige 10 HD] (/armsom-display-10-hd).

![mipi-dsi](/img/general-tutorial/interface-usage/mipi-dsi.png)

<div className="armsom-image-caption">mipi-dsi</div>


#### 12.4.1.1.  Debugging-Schrittanalyse {#12411--debugging-step-analysis}

Der Beleuchtungsprozess des Mipi-Bildschirms verwendet ArmSoM-Sige5 als Beispiel, GitHub: [armsom-sige5-display-10hd.dts]( https://github.com/ArmSoM/rockchip-kernel/blob/rk-6.1-rkr4.1/arch/arm64/boot/dts/rockchip/overlay/armsom-sige5-display-10hd.dts )

**Schritt 1: Schalten Sie zunächst die Hintergrundbeleuchtung des Bildschirms ein**

In der Gerätebaumkonfiguration von ArmSoM muss eine Konfiguration zur Hintergrundbeleuchtungssteuerung hinzugefügt werden. Im Folgenden finden Sie die relevanten Schritte zum Konfigurieren der Hintergrundbeleuchtung.

**Konfigurationsknoten für die Hintergrundbeleuchtung**

Gemäß dem Schnittstellenschaltplan des MIPI-Bildschirms ist bekannt, dass die Hintergrundbeleuchtung des Bildschirms durch PWM1 gesteuert wird. Gemäß der Konfigurationsmethode für die Hintergrundbeleuchtung des RK-Bildschirms können wir die folgenden Konfigurationsknoten für die Hintergrundbeleuchtung erhalten:


<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

```dts
backlight: backlight {
    status = "okay";
    compatible = "pwm-backlight";
    pwms = <&pwm1_6ch_1 0 25000 0>;
    brightness-levels = <
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    88  89  90  91  92  93  94  95
    96  97  98  99 100 101 102 103
    104 105 106 107 108 109 110 111
    112 113 114 115 116 117 118 119
    120 121 122 123 124 125 126 127
    128 129 130 131 132 133 134 135
    136 137 138 139 140 141 142 143
    144 145 146 147 148 149 150 151
    152 153 154 155 156 157 158 159
    160 161 162 163 164 165 166 167
    168 169 170 171 172 173 174 175
    176 177 178 179 180 181 182 183
    184 185 186 187 188 189 190 191
    192 193 194 195 196 197 198 199
    200 201 202 203 204 205 206 207
    208 209 210 211 212 213 214 215
    216 217 218 219 220 221 222 223
    224 225 226 227 228 229 230 231
    232 233 234 235 236 237 238 239
    240 241 242 243 244 245 246 247
    248 249 250 251 252 253 254 255
    >;
    default-brightness-level = <200>;
};
```

</details>


Konfigurationsanalyse
```
-Compatible="PWM backlight": Specify that the backlight control is PWM backlight.
-` pwms=<&pwm1_6ch_1 0 25000 0>`: Associate the PWM signal with backlight control, specifying PWM1, frequency 25KHz, and duty cycle as 0.
-Brightness levels: Define the brightness levels of the backlight, where 95 and 200 represent brightness values, 255 represents maximum brightness, and 88 to 255 are effective brightness levels.
-` default brightness level=<200>`: Define the default backlight brightness as 200.
```

**Schritt 2: Konfigurieren Sie die MIPI DSI-Knoten gemäß den Bildschirmspezifikationen und der Initialisierungssequenz**

In Linux-Systemen durchlaufen LCD-Bildschirme typischerweise Initialisierungs- und De-Initialisierungsprozesse. Daher ist es notwendig, den vom Hersteller bereitgestellten Initialisierungscode in die entsprechende DCS-Sequenz (Display Command Set) im DSI-Treiber MIPI umzuwandeln. Da der Hersteller kein Registerhandbuch zur Verfügung gestellt hat, müssen wir nicht wissen, welche Register konkret konfiguriert sind. Zur Konfiguration müssen wir lediglich den Initialisierungssequenzcode in das Gerätebaumformat konvertieren.

Am Beispiel des Doppelbyte-Befehls könnte der Initialisierungscode wie folgt aussehen:

```
Generic_Short_Write_1P(0xB0,0x01);
```

Dieser Code stellt das Senden des Befehls 0x15 mit 2 Bytes Daten „0xB0 0x01“ dar, gefolgt von einer Verzögerung von 5 Millisekunden.

```
SET_GENERIC(4);
W_D(0x21); W_D(0xBF); W_D(0x80); W_D(0x99);
```
Wir werden es in die folgende Konfiguration umwandeln:
```
39 00 04 21 BF 80 99
```

Mit dieser Methode können Benutzer die vom Hersteller bereitgestellten Initialisierungscodes einzeln in DCS-Konfigurationen im Gerätebaum umwandeln und so sicherstellen, dass der Bildschirm normal startet.

Organisieren Sie den Initialisierungssequenzcode wie folgt, um die DCS-Sequenz des RK-Bildschirms zu erhalten



<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

```
panel-init-sequence = [
        15 00 02 B0 01
        15 00 02 C0 26
        15 00 02 C1 10
        15 00 02 C2 0E
        15 00 02 C3 00
        15 00 02 C4 00
        15 00 02 C5 23
        15 00 02 C6 11
        15 00 02 C7 22
        15 00 02 C8 20
        15 00 02 C9 1E
        15 00 02 CA 1C
        15 00 02 CB 0C
        15 00 02 CC 0A
        15 00 02 CD 08
        15 00 02 CE 06
        15 00 02 CF 18
        15 00 02 D0 02
        15 00 02 D1 00
        15 00 02 D2 00
        15 00 02 D3 00
        15 00 02 D4 26
        15 00 02 D5 0F
        15 00 02 D6 0D
        15 00 02 D7 00
        15 00 02 D8 00
        15 00 02 D9 23
        15 00 02 DA 11
        15 00 02 DB 21
        15 00 02 DC 1F
        15 00 02 DD 1D
        15 00 02 DE 1B
        15 00 02 DF 0B
        15 00 02 E0 09
        15 00 02 E1 07
        15 00 02 E2 05
        15 00 02 E3 17
        15 00 02 E4 01
        15 00 02 E5 00
        15 00 02 E6 00
        15 00 02 E7 00
        15 00 02 B0 03
        15 00 02 BE 04
        15 00 02 B9 40
        15 00 02 CC 88
        15 00 02 C8 0C
        15 00 02 C9 07
        15 00 02 CD 01
        15 00 02 CA 40
        15 00 02 CE 1A
        15 00 02 CF 60
        15 00 02 D2 08
        15 00 02 D3 08
        15 00 02 DB 01
        15 00 02 D9 06
        15 00 02 D4 00
        15 00 02 D5 01
        15 00 02 D6 04
        15 00 02 D7 03
        15 00 02 C2 00
        15 00 02 C3 0E
        15 00 02 C4 00
        15 00 02 C5 0E
        15 00 02 DD 00
        15 00 02 DE 0E
        15 00 02 E6 00
        15 00 02 E7 0E
        15 00 02 C2 00
        15 00 02 C3 0E
        15 00 02 C4 00
        15 00 02 C5 0E
        15 00 02 DD 00
        15 00 02 DE 0E
        15 00 02 E6 00
        15 00 02 E7 0E
        15 00 02 B0 06
        15 00 02 C0 A5
        15 00 02 D5 1C
        15 00 02 C0 00
        15 00 02 B0 00
        15 00 02 BD 30

        15 00 02 F9 5C
        15 00 02 C2 14
        15 00 02 C4 14
        15 00 02 BF 15
        15 00 02 C0 0C


        15 00 02 B0 00
        15 00 02 B1 79
        15 00 02 BA 8F

        05 78 01 11
        05 78 01 29
	];
```

</details>



In Kombination mit den Bildschirmparametern im Bildschirmspezifikationsbuch ergibt sich die folgende Konfiguration.
![screen-datasheet](/img/general-tutorial/interface-usage/screen-datasheet.png)

<div className="armsom-image-caption">Bildschirm-Datenblatt</div>


```
disp_timings0: display-timings {
    native-mode = <&dsi1_timing0>;
    dsi1_timing0: timing0 {
    clock-frequency = <160000000>;
    hactive = <1200>;
    vactive = <1920>;
    hfront-porch = <80>;
    hsync-len = <1>;
    hback-porch = <60>;
    vfront-porch = <35>;
    vsync-len = <1>;
    vback-porch = <25>;
    hsync-active = <0>;
    vsync-active = <0>;
    de-active = <0>;
    pixelclk-active = <1>;
    };
};
```

**Schritt 3: Öffnen Sie den entsprechenden DSI-Knoten und verwenden Sie das Startup-Logo**

```bash
//Open the PWM node for backlight
&pwm1_6ch_1 {
    status = "okay";
    pinctrl-names = "active";
    pinctrl-0 = <&pwm1m0_ch1>;
};
	
&mipidcphy0 {
    status = "okay";
};
	
&dsi_in_vp1 {
    status = "okay";
};

&vp1 {
    assigned-clocks = <&cru DCLK_VP1_SRC>;
    assigned-clock-parents = <&cru PLL_VPLL>;
}
	
//Configure DSI to display the startup logo
&route_dsi {
    status = "okay";
};
```

MIPI-DSI-Vorschau
![display-armsom-10-hd](/img/general-tutorial/interface-usage/display-armsom-10-hd.jpeg)

<div className="armsom-image-caption">display-armsom-10-hd</div>


#### 12.4.1.2 Debuggen {#12412-debugging}

Sie können den Status von VOP mit dem folgenden Befehl abfragen:

```bash
cat /sys/kernel/debug/dri/0/summary
```
Der erhaltene VOP-Status ist in der folgenden Abbildung dargestellt:
![display-vop](/img/general-tutorial/interface-usage/display-vop.png)

<div className="armsom-image-caption">display-vop</div>

-Video Portx: Tabelle mit dem aktuellen Status des Video Ports
- Anschluss: Die Ausgangsschnittstelle, die derzeit mit dem Video-Port verbunden ist
- Anzeigemodus: Aktueller Ausgabezeitpunkt des Video-Ports
- Clusterx-winx(Esmartx-winx): Layer-Info 

### 12.4.2 DP-Bildschirm {#1242-dp-screen}
Die ArmSoM-W3-Hardware verfügt über einen Typ-C-Schnittstellenausgang DP mit einer Auflösung von bis zu 7680×4320@30Hz (RK3588 Datenblatt V1.5) ， Die PHY-Verbindungsgeschwindigkeit kann 8.1Gbps/Spur erreichen.

#### 12.4.2.1 DTS-Konfiguration {#12421-dts-configuration}

Die Konfiguration des DP-Controllers ist wie folgt:

```bash
&dp0 {
    status = "okay";
};
&dp0_in_vp2 {
    status = "okay";
};
```

Die PHY-Konfiguration ist wie folgt:
```bash
&usbdp_phy0 {
&usbdp_phy0 {
	status = "okay";
	orientation-switch;
	svid = <0xff01>;
	sbu1-dc-gpios = <&gpio4 RK_PA6 GPIO_ACTIVE_HIGH>;
	sbu2-dc-gpios = <&gpio4 RK_PA7 GPIO_ACTIVE_HIGH>;

	port {
		#address-cells = <1>;
		#size-cells = <0>;
		usbdp_phy0_orientation_switch: endpoint@0 {
			reg = <0>;
			remote-endpoint = <&usbc0_orien_sw>;
		};

		usbdp_phy0_dp_altmode_mux: endpoint@1 {
			reg = <1>;
			remote-endpoint = <&dp_altmode_mux>;
		};
	};
};
```

**Typ-C-Schnittstellenkonfiguration PD-Chip**

Die Typ-C-Schnittstelle muss den Spur- und HPD-Status durch CC-Erkennung und PD-Aushandlung des Typ-C konfigurieren, daher muss auch der PD-Chip konfiguriert werden
(Derzeit befinden sich PD-Chips wie fusb302 und husb311):

<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

```bash
&i2c4 {
	status = "okay";
	pinctrl-names = "default";
	pinctrl-0 = <&i2c4m1_xfer>;

	usbc0: fusb302@22 {
		compatible = "fcs,fusb302";
		reg = <0x22>;
		interrupt-parent = <&gpio3>;
		interrupts = <RK_PB4 IRQ_TYPE_LEVEL_LOW>;
		int-n-gpios = <&gpio3 RK_PB4 GPIO_ACTIVE_LOW>;
		pinctrl-names = "default";
		pinctrl-0 = <&usbc0_int>;
		//vbus-supply = <&vcc12v_dcin>;
		vbus-supply = <&vbus5v0_typec>;
		status = "okay";

		ports {
			#address-cells = <1>;
			#size-cells = <0>;

			port@0 {
				reg = <0>;
				usbc0_role_sw: endpoint@0 {
					remote-endpoint = <&dwc3_0_role_switch>;
				};
			};
		};

		usb_con: connector {
			compatible = "usb-c-connector";
			label = "USB-C";
			data-role = "dual";
			power-role = "dual";
			try-power-role = "sink";
			op-sink-microwatt = <1000000>;
			sink-pdos =
				<PDO_FIXED(5000, 3000, PDO_FIXED_USB_COMM)
				 PDO_FIXED(9000, 3000, PDO_FIXED_USB_COMM)
				 PDO_FIXED(12000, 3000, PDO_FIXED_USB_COMM)>;
			source-pdos =
				<PDO_FIXED(5000, 3000, PDO_FIXED_USB_COMM)>;

			altmodes {
				#address-cells = <1>;
				#size-cells = <0>;

				altmode@0 {
					reg = <0>;
					svid = <0xff01>;
					vdo = <0xffffffff>;
				};
			};

			ports {
				#address-cells = <1>;
				#size-cells = <0>;

				port@0 {
					reg = <0>;
					usbc0_orien_sw: endpoint {
						remote-endpoint = <&usbdp_phy0_orientation_switch>;
					};
				};

				port@1 {
					reg = <1>;
					dp_altmode_mux: endpoint {
						remote-endpoint = <&usbdp_phy0_dp_altmode_mux>;
					};
				};
			};
		};
	};
};
```

</details>


**Konfigurieren Sie das DP-Startlogo**

```bash
&route_dp0 {
    status = "okay";
    connect = <&vp2_out_dp0>;
};
```

Es ist zu beachten, dass das Verbindungsattribut dieser Konfiguration es DP ermöglicht, VOP-Port2 während der U-Boot-Phase zu binden. Daher sollte die Konfiguration in dtsi es DP ermöglichen, VOP-Port2 zu binden:

```bash
&dp0_in_vp2 {
    status = "okay";
};
```

:::tip

Verwenden Sie derzeit nicht das DP-Startup-Logo mit Typ-C-Schnittstelle!

:::

#### 12.4.2.2 Debuggen {#12422-debugging}
**Überprüfen Sie den Status des Steckers:**
Im Verzeichnis/sys/class/drm können Sie die verschiedenen vom Treiber registrierten Karten sehen, wobei card0-DP-1 DP-Anzeigegeräte sind

```bash
armsom@armsom:~$  ls /sys/class/drm/
card0  card0-DP-1  card0-HDMI-A-1  card0-Writeback-1  card1  renderD128  renderD129  version
```

Am Beispiel von Karte0-DP-1 wird der folgende Inhalt aufgezeichnet:

```bash
armsom@armsom:~$  ls /sys/class/drm/card0-DP-1/
device  dpms  edid  enabled  modes  power  status  subsystem  uevent
```

**Aktivieren, um den aktivierten Status anzuzeigen:**

```bash
armsom@armsom:~$  cat /sys/class/drm/card0-DP-1/enabled
disabled
```

**Statusansicht Verbindungsstatus:**

```bash
armsom@armsom:~$  cat /sys/class/drm/card0-DP-1/status
disconnected
```

**Obligatorisches Aktivieren/Deaktivieren von DP**

```bash
#Mandatory ban on DP
rk3588_s:/ # echo off > /sys/class/drm/card0-DP-1/status
#Mandatory Enable DP
rk3588_s:/ # echo on > /sys/class/drm/card0-DP-1/status
#Restore hot plug detection
rk3588_s:/ # echo detect > /sys/class/drm/card0-DP-1/status
```

###12.4.3 HDMI Bildschirm

**DTS-Konfiguration im Zusammenhang mit HDMI**

- kernel\arch\arm64\boot\dts\rockchip\rk3588-armsom-w3.dts


<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

```bash
//Enable HDMI0 function
&hdmi0 {
    status = "okay";
};

//Open hardware phy for HDMI0
&hdptxphy_hdmi0 {
    status = "okay";
};

//Configure HDMI0 to VP0
&hdmi0_in_vp0 {
    status = "okay";
};

//Open HDMI0 audio output
&hdmi0_sound {
    status = "okay";
};

//Configure HDMI0 to display the startup logo
&route_hdmi0 {
    status = "okay";
};

//Open the hdmi1 function
&hdmi1 {
    status = "okay";
};

//Open the hardware phy of hdmi1
&hdptxphy_hdmi1 {
    status = "okay";
};

//Configure HDMI1 to VP1
&hdmi1_in_vp1 {
    status = "okay";
};

//Open HDMI1 audio output
&hdmi1_sound {
    status = "okay";
};

//Configure HDMI1 to display the boot logo on top
&route_hdmi1 {
    status = "okay";
};
```

</details>

