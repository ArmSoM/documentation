---
description: "Documentación técnica oficial ArmSoM para el uso PWM. Encuentre especificaciones de productos, pasos de configuración, guías de uso y referencias de desarrollo integradas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "PWM Usage"]
image: /img/armsom-social-card.png
sidebar_label: "6. PWM Uso"
slug: /interface-usage/pwm
sidebar_position: 6
---

# 6. PWM Uso {#6-pwm-usage}

La modulación de ancho de pulso (PWM) es una técnica utilizada para controlar la transmisión de potencia ajustando el ancho de la señal de pulso. Se usa comúnmente en aplicaciones como control de velocidad de motores, ajuste de brillo de LED y otros escenarios donde se usan señales digitales para simular el control analógico.

**Características principales de PWM**

- **Ciclo de trabajo ajustable**: La característica principal de PWM es la capacidad de ajustar el ciclo de trabajo, que es la relación entre el estado "encendido" y el estado "apagado" de la señal. Al ajustar el ciclo de trabajo, la potencia entregada a la carga se puede controlar de manera eficiente.

- **Control de frecuencia**: La frecuencia de una señal PWM determina la velocidad a la que se repiten los pulsos. La frecuencia puede variar desde unos pocos hercios (Hz) hasta varios kilohercios (kHz), según las necesidades de la aplicación.

- **Alta eficiencia**: Las señales PWM son muy eficientes porque la señal está completamente "encendida" o completamente "apagada", minimizando así la pérdida de energía.

- **Simulación de control analógico mediante señales digitales**: Aunque las señales PWM son digitales, sus ciclos de trabajo variables pueden simular efectivamente un voltaje analógico continuo, lo que las hace ideales para controlar dispositivos como motores y luces.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">6.1 PWM Principio de funcionamiento</a><a href="#doc-section-2">6.2 PWM Ejemplos de uso</a><a href="#doc-section-3">6.3 Detallado PWM Uso</a><a href="#doc-section-4">6.4 PWM Luz de fondo</a><a href="#doc-section-5">6.5 Problemas comunes</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 6.1 PWM Principio de funcionamiento {#61-pwm-working-principle}

Una señal PWM es una onda cuadrada, donde la duración del nivel alto (ON) se denomina ancho de pulso y la duración del nivel bajo (OFF) es la parte restante del período. El ciclo de trabajo de la señal es la relación entre el tiempo de alto nivel y el período total.

El ciclo de trabajo suele expresarse como porcentaje:

**Ciclo de trabajo = (Tiempo/período de alto nivel) × 100%**

Por ejemplo:

- Un ciclo de trabajo del 50% significa que la señal permanece en un nivel alto durante la mitad del período y en un nivel bajo durante la otra mitad.
- Un ciclo de trabajo del 25% significa que la señal permanece alta durante un cuarto del período y baja durante los tres cuartos restantes.

<span id="doc-section-2" className="armsom-section-anchor" />

## 6.2 PWM Ejemplos de uso {#62-pwm-usage-examples}

### 6.2.1 PWM Pines {#621-pwm-pins}

La placa de la serie ArmSoM tiene pines PWM en todos los pines 40, tomando Sige7 como ejemplo: [Sige7 40 Definición de PIN](https://docs.armsom.org/armsom-sige7#hardware-pin-definitions)

### 6.2.2 Habilitación de PWM Interfaces de comunicación {#622-enabling-pwm-communication-interfaces}

Las interfaces PWM están deshabilitadas de forma predeterminada y deben habilitarse para su uso.

En el sistema operativo Ubuntu/debit, el archivo /boot/uEnv/uEnv. El archivo txt se utiliza para configurar los parámetros de inicio del sistema y los complementos del árbol de dispositivos. Puede habilitar o deshabilitar el complemento del árbol de dispositivos PWM editando este archivo

Para verificar o habilitar superposiciones relacionadas con PWM, siga estos pasos:

- **Ver la configuración de superposición del árbol de dispositivos**

Abrir archivo: abra /boot/uEnv/uEnv. txt a través de la terminal, por ejemplo:

```bash
root@armsom:/home/armsom# sudo /boot/uEnv/uEnvarmsom-sige7.txt
```

Tomando como ejemplo la activación de pwm2-m1 y pwm5-m2, modifíquelo de la siguiente manera:
```
root@armsom:~# vi /boot/uEnv/uEnvarmsom-sige7.txt
...
dtoverlay=/dtb/overlay/rk3588-armsom-pwm2-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm3-m1.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-pwm5-m2.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm6-m2.dtbo
.....
```

Después de editar, guarde el archivo y salga del editor. Reinicie el sistema para que los cambios surtan efecto:

```bash
// First execute sync
root@armsom-sige5:/home/armsom# sync
root@armsom-sige5:/home/armsom# sudo reboot
```

:::tip
- P: Si el sistema se reinicia desconectándolo directamente, ¿es posible que los archivos no se actualicen o que el sistema de superposición no se inicie?
- R: Cuando desconecta abruptamente la alimentación o fuerza un apagado, existe el riesgo de que los archivos no se sincronicen correctamente desde la memoria (RAM) al dispositivo de almacenamiento (por ejemplo, disco duro o SSD). Esto sucede porque el sistema operativo normalmente almacena datos en la memoria caché y los escribe en el disco periódicamente. Para evitar este problema, se recomienda ejecutar el comando "sync" antes de apagar, asegurándose de que todos los datos se escriban en el disco antes de desconectar la alimentación o apagar.

:::

<span id="doc-section-3" className="armsom-section-anchor" />

## 6.3 Detallado PWM Uso {#63-detailed-pwm-usage}

Para conocer el uso del kernel y del espacio de usuario de PWM, consulte la `Documentation/pwm.txt` archivo. A continuación se muestra un enfoque en la sección de espacio de usuario. Como se describe en el `pwm.txt` documento, PWM proporciona interfaces de espacio de usuario bajo el `/sys/class/pwm/` directorio. Una vez que el controlador PWM se haya cargado correctamente, aparecerá un `pwmchip0` El directorio se crea en `/sys/class/pwm/`. Para habilitar el PWM temporizador 0, escriba `0` al `export` archivo. Esto crea un `pwm0` directorio. Por el contrario, escribir `0` al `unexport` El archivo desactiva el temporizador PWM y elimina el `pwm0` directorio. El directorio contiene los siguientes archivos:

- `enable`: escribir `1` para habilitar PWM, escriba `0` para desactivar PWM.
- `polarity`: Las opciones son `normal` o `inversed`, que indica si el nivel del pin de salida está invertido.
- `duty_cycle`: En modo normal, esto representa la duración del período de alto nivel dentro de un ciclo (en nanosegundos). En modo inverso, esto representa la duración del nivel bajo.
- `period`: Representa el período de la onda PWM (en nanosegundos).
- `oneshot_count`: Representa el número de PWM formas de onda en modo de una sola vez. El valor no puede exceder 255.

### 6.3.1 Verificar PWM equipo {#631-check-pwm-equipment}

Después de habilitar la interfaz de comunicación PWM, puede usar el siguiente comando para verificar si PWM está activado

```
root@armsom:~# ls /sys/class/pwm/
pwmchip0  pwmchip1  pwmchip2
root@armsom:~# cat /sys/kernel/debug/pwm
platform/febd0010.pwm, 1 PWM device
 pwm-0   ((null)              ): period: 0 ns duty: 0 ns polarity: normal

platform/fd8b0020.pwm, 1 PWM device
 pwm-0   ((null)              ): period: 0 ns duty: 0 ns polarity: normal

platform/fd8b0010.pwm, 1 PWM device
 pwm-0   (pwm-fan             ): requested period: 50000 ns duty: 0 ns polarity: normal
```
De forma predeterminada, el sistema habilita el ventilador PWM. Cuando se habilitan varios complementos del árbol de dispositivos PWM, cuanto menor sea el valor del controlador PWM, menor será el chip PWM asignado por el sistema. Por ejemplo, en el ejemplo anterior
Pwmchip1 corresponde a pwm2-m1, pwmchip2 corresponde a pwm5-m2 y el nodo correspondiente a pwm-fan es pwm1 correspondiente a pwmchip0.

### 6.3.2 PWM modo de control {#632-pwm-control-mode}

A continuación se muestra un ejemplo para `pwmchip1` establecer `pwm2` frecuencia de salida a 100KHz, con un ciclo de trabajo de 50%, polaridad normal, en modo One-shot:

```

echo 0 > /sys/class/pwm/pwmchip1/export


echo 1000000 > /sys/class/pwm/pwmchip1/pwm0/period


echo 500000 > /sys/class/pwm/pwmchip1/pwm0/duty_cycle


echo "normal" > /sys/class/pwm/pwmchip1/pwm0/polarity


echo 1 > /sys/class/pwm/pwmchip1/pwm0/enable


echo 0 > /sys/class/pwm/pwmchip1/unexport
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 6.4 PWM Luz de fondo {#64-pwm-backlight}

El modo continuo es el más utilizado para PWM, especialmente para retroiluminación.

### 6.4.1 Retroiluminación DTS {#641-backlight-dts}

A continuación se muestra un nodo de configuración de retroiluminación típico en el archivo DTS:


<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

```
backlight: backlight {
    compatible = "pwm-backlight";
    pwms = <&pwm0 0 25000 0>;
    brightness-levels = <
        0 1 2 3 4 5 6 7
        8 9 10 11 12 13 14 15
        16 17 18 19 20 21 22 23
        24 25 26 27 28 29 30 31
        32 33 34 35 36 37 38 39
        40 41 42 43 44 45 46 47
        48 49 50 51 52 53 54 55
        56 57 58 59 60 61 62 63
        64 65 66 67 68 69 70 71
        72 73 74 75 76 77 78 79
        80 81 82 83 84 85 86 87
        88 89 90 91 92 93 94 95
        96 97 98 99 100 101 102 103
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
    enable-gpios = <&gpio1 13 GPIO_ACTIVE_HIGH>;
};
```

</details>


- `pwms = <&pwm0 0 25000 0>` se describe en la sección del nodo PWM anterior.
- el `brightness-levels` La matriz normalmente contiene 256 elementos, y 255 representa el brillo total en PWM.
- `default-brightness-level` especifica el nivel de retroiluminación predeterminado, que se establece en 200 en este ejemplo.
- `enable-gpios` indica el pin GPIO utilizado para habilitar la luz de fondo, que se puede eliminar si no se utiliza.

### 6.4.2 PWM Depuración de retroiluminación {#642-pwm-backlight-debugging}

Para determinar el valor de apagado de la retroiluminación para el `brightness-level`, puede depurar el brillo de la luz de fondo a través de la línea de comando escribiendo valores en `/sys/class/backlight/backlight/brightness`. Si PWM se establece en polaridad normal, los valores oscilan entre 0 y 255. Puedes ajustar el `brightness-levels` matriz en consecuencia, cambiando los valores mínimo y máximo según el brillo de la retroiluminación observado.

<span id="doc-section-5" className="armsom-section-anchor" />

## 6.5 Problemas comunes {#65-common-issues}

### 6.5.1 PWM Configuración de extracción de pasador para el regulador PWM {#651-pwm-pin-pull-configuration-for-pwm-regulator}

Durante un reinicio, es posible que los registros GRF no se restablezcan, lo que provoca que cambie el voltaje predeterminado del regulador PWM. Para evitar esto, configure el menú desplegable o desplegable del pin PWM para que coincida con su estado predeterminado. Esto sólo es necesario cuando se utiliza PWM para la regulación de voltaje.

- Utilice el esquema de hardware para determinar el estado desplegable o desplegable predeterminado para el pin PWM. Por ejemplo, para PWM2 como regulador de voltaje, verifique el esquema para conocer su configuración de extracción (por ejemplo, "d" para extracción, "u" para extracción).

- En el archivo DTS, defina el pinctrl desplegable PWM:

```
pwm2_pin_pull_down: pwm2-pin-pull-down {
    rockchip,pins =
    <1 19 RK_FUNC_1 &pcfg_pull_down>;
};
```

- Luego aplique el PWM pinctrl en el DTS:

```
&pwm2 {
    status = "okay";
    pinctrl-names = "active";
    pinctrl-0 = <&pwm2_pin_pull_down>;
};
```

### 6.5.2 No se puede detectar PWM Forma de onda en el osciloscopio {#652-unable-to-detect-pwm-waveform-on-oscilloscope}

Si la forma de onda no es visible en el osciloscopio, verifique lo siguiente:

1. Inspeccione el registro del contador PWM para verificar si los valores cambian. Si el registro no cambia, indica un problema con la operación PWM.
2. Los problemas comunes incluyen problemas de reloj, configuraciones de registro PWM incorrectas (por ejemplo, habilitar PWM, configurar el ciclo de trabajo correcto) y configuraciones adicionales requeridas para chips como el RK3368.

Si el registro del contador está cambiando pero la señal aún no es visible, el problema puede estar en la configuración del pin, como por ejemplo:

1. Problemas con IOMUX.
2. Configuraciones erróneas del dominio IO.
