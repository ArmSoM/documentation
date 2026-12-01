---
description: "Documentación técnica oficial ArmSoM para FAN Interface. Encuentre especificaciones de productos, pasos de configuración, guías de uso y referencias de desarrollo integradas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAN Interface"]
image: /img/armsom-social-card.png
sidebar_label: "8. Interfaz de ventilador"
slug: /interface-usage/fan
sidebar_position: 8
---

# 8. Interfaz de ventilador {#8-fan-interface}

## 8.1 Modelo de interfaz y conexión {#81-interface-model-and-connection}

Los conectores del ventilador y los circuitos de control varían según la placa. Los siguientes modelos utilizan ventiladores 5V con control de velocidad del lado bajo conmutado PWM. El retorno conmutado no es una salida lógica independiente PWM.

| Revisión de producto/hardware | Conector | Definición de pin |
| --- | --- | --- |
| Sige5 V1.3, Sige7 V1.1 | CN32, 0.8mm 1×3P | 1: 5V; 2: GND; 3: PWM-retorno del lado bajo conmutado |
| Sige6 V1.0 | J19, 0.8mm 1×2P | 1: 5V; 2: PWM-retorno del lado bajo conmutado |
| Otros modelos | Consulte el esquema del producto/tabla de pines. | No infiera el cableado a partir del número de pines o del color del cable. |

![sige5-fan](/img/general-tutorial/interface-usage/fan.png)

<div className="armsom-image-caption">sige5-fan</div>

**Notas de conexión:**
- El pin 5V alimenta el ventilador; GND es un terreno fijo.
- Un transistor de placa conmuta el retorno del lado bajo. Un ventilador de dos cables utiliza el retorno conmutado para controlar la velocidad PWM; conectar su cable negativo a tierra fija evita este circuito.
- En un ventilador de tres /four-wire, la entrada PWM, la salida del tacómetro y el retorno de alimentación son señales diferentes. Compruebe la referencia del ventilador, la asignación de cables y los pines de la placa; consulte las dimensiones en la especificación del conector.

## 8.2 Usando el ventilador {#82-using-the-fan}

El siguiente ejemplo tiene seis estados (0–5). Los umbrales de temperatura y los valores PWM dependen de la imagen y el árbol de dispositivos:

| Temperatura   | Estado | PWM Velocidad |
| ------------- | ----- | --------- |
| Por debajo de 50°C    | 0     | 0         |
| 50°C - 55°C   | 1     | 50        |
| 55°C - 60°C   | 2     | 100       |
| 60°C - 65°C   | 3     | 150       |
| 65°C - 70°C   | 4     | 200       |
| Por encima de 70°C    | 5     | 250       |

### 8.2.1 Verify PWM Se reconoce el dispositivo del ventilador {#821-verify-pwm-fan-device-is-recognized}

Después de reiniciar, puede verificar si el dispositivo del ventilador ha sido reconocido y configurado correctamente ejecutando el siguiente comando:

```
root@armsom-sige5:/home/armsom# ls /sys/class/thermal/
```

Si la configuración de pwm-fan se realiza correctamente en el árbol de dispositivos, debería ver un directorio como `thermal_zoneX`, que contiene información relacionada con el control del ventilador.

### 8.2.2 Ajuste de temperatura y velocidad del ventilador {#822-adjusting-temperature-and-fan-speed}

La velocidad del ventilador está controlada por la temperatura. Cuando la temperatura del sistema alcanza un cierto umbral, el sistema ajustará automáticamente la velocidad del ventilador. Puede simular manualmente los cambios de temperatura para probar si el ventilador funciona correctamente.

Puede controlar la política de temperatura a través del subsistema térmico. Por ejemplo, para verificar el estado de temperatura actual, puede usar el siguiente comando:

```
root@armsom-sige5:/home/armsom# cat /sys/class/thermal/thermal_zone0/temp
```

Si la temperatura excede un cierto umbral, el sistema ajustará automáticamente la velocidad del ventilador. Por ejemplo, puede utilizar pruebas de estrés para aumentar rápidamente la temperatura del chip y verificar el funcionamiento del ventilador:

```
root@armsom-sige5:/home/armsom# stress --cpu 4
```
