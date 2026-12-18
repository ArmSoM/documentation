---
description: "Graba el firmware completo o actualiza una partición desde Windows"
keywords: [ArmSoM, Rockchip, RKDevTool, Maskrom, Loader, eMMC, update.img, grabación de particiones]
image: /img/armsom-social-card.png
sidebar_label: "Guía de RKDevTool"
sidebar_position: 18.5
slug: /getting-start/rkdevtool
---

# Guía de RKDevTool

RKDevTool es la herramienta de Rockchip para grabar firmware desde Windows. Si ya has descargado el `update.img` de tu modelo de ArmSoM, [conecta la placa](#connect) y [graba el firmware completo en la eMMC](#upgrade).

<nav className="armsom-doc-shortcuts" aria-label="Accesos directos a las secciones"><a href="#connect">Conectar la placa</a><a href="#upgrade">Grabar el firmware completo</a><a href="#partition">Actualizar una partición</a><a href="#advanced">Funciones habituales</a><a href="#troubleshooting">Solución de problemas</a></nav>

El método de grabación depende del formato de la imagen. Varios formatos comparten la extensión `.img`. Consulta las instrucciones de la carpeta de descargas para identificar el tuyo.

| Archivo descargado | Método de grabación |
| --- | --- |
| Firmware completo en formato Rockchip, como `update.img` | Abre **Upgrade FW** para [grabar el firmware completo en la eMMC](#upgrade) |
| Imagen de una partición, como `boot.img` o `uboot.img` | Abre **DL Image** y usa la tabla de particiones correspondiente para [actualizar solo esa partición](#partition) |
| Imagen de disco en formato RAW, como algunas imágenes de Armbian y OpenWrt | Sigue las instrucciones para imágenes RAW de la [guía de grabación de imágenes del sistema](./2.flash-img.md). Cambiar el nombre a `update.img` no convierte el formato |

:::caution Haz una copia de seguridad antes de grabar
La grabación sobrescribe datos en el medio de destino. Comprueba el modelo de placa, la revisión del hardware y el medio de almacenamiento. Guarda una copia de los archivos importantes. Mantén la placa alimentada y el cable USB conectado durante la escritura y la verificación.
:::

## Preparar y conectar la placa {#connect}

1. Busca tu modelo en la [página de descargas de ArmSoM](./1.cloud-disk.md). Descarga RKDevTool, el asistente de controladores de Rockchip (DriverAssistant) y la imagen del sistema. Descomprime cada archivo por separado.
2. La primera vez, ejecuta `DriverInstall.exe` desde la carpeta de DriverAssistant y haz clic en **Install Driver**. Cuando termine la instalación, abre `RKDevTool.exe`.
3. Desconecta la alimentación de la placa. Consulta el [manual de la serie Sige](./sige-family-started.md), el [manual de la serie AIM](./aim-family-started.md) o las instrucciones de tu modelo para localizar el puerto **USB OTG** y el botón de grabación. Prepara un cable USB de datos.
4. Sigue las instrucciones de tu placa para conectarla al ordenador y entrar en el modo de grabación. En placas con alimentación independiente, lo habitual es conectar el puerto OTG directamente al ordenador y mantener pulsado **Recovery** o **Maskrom** mientras conectas la alimentación. Suelta el botón cuando aparezca el mensaje de detección en la parte inferior de la ventana.

| Estado en la parte inferior de la ventana | Qué hacer |
| --- | --- |
| Found One LOADER Device | El gestor de arranque funciona. Puedes grabar el firmware completo o actualizar una partición |
| Found One MASKROM Device | Es habitual en placas sin sistema o con el gestor de arranque dañado. Puedes grabar el firmware completo directamente. Para actualizar una sola partición, primero debes [cargar el código de arranque en memoria](#load-boot) |
| No Devices Found | [Comprueba el controlador, el cableado y la secuencia de encendido](#troubleshooting). Espera a que RKDevTool detecte la placa antes de continuar |

Si hay varias placas conectadas, [selecciona la de destino](#devices) en la lista de la esquina inferior derecha. La primera vez conviene conectar una sola placa.

## 1. Funciones habituales {#advanced}

Elige la operación que necesitas. Cada apartado describe una tarea independiente. Si tienes un paquete completo `update.img`, pasa directamente al [apartado 1.6](#upgrade).

### 1.1 Crear una configuración de grabación {#import-config}

1. Abre **DL Image** o **Download Image**. Haz clic con el botón derecho en la tabla y selecciona **Load Config**.
2. Elige el tipo de archivo `ParameterFile (*.txt)` y abre el `parameter.txt` de tu sistema. RKDevTool crea automáticamente una fila por cada partición de la tabla. Si ya tienes una configuración guardada, elige `ConfigFile (*.cfg)` y abre el archivo correspondiente.
3. Selecciona las filas que no necesites, haz clic con el botón derecho y elige **Del Item**. Esto solo elimina entradas de la configuración.
4. Pulsa **…** al final de cada fila que vayas a usar y selecciona el archivo correspondiente. Comprueba los nombres, las direcciones y los tamaños de las particiones.
5. Si la placa tiene varios medios de almacenamiento, indica el destino en la columna **Storage**. Si solo tiene uno, omite este paso.
6. Para reutilizar la configuración, haz clic con el botón derecho en la tabla y selecciona **Export Config**. Guarda el archivo con la extensión `.cfg`.
7. Si quieres cargarlo al iniciar RKDevTool, indica la ruta del archivo `.cfg` en la opción `DEFAULT_IMAGE_CONFIG` de `config.ini`, en la carpeta de la herramienta. Revisa las rutas y las casillas marcadas cada vez que cargues una configuración.

### 1.2 Cargar el código de arranque en la RAM {#load-boot}

En modo MASKROM, carga el código de arranque (Boot) en memoria antes de grabar una partición, borrar datos o cambiar de medio. Si la placa ya está en modo LOADER, puedes actualizar una partición directamente.

1. En **DL Image**, haz doble clic en `Loader` en la columna **Name** de la primera fila y selecciona `LoaderToDDR`.
2. Pulsa **…** a la derecha de esa fila y selecciona el Loader correspondiente a la placa y su configuración de memoria, por ejemplo, `MiniLoaderAll.bin`.
3. Marca solo la fila `LoaderToDDR` y pulsa **Run**. Espera a que el registro confirme que la carga ha finalizado correctamente y desmarca la fila.

`LoaderToDDR` solo carga el código en la RAM. Los datos del almacenamiento se conservan. Si la carga falla, revisa la conexión USB y el Loader, y reinicia la placa antes de volver a intentarlo.

### 1.3 Grabar el Loader {#write-loader}

:::caution Esta operación modifica el arranque de la placa
Al ejecutar la entrada `Loader`, RKDevTool genera un IDBlock y lo escribe en el almacenamiento. Usa esta opción únicamente para actualizar el gestor de arranque con el archivo de tu placa. Para ejecutar el código en la RAM, sigue el [apartado 1.2](#load-boot).
:::

1. Confirma que el estado de la placa sea **MASKROM** o **LOADER**.
2. En **DL Image**, haz doble clic en el campo **Name** de la primera fila y elige `Loader`. Pulsa **…** y selecciona el archivo Loader compatible con la placa y su memoria.
3. Comprueba el medio de destino. Marca solo la fila `Loader` y pulsa **Run**.
4. Espera la confirmación de escritura en el registro y desmarca la fila. Si se produce un error, consulta la [tabla de diagnóstico](#troubleshooting) antes de reintentar la operación.

### 1.4 Grabar la imagen de una partición {#partition}

Si el esquema de particiones sigue igual, puedes sustituir únicamente la imagen que has modificado.

1. En **DL Image**, [carga la tabla de particiones o la configuración](#import-config) si aún no lo has hecho. Usa el `parameter.txt` del sistema instalado para comprobar la dirección y la capacidad de la partición.
2. En modo MASKROM, [carga el código de arranque en la RAM](#load-boot). En modo LOADER, continúa con el paso siguiente.
3. Desmarca todas las filas. Pulsa **…** en la fila de la partición que quieras actualizar. Para actualizar U-Boot, selecciona `uboot.img` en **Uboot**. Para actualizar la partición de arranque, selecciona `boot.img` en **Boot**.
4. Comprueba que la imagen cabe en la partición. Si hay varios medios, elige el de destino en **Storage**. Deja **Write by Address** desactivada.
5. Marca únicamente la casilla de la partición elegida y pulsa **Run**. El color de la fila indica la posición del cursor. Las casillas determinan qué se graba.
6. Espera a que el registro confirme la escritura y reinicia la placa. Si has actualizado U-Boot, comprueba su versión en el registro de arranque de la consola serie.

### 1.5 Cambiar el modo del dispositivo {#switch}

**De ADB, MSC, MTP o UVC a Rockusb**

1. Comprueba que RKDevTool detecta el dispositivo y que este admite el cambio de modo.
2. Abre **DL Image** y pulsa **Switch**.
3. Espera a que el dispositivo vuelva a aparecer como **LOADER** o **MASKROM** en la parte inferior de la ventana.

**De LOADER a MASKROM**

1. Confirma que la placa aparece como **LOADER**.
2. En **Pro Features** o **Advanced Function**, pulsa **Go Maskrom**.
3. Espera a que aparezca **MASKROM** antes de continuar.

### 1.6 Actualizar el firmware completo {#upgrade}

En este ejemplo se graba `update.img` en la eMMC de la placa. En una actualización normal puedes omitir el borrado del almacenamiento y la carga manual del código de arranque.

1. Abre la pestaña **Upgrade FW** o **Upgrade Firmware** y comprueba que en ④ aparezca **MASKROM** o **LOADER**.
2. Haz clic en ① **Firmware** y selecciona `update.img` una vez descomprimido el paquete. Comprueba la ruta del archivo y los datos del chip que muestra RKDevTool para confirmar que el firmware corresponde a tu placa.
3. Haz clic en ② **Update** o **Upgrade**. El registro de la derecha mostrará el progreso de la transferencia y la verificación. El botón ③ **Switch** sirve para cambiar de modo y no hace falta pulsarlo durante la grabación.

<figure className="armsom-doc-figure">

![Pestaña Upgrade FW de RKDevTool con los botones Firmware, Update y Switch y el estado de la placa en la parte inferior](/img/general-tutorial/armsom-sige7s-rkdevtool_en.png)

<figcaption>Comprueba el dispositivo en ④, selecciona el archivo con ① e inicia la actualización con ②.</figcaption>
</figure>

Espera a que el registro de la derecha muestre `Download Firmware Success` antes de comprobar el arranque. La placa puede desaparecer de la lista al reiniciarse. Comprueba la última línea del registro, como muestra la imagen.

<figure className="armsom-doc-figure">

![El registro de la derecha termina con Download Firmware Success](/img/tools/rkdevtool-success.png)

<figcaption>Cuando la placa se reinicia tras la grabación, RKDevTool puede mostrar No Devices Found.</figcaption>
</figure>

Si has cambiado la posición de los interruptores de arranque, desconecta la alimentación y restablece la configuración normal según el manual de tu placa. Sigue la [guía de arranque e inicio de sesión](./4.board-startup.md) y comprueba que puedes acceder al nuevo sistema desde el monitor o la consola serie.

### 1.7 Grabar un archivo por dirección {#write-address}

:::danger Comprueba la dirección y el intervalo de escritura
Una dirección incorrecta puede sobrescribir el gestor de arranque, la tabla de particiones o los datos del usuario. Usa esta función solo si las instrucciones de tu placa especifican la dirección y el medio de destino.
:::

1. Abre **DL Image**, desmarca todas las filas y activa **Write by Address**.
2. Pulsa **…** en la fila que vayas a usar y elige el archivo.
3. En **Address**, introduce la dirección inicial que indica la documentación de tu modelo. Comprueba el medio de destino y el intervalo que ocupará el archivo.
4. Marca únicamente esa fila y pulsa **Run**. Espera la confirmación del registro y desactiva **Write by Address** antes de volver a grabar por partición.

### 1.8 Borrar datos del dispositivo {#erase}

1. Entra en [modo MASKROM](#switch) y [carga el código de arranque en la RAM](#load-boot). Continúa solo si la carga ha terminado correctamente.
2. Abre **Pro Features** y [comprueba el medio de destino](#storage). Elige uno de los dos métodos siguientes.

:::caution Borrado parcial de la eMMC
La operación borra todos los sectores del intervalo indicado. Comprueba tanto el sector inicial como la cantidad de sectores.
:::

1. Confirma que el destino es la eMMC. En **Start**, introduce el sector inicial y, en **Count**, el número de sectores que vas a borrar.
2. Revisa el intervalo, pulsa **EraseLBA** y espera la confirmación en el registro.

:::danger Borrado completo de eMMC, NOR o NAND
**EraseAll** elimina todos los datos del medio seleccionado, incluidos los datos de arranque. Ten una copia de seguridad y el firmware de recuperación antes de continuar.
:::

1. Comprueba de nuevo la placa y el medio de destino.
2. Pulsa **EraseAll** solo si quieres borrar todo el medio. Mantén la alimentación hasta que el registro confirme el fin de la operación.

### 1.9 Leer el identificador del chip para empaquetar el firmware {#chip-flag}

1. Conecta la placa de destino y abre **Pro Features**.
2. Pulsa **ReadChipInfo** y busca `Image Chip Flag` en el registro de la derecha.
3. Anota el valor que muestra tu placa y úsalo como identificador del chip al generar el paquete de firmware.

### 1.10 Trabajar con varios medios de almacenamiento {#storage}

1. Entra en modo MASKROM y [carga el código de arranque en la RAM](#load-boot). Espera a que el registro confirme la carga.
2. En **Pro Features**, pulsa **Get Selected Storage** para consultar la lista.
3. Comprueba el medio actual. Si aparecen símbolos, una marca de verificación indica el medio seleccionado, un círculo indica una opción disponible y una cruz indica un medio no compatible.
4. Para cambiar de medio, selecciona el destino disponible marcado con un círculo y pulsa **Switch Storage**.
5. Pulsa **Get Selected Storage** de nuevo y comprueba que el medio elegido figura como activo antes de grabar o borrar.

### 1.11 Desempaquetar el firmware {#unpack}

1. En **Pro Features**, pulsa **…** en la fila **Firmware** y selecciona el paquete `update.img`.
2. Pulsa **Unpack** y espera a que termine la extracción.
3. Abre la carpeta `output` del directorio de RKDevTool. El archivo `boot.bin` contiene el Loader que se usó para crear el paquete. `firmware.img` es el archivo generado por `afptool`. La carpeta `Android` contiene los archivos extraídos de `firmware.img`.

### 1.12 Seleccionar una placa entre varios dispositivos {#devices}

1. Antes de iniciar la operación, abre la lista desplegable de dispositivos en la esquina inferior derecha de RKDevTool.
2. Selecciona la entrada de la placa que quieres usar y comprueba su identificador de conexión y su modo.
3. Vuelve a comprobar el dispositivo y el medio de destino antes de pulsar **Run**, **Update** o un botón de borrado. Si no puedes distinguir las placas, deja conectada solo la de destino antes de iniciar la operación.

## Solución de problemas {#troubleshooting}

| Problema | Qué comprobar |
| --- | --- |
| No Devices Found | Comprueba el controlador USB de Rockchip y la conexión al puerto OTG. Prueba otro cable de datos o puerto USB del ordenador. Desconecta la alimentación y vuelve a entrar en el modo de grabación siguiendo las instrucciones de tu placa. |
| `Download Boot Fail` o error de inicialización de la memoria | Comprueba la alimentación, la conexión USB y la compatibilidad del Loader con el chip y la memoria DDR. Reinicia la placa antes de reintentarlo. Si persiste, revisa la DDR y el procesador de la placa. |
| Error al detectar la memoria flash o escribir el Loader | Confirma que el Loader admite el chip de memoria flash de la placa. Si el fallo se repite con un Loader compatible, solicita una revisión de las conexiones y soldaduras del chip. |
| Error de comunicación | Si es ocasional, revisa el cable y el puerto USB. Si se repite siempre en el mismo punto, revisa la alimentación y el registro de la placa. Reinicia la placa antes de volver a intentarlo. |
| No se puede abrir la imagen o el firmware | Comprueba que el archivo existe en la ruta indicada, que está descomprimido y que ningún otro programa lo está usando. |
| Identificador del paquete incorrecto | Confirma que el archivo es un paquete de firmware de Rockchip y revisa cómo se generó. |
| Error de verificación del firmware | Comprueba si se modificó el archivo, compara su suma de verificación con la publicada y descárgalo de nuevo si está dañado. |
| Error de lectura del paquete | Si has creado el firmware, actualiza la herramienta de empaquetado y vuelve a generarlo. Si es una descarga, solicita un paquete compatible con tu placa. |
| El identificador del chip no coincide | Detén la escritura y comprueba el modelo de placa y el firmware. Si creas el paquete, [lee el identificador del chip](#chip-flag) y vuelve a generarlo con ese valor. |
| La imagen supera el tamaño de la partición | Comprueba que la imagen y la tabla de particiones corresponden al mismo sistema. Usa una imagen que quepa en la partición o corrige el paquete. Mantén **Write by Address** desactivada. |
