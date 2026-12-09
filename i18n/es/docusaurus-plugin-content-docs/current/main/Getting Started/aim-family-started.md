--- 
keywords: [armsom, armsom-aim, som, maker kit, Rockchip]
sidebar_label: "Primeros pasos con la serie AIM"
sidebar_position: 18
slug: /aim-family-started
---
descripción: "Documentación técnica oficial ArmSoM para el manual de usuario de la familia AIM. Encuentre especificaciones del producto, pasos de configuración, guía de uso y referencias de desarrollo integradas".
Imagen: /img/armsom-social-card.png
# Manual de usuario de la familia AIM  {#aim-family-user-manual}

Aquí está la traducción:

---

**Manual de usuario de AIM:** Este manual ayuda a los usuarios a comprender el uso básico del kit de desarrollo AIM y los preparativos necesarios. Comienza a usar tu módulo AI 🚀

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">Empezando</a><a href="#doc-section-2">Uso de la interfaz</a><a href="#doc-section-3">Grabación de imágenes del sistema</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## Empezando {#getting-started}

Antes de comenzar a utilizar el kit de desarrollo AIM, prepare los siguientes elementos:

### Preparación de herramientas {#tools-preparation}
* Fuente de alimentación
* Instalación del sistema (elija uno)
  * Arranque eMMC integrado
    * USB Cable de datos tipo C: escriba la imagen en el kit de desarrollo AIM desde el puerto tipo C. Necesitará un cable de datos tipo C para conectar el kit de desarrollo AIM a una PC.
  * Arranque con tarjeta MicroSD/TF
    * Tarjeta MicroSD/TF: Clase 10 o superior, al menos 8GB SDHC y un lector de tarjetas.
    * Las siguientes son tarjetas TF de alta velocidad probadas y verificadas por el equipo ArmSoM:
      * SanDisk 32GB TF (MicroSD) (Recomendado para desarrolladores)
      * Tarjeta de vigilancia de seguridad y cámara de salpicadero SanDisk 32GB TF (MicroSD) (recomendada para funcionamiento a largo plazo)
      * SanDisk TF 8G Clase 10 microSD 
      * SanDisk TF 128G Clase 10 microSD XC TF 128G 48MB/S

Puede configurar el kit de desarrollo AIM como una computadora de escritorio interactiva o una computadora sin cabeza a la que solo se puede acceder a través de la red. Para configurar el kit de desarrollo AIM como una computadora sin cabeza, configure el nombre de host, la cuenta de usuario, la conexión de red y SSH al instalar el sistema operativo por primera vez. Si desea utilizar el kit de desarrollo AIM directamente, necesitará los siguientes accesorios adicionales:

**Artículos opcionales**
* Teclado y ratón
* HDMI monitor y HDMI cable
* Monitor DP y cable DP
* cable ethernet
* Módulo de cámara
  * Se recomienda utilizar el [módulo de cámara 1](./armsom-camera-module1).
* pantalla LCD
  * Se recomienda utilizar el [Pantalla 10 HD](./armsom-display-10-hd).

### Fuente de alimentación {#power-supply}

La siguiente tabla muestra las especificaciones de energía necesarias para alimentar el kit de desarrollo AIM. Puede utilizar cualquier fuente de alimentación de alta calidad que proporcione el modo de alimentación correcto.

| modelo        | Potencia recomendada (voltaje/corriente) | Modo de energía |
| ------------ | ----------------------------------- | ---------- |
| AIM7 + AIM-IO | 5V/3A, 9V/2A, 12V/2A, 15V/2A       | Adaptador CC, 2.5mm |
| AIM5 + AIM-IO | 5V/3A, 9V/2A, 12V/2A, 15V/2A       | Adaptador CC, 2.5mm |

<span id="doc-section-2" className="armsom-section-anchor" />

## Uso de la interfaz {#interface-usage}

El kit de desarrollo AIM admite múltiples imágenes del sistema y puede elegir la imagen adecuada para descargar según sus necesidades.

:::info
información
Una imagen del sistema incluye el kernel Linux, programas básicos, etc., que son esenciales para ejecutar el kit de desarrollo AIM, por lo que debe instalar la imagen antes de ejecutar el producto.

:::

### 1. Puerto serie de depuración {#1-debug-serial-port}

Conecte un adaptador serie USB a TTL de la siguiente manera:

![armsom-aimio-debug](/img/aim/armsom-aimio-debug.png)

<div className="armsom-image-caption">armsom-aimio-depuración</div>


| AIM-IO | Conexión | Adaptador serie |
| --- | --- | --- |
| **GND** (alfiler 11) | ---> | GND |
| **RX** (alfiler 3) | ---> | TX |
| **TX** (alfiler 4) | ---> | RX |

### 2. Ethernet {#2-ethernet}

1. Conecte un extremo de un cable Ethernet al puerto Ethernet ArmSoM-AIM y el otro a un enrutador con una conexión de red que funcione.
2. Después del inicio, DHCP asigna automáticamente una dirección IP a la interfaz Ethernet; no se requiere configuración adicional.
3. Utilice el siguiente comando en el sistema ArmSoM-AIM Linux para ver la dirección IP:

```bash
root@armsom-aim7:/# ip a
```

Puede encontrar la dirección IP conectando una pantalla HDMI y ejecutando `ip a`, usando el [depurar puerto serie](#1-debug-serial-port), o viendo la página de administración del enrutador. Si la placa no aparece en el enrutador, verifique que Linux se haya iniciado, verifique o reemplace el cable Ethernet y pruebe con otro enrutador si es posible.

:::tip

La asignación de dirección DHCP en ArmSoM-AIM no requiere configuración adicional.

:::

uso `ping` para comprobar la conectividad de la red. prensa <kbd>control</kbd>+<kbd>C</kbd> para detenerlo.

```bash
armsom@armsom-aim7:~$ ping www.baidu.com
```

### 3. HDMI {#3-hdmi}

| modelo | AIM7 | AIM5 |
| --- | --- | --- |
| Resolución | 8Kp60 | 4Kp120 |

1. Conecte ArmSoM-AIM a una pantalla HDMI con un cable HDMI.
2. Después de que se inicia Linux, la salida de imagen en la pantalla confirma que HDMI está funcionando.

:::tip

La mayoría de los puertos HDMI de portátiles solo admiten salida, no entrada HDMI. Antes de conectar la salida HDMI de la placa a una computadora portátil, confirme que la computadora portátil admita la entrada HDMI. Si no se muestra ninguna imagen, asegúrese de estar utilizando una imagen de escritorio; Las imágenes del servidor solo proporcionan salida de terminal.

:::

### 4. DisplayPort {#4-displayport}

| modelo | AIM7 | AIM5 |
| --- | --- | --- |
| Resolución | 4Kp60 | 4Kp60 |

1. Conecte ArmSoM-AIM a una pantalla DisplayPort con un cable DP.
2. Después de que se inicia Linux, la salida de imagen en la pantalla confirma que la interfaz DP está funcionando.

### 5. USB {#5-usb}

| modelo | AIM7 |
| --- | --- |
| USB | 1 × Tipo C 2.0, 4 × USB 3.0 |

:::info
información
Puede conectar un concentrador USB para ampliar la cantidad de puertos USB.

:::

#### Pruebe un mouse o teclado USB {#test-a-usb-mouse-or-keyboard}

1. Conecte un teclado o mouse USB a un puerto ArmSoM-AIM USB.
2. Conecte ArmSoM-AIM a una pantalla HDMI.
3. Si puede operar el sistema con el teclado o el mouse, el puerto USB está funcionando. Un mouse requiere una imagen de escritorio.

#### Pruebe un dispositivo de almacenamiento USB {#test-a-usb-storage-device}

1. Conecte una unidad flash USB o un disco USB externo a un puerto ArmSoM-AIM USB.
2. El siguiente comando debería mostrar un `sdX` dispositivo cuando se reconoce la unidad:

```bash
armsom@armsom-aim7:/# cat /proc/partitions | grep "sd*"
```

3. Monte la unidad para ver sus archivos:

```bash
armsom@armsom-aim7:/# sudo mount /dev/sda1 /test/
```

4. uso `df -h` para comprobar la capacidad y el punto de montaje.

#### USB Cámara {#usb-camera}

1. Conecte una cámara USB que admita UVC a un puerto ArmSoM-AIM USB.
2. uso `v4l2-ctl --list-devices` para identificar el nodo del dispositivo de la cámara, como `/dev/video0`.
3. En una sesión de escritorio, puedes abrir la cámara USB directamente con Cheese/guvcview. Consulta [ArmSoM Aplicaciones de cámara](../Advanced%20Manual/2.armsom-camera.md) para ver las instrucciones.

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-cam</div>

También puedes obtener una vista previa, capturar una imagen o grabar un vídeo con GStreamer:

```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! xvimagesink
```


<span id="doc-section-3" className="armsom-section-anchor" />

## Grabación de imágenes del sistema {#system-image-burning}

### 1. Obtención de la imagen del sistema {#1-obtaining-the-system-image}

Visite la página de recursos de Baidu Cloud para obtener la imagen del sistema: [Enlace de nube de Baidu](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

:::tip
1. La cuenta/contraseña predeterminada para la imagen oficial es armsom/armsom, root/root.
2. El sistema Debian se adapta y compila utilizando el SDK proporcionado por RK, lo que lo hace más adecuado para usuarios con necesidades de ISP, GPU, códec y NPU. Se puede grabar en eMMC usando RKDevTool o en una tarjeta SD usando SDDiskTool.
3. Ubuntu, Armbian y OpenWrt son opciones adicionales proporcionadas por ArmSoM para los entusiastas del código abierto.

:::

### 2. Quemando sistemas Ubuntu, Armbian, OpenWrt {#2-burning-ubuntu-armbian-openwrt-systems}

#### 2.1. Grabar en microSD usando un lector de tarjetas {#21-burning-to-microsd-using-a-card-reader}

**Grabar la imagen del sistema operativo en microSD a través de Etcher**

Este método es adecuado para grabar el sistema en una tarjeta SD y está disponible en los sistemas operativos Windows, macOS y Linux x64.

:::tip
Preparación de consejos
    1. A microSD card
    2. An SD card reader
    3. Download the Ubuntu/Armbian/OpenWrt system image for the respective product.
    4. Insert the SD card into the SD card reader, then insert the SD card reader into the computer's USB port.
:::

**Grabar la imagen del sistema operativo en microSD a través de Etcher**

1. Descargue balenaEtcher desde [sitio web oficial de balena](https://etcher.balena.io/)y seleccione el sistema host apropiado. La versión Linux está en formato AppImage.

2. Inserte la tarjeta MicroSD en el lector de tarjetas MicroSD.

3. Abra la ventana de Etcher, primero seleccione "Flash desde archivo", busque la ubicación donde descargó la imagen y haga doble clic para seleccionarla.

![balenaEtcher-flash-from-file](/img/tools/balenaEtcher-flash-from-file.png)

<div className="armsom-image-caption">balenaEtcher-flash-desde-archivo</div>


4. Luego haga clic en "Seleccionar destino" y elija la tarjeta MicroSD que desea grabar.
5. Haga clic en "Flash" y espere a que se complete el proceso de grabación. Esto llevará algún tiempo.
6. Una vez que la grabación sea exitosa, se mostrará como se muestra a continuación:

![balenaEtcher-flash-success](/img/tools/balenaEtcher-flash-success.png)

<div className="armsom-image-caption">balenaEtcher-flash-éxito</div>


:::tip
Error al grabar sugerencias
    1. On Windows, burning the image requires running "as administrator," and some Linux users may need to use the chmod command to make it executable.
    2. If there is an error during the burning process, please try again.
:::

**Grabar la imagen del sistema operativo en microSD a través de Win32DiskImager**

1. [Descargar](https://win32diskimager.org/) la herramienta Win32DiskImager.
2. Abra Win32DiskImager.
3. Haga clic en el botón del icono de la carpeta y luego seleccione la imagen que desea grabar.
4. Después de completar los pasos anteriores, haga clic en el botón "Escribir" para comenzar a grabar la imagen y luego espere a que se complete el proceso de grabación.

#### 2.2. Grabación en eMMC mediante cable USB (Windows) {#22-burning-to-emmc-via-usb-cable-windows}

##### 2.2.1. Adquisición e Instalación de Herramientas {#221-tool-acquisition-and-installation}

Grabar una imagen a eMMC requiere el uso de RKDevTool y RK Driver Assistant (DriverAssistant).

Haga clic para ingresar al enlace: [Enlace de nube de Baidu](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

![baidu-flash-tool](/img/general-tutorial/baidu-flash-tool.jpeg)

<div className="armsom-image-caption">herramienta-baidu-flash</div>


###### 2.2.2. Instalación de DriverAssistant {#222-installing-driverassistant}

Descomprima el paquete de software DriverAssistant y haga doble clic en DriverInstall.exe para ingresar a la interfaz de instalación del controlador.

Haga clic en "Instalar controlador" para comenzar a instalar el controlador. Si no está seguro de si se instaló una versión anterior del controlador, primero haga clic en "Desinstalar controlador" para eliminar la versión anterior y luego haga clic en "Instalar controlador".

![install-driver-assitant](/img/general-tutorial/install-driver-assitant.png)

<div className="armsom-image-caption">asistente de instalación del controlador</div>


###### 2.2.3. Instalación de RKDevTool {#223-installing-rkdevtool}

RKDevTool es una herramienta de grabación de USB dedicada para Rockchip, disponible en la plataforma Windows, que se puede utilizar para descargar imágenes del sistema al producto a través de la interfaz USB.

Después de descomprimir el paquete, podrá usarlo sin instalación. Haga doble clic en RKDevTool.exe para ingresar a la interfaz del software.

El software tiene principalmente tres secciones: Descargar imagen (grabar imagen por dirección), Actualizar firmware y Funciones avanzadas.

##### 2.1.4. Grabación de imágenes en modo MASKROM/Loader {#214-burning-image-in-maskromloader-mode}

Este modo es adecuado para productos que aún no se han quemado con un sistema o donde el sistema quemado está dañado y no puede funcionar. **(apto para todas las situaciones).**

Abra la herramienta de grabación RKDevTool y configure el producto en modo de grabación.

**Entrar en modo cargador**
```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cable, USB cable, etc.
3. Use a Type-C cable to connect the product's OTG interface to a USB port on the computer, then open the RKDevTool software.
4. Short pin 10 (FC REC) and pin 9 (GND) on the 12-pin connector, then power the product via DC.
5. Wait for the software to prompt "Loader device found" (as shown below), then release the buttons.
6. If unsuccessful, repeat steps 2-5.
```

**Entrando al modo MASKROM**
```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cable, USB cable, etc.
3. Use a Type-C cable to connect the product's OTG interface to a USB port on the computer, then open the RKDevTool software.
4. Short the solder points on the core board, then power the product via DC.
5. Wait for the software to prompt "Loader device found" (as shown below), then release the buttons.
6. If unsuccessful, repeat steps 2-5.
```

![aim7-maskrom](/img/aim/aim7-maskrom.png)

<div className="armsom-image-caption">aim7-maskrom</div>


Comience a grabar el sistema:

![rkdevtool-install-emmc](/img/general-tutorial/rkdevtool-install-emmc.png)

<div className="armsom-image-caption">rkdevtool-instalar-emmc</div>


1. Seleccione la opción "Descargar imagen".
2. Confirme que la placa haya ingresado al modo MASKROM/Loader.
3. Haga clic en las celdas en blanco para seleccionar los archivos MiniLoaderAll e Imagen que desea utilizar. Los archivos MiniLoaderAll e Image correspondientes se almacenan en Baidu Cloud.
4. En la opción "Almacenamiento", seleccione el medio de destino "EMMC

### 3. Sistema Debian ardiente {#3-burning-debian-system}

#### 3.1. Usar un lector de tarjetas para grabar en microSD {#31-using-a-card-reader-to-burn-to-microsd}
##### Instalación de SDDiskTool {#installing-sddisktool}

Para grabar la imagen a eMMC, use el `SDDiskTool_<version>.exe` herramienta.

Haga clic en el siguiente enlace para acceder a él: [Enlace de nube de Baidu](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

![baidu-SDDiskTool](/img/general-tutorial/baidu-sd-disk-tool.png)

<div className="armsom-image-caption">baidu-SDDiskTool</div>


Después de extraer el archivo comprimido, puede utilizar el software sin instalación. Simplemente haga doble clic en el archivo SD_Firmware_Tool.exe para abrir la herramienta.

##### Quemar la imagen {#burning-the-image}

Abra el archivo ejecutable SDDiskTool (SD_Firmware_Tool.exe) e inserte la tarjeta SD.

Primero, seleccione la tarjeta SD correcta que desea grabar. Luego, configure el modo de función en **Arranque SD** y elige la imagen que quieres grabar. Finalmente, haga clic en el botón "Crear" para comenzar a crear la tarjeta SD de arranque.

![SDDiskTool](/img/general-tutorial/sd-disk-tool.png)

<div className="armsom-image-caption">SDDiskTool</div>


Tenga paciencia ya que la tarjeta SD se está quemando. Cuanto más grande sea la imagen, más tardará el proceso de grabación.

:::tip
 de consejo
1. Si encuentra un error que indica que no puede grabar la imagen después de hacer clic en "Crear", intente cerrar la ventana de error e iniciar el proceso de creación nuevamente. Si eso no funciona, intenta formatear la tarjeta SD.
2. El firmware descargado de Baidu Cloud debe extraerse antes de poder cargarse. En una PC con Windows, debe ejecutar la herramienta con privilegios de administrador.

:::

#### 3.2. Usando un cable USB para grabar en eMMC {#32-using-a-usb-cable-to-burn-to-emmc}

Usaremos RKDevTool para grabar la imagen y poner el producto en modo de grabación.

```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cord and USB cables.
3. Connect one end of the Type-C cable to the OTG port on the product and the other end to the USB port on the computer, then open the RKDevTool software.
4. Hold down the Recovery button and power the product using the DC supply.
5. Wait for the software to indicate that a LOADER device has been detected (as shown below), then release the button.
6. If unsuccessful, repeat steps 2-5.
```

![recovery-flash-tool](/img/general-tutorial/recovery-flash-update.png)

<div className="armsom-image-caption">herramienta-flash-de-recuperación</div>


![maskroom-flash-tool](/img/general-tutorial/maskroot-flash-update.jpg)

<div className="armsom-image-caption">herramienta-flash-mascarilla</div>


El progreso de la grabación se mostrará a la derecha. Una vez completado, la herramienta le notificará:

![rkdevtool-success](/img/tools/rkdevtool-success.png)

<div className="armsom-image-caption">rkdevtool-éxito</div>


:::tip
 Solución de problemas de grabación
Si encuentra un error "Error de inicio de descarga" u otros errores durante el proceso de grabación (como se muestra a continuación), generalmente se debe a una conexión USB deficiente, cables de baja calidad o energía insuficiente del puerto USB de la computadora. Intente reemplazar el cable USB o usar un puerto USB diferente en la computadora para solucionar el problema.

:::

:::note
 ¿Cuál es la diferencia entre el modo Maskrom y el modo Loader?
* **Modo máscara ROM**: Cuando el Flash aún no esté grabado con firmware, el chip entrará en modo Maskrom para la grabación inicial del firmware. Durante el desarrollo, si el modo Loader no se inicia correctamente, el modo Maskrom también se puede utilizar para grabar el firmware.
* **Modo cargador**: Este modo se activa durante el inicio de uboot cuando se presiona un pin específico. En el modo Loader, se puede realizar la grabación y actualización del firmware. También puede grabar imágenes de particiones individuales para facilitar la depuración.

:::
