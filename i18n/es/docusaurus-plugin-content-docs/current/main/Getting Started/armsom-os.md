---
description: "Elige una imagen de ArmSoM OS Debian 12 o ArmSoM OS Ubuntu 22.04 LTS para tu placa. Consulta las herramientas para periféricos y cámaras y los cambios de cada versión."
keywords: [ArmSoM OS, imágenes oficiales, registro de cambios, Debian 12, Ubuntu 22.04 LTS, armsom-overlay, armsom-camera]
image: /img/armsom-social-card.png
sidebar_label: "Imágenes y cambios"
sidebar_position: 1
slug: /getting-start/armsom-os
toc_max_heading_level: 3
---

import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Imágenes oficiales de ArmSoM y registro de cambios

Las imágenes oficiales de ArmSoM contienen el sistema operativo compilado para cada modelo de placa. Descarga y graba la imagen de tu modelo para iniciar el sistema, configurar periféricos y desarrollar aplicaciones. ArmSoM tiene previsto publicar la primera generación de imágenes de ArmSoM OS en **diciembre de 2026**. Las actualizaciones posteriores se documentarán en esta página.

<nav className="armsom-doc-shortcuts" aria-label="Accesos rápidos"><a href="#choose">Elegir y descargar una imagen</a><a href="#tools">Periféricos y cámaras</a><a href="#schedule">Calendario de versiones</a><a href="#changelog">Registro de cambios</a></nav>

## Conoce ArmSoM OS {#armsom-os}

**ArmSoM OS** es un sistema operativo Linux que ArmSoM adapta a sus placas de desarrollo y módulos de cómputo. Incluye controladores específicos de cada placa, componentes multimedia y herramientas de uso habitual. El equipo de ArmSoM utiliza principalmente el [ArmSoM Linux SDK](../build_and_deploy/armsom-sdk.md) para compilar y publicar las imágenes oficiales.

Actualmente, ArmSoM OS se centra en **Debian 12** y **Ubuntu 22.04 LTS**. Ambas versiones permiten configurar periféricos desde el menú gráfico de `armsom-overlay`. ArmSoM tiene previsto añadir compatibilidad con **Debian 13** y **Ubuntu 24.04 LTS**.

<figure className="armsom-doc-figure">
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="Escritorio GNOME de ArmSoM OS Debian 12 en una SiGE5" width="1920" height="1080" style={{height: 'auto'}} />
  <figcaption>ArmSoM OS Debian 12 · Escritorio GNOME · SiGE5</figcaption>
</figure>

### Elegir y descargar una imagen {#choose}

Busca el modelo de tu placa en la [documentación del producto](../products.md) y abre «Recursos → Imagen oficial». Si usas un módulo de cómputo, comprueba también el modelo de la placa portadora. Elige la versión del sistema según los paquetes que necesite tu proyecto. El nombre en clave de la distribución te ayudará a identificar el archivo que debes descargar.

| Versión del sistema | Nombre en clave | armsom-overlay |
| --- | :---: | :---: |
| **ArmSoM OS Debian 12** | `bookworm` | Configuración gráfica |
| **ArmSoM OS Ubuntu 22.04 LTS** | `jammy` | Configuración gráfica |

- Elige la **edición de escritorio (GNOME / XFCE)** para usar aplicaciones gráficas con un monitor. Si necesitas cambiar el modo de la cámara desde Cheese o guvcview, usa la edición de escritorio de ArmSoM OS Debian 12.
- Elige la **edición de línea de comandos (Server / CLI)** para administrar la placa por SSH, ejecutar servicios en segundo plano y capturar datos de la cámara.

Consulta la [carpeta de descargas del producto](./1.cloud-disk.md#doc-section-1) para ver los sistemas y escritorios disponibles para tu placa. Tras la descarga, comprueba el [nombre del archivo](./1.cloud-disk.md#doc-section-4) y sigue las instrucciones para [grabar la imagen](./2.flash-img.md) e [iniciar sesión por primera vez](./4.board-startup.md).

### Configuración de periféricos y aplicaciones de cámara {#tools}

Ejecuta `sudo armsom-overlay` en un terminal de escritorio, en una sesión SSH o desde la consola serie para abrir el menú gráfico. También funciona en la edición Server. Las interfaces y los periféricos disponibles dependen del modelo de placa.

<div className="cards">
  <Link className="card card-link" to="/advanced-manual/overlay#menu-config">
    <img src={useBaseUrl('/img/getting-started/armsom-overlay-menu.webp')} alt="Menú de configuración de periféricos de armsom-overlay en un CM5" width="1575" height="836" loading="lazy" style={{width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'contain', borderRadius: '6px'}} />
    <strong style={{margin: '0.75rem 0 0.35rem'}}>armsom-overlay · Periféricos</strong>
    <p>Selecciona la cámara, la pantalla o las funciones del conector de 40 pines en el menú del terminal. Guarda los cambios y reinicia la placa para aplicarlos.</p>
    <span className="preview-text-link">Guía de configuración de periféricos →</span>
  </Link>
  <Link className="card card-link" to="/advanced-manual/armsom-camera">
    <img src={useBaseUrl('/img/advanced_manual/armsom-camera/cheese-fullscreen.webp')} alt="Vista previa de la cámara en Cheese en el escritorio Debian 12 de un CM7S" width="1152" height="632" loading="lazy" style={{width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'contain', borderRadius: '6px'}} />
    <strong style={{margin: '0.75rem 0 0.35rem'}}>armsom-camera · Cámara</strong>
    <p>Selecciona la cámara, cambia de modo, toma fotos y graba vídeos desde la línea de comandos. La captura muestra la vista previa de Cheese en Debian 12.</p>
    <span className="preview-text-link">Guía de la cámara →</span>
  </Link>
</div>

Para configurar una cámara MIPI, selecciona la interfaz y el módulo correspondientes en el menú, guarda los cambios y reinicia la placa. En placas con RK3576, RK3588 o RK3588S y los componentes de cámara instalados, ejecuta [`armsom-camera list`](../Advanced%20Manual/2.armsom-camera.md#server-list) para consultar las cámaras detectadas, las resoluciones y las velocidades de fotogramas disponibles.

## Calendario de versiones {#schedule}

A partir de **diciembre de 2026**, ArmSoM prevé publicar las imágenes oficiales por generaciones. Esta página recogerá las novedades de cada versión, de la más reciente a la más antigua, junto con las placas compatibles, las correcciones, los problemas conocidos y las instrucciones de actualización.

- ArmSoM prevé publicar una **versión principal** al año. La primera generación empezará con **V1.0** y la siguiente con **V2.0**.
- A lo largo del año, ArmSoM publicará **versiones menores** como **V1.1** y **V1.2** según sea necesario para ampliar la compatibilidad con el hardware, mejorar las herramientas o corregir errores.

La imagen y la distribución de Linux tienen números de versión independientes. Por ejemplo, las primeras imágenes de ArmSoM OS Debian 12 y ArmSoM OS Ubuntu 22.04 LTS llevarán el mismo número de versión, **V1.0**.

## Registro de cambios {#changelog}

### V1.0 · Primera generación de imágenes oficiales {#v1-0}

**Lanzamiento previsto para diciembre de 2026**

| Componente | Funciones previstas para la primera versión |
| --- | --- |
| Sistema base | ArmSoM OS Debian 12 y ArmSoM OS Ubuntu 22.04 LTS |
| Periféricos | [armsom-overlay](./14.overlay.md#menu-config) permitirá configurar los periféricos desde un terminal de escritorio, por SSH o desde la consola serie sin editar a mano los archivos de arranque. |
| Cámara | [armsom-camera](../Advanced%20Manual/2.armsom-camera.md#server-cli) permitirá tomar fotos y grabar vídeos sin conectar un monitor. |
| Desarrollo y personalización | El [ArmSoM Linux SDK](../build_and_deploy/armsom-sdk.md) permite personalizar el kernel, el árbol de dispositivos y el sistema de archivos raíz. |

Cuando se publique la versión, se indicarán las placas compatibles, las versiones del kernel correspondientes y cómo actualizar el sistema. Si necesitas instalar el sistema ahora, descarga una de las imágenes disponibles en la carpeta de tu modelo en el [Google Drive de ArmSoM](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56?usp=drive_link).
