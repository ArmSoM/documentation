---
title: "Empezando"
description: "Conozca ArmSoM OS, un sistema Linux basado en Debian y personalizado por el equipo ArmSoM. Comience con la actualización de imágenes, el primer arranque, la creación de redes, la configuración del sistema y el desarrollo de aplicaciones."
image: /img/armsom-social-card.png
slug: /getting-start
toc_max_heading_level: 2
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Empezando {#getting-started}

**ArmSoM SO** es un sistema operativo basado en Debian, personalizado y mantenido por el equipo de ArmSoM para sus computadoras de placa única y sistemas en módulos. Integra controladores específicos de la placa, componentes multimedia y herramientas como [superposición de brazos](./Getting%20Started/14.overlay.md) y [ArmSoM Aplicaciones de cámara](./Advanced%20Manual/2.armsom-camera.md) para simplificar la configuración de periféricos y el desarrollo de aplicaciones.

Dependiendo de las imágenes disponibles de su producto, elija un escritorio GNOME o XFCE, o una edición Server, e instale software con APT para aprendizaje, desarrollo integrado, aplicaciones multimedia e implementación de servicios. Los desarrolladores también pueden personalizar el kernel, el árbol de dispositivos y el sistema de archivos raíz utilizando el código abierto. [armom-sdk](https://github.com/ArmSoM/manifests).

<figure style={{maxWidth: '860px', margin: '1.5rem auto'}}>
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="ArmSoM OS Debian 12 XFCE desktop running on CM7S" width="1920" height="1080" style={{width: '100%', height: 'auto', borderRadius: '12px'}} />
  <figcaption className="armsom-image-caption">ArmSoM SO de escritorio: Debian 12 · XFCE</figcaption>
</figure>

Para su primera configuración, elija una imagen coincidente de la documentación de su producto, luego siga "Preparación y primer arranque" a continuación para actualizarla e iniciar sesión. Consulte las guías de conexión, mantenimiento y desarrollo según sea necesario.

## 1. Preparación y primer arranque. {#1-preparation-and-first-boot}

<CategoryDocCards section="getting-start" group="setup" />

## 2. Conexión y transferencia de archivos {#2-connection-and-file-transfer}

<CategoryDocCards section="getting-start" group="connection" />

## 3. Configuración y actualizaciones del sistema {#3-system-configuration-and-updates}

<CategoryDocCards section="getting-start" group="system" />

## 4. Guías de desarrollo y series. {#4-development-and-series-guides}

<CategoryDocCards section="getting-start" group="development" />
