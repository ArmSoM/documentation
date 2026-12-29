---
title: "ArmSoM KVM | Documentación de la plataforma de desarrollo KVM remoto"
description: "ArmSoM-KVM KVM sobre IP Diseño de puerta de enlace de control industrial con Rockchip RK3568. ArmSoM-KVM es un dispositivo KVM IP diseñado para el monitoreo y control remoto de dispositivos industriales. Puede conectar el vídeo, el ratón y el teclado de la computadora de control industrial de la máquina de la línea de producción a la consola remota a través de una red para realizar la gestión remota de la máquina. El dispositivo también proporciona un puerto para conectarse a la consola local. Soporta la gestión local de máquinas."
keywords: [ArmSoM, armsom-kvm, PIKVM, Rockchip, RK3568]
sidebar_label: "KVM"
sidebar_position: 11
slug: /armsom-kvm
image: /img/link/armsom-kvm-interface.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';
import ProductAccessories from '@site/src/components/ProductAccessories';
import SdkSourceCards from '@site/src/components/SdkSourceCards';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

<ProductIntro model="kvm" title="Introducción del producto" />
Conozcamos el ArmSoM-KVM en 5 minutos.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Descripción general {#overview}
ArmSoM-KVM KVM sobre IP Diseño de puerta de enlace de control industrial con Rockchip RK3568. ArmSoM-KVM es un dispositivo KVM IP diseñado para el monitoreo y control remoto de dispositivos industriales. Puede conectar el vídeo, el ratón y el teclado de la computadora de control industrial de la máquina de la línea de producción a la consola remota a través de una red para realizar la gestión remota de la máquina. El dispositivo también proporciona un puerto para conectarse a la consola local. Soporta la gestión local de máquinas.

Para mejorar la disponibilidad de la conexión, ArmSoM-KVM utiliza puertos de red duales para garantizar un uso eficaz del sistema. ArmSoM-KVM también proporciona acceso inalámbrico opcional y admite el último protocolo de comunicación Wi-Fi 6.

ArmSoM-KVM admite una variedad de especificaciones de interfaz de video, incluidas VGA, HDMI, DVI, DP y USB y las tradicionales interfaces de mouse y teclado PS/2, que pueden conectar fácilmente varios tipos de estaciones de trabajo y computadoras industriales, reducir la necesidad de diversos accesorios de conversión de protocolos periféricos y cables de conexión, y reducir la complejidad de la instalación y el mantenimiento. Hace que el sitio esté más limpio y ayuda a mejorar la estabilidad general del sistema.

El ArmSoM-KVM proporciona dos interfaces de comunicación serial RS-232 y dos RS-485. Con el soporte del protocolo de comunicación de interfaz, puede controlar de manera flexible más dispositivos externos a través del dispositivo conectado al puerto serie RS485/RS232. Además, el iKVM también proporciona una interfaz de entrada digital 4 y una interfaz de salida digital 1, que se pueden utilizar para acceder al circuito de lámpara de tres colores de la máquina del producto para obtener la información de estado de la máquina simultáneamente; La interfaz del botón de control de permisos de acceso (interbloqueo) también está disponible y admite permisos de control remoto y cercano al habilitar o deshabilitar.

:::tip
 Dirección de aplicación
- Fabricación inteligente: equipos inteligentes, fabricación inteligente, rendimiento inteligente
- Energía inteligente: gestión de activos de datos (DAM), gestión del estado de los equipos (EHM), gestión de la seguridad operativa

:::


<span id="doc-section-2" className="armsom-section-anchor" />

## Parámetros clave {#key-parameters}

- Diseño compacto y liviano para ahorrar espacio;
- admite una variedad de especificaciones de interfaz de video, incluidas VGA, HDMI, DVI, DP, USB y la interfaz tradicional de mouse y teclado PS/2, compatible con varias interfaces de la máquina;
- Potente capacidad de códec de video, admite ajuste dinámico de velocidad de bits, fortalece los fps (cuadros por segundo), proporciona visualización de video de alta calidad y transmisión de video más fluida;
- módulo informático independiente incorporado, que puede realizar algunos cálculos livianos en el borde, como detección de bordes, identificación de fallas, etc., y ampliar la aplicación de algoritmos inteligentes de IA;
- procesador de aplicaciones universal, puede equiparse de forma flexible con otras aplicaciones;
- Diseño de alta confiabilidad, soporte DDR y CPU Cache full link ECC;
- proporciona interfaz RS-232 y interfaz RS-485 de alta velocidad;
- El terminal de control local admite USB operación de teclado y mouse;
- dos adaptadores de red 10/100/1000 Mbps integrados proporcionan redundancia LAN o funcionamiento IP dual
- admite entornos de servidor de múltiples plataformas: dispositivos serie Windows, Mac, Sun, Linux y VT100

<span id="doc-section-3" className="armsom-section-anchor" />

## Imagen del producto {#product-image}
![armsom-kvm-interface](/img/link/armsom-kvm-interface.jpg)

<div className="armsom-image-caption">interfaz armom-kvm</div>


:::tip

Soporte de vídeo HDMI, VGA, DP y DVI, soporte 4 placas de expansión
![armsom-kvm-video-interface](/img/link/armsom-kvm-video-interface.png)

<div className="armsom-image-caption">interfaz-de-video-armsom-kvm</div>

:::

<span id="product-hardware" className="armsom-section-anchor" />

### Especificaciones de hardware {#hardware-spec}

|modelo|ArmSoM-KVM|
| :--------: | :----------:|
|SoC	|Rockchip RK3568 CPU ARM Cortex-A55 de cuatro núcleos 2GHz |
|CPU	|Mali-G52 1-Core-2EE OpenGL ES3.2 Vu1kn 1.1 OpenCL 2.0 |
|RAM	|2GDDR4|
|destello|16G eMMC flash|
|Puerto KVM	|1*VÍDEO (HDMI/VGA/DVI/DP) 1*USB3.0 TipoA|
|Puerto del controlador local|1*VÍDEO (HDMI/VGA/DVI/DP) 2*USB2.0 Tipo A 2*PS/2 |
|red|2*gigapuerto RJ45|
|puerto serie|2 *RS232, RS485|
|Medios virtuales|1*USB3.0 Tipo A|
|Puerto de E/S digitales |Entrada E/S digitales*4 salida E/S digital*1|
|controlar	|1*PS/2|
|DC |1*Ranura CC|
|Ratón/teclado|USB,PD/2|
|Sistema operativo |Debian10|
|Tamaño |16.00 x 12.50 x 3.15 cm|
|Peso |600g|
|Temperatura de funcionamiento	| 0℃ ~ 80℃|

### Topología de interfaz {#interface-topology}
![armsom-kvm_5](/img/link/armsom-kvm_5.png)

<div className="armsom-image-caption">armom-kvm_5</div>


### ArmSoM-Producto KVM {#armsom-kvm-product}

ArmSoM trabaja en estrecha colaboración con ikasinfo para brindar soluciones totales a los clientes. IKASinfo es una empresa nacional de alta tecnología con sede en Chongqing comprometida a impulsar la industria manufacturera hacia la Industria 4.0. Con sucursales en las principales ciudades de China y el extranjero, IKAS ha desarrollado tecnologías de vanguardia, incluidos algoritmos inteligentes de toma de decisiones basados ​​en la tecnología "ROPN + AI", que han ido potenciando la industria de los semiconductores y se han adoptado gradualmente en otros sectores.

![armsom-kvm_1](/img/link/armsom-kvm_1.jpg)

<div className="armsom-image-caption">armom-kvm_1</div>


### ArmSoM-Soluciones totales KVM {#armsom-kvm-total-solutions}

![armsom-kvm_5](/img/link/armsom-kvm_2.png)

<div className="armsom-image-caption">armom-kvm_5</div>


<span id="doc-section-4" className="armsom-section-anchor" />

### Cooperación {#cooperation}

1. Trabajamos en estrecha colaboración con IKASinfo para brindar soluciones totales a nuestros clientes.
2. Si desea hacer OEM y ODM, comuníquese con: sales@armsom.org


<span id="doc-section-5" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Recursos {#resources}

### Código fuente del SDK {#sdk-source-code}

<SdkSourceCards model="kvm" />

## Imagen del sistema {#system-image}

El equipo ArmSoM utiliza Debian bullseye como sistema operativo oficial.[Cómo flashear una imagen](/getting-start/flash-img)📤

### Imagen oficial {#official-image}

#### Descargar {#download}

Los siguientes sistemas han sido probados y verificados por ArmSoM oficial:

Dirección del disco de red: [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

**diana Debian**

Ubicación del firmware: 3. Linux imagen/debian/ArmSoM-P2pro  


<span id="product-manual" className="armsom-section-anchor" />

## Manual de usuario {#user-manual}

Comprueba las [interfaces de hardware](#interface-topology) antes de conectar la placa.

[Arranque](./getting-start/startup#doc-section-1) · [Inicio de sesión](./getting-start/startup#doc-section-3)

### Accesorios {#accessories}

<ProductAccessories model="kvm" />

<span id="doc-section-6" className="armsom-section-anchor" />

## Comprar muestras {#purchase-samples}

<PurchaseLinks product="kvm" />

Para consultas sobre OEM y ODM, escriba a [sales@armsom.org](mailto:sales@armsom.org).
