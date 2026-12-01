---
description: "Documentación técnica oficial ArmSoM para el uso UART. Encuentre especificaciones de productos, pasos de configuración, guías de uso y referencias de desarrollo integradas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "UART Usage"]
image: /img/armsom-social-card.png
sidebar_label: "5. UART Uso"
slug: /interface-usage/uart
sidebar_position: 5
---
# 5. UART Uso {#5-uart-usage}
<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">5.1 Introducción a UART</a><a href="#doc-section-2">5.2 UART Ejemplo de uso</a><a href="#doc-section-3">5.3 Puerto serie de la consola</a><a href="#doc-section-4">5.4 Configuración de velocidad en baudios</a><a href="#doc-section-5">5.5 Usando DMA</a><a href="#doc-section-6">5.6 Uso del control de flujo de hardware</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 5.1 Introducción a UART {#51-introduction-to-uart}

Rockchip UART (Receptor/Transmisor Asíncrono Universal) se basa en el estándar de puerto serie 16550A y admite las siguientes características:
- Admite 5, 6, 7, 8 bits de datos.
- Admite bits de parada 1, 1.5, 2.
- Admite paridad par e impar (no se admite la paridad de marcas y espacios).
- Los soportes reciben FIFO y transmiten FIFO, generalmente 32 bytes o 64 bytes.
- Admite una velocidad de transmisión máxima de 4M, pero la velocidad de transmisión real depende de la estrategia de división del reloj del chip.
- Admite el modo de transmisión impulsado por interrupciones y el modo de transmisión DMA.
- Admite control de flujo de hardware con RTS+CTS.

<span id="doc-section-2" className="armsom-section-anchor" />

## 5.2 UART Ejemplo de uso {#52-uart-usage-example}
### 5.2.1 UART Pines {#521-uart-pins}
- Tomando el ArmSoM-Sige7 como ejemplo, el UARTs normal está integrado en el encabezado de pin 40 y se puede multiplexar para la funcionalidad UART.
- El UARTs disponible para multiplexación en el encabezado del pin 40: [Sige7 40 Definición de PIN](/es/interface-usage/40pin#16-armsom-sige7)

| UART       | Alfiler    | UART       | Alfiler    | Función     |
|------------|--------|------------|--------|--------------|
| UART2_TX_M0 | 8      | UART3_TX_M1 | 12     | Pasador de transmisión |
| UART2_RX_M0 | 10     | UART3_RX_M1 | 35     | Recibir PIN  |
| UART7_TX_M1 | 15     | UART4_TX_M2 | 23     | Pasador de transmisión |
| UART7_RX_M1 | 11     | UART4_RX_M2 | 19     | Recibir PIN  |
| UART7_TX_M2 | 26     | ----------- | ------ | Pasador de transmisión |
| UART7_RX_M2 | 24     | ----------- | ------ | Recibir PIN  |

### 5.2.2 Habilitación de UART Interfaz de comunicación {#522-enabling-uart-communication-interface}

De forma predeterminada, las interfaces UART están deshabilitadas y deben habilitarse para su uso.

:::tip

El puerto serie de depuración está habilitado de forma predeterminada y está disponible en los pines 8/10 del encabezado de 40-pin.

:::

En el sistema operativo Ubuntu/debian, el archivo/boot/uEnv/uEnv. El archivo txt se utiliza para configurar los parámetros de inicio del sistema y los complementos del árbol de dispositivos. Puede editar este archivo para habilitar o deshabilitar las superposiciones del árbol de dispositivos UART para garantizar que el bus UART esté cargado correctamente al inicio.

Para verificar o habilitar UART superposiciones del árbol de dispositivos, siga estos pasos:

- **Ver la configuración de superposición del árbol de dispositivos**

Abrir archivo: abra /boot/uEnv/uEnv. txt a través de la terminal, por ejemplo:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

Por ejemplo, para habilitar `uart3-m1`, agregar `rk3588-uart3-m1` a la sección de superposiciones como esta:

```
#dtoverlay=/dtb/overlay/rk3588-armsom-uart2-m2.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-uart3-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-uart4-m2.dtbo

```

Retire el `#` antes de dtoverlay, después de editar, guarde el archivo y salga del editor para reiniciar el sistema y que la configuración surta efecto:

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- P: Si el sistema se reinicia desconectándolo directamente, ¿es posible que los archivos no se actualicen o que el sistema de superposición no se inicie?
- R: Cuando desconecta abruptamente la alimentación o fuerza un apagado, existe el riesgo de que los archivos no se sincronicen correctamente desde la memoria (RAM) al dispositivo de almacenamiento (por ejemplo, disco duro o SSD). Esto sucede porque el sistema operativo normalmente almacena datos en la memoria caché y los escribe en el disco periódicamente. Para evitar este problema, se recomienda ejecutar el comando "sync" antes de apagar, asegurándose de que todos los datos se escriban en el disco antes de desconectar la alimentación o apagar.

:::

- **Verifique que UART esté habilitado**

Después de reiniciar, puede verificar si UART está funcionando correctamente ejecutando el siguiente comando:

```bash
root@armsom:/home/armsom# ls /dev/tty*  # List terminal devices
// After configuring the serial port, the corresponding software nodes will be:
UART3:   /dev/ttyS3
UART4:   /dev/ttyS4
```

### 5.2.3 Uso del puerto serie para activar el sistema {#523-using-serial-port-to-wake-up-the-system}
La función de activación del puerto serie mantiene el puerto serie abierto durante el modo de espera del sistema y configura la interrupción del puerto serie como fuente de activación. Para utilizar esto, se deben agregar los siguientes parámetros al origen del árbol de dispositivos (DTS):

```bash
&uart1 {
    wakeup-source;
};
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 5.3 Puerto serie de la consola {#53-console-serial-port}
- En ArmSoM-Sige7, UART2 se utiliza como puerto serie de la consola para que los usuarios vean información de inicio y para la depuración diaria.
### 5.3.1 Conductor {#531-driver}

```bash
kernel/drivers/soc/rockchip/fiq_debugger/rk_fiq_debugger.c
```

### 5.3.2 Configuración DTS {#532-dts-configuration}
desde el `fiq_debugger` y los puertos serie regulares son mutuamente excluyentes, cuando el `fiq_debugger` El nodo está habilitado, el nodo UART normal correspondiente debe estar deshabilitado.

```bash
fiq_debugger: fiq-debugger {
    compatible = "rockchip,fiq-debugger";
    rockchip,serial-id = <2>;
    rockchip,wake-irq = <0>;
    /* If enabling uart uses irq instead of fiq */
    rockchip,irq-mode-enable = <1>;
    rockchip,baudrate = <1500000>;  /* Only 115200 and 1500000 */
    interrupts = <GIC_SPI 423 IRQ_TYPE_LEVEL_LOW>;
    pinctrl-names = "default";
    pinctrl-0 = <&uart2m0_xfer>;
    status = "okay";
};

&uart2 {
    status = "disabled";
};
```
Aquí hay una breve explicación de algunos parámetros:
- `rockchip,serial-id`: El número UART que se está utilizando. Cambiar el ID de serie registrará el `fiq_debugger` como un dispositivo ttyFIQ diferente.
- `rockchip,irq-mode-enable`: Establezca en 1 para usar interrupciones IRQ, 0 para usar interrupciones FIQ.
- `interrupts`: Configuración para interrupciones auxiliares, normalmente puede permanecer por defecto.

### 5.3.3 Pruebas {#533-testing}
Hay un programa de prueba oficial disponible para UART depuración: `ts_uart.uart` (almacenado en la unidad de red en 1. Herramientas de desarrollo -&gt; Herramientas de prueba), junto con dos archivos de prueba `send_0x55` y `send_00_ff`. 

Empuje el programa de prueba a una ruta en la placa de desarrollo:

```bash
adb root
adb remount
adb push ts_uart.uart /data
adb push send_0x55 /data
adb push send_00_ff /data
```

Establezca los permisos ejecutables para el programa de prueba:

```bash
sudo chmod +x /data/ts_uart.uart
```

Utilice el siguiente comando para obtener ayuda para el programa:

```bash
console:/ # ./data/ts_uart.uart
```
**Ejemplos de prueba:**
- Envío de datos:
```bash
ts_uart s init.rc 1500000 0 0 0 /dev/ttyS0
```
- Modo de bucle invertido:
```bash
ts_uart m init.rc 1500000 0 0 0 /dev/ttyS0
```

### 5.3.3.1 Envío de prueba {#5331-testing-send}
Envíe datos usando el siguiente comando, con archivos `send_0x55` y `send_00_ff` como los datos a enviar:

```bash
./data/ts_uart.uart s ./data/send_0x55 1500000 0 0 0 /dev/ttyS3
./data/ts_uart.uart s ./data/send_00_ff 1500000 0 0 0 /dev/ttyS3
```

Puede utilizar un adaptador USB a UART conectado a una PC para validar la transmisión mediante una herramienta de depuración de puerto serie.

### 5.3.3.2 Prueba Recibir {#5332-testing-receive}
Para recibir datos, use el siguiente comando, con `receive_0x55` como el archivo para guardar los datos recibidos:

```bash
./data/ts_uart.uart r ./data/receive_0x55 1500000 0 0 0 /dev/ttyS1
```

Envíe datos utilizando una herramienta de depuración en serie en el lado de la PC y el programa verificará e imprimirá automáticamente los datos recibidos en valores ASCII hexadecimales.

### 5.3.3.3 Prueba de bucle interno {#5333-internal-loop-back-test}
Para una prueba de bucle interno, utilice el siguiente comando:

```bash
./data/ts_uart.uart m ./data/send_00_ff 1500000 0 0 0 /dev/ttyS3
```

Puede detener la prueba presionando Ctrl+C y verificar la coherencia del registro para comparar los datos enviados y recibidos:

```bash
Sending data from file to port...
send:1172, receive:1172 total:1172 # Data matches, test successful
send:3441, receive:3537 total:3441 # Data mismatch, test failed
```

Si la prueba falla, puede indicar un problema con el puerto serie u otro programa que utiliza el mismo puerto serie. Puede comprobar qué programa está utilizando el puerto serie con el siguiente comando:

```bash
lsof | grep ttyS3
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 5.4 Configuración de velocidad en baudios {#54-baud-rate-configuration}

La velocidad en baudios de UART se calcula de la siguiente manera: 

```
UART Baud Rate = Clock Source / Internal Divider / 16
```

Cuando la fuente del reloj la proporciona directamente un cristal 24M, el UART utilizará el divisor interno para lograr la velocidad en baudios deseada. Cuando la fuente del reloj proviene del módulo CRU con división PLL, la UART velocidad en baudios es generalmente 1/16 de la fuente del reloj en funcionamiento. La velocidad de transmisión de datos real admitida y la estabilidad de la transmisión de datos están determinadas principalmente por la estrategia de división de reloj UART.

Rockchip UART garantiza un soporte estable para velocidades de baudios comunes como 115200, 460800, 921600, 1500000, 3000000 y 4000000. Para velocidades de baudios especiales, es posible que sea necesario realizar ajustes en la estrategia de división del reloj de trabajo.

<span id="doc-section-5" className="armsom-section-anchor" />

## 5.5 Usando DMA {#55-using-dma}

El modo de transmisión DMA para UART es más beneficioso cuando se transmiten grandes cantidades de datos, ya que reduce la carga de la CPU. En general, DMA no mejora significativamente la velocidad de transmisión en comparación con el modo de interrupción. Esto se debe a que las CPU modernas tienen un alto rendimiento y los cuellos de botella en la transmisión son más probables a nivel periférico. Además, iniciar DMA requiere recursos adicionales y los datos UART a menudo tienen longitudes variables, lo que puede reducir la eficiencia de la transmisión DMA.

Por lo tanto, generalmente se recomienda utilizar el modo de transmisión de interrupción predeterminado. Es posible que vea el siguiente registro si DMA no está disponible:

```bash
failed to request DMA, use interrupt mode
```

Si los canales DMA son limitados, es posible que vea el siguiente registro:

```bash
got rx dma channels only
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 5.6 Uso del control de flujo de hardware {#56-using-hardware-flow-control}

Cuando utilice el control de flujo de hardware, asegúrese de que el controlador UART habilite la función de control de flujo de hardware y que los pines de control de flujo CTS y RTS estén configurados correctamente en el DTS. Se recomienda utilizar control de flujo de hardware (cuatro cables UART) en escenarios con altas velocidades de transmisión (1.5M y superiores) y grandes volúmenes de datos.
