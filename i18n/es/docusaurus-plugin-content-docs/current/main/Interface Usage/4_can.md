---
description: "Documentación técnica oficial ArmSoM para el uso CAN. Encuentre especificaciones de productos, pasos de configuración, guías de uso y referencias de desarrollo integradas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "CAN Usage"]
image: /img/armsom-social-card.png
sidebar_label: "4. CAN Uso"
sidebar_position: 4
---

# 4. CAN Uso {#4-can-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">4.1 Introducción a CAN</a><a href="#doc-section-2">4.2 Ejemplo de uso CAN</a><a href="#doc-section-3">4.3 CAN Pruebas de comunicación</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 4.1 Introducción a CAN {#41-introduction-to-can}

El protocolo CAN fue desarrollado por Bosch en la década de 1980 para satisfacer las necesidades de la industria automotriz. Con el tiempo, también se ha adoptado ampliamente en otros campos. CAN es un protocolo de comunicación basado en mensajes que permite que varios dispositivos se comuniquen a través de un bus. Cada dispositivo (nodo) puede enviar mensajes al bus y todos los dispositivos pueden recibir estos mensajes.

**Características clave:**
- **multimaestro**: CAN es un sistema de bus multimaestro donde todos los nodos pueden iniciar la comunicación.
- **Capacidad en tiempo real**: El protocolo CAN es en tiempo real, lo que lo hace adecuado para aplicaciones con alta sensibilidad de tiempo.
- **Tolerancia a fallos**: CAN tiene una fuerte detección de errores y tolerancia a fallas, lo que le permite funcionar de manera confiable en entornos hostiles.
- **Prioridad**: La prioridad del mensaje está determinada por el ID del mensaje. Cuanto menor sea el ID, mayor será la prioridad.

<span id="doc-section-2" className="armsom-section-anchor" />

## 4.2 Ejemplo de uso CAN {#42-example-of-using-can}

### 4.2.1 CAN Pines {#421-can-pins}

Para el ejemplo ArmSoM-Sige7, la posición de CAN en el encabezado del pin 40 es la siguiente:

[Sige7 40PIN Configuración de pines](/es/interface-usage/40pin#16-armsom-sige7)

| Interfaz | Alfiler        | Función           |
|-----------|------------|--------------------|
| CAN1_TX_M1 | 3          | CAN1_M1 Pin de transmisión de datos |
| CAN1_RX_M1 | 5          | CAN1_M1 Pin de recepción de datos |
| CAN1_RX_M0 | 12         | CAN1_M0 Pin de transmisión de datos |
| CAN1_TX_M0 | 35         | CAN1_M0 Pin de recepción de datos |

### 4.2.2 Conexiones de hardware {#422-hardware-connections}
Conexiones entre CAN módulos: **CAN_TX** se conecta a **CAN_TX**, y **CAN_RX** se conecta a **CAN_RX**.

![can-real](/img/general-tutorial/interface-usage/can-real.png)

<div className="armsom-image-caption">puede-real</div>


### 4.2.3 Configuración del núcleo {#423-kernel-configuration}

- **rockchip_linux_defconfig** configuración:
```bash
CONFIG_CAN=y
CONFIG_CAN_DEV=y
CONFIG_CAN_ROCKCHIP=y
CONFIG_CANFD_ROCKCHIP=y
```

- Configuración del núcleo:
```bash
cd kernel
make ARCH=arm64 menuconfig
make savedefconfig
```

- Elige: 
  - **Soporte de redes** → **CAN soporte del subsistema de bus** (`*`)
  - **CAN Controladores de dispositivos** (`*`) → **Controladores de plataforma CAN con soporte Netlink** (`*`)

![can-config](/img/general-tutorial/interface-usage/can-config.png)

<div className="armsom-image-caption">puede-configurar</div>


### 4.2.4 Configuración del nodo DTS {#424-dts-node-configuration}

**Parámetros principales**:
- **interrumpe**: Señal de interrupción generada cuando se completa una conversión.
- **reloj**: Las propiedades del reloj se utilizan para controlar el interruptor del reloj y la propiedad de reinicio se utiliza para restablecer el bus.
- **pinctrl**: Configura los ajustes de pin relacionados con CAN y la multiplexación de funciones.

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

- `compatible = "rockchip,can-1.0"` se utiliza para hacer coincidir el controlador del controlador CAN.
- `compatible = "rockchip,can-2.0"` se utiliza para que coincida con el controlador del controlador CANFD.
- `assigned-clock-rates` se utiliza para configurar la velocidad del reloj CAN. Si la tasa de bits CAN es inferior o igual a 3 Mbps, se recomienda configurar el reloj CAN en 100 MHz para obtener señales más estables. Para velocidades de bits superiores a 3 Mbps, un reloj 200 MHz es suficiente.
- **pinctrl** Configuración: De acuerdo con el diseño real de la placa, configure el `can_h` y `can_l` pines para la funcionalidad CAN.

### 4.2.5 Habilitación de CAN Interfaz de comunicación {#425-enabling-can-communication-interface}

De forma predeterminada, la interfaz CAN está deshabilitada y es necesario habilitarla para su uso.

En el sistema operativo Ubuntu/debian, el archivo/boot/uEnv/uEnv. El archivo txt se utiliza para configurar los parámetros de inicio del sistema y los complementos del árbol de dispositivos. Puede habilitar o deshabilitar la superposición del árbol de dispositivos CAN editando este archivo para asegurarse de que el bus CAN esté cargado correctamente en el momento del arranque.

**Para verificar o habilitar las superposiciones del árbol de dispositivos relacionados con CAN**, sigue estos pasos:

**Ver la configuración de superposición del árbol de dispositivos**:
Abrir archivo: abra /boot/uEnv/uEnv. txt a través de la terminal.

Para habilitar el `rk3588-can1-m1`, agregue la siguiente línea (como ejemplo):

```
dtoverlay=/dtb/overlay/rk3588-armsom-can1-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c0-m1.dtbo
```

Retire el `#` antes de dtoverlay, después de editar, guarde el archivo y salga del editor para reiniciar el sistema y que la configuración surta efecto:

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

Después de ejecutar las modificaciones anteriores, reinicie el sistema.
```
armsom@armsom:/boot$ sync
armsom@armsom:/boot$ sudo reboot
```

:::tip
- P: Si el sistema se reinicia desconectándolo directamente, ¿es posible que los archivos no se actualicen o que el sistema de superposición no se inicie?
- R: Cuando desconecta abruptamente la alimentación o fuerza un apagado, existe el riesgo de que los archivos no se sincronicen correctamente desde la memoria (RAM) al dispositivo de almacenamiento (por ejemplo, disco duro o SSD). Esto sucede porque el sistema operativo normalmente almacena datos en la memoria caché y los escribe en el disco periódicamente. Para evitar este problema, se recomienda ejecutar el comando "sync" antes de apagar, asegurándose de que todos los datos se escriban en el disco antes de desconectar la alimentación o apagar.

:::

<span id="doc-section-3" className="armsom-section-anchor" />

## 4.3 CAN Pruebas de comunicación {#43-can-communication-testing}

- **Verifique los dispositivos de red actuales**:
```bash
ifconfig -a
```

- **Iniciar CAN**:
```bash
ip link set can0 down    # Disable CAN interface
ip link set can0 type can bitrate 500000   # Set bitrate to 500 Kbps
ip -details -statistics link show can0    # Show can0 details
ip link set can0 up      # Enable CAN interface
```

- **Enviar CAN Mensajes**:
```bash
cansend can0 123#DEADBEEF            # Send (Standard Frame, Data Frame, ID: 123, Data: DEADBEEF)
cansend can0 123#R                   # Send (Standard Frame, Remote Frame, ID: 123)
cansend can0 00000123#12345678       # Send (Extended Frame, Data Frame, ID: 00000123, Data: DEADBEEF)
cansend can0 00000123#R              # Send (Extended Frame, Remote Frame, ID: 00000123)
```

- **Recibir CAN Mensajes**:
```bash
candump can0       # Dump CAN messages from can0
```
