---
description: "Documentación técnica oficial ArmSoM para el uso PCIe. Encuentre especificaciones de productos, pasos de configuración, guías de uso y referencias de desarrollo integradas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "PCIe Usage"]
image: /img/armsom-social-card.png
sidebar_label: "16. PCIe Uso"
slug: /interface-usage/pcie
sidebar_position: 16
---

# 16. PCIe Uso {#16-pcie-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">16.1 Introducción a PCIe</a><a href="#doc-section-2">16.2 PCIe Controladores en RK3588</a><a href="#doc-section-3">16.3 RK3588 Configuración DTS</a><a href="#doc-section-4">16.4 Cómo utilizar dispositivos PCIe</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 16.1 Introducción a PCIe {#161-introduction-to-pcie}

PCIe (Peripheral Component Interconnect Express) es un estándar de interfaz serie de alta velocidad que se utiliza para conectar la placa base y dispositivos externos. Es el sucesor de la tecnología PCI y tiene como objetivo proporcionar mayor ancho de banda y mejor rendimiento.

- Transmisión de alta velocidad: la interfaz PCIe proporciona un canal de transmisión de datos de alta velocidad que se puede utilizar para conectar varios dispositivos de hardware, como tarjetas gráficas, dispositivos de almacenamiento, adaptadores de red, etc. Su velocidad generalmente se expresa en la cantidad de bits de datos transferidos por segundo (por ejemplo, PCIe x1, x4, x8, x16, etc.), y el ancho de banda de cada canal se puede ampliar según sea necesario.
- Conexión punto a punto: PCIe adopta una arquitectura de conexión punto a punto, lo que significa que cada dispositivo está conectado directamente a la ranura PCIe de la placa base, sin compartir ancho de banda con otros dispositivos. Esto ayuda a reducir la latencia y mejorar el rendimiento.
- Compatibilidad con conexión en caliente: la interfaz PCIe admite conexión en caliente, lo que permite a los usuarios agregar o eliminar dispositivos PCIe mientras la computadora está en funcionamiento, sin necesidad de reiniciarla.
- Amplia aplicación: la interfaz PCIe se usa ampliamente para conectar tarjetas gráficas, unidades de estado sólido (SSD), tarjetas de expansión, adaptadores de red y otros dispositivos de alto rendimiento. Esto permite a los usuarios de computadoras ampliar y actualizar el rendimiento y la funcionalidad del sistema según sea necesario.

En resumen, PCIe es un estándar de interfaz serie de alta velocidad, flexible y ampliamente utilizado que desempeña un papel fundamental en los sistemas informáticos modernos y proporciona una solución confiable para conectar varios dispositivos externos.

<span id="doc-section-2" className="armsom-section-anchor" />

## 16.2 PCIe Controladores en RK3588 {#162-pcie-controllers-on-rk3588}

- RK3588 tiene un total de 5 PCIe controladores, con la misma IP de hardware pero diferentes configuraciones. Uno de ellos es un modo DM de 4-Lane que puede usarse como EP, mientras que los otros controladores 2-Lane y 3 1-Lane solo se pueden usar como RC.
- RK3588 tiene dos tipos de PCIe PHY, uno de los cuales es un PCIe 3.0 PHY con 2 puertos y 4 carriles, mientras que el otro es un PCIe 2.0 PHY con 3, siendo cada uno un carril 2.0 1 combinado con SATA y USB.
- Los 4 carriles del PCIe 3.0 PHY se pueden dividir de acuerdo con las necesidades reales y, después de dividirlos, el controlador correspondiente debe configurarse de manera razonable. Todas las configuraciones se realizan en el DTS sin necesidad de modificar el controlador.
  ![pcie-control](/img/general-tutorial/interface-usage/pcie-control.png)

Los recursos de hardware de RK3588 PCIe y las relaciones correspondientes entre los nodos del controlador PCIe y los nodos PHY en el software se muestran en la siguiente figura:

![pcie-node](/img/general-tutorial/interface-usage/pcie-node.png)

<div className="armsom-image-caption">nodo pcie</div>


<span id="doc-section-3" className="armsom-section-anchor" />

## 16.3 RK3588 Configuración DTS {#163-rk3588-dts-configuration}

### 16.3.1 PCIe Interfaces en ArmSoM-W3 {#1631-pcie-interfaces-on-armsom-w3}

- Aquí utilizamos la placa de desarrollo ArmSoM-W3 como ejemplo para explicar la configuración PCIe de RK3588.
- La placa de desarrollo ArmSoM-W3 tiene una interfaz 1 PCIe 3.0 x4 y dos interfaces PCIe 2.0, como se muestra en la figura:

![pcie-armsom-w3](/img/general-tutorial/interface-usage/pcie-armsom-w3.png)

<div className="armsom-image-caption">pcie-armsom-w3</div>


### Configuración DTS relacionada con 16.3.2 PCIe en la placa de desarrollo ArmSoM-W3: {#1632-pcie-related-dts-configuration-on-the-armsom-w3-development-board}

Generalmente, de acuerdo con el diagrama esquemático, los pines de fuente de alimentación, los pines de reinicio y el nodo controlador PCIe y el nodo PHY correctos están configurados en el DTS.

- En kernel/arch/arm64/boot/dts/rockchip/rk3588-armsom-w3.dts, configure de la siguiente manera:


<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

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


- pcie30phy, combphy1_ps: nodos PHY

- pcie3x4, pcie2x1l0, pcie2x1l2: PCIe nodos de controlador

- reset-gpios: Restablecer atributo de pin

- vcc3v3_pcie2x1l0, vcc3v3_pcie2x1l2, vcc3v3_pcie30: Nodos de pines de fuente de alimentación

<span id="doc-section-4" className="armsom-section-anchor" />

## 16.4 Cómo utilizar dispositivos PCIe {#164-how-to-use-pcie-devices}

Ejecutando el `lspci` El comando enumerará información sobre todos los dispositivos PCI, incluido el fabricante, modelo, dirección PCI, etc. La salida generalmente se proporciona en forma de texto y se ordena por dirección de bus (BDF: bus, dispositivo, función).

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

La interfaz PCIe se usa comúnmente para conectar unidades de estado sólido (SSD) de alta velocidad. Aquí utilizamos el controlador de memoria no volátil (NVMe) producido por Intel Corporation como ejemplo para explicar el uso del controlador NVMe.

### 16.4.1 Uso del controlador NVMe {#1641-using-the-nvme-controller}

1. Compruebe si se reconoce el dispositivo NVMe:

  - Ejecute el siguiente comando para comprobar si el sistema reconoce correctamente el dispositivo NVMe:

```bash
armsom@armsom:/$  lspci | grep NVMe
0000:01:00.0 Non-Volatile memory controller: Intel Corporation NVMe Optane Memory Series
```

Si ve información sobre un dispositivo NVMe relacionado con Intel Corporation, significa que el dispositivo ha sido reconocido.

2. Busque el nodo del dispositivo:

```bash
ls /dev/nvme*
/dev/nvme0  /dev/nvme0n1
```

3. Ver la información de la partición del dispositivo:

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


   Los dispositivos NVMe generalmente se representan en el formato /dev/nvmeXnY, donde X es el número del dispositivo NVMe e Y es el número de partición. En este caso, el nombre del dispositivo NVMe es nvme0n1.

4. Formatee como sistema de archivos EXT4 (ejecute la operación de formateo según sus necesidades)

```bash
sudo mkfs.ext4 /dev/nvme0n1
```

5. Monte el dispositivo

```bash
armsom@armsom:~$ sudo mount /dev/nvme0n1 /mnt
```

6. Ver la ruta de montaje

```bash
df -h
/dev/nvme0n1     14G   24K   13G   1% /mnt
```

o

```bash
cat /proc/mounts  | grep nvme
/dev/nvme0n1 /mnt ext4 rw,relatime 0 0
```


7. Desmontar el dispositivo


```bash
umount /mnt
```

### 16.4.2 Prueba de velocidad de lectura y escritura {#1642-read-and-write-speed-test}


 Utilice el comando dd para pruebas de lectura y escritura:

  - Escribir comando de prueba:

```
sudo dd if=/dev/zero of=/dev/nvme0n1 bs=1M count=1000
```

El parámetro if es el archivo de entrada (generalmente /dev/zero, usado para pruebas de escritura), el parámetro of es el archivo de salida (generalmente su dispositivo NVMe), el parámetro bs es el tamaño del bloque y el parámetro count es el número de bloques a ejecutar.

 -  Leer comando de prueba:

```
sudo dd if=/dev/nvme0n1 of=/dev/null bs=1M count=1000
```

El rendimiento de lectura y escritura puede verse afectado por varios factores, incluido el modelo del dispositivo, la configuración del hardware y las condiciones de prueba.
