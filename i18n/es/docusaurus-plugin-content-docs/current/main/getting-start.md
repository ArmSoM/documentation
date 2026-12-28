---
title: "Empezando"
description: "Conoce ArmSoM OS Debian 12 y ArmSoM OS Ubuntu 22.04 LTS. Aprende a grabar la imagen, iniciar la placa, configurar la red y el sistema y desarrollar aplicaciones."
image: /img/armsom-social-card.png
slug: /getting-start
toc_max_heading_level: 2
directory:
  cloud-disk: {label: "Descargar imagen", summary: "Elige tu modelo"}
  flash-img: {label: "Grabar imagen", summary: "En SD o eMMC"}
  name: {label: "Credenciales", summary: "Consulta el usuario y la contraseña"}
  board-startup: {label: "Iniciar sesión", summary: "Enciende la placa y accede"}
  startup-network: {label: "Red", summary: "Conectar a Wi-Fi y asignar una IP fija"}
  vnc-connect: {label: "Escritorio VNC", summary: "Acceder al escritorio de forma remota"}
  file-cross-trans: {label: "Transferir archivos", summary: "Usar SSH o NFS"}
  apt-update-sourcelist: {label: "Fuentes de APT", summary: "Actualizar listas y corregir errores"}
  apt-update-kernel-packet: {label: "Actualizar el kernel", summary: "Instalar paquetes con o sin conexión"}
  armbian-config-tool: {label: "Ajustes del sistema", summary: "Usar armbian-config"}
  config-file_and_device-tree: {label: "Árbol de dispositivos", summary: "Relacionarlo con los parámetros de arranque"}
  check-board-information: {label: "Información del sistema", summary: "Consultar CPU, temperatura y almacenamiento"}
  overlay: {label: "Overlays", summary: "Activar periféricos según sea necesario"}
  ubuntu-rockchip: {label: "Ubuntu Rockchip", summary: "Compilar y grabar el firmware de Ubuntu"}
  gcc-compile: {label: "GCC", summary: "Compilar en C y configurar el desarrollo remoto"}
  windows-on-arm-cm5-io: {label: "Windows on Arm", summary: "Instalar Windows 11 en CM5-IO"}
  sige-family-started: {label: "Manual de Sige", summary: "Alimentación, grabación e interfaces"}
  aim-family-started: {label: "Manual de AIM", summary: "Alimentación, grabación e interfaces"}
  allegro-to-altium: {label: "Importar PCB", summary: "Importar de Allegro a Altium Designer"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Empezando {#getting-started}

Comprueba el modelo de la placa y consulta las [imágenes oficiales de ArmSoM y el registro de cambios](./Getting%20Started/armsom-os.md) para elegir la versión del sistema. Sigue estos cuatro pasos para instalarlo e iniciar sesión.

## Primer arranque {#1-preparation-and-first-boot}

<CategoryDocCards section="getting-start" group="setup" />

<details className="directory-os">
<summary>Acerca de ArmSoM OS y su entorno de escritorio</summary>

**ArmSoM OS** es un sistema operativo Linux que ArmSoM adapta y mantiene para sus placas de desarrollo y módulos de cómputo. Incluye controladores específicos de cada placa, componentes multimedia y la [aplicación de cámara de ArmSoM](./Advanced%20Manual/2.armsom-camera.md). Tanto **ArmSoM OS Debian 12** como **ArmSoM OS Ubuntu 22.04 LTS** permiten configurar los periféricos desde el menú gráfico de [armsom-overlay](./Getting%20Started/14.overlay.md#menu-config).

Según las imágenes disponibles para tu placa, puedes elegir el escritorio GNOME o XFCE, o la edición Server. Usa APT para instalar software educativo, herramientas de desarrollo de sistemas integrados, aplicaciones multimedia y servicios. Con el [ArmSoM Linux SDK](./build_and_deploy/armsom-sdk.md), de código abierto, también puedes personalizar el kernel, el árbol de dispositivos y el sistema de archivos raíz.

<figure>
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="Escritorio GNOME de ArmSoM OS en SiGE5" width="1920" height="1080" loading="lazy" />
  <figcaption className="armsom-image-caption">ArmSoM OS Debian 12 · GNOME</figcaption>
</figure>

</details>

## Conexiones y transferencia de archivos {#2-connection-and-file-transfer}

<CategoryDocCards section="getting-start" group="connection" />

## Configuración y actualizaciones {#3-system-configuration-and-updates}

<CategoryDocCards section="getting-start" group="system" />

## Desarrollo y guías por serie {#4-development-and-series-guides}

<CategoryDocCards section="getting-start" group="development" />
