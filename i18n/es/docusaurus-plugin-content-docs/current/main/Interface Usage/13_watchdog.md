---
description: "Documentación técnica oficial ArmSoM para Watchdog Introducción. Encuentre especificaciones de productos, pasos de configuración, guías de uso y referencias de desarrollo integradas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Watchdog Introduction"]
image: /img/armsom-social-card.png
sidebar_label: "13. Uso del perro guardián"
slug: /interface-usage/watchdog
sidebar_position: 13
---

# 13. Introducción al organismo guardián {#13-watchdog-introduction}

**perro guardián** Es un mecanismo de hardware o software utilizado para monitorear el estado operativo del sistema. Su función principal es garantizar que el sistema pueda recuperarse o reiniciarse automáticamente en caso de falla, asegurando la estabilidad y confiabilidad del sistema. Es especialmente importante en escenarios como sistemas integrados, servidores y dispositivos IoT que requieren un funcionamiento continuo durante un período prolongado.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">13.1 WPrincipio de funcionamiento</a><a href="#doc-section-2">13.2 DTS &amp; Configuración de configuración</a><a href="#doc-section-3">13.3 Uso</a><a href="#doc-section-4">13.4 Configuración avanzada</a><a href="#doc-section-5">13.5 Vigilancia externa</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 13.1 WPrincipio de funcionamiento {#131-working-principle}

El principio de funcionamiento de un Watchdog normalmente implica lo siguiente:

1. **Temporizador**: Cuando se inicia el sistema, el Watchdog activa un temporizador. Si el sistema no envía una señal de "patada" al Watchdog dentro del tiempo preestablecido (es decir, el sistema envía señales regularmente para indicar un funcionamiento normal), el Watchdog asume que el sistema ha fallado y realiza la acción de recuperación predefinida, como reiniciar el sistema.

2. **Operación de patada**: Normalmente, el sistema enviará periódicamente (normalmente cada pocos segundos o minutos) una señal al Watchdog para indicar que el sistema está funcionando normalmente. Si el sistema falla o se congela y no puede enviar la señal a tiempo, Watchdog activará un reinicio para restaurar el funcionamiento del sistema.

<span id="doc-section-2" className="armsom-section-anchor" />

## 13.2 Configuración DTS y configuración {#132-dts--config-configuration}

El nodo DTS del Watchdog está definido en el archivo `kernel/arch/arm64/boot/dts/rockchip/rk3576.dtsi`, como se muestra a continuación:

```
wdt: watchdog@2ace0000 {
    compatible = "snps,dw-wdt";
    reg = <0x0 0x2ace0000 0x0 0x100>;
    clocks = <&cru TCLK_WDT0>, <&cru PCLK_WDT0>;
    clock-names = "tclk", "pclk";
    interrupts = <GIC_SPI 40 IRQ_TYPE_LEVEL_HIGH>;
    status = "disabled";
};
```

Los usuarios deben habilitar el `wdt` nodo en el archivo DTS, que normalmente está habilitado de forma predeterminada:

```
&wdt{
    status = "okay";
};
```

Asegúrese de que la siguiente configuración esté habilitada:

```
CONFIG_WATCHDOG = y
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 13.3 Uso {#133-usage}

El dispositivo de vigilancia interno se llama `/dev/watchdog`, y los usuarios pueden controlar el dispositivo a través del `echo` comando.

```
# Write any character except uppercase 'V' to "kick" the watchdog
echo 12 > /dev/watchdog

# Write the uppercase 'V' character to allow the system to "kick" the watchdog automatically
echo V > /dev/watchdog
```

### 13.3.1 Tiempo de espera de vigilancia predeterminado {#1331-default-watchdog-timeout}

De forma predeterminada, el sistema "pateará" automáticamente al perro guardián. Si se escribe un carácter distinto de la 'V' mayúscula en `/dev/watchdog`, el usuario debe "patear" manualmente al perro guardián. Si no se escribe ningún carácter dentro de 44 segundos, el sistema se reiniciará.

**Cálculo:**

```
The default uses tclk 24M, wdt_torr is 0x3fffffff
0x3fffffff / 24000000 (clk) = 44 (sec)
wdt_torr ranges from 0x00000fff to 0x7fffffff with 16 levels.
```

### 13.3.2 Uso de un script de Shell para expulsar al organismo guardián {#1332-using-a-shell-script-to-kick-the-watchdog}

El siguiente script de shell "patea" el perro guardián cada 30 segundos.

```
#!/bin/bash

# Watchdog device file path
WATCHDOG_DEVICE="/dev/watchdog"

# "Kick" the watchdog every 30 seconds
while true; do
  # Write to the watchdog device
  echo "1" > $WATCHDOG_DEVICE
  
  # Wait for 30 seconds
  sleep 30
done
```

### 13.3.3 Usando un programa C para patear al perro guardián {#1333-using-a-c-program-to-kick-the-watchdog}

El siguiente programa en C "patea" el perro guardián cada 30 segundos.


<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

```
#include <stdio.h>
#include <unistd.h>
#include <fcntl.h>
#include <sys/ioctl.h>
#include <linux/watchdog.h>

int main() {
    int wd;
    
    // Open the watchdog device
    wd = open("/dev/watchdog", O_WRONLY);
    if (wd == -1) {
        perror("Unable to open watchdog device");
        return 1;
    }

    // Set an infinite loop to "kick" the watchdog every 30 seconds
    while (1) {
        // Write to the watchdog device
        if (write(wd, "1", 1) == -1) {
            perror("Unable to write to watchdog device");
            close(wd);
            return 1;
        }

        // Wait for 30 seconds before "kicking" the watchdog again
        sleep(30);
    }

    // Close the device
    close(wd);

    return 0;
}
```

</details>


<span id="doc-section-4" className="armsom-section-anchor" />

## 13.4 Configuración avanzada {#134-advanced-settings}

`DW_WDT_DEFAULT_SECONDS` se utiliza para establecer el valor de tiempo de espera predeterminado para Watchdog. De forma predeterminada, si el sistema no "patea" el mecanismo de vigilancia dentro de este tiempo, el mecanismo de vigilancia activará un reinicio. La modificación de este valor cambia el período de tiempo de espera que activa el Watchdog.

### 13.4.1 Modificación de código de ejemplo {#1341-example-code-modification}

Si desea establecer el tiempo de espera predeterminado en 1 segundos, puede modificarlo de la siguiente manera:

```c
#define DW_WDT_DEFAULT_SECONDS 1  // Set default timeout to 1 second
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 13.5 Vigilancia externa {#135-external-watchdog}

Los dispositivos de vigilancia de hardware externos suelen interactuar con el sistema host a través de archivos de dispositivo. En un sistema Linux, si el dispositivo admite un dispositivo de vigilancia de hardware externo, normalmente generará un archivo de dispositivo llamado `wdt_XXX` en el `/dev/` directorio, donde `XXX` representa el nombre o identificador del hardware específico.

Puede verificar si los archivos del dispositivo de vigilancia de hardware externo existen usando el siguiente comando:

```
ls /dev/wdt_*
```

Si el dispositivo existe, indica que el sistema admite el mecanismo de vigilancia de hardware externo.
