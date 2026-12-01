---
description: "Documentación técnica oficial ArmSoM para 9_rtc. Encuentre especificaciones de productos, pasos de configuración, guías de uso y referencias de desarrollo integradas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "9_rtc"]
image: /img/armsom-social-card.png
sidebar_label: "9. Interfaz RTC"
slug: /interface-usage/rtc
sidebar_position: 9
---
## 9. Interfaz RTC {#9-rtc-interface}

### 9.1 Introducción al RTC {#91-rtc-introduction}

RTC (Reloj en tiempo real) es un dispositivo de cronometraje que realiza un seguimiento de la fecha y hora actuales.

el **HYM8563** Es un chip de reloj en tiempo real (RTC) de bajo consumo que proporciona información precisa de fecha y hora. Incluye una salida de reloj programable, una salida de interrupción y un detector de apagado. Todas las direcciones y datos se transfieren en serie a través de la interfaz de bus I2C. La velocidad máxima del bus es 400Kbits/s, y después de cada operación de lectura o escritura, el registro de dirección integrado aumenta automáticamente.

A continuación se detallan las principales características y funciones del **HYM8563** chip:

- **Función de reloj y calendario**: El HYM8563 proporciona información precisa de fecha y hora, admitiendo la visualización y la sincronización del año, mes, día, día de la semana, hora, minuto y segundo.
- **Funciona con pilas**: El chip está equipado con un circuito alimentado por batería, que garantiza un funcionamiento continuo incluso cuando la fuente de alimentación principal está apagada.
- **Función de alarma**: El chip integra una función de alarma, lo que le permite configurar una hora de alarma que activa una alerta cuando se alcanza la hora especificada.
- **Función de temporizador**: También incluye una función de temporizador, que le permite establecer horas de inicio y duraciones, activando eventos cuando expira el temporizador.
- **Compensación de temperatura**: El chip tiene compensación de temperatura, que ajusta automáticamente la frecuencia del reloj según la temperatura ambiente para mantener la precisión del tiempo.
- **Interfaz de comunicación**: El HYM8563 se comunica con el controlador principal o el microprocesador a través de la interfaz I2C (Circuito interintegrado). Esta interfaz simple y fácil de usar se usa ampliamente en muchos sistemas integrados.

### 9.2 Ejemplo de uso de RTC {#92-rtc-usage-example}

#### 9.2.1 Diagrama esquemático {#921-schematic-diagram}
![rtc-sch](/img/general-tutorial/interface-usage/rtc-sch.jpg)

<div className="armsom-image-caption">rtc-sch</div>


:::tip
- El producto ArmSoM ya incluye el chip de reloj, solo conecte la fuente de alimentación RTC.
- La batería RTC utiliza un conector de orificio pasante 0.8mm 1x2P; Las especificaciones detalladas se pueden encontrar en la hoja de datos del conector de disco de red.

:::

#### 9.2.2 Configuración de pines RTC {#922-rtc-pinout}

| Alimentación RTC | Alfiler  | Función |
| --------- | ---- | -------- |
| +         | 1    | Positivo |
| -         | 2    | Negativo |

#### 9.2.3 Configuración del núcleo {#923-kernel-configuration}

- **rockchip_linux_defconfig** configuración:

```bash
CONFIG_RTC_HCTOSYS=y                # Enable RTC time setting to system time
CONFIG_RTC_HCTOSYS_DEVICE="rtc0"    # Default RTC device for time synchronization
CONFIG_RTC_SYSTOHC=y                # Enable system time setting to RTC
CONFIG_RTC_SYSTOHC_DEVICE="rtc0"    # Default RTC device for system time synchronization
```

#### 9.2.4 Configuración del árbol de dispositivos {#924-device-tree-configuration}

```bash
&i2c6 {
	status = "okay";
	hym8563: hym8563@51 {
		compatible = "haoyu,hym8563";
		reg = <0x51>;
		#clock-cells = <0>;
		clock-frequency = <32768>;
		clock-output-names = "hym8563";
		pinctrl-names = "default";
		pinctrl-0 = <&rtc_int>;
		interrupt-parent = <&gpio0>;
		interrupts = <RK_PB0 IRQ_TYPE_LEVEL_LOW>;
	};
};

&pinctrl {
	hym8563 {
			rtc_int: rtc-int {
				rockchip,pins = <0 RK_PB0 RK_FUNC_GPIO &pcfg_pull_none>;
			};
	};
};
```

#### 9.2.5 Depuración RTC {#925-rtc-debugging}

- Compruebe si el RTC está montado en el bus I2C:

```bash
root@armsom-sige5:/home/armsom# sudo i2cdetect -y 2
     0  1  2  3  4  5  6  7  8  9  a  b  c  d  e  f
00:                         -- -- -- -- -- -- -- --
10: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
20: -- -- UU -- -- -- -- -- -- -- -- -- -- -- -- --
30: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
40: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
50: -- UU -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
60: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
70: -- -- -- -- -- -- -- --
```

Puede ver que un dispositivo I2C (RTC) está montado en el `/dev/i2c-6` autobús con dirección `0x51`.

## 9.3 Pruebas RTC {#93-rtc-testing}

En un sistema Linux, hay dos tipos de hora: hora del sistema y hora RTC.

- **Hora del sistema**: Mantenido por el sistema operativo, representa la fecha y hora actuales, generalmente basadas en la marca de tiempo de inicio del sistema.
- **Hora RTC**: Mantenido por el reloj del hardware (generalmente un chip de reloj en tiempo real integrado), realiza un seguimiento del tiempo cuando el sistema está apagado. El RTC generalmente continúa funcionando incluso sin energía.

### 9.3.1 Usando `hwclock` y `date` Comandos {#931-using-hwclock-and-date-commands}

En Linux, el `date` y `time` Los comandos se utilizan para manipular la hora del sistema, mientras que el `hwclock` El comando se utiliza para leer y configurar la hora RTC.

#### 9.3.2 Vver hora RTC {#932-view-rtc-time}

Para leer la hora RTC actual, utilice el `hwclock -r` comando:

```bash
root@armsom-sige5:/home/armsom# hwclock -r
2025-01-04 15:49:01.391974+08:00
```

Esto indica que la hora RTC es 2025-01-04 15:49:01, con la información de zona horaria (+08:00 para UTC+8).

#### 9.3.3 Vver hora del sistema {#933-view-system-time}

Para ver la hora actual del sistema, utilice el `date` comando:

```bash
root@armsom-sige5:/home/armsom# date
Sat Jan 04 2025 15:49:21 CST
```

Esto indica que la hora del sistema es 2025-01-04 15:49:21, en hora estándar de China (CST).

#### 9.3.4 Sincronizar la hora del sistema con RTC {#934-sync-system-time-to-rtc}

Si desea sincronizar la hora actual del sistema con el RTC, utilice el siguiente comando:

```bash
root@armsom-sige5:/home/armsom# sudo hwclock --systohc
```

Este comando escribirá la hora actual del sistema en el RTC.

#### 9.3.5 Sincronizar RTC con la hora del sistema {#935-sync-rtc-to-system-time}

Para sincronizar la hora RTC con la hora del sistema, utilice el siguiente comando:

```bash
root@armsom-sige5:/home/armsom# sudo hwclock --hctosys
```

Esto establecerá la hora del sistema en la hora RTC.

#### 9.3.6 Apagar y reiniciar {#936-power-off-and-reboot}

Después de apagar el dispositivo y esperar 3 minutos, reinicie el sistema y verifique la hora del sistema nuevamente:

```bash
root@armsom-sige5:/home/armsom# date   # Sync RTC to system time
Sat Jan 04 2025 15:52:31 CST
```

Esto muestra que la hora del sistema se actualizó correctamente desde la hora RTC.
