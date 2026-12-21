---
title: "ArmSoM Sige6 | Documentación de la computadora de placa única Allwinner A733"
description: "ArmSoM-Sige6 funciona con el procesador octa-core Allwinner A733, que presenta una arquitectura de alto rendimiento con Arm Cortex-A76 de doble núcleo y Arm Cortex-A55 de hexa-core. Construido sobre un proceso de 12nm con una frecuencia máxima de 2.0GHz, integra una NPU 3 TOPS y una GPU Imagination BXM-4-64 MC1, lo que proporciona potentes capacidades de procesamiento multimedia e IA."
keywords: [ArmSoM, armsom-sige6, maker kit, allwinner, A733 Product Introduction]
sidebar_label: "Sige6"
sidebar_position: 2
slug: /armsom-sige6
image: /img/sige/sige6-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';


import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige6" className="armsom-section-anchor" />

<ProductIntro model="sige6" title="Introducción del producto: Sige6" />

Procesador Allwinner A733 de ocho núcleos · 3 TOPS NPU · Imagination BXM-4-64 MC1 GPU

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Introducción {#introduction}

el **ArmSoM-Sige6** es impulsado por el **Allwinner A733** Procesador octa-core, que presenta una arquitectura de alto rendimiento con un **Arm Cortex-A76 de doble núcleo** y un **Brazo hexa-core Cortex-A55** (configuración grande.PEQUEÑA). Construido sobre un **12nm proceso** con una frecuencia máxima de **2.0GHz**, integra un **3 TOPS NPU** y un **Imaginación BXM-4-64 MC1 GPU** para ofrecer capacidades sólidas de procesamiento multimedia e inteligencia artificial. 

Es ideal para PC ARM, informática de punta, servidores en la nube, inteligencia artificial, informática en la nube, VR/AR, blockchain y aplicaciones NVR inteligentes.

![ArmSoM-sige6](/img/sige/sige6-bananer.jpg)

<div className="armsom-image-caption">ArmSoM-sige6</div>


### Especificaciones clave {#key-specifications}

- **SoC**: Allwinner A733-HN3
- **CPU**: Cortex-A76 de doble núcleo @ 2.0GHz + Hexa-core Cortex-A55 @ 1.8GHz (proceso 12nm)
- **GPU**: Imaginación BXM-4-64 MC1; admite OpenGL ES 3.2, Vulkan 1.3 y OpenCL 3.0
- **NPU**: 3 TOPS Motor de aceleración de IA
- **VPU/códec**:
  - **Decodificación de hardware**: H.265/VP9/AVS2 hasta 4K@60fps, H.264 hasta 4K@30fps
  - **Codificación de hardware**: H.264/H.265 hasta 4K@30fps
- **RAM**: 2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 (admite hasta 16GB)
- **destello**: 32GB/64GB/128GB eMMC, reserva SPI flash (el montaje depende de la variante adquirida)
- **WIFI/BT**: Wi-Fi a bordo 6 + BT 5.4
- **Voltaje de funcionamiento**: 5V (±5% tolerancia de voltaje)
- **Temperatura de funcionamiento**: -25℃ ~ 115℃
- **Sistemas operativos**:
  - **Soporte oficial**: Debian Linux, Android 13
  - **Soporte de terceros**: Armbian
- **PCB**: Diseño de PCB con orificio pasante de 8 capas
- **Peso**: 47.2g
- **Dimensiones**: 89mm x 56mm x 21.6mm

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Información de hardware {#hardware}

### Interfaz de hardware {#hardware-interface}

![ArmSoM-Sige6 front & back](/img/sige/armsom-sige6-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige6 frente &amp; espalda</div>


### Especificaciones de hardware {#hardware-spec}
<details>
<summary>
Sige6 Especificaciones de hardware
</summary>
<table>
<thead>
<tr>
<th>categoría</th>
<th>Parámetros funcionales</th>
</tr>
</thead>
<tbody align="left">
<tr>
<th>SoC</th>
<th><li>Allwinner A733</li></th>
</tr>
<tr>
<th>CPU</th>
<th><li>Cortex-A76 de doble núcleo @ 2.0GHz + Hexa-core Cortex-A55 @ 1.8GHz; 12nm Proceso</li></th>
</tr>
<tr>
<th>GPU</th>
<th><li>Imaginación BXM-4-64 MC1; Soporta OpenGL ES 3.2, Vulkan 1.3, OpenCL 3.0</li></th>
</tr>
<tr>
<th>NPU</th>
<th><li> 3 TOPS Motor de aceleración de IA</li></th>
</tr>
<tr>
<th>VPU/códec</th>
<th><li>Decodificación de hardware: H.265/VP9/AVS2 4K@60fps, H.264 4K@30fps</li><li>Codificación de hardware: H.264/H.265 4K@30fps</li></th>
</tr>
<tr >
<th>RAM</th>
<th><li>2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 (Hasta 16GB configurable)</li></th>
</tr>
<tr >
<th>destello</th>
<th><li>32GB/64GB/128GB eMMC</li>SPI Flash: 64Mb, 128Mb, 256Mb (Opcional)<li>Admite expansión de tarjeta microSD</li><li>M.2 Conector M-KEY: PCIe 3.0 NVMe SSD</li></th>
</tr>
<tr>
<th>PCIe</th> 
<th><li>1x M.2 Ranura para llave M (PCIe 3.0 2-lanes), admite expansión SSD: Tipos 2280/2260/2242/2230</li></th>
</tr>
<tr>
<th>Redes</th>
<th><li>1x Puerto Gigabit Ethernet (admite PoE; requiere HAT PoE externo)</li><li>Wi-Fi 6, BT 5, Conector de antena externa</li></th>
</tr>
<tr>
<th>Salida de vídeo</th>
<th><li>1x HDMI 2.0 FUERA, soporta 4K@60fps</li><li>1x 4-carril MIPI DSI</li></th>
</tr>
<tr>
<th>Entrada de vídeo</th>
<th><li>1x 4-carril y 1×2-carril MIPI CSI, hasta 2.0Gbps por carril</li></th>
</tr>
<tr>
<th>Audio</th>
<th><li>1x Salida de audio HP-OUT</li><li>1x Conector de audio</li></th>
</tr>
<tr>
<th>USB Puertos</th>
<th><li>1x USB 3.1, hasta 5Gbps velocidad de datos</li><li>1x USB Tipo-C (OTG / Alimentación)</li><li>1x USB 2.0, admite modos de alta velocidad (480Mbps), velocidad máxima (12Mbps) y baja velocidad (1.5Mbps)</li></th>
</tr>
<tr>
<th>40-Encabezado PIN</th>
<th><li>Soporta GPIO / UART / SPI / I2C / PWM / 5V Potencia / 3.3V Potencia</li></th>
</tr>
<tr>
<th>Otro</th>
<th><li>1x 3-pin Puerto serie de depuración</li><li>1x 5V Encabezado del ventilador</li><li>1x Conector de entrada de batería (para alimentar el chip RTC de bajo consumo, LK8563S)</li><li>2x LED: El LED verde parpadea cuando el sistema está funcionando normalmente; el LED rojo es controlable por el usuario</li></th>
</tr>
<tr>
<th>Fuente de alimentación</th>
<th><li>Admite entrada de energía 5V a través de USB Tipo-C</li><li>Admite fuente de alimentación PoE (requiere un HAT PoE externo)</li><li>Admite entrada de energía 5V a través de pines GPIO (encabezado de pines 40: Pin 2 y 4)</li></th>
</tr>
<tr>
<th>Botones</th>
<th><li>1x Botón PWRON (admite despertar del sueño)</li><li>1x Botón de reinicio (admite el reinicio del sistema)</li><li>1x Botón de inicio (admite ingresar al modo de inicio/intermitente)</li></th>
</tr>
<tr>
<th>Sistema</th>
<th><li>Soporte oficial de Allwinner: Android 12.0, Debian 11, Buildroot</li><li>Soporte de terceros: Armbian, Ubuntu 20.04, Ubuntu 22.04, Kylin OS</li></th>
</tr>
<tr>
<th>Dimensiones</th>
<th><li>89mm x 56mm x 21.6mm</li></th>
</tr>
<tr>
<th>Temperatura de funcionamiento</th>
<th><li>-25°C ~ 115°C</li></th>
</tr>
</tbody>
</table>
</details>

<details>
   <summary>
    Tabla comparativa de computadoras de placa única (SBC) convencionales basadas en el SoC A733
    </summary>

| categoría | ArmSoM-Sige6 | Naranja Pi 4 Pro | Radxa Cubie A7A |
| :--- | :--- | :--- | :--- |
| **SoC** | Allwinner A733 | Allwinner A733 | Allwinner A733 |
| **Arquitectura de CPU** | Doble núcleo Cortex-A76@2.0GHz + Hexa-núcleo Cortex-A55@1.8GHz | Doble núcleo Cortex-A76@2.0GHz + Hexa-núcleo Cortex-A55@1.8GHz | Doble núcleo Cortex-A76@2.0GHz + Hexa-núcleo Cortex-A55@1.8GHz |
| **GPU / NPU** | BXM-4-64 / 3 TOPS | BXM-4-64 / 3 TOPS | BXM-4-64 / 3 TOPS |
| **RAM (LPDDR5)** | 2GB/4GB/6GB/8GB/12GB/16GB (Hasta 16GB) | Hasta 16GB admitidos | 2GB / 4GB / 6GB / 8GB / 12GB / 16GB |
| **Almacenamiento (eMMC)** | 16GB/32GB/64GB/128GB opcional | 16GB/32GB/64GB/128GB opcional | 16GB/32GB/64GB/128GB opcional |
| **Flash integrado (SPI)** | 64Mb, 128Mb, 256Mb opcional | 128Mb (predeterminado) / 256Mb opcional | 8MB SPI NOR Flash |
| **M.2 de alta velocidad** | **1x M.2 Tecla M (PCIe 3.0 2-carriles)** | **1x M.2 Tecla M (PCIe 3.0 2-carriles)** | 1x M.2 Tecla M (PCIe 3.0 1-carril) |
| **Ethernet** | 1x Gigabit (PoE compatible mediante HAT externo) | 1x Gigabit (PoE compatible mediante HAT externo) | 1x Gigabit (PoE compatible mediante HAT externo) |
| **inalámbrico** | Wi-Fi 6, BT 5.0 (Antena externa) | Wi-Fi 6 + BT 5.4 (Antena externa) | Wi-Fi 6, BT 5.4 (Antena externa) |
| **Salida de vídeo** | HDMI 2.0 (4K@60fps) | HDMI 2.0 (4K@60fps) | HDMI 2.0 (4K@60fps) |
| **MIPI DSI** | 1x 4-carril MIPI DSI | 1x 4-carril MIPI DSI | 1x 4-carril MIPI DSI |
| **Cámara (CSI)** | **1x 2-carril + 1x 4-carril MIPI CSI** | **1x 2-carril + 1x 4-carril MIPI CSI** | 1x 4-carril o 2x 2-carril MIPI CSI |
| **USB Interfaces** | 1x USB 3.1, 1x USB 2.0, 1x OTG tipo C | 1x USB 3.0, 3x USB 2.0 | 1x USB 3.1, 3x USB 2.0, 1x OTG tipo C |
| **Audio** | Conector de audio + SALIDA HP | Conector de audio | Conector de audio (estéreo) |
| **Expansión** | 40-Encabezado estándar de pines | 40-Encabezado estándar de pines | 40-Encabezado estándar de pines |
| **Entrada de energía** | USB Tipo C 5V / PoE / GPIO 5V | USB Tipo C 5V / PoE / GPIO 5V | USB Tipo C 5V / PoE / GPIO 5V |
| **Dimensiones** | 89mm * 56mm | 89mm * 56mm | 89mm * 56mm |
| **Soporte de sistema operativo** | Debian, Android 13 | Ubuntu, Debian, Android 13 | Debian, Android 13 |
</details>

### Diagrama Allwinner a733 {#allwinner-a733-diagram}
<details>
    <summary>
      Diagrama Allwinner a733
    </summary>
        <img
  src="/img/sige/a733-block-diagram.png"
  alt="a733 block diagram"
  className="session-details-live-video"/>
</details>

### Definiciones de pines de hardware {#hardware-pin-definitions}

<details id="board-40pin">
    <summary>
        40-encabezado PIN
    </summary>
   


![ArmSoM SIGE6 40Pin](/img/board-pinouts/sige6-40pin.svg)

[Abrir pinout de tamaño completo](/img/board-pinouts/sige6-40pin.svg)

Comprobado con el esquema V1.0. Los números en el diagrama son pines físicos. NC significa no conectado; DNP significa no poblado. Las funciones alternativas requieren una configuración del sistema coincidente; Los números GPIO heredados no son desplazamientos de línea Linux gpiochip.

<div className='gpio_style'>

| GPIO número (heredado) | Función | Pin físico | Pin físico | Función | GPIO número (heredado) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| — | PJ25 / PWM1-7 / UART4-RX / TWI4-SDA / SPI3-MOSI | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| — | PJ24 / PWM1-6 / UART4-TX / TWI4-SCK / SPI3-CLK | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| — | PL4 / S-TWI2-SCK / S-PWM0-2 | <div className='green'>7</div> | <div className='green'>8</div> | PL2 / S-UART1-TX / S-UART0-TX / S-TWI1-SDA / S-PWM0-0 | — |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | PL3 / S-UART1-RX / S-UART0-RX / S-TWI1-SCK / S-IR-RX / S-PWM0-1 | — |
| — | PL5 / S-TWI2-SDA / S-SPI0-CLK / S-PWM0-3 | <div className='green'>11</div> | <div className='green'>12</div> | PK0 / UART6-DCD / I2S4-BCLK | — |
| — | PL6 / S-UART0-TX / S-SPI0-MOSI / S-IR-RX / S-PWM0-4 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| — | PL7 / S-UART0-RX / S-SPI0-MISO / S-PWM0-5 | <div className='green'>15</div> | <div className='green'>16</div> | PB0 / UART2-TX / UART0-TX / SPI2-CS0 | — |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | PB1 / UART2-RX / UART0-RX / SPI2-CLK | — |
| — | PD12 / SPI1-MOSI | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| — | PD13 / SPI1-MISO | <div className='green'>21</div> | <div className='green'>22</div> | PK6 / TWI2-SCK / UART4-TX / UART2-RTS / SPI3-MOSI | — |
| — | PD11 / SPI1-CLK | <div className='green'>23</div> | <div className='green'>24</div> | PD10 / SPI1-CS0 / PWM1-0 | — |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | PD15 / SPI1-CS1 / UART3-CTS | — |
| — | PJ27 / PWM1-9 / UART4-CTS / UART2-RX / TWI5-SDA | <div className='green'>27</div> | <div className='green'>28</div> | PJ26 / PWM1-8 / UART4-RTS / UART2-TX / TWI5-SCK / SPI3-MISO | — |
| — | PL10 / S-UART0-TX / S-TWI2-SCK / S-UART1-TX / S-PWM0-8 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| — | PK1 / UART6-DSR / I2S4-MCLK / TWI1-SCK | <div className='green'>31</div> | <div className='green'>32</div> | PL9 / S-TWI1-SDA / S-UART1-RX / S-TWI0-SDA / S-TWI2-SDA / S-PWM0-7 | — |
| — | PL8 / S-TWI1-SCK / S-UART1-TX / S-TWI0-SCK / S-TWI2-SCK / S-PWM0-6 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| — | PK2 / UART6-DTR / I2S4-LRCK / HDMI-SDA / TWI5-SDA | <div className='green'>35</div> | <div className='green'>36</div> | PD14 / LCD0-D20 / SPI1-HOLD / UART3-RTS | — |
| — | PK5/PWM1-8/PWM1-9/SPI3-CLK | <div className='green'>37</div> | <div className='green'>38</div> | PK4 / I2S4-DOUT0 / I2S4-DIN1 | — |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | PK3 / UART6-RI / I2S4-DIN0 / I2S4-DOUT1 / TWI5-SCK | — |

</div>
</details>

Las direcciones son relativas a la placa/SoC: I = entrada, O = salida, P = potencia. Los datos/reloj CSI ingresan a la placa; MCLK, PDN y RST son controlados por la placa.

<details>
    <summary>
      MIPI CSI0
    </summary>
0.5mm Conector FPC (J12)

| Alfiler | señal | Tipo | Descripción |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | suelo |
| **3** | MCSIC-D0N | I | MIPI línea de datos 0 (negativo) |
| **5** | MCSIC-D0P | I | MIPI línea de datos 0 (positivo) |
| **7** | GND | P | suelo |
| **9** | MCSIC-D1N | I | MIPI línea de datos 1 (negativo) |
| **11** | MCSIC-D1P | I | MIPI línea de datos 1 (positivo) |
| **13** | GND | P | suelo |
| **15** | MCSIC-CKN | I | MIPI carril del reloj (negativo) |
| **17** | MCSIC-CKP | I | MIPI carril del reloj (positivo) |
| **19** | GND | P | suelo |
| **21** | MCSI-PDN-R2 | O | Control de apagado/reinicio de la cámara (Power Down) |
| **23** | MCSI-MCLK-2 | O | Reloj maestro de cámara (Reloj maestro) |
| **25** | TWI4-SCK | I/O | I2C reloj de configuración (SCL) |
| **27** | TWI4-SDA | I/O | I2C datos de configuración (SDA) |
| **29** | VCC33-LCD | P | 3.3V suministro de cámara |
</details>

<details>
    <summary>
      MIPI CSI1
    </summary>
0.5mm Conector FPC(J13)

| Alfiler | señal | Tipo | Descripción |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | suelo |
| **2** | MCSIB-D3N | I | MIPI línea de datos 3 (negativo) |
| **3** | MCSIB-D3P | I | MIPI línea de datos 3 (positivo) |
| **4** | GND | P | suelo |
| **5** | MCSIB-D2N | I | MIPI línea de datos 2 (negativo) |
| **6** | MCSIB-D2P | I | MIPI línea de datos 2 (positivo) |
| **7** | GND | P | suelo |
| **8** | NC | - | No conectado (Sin conexión) |
| **9** | NC | - | No conectado (Sin conexión) |
| **10** | GND | P | suelo |
| **11** | MCSIB-D1N | I | MIPI línea de datos 1 (negativo) |
| **12** | MCSIB-D1P | I | MIPI línea de datos 1 (positivo) |
| **13** | GND | P | suelo |
| **14** | MCSIB-D0N | I | MIPI línea de datos 0 (negativo) |
| **15** | MCSIB-D0P | I | MIPI línea de datos 0 (positivo) |
| **16** | GND | P | suelo |
| **17** | MCSIB-CKN | I | MIPI carril del reloj (negativo) |
| **18** | MCSIB-CKP | I | MIPI carril del reloj (positivo) |
| **19** | GND | P | suelo |
| **20** | MCSI-MCLK | O | Reloj maestro de cámara (serie 22Ω R147) |
| **21** | NC | - | No conectado (Sin conexión) |
| **22** | NC | - | No conectado (Sin conexión) |
| **23** | MCSI-PDN-R | O | Control de apagado de la cámara (Power Down) |
| **24** | TWI3-SCK | I/O | I2C configuración reloj (serie 22Ω R151) |
| **25** | TWI3-SDA | I/O | I2C datos de configuración (serie 22Ω R148) |
| **26** | NC | - | No conectado (Sin conexión) |
| **27** | MCSI-RST-R | O | Restablecer el hardware de la cámara (Restablecer) |
| **28** | NC | - | No conectado (Sin conexión) |
| **29** | NC | - | No conectado (Sin conexión) |
| **30** | GND | P | suelo |
| **31** | PD (potencia) | P | Alimentación de cámara (con condensadores de filtrado) |
| **32** | GND | P | suelo |
| **33** | GND | P | suelo |

</details>

<details>
    <summary>
      MIPI DSI
    </summary>
0.5mm Conector FPC (J15)

| Alfiler | señal | Tipo | Descripción |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | suelo |
| **2** | MIPI-DSI0-DN0 | O | Línea de datos DSI 0 (negativo) |
| **3** | MIPI-DSI0-DP0 | O | Línea de datos DSI 0 (positivo) |
| **4** | GND | P | suelo |
| **5** | MIPI-DSI0-DN1 | O | Línea de datos DSI 1 (negativo) |
| **6** | MIPI-DSI0-DP1 | O | Línea de datos DSI 1 (positivo) |
| **7** | GND | P | suelo |
| **8** | MIPI-DSI0-CKN | O | Línea de reloj DSI (negativa) |
| **9** | MIPI-DSI0-CKP | O | Línea de reloj DSI (positiva) |
| **10** | GND | P | suelo |
| **11** | MIPI-DSI0-DN2 | O | Línea de datos DSI 2 (negativo) |
| **12** | MIPI-DSI0-DP2 | O | Línea de datos DSI 2 (positivo) |
| **13** | GND | P | suelo |
| **14** | MIPI-DSI0-DN3 | O | Línea de datos DSI 3 (negativo) |
| **15** | MIPI-DSI0-DP3 | O | Línea de datos DSI 3 (positivo) |
| **16** | GND | P | suelo |
| **17** | LCD-PWM | O | Control de brillo de la retroiluminación de la pantalla (PWM) |
| **18** | BL-PWR-EN | O | Habilitación de energía de retroiluminación |
| **19** | LCD-3V3 | P | 3.3V suministro lógico (máximo 300mA) |
| **20** | LCD-RST | O | Restablecimiento del hardware de la pantalla |
| **21** | GPADC5 | I | Entrada de señal analógica (serie 22Ω R270) |
| **22** | LCD-PWR-EN | O | Activación de alimentación de pantalla |
| **23** | TWI2-SCK | I/O | I2C reloj (configuración táctil o panel) |
| **24** | TWI2-SDA | I/O | I2C datos (configuración táctil o panel) |
| **25** | TP-INT | I | interrupción táctil |
| **26** | TP-RST | O | Restablecimiento de hardware táctil |
| **27** | GND | P | suelo |
| **28** | LCD-5V | P | 5V suministro (retroiluminación o controlador de pantalla) |
| **29** | LCD-5V | P | 5V suministro (retroiluminación o controlador de pantalla) |
| **30** | GND | P | suelo |

</details>

<details>
    <summary>
        Depurar
    </summary>
2.54 conector(J17)

|Alfiler |tarea |   Descripción |
 :--------: | :---------: | :--------: |
|1    | GND  | GND          |
|2    | CPUX-RX | UART recibir |
|3    | CPUX-TX | UART transmitir |
</details>

<details>
    <summary>
        FAN
    </summary>
0.8mm conector(J19)

|Alfiler |tarea |   Descripción |
 :--------: | :---------: | :--------: |
|1    | VCC_5V0 | 5V Potencia de salida |
|2 | Retorno conmutado por ventilador | PWM-retorno del lado bajo conmutado; Conecte aquí el cable negativo del ventilador, no una salida lógica PWM |
</details>

<details>
    <summary>
        HPOUT
    </summary>

0.8mm conector(J10)

|Alfiler        | tarea  | Descripción|
 :--------: | :---------: | :--------: |
|1          | SPKR1+         | Salida de altavoz (positiva)     |
|2          | SPKR1-         | Salida de altavoz (negativa)      |
</details>

<details>
    <summary>
        VRTC
    </summary>
[0.8mm conector](https://item.taobao.com/item.htm?id=742624228081)(J16)

|Alfiler        | tarea  | Descripción|
 :--------: | :---------: | :--------: |
|1          | +         | Positivo  |
|2          | -         | Negativo  |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Recursos {#resources}

### Código fuente {#source-code}
<div class="cards">
<a href="https://cnb.cool/armsom-2025/T527_AIOT_V1.4.8" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Allwinner-sdk </h2>
            <p>Construyendo un sistema Linux</p>
        </div>
    </div>
</a>
</div>

#### Cómo obtener el SDK: {#how-to-obtain-the-sdk}
```bash
armsom@armsom:~$ git clone https://cnb.cool/armsom-2025/T527_AIOT_V1.4.8
armsom@armsom:~$ cd ~/T527_AIOT_V1.4.8
```
#### Método de construcción del SDK: {#sdk-construction-method}
1. Antes de compilar el SDK, debe configurar la información relevante de la siguiente manera

<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

```bash
armsom@armsom:~$ ./build.sh config
========ACTION List: mk_config ;========
options :
All available platform: //Choose a Linux system
   0. android
   1. linux
Choice [linux]: 1
All available linux_dev: //Choose the OS you need
   0. bsp
   1. dragonboard
   2. buildroot
   3. debian
   4. yocto
Choice [debian]: 3
All available kern_name: //Select the kernel version, currently only 5.15 is supported
   0. linux-5.10
   1. linux-5.15
   2. linux-6.6
Choice [linux-5.15]: 1
All available ic: //Choose the chip platform you need
   0. a523
   1. a527
   2. a733
   3. t527
   4. t736
Choice [a733]: 2
All available board: //Choose the board card plan you need
   0. QA
   1. armsom_sige6
   2. cubie_a7a
   3. cubie_a7z
   4. evb1
   5. fpga
   6. perf1
   7. pro2
   8. pro3
Choice [armsom_sige6]: 1
All available flash: //Choose the storage media you need
   0. default
   1. nor
Choice [default]: 0
All available rootfs files: //Choose the system version you need
   0. linaro-bullseye-gnome-arm64.tar.gz
   1. linaro-bullseye-xfce-arm64.tar.gz
   2. linaro-bullseye-xfce-ros2-humble-arm64.tar.gz
Choice [linaro-bullseye-gnome-arm64.tar.gz]: 0
Setup BSP files
```

</details>

2. Después de configurar la información relevante, comience a compilar el SDK
```bash
armsom@armsom:~$ ./build.sh
```
3. Después de compilar el SDK, empaquete la imagen.
```bash
armsom@armsom:~$ ./build.sh pack
```
Ruta de generación de firmware: ~/T527_AIOT_V1.4.8/out/a733_linux_armsom_sige6_uart0.img
#### Cómo compilar una partición específica por sí sola {#how-to-compile-a-specific-partition-on-its-own}
1.Compilar U-Boot
```bash
armsom@armsom:~$ ./build.sh bootloader
```
2.Compilar kernel
```bash
armsom@armsom:~$ ./build.sh kernel
```
3.Compilar Debian
```bash
armsom@armsom:~$ ./build.sh debian_rootfs
```
4.Compilar Buildroot
```bash
armsom@armsom:~$ ./build.sh buildroot_rootfs
```
### Enlace de unidad en la nube {#cloud-drive-link}

`Google Drive links in general`, incluidos materiales de software y materiales de hardware
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Enlace de Google Drive</span>
</a>

<span id="flash-images" className="armsom-section-anchor" />

### Imágenes oficiales del sistema {#official-mirror}

El equipo ArmSoM utiliza Debian bullseye como sistema operativo oficial.[Cómo flashear una imagen](./armsom-sige6#2-programming-method-selection)📤

Los siguientes sistemas han sido probados y verificados por ArmSoM oficial:

| Logotipo | Descripción | Descargar |
|:--------: | :---------: | :--------:  | 
| ![Debian 11](/img/sige/debian11-1.png) | **Debian 11 para Sige6:** <br/>Debian 11 (Bullseye) imágenes del sistema. Abra la carpeta del producto correspondiente en la unidad compartida; Las versiones disponibles y las variantes de escritorio se enumeran allí. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Sistema de terceros   {#third-party-system}

| logotipo  | Descripción  | Descargar|
|:--------: | :---------: | :--------:  | 
| ![Armbian](/img/armbian-logo.png) | **Armbian para Sige6:** <br/>Armbian es un marco de compilación informática que permite a los usuarios crear imágenes listas para usar con núcleos funcionales en configuraciones de espacio de usuario variables para varias computadoras de placa única. Proporciona varias imágenes prediseñadas para tableros compatibles, generalmente basadas en Debian o Ubuntu. | [Armbian imágenes](https://armbian.com/boards/armsom-sige6) |


### Recursos de hardware  {#hardware-resources}
Obtenga los esquemas Sige6, DXF y otros archivos de hardware. `Cloud drive path: ArmSoM-Sige6 → hardware Files`

### Herramientas de desarrollo {#development-tools}
Obtenga herramientas para depuración de ADB, actualización, puertos serie y creación de tarjetas SD. `Cloud drive path: ArmSoM-Sige6 → software → Development tools`

![armsom-sige6-Developtools](/img/general-tutorial/armsom-sige6-Devtools.png)

<div className="armsom-image-caption">armsom-sige6-Desarrollar herramientas</div>


<span id="doc-section-5" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Manual de usuario {#user-manual}

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="getting-started" className="armsom-section-anchor" />

### 1. Empezando {#1-preparation-for-getting-started}

Si ya hay un sistema arrancable instalado, prepare la fuente de alimentación y los accesorios para el tipo de acceso elegido. Para instalar un sistema nuevo, elija eMMC o microSD y descargue la imagen de su modelo.

#### Herramientas listas {#tools-ready}

| Uso | Equipo necesario |
| --- | --- |
| Grabar la eMMC | Un ordenador y un cable de datos USB-C conectado al puerto USB-C de la placa que combina OTG y alimentación. |
| Arrancar desde microSD | Un ordenador, un lector de tarjetas y una microSD (TF) de al menos 8 GB, de clase 10 o superior. |
| Escritorio local | Un monitor HDMI y su cable, un teclado USB y un ratón. |
| Acceso remoto por SSH | Durante la configuración inicial, defina el nombre del equipo y la cuenta de usuario, configure la red y active SSH. Para una conexión por cable, prepare un cable Ethernet. |

**Tarjetas SanDisk probadas por ArmSoM**

8 GB clase 10, 32 GB para desarrollo, 32 GB para cámaras de vehículos o vigilancia en uso continuo y 128 GB microSDXC clase 10 (48 MB/s).

**Accesorios opcionales**

- Para utilizar una cámara o pantalla MIPI, puede elegir el [Camera Module 1](./armsom-camera-module1) o la [Display 10 HD](./armsom-display-10-hd).
- Si utiliza un cable de audio, una pila RTC o un ventilador, use los conectores verticales de 0,8 mm correspondientes.

#### Fuente de alimentación {#power-supply}

La siguiente tabla muestra las especificaciones de energía necesarias para alimentar el ArmSoM-Sige6. Puede utilizar cualquier fuente de alimentación de alta calidad que proporcione el modo de alimentación correcto.

| modelo | Fuente de alimentación recomendada (voltaje/corriente)  | Modo de fuente de alimentación
| ---- | :---: | --- |
| Sige6 | 5V/3A |  USB Tipo-C |

Conecte la alimentación al puerto etiquetado "PWR IN" y asegúrese de utilizar el puerto correcto.

#### Cuenta necesaria para iniciar sesión {#account-needed-to-log-in}
| Nombre de usuario | Contraseña
| :----: | :----: |
| root | root | 

#### Accesorios {#accessories}

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/display-10-hd.webp')} alt="Display 10 HD" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Display 10 HD</h2>
        <p>Pantalla táctil MIPI DSI de 10,1 pulgadas.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module1.webp')} alt="Camera Module 1" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 1</h2>
        <p>Módulo de cámara OV13850 con interfaz MIPI CSI-2.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module2" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module2.webp')} alt="Camera Module 2" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 2</h2>
        <p>Módulo de cámara MIPI CSI-2 de 8 megapíxeles con sensor Sony IMX219.</p>
    </div>
</div>
</a>

<a href="./sige-active-cooling-kit#sige6" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/sige6-front-optimized.webp')} alt="Kit de refrigeración activa ArmSoM · Sige6" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Kit de refrigeración activa ArmSoM</h2>
        <p>Kit de disipador y ventilador para Sige6.</p>
    </div>
</div>
</a>
</div>

### 2. Opciones de grabación {#2-programming-method-selection}

<FlashOptions model="sige6" />

<span id="flash-tools" className="armsom-section-anchor" />

#### 2.1 Herramientas intermitentes {#21-flashing-tools}
| herramientas | Sistema operativo  | Descripción
| :----: | :---: | --- |
| PhoenixTraje | ventanas |  Actualización de partición y herramienta de actualización de firmware completa |
| Tarjeta Phoenix | ventanas |  Herramienta de firmware de tarjeta SD |
| PhoenixUSBpro | ventanas |  Herramienta de actualización de producción en masa, admite USB programación de uno a ocho |

#### 2.2 Método de grabación {#22-burning-method}
Hay dos formas de flashear: usar un cable USB para flashear a eMMC o usar un lector de tarjetas para flashear a microSD. Puedes elegir cualquiera de los dos.
<span id="flash-emmc" className="armsom-section-anchor" />

#### 2.2.1 Grabar la imagen en eMMC por USB {#221-burning-to-emmc-via-usb-cable}
Para actualizar una imagen al eMMC es necesario utilizar la herramienta de actualización PhoenixSuit y el controlador USB (InstallUSBDrv.bat).
1. Primero, instale el controlador USB haciendo doble clic y ejecutando InstallUSBDrv.bat.
![armsom-sige6-USBDRV](/img/general-tutorial/armsom-sige6-USBDRV.png)

<div className="armsom-image-caption">armom-sige6-USBDRV</div>


2. Después de instalar el controlador USB, puede abrir el Administrador de dispositivos en Windows y ver el dispositivo USB (VID_1f3a_PID_efe8) en la lista.
![armsom-sige6-DevManager](/img/general-tutorial/armsom-sige6-DevManager.png)

<div className="armsom-image-caption">armsom-sige6-DevManager</div>


3. A continuación, abra la herramienta de actualización (ejecute PhoenixSuit.exe)
![armsom-sige6-Flashingtool](/img/general-tutorial/armsom-sige6-Flashingtool.png)

<div className="armsom-image-caption">armsom-sige6-Flashingtool</div>


4. Haga clic en 'Flash con un clic', luego haga clic en 'Examinar' y elija la ruta del firmware que desea actualizar
![armsom-sige6-ChooseImage](/img/general-tutorial/armsom-sige6-ChooseImage.png)

<div className="armsom-image-caption">armsom-sige6-Elegir imagen</div>


5. Mantenga presionado el botón Recuperación en la placa de desarrollo, luego encienda la placa hasta que aparezca PhoenixSuit con el mensaje "Esto borrará todos los datos de la memoria flash". ¿Quieres iniciar un borrado completo y una actualización? Luego simplemente haga clic en Sí y espere a que el firmware termine de grabarse.
![armsom-sige6-Flashing](/img/general-tutorial/armsom-sige6-Flashing.png)

<div className="armsom-image-caption">armsom-sige6-Intermitente</div>


<span id="flash-sd" className="armsom-section-anchor" />

#### 2.2.2 Grabar la imagen en una microSD con un lector de tarjetas {#222-program-the-card-reader-to-mirosd}
1. Abra la herramienta de creación de tarjetas SD de arranque y haga doble clic en PhoenixCard.exe para ejecutarla.
![armsom-sige6-SDFlashing](/img/general-tutorial/armsom-sige6-SDFlashing.png)

<div className="armsom-image-caption">armsom-sige6-SDFlash</div>

2. Haga clic en el firmware, elija la ruta del firmware que desea actualizar; marque 'Tarjeta de producción en masa' y luego simplemente haga clic en 'Grabar tarjeta'.
![armsom-sige6-FlashSD](/img/general-tutorial/armsom-sige6-FlashSD.png)

<div className="armsom-image-caption">armsom-sige6-FlashSD</div>

3. Inserte la tarjeta SD preparada en la ranura para tarjeta TF de la placa de desarrollo y encienda la placa para iniciar desde la tarjeta SD.

## Pruebas de interfaces y rendimiento {#interface-performance-tests}

### 3. Uso de la interfaz {#3-interface-usage}

Si es la primera vez que utiliza el producto ArmSoM-Sige6, familiarícese primero con las interfaces de hardware del producto para poder comprender mejor el contenido que sigue.

| Interfaces de hardware  | [Sige6](./armsom-sige6#hardware-interface) |
| --------------- | ----- | 

#### 3.1 Depurando el puerto serie {#31-debugging-the-serial-port}

Conecte el adaptador USB a TTL al conector de tres pines marcado como Debug (J17) en la placa Sige6. Cruce TX y RX y conecte GND a GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Puerto UART de depuración J17 de Sige6. Conecte el pin 1 (GND) a GND, el pin 2 (RX) a TX y el pin 3 (TX) a RX.](/img/sige/sige6-debug-uart.svg)

<figcaption>Con los puertos USB abajo, los pines de J17 son GND, RX y TX de izquierda a derecha.</figcaption>
</figure>

:::tip

Parámetros de comunicación serie
 - Tarifa portuaria: 115200
 - Bits de datos: 8
 - Posición de parada: 1
 - Bits de suma de comprobación: Ninguno
 - Control de flujo: Ninguno

:::

#### 3.2 Puerto Ethernet {#32-ethernet-port}

1. Primero, conecte un extremo del cable de red al puerto Ethernet ArmSoM-Sige6, conecte el otro extremo al enrutador y asegúrese de que Internet no esté obstruido.
2. Después del inicio del sistema, asigna automáticamente una dirección IP a la tarjeta Ethernet a través de DHCP, sin necesidad de configuración adicional.
3. El comando para ver las direcciones IP en el sistema ArmSoM-Sige6 Linux es el siguiente, donde eth0 es el nombre del dispositivo de la tarjeta Ethernet

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: sit0@NONE: <NOARP> mtu 1480 qdisc noop state DOWN group default qlen 1000
    link/sit 0.0.0.0 brd 0.0.0.0
3: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 60:f1:6b:3a:2b:fc brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.181/24 brd 192.168.1.255 scope global dynamic noprefixroute eth0
       valid_lft 43198sec preferred_lft 43198sec
    inet6 fd85:d322:c276:0:a827:46f6:9747:d4b1/64 scope global noprefixroute
       valid_lft forever preferred_lft forever
    inet6 fe80::7a4f:2a6b:3dcd:6d6a/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 66:03:a5:e0:d5:da brd ff:ff:ff:ff:ff:ff permaddr f0:bf:bc:f6:3a:8e
```
Hay tres formas de verificar la dirección IP después de que se inicia ArmSoM-Sige6:

- Conéctese al monitor HDMI, luego inicie sesión en el sistema y use la terminal para ingresar el comando ip para verificar la dirección IP
- Conéctate a [el puerto serie de depuración](#31-debugging-the-serial-port) terminal e ingrese el comando ip a para verificar la dirección IP
- Si no hay un puerto serie de depuración ni se muestra HDMI, también puede verificar la dirección IP del puerto ArmSoM-Sige6 a través de la interfaz de administración del enrutador. Sin embargo, este método a menudo hace que las personas no vean correctamente la dirección IP ArmSoM-Sige6. Si no puede verlo, el método de depuración es el siguiente:
    - Primero, verifique si el sistema Linux se ha iniciado normalmente. Si la luz verde de ArmSoM-SigeX se queda encendida suele arrancar con normalidad. Si solo está encendida la luz roja, significa que el sistema no se ha iniciado correctamente.
    - Compruebe si el cable de red está bien conectado o intente reemplazar el cable.
    - Intente cambiar de enrutador. He encontrado muchos problemas, como que el enrutador no asigna direcciones IP correctamente o las direcciones IP que se asignaron correctamente pero no son visibles en el enrutador.
    - Si no tiene un enrutador para reemplazar, solo puede conectar un monitor HDMI o usar un puerto serie de depuración para verificar la dirección IP.

:::tip

Además, tenga en cuenta que ArmSoM-Sige6 DHCP asigna automáticamente direcciones IP sin ninguna configuración.

:::


4. Utilice la herramienta de ping para comprobar si la red está conectada.

El comando para probar la conectividad de la red es el siguiente. El comando ping se puede interrumpir presionando el atajo Ctrl+C
```bash
armsom@armsom:~$ ping -I eth0 www.baidu.com
PING www.a.shifen.com (103.235.46.115) from 192.168.1.181 eth0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=3 ttl=47 time=160 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=4 ttl=47 time=171 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=5 ttl=47 time=159 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=6 ttl=47 time=154 ms
^C
--- www.a.shifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 5055ms
rtt min/avg/max/mdev = 153.526/160.843/170.917/6.311 ms
```

#### 3.3 WIFI {#33-wifi}

Todos los productos de la serie ArmSoM-Sige son módulos Wi-Fi integrados, no requieren puertos de red externos y utilizan[antenas estándar 4 de generación](https://www.armsom.org/product-page/sige7-metal-shell)

**El espejo de la versión del servidor se conecta a Wi-Fi mediante un comando**

1. Primero, inicie sesión en el sistema Linux. Hay tres maneras de hacer esto.
 - Si ArmSoM-SigeX está conectado a un cable de red, puede iniciar sesión remotamente en el sistema Linux a través de SSH
 - Si ArmSoM-SigeX está conectado al puerto serie de depuración, puede iniciar sesión en el sistema Linux utilizando el puerto del terminal serie
 - Si conecta ArmSoM-SigeX a un monitor HDMI, puede iniciar sesión en Linux a través del terminal de visualización HDMI Sistema

2. Utilice el comando nmcli dev Wi-Fi para escanear puntos de acceso Wi-Fi cercanos

```bash
# 1. Open the WIFI
armsom@armsom:~$ nmcli r wifi on
# 2. Scan WIFI
armsom@armsom:~$ nmcli dev wifi
# 3. Connect to WIFI network
armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
```

![wifi-nmcli-scan](/img/general-tutorial/sige6-wifi.png)

<div className="armsom-image-caption">wifi-nmcli-scan</div>


3. Utilice el comando nmcli para conectarse al Wi-Fi escaneado

- wifi_name Cambia el nombre del punto de acceso Wi-Fi al que deseas conectarte
- wifi_passwd Cambie la contraseña del punto de acceso Wi-Fi al que desea conectarse

```bash
armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_passwd"
Device 'wlan0' successfully activated with '6f6c5ce0-7fd3-4ff7-a72f-94a2424600f3'.
```

4. Puede ver la dirección IP de Wi-Fi usando el comando ip addr show wlan0

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether f0:bf:bc:f6:3a:8e brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.239/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43081sec preferred_lft 43081sec
    inet6 fd85:d322:c276:0:50f8:7f68:84ea:2d9d/64 scope global noprefixroute
       valid_lft forever preferred_lft forever
    inet6 fe80::ad1f:8848:5dda:9c06/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

5. El comando ping puede probar la conectividad de la red Wi-Fi y puede interrumpir el comando ping presionando el acceso directo Ctrl+C.
```bash
armsom@armsom:~$ ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.102) from 192.168.1.239 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=3 ttl=47 time=167 ms
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=4 ttl=47 time=167 ms
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=5 ttl=47 time=189 ms
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=6 ttl=47 time=177 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 9398ms
rtt min/avg/max/mdev = 166.592/175.017/189.455/9.216 ms
```

6.Después de usar Wi-Fi, si desea desconectarse, puede ejecutar el siguiente comando, donde wifi_name es el nombre del Wi-Fi al que se conectó
```bash
armsom@armsom:~$ nmcli con down "wifi_name"
Connection 'wifi_name' successfully deactivated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/1)
```


**El espejo de la versión del servidor se conecta gráficamente a Wi-Fi**

1. Hay tres formas de iniciar sesión en el sistema Linux
- Si la placa de desarrollo está conectada a un cable de red, puede iniciar sesión de forma remota en el sistema Linux a través de SSH
- Si la placa de desarrollo está conectada para depurar el puerto serie, puede iniciar sesión en el sistema Linux usando el terminal serie (use MobaXterm para el software del puerto serie; minicom no puede mostrar la interfaz gráfica).
- Si la placa de desarrollo está conectada a un monitor HDMI, puede iniciar sesión en el sistema Linux a través del terminal de visualización HDMI

2. Ingrese el comando nmtui en la línea de comando para abrir la interfaz de conexión Wi-Fi

![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

<div className="armsom-image-caption">wifi-nmcli</div>


```bash
armsom@armsom:~$ nmtui
```

3. Seleccione 'Activar una conexión' y presione Enter

![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

<div className="armsom-image-caption">conexión-wifi-nmcli</div>


4. Seleccione el punto de acceso Wi-Fi al que desea conectarse e ingrese la contraseña. Después de una conexión Wi-Fi exitosa, aparecerá un "*" antes del nombre del Wi-Fi conectado.

![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

<div className="armsom-image-caption">wifi-nmcli-éxito</div>


5. Puede ver la dirección IP de Wi-Fi usando el comando ip addr show wlan0

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether f0:bf:bc:f6:3a:8e brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.239/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43173sec preferred_lft 43173sec
    inet6 fd85:d322:c276:0:50f8:7f68:84ea:2d9d/64 scope global noprefixroute
       valid_lft forever preferred_lft forever
    inet6 fe80::ad1f:8848:5dda:9c06/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

6. El comando ping puede probar la conectividad de la red Wi-Fi y puede interrumpir el comando ping presionando el acceso directo Ctrl+C.

```bash
armsom@armsom:~$ ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.239 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=195 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=2 ttl=47 time=164 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=3 ttl=47 time=188 ms
^C
--- www.wshifen.com ping statistics ---
4 packets transmitted, 3 received, 25% packet loss, time 3004ms
rtt min/avg/max/mdev = 164.471/182.364/194.691/12.950 ms

```

**Métodos de prueba para imágenes de imágenes de escritorio.**

1. Haga clic en el icono de configuración de red [Seleccionar red] en la parte superior derecha del escritorio. Al probar Wi-Fi, no lo conecte a un cable de red.
2. Después de conectarse a Wi-Fi, puede abrir un navegador para verificar si puede acceder a Internet

![wifi-desktop-sig6](/img/general-tutorial/wifi-desktop-sig6.jpg)

<div className="armsom-image-caption">wifi-escritorio-sig6</div>


**Configuración de red**
<div class="cards">
<a href="./getting-start/startup/#43-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>Método de inicio de sesión</h2>
            <p>Acceso al puerto serie, acceso SSH</p>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#56-static-network-configuration" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🌐</i>
        </div>
        <div class="content">
            <h2>Establecer dirección IP estática</h2>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#57-create-wifi-hotspot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Punto de acceso Wi-Fi</h2>
        </div>
    </div>
</a>
</div>


#### 3.4BT {#34-bt}
1. Antes de usar la función Bluetooth, primero verifiquemos si el nodo del dispositivo Bluetooth existe para 
asegúrese de que Bluetooth se inicialice correctamente.
```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: UART
        BD Address: 67:B8:13:D7:E7:A4  ACL MTU: 1021:9  SCO MTU: 255:4
        UP RUNNING
        RX bytes:895 acl:0 sco:0 events:68 errors:0
        TX bytes:4499 acl:0 sco:0 commands:68 errors:0
        Features: 0xbf 0x2e 0x4d 0xfe 0xd8 0x3f 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV3
        Link policy: RSWITCH SNIFF
        Link mode: SLAVE ACCEPT
        Name: 'localhost'
        Class: 0x3c0000
        Service Classes: Rendering, Capturing, Object Transfer, Audio
        Device Class: Miscellaneous,
        HCI Version:  (0xd)  Revision: 0xb
        LMP Version:  (0xd)  Subversion: 0xb
        Manufacturer: not assigned (2875)
```

2. A continuación, puede utilizar bluetoothctl para conectar Bluetooth.

<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

```bash
armsom@armsom:~$ bluetoothctl
Agent registered
1. Enable Bluetooth controller
[bluetooth]# power on    
Changing power on succeeded
2. Set the controller to be discoverable
[bluetooth]# discoverable on
Changing discoverable on succeeded
[CHG] Controller 67:B8:13:D7:E7:A4 Discoverable: yes
3. Set the controller to pairable
[bluetooth]# pairable on
Changing pairable on succeeded
4. Turn on Bluetooth device scanning
[bluetooth]# scan on
Discovery started
[CHG] Controller 67:B8:13:D7:E7:A4 Discovering: yes
[NEW] Device 46:A8:19:66:89:E0 xxxx
[NEW] Device 7D:E3:17:23:A6:6E xxxx
[NEW] Device 24:2A:EA:61:0F:28 Donleon  #Jot down the MAC address of the device you want to connect
5. Turn off scanning
[bluetooth]# scan off
Discovery stopped
[CHG] Device 24:2A:EA:61:0F:28 RSSI is nil
[CHG] Controller 67:B8:13:D7:E7:A4 Discovering: no
6. Set this device as a trusted device
[bluetooth]# trust 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Trusted: yes  
Changing 24:2A:EA:61:0F:28 trust succeeded
7. Pair with the device via MAC address
[bluetooth]# pair 24:2A:EA:61:0F:28
Attempting to pair with 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Request confirmation
[agent] Confirm passkey 227858 (yes/no): yes     #Enter 'yes' here, and you also need to confirm the pairing on your phone
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes
[CHG] Device 24:2A:EA:61:0F:28 Paired: yes
Pairing successful    #When it shows that the pairing is successful here, we can exit (might need to wait a bit)
8. Exit
[Donleon]# exit
```

</details>

![sige-bt-pair](/img/general-tutorial/sige-bt-pairen.png)

<div className="armsom-image-caption">par-sige-bt</div>


3. Si el dispositivo Bluetooth que necesitamos conectar es un teléfono, deberás descargar y habilitar el servicio de audio. (Si el dispositivo Bluetooth que desea conectar es un auricular/altavoz Bluetooth, no necesita realizar los siguientes pasos).

Antes de actualizar el índice, verifique el reloj del sistema y los repositorios en [Actualizar la lista de fuentes del paquete APT](/es/getting-start/apt-update#fresh-image-apt).

```bash
armsom@armsom:~$ sudo apt update
armsom@armsom:~$ sudo apt -y install pulseaudio-module-bluetooth
armsom@armsom:~$ pulseaudio --start --system=false --realtime=false --log-target=journal
```

4. A continuación, podemos iniciar la conexión Bluetooth.
```bash
armsom@armsom:~$ bluetoothctl #Re-enter bluetoothctl
Agent registered
1. View connected devices
[bluetooth]# paired-devices
Device 24:2A:EA:61:0F:28 Donleon
2. Connect Bluetooth device
[bluetooth]# connect 24:2A:EA:61:0F:28
Attempting to connect to 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Connection successful
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes  #Just show that the connection is successful here
3. Remove Bluetooth device
[bluetooth]# remove 24:2A:EA:61:0F:28
[DEL] Device 24:2A:EA:61:0F:28 Donleon
Device has been removed

```
Si encuentra el siguiente error al conectarse, intente conectarse activamente a un dispositivo llamado "localhost" en su teléfono:

![sige-bt-error](/img/general-tutorial/sige-bt-error.png)

<div className="armsom-image-caption">error-bt-sige</div>


Después de una conexión exitosa, se muestra conectado en el teléfono:          
![sige-bt-connect](/img/general-tutorial/sige-bt-connecten.png)

<div className="armsom-image-caption">sige-bt-conectar</div>


#### 3.5 HDMI {#35-hdmi}

| modelo |Sige7 | Sige6 | Sige5  | Sige3 | Sige1 |
| ----- |  ----- | ------ | ------ |----- | ----- |
| Resolución  | 8Kp60 |4Kp60| 4Kp120 |4Kp60|4Kp60|

1. Conecte el monitor ArmSoM-Sige y HDMI mediante un cable HDMI
2. Después de iniciar el sistema Linux, si el monitor HDMI genera imágenes, significa que el puerto HDMI está funcionando correctamente

:::tip

Tenga en cuenta que, aunque muchas computadoras portátiles tienen puertos HDMI, sus puertos HDMI generalmente solo brindan funciones de salida y no tienen la funcionalidad HDMI, lo que significa que no pueden mostrar las salidas HDMI de otros dispositivos en la pantalla de la computadora portátil. Cuando desee conectar el puerto HDMI de la placa de desarrollo al puerto HDMI de la computadora portátil, primero confirme que su computadora portátil admite la funcionalidad HDMI IN. Si HDMI no aparece, primero verifique si el sistema que está utilizando es la versión de escritorio; si es la versión del servidor, solo es visible el terminal

:::

##### HDMI a prueba de pantalla VGA {#hdmi-to-vga-display-test}
1. Necesitas preparar los siguientes accesorios.
- Convertidor de HDMI a VGA
- Un cable VGA compatible con un monitor de interfaz VGA

2. La prueba de visualización de HDMI a VGA es la siguiente

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

Cuando se utiliza HDMI para una pantalla VGA, los productos ArmSoM-Sige y los sistemas Linux no requieren configuración; El puerto HDMI de la placa de desarrollo puede mostrarse normalmente. Entonces, si la prueba muestra problemas, verifique el convertidor HDMI a VGA, el cable VGA y el monitor para detectar cualquier problema.

:::

#### 3.6 USB {#36-usb}

|  modelo  |Sige6 |
| ----- |  ----- | 
| USB   | 1* Tipo C 3.0, 1x USB3.0, 3x USB2.0 |

:::info
información
Los puertos USB le permiten conectar un concentrador USB para ampliar la cantidad de puertos USB.

:::

##### Conecte un mouse o teclado USB para realizar pruebas {#connect-a-usb-mouse-or-keyboard-for-testing}
1. Inserte el teclado con una interfaz USB en el puerto USB del producto ArmSoM-Sige
2. Conecte productos ArmSoM-Sige a monitores HDMI
3. Si el mouse o el teclado funcionan correctamente, el sistema operativo significa que el puerto USB funciona correctamente (el mouse solo se puede usar en sistemas de escritorio).

:::tip

Nota: Al conectar un mouse o teclado, solo se permiten puertos USB 2.0; USB 3.0 los puertos no están permitidos

:::

##### Prueba conectando USB dispositivos de almacenamiento {#testing-by-connecting-usb-storage-devices}
1. Primero, inserte una unidad USB o un disco duro externo USB en el puerto USB del producto ArmSoM-Sige
2. Si ve el resultado de sdX al ejecutar el siguiente comando, significa que la unidad USB se ha reconocido correctamente
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. Puede usar el comando mount para montar la unidad USB en /mnt y luego podrá ver los archivos en la unidad USB

```bash
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. Después del montaje, puede usar el comando df -h para verificar el uso de capacidad de la unidad USB y los puntos de montaje.

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /mnt
```

#### 3.7 M.2 Tecla M {#37-m2-key-m}

ArmSoM-Sige6 proporciona un conector M.2 Key M:

- La parte posterior del producto cuenta con un conector M.2 Key M. La placa tiene un orificio de montaje estándar M.2 2280, lo que permite la implementación de SSD M.2 2280 NVMe.  
  **<font color='red'>Nota: Esta interfaz M.2 no admite SSD M.2 SATA.</font>**

Puede utilizar lsblk para comprobar nuestros dispositivos de disco duro. En la información que aparece a continuación, nvme0n1 es nuestro disco NVMe.
```bash
armsom@armsom:~$ lsblk
NAME        MAJ:MIN RM  SIZE RO TYPE MOUNTPOINT
mtdblock0    31:0    0   16M  0 disk
mmcblk1     179:0    0 29.1G  0 disk
├─mmcblk1p1 179:1    0   32M  0 part
├─mmcblk1p2 179:2    0   16M  0 part
├─mmcblk1p3 179:3    0   96M  0 part
├─mmcblk1p4 179:4    0  7.3G  0 part /
├─mmcblk1p5 179:5    0   16M  0 part
└─mmcblk1p6 179:6    0 21.7G  0 part
nvme0n1     259:0    0 13.4G  0 disk
```
Podemos intentar montar el disco NVMe en algún directorio vacío.
```bash
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```
Si el montaje no funciona, puede deberse a que su unidad NVMe está completamente en blanco (sin tabla de particiones) y no tiene ningún sistema de archivos. Puede ejecutar el siguiente comando para formatear la unidad en un sistema de archivos ext4 y luego intentar montarla nuevamente.

```bash
armsom@armsom:~$ sudo mkfs.ext4 /dev/nvme0n1
```

#### 3.8Audio {#38-audio}

Verifique la tarjeta de sonido en el sistema.

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: allwinnerac101b [allwinner-ac101b], device 0: sunxi-snd-plat-i2s-ac101b-codec sunxi-ac101b.7-003e-0 []
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 1: allwinnerhdmi [allwinner-hdmi], device 0: sunxi-snd-plat-i2s-sunxi-snd-codec-hdmi soc@3000000:hdmi_codec- []
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```
:::tip

De forma predeterminada, la grabación del micrófono integrado está habilitada, los micrófonos de los auriculares están desactivados y tanto los parlantes integrados como el auricular están encendidos.

:::

Grabe usando el micrófono integrado y ejecute el siguiente comando

```bash
armsom@armsom:~$ arecord -D hw:0,0 -f S16_LE -r 44100 -c 2 -d 10 /tmp/test_mic1.wav
```

Si graba con un micrófono de auriculares, primero apague el micrófono integrado, luego encienda el micrófono de auriculares y siga el comando
```bash
armsom@armsom:~$ amixer -c 0 cset name='MIC1 Switch' off  //The onboard microphone is mic1
armsom@armsom:~$ amixer -c 0 cset name='MIC4 Switch' on  //The headset microphone is mic4
```
Después de encender el micrófono del auricular, puede realizar el siguiente comando para realizar pruebas (igual que el comando de grabación anterior).
```bash
armsom@armsom:~$ arecord -D hw:0,0 -f S16_LE -r 44100 -c 2 -d 10 /tmp/test_mic2.wav
```
Reproducir archivos de audio

```bash
armsom@armsom:~$ aplay -D hw:0,0 /tmp/test_mic1.wav (Playing the audio recorded with the headphones is replaced with test_mic2.wav)
```

#### 3.9 VENTILADOR {#39-fan}

Los productos Sige están equipados con un ventilador 5V y utilizan un conector 0.8mm

Utilice el comando de eco para configurar la velocidad del ventilador: PWM el rango de control es generalmente 0~255 (0 = detener, 255 = velocidad máxima).
- Dado que el sistema tiene control de temperatura, cuando encendemos el ventilador, si alcanza una determinada temperatura, automáticamente dejará de funcionar. Por lo tanto, durante la siguiente prueba, podemos apagar el control de temperatura primero y ejecutar el siguiente comando

```bash
armsom@armsom:~$ cat /sys/class/thermal/thermal_zone0/mode
enabled
armsom@armsom:~$ cat /sys/class/thermal/thermal_zone1/mode
enabled
armsom@armsom:~$ echo disabled | sudo tee /sys/class/thermal/thermal_zone0/mode > /dev/null
armsom@armsom:~$ echo disabled | sudo tee /sys/class/thermal/thermal_zone1/mode > /dev/null
```

- Después de apagarlo, puedes seguir estos pasos para ajustar la velocidad del ventilador.
```bash
// Check current speed 
armsom@armsom:~$ cat /sys/class/hwmon/hwmon0/pwm1

//Set the fan to full speed
armsom@armsom:~$ echo 255 | sudo tee /sys/class/hwmon/hwmon0/pwm1 > /dev/null

//Turn off the fan
armsom@armsom:~$ echo 0 | sudo tee /sys/class/hwmon/hwmon0/pwm1 > /dev/null

```

#### 3.10 40 PIN {#310-40-pin}

Sige6 ofrece un enchufe de 40-pin GPIO compatible con la mayoría de las aplicaciones de sensores del mercado.

##### método cableado-armbian {#wiring-armbian-method}

Descargue el código WiringOP a la placa de desarrollo. [cableado-armbian](https://github.com/ArmSoM/wiring-armbian)

- Después de descargar el código de cableadoOP, primero compílelo e instálelo, luego ejecute el siguiente comando:
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ sudo ./build clean
armsom@armsom:~$ sudo ./build
```

- Después de la compilación, el resultado del comando test gpio readall es el siguiente
```bash
 armsom@armsom:~$ sudo gpio readall
 +------+-----+--------+--------+---+   ARMSOM-SIGE6   +---+--------+--------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |  313 |   0 |    SDA.4 |    OFF | 0 |  3 || 4  |   |        | 5V       |     |      |
 |  312 |   1 |    SCL.4 |    OFF | 0 |  5 || 6  |   |        | GND      |     |      |
 |  356 |   2 |   PWM0-2 |    OFF | 0 |  7 || 8  | 0 | OFF    | TXD.1    | 3   | 354  |
 |      |     |      GND |        |   |  9 || 10 | 0 | OFF    | RXD.1    | 4   | 355  |
 |  357 |   5 |   PWM0-3 |    OFF | 0 | 11 || 12 | 0 | OFF    | PK0      | 6   | 320  |
 |  358 |   7 |   PWM0-4 |    OFF | 0 | 13 || 14 |   |        | GND      |     |      |
 |  359 |   8 |   PWM0-5 |    OFF | 0 | 15 || 16 | 0 | ALT7   | TXD.2    | 9   | 32   |
 |      |     |     3.3V |        |   | 17 || 18 | 0 | ALT7   | TXD.2    | 10  | 33   |
 |  108 |  11 |   MOSI.1 |    OFF | 0 | 19 || 20 |   |        | GND      |     |      |
 |  109 |  12 |   MISO.1 |    OFF | 0 | 21 || 22 | 0 | OFF    | PK6      | 13  | 326  |
 |  107 |  14 |   SCLK.1 |    OFF | 0 | 23 || 24 | 0 | OFF    | PD10     | 15  | 106  |
 |      |     |      GND |        |   | 25 || 26 | 0 | OFF    | PD15     | 16  | 111  |
 |  315 |  17 |    SDA.5 |    OFF | 0 | 27 || 28 | 0 | OFF    | SCL.5    | 18  | 314  |
 |  362 |  19 |   PWM0-8 |    OFF | 0 | 29 || 30 |   |        | GND      |     |      |
 |  321 |  20 |      PK1 |    OFF | 0 | 31 || 32 | 0 | OFF    | PWM0-7   | 21  | 361  |
 |  360 |  22 |   PWM0-6 |    OFF | 0 | 33 || 34 |   |        | GND      |     |      |
 |  322 |  23 |      PK2 |    OFF | 0 | 35 || 36 | 0 | OFF    | PD14     | 24  | 110  |
 |  325 |  25 |      PK5 |    OFF | 0 | 37 || 38 | 0 | OFF    | PK4      | 26  | 324  |
 |      |     |      GND |        |   | 39 || 40 | 0 | OFF    | Pk3      | 27  | 323  |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+--------+--------+---+  ARMSOM-SIGE6  +---+-------+---------+-----+------+
```

- Configure el puerto GPIO como modo de salida, donde el tercer parámetro requiere el índice WPI correspondiente a la entrada del pin

```bash
armsom@armsom:~$ sudo gpio mode 1 out
```

- Establezca la salida del puerto GPIO en un nivel alto. Después de la configuración, puede usar un multímetro para medir el voltaje en los pines. Si es 3.3V, significa que la configuración de alto nivel fue exitosa

```bash
armsom@armsom:~$ sudo gpio write 1 1
```

- Configure la salida del puerto GPIO en nivel bajo. Después de la configuración, puede usar un multímetro para medir el voltaje en los pines. Si es 0V, significa que el nivel bajo se estableció correctamente
```bash
armsom@armsom:~$ sudo gpio write 1 0
```

- También puede leer el estado de nivel actual del pin correspondiente.
```bash
armsom@armsom:~$ sudo gpio read 1
0
```

- Las otras configuraciones de pines son similares; simplemente cambie el número de serie de wPi para que coincida con el número de serie del pin

#### 3.11 LED RGB {#311-rgb-led}

El Sige6 cuenta con una luz de usuario (luz roja) y un indicador de encendido (luz verde).

- Luz roja del usuario 
  Por defecto, es una lámpara de latido, que puede ser controlada por el usuario.

- El indicador de encendido es verde.
  De forma predeterminada, su modo siempre activo significa que el sistema funciona normalmente.

Los usuarios pueden controlarlo mediante comando.

```bash
armsom@armsom:~$ echo 0 | sudo tee /sys/class/leds/armsom:red:user/brightness > /dev/null  # (Close)
armsom@armsom:~$ echo 1 | sudo tee /sys/class/leds/armsom:red:user/brightness > /dev/null  # (Light up)
armsom@armsom:~$ echo heartbeat | sudo tee /sys/class/leds/armsom:red:user/trigger > /dev/null  # (heartbeat light)
```

#### 3.12 RTC {#312-rtc}

- Sige está equipado con un RTC IC LK8563S.
- Primero, use un conector de 2-pin para insertar una batería RTC para alimentar el RTC IC.
- Tenga en cuenta que debemos mantener la batería RTC en el conector RTC y confirmar que se ha creado el dispositivo RTC LK8563S.

```bash
armsom@armsom:~$ sudo dmesg | grep rtc
[    3.247864] axp8191-rtcldo: supplied by regulator-dummy
[    9.306125] [drm] sunxi_de_bind crtc init for de 0 ok
[    9.306154] [drm] sunxi_de_bind crtc init for de 1 ok
[    9.972865] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_enable
[   15.562369] rtc-hym8563 14-0051: no valid clock/calendar values available
[   15.592873] rtc-hym8563 14-0051: registered as rtc0
[   15.623103] rtc-hym8563 14-0051: no valid clock/calendar values available
[   15.642351] rtc-hym8563 14-0051: hctosys: unable to read the hardware clock
[   27.269249] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_disable
[   27.298550] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_enable
[   27.778616] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_enable
[   28.317457] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_disable
[  266.074667] rtc-hym8563 14-0051: no valid clock/calendar values available
[  347.201648] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_disable
```

- Busque rtc0, luego use el siguiente comando para configurar la hora del sistema y sincronizarlo con rtc0.

```bash
//Read the current time from the RTC chip; the first time you read it, there’s no clock
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
[  164.582991][ T2179] rtc-hym8563 14-0051: no valid clock/calendar values available
hwclock: ioctl(RTC_RD_TIME) to /dev/rtc0 to read the time failed: Invalid argument

//Check the system's current time
armsom@armsom:~$ date
Thu Jun 26 01:00:52 UTC 2025

//Set system time
armsom@armsom:~$ sudo date -s "2026-06-16 10:30:00"
Tue Jun 16 10:30:00 UTC 2026

//Write the system's current time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

//Then read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-06-16 10:31:02.465724+00:00
```

- Apague la batería del RTC, espere 10 minutos o más, luego inserte la batería del RTC y comience Sige6 para verificar la hora del RTC.

```bash
//Because the RTC lost power and its data, using the hwclock command can't read the clock.
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
[  164.582991][ T2179] rtc-hym8563 14-0051: no valid clock/calendar values available
hwclock: ioctl(RTC_RD_TIME) to /dev/rtc0 to read the time failed: Invalid argument

//After resyncing the RTC with the system time, check the RTC clock again.
armsom@armsom:~$ date  //Check the current system clock
Thu Jun 26 00:52:28 UTC 2025
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0  # Write
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0  # Read the RTC clock
2025-06-26 00:52:45.272526+00:00
```

#### 3.13 MIPI-CSI {#313-mipi-csi}
La interfaz MIPI-CSI admite 0v13850 [módulo de cámara 1](./armsom-camera-module1) y cámaras imx219
- Conecte el módulo de cámara1 a la interfaz MIPI-CSI1 en la parte posterior de la placa de desarrollo, como se muestra en la imagen:

![armsom-sige6-mipi1](/img/lm/armsom-sige6-mipi1.jpg)

<div className="armsom-image-caption">armsom-sige6-mipi1</div>


- Conecte la cámara IMX219 a la interfaz MIPI-CSI0 en la parte frontal de la placa de desarrollo, como se muestra en la imagen:

![armsom-sige6-mipi0](/img/lm/armsom-sige6-mipi0.jpg)

<div className="armsom-image-caption">armom-sige6-mipi0</div>


##### 3.13.1 Usando el ArmSoM módulo de cámara1 {#3131-using-the-armsom-camera-module1}

Puedes descargar archivos de prueba csi_test_mplane `Cloud drive path:ArmSoM-Sige6 → software → Camera testing program` y envíelo a la placa de desarrollo para su ejecución.

```bash
armsom@armsom:~$ chmod +x csi_test_mplane
armsom@armsom:~$ ./csi_test_mplane 8 0 2112 1568 ./ 5 5
open /dev/video8 fd = 3
resolution got from sensor = 2112*1568 num_planes = 1
VIDIOC_STREAMON ok
file length = 6623232 0 0
file start = 0x7fb7f1f000 (nil) (nil)
file length = 6623232 0 0
file start = 0x7fb78ce000 (nil) (nil)
file length = 6623232 0 0
file start = 0x7fb727d000 (nil) (nil)
file length = 6623232 0 0
file start = 0x7fb6c2c000 (nil) (nil)
VIDIOC_STREAMOFF ok
mode 5 test done at the 0 time!!
time cost 0.339447(s)
```
Después de ejecutar el comando anterior, puede ver que algunos fb8_y5_2112_1568_Los archivos *.bin se han generado en el directorio actual. Podemos usar el software 7yuv para ver las imágenes RAW y seleccionar los parámetros correspondientes como se muestra en la siguiente figura:

![armsom-w3-imx415-camera](/img/lm/armsom-sige6-ov13850-camera.png)

<div className="armsom-image-caption">armom-w3-imx415-cámara</div>

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### 3.13.2 Usando la cámara IMX219 {#3132--using-the-imx219-camera}

Puedes usar [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) o [ArmSoM Camera Module 2](./armsom-camera-module2). Ambos módulos utilizan el sensor Sony IMX219.

El método de prueba es el mismo que el anterior, usando el siguiente comando
```bash
armsom@armsom:~$ ./csi_test_mplane 0 0 1920 1080 ./ 5 5
```
Después de completar las pruebas anteriores, puede verificar los nodos de la cámara.

<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/mpp/vi
*****************************************************
VIN hardware feature list:
mcsi 3, ncsi 2, parser 3, isp 1, vipp 4, dma 6
CSI_VERSION: CSI300_500, ISP_VERSION: ISP602_100
CSI_CLK: 324000000, ISP_CLK: 324000000
*****************************************************
vi0:
imx219 => mipi2 => csi2 => isp0 => vipp0
input => hoff: 0, voff: 0, w: 1920, h: 1080, fmt: RGGB10
output => width: 1920, height: 1080, fmt: RAW10
interface: MIPI, isp_mode: NORMAL, hflip: 0, vflip: 0
prs_in => x: 1920, y: 1080, hb: 2738, hs: 3407
bkuf => cnt: 5 size: 4177920 rest: 5, work_mode: online
frame => cnt: 21, lost_cnt: 0, error_cnt: 0
internal => avg: 33(ms), max: 33(ms), min: 33(ms)
CSI Bandwidth: 0
*****************************************************
vi8:
ov13850_mipi => mipi1 => csi1 => isp0 => vipp8
input => hoff: 0, voff: 0, w: 2112, h: 1568, fmt: BGGR10
output => width: 2112, height: 1568, fmt: RAW10
interface: MIPI, isp_mode: NORMAL, hflip: 0, vflip: 0
prs_in => x: 2112, y: 1568, hb: 3811, hs: 2667
bkuf => cnt: 5 size: 6623232 rest: 4, work_mode: online
frame => cnt: 6, lost_cnt: 0, error_cnt: 0
internal => avg: 33(ms), max: 33(ms), min: 33(ms)
CSI Bandwidth: 0
*****************************************************
```

</details>


#### 3.14 MIPI DSI {#314-mipi-dsi}

J15 en Sige6 expone un enlace DSI0 de carril 4. La hoja de datos A733 V1.01 especifica hasta 1920×1200@60fps sin DSC, o 2000×1200@120fps con DSC (DSC 1.1 solo se admite en DSI0). Los modos disponibles dependen del panel, el controlador y la configuración de sincronización; la especificación HDMI 4K@60Hz no se aplica a este conector.

1. Conecte el cable plano como se muestra en la siguiente imagen.

![Sige6 connected to a 10-inch display](/img/general-tutorial/display-10-hd-sige6.png)

<div className="armsom-image-caption">Sige6 conectado a una pantalla de 10 pulgadas</div>


2. De forma predeterminada, el sistema apaga la pantalla MIPI-DSI. Para encenderlo, debe ir al SDK para abrir el nodo correspondiente en el árbol de dispositivos.

#### 3.15CPU/GPU/NPU/DDR {#315-cpugpunpuddr}

A continuación se detallan los métodos para configurar la CPU, GPU, NPU, DDR, fijación de frecuencia y configuración del modo de rendimiento para ArmSoM-Sige6

##### Frecuencia fija {#fixed-frequency}
###### Cambiar la frecuencia de la CPU {#change-cpu-frequency}
Las CPU ArmSoM-Sige6 constan de CPU 6 A55 + 2 A76, divididas en grupos 3 administrados por separado. Los nodos son:

```bash
armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy0:(Corresponding to 6 A55: CPU0-5)
affected_cpus                  scaling_cur_freq
cpuinfo_cur_freq               scaling_driver
cpuinfo_max_freq               scaling_governor
cpuinfo_min_freq               scaling_max_freq
cpuinfo_transition_latency     scaling_min_freq
related_cpus                   scaling_setspeed
scaling_available_frequencies  stats
scaling_available_governors

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy6:(Corresponding to 2 A76: CPU6-7)
affected_cpus                  scaling_cur_freq
cpuinfo_cur_freq               scaling_driver
cpuinfo_max_freq               scaling_governor
cpuinfo_min_freq               scaling_max_freq
cpuinfo_transition_latency     scaling_min_freq
related_cpus                   scaling_setspeed
scaling_available_frequencies  stats
scaling_available_governors


armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies //Get the current CPU-supported frequency points
416000 780000 1014000 1196000 1404000 1508000 1612000 1716000 1794000 1898000 1950000 2002000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors // Get the CPU running mode
conservative ondemand userspace powersave performance schedutil 
```

El valor predeterminado es el modo de frecuencia automático: schedutil (si desea restaurarlo, simplemente configúrelo en este modo)

###### Establecer frecuencia manual {#set-manual-frequency}
```bash
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq
416000   //Check current frequency
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 1612000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set the frequency to 1612000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq  # Check if it's set up successfully
1612000
#
```
Los otros dos conjuntos de CPU están configurados de manera similar, solo opere los nodos correspondientes.

###### Cambiar la frecuencia de la GPU {#change-gpu-frequency}
###### Ruta del nodo GPU {#gpu-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/1800000.gpu
available_frequencies  max_freq               subsystem
available_governors    min_freq               target_freq
cur_freq               name                   timer
device                 polling_interval       trans_stat
governor               power                  uevent
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/available_frequencies // Get GPU-supported frequency bands
400000000 600000000 800000000 1008000000  
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/available_governors // Get the GPU running mode
sunxi_actmon userspace performance simple_ondemand
```
El valor predeterminado es el modo de conversión automática de frecuencia: simple_ondemand (para restaurarlo, simplemente configúrelo en este modo).

###### Establecer frecuencia manual {#set-manual-frequency-1}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/cur_freq //Check current frequency
400000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/1800000.gpu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/1800000.gpu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/cur_freq  // Check if it's set up successfully
600000000
```
  **<font color='red'>Nota: Al configurar la frecuencia de la GPU, debes seguir haciendo clic o deslizando la pantalla táctil (para actualizar la GPU)</font>**

###### Cambiar frecuencia DDR {#change-ddr-frequency}
###### Ruta del nodo DDR {#ddr-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/a020000.dmcfreq/
available_frequencies  max_freq               target_freq
available_governors    min_freq               trans_stat
cur_freq               name                   uevent
device                 power
governor               subsystem
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/available_frequencies // Get DDR-supported frequency points
400000000 800000000 1200000000 2400000000
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/available_governors // Get the DDR operating mode
sunxi_actmon userspace performance simple_ondemand
```
El valor predeterminado es el modo de frecuencia automático: rendimiento (si desea restaurarlo, simplemente configúrelo en este modo)

###### Establecer frecuencia manual  {#set-manual-frequency-2}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/cur_freq // Check current frequency
2400000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/a020000.dmcfreq/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 1200000000 | sudo tee /sys/class/devfreq/a020000.dmcfreq/userspace/set_freq > /dev/null  # Set the frequency to 1200000000
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/cur_freq   // Check if the setup was successful
1200000000
```

###### Cambiar frecuencia NPU {#change-npu-frequency}
###### Ruta del nodo de NPU {#npus-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/3600000.npu/
available_frequencies  max_freq               target_freq
available_governors    min_freq               trans_stat
cur_freq               name                   uevent
device                 power
governor               subsystem
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/available_frequencies     // Get the frequency bands supported by the NPU
492000000 852000000 1008000000
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/available_governors // Get the mode in which the NPU is running
sunxi_actmon userspace performance simple_ondemand
```
El valor predeterminado es el modo de frecuencia automático: rendimiento (si desea restaurarlo, simplemente configúrelo en este modo).

###### Establecer frecuencia manual  {#set-manual-frequency-3}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/cur_freq //Check current NPU frequency
1008000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/3600000.npu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ sudo mount -t debugfs none /sys/kernel/debug
armsom@armsom:~$ echo 852000000 | sudo tee /sys/kernel/debug/viplite/clk_freq > /dev/null  # Set the frequency to 852000000
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/cur_freq  // Check if the setup was successful
852000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load  # Check the NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

##### Modo de rendimiento {#performance-mode}

```bash
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy0/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/1800000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/a020000.dmcfreq/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/3600000.npu/governor > /dev/null
```

<span id="doc-section-6" className="armsom-section-anchor" />

## Certificado de producto {#product-certificate}

### CE/FCC/RoHS {#ce--fcc--rohs}

## Declaración de suministro {#supply-statement}

El ArmSoM-Sige6 se producirá al menos hasta el 2036 de enero.

## Comprar muestras  {#purchase-samples}
ArmSoM tienda online: 
ArmSoM Tienda online Aliexpress: 

ArmSoM Tienda Taobao: https://item.taobao.com/item.htm?id=1091107450553

OEM y ODM, póngase en contacto con: sales@armsom.org

## ¿Qué dicen los demás sobre el Sige6? {#what-do-others-say-about-the-sige6}


## Notas {#notes}

:::caution
precaución [Protección electrostática]
1. Antes de manipular el dispositivo, asegúrese de usar una muñequera antiestática o tome medidas de descarga electrostática para evitar daños a la placa de desarrollo.
2. El montaje debe realizarse en un entorno electrostático seguro, evitando operaciones en condiciones secas y de baja humedad.
3. Cuando no esté en uso, guarde el dispositivo en una bolsa antiestática y manténgalo en un ambiente con temperatura controlada y baja humedad para evitar la acumulación de electricidad estática.
4. Al manipular el dispositivo, evite fricciones o colisiones para evitar la generación de electricidad estática que podría causar daños.
5. Al sostener el dispositivo, trate de evitar el contacto directo con los chips de la placa base para evitar daños por estática.
6. No enchufe ni desenchufe cables u otros dispositivos mientras el dispositivo esté en funcionamiento para evitar daños por sobretensiones eléctricas.
7. Al conectar o desconectar las interfaces de expansión GPIO/MIPI, asegúrese de apagar la alimentación y desconectar el cable de alimentación para evitar daños causados por la corriente eléctrica.

:::

:::danger [Gestión del calor]

Sin medidas de enfriamiento efectivas, la temperatura de la superficie del chip principal puede exceder los 60 grados. Al manipular el dispositivo, evite el contacto directo con el SoC y los inductores de potencia circundantes para evitar quemaduras. Asegúrese de que el ambiente esté bien ventilado durante el funcionamiento para evitar la acumulación de calor localizada, que podría provocar un sobrecalentamiento. Además, no coloque el dispositivo bajo la luz solar directa. Ver el [Sige6 variante del ArmSoM Kit de enfriamiento activo](./sige-active-cooling-kit#sige6) para hacer coincidir los puntos de montaje, fotografías y guía de instalación.

:::
