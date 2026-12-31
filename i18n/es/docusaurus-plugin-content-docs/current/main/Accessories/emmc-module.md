---
description: "ArmSoM 64GB eMMC módulo para Sige7S: descripción general del producto, instalación, actualización de imágenes, comprobaciones de almacenamiento e información de compra."
keywords: [ArmSoM, Sige7S, RK3588S, eMMC, 64GB, storage module]
image: /img/accessories/armsom-emmc-module.png
sidebar_label: "eMMC Módulo"
sidebar_position: 20
slug: /armsom-emmc-module
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM eMMC Módulo {#armsom-emmc-module}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Introducción del producto</a><a href="#specifications">Especificaciones</a><a href="#compatibility">Compatibilidad</a><a href="#installation-and-use">Instalación y uso</a><a href="#purchase-samples">Comprar muestras</a></nav>

## 1. Introducción del producto {#product-introduction}

El módulo ArmSoM eMMC proporciona almacenamiento de sistema extraíble para [Sige7S](./armsom-sige7s). Una vez instalado y actualizado con una imagen compatible, almacena el sistema operativo, las aplicaciones y los datos del usuario. El módulo se puede reemplazar por separado de la placa al cambiar el almacenamiento o preparar otro entorno del sistema.

eMMC integra memoria flash y un controlador de almacenamiento en un solo paquete. El sistema operativo accede a él como un dispositivo de bloque; Las aplicaciones utilizan el sistema de archivos montado sin administrar la memoria flash directamente.

<figure className="armsom-doc-figure">
  <a href="/img/accessories/armsom-emmc-module.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/armsom-emmc-module-optimized.webp')} alt="ArmSoM eMMC module: chip side on the left and connector side on the right" /></a>
  <figcaption>Lado del chip (izquierda) y lado del conector placa a placa (derecha).</figcaption>
</figure>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2. Especificaciones {#specifications}

| Artículo | Descripción |
| --- | --- |
| Marca | ArmSoM |
| Opción de producto | 64GB eMMC módulo |
| Conexión | Se conecta al conector Sige7S eMMC; dos conectores placa a placa en el módulo |
| Uso | Arranque del sistema, instalación de aplicaciones y almacenamiento de datos. |

:::tip
capacidad de punta
64GB es la capacidad nominal de la opción de producto vinculado. Linux las herramientas pueden mostrar la capacidad en GiB; La partición y la sobrecarga del sistema de archivos también reducen el espacio disponible para los archivos.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 3. Compatibilidad {#compatibility}

- ArmSoM Sige7S (Rockchip RK3588S)
- Utilice una imagen del sistema Sige7S, incluidas las imágenes Debian 12 y Ubuntu 22.04 enumeradas en la [documentación de la junta](./armsom-sige7s).

<span id="doc-section-3" className="armsom-section-anchor" />

## 4. Instalación y uso {#installation-and-use}

### 4.1 Instalar el módulo {#install-the-module}

1. Apague Sige7S, desconecte su fuente de alimentación y desenchufe los cables conectados antes de instalar el módulo.
2. Localice el conector eMMC usando el [Sige7S diseño de hardware](./armsom-sige7s#hardware-interface). Alinee ambos conectores en la parte inferior del módulo con los conectores correspondientes en la placa.
3. Presione uniformemente sobre las áreas del conector hasta que el módulo esté asentado. Verifique que ambos lados estén nivelados y completamente acoplados antes de volver a conectar la energía.

:::warning
 Precauciones de instalación
No inserte ni retire el módulo mientras esté encendido. Si los conectores no están alineados, verifique la orientación en lugar de forzar el módulo en su lugar. Utilice el módulo con la placa compatible especificada.

:::

### 4.2 Wescribir una imagen del sistema {#write-a-system-image}

Prepare una imagen del sistema Sige7S, un cable de datos USB-A macho a macho, la fuente de alimentación de la placa y las herramientas de actualización Rockchip en una PC con Windows. Sigue las ilustraciones [Sige7S eMMC instrucciones de flasheo](./armsom-sige7s#emmc-flashing) para ingresar al modo Maskrom o Loader y escribir la imagen con RKDevTool.

El cable USB-A conecta el puerto intermitente USB 3.0 designado de la placa a la PC. El puerto USB tipo C suministra energía; Consulte la guía de la placa para conocer las ubicaciones de los pines de selección de modo y puerto.

:::warning
 Haga una copia de seguridad antes de flashear
Escribir una imagen del sistema sobrescribe los datos en el almacenamiento de destino. Haga una copia de seguridad de los archivos existentes y utilice una imagen destinada a Sige7S. Espere a que la herramienta informe que se ha completado antes de desconectar la alimentación o el cable de datos.

:::

Después de flashear, apague y desconecte la alimentación, retire cualquier tarjeta microSD de arranque y luego encienda para verificar el arranque eMMC.

### 4.3 Verificar almacenamiento en Linux {#check-storage-in-linux}

Ejecute lo siguiente en la terminal de la placa:

```bash
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS
findmnt -no SOURCE /
df -h /
```

`lsblk` enumera los dispositivos de almacenamiento y las particiones, `findmnt` muestra la fuente del sistema de archivos raíz, y `df` informa su espacio disponible. Haga coincidir la partición raíz con su dispositivo principal en `lsblk` para comprobar dónde está almacenado el sistema en ejecución. La numeración de dispositivos depende de la imagen y del almacenamiento conectado; no asumas que el eMMC es siempre `mmcblk0`.

Si no se detecta el módulo, apáguelo y verifique ambos conectores primero, luego confirme que la imagen coincida con Sige7S. En caso de fallo de arranque, utilice el [puerto serie de depuración de la placa](./armsom-sige7s#debug-uart) para inspeccionar el registro de arranque.

<span id="doc-section-4" className="armsom-section-anchor" />

## 5. Comprar muestras {#purchase-samples}

<PurchaseLinks product="emmc-module" />

Para consultas sobre OEM y ODM, escriba a [sales@armsom.org](mailto:sales@armsom.org).

Seleccione **eMMC模块（64GB）** en la página del producto. Si compra un kit de placa, compruebe si ya incluye el módulo antes de pedirlo por separado. Para pedidos al por mayor, también puede escribir a la dirección anterior.
