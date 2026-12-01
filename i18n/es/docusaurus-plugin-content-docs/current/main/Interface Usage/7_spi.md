---
description: "Documentación técnica oficial ArmSoM para el uso SPI. Encuentre especificaciones de productos, pasos de configuración, guías de uso y referencias de desarrollo integradas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "SPI Usage"]
image: /img/armsom-social-card.png
sidebar_label: "7. SPI Uso"
slug: /interface-usage/spi
sidebar_position: 7
---

# 7. SPI Uso {#7-spi-usage}

SPI (Interfaz periférica serie) es un protocolo de comunicación serie síncrono común que se utiliza para el intercambio de datos entre microcontroladores (MCU) y dispositivos externos. Fue propuesto por Motorola a principios de 1980 y se usa ampliamente en varios sistemas integrados, como sensores, pantallas, dispositivos de almacenamiento y más.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">7.1 SPI Principio de funcionamiento de la comunicación</a><a href="#doc-section-2">7.2 SPI Ejemplo de uso</a><a href="#doc-section-3">7.3 Prueba de bucle invertido</a><a href="#doc-section-4">7.4 Problemas comunes</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 7.1 SPI Principio de funcionamiento de la comunicación {#71-spi-communication-working-principle}

El protocolo SPI utiliza una arquitectura maestro-esclavo, donde un dispositivo maestro controla uno o más dispositivos esclavos para el intercambio de datos. Su principio de funcionamiento incluye principalmente cuatro líneas de señal y control de sincronización:

1. Líneas de señal
- **MOSI (Master Out Slave In)**: La línea de datos utilizada para enviar datos desde el dispositivo maestro al dispositivo esclavo.
- **MISO (Maestro en esclavo fuera)**: La línea de datos utilizada para enviar datos desde el dispositivo esclavo al dispositivo maestro.
- **SCK (reloj serie)**: La señal de reloj generada por el dispositivo maestro para sincronizar la transmisión de datos.
- **SS/CS (selección de esclavo/selección de chip)**: La línea utilizada por el dispositivo maestro para seleccionar el dispositivo esclavo para la comunicación. Cuando la línea SS está baja, indica que se ha seleccionado un dispositivo esclavo específico para la comunicación.

2. Transmisión de datos
- **Transmisión síncrona**: Los datos se transmiten de forma sincrónica bajo el control de la señal del reloj. Cada pulso de reloj transmite un bit de datos, que se envía a través de la línea MOSI o MISO.
- **Comunicación full-duplex**: SPI es un protocolo de comunicación full-duplex, lo que significa que tanto el dispositivo maestro como el esclavo pueden enviar y recibir datos simultáneamente.

3. Polaridad y fase del reloj
- **Polaridad del reloj (CPOL)**: El nivel de la línea del reloj (alto o bajo) determina el momento de la transmisión de datos.
- **Fase de reloj (CPHA)**: el tiempo de muestreo de datos, normalmente en el flanco ascendente o descendente del pulso del reloj.
- SPI admite cuatro configuraciones de reloj diferentes (combinaciones de CPOL y CPHA), lo que permite la compatibilidad con diferentes periféricos.

<span id="doc-section-2" className="armsom-section-anchor" />

## 7.2 SPI Ejemplo de uso {#72-spi-usage-example}

### 7.2.1 SPI Pines {#721-spi-pins}

Las placas de la serie ArmSoM tienen periféricos SPI en el encabezado de pines 40. El siguiente ejemplo utiliza el tablero Sige7. [Sige7 40PIN Configuración de pines](https://docs.armsom.org/zh/armsom-sige7#%E5%BC%95%E8%84%9A%E5%AE%9A%E4%B9%89).

| SPI    | Alfiler         | Función  | 
| -------- | ----------- | ----------- |
| SPI0_MOSI_M2 | 19            | Línea de datos maestro-esclavo. |
| SPI0_MISO_M2 | 21            | Línea de datos de esclavo a maestro. |
| SPI0_CLK_M2  | 23            | Señal de reloj generada por el maestro. |
| SPI0_CS0_M2 | 24            | Se utiliza para seleccionar el dispositivo esclavo específico. |
| SPI0_CS1_M2 | 26            | Se utiliza para seleccionar el dispositivo esclavo específico.|

### 7.2.2 Habilitación de SPI Interfaz de comunicación {#722-enabling-spi-communication-interface}

Las interfaces SPI están deshabilitadas de forma predeterminada y deben habilitarse para su uso.

En el sistema operativo Ubuntu/debian, el archivo/boot/uEnv/uEnv. El archivo txt se utiliza para configurar los parámetros de inicio del sistema y los complementos del árbol de dispositivos. Puede habilitar o deshabilitar el complemento del árbol de dispositivos SPI editando este archivo para garantizar que el bus SPI se pueda cargar correctamente al inicio.

Para verificar o habilitar las superposiciones del árbol de dispositivos SPI, siga estos pasos:

- **Verifique la configuración de superposición del árbol de dispositivos**

Abrir archivo: abra /boot/uEnv/uEnv. txt a través de la terminal, por ejemplo:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

Tomando la activación de spi0 y spi1 como ejemplo, abra rk3588-armsom-spi1-m1-cs0-spidev de la siguiente manera:

```
dtoverlay=/dtb/overlay/rk3588-armsom-spi0-m2-cs0-cs1-spidev.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-spi1-m1-cs0-spidev.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-uart2-m0.dtbo
```

Retire el `#` antes de dtoverlay, después de editar, guarde el archivo y salga del editor para reiniciar el sistema y que la configuración surta efecto:

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- **P: Si la alimentación se apaga abruptamente, ¿podrían los archivos no guardarse o el sistema de superposición no podría iniciarse?**
- **A:** Cuando la alimentación se apaga abruptamente o el sistema se apaga a la fuerza, existe el riesgo de que los archivos no se sincronicen desde la memoria (RAM) con los dispositivos de almacenamiento (como discos duros o SSD). Esto sucede porque el sistema operativo normalmente almacena datos en la memoria caché y los escribe periódicamente en el disco. Para evitar este problema, se recomienda ejecutar el comando "sincronizar" antes de apagar para garantizar que todos los datos se escriban en el disco antes de apagar.

:::

- **Verifique que SPI esté habilitado**

Después de habilitar el complemento del árbol de dispositivos SPI, reinicie la placa y use el archivo del dispositivo SPI para determinar si el controlador SPI se ha cargado correctamente.

```bash
armsom@armsom-sige5:~$ ls /dev/spi*
/dev/spidev4.1
```
Los archivos de dispositivo correspondientes a SPI_0 son spidev0.0 y spidev0.1. La diferencia entre spidev0.0 y spidev0.1 radica en la señal de selección de chip. spidev0.0 usa CS0, spidev0.1 usa CS1 y el nodo de spid1 es/dev/spidev1.0.

<span id="doc-section-3" className="armsom-section-anchor" />

## 7.3 Prueba de bucle invertido {#73-loopback-test}

Según los parámetros relevantes de ioctl, se pueden escribir SPI programas de prueba. Para simplificar, este ejemplo solo realiza pruebas de bucle invertido SPI. Durante la prueba, simplemente cortocircuite los pines MISO y MOSI de SPI en la placa (pines 19 y 21 en la placa) a través de tapas de puente para lograr la prueba de bucle invertido.

De esta manera, los datos enviados se pueden recuperar, lo que facilita verificar si la funcionalidad SPI está funcionando correctamente.

Código de prueba:


<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

```c
#include <sys/ioctl.h>
#include <sys/types.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <unistd.h>
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <linux/spi/spidev.h>

#define SPI_DEV_PATH "/dev/spidev4.1"

/* SPI receive and send buffers */
unsigned char tx_buffer[100] = "hello the world ! ArmSoM is awesome!";
unsigned char rx_buffer[100];

int fd;                  					// SPI device file descriptor
static unsigned  mode = SPI_MODE_2;         // SPI mode
static uint8_t bits = 8;        			// Bits per word for data
static uint32_t speed = 10000000; 			// Transmission speed
static uint16_t delay = 0;          			// Delay between transmissions

// SPI transfer function
void transfer(int fd, uint8_t const *tx, uint8_t const *rx, size_t len)
{
  	int ret;
  	struct spi_ioc_transfer tr = {
      	.tx_buf = (unsigned long)tx,
      	.rx_buf = (unsigned long)rx,
      	.len = len,
      	.delay_usecs = delay,
      	.speed_hz = speed,
      	.bits_per_word = bits,
      	.tx_nbits = 1,
      	.rx_nbits = 1
  	};

  	// Perform SPI transfer
  	ret = ioctl(fd, SPI_IOC_MESSAGE(1), &tr);
  	if (ret < 1)
  	  	perror("SPI transfer failed");
}

// SPI initialization function
void spi_init(int fd)
{
  	int ret;

	// Set SPI mode
  	ret = ioctl(fd, SPI_IOC_WR_MODE32, &mode);
  	if (ret == -1)
  	  	perror("Can't set SPI mode");

	// Set bits per word
  	ret = ioctl(fd, SPI_IOC_WR_BITS_PER_WORD, &bits);
  	if (ret == -1)
    	perror("Can't set bits per word");

	// Set maximum speed
  	ret = ioctl(fd, SPI_IOC_WR_MAX_SPEED_HZ, &speed);
  	if (ret == -1)
    	perror("Can't set max speed");

	// Print configuration
   	printf("SPI Mode: 0x%x\n", mode);
    printf("Bits per word: %d\n", bits);
    printf("Max speed: %d Hz (%d KHz)\n", speed, speed / 1000);
}

int main(int argc, char *argv[])
{
	if (argc < 2) {
    	fprintf(stderr, "Usage: %s [device_path]\n", argv[0]);
    	return -1;
	}

	// Open SPI device
	fd = open(argv[1], O_RDWR); // Open the file and enable read/write
    if (fd < 0) {
        perror("Can't open SPI device");
        return -1;
    }

	// Initialize SPI configuration
	spi_init(fd);

	// Clear receive buffer
	memset(rx_buffer, 0, sizeof(rx_buffer));

	// Perform data transmission and reception
	transfer(fd, tx_buffer, rx_buffer, sizeof(tx_buffer));

	// Print the contents of send and receive buffers
	printf("TX Buffer: %s\n", tx_buffer);
	printf("RX Buffer: %s\n", rx_buffer);

	// Close the device
	close(fd);

	return 0;
}
```

</details>


### 7.3.1 Compilar y ejecutar {#731-compile-and-run}

```
# Compile
armsom@armsom-sige5:~$ gcc spi_selftest.c -o spi_selftest

# Run
armsom@armsom-sige5:~$ sudo ./spi_selftest /dev/spidev4.1 // Shorted
SPI Mode: 0x2
Bits per word: 8
Max speed: 10000000 Hz (10000 KHz)
TX Buffer: hello the world ! ArmSoM is awesome!
RX Buffer: hello the world ! ArmSoM is awesome!

armsom@armsom-sige5:~$ sudo ./spi_selftest /dev/spidev4.1 // Not shorted
SPI Mode: 0x2
Bits per word: 8
Max speed: 10000000 Hz (10000 KHz)
TX Buffer: hello the world ! ArmSoM is awesome!
RX Buffer: ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒
```


<span id="doc-section-4" className="armsom-section-anchor" />

## 7.4 Problemas comunes {#74-common-issues}

### 7.4.1 SPI Sin señal {#741-spi-no-signal}

Aquí hay algunos pasos para solucionar problemas de SPI sin señal:

1. **Asegúrese de que el controlador esté funcionando**: Antes de depurar, asegúrese de que el controlador SPI se esté ejecutando correctamente y que el sistema esté configurado para manejar las operaciones SPI.
   
2. **Verifique la configuración de IOMUX**: Verifique que la configuración IOMUX para los cuatro pines SPI (MOSI, MISO, SCK, CS) sea correcta y esté alineada con la configuración de su hardware.

3. **Verificar la integridad de la señal**: Al transmitir datos (TX), verifique que el pin TX tenga una forma de onda normal. Además, verifique que la señal del reloj (CLK) esté presente y que la línea de selección de chip (CS) esté baja.

4. **Mejorar la calidad de la señal**: Si la frecuencia del reloj es alta, es posible que necesite aumentar la potencia del controlador para mejorar la calidad de la señal.

5. **Compruebe si DMA está habilitado**: Si desea confirmar que DMA está habilitado, busque mensajes específicos en los registros UART. La ausencia de los siguientes mensajes indica que DMA está habilitado:

```
[ 0.457137] Failed to request TX DMA channel
[ 0.457237] Failed to request RX DMA channel
```

### 7.4.2 Configuración del retardo de muestreo del reloj {#742-clock-sampling-delay-configuration}

Para altas tasas de E/S de SPI, es posible que el modo estándar SPI no pueda igualar el retardo de salida del dispositivo externo. Esto puede provocar que el maestro SPI no pueda capturar datos válidos. En tales casos, es necesario habilitar la lógica SPI Read Sample Delay (rsd). Las características clave de la lógica de control rsd son:

- Los valores de retraso configurables son 0, 1, 2 y 3.
- La unidad de retardo es 1 SPI ciclo de reloj (reloj de funcionamiento del controlador).

Por ejemplo, si el reloj SPI (spi_clk) es 200MHz (con un período de ciclo 5ns), la configuración de retardo real en términos de valor efectivo sería:

- Para una configuración de 12ns rx-sample-delay, el valor de retraso válido más cercano es 10ns (ya que el sistema admite 0ns, 5ns, 10ns y 15ns).

Por lo tanto, si establece un retraso de 12ns, se redondeará a 10ns.

### 7.4.3 SPI Velocidad de transferencia y optimización de alta utilización de CPU {#743-spi-transfer-rate-and-high-cpu-utilization-optimization}

Cuando la tasa de transferencia SPI es baja o hay una carga de E/S alta, la utilización de la CPU puede ser alta debido a las siguientes razones:

- **Granularidad de transferencia pequeña**: Si el tamaño de la transferencia SPI es pequeño, pero se necesitan muchas transferencias, se generarán interrupciones y programaciones frecuentes.
  - SPI programación de hilos.
  - Programación de interrupciones (si se utilizan transferencias impulsadas por interrupciones).
  - Programación de inactividad de la CPU.

**Direcciones de optimización**:

1. **Habilitar tiempo de ejecución automática**: establezca el retraso de suspensión automática en tiempo de ejecución en 500ms (este valor puede variar según las pruebas reales). Puedes modificar esto agregando el `rockchip,autosuspend-delay-ms` atributo al árbol de dispositivos (DTS).

2. **Menor carga de CPU**: Cambie a transferencias controladas por interrupciones (IRQ) en lugar de transferencias directas, lo que podría proporcionar una ventaja de rendimiento. Para una transferencia basada en DMA, es posible que también necesite optimizar los controladores de interrupciones.

3. **Reduzca la carga de la CPU con DMA**: Si usa DMA, ajuste la canalización TX DMA para reducir el tiempo de espera en las funciones de devolución de llamada de DMA y asegúrese de que la CPU pase menos tiempo esperando que el FIFO termine de transmitir.
