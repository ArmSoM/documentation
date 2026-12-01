---
description: "Documentación técnica oficial ArmSoM para uso de pantalla y tacto. Encuentre especificaciones de productos, pasos de configuración, guías de uso y referencias de desarrollo integradas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Screen&Touch Usage"]
image: /img/armsom-social-card.png
sidebar_label: "12. Uso de pantalla y tacto"
slug: /interface-usage/screen
sidebar_position: 12
---

# 12.  Uso de pantalla y tacto {#12--screentouch-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">12.1 Pantalla Mipi</a><a href="#doc-section-2">12.2 HDMI</a><a href="#doc-section-3">12.3 tipoc (pantalla DP)</a><a href="#doc-section-4">12.4 Métodos de depuración de pantalla</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 12.1 Pantalla Mipi {#121-mipi-screen}

Los productos ArmSoM con MIPI-DSI admiten la adaptación al [ArmSoM Pantalla 10 HD] módulo

Conecte el cableado según el siguiente diagrama.

![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)

<div className="armsom-image-caption">sige7-display-10-hd</div>


:::caution
precaución
La interfaz MIPI-DSI no admite operaciones de intercambio en caliente. No conecte ni desconecte la pantalla de visualización mientras el sistema esté encendido. Conectar o desconectar durante el encendido puede provocar un cortocircuito en el circuito, lo que puede provocar que el mecanismo de protección de la placa se apague automáticamente. En casos graves, puede dañar la interfaz del chip o quemar el chip.

:::

### 12.1.2 Habilitar MIPI-Interfaz de comunicación DSI {#1212-enable-mipi-dsi-communication-interface}

La interfaz MIPI-CSI está desactivada de forma predeterminada y debe habilitarse para poder usarse

En el sistema operativo Ubuntu/debian, el archivo/boot/uEnv/uEnv. El archivo txt se utiliza para configurar los parámetros de inicio del sistema y los complementos del árbol de dispositivos.

Si desea verificar o habilitar los complementos del árbol de dispositivos relacionados con MIPI-DSI, puede seguir estos pasos:

-* * Ver la configuración del complemento del árbol de dispositivos **

Abrir archivo: abra /boot/uEnv/uEnv. txt a través de la terminal, por ejemplo:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

Tomando la activación dearmsom sige5-display-10hd como ejemplo, abraarmsom sige5-display-10hd de la siguiente manera:

```bash
# Display
dtoverlay=/dtb/overlay/rk3588-armsom-sige7-display-1200x1900-10.1hd-overlay.dtbo
```

Retire el `#` antes de dtoverlay, después de editar, guarde el archivo y salga del editor para reiniciar el sistema y que la configuración surta efecto:

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

-Verifique si ArmSoM Pantalla 10 HD está habilitado**

Después de habilitar el complemento del árbol de dispositivos armsom-sige7-display-10hd, reinicie la placa para ver la pantalla mipi DSI que muestra los registros de pantalla/terminal del sistema.

:::tip

-P1: Si la alimentación se desconecta y se reinicia directamente, ¿pueden producirse archivos no modificados o una falla en el inicio del sistema superpuesto?
-R1: Al desconectar directamente o forzar el apagado, puede haber una situación en la que los archivos no se sincronicen desde la memoria (RAM) a los dispositivos de almacenamiento (como discos duros, SSD) de manera oportuna. Esto se debe a que los sistemas operativos normalmente almacenan datos temporalmente en la memoria y los escriben periódicamente en el disco. Para evitar este problema, se recomienda ejecutar el comando 'sincronizar' antes de apagar para asegurarse de que todos los datos se hayan escrito en el disco y luego desconectarlo o apagarlo.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 12.2 HDMI {#122-hdmi}

HDMI está activado de forma predeterminada

|modelo | Sige7 | Sige5 | Sige3 | Sige1 | LM7 (w3) | CM5|
| ----- |  ----- | ------ |----- | ----- |----- |----- |
|Resolución | 8Kp60 | 4Kp120 | 4Kp60 | 4Kp60 | 8Kp60 | 4Kp120|

1. Conecte ArmSoM productos y HDMI monitores utilizando cables HDMI
2. Si el monitor HDMI tiene salida de imagen después de iniciar el sistema Linux, indica que la interfaz HDMI está funcionando correctamente

:::tip

Tenga en cuenta que muchas computadoras portátiles vienen con una interfaz HDMI, pero la interfaz HDMI de la computadora portátil generalmente solo tiene una función de salida y no tiene la función de entrada HDMI, lo que significa que no puede mostrar la salida HDMI de otros dispositivos en la pantalla de la computadora portátil.
Cuando desee conectar el HDMI de la placa de desarrollo a la interfaz HDMI de su computadora portátil, primero confirme que su computadora portátil admite la función HDMI.
Cuando no se muestra HDMI, primero verifique si el sistema que está utilizando tiene una versión de escritorio. Si es una versión de servidor sólo se puede ver el terminal

:::

#### 12.2.1 HDMI a prueba de pantalla VGA {#1221-hdmi-to-vga-display-test}
1. Es necesario preparar los siguientes accesorios
- Convertidor HDMI a VGA
-Un cable VGA, compatible con pantalla de interfaz VGA

2. La prueba de pantalla HDMI a VGA es la siguiente

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

Cuando se utiliza HDMI para una pantalla VGA, los productos ArmSoM Sige y los sistemas Linux no requieren ninguna configuración, siempre y cuando la interfaz HDMI de la placa de desarrollo pueda mostrarse normalmente. Entonces, si hay algún problema durante la prueba, verifique si hay algún problema con el convertidor HDMI a VGA, el cable VGA y el monitor.

:::

<span id="doc-section-3" className="armsom-section-anchor" />

## 12.3 tipoc (pantalla DP) {#123-typec-dp-display}

La compatibilidad con la pantalla DP depende de la placa, el enrutamiento del operador y la imagen del sistema.

|modelo | Sige7 | Sige5 | Sige3 | Sige1 | LM7 (w3) | CM5|
| ----- |  ----- | ------ |----- | ----- |----- |----- |
| Límite de resolución | 7680×4320@30Hz | 4K@120Hz | Sin DP tipo C | Sin DP tipo C | W3: 7680×4320@30Hz | CM5: 4K@120Hz, se requiere ruta del operador |

Estos son límites de especificación de interfaz, no modos garantizados para cada panel/imagen. LM7 y CM5 son módulos y requieren una portadora que enruta las señales DP. Un conector tipo C por sí solo no implica compatibilidad con DP.

1. Conecte ArmSoM productos y pantallas Typec mediante un cable Typec
2. Si hay una salida de imagen desde el monitor TypeC después de iniciar el sistema Linux, indica que la interfaz TypeC está funcionando correctamente

:::tip

Tenga en cuenta que la función de salida TypeC del producto ArmSoM es 5V/2A. Se recomienda que las pantallas tipo C más allá de este rango utilicen una fuente de alimentación externa. Si la interfaz DP del dispositivo de visualización requiere una fuente de alimentación externa, deberá encontrar un adaptador de corriente adecuado.
Por lo general, el manual de instrucciones de un dispositivo de visualización especifica las especificaciones de la fuente de alimentación requerida, como voltaje, corriente y otros parámetros. Asegúrese de utilizar un adaptador de corriente que cumpla con los requisitos para evitar dañar el dispositivo.

:::

<span id="doc-section-4" className="armsom-section-anchor" />

## 12.4 Métodos de depuración de pantalla {#124-screen-debugging-methods}

### 12.4.1 Pantalla Mipi {#1241-mipi-screen}

Al depurar pantallas MIPI, generalmente es necesario prestar especial atención a la secuencia de inicialización de encendido de la pantalla (` panel in sequence `) y secuencia de inicialización de apagado (` panel exit sequence `).

**Trabajo de preparación**

Al obtener una nueva pantalla MIPI, los fabricantes de pantallas suelen proporcionar dos documentos importantes: * * hoja de especificaciones de la pantalla * * y * * secuencia de inicialización de pantalla * *. Estos documentos son materiales clave para depurar y configurar pantallas. A continuación se utiliza la pantalla ArmSoM Display 10 HD como ejemplo para ilustrar cómo utilizar estos materiales.

-Libro de especificaciones de pantalla: en el libro de especificaciones de pantalla, puede encontrar parámetros detallados sobre la pantalla, como resolución, profundidad de color, tipo de interfaz, etc.
-Secuencia de inicialización: El fabricante de la pantalla proporcionará una secuencia de inicialización que incluye comandos de control y tiempos para iniciar la pantalla. La secuencia de inicialización incluye * * panel en secuencia * * (encendido en la inicialización) y * * secuencia de salida del panel * * Códigos (inicialización de apagado). Configurar correctamente estas secuencias puede garantizar que la pantalla funcione correctamente durante el inicio y el apagado.

Por ejemplo, para la pantalla ArmSoM Display 10 HD, consulte la documentación correspondiente [ArmSoM Pantalla 10 HD] (/armsom-display-10-hd).

![mipi-dsi](/img/general-tutorial/interface-usage/mipi-dsi.png)

<div className="armsom-image-caption">mipi-dsi</div>


#### 12.4.1.1.  Análisis de pasos de depuración {#12411--debugging-step-analysis}

El proceso de iluminación de la pantalla mipi toma ArmSoM-Sige5 como ejemplo, github: [armsom-sige5-display-10hd.dts]( https://github.com/ArmSoM/rockchip-kernel/blob/rk-6.1-rkr4.1/arch/arm64/boot/dts/rockchip/overlay/armsom-sige5-display-10hd.dts )

**Paso 1: Primero, enciende la luz de fondo de la pantalla**

En la configuración del árbol de dispositivos de ArmSoM, es necesario agregar una configuración relacionada con el control de retroiluminación. Los siguientes son los pasos relevantes para configurar la retroiluminación.

**Nodo de configuración de retroiluminación**

Según el diagrama del circuito de interfaz de la pantalla MIPI, se sabe que la luz de fondo de la pantalla está controlada por PWM1. Según el método de configuración de retroiluminación de la pantalla RK, podemos obtener los siguientes nodos de configuración de 'retroiluminación':


<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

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


Análisis de configuración
```
-Compatible="PWM backlight": Specify that the backlight control is PWM backlight.
-` pwms=<&pwm1_6ch_1 0 25000 0>`: Associate the PWM signal with backlight control, specifying PWM1, frequency 25KHz, and duty cycle as 0.
-Brightness levels: Define the brightness levels of the backlight, where 95 and 200 represent brightness values, 255 represents maximum brightness, and 88 to 255 are effective brightness levels.
-` default brightness level=<200>`: Define the default backlight brightness as 200.
```

**Paso 2: Configurar los nodos MIPI DSI según las especificaciones de la pantalla y la secuencia de inicialización**

En los sistemas Linux, las pantallas LCD suelen someterse a procesos de inicialización y desinicialización. Por lo tanto, es necesario convertir el código de inicialización proporcionado por el fabricante en la secuencia DCS (Display Command Set) correspondiente en el controlador MIPI DSI. Dado que el fabricante no proporcionó un manual de registro, no necesitamos saber qué registros están configurados específicamente. Solo necesitamos convertir el código de secuencia de inicialización al formato de árbol de dispositivos para la configuración.

Tomando el comando de doble byte como ejemplo, el código de inicialización puede ser similar al siguiente:

```
Generic_Short_Write_1P(0xB0,0x01);
```

Este código representa el envío del comando 0x15 con 2 bytes de datos '0xB0 0x01', seguido de un retraso de 5 milisegundos.

```
SET_GENERIC(4);
W_D(0x21); W_D(0xBF); W_D(0x80); W_D(0x99);
```
Lo convertiremos a la siguiente configuración:
```
39 00 04 21 BF 80 99
```

A través de este método, los usuarios pueden convertir los códigos de inicialización proporcionados por el fabricante en configuraciones DCS en el árbol de dispositivos uno por uno, asegurando que la pantalla se inicie normalmente.

Organice el código de secuencia de inicialización para obtener la secuencia DCS de la pantalla RK, de la siguiente manera



<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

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



Combinado con los parámetros de pantalla en el libro de especificaciones de pantalla, se obtiene la siguiente configuración.
![screen-datasheet](/img/general-tutorial/interface-usage/screen-datasheet.png)

<div className="armsom-image-caption">hoja de datos de pantalla</div>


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

**Paso 3: abra el nodo DSI correspondiente y use el logotipo de inicio**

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

MIPI-Vista previa DSI
![display-armsom-10-hd](/img/general-tutorial/interface-usage/display-armsom-10-hd.jpeg)

<div className="armsom-image-caption">pantalla-armsom-10-hd</div>


#### 12.4.1.2 Depuración {#12412-debugging}

Puede consultar el estado de VOP utilizando el siguiente comando:

```bash
cat /sys/kernel/debug/dri/0/summary
```
El estado de VOP obtenido se muestra en la siguiente figura:
![display-vop](/img/general-tutorial/interface-usage/display-vop.png)

<div className="armsom-image-caption">pantalla-vop</div>

-Video Portx: Tabla que muestra el estado actual del Puerto de Video
- Conector: La interfaz de salida actualmente conectada al puerto de video.
- Modo de visualización: sincronización de salida actual del puerto de vídeo
- Clusterx-winx (Esmartx-winx): información de capa 

### 12.4.2 Pantalla DP {#1242-dp-screen}
El hardware ArmSoM-W3 tiene una salida de interfaz DP tipo C con una resolución de hasta 7680×4320@30Hz (RK3588 Hoja de datos V1.5), la velocidad del enlace PHY puede alcanzar 8.1Gbps/carril.

#### 12.4.2.1 Configuración DTS {#12421-dts-configuration}

La configuración del controlador DP es la siguiente:

```bash
&dp0 {
    status = "okay";
};
&dp0_in_vp2 {
    status = "okay";
};
```

La configuración PHY es la siguiente:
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

**Chip PD de configuración de interfaz tipo C**

La interfaz Tipo-C necesita configurar el estado del carril y HPD a través de la detección CC y la negociación PD del Tipo-C, por lo que también es necesario configurar el chip PD.
(Actualmente tiene chips PD como fusb302 y husb311):

<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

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


**Configurar el logotipo de inicio de DP**

```bash
&route_dp0 {
    status = "okay";
    connect = <&vp2_out_dp0>;
};
```

Cabe señalar que el atributo de conexión de esta configuración permite que DP vincule el VOP Port2 durante la fase de arranque U, por lo que la configuración en dtsi debería permitir que DP vincule el VOP Port2:

```bash
&dp0_in_vp2 {
    status = "okay";
};
```

:::tip

Actualmente, no utilice el logotipo de inicio de DP con interfaz tipo C.

:::

#### 12.4.2.2 Depuración {#12422-debugging}
**Verificar el estado del conector:**
En el directorio/sys/class/drm, puede ver las distintas tarjetas registradas por el controlador, donde card0-DP-1 son dispositivos de visualización DP

```bash
armsom@armsom :~$  ls /sys/class/drm/
card0  card0-DP-1  card0-HDMI-A-1  card0-Writeback-1  card1  renderD128  renderD129  version
```

Tomando card0-DP-1 como ejemplo, se registra el siguiente contenido:

```bash
armsom@armsom :~$  ls /sys/class/drm/card0-DP-1/
device  dpms  edid  enabled  modes  power  status  subsystem  uevent
```

**Habilitar para ver el estado habilitado:**

```bash
armsom@armsom :~$  cat /sys/class/drm/card0-DP-1/enabled
disabled
```

**Estado Ver estado de conexión:**

```bash
armsom@armsom :~$  cat /sys/class/drm/card0-DP-1/status
disconnected
```

**Obligatorio habilitar/deshabilitar DP**

```bash
#Mandatory ban on DP
rk3588_s:/ # echo off > /sys/class/drm/card0-DP-1/status
#Mandatory Enable DP
rk3588_s:/ # echo on > /sys/class/drm/card0-DP-1/status
#Restore hot plug detection
rk3588_s:/ # echo detect > /sys/class/drm/card0-DP-1/status
```

###12.4.3 HDMI Pantalla

**Configuración DTS relacionada con HDMI**

- kernel\arch\arm64\boot\dts\rockchip\rk3588-armsom-w3.dts


<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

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

