---
title: "ArmSoM Sige7 | RK3588 Documentação do computador de placa única"
description: "ArmSoM Sige7 é um computador de placa única RK3588 para IA de borda, 8K multimídia e desenvolvimento embarcado de alta velocidade, com uma CPU de 8-core, desempenho de NPU de até 6 TOPS, 2.5GbE duplo e PCIe expansão."
keywords: [ArmSoM Sige7, RK3588 SBC, edge AI computer, 8K multimedia, dual 2.5GbE, PCIe]
sidebar_label: "Sige7"
sidebar_position: 2
slug: /armsom-sige7
image: /img/sige/sige7-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';


import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige7" className="armsom-section-anchor" />

<ProductIntro model="sige7" title="Introdução do produto: Sige7" />

Vamos conhecer Sige7 em 5 minutos.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Visão geral {#overview}

O ArmSoM-Sige7 é alimentado pelo mais recente carro-chefe do Rockchip, RK3588, processador octa-core 64-bit, com uma frequência máxima de 2.4GHz, um 6 TOPS NPU e até 32GB de RAM. 

![ArmSoM-sige7](/img/sige/sige7-bananer.png)

<div className="armsom-image-caption">ArmSoM-sige7</div>


:::tip
 Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) SBC com IA;
- [ArmSoM-AIM7](./armsom-aim7) AIM7 placa principal, [ArmSoM-AIM-IO](./armsom-aim7#aim-io)  Placa IO do AIM Companion;
- [ArmSoM-LM7](./armsom-lm7) Placa principal LGA, [ArmSoM-W3](./armsom-w3) Kit de fabricante de placa principal LGA;

Com o poderoso ecossistema e a variedade de módulos de extensão, o ArmSoM pode ajudar os usuários a passar facilmente das ideias ao protótipo e à produção em massa, tornando-o uma plataforma criativa ideal para criadores, sonhadores e amadores.

:::

Sige 7 é aplicado para várias aplicações, como PCs ARM, computação de ponta, servidores em nuvem, IA, computação em nuvem, realidade virtual/aumentada, blockchain, NVRs inteligentes e muito mais.
 

### Parâmetro chave {#key-parameter}

- **SoC**: Rockchip RK3588
- **CPU**: 4x Cortex-A76 @ 2.4GHz + 4x Cortex-A55 @ 1.8GHz, 8nm
- **GPU**: ARM Mali-G610 MP4 
- **NPU**: Até 6 TOPS (INT8), suporta computação mista INT4/INT8/INT16
- **VPU/codec**:
  - **Decodificação de hardware**: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **Codificação de hardware**: 8K@30fps H.265 / H.264
- **RAM**: 8GB/16GB/32GB (máx. 32GB) 64bit LPDDR4/LPDDR4x
- **Armazenamento**: 64GB/128GB eMMC
- **WIFI/BT**: IEEE 802.11a/b/g/n/ac/ax WIFI6 e BT5 [AP6275P](https://www.ampak.com.tw/tw/product/WiFi-Bluetooth/Stamp-Type-2T2R/AP6275P)
- **Tensão operacional**: Ampla tensão de entrada, 5V a 23V (±5% de tolerância)
- **Temperatura operacional**: 0°C ~ 80°C  
- **OS**: 
  - **Oficial**: Android 12.0, Debian 11, Buildroot
  - **3terceira festa**: Armbian, Ubuntu 22.04, Ubuntu 24.04, Arch Linux, openSUSE
- **PCB**: camada 12
- **Peso**: 46.6g
- **Tamanho**: 92mm × 62mm x 14.6mm

<span id="doc-section-2" className="armsom-section-anchor" />

## Primeiros passos {#getting-started}

<a href="#sige-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>Sige7 Manual do usuário</h2>
            <p>Como começar a usar seu Sige</p>
        </div>
    </div>
</a>





<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Hardware {#hardware}

### Interface de Hardware {#hardware-interface}

![ArmSoM-Sige7 front & back](/img/sige/armsom-sige7-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige7 frente &amp; atrás</div>

![ArmSoM-sige7-Metal-shell](/img/sige/sige7-Metal-shell.jpeg)

<div className="armsom-image-caption">ArmSoM-sige7-Concha metálica</div>


:::tip

Existem duas portas Tipo C idênticas em Sige7, mas apenas a porta Tipo C (somente PD) é para entrada de energia.

:::
 
### Especificações de hardware {#hardware-spec}
<details>
    <summary>
        Sige7 Especificações de hardware
    </summary>
    <table>
    <thead>
        <tr>
            <th>Categoria</th>
            <th>Parâmetros Funcionais</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>SOC</th>
            <th><li>RockChip RK3588</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588 Quad-Core Cortex-A76@ 2.4GHz+Quad-CoreCortex-A55@ 1.8GHz，8nm processo</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>GPU Mali-G610 MP4 (4x256KB cache L2)</li><li>Suporta OpenGL ES3.2/OpenCL2.2/Vulkan1.1</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8(3 Núcleo NPU)</li><li>Suporta computação mista INT4/INT8/INT16</li><li>Suporta estruturas como TensorFlow, MXNet, PyTorch, Caffe, Tflite, Onnx NN, Android NN, etc.</li></th>
        </tr>
         <tr>
            <th>VPU/codec</th>
            <th><li>Decodificação de hardware: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1 e 1080P@60fps MPEG-2/-1/VC-1/VP8</li><li>Codificação de hardware: 8K@30fps H.265 / H.264</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>ISP 48MP integrado com HDR&3DNR</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>8GB/16GB/32GB（máx. 32GB ）64bit LPDDR4/LPDDR4x</li></th>
        </tr>
        <tr >
            <th>Flash</th>
            <th><li>32GB/64GB/128GB eMMC</li><li>Suporta expansão de cartão MicroSD</li><li>M.2 Soquete M-KEY:PCIe3.0 NVMe SSD</li></th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>1x M.2 Tecla M (PCIe 3.0 4-pistas). Suporte SSD expansível para cartões SSD 2280/2260/2242/2230 M.2 </li></th>
        </tr>
        <tr>
            <th>Rede</th>
            <th><li>2x 2.5G Ethernet</li><li>IEEE integrado 802.11a/b/g/n/ac/ax WIFI6 e BT5 (AP6275P)</li></th>
        </tr>
        <tr>
            <th>Saída de vídeo</th>
            <th><li>1x HDMI 2.1, suporta 8K@60fps</li><li>1x MIPI DSI até 4K@60fps</li><li>1x DP 1.4 até 8K@30fps</li></th>
        </tr>
        <tr>
            <th>Entrada de vídeo</th>
            <th><li>2x 4-lane MIPI CSI, até 2.5Gbps por pista</li></th>
        </tr>
        <tr>
            <th>Áudio</th>
            <th><li>1x HDMI saída de áudio</li><li>1x saída de áudio HP</li><li>1x USB Tipo-C 3.0 (DP1.4) saída de áudio</li></th>
        </tr>
        <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (USB 3.1 Geração 1), até 5Gbps</li><li>1x USB Tipo-C 3.0（DP1.4/OTG）</li><li>1x USB 2.0 High（480Mbps）/Full（12Mbps）/Low-Speed（1.5Mbps） modos </li></th>
        </tr>
        <tr>
            <th>40-PIN</th>
            <th><li>Totalmente compatível com o cabeçalho Raspberry Pi 40-PIN para conectar vários módulos adicionais </li><li>Suporta UART/SPI/I2C/I2S/PWM/ADC/5V Potência/3.3V Potência</li></th>
        </tr>
        <tr>
            <th>Outro</th>
            <th><li>1x 5V interface do ventilador</li><li>1x conector de bateria para chip RTC de baixa potência HYM8563TS </li><li>2x LEDs - LED verde pisca na inicialização do sistema, LED vermelho controlável pelo usuário</li></th>
        </tr>
        <tr>
            <th>Entrada de energia</th>
            <th><li>Ampla faixa de tensão de entrada 5V-23V: Suporta USB Tipo-C PD 2.0, 9V/2A, 12V/2A, 15V/2A, 20V/2A</li></th>
        </tr>
        <tr>
            <th>Botões</th>
            <th><li>1x botão PWRON para dormir/despertar</li><li>1x Botão Redefinir para reinicialização</li><li>1x Botão Maskrom para modo burn-in de máscara</li></th>
        </tr>
        <tr>
            <th>Suporte de sistema operacional</th>
            <th><li>Oficial: ：Android 12.0，Debian11，Buildroot</li><li>3Terceiro:Armbian，Ubuntu 20.04，Ubuntu22.04，Kylin OS</li></th>
        </tr>
        <tr>
            <th>Dimensões</th>
            <th><li>92 mm x 62mm</li></th>
        </tr>
        <tr>
            <th>Temperatura operacional</th>
            <th><li>0℃ ~ 80℃</li></th>
        </tr>
    </tbody>
</table>
</details>

<details>
    <summary>
       Comparação de especificações para Sige7/5/3/1
    </summary>

|        | Sige7  | Sige5 | Sige3 |Sige1 |
| --------- | ----- | --- |--- | --- | 
| Processo SoC | 8nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz e Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz e Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 @2GHz | Rockchip RK3528 <br/> Cortex-A53 x4 @2GHz | 
| GPU | ARM Mali-G610 MP4  | GPU ARM Mali G52 MC3 | Armar Mali‑G52‑2EE | GPU ARM Mali-450 |
| NPU | 6TOPS@INT8(3 Núcleo NPU)  | 6TOPS@INT8(2 Núcleo NPU) | 1TOP@INT8 | - |
| RAM | 4GB/8GB/16GB/32GB 64 bits LPDDR4x | 4/8/16GB 32 bits LPDDR4x | 2/4GB 32 bits LPDDR4x |  2/4GB 32 bits LPDDR4x|
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| Cartão TF | Slot Molex, versão de especificação 2.x/3.x/4.x(SDSC/SDHC/SDXC)| Sim| Sim |   Sim|
| Saída | 1x HDMI 2.1, suporta 8K@60fps <br/> 1x MIPI DSI até 4K@60fps <br/> 1x DP 1.4 até 8K@30fps | 1x HDMI 2.1, suporta 4K@120fps <br/> 1x MIPI DSI, até 2K@60fps <br/>  1x DP1.4, até 4K@120fps | 1x MIPI DSI até 2K@60fps <br/> 1x HDMI OUT2.0, suporta 4K@60fps |  1x HDMI OUT2.0b, suporta 4K@60fps|
| Decodificador |  8K@60fpsH.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fpsAV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 e AVS2 etc. até 8K@30fps or4K@120fps| 4KP60 H.265/H.264/VP9  |  H.265, H.264, AVS2 4K@60fps|
| Codificador | 8K@30fps H.265 / H.264| H.264 e H.265 até 4K@60fps| 1080P60 H.264/H.265 | H.264 e H.265 até to1080@60fps|
| Wi-Fi | Módulo Wi-Fi 6 AP6275P <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO com RSDB | Módulo Wi-Fi SYN43752 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO com RSDB |   Módulo Wi-Fi SYN43752 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO com RSDBs | Módulo Wi-Fi SYN43752 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO com RSDBs|
| PCIE | PCIe 3.0 4-pistas <br/> M.2 Chave M 2280 NVMe SSD compatível | PCIe 2.1 1-pistas <br/> M.2 Chave M 2280 NVMe SSD compatível | PCIe 3.0 2-pistas <br/> M.2 Chave M 2280 NVMe SSD compatível |  - |
| Ethernet | 2x 2.5G Ethernet |   2x Gigabit Ethernet| Ethernet Gigabit e Ethernet 2.5G| Ethernet Gigabit e Ethernet 2.5G|
| USB Anfitrião | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C | 1x USB-C Conector de alimentação e 1x USB Tipo-C 3.0（DP1.4/OTG） | 1x USB-C Conector de alimentação e 1x USB Tipo-C 3.0（DP1.4/OTG）| 1x USB-C Conector de alimentação e 1x USB3.0 OTG |  1x USB-C Conector de alimentação e 1x USB2.0 OTG|
| MIPI CSI/DSI | 2x 4-pista MIPI CSI <br/> 1x 4-pista MIPI DSI | 2x 4-pista MIPI CSI <br/> 1x 4-pista MIPI DSI | 1x 4-pista MIPI CSI <br/> 1x 4-pista MIPI DSI  |   -|
| 40-PIN Cabeçalho| sim | sim | sim | sim |
| LEDs | 2x LEDs | 2x LEDs |2x LEDs |  2x LEDs|
|Dimensões da placa| 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

### RK3588 Diagrama de blocos {#rk3588-block-diagram}

<details>
    <summary>
        RK3588 Diagrama de blocos
    </summary>
    <img
  src="/img/sige/rk3588.png"
  alt="rk3588 block diagram"
  className="session-details-live-video"/>
</details>

### Definições de pinos de hardware {#hardware-pin-definitions}

<details>
    <summary>
        40-cabeçalho PIN
    </summary>
   
<div className='gpio_style'>

| número GPIO |  Função |   Fixar    |  Fixar     |  Função  | número GPIO |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
|             |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |             |
|     139     | I2S1_SDO2_M0 / I2C7_SDA_M3 / UART8_CTSN_M0 / PWM15_IR_M1 / CAN1_TX_M1 / GPIO4_B3 /| <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |           |             |
|     138     | I2S1_SDO1_M0 / I2C7_SCL_M3 / UART8_RTSN_M0 /  PWM14_M1   / CAN1_RX_M1 / GPIO4_B2  |  <div className='green'>5</div>  | <div className='black'>6</div>  |    GND    |           |             |
|     115     | SPI1_CS1_M1 / I2C8_SDA_M4 / UART7_CTSN_M1 / PWM15_IR_M0 / GPIO3_C3  |  <div className='green'>7</div>  | <div className='green'>8</div>  |  GPIO0_B5 / <div className='orange-txt'>UART2_TX_M0</div> / I2C1_SCL_M0 / I2S1_MCLK_M1  / JTAG_TCK_M2|     13      |
|             |   GND    |  <div className='black'>9</div>  | <div className='green'>10</div> |  GPIO0_B6  / <div className='orange-txt'>UART2_RX_M0</div> / I2C1_SDA_M0 / I2S1_SCLK_M1 /  JTAG_TMS_M2  |     14      |
|     113     |  SPI1_CLK_M1 / UART7_RX_M1 / GPIO3_C1  | <div className='green'>11</div>  | <div className='green'>12</div> |  GPIO3_B5  / CAN1_RX_M0 / PWM12_M0  /UART3_TX_M1 / I2S2_SCLK_M1 |     109     |
| 112 |  SPI1_MISO_M1 / I2C3_SDA_M1 / UART7_TX_M1 / GPIO3_C0  | <div className='green'>13</div>  | <div className='black'>14</div> |    GND     |             |
| 111 |   SPI1_MOSI_M1 / I2C3_SCL_M1 / GPIO3_B7   | <div className='green'>15</div>  | <div className='green'>16</div> |  GPIO3_A4 / SPI4_CS1_M1 / I2S3_SDI / UART8_RTSN_M1  |     100     |
|             |   +3.3V   | <div className='red'>17</div> | <div className='green'>18</div> |  GPIO4_C4 / PWM5_M2 / SPI3_MISO_M0 |    148     |
|     42      | SPI0_MOSI_M2 / UART4_RX_M2 / GPIO1_B2  | <div className='green'>19</div>  | <div className='black'>20</div> |    GND     |             |
|     41      | SPI0_MISO_M2 / GPIO1_B1  | <div className='green'>21</div>  | <div className='green'>22</div> | SARADC_IN4          |             |
|     43      | SPI0_CLK_M2 / UART4_TX_M2 / GPIO1_B3  | <div className='green'>23</div>  | <div className='green'>24</div> |  GPIO1_B4 / UART7_RX_M2  /SPI0_CS0_M2 |     44      |
|             |   GND    | <div className='black'>25</div>  | <div className='green'>26</div> |  GPIO1_B5  / UART7_TX_M2 / SPI0_CS1_M2 |     45      |
|     150     | SPI3_CLK_M0 / I2C0_SDA_M1 / PWM7_IR_M3 / GPIO4_C6  |  <div className='green'>27</div>  | <div className='green'>28</div>  |  GPIO4_C5 / PWM6_M2 / I2C0_SCL_M1 |     149     | 
|     63      | UART1_CTSN_M1 / PWM15_IR_M3 / GPIO1_D7  | <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |  |             |
|     47      | SPDIF_TX_M0 / UART1_RX_M1 / PWM13_M2 / GPIO1_B7  | <div className='green'>31</div>  | <div className='green'>32</div> |  GPIO3_C2 / PWM14_M0 / UART7_RTSN_M1 / I2C8_SCL_M4 / SPI1_CS0_M1  |    114     |
|     103     | PWM8_M0 / GPIO3_A7  | <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |             |
|     110     | I2S2_LRCK_M1 / UART3_RX_M1 / PWM13_M0 / CAN1_TX_M0 / GPIO3_B6  | <div className='green'>35</div>  | <div className='green'>36</div> |  GPIO3_B1 / PWM2_M1 / UART2_TX_M2 |     105     |
|      0      | REFCLK_OUT / GPIO0_A0	    | <div className='green'>37</div>  | <div className='green'>38</div> |  GPIO3_B2 /PWM3_IR_M1 / UART2_RX_M2 / I2S2_SDI_M1   |     106     |
|             |   GND    | <div className='black'>39</div>  | <div className='green'>40</div> |  GPIO3_B3 /  UART2_RTSN / I2S2_SDO_M1   |     107     |

</div>
</details>

<details>
    <summary>
        MIPI CSI0
    </summary>
    
0.5mm Conector FPC (J12)

| Fixar       | Nome do sinal                | Descrição                                                                 |
|-----------|---------------------------|-----------------------------------------------------------------------------|
| 1,4,7,10,13,16 | PGND/SGND          | **Aviões Terrestres**<br/>- PGND: Power Ground (caminho de retorno de alta corrente)<br/>- SGND: Sinal de terra (referência de baixo ruído) |
| 2         | MIPI_CSI0_RX_D3N           | **MIPI CSI-2 Canal de recepção 3**<br/>- Entrada negativa diferencial (terminação 100Ω ±10%) |
| 3         | MIPI_CSI0_RX_D3P           | **MIPI CSI-2 Canal de recepção 3**<br/>- Entrada positiva diferencial          |
| 5         | MIPI_CSI0_RX_D2N           | **MIPI CSI-2 Canal de recepção 2**<br/>- Entrada negativa diferencial          |
| 6         | MIPI_CSI0_RX_D2P           | **MIPI CSI-2 Canal de recepção 2**<br/>- Entrada positiva diferencial          |
| 8         | MIPI_CSI0_RX_CLK1N         | **Canal de relógio secundário**<br/>- Diferencial negativo (até 1.5GHz)      |
| 9         | MIPI_CSI0_RX_CLK1P         | **Canal de relógio secundário**<br/>- Diferencial positivo                     |
| 11        | MIPI_CSI0_RX_D1N           | **MIPI CSI-2 Canal de recepção 1**<br/>- Entrada negativa diferencial          |
| 12        | MIPI_CSI0_RX_D1P           | **MIPI CSI-2 Canal de recepção 1**<br/>- Entrada positiva diferencial         |
| 14        | MIPI_CSI0_RX_D0N           | **MIPI CSI-2 Canal de recepção 0**<br/>- Entrada negativa diferencial          |
| 15        | MIPI_CSI0_RX_D0P           | **MIPI CSI-2 Canal de recepção 0**<br/>- Entrada positiva diferencial          |
| 17        | MIPI_CSI0_RX_CLK0N         | **Canal de relógio primário**<br/>- Diferencial negativo                       |
| 18        | MIPI_CSI0_RX_CLK0P         | **Canal de relógio primário**<br/>- Diferencial positivo                       |
| 19        | MIPI_VSYNC                 | **Sinal de sincronização vertical**<br/>- 1.8V Nível LVCMOS                            |
| 20        | MIPI_CAM3_CLKOUT           | **Entrada do relógio do sensor**<br/>- 1.8V ±5%                                      |
| 21        | MIPI_HSYNC                 | **Sinal de sincronização horizontal**<br/>- 1.8V Nível LVCMOS                          |
| 22        | MIPI_CAM1_CLKOUT           | **Entrada do relógio do sensor**<br/>- 1.8V ±5%                                      |
| 23        | MIPI_CSI0_PDN0_H(GPIO1_B0) | **Controle de desligamento**<br/>- 1.8V GPIO, ativo alto                          |
| 24        | I2C3_SCL_M0_MIPI           | **Linha do Relógio I²C**<br/>- 1.8V saída de dreno aberto                             |
| 25        | I2C3_SDA_M0_MIPI           | **Linha de dados I²C**<br/>- 1.8V saída de dreno aberto                              |
| 26        | MIPI_CSI0_PDN1_H(GPIO1_A7) | **Controle de desligamento secundário**<br/>- 1.8V GPIO, ativo alto               |
| 27        | CM_RST_L(GPIO4_A0)         | **Redefinição do módulo da câmera**<br/>- 3.3V Nível LVCMOS<br/>- Ativo baixo            |
| 28,29     | VCC_RX                     | **3.3V Trilho de força**<br/>- Saída, tolerância de ±5%                            |
| 30,31     | VCC_5V0                    | **5.0V Trilho de força**<br/>- Saída, tolerância de ±5%      
</details>

<details>
    <summary>
        MIPI CSI1
    </summary>
0.5mm Conector FPC (J25)

|Fixar |   MIPI-CSI |   Descrição   |
|:--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16 |  GND  |   Aterramento de energia e aterramento de sinal |
|2     | MIPI_CSI1_RX_D3N   |     MIPI RX Lane3 iuput N |
|3     | MIPI_CSI1_RX_D3P   |   MIPI RX Lane3 iuput P |
|5     | MIPI_CSI1_RX_D2N |   MIPI RX Lane2 iuput N |
|6     | MIPI_CSI1_RX_D2P|   MIPI RX Lane2 iuput P |
|8     | MIPI_CSI1_RX_CLK1N|   MIPI Relógio RX iuput N |
|9     | MIPI_CSI1_RX_CLK1P |   MIPI Relógio RX iuput P |
|11    | MIPI_CSI1_RX_D1N |   MIPI RX Lane1 iuput N |
|12    | MIPI_CSI1_RX_D1P |   MIPI RX Lane1 iuput P |
|14    | MIPI_CSI1_RX_D0N|    MIPI RX Lane0 iuput N |
|15    | MIPI_CSI1_RX_D0P |    MIPI RX Lane0 iuput P |
|17    | MIPI_CSI1_RX_CLK0N|   MIPI Relógio RX iuput N |
|18    | MIPI_CSI1_RX_CLK0P|  MIPI Relógio RX iuput P |
|19    | MIPI_VSYNC        |    |
|20    | MIPI_CAM3_CLKOUT / GPIO1_B7 |    1.8V, saída CLock para Sensor / GPIO |
|21    | MIPI_HSYNC        |    |
|22    | MIPI_CAM0_CLKOUT |   1.8V, saída CLock para Sensor |
|23    | MIPI_CSI1_PDN0_H(GPIO1_B0) |    1.8V, GPIO |
|24    | I2C3_SCL_M0_MIPI |   1.8V, I2C Relógio, puxado para 1.8V com 2.2K em Sige7 |
|25    | I2C3_SDA_M0_MIPI |  1.8V, I2C Relógio, puxado para 1.8V com 2.2K em Sige7 |
|26    | MIPI_CSI0_PDN1_H(GPIO1_A7)|  1.8V, GPIO |
|27    | CM2_RST_L(GPIO4_A0)|   3.3V, GPIO |
|28,29 | VCC_RX|   3.3V Saída de energia |
|30,31 | VCC_5V0|   5V Saída de energia |
</details>

<details>
    <summary>
        MIPI DSI
    </summary>

0.5mm Conector FPC (J23)

|Fixar |   MIPI-DSI  |   Descrição     |
 :--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16,27,33,34      | GND                |   Aterramento de energia e sinal | 
|2                            | MIPI_DPHY1_TX_D0N  |  MIPI1 TX Lane0 saída N | 
|3                            | MIPI_DPHY1_TX_D0P      |   MIPI1 TX Lane0 saída P |
|5                            | MIPI_DPHY1_TX_D1N        |    MIPI1 TX Lane1 saída N |
|6                            | MIPI_DPHY1_TX_D1P         |   MIPI1 TX Lane1 saída P | 
|8                            | MIPI_DPHY1_TX_CLKN   |   Saída MIPI1 TX Clock N | 
|9                            | MIPI_DPHY1_TX_CLKP           |    Saída MIPI1 TX Clock P |
|11                           | MIPI_DPHY1_TX_D2N                |   MIPI1 TX Lane2 saída N |
|12                           | MIPI_DPHY1_TX_D2P                |   MIPI1 TX Lane2 saída P |
|14                           | MIPI_DPHY1_TX_D3N |   MIPI1 TX Lane3 saída N | 
|15                           | MIPI_DPHY1_TX_D3P |   MIPI1 TX Lane3 saída P | 
|17                           | LCD_PWM (PWM2_M2/GPIO4_C2) |   1.8V, GPIO/PWM |
|18,19                        | VCC3V3_LCD |   3.3V Saída de energia | 
|20                           | LCD_RESET (GPIO2_C1) |   1.8V, GPIO |
|21                           | /NC |   Sem conexão | 
|22                           | LCD_BL_EN (GPIO3_A1) |   3.3V, GPIO |
|23                           | I2C6_SCL_M0 |  1.8V, I2C Relógio, puxado para 1.8V com 2.2K em Sige7 |
|24                           | I2C6_SDA_M0 |  1.8V, I2C Dados, puxados até 1.8V com 2.2K em Sige7 |
|25                           | TP_INT (GPIO0_D3) |    1.8V, GPIO |
|26                           | TP_RST (GPIO0_C6)|   1.8V, GPIO |
|28,29                        | VCC5V0_LCD |  5V Saída de energia |
|31,32                        | VCC_1V8 |  1.8V Saída de energia |
</details>
<details>
    <summary>
        FAN
    </summary>

0.8mm conector (CN32)

|Fixar |Tarefa |   Descrição |
 :--------: | :---------: | :--------: | 
|1    | VCC_5V0 | 5V Saída de energia |
|2    | GND | GND |
|3 | Retorno comutado por VENTILADOR | Retorno do lado inferior comutado PWM, não uma saída lógica independente PWM |
</details>
<details>
    <summary>
        HPOUT
    </summary>

0.8mm conector (CN2)

|Fixar        | Tarefa  | Descrição|
 :--------: | :---------: | :--------: | 
|1          | AOR         | canal certo      |
|2          | AOL         | canal esquerdo      |
|3          | GND         | GND          |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mm conector (J2)

|Fixar        | Tarefa  | Descrição|
 :--------: | :---------: | :--------: | 
|1          | +         | Pólo positivo      |
|2          | -         | Pólo negativo    |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Recursos {#resources}

### sistema de braço pronto {#arm-systemready}

GitHub: [Sistema pronto](https://github.com/ArmSoM/SystemReady) 

### Código Fonte {#source-code}

<div class="cards">
<a href="https://github.com/ArmSoM/manifests" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>ArmSom-bsp </h2>
            <p>Construindo um Sistema Linux</p>
        </div>
    </div>
</a>
<a href="https://github.com/armbian/build" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Armbian </h2>
            <p>Armbian Linux estrutura de construção</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>Sige7 núcleo</h2>
            <p>Melhorado Rockchip Linux</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige7uboot</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-sige7.dts" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige7 linux principal</h2>
            <p>torvalds linux</p>
        </div>
    </div>
</a>

<a href="/pt/advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📕</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>Modelos de IA para Rockchip chips</p>
        </div>
    </div>
</a>
</div>

### Imagem Oficial {#official-image}

ArmSoM fornece as seguintes imagens oficiais do sistema. Selecione a pasta do produto e a versão da imagem correspondentes no drive compartilhado. [Como fazer flash de imagem](/getting-start/flash-img)📤

#### Baixar {#download}

Os seguintes sistemas foram testados e verificados pelo oficial ArmSoM:

Endereço do disco de rede: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Link do Google Drive</span>
</a>

| logotipo  | Descrição  | Baixar|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para Sige7:** <br/>Debian 12 (Bookworm) imagens do sistema. Abra a pasta do produto correspondente na unidade compartilhada; as versões disponíveis e variantes de desktop estão listadas lá. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android12 para Sige7:** <br/>Android é um sistema operacional de código aberto baseado no kernel Linux, usado principalmente para dispositivos móveis, tablets e smartwatches, entre outros dispositivos inteligentes. |[Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS para Sige7:** <br/>Ubuntu 22.04 Imagens do sistema LTS (Jammy Jellyfish). Selecione a imagem correspondente na pasta do produto no drive compartilhado. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Sistema de Terceiros   {#third-party-system}

| logotipo  | Descrição  | Baixar|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian para Sige7(bpi-m7) :** <br/>  Armbian é uma estrutura de construção de computação que permite aos usuários criar imagens prontas para uso com kernels funcionais em configurações variáveis de espaço de usuário para vários computadores de placa única. Ele fornece várias imagens pré-construídas para algumas placas suportadas. Geralmente são com sabor Debian ou Ubuntu. | [armiano](https://armbian.com/boards/armsom-sige7)     |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **ubuntu-rockchip para Sige7:** <br/> Este projeto visa fornecer uma experiência Ubuntu padrão para dispositivos Rockchip RK3588. Comece hoje mesmo com uma imagem de servidor ou desktop Ubuntu para um ambiente familiar. | [ubuntu-rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
|Arco Linux | **Arch Linux Instalador por kwankiu:** <br/>Arch Linux é uma distribuição desenvolvida de forma independente com o propósito geral de GNU/Linux que se esforça para fornecer as versões estáveis mais recentes da maioria dos softwares, seguindo um modelo de lançamento contínuo. A instalação padrão é um sistema básico mínimo, configurado pelo usuário para adicionar apenas o que for necessário propositalmente. |Basta atualizar a imagem e seguir as instruções solicitadas pelo instalador.<br/>NOTA: Este instalador requer uma conexão com a Internet. (Os drivers Ethernet podem demorar algum tempo para carregar e o instalador tentará novamente várias vezes, isso é normal.) [baixar](https://github.com/kwankiu/archlinux-installer/releases) |
| ![openSUSE](https://static.opensuse.org/favicon.svg) | **openSUSE:** <br/>Uma escolha sofisticada para usuários de desktop, desenvolvedores e administradores de sistema. | [baixar](https://download.opensuse.org/ports/aarch64/tumbleweed/appliances/) |
|[lede](https://github.com/coolsnowwolf/lede) | **lede para Sige7 :** <br/>lede é um sistema Linux embarcado altamente modular e automatizado com componentes de rede poderosos e escalabilidade. |[Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |
| [LibreELEC](https://github.com/coolsnowwolf/lede) | **LibreELEC.tv para Sige7:** <br/>LibreELEC é uma distribuição minimalista de 'sistema operacional suficiente' Linux para executar o Kodi. | [LibreELEC.tv](https://github.com/ShigeakiAsai/LibreELEC.tv/releases)  |

### Recursos de hardware  {#hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Link do Google Drive</span>
</a>
<br/>

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>Sige7SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Sige7 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>Sige7SMD</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📑</i>
        </div>
        <div class="content">
            <h2>Ficha técnica</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>💡</i>
        </div>
        <div class="content">
            <h2>Caso 3D</h2>
        </div>
    </div>
</a>
</div>
<br/>


:::tip
 Histórico de alterações de versão
V1.1 
* VOL_IC: Pino da peça de troca U27/U7/U6301;
* USB：U15 de TypeC1 muda para TypeC0; CN31 de um USB3. 0 mude para USB2. 0;
* 40PIN：adicionar UARTProteção; J 2&CN2&CN32 mudam para WF0. 8;
* CAM：DEL R6352, CSI _1 I2C3 mude para I2C4；
* Módulo WIFI: AP6275S muda para AP6275P;

:::

<!-- SIGE_MANUAL_START -->
<span id="sige-manual" />

:::note

O manual completo da família Sige está incluído abaixo. As interfaces variam de acordo com o modelo; use as especificações de hardware nesta página para selecionar as seções aplicáveis. As etiquetas e exemplos do modelo original são mantidos.

:::

<span id="product-manual" className="armsom-section-anchor" />

## Sige7 Manual do usuário {#sige-manual-sige-family-user-manual}

O manual do usuário Sige ajuda os usuários a entender o uso básico dos produtos Sige e os preparativos necessários para começar a usar seu ArmSoM-Sige🚀

<details>
    <summary>
       Comparação de especificações para Sige7/5/3/1
    </summary>

|        | Sige7  | Sige5 | Sige3 |Sige1 |
| --------- | ----- | --- |--- | --- | 
| Processo SoC | 8nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz e Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz e Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 @2GHz | Rockchip RK3528 <br/> Cortex-A53 x4 @2GHz | 
| GPU | ARM Mali-G610 MP4  | GPU ARM Mali G52 MC3 | Armar Mali‑G52‑2EE | GPU ARM Mali-450 |
| NPU | 6TOPS@INT8(3 Núcleo NPU)  | 6TOPS@INT8(2 Núcleo NPU) | 1TOP@INT8 | - |
| RAM | 4GB/8GB/16GB/32GB 64 bits LPDDR4x | 4/8/16GB 32 bits LPDDR4x | 2/4GB 32 bits LPDDR4x |  2/4GB 32 bits LPDDR4x|
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| Cartão TF | Slot Molex, versão de especificação 2.x/3.x/4.x(SDSC/SDHC/SDXC)| Sim| Sim |   Sim|
| Saída | 1x HDMI 2.1, suporta 8K@60fps <br/> 1x MIPI DSI até 4K@60fps <br/> 1x DP 1.4 até 8K@30fps | 1x HDMI 2.1, suporta 4K@120fps <br/> 1x MIPI DSI, até 2K@60fps <br/>  1x DP1.4, até 4K@120fps | 1x MIPI DSI até 2K@60fps <br/> 1x HDMI OUT2.0, suporta 4K@60fps |  1x HDMI OUT2.0b, suporta 4K@60fps|
| Decodificador |  8K@60fpsH.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fpsAV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 e AVS2 etc. até 8K@30fps or4K@120fps| 4KP60 H.265/H.264/VP9  |  H.265, H.264, AVS2 4K@60fps|
| Codificador | 8K@30fps H.265 / H.264| H.264 e H.265 até 4K@60fps| 1080P60 H.264/H.265 | H.264 e H.265 até to1080@60fps|
| Wi-Fi | Módulo Wi-Fi 6 AP6275P <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO com RSDB | Módulo Wi-Fi SYN43752 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO com RSDB |   Módulo Wi-Fi SYN43752 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO com RSDBs | Módulo Wi-Fi SYN43752 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO com RSDBs|
| PCIE | PCIe 3.0 4-pistas <br/> M.2 Chave M 2280 NVMe SSD compatível | PCIe 2.1 1-pistas <br/> M.2 Chave M 2280 NVMe SSD compatível | PCIe 3.0 2-pistas <br/> M.2 Chave M 2280 NVMe SSD compatível |  - |
| Ethernet | 2x 2.5G Ethernet |   2x Gigabit Ethernet| Ethernet Gigabit e Ethernet 2.5G| Ethernet Gigabit e Ethernet 2.5G|
| USB Anfitrião | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C | 1x USB-C Conector de alimentação e 1x USB Tipo-C 3.0（DP1.4/OTG） | 1x USB-C Conector de alimentação e 1x USB Tipo-C 3.0（DP1.4/OTG）| 1x USB-C Conector de alimentação e 1x USB3.0 OTG |  1x USB-C Conector de alimentação e 1x USB2.0 OTG|
| MIPI CSI/DSI | 2x 4-pista MIPI CSI <br/> 1x 4-pista MIPI DSI | 2x 4-pista MIPI CSI <br/> 1x 4-pista MIPI DSI | 1x 4-pista MIPI CSI <br/> 1x 4-pista MIPI DSI  |   -|
| 40-PIN Cabeçalho| sim | sim | sim | sim |
| LEDs | 2x LEDs | 2x LEDs |2x LEDs |  2x LEDs|
|Dimensões da placa| 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

<!-- ## Comparison of Sige7/5 and RPI5 Specifications
|        | Sige7  | Sige5 | Raspberry Pi5 |
| --------- | ----- | --- |--- | 
| SoC Process | 8nm | 8nm | 16nm |
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz and Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz and Cortex-A53 x4 @1.8GHz  | BCM2712 Cortex-A76x4 @2.4GHz |
| GPU | ARM Mali-G610 MP4  | ARM Mali G52 MC3 GPU |VideoCore VII GPU @ 800 MHz| 
| NPU | 6TOPS@INT8(3 NPU core)  | 6TOPS@INT8(2 NPU core) | - |
| RAM | 4GB/8GB/16GB/32GB 64-bit LPDDR4x | 4/8/16GB 32-bit LPDDR4x | 1/2/4/8 GB LPDDR4X-4267 SDRAM |
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC | - | 
| TF Card | Molex Slot, Spec Version 2.x/3.x/4.x(SDSC/SDHC/SDXC)| Yes| Yes|
| Output | 1x HDMI 2.1, supports 8K@60fps <br/> 1x MIPI DSI up to 4K@60fps <br/> 1x DP 1.4 up to 8K@30fps | 1x HDMI 2.1, supports 4K@120fps <br/> 1x MIPI DSI, up to 2K@60fps <br/>  1x DP1.4, up to 4K@120fps | Dual 4kp60 HDMI display output|
| Decoder |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 and AVS2 etc. up to 8K@30fps or4K@120fps| 4kp60 HEVC decoder|
| Encoder | 8K@30fps H.265 / H.264| H.264 and H.265 up to 4K@60fps| - |
| Wi-Fi | AP6275P Wi-Fi 6 Module <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO with RSDB | SYN43752 Wi-Fi 6 Module <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO with RSDB | Dual-band 802.11ac Wi-Fi 5|
| PCIE | PCIe 3.0 4-lanes <br/> M.2 Key M 2280 NVMe SSD Supported | - | 
| Ethernet | 2x 2.5G Ethernet | 2x Gigabit Ethernet| Gigabit Ethernet|
| USB Host | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 2× USB 3.0 (capable of simultaneous full throughput) <br/> 2× USB 2.0 |
| USB-C | 1x USB-C Power jack & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C Power jack & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C Power jack | 
| MIPI CSI/DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | Dual 4-lane MIPI CSI/DSI transceivers |
| 40-PIN Header| yes | yes | yes | 
| LEDs | 2x LEDs | 2x LEDs | - | 2x LEDs|
|Board Dimensions| 92mm × 62mm | 92mm × 62mm | 85.0 x 56.0 mm |  -->

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#sige-manual-doc-section-1">Primeiros passos</a><a href="#sige-manual-doc-section-2">Opções de gravação</a><a href="#sige-manual-doc-section-3">Uso da interface</a><a href="#sige-manual-doc-section-4">CPU/GPU/NPU/DDR</a></nav>

<span id="sige-manual-doc-section-1" className="armsom-section-anchor" />

### Primeiros passos {#sige-manual-getting-started}

Se já houver um sistema inicializável instalado, prepare a fonte de alimentação e os acessórios para o acesso pretendido. Para instalar um novo sistema, escolha eMMC ou microSD e descarregue a imagem para o seu modelo.

#### Ferramentas necessárias {#sige-manual-tools-required}

| Utilização | Material necessário |
| --- | --- |
| Gravar a eMMC | Um computador e um cabo USB-C de dados para o ligar à porta USB-C OTG da placa. |
| Arrancar por microSD | Um computador, um leitor de cartões e um cartão microSD (TF) de pelo menos 8 GB, classe 10 ou superior. |
| Ambiente de trabalho local | Um monitor HDMI e respetivo cabo, um teclado USB e um rato. |
| Acesso remoto por SSH | Na configuração inicial, defina o nome do sistema e a conta de utilizador, configure a rede e ative o SSH. Para uma ligação com fios, prepare um cabo Ethernet. |

**Cartões SanDisk testados pela ArmSoM**

8 GB classe 10, 32 GB para desenvolvimento, 32 GB para câmaras de bordo ou de vigilância em funcionamento contínuo e 128 GB microSDXC classe 10 (48 MB/s).

**Acessórios opcionais**

- Para uma câmara ou ecrã MIPI, pode utilizar o [Camera Module 1](./armsom-camera-module1) / [SC132GS](#sige-manual-sc132gs) ou o [Display 10 HD](./armsom-display-10-hd).
- O cabo de áudio, a pilha RTC e a ventoinha ligam-se, quando necessários, aos respetivos conectores verticais de 0,8 mm.

#### Fonte de alimentação {#sige-manual-power-supply}

A tabela abaixo mostra as especificações de energia necessárias para alimentar a série ArmSoM-Sige. Você pode usar qualquer fonte de alimentação de alta qualidade que forneça o modo de energia correto.

| Modelo    | Potência recomendada (tensão/corrente) | Modo de energia |
| -------- | ---------------------------------- | ---------- |
| Sige7    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige5    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige3    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige1    | 5V/2.5A, 12V/2A                    | Não DP     |

Insira a fonte de alimentação na porta identificada como “PD Only”. Certifique-se de usar a porta correta!

#### Acessórios {#accessories}

Os acessórios oficiais projetados para o ArmSoM-Sige destinam-se a ajudá-lo a obter o desempenho ideal do seu computador.

<div class="cards cards--two-column">
<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-camera-module1-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Módulo de câmera 1</h2>
        <p>O módulo de câmera 1, compatível com o sensor OV13850, é um módulo de câmera de baixa potência.</p>
    </div>
</div>
</a>
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Tela-10-HD</h2>
        <p>Uma tela sensível ao toque de 10.1 polegadas, ideal para projetos interativos como sistemas de entretenimento e painéis de informações.</p>
    </div>
</div>
</a>
<a href="./sige-diy-case1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/sige-diy-case.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Estojo DIY Sige 1</h2>
        <p>Combinando uma construção de alta qualidade com um design limpo e minimalista, a caixa metálica acrescenta um toque premium.</p>
    </div>
</div>
</a>
<a href="./sige-active-cooling-kit#sige-blower" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/sige-active-cooling-fan-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Kit de resfriamento ativo</h2>
        <p>O kit de resfriamento ativo garante que o Sige funcione perfeitamente mesmo durante as tarefas mais exigentes.</p>
    </div>
</div>
</a>
</div>

<span id="sige-manual-doc-section-2" className="armsom-section-anchor" />

### Opções de gravação {#sige-manual-image-flashing}

<FlashOptions />

## Testes de interfaces e desempenho {#interface-performance-tests}

<span id="sige-manual-doc-section-3" className="armsom-section-anchor" />

### Uso da interface {#sige-manual-interface-usage}

Se você estiver usando produtos ArmSoM-Sige pela primeira vez, familiarize-se com as interfaces de hardware de cada produto para entender melhor o conteúdo a seguir.

| Interface de Hardware | [Sige7](./armsom-sige7#hardware-interface) | [Sige5](./armsom-sige5#hardware-interface) | [Sige1](./armsom-sige1#hardware-interface) |
| ------------------ | ------------------------------------------ | ----------------------------------------- | ----------------------------------------- |

#### Depurar porta serial {#sige-manual-debug-serial-port}

Conecte o cabo serial USB ao TTL da seguinte forma:

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)

<div className="armsom-image-caption">armsom-sige7-debug</div>


| Sige7/5/3/1       | Conexão | Módulo serial |
| ----------------- | ---------- | ------------- |
| **GND** (pino 6)   | --->       | GND           |
| **TX** (pino 8)    | --->       | RX            |
| **RX** (pino 10)   | --->       | TX            |

#### Porta Ethernet {#sige-manual-ethernet-port}

1. Primeiro, conecte uma extremidade do cabo de rede na porta Ethernet do ArmSoM-SigeX e conecte a outra extremidade a um roteador. Certifique-se de que a rede esteja funcional.
2. Após a inicialização do sistema, ele atribuirá automaticamente um endereço IP à porta Ethernet via DHCP sem qualquer configuração adicional.
3. Para verificar o endereço IP no sistema ArmSoM-SigeX Linux, use o seguinte comando:

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: enP4p65s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c6:9c:b0:7e:2b:1f brd ff:ff:ff:ff:ff:ff permaddr aa:a6:84:1b:0d:21
    inet 192.168.10.54/24 brd 192.168.10.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 86221sec preferred_lft 86221sec
    inet6 fe80::5bb0:d96f:926d:b334/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
3: enP2p33s0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether be:ed:22:01:47:d9 brd ff:ff:ff:ff:ff:ff permaddr a2:fb:fa:79:de:fb
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state DORMANT group default qlen 1000
    link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
```

Existem três maneiras de verificar o endereço IP de ArmSoM-SigeX após ele ser iniciado:

- Conecte um monitor HDMI, faça login no sistema e use o comando do terminal `ip a` para visualizar o endereço IP.
- Use o [depurar porta serial](#sige-manual-debug-serial-port) terminal e entre no `ip a` comando para verificar o endereço IP.
- Se nem a porta serial de depuração nem o monitor HDMI estiverem disponíveis, você pode verificar o endereço IP da porta Ethernet ArmSoM-SigeX através da interface de gerenciamento do roteador. No entanto, este método às vezes pode falhar ao exibir o endereço IP ArmSoM-SigeX. Se você não conseguir vê-lo, tente as seguintes etapas de solução de problemas:
  - Verifique se o sistema Linux foi iniciado corretamente. Se a luz verde no ArmSoM-SigeX estiver constante, geralmente significa que o sistema inicializou corretamente; se apenas a luz vermelha estiver acesa, o sistema não inicializou corretamente.
  - Certifique-se de que o cabo de rede esteja conectado corretamente ou tente um cabo diferente.
  - Tente usar um roteador diferente. Problemas comuns com roteadores incluem a incapacidade de atribuir endereços IP ou atribuí-los corretamente, mas não exibi-los na interface do roteador.
  - Se nenhum roteador alternativo estiver disponível, use um monitor HDMI ou a porta serial de depuração para verificar o endereço IP.

:::tip

Observe que a atribuição automática de um endereço IP pelo DHCP ao ArmSoM-SigeX não requer configuração adicional.

:::

4. Use o `ping` ferramenta para verificar a conectividade da rede.

O comando para testar a conectividade de rede é mostrado abaixo. Você pode parar o `ping` comando com o atalho Ctrl+C.

```bash
armsom@armsom:~$ ping www.baidu.com
PING www.a.shifen.com (183.2.172.185): 56 data bytes
64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
^C
--- www.a.shifen.com ping statistics ---
4 packets transmitted, 4 packets received, 0% packet loss
round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
```

#### WIFI {#sige-manual-wifi}

Os produtos da série ArmSoM-Sige vêm com um módulo WIFI integrado, portanto não há necessidade de dispositivos de rede externos. Eles usam um [antena padrão de 4 geração](https://www.armsom.org/product-page/sige7-metal-shell).

**Conectando-se ao WIFI via linha de comando na imagem do servidor**

1. Primeiro, faça login no sistema Linux usando um dos seguintes métodos:
   - Se o ArmSoM-SigeX estiver conectado a um cabo de rede, você poderá fazer login remotamente via SSH.
   - Se o ArmSoM-SigeX estiver conectado através de uma porta serial de depuração, use um terminal serial para fazer login no sistema Linux.
   - Se o ArmSoM-SigeX estiver conectado a um monitor HDMI, você poderá efetuar login no sistema Linux através do display HDMI.

2. Use o `nmcli dev wifi` comando para procurar pontos de acesso WIFI disponíveis:

   ```bash
   # 1. Enable WIFI
   armsom@armsom:~$ nmcli r wifi on
   # 2. Scan for WIFI
   armsom@armsom:~$ nmcli dev wifi
   # 3. Connect to a WIFI network
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![wifi-nmcli-scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. Use o `nmcli` comando para conectar-se ao WIFI verificado:

   - Substituir `wifi_name` com o nome do ponto de acesso WIFI ao qual você deseja se conectar.
   - Substituir `wifi_password` com a senha do hotspot WIFI.

   ```bash
   armsom@armsom:~$ nmcli dev wifi connect "ydtx_5G" password "ydtx123456"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. Use o `ip addr show wlan0` comando para visualizar o endereço IP WIFI:

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. Use o `ping` comando para testar a conectividade da rede WIFI. Você pode interromper o `ping` comando com o atalho Ctrl+C:

   ```bash
   armsom@armsom:~$ ping www.baidu.com
   PING www.a.shifen.com (183.2.172.185): 56 data bytes
   64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
   64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
   64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
   64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
   ^C
   --- www.a.shifen.com ping statistics ---
   4 packets transmitted, 4 packets received, 0% packet loss
   round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
   ```

**Conectando-se ao WIFI via GUI na imagem do servidor**

1. Faça login no sistema Linux usando um dos seguintes métodos:
   - Se a placa de desenvolvimento estiver conectada a um cabo de rede, você poderá fazer login remotamente via SSH.
   - Se a placa de desenvolvimento estiver conectada através de uma porta serial de depuração, use um terminal serial para fazer login no sistema Linux (use MobaXterm para software serial, pois o minicom não pode exibir a interface gráfica).
   - Se a placa de desenvolvimento estiver conectada a um monitor HDMI, faça login no sistema Linux através do display HDMI.

2. Digite o `nmtui` comando no terminal para abrir a interface de conexão WIFI:

   ![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom:~$ nmtui
   ```

3. Selecione "Ativar uma conexão" e pressione Enter:

   ![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. Escolha o ponto de acesso WIFI ao qual deseja se conectar e digite a senha. Após uma conexão bem-sucedida, um asterisco “*” aparecerá ao lado do nome do WIFI conectado:

   ![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

5. Use o `ip addr show wlan0` comando para visualizar o endereço IP WIFI:

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. Use o `ping` comando para testar a conectividade da rede WIFI. Você pode interromper o `ping` comando com o atalho Ctrl+C:

   ```bash
   armsom@armsom:~$ ping www.baidu.com
   PING www.a.shifen.com (183.2.172.185): 56 data bytes
   64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
   64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
   64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
   64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
   ^C
   --- www.a.shifen.com ping statistics ---
   4 packets transmitted, 4 packets received, 0% packet loss
   round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
   ```

**Método de teste para imagem de desktop**

1. Clique no ícone de configuração de rede na área de trabalho (certifique-se de não conectar um cabo de rede ao testar o WIFI).
2. Depois de se conectar ao WIFI, abra um navegador para verificar se você consegue acessar a internet:

   ![wifi-desktop-set](/img/general-tutorial/wifi-desktop-set.png)

**Configurações de rede**
<div class="cards">
<a href="./getting-start/startup/#3-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>Métodos de login</h2>
            <p>Acesso à porta serial, acesso SSH</p>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#56-static-network-configuration" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🌐</i>
        </div>
        <div class="content">
            <h2>Definir endereço IP estático</h2>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#57-create-wifi-hotspot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Ponto de acesso Wi-Fi</h2>
        </div>
    </div>
</a>
</div>

#### BT {#sige-manual-bt}

```
# 1. Activate bluetooth  
armsom@armsom:~$ service bluetooth start
# 2. Enter to bluetoothctl
armsom@armsom:~$ bluetoothctl
# 3. Input the below commands to connect
armsom@armsom:~$ power on
armsom@armsom:~$ agent on
armsom@armsom:~$ default-agent
armsom@armsom:~$ scan on
armsom@armsom:~$ pair yourDeviceMAC
```
#### HDMI {#sige-manual-hdmi}

| Modelo | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| Resolução | 8Kp60 | 4Kp120 | 4Kp60 | 4Kp60 |

1. Conecte o ArmSoM-Sige a um monitor HDMI usando um cabo HDMI.
2. Após inicializar o sistema Linux, se o display HDMI mostrar uma imagem, a interface HDMI está funcionando corretamente.

:::tip

Observe que muitos laptops, embora tenham portas HDMI, normalmente têm apenas saída HDMI e não suportam entrada HDMI. Isso significa que você não pode exibir a saída HDMI de outro dispositivo na tela do laptop. Antes de conectar o HDMI da placa de desenvolvimento à porta HDMI de um laptop, certifique-se de que seu laptop suporte a funcionalidade HDMI. Se não houver exibição, verifique primeiro se o seu sistema é uma versão desktop; versões do servidor podem mostrar apenas um terminal.

:::

##### HDMI para teste de exibição VGA {#sige-manual-hdmi-to-vga-display-test}
1. Acessórios necessários:
- Conversor HDMI para VGA
- Um cabo VGA e um monitor com porta VGA

2. O teste de exibição de HDMI para VGA é mostrado abaixo:

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

Ao usar a conversão de HDMI para VGA, nenhuma configuração adicional é necessária para os produtos ArmSoM-Sige ou para o sistema Linux. Se você encontrar problemas, verifique se há problemas no conversor HDMI para VGA, no cabo VGA e no monitor.

:::
#### USB {#sige-manual-usb}

| Modelo | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| USB | 1x Tipo-C 3.0, 1x USB3.0, 1x USB2.0 | 1x Tipo-C 3.0, 1x USB3.0, 1x USB2.0 | 1x Tipo-C 3.0, 1x USB3.0, 1x USB2.0 | 2x USB2.0 |

:::info
informações
As interfaces USB podem ser expandidas usando um hub USB.

:::

##### Testando USB Mouse ou Teclado {#sige-manual-testing-usb-mouse-or-keyboard}
1. Insira um teclado USB na porta ArmSoM-Sige do produto USB.
2. Conecte o produto ArmSoM-Sige a um monitor HDMI.
3. Se o mouse ou teclado operar o sistema normalmente, a interface USB está funcionando corretamente (o mouse só funcionará nas versões desktop do sistema).

##### Testando Dispositivo de Armazenamento USB {#sige-manual-testing-usb-storage-device}
1. Insira uma unidade flash USB ou disco rígido externo USB na porta USB do produto ArmSoM-Sige.
2. Execute o seguinte comando; se você ver `sdX` saída, a unidade USB é reconhecida com sucesso:
```
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. Use o `mount` comando para montar a unidade USB em `/mnt` e visualize os arquivos na unidade USB:
```
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```
4. Após a montagem, utilize o `df -h` comando para verificar o uso da capacidade da unidade USB e o ponto de montagem:
```
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

##### USB Câmera {#sige-manual-usb-camera}

1. Prepare uma câmera USB que suporte o protocolo UVC e conecte-a à porta ArmSoM-Sige do produto USB.

2. Use `v4l2-ctl --list-devices` para identificar o nó de captura da câmera USB. Este exemplo usa `/dev/video40`.
```
armsom@armsom:~$ v4l2-ctl --list-devices
Logitech HD Webcam C93 (usb-xhci-hcd.5.auto-1):
        /dev/video40
        /dev/video41
        /dev/media4
```

3. Em uma sessão de desktop, você pode abrir a câmera USB diretamente com Cheese/guvcview. Consulte [ArmSoM Aplicativos de câmera](../Advanced%20Manual/2.armsom-camera.md) para ver as instruções.

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-cam</div>

Para capturar uma foto:
```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! jpegenc ! multifilesink location=/home/armsom/test.jpg;
```

Para gravar um vídeo:
```bash
gst-launch-1.0 v4l2src num-buffers=512 device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw, format=NV12, width=1920, height=1080, framerate=30/1 ! tee name=t ! queue ! mpph264enc ! queue ! h264parse ! mpegtsmux ! filesink location=/home/armsom/test.mp4
```

Verifique as resoluções e taxas de quadros MJPEG disponíveis no nó de captura.

```bash
v4l2-ctl -d /dev/video40 --list-formats-ext
```

Em uma sessão de desktop, use o comando a seguir para pré-visualizar com decodificação por hardware. O exemplo usa o nó de captura `/dev/video40`.

```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>


#### M.2 Tecla M {#sige-manual-m2-key-m}

O ArmSoM-Sige7/5/3 fornece um conector M.2 Key M:

- O produto possui um conector M.2 Key M na parte traseira. A placa inclui um orifício de montagem padrão M.2 2280 para implantar um SSD M.2 2280 NVMe.  
  **<font color='red'>Nota: Esta interface M.2 não suporta SSDs M.2 SATA.</font>**

```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ mount /dev/nvme0n1 temp
```

#### Áudio {#sige-manual-audio}

Conecte os fones de ouvido a CN2.

O sistema configura a placa de som analógica ao iniciar. Os comandos abaixo selecionam a placa pelo ID.

**Listar as placas de som**

```bash
aplay -l
arecord -l
```

Localize `rockchipes8316` na lista de dispositivos de reprodução. O número da placa pode mudar após a reinicialização.

**Testar os canais esquerdo e direito**

O primeiro comando testa cada canal uma vez. O segundo reproduz uma amostra no canal direito. Você pode substituir o caminho pelo do seu arquivo WAV.

```bash
speaker-test -D plughw:CARD=rockchipes8316,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8316,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

**Gravar áudio**

:::tip Conexão do microfone

A placa tem dois pontos de teste para o microfone, `T34` e `T35`. Para gravar com o codec de áudio integrado, é preciso soldar um microfone externo a esses dois pontos. O conector de fones de ouvido serve apenas para reprodução.

:::

Fale ao microfone por cinco segundos.

```bash
arecord -D plughw:CARD=rockchipes8316,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

**Reproduzir a gravação**

```bash
aplay -D plughw:CARD=rockchipes8316,DEV=0 /tmp/mic.wav
```

#### FAN {#sige-manual-fan}

Os produtos Sige são equipados com uma ventoinha 5V usando um conector 0.8mm.

O ventilador opera atualmente em cinco estados padrão:

| Faixa de temperatura | Estado | PWM Velocidade |
| ----------------- | ----- | --------- |
| Menos de 50°C    | 0     | 0         |
| 50°C - 55°C       | 1     | 50        |
| 55°C - 60°C       | 2     | 100       |
| 60°C - 65°C       | 3     | 150       |
| 65°C - 70°C       | 4     | 200       |
| Acima de 70°C        | 5     | 250       |

```
// Check current fan speed
armsom@armsom:~$ cat /sys/class/hwmon/hwmon9/pwm1
```

#### 40 PIN {#sige-manual-40-pin}

Os produtos Sige fornecem um cabeçalho 40-PIN GPIO, compatível com a maioria dos sensores do mercado.   

##### Instruções de fiação armbiana {#sige-manual-wiring-armbian-instructions}

Baixe o código wireOP em [fiação-armbian](https://github.com/ArmSoM/wiring-armbian).

- Teste a saída do `gpio readall` comando conforme mostrado abaixo:

:::note

A seguir está a saída histórica Sige7 do WiringOP, não uma referência de fiação para placas atuais. Seu antigo mapeamento para pinos 13/15 difere do esquema V1.1: 13=GPIO3_C0 (112), 15=GPIO3_B7 (111). Siga a definição do pino do produto e verifique o mapeamento da placa WiringOP instalada. Não reutilize esses números de exemplo em outros modelos Sige.

:::

```
 +------+-----+----------+--------+---+  ArmSoM-Sige7(BPI-M7) +---+--------+----------+-----+------+  
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |  
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+  
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |  
 |  139 |   0 |    SDA.7 |     IN | 1 |  3 || 4  |   |        | 5V       |     |      |  
 |  138 |   1 |    SCL.7 |     IN | 1 |  5 || 6  |   |        | GND      |     |      |  
 |  115 |   2 |    PWM15 |    OUT | 0 |  7 || 8  | 1 | ALT10  | GPIO0_B5 | 3   | 13   |  
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | GPIO0_B6 | 4   | 14   |  
 |  113 |   5 | GPIO3_C1 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO3_B5 | 6   | 109  |  
 |  111 |   7 | GPIO3_B7 |     IN | 0 | 13 || 14 |   |        | GND      |     |      |  
 |  112 |   8 | GPIO3_C0 |     IN | 0 | 15 || 16 | 0 | IN     | GPIO3_A4 | 9   | 100  |  
 |      |     |     3.3V |        |   | 17 || 18 | 1 | IN     | GPIO4_C4 | 10  | 148  |  
 |   42 |  11 | SPI0_TXD |     IN | 1 | 19 || 20 |   |        | GND      |     |      |  
 |   41 |  12 | SPI0_RXD |     IN | 1 | 21 || 22 |   |        | SARADC_IN4 |     |      |  
 |   43 |  14 | SPI0_CLK |     IN | 1 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 44   |  
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 45   |  
 |  150 |  17 | GPIO4_C6 |     IN | 1 | 27 || 28 | 0 | OUT    | GPIO4_C5 | 18  | 149  |  
 |   63 |  19 | GPIO1_D7 |     IN | 1 | 29 || 30 |   |        | GND      |     |      |  
 |   47 |  20 | GPIO1_B7 |     IN | 1 | 31 || 32 | 0 | IN     | GPIO3_C2 | 21  | 114  |  
 |  103 |  22 | GPIO3_A7 |     IN | 1 | 33 || 34 |   |        | GND      |     |      |  
 |  110 |  23 | GPIO3_B6 |     IN | 0 | 35 || 36 | 0 | IN     | GPIO3_B1 | 24  | 105  |  
 |    0 |  25 | GPIO0_A0 |     IN | 1 | 37 || 38 | 0 | IN     | GPIO3_B2 | 26  | 106  |  
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | GPIO3_B3 | 27  | 107  |  
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+  
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |  
 +------+-----+----------+--------+---+  ArmSoM-Sige7(BPI-M7) +---+--------+----------+-----+------+  
```

- Defina o pino GPIO para o modo de saída. O terceiro parâmetro requer o número wPi correspondente ao pino.

```
armsom@armsom:~$ sudo gpio mode 2 out
```

- Defina o pino GPIO para produzir um nível baixo. Após a configuração, você pode medir a tensão no pino com um multímetro; se for 0V, o nível baixo foi definido com sucesso.

```
armsom@armsom:~$ sudo gpio write 2 0
```

- Defina o pino GPIO para produzir um nível alto. Após a configuração, você pode medir a tensão no pino com um multímetro; se for 3.3V, o nível alto foi definido com sucesso.

```
armsom@armsom:~$ sudo gpio write 2 1
```

- O método de configuração para outros pinos é semelhante; basta alterar o número wPi para o número do pino correspondente.

#### RGB LED {#sige-manual-rgb-led}

Sige possui dois LEDs indicadores do usuário: um LED verde e um LED vermelho. 

- LED verde do usuário  
  Indica constantemente o kernel em execução por padrão.   

- LED vermelho do usuário
  Desligado por padrão, pode ser controlado pelo usuário.  

Os usuários podem controlar com comandos:   

```  
armsom@armsom:~$ sudo su
armsom@armsom:~$ echo timer > /sys/class/leds/red/trigger
armsom@armsom:~$ echo activity > /sys/class/leds/red/trigger
```

#### RTC {#sige-manual-rtc}

- O site apresenta um **hym8563** Chip RTC.  
- Primeiro, insira a bateria RTC usando o conector de 2 pinos para fornecer energia ao RTC IC.
- Observe que devemos manter a bateria RTC no conector RTC e confirmar o dispositivo RTC hym8563 que foi criado. 

```bash 
armsom@armsom:~$ dmesg | grep rtc
[ 6.407133] rtc-hym8563 6-0051: rtc information is valid  
[ 6.412731] rtc-hym8563 6-0051: registered as rtc0  
[ 6.413779] rtc-hym8563 6-0051: setting system clock to 2022-06-22T01:22:26 UTC (1655860946)  
```

- Encontre rtc0 e use os seguintes comandos para definir a hora do sistema e sincronizar com rtc0:  

```bash
armsom@armsom:~$ hwclock -r
2023-11-03 10:32:40.461910+00:00  
armsom@armsom:~$ date
Fri 3rd Nov 10:33:12 UTC 2023
armsom@armsom:~$ hwclock -w
armsom@armsom:~$ hwclock -r
armsom@armsom:~$ poweroff
```

- Desligue a bateria do RTC por mais de 10 minutos, insira a bateria novamente e inicialize Sige7 e verifique se o RTC está sincronizado com o relógio do sistema:   

```bash
armsom@armsom:~$ hwclock -r
2023-11-03 10:35:40.461910+00:00  
armsom@armsom:~$ date
Fri 3rd Nov 10:36:01 UTC 2023
```

#### MIPI-CSI {#sige-manual-mipi-csi}

| Porta | Módulo de câmera | Resolução e taxa de quadros do sensor |
| --- | --- | --- |
| MIPI-CSI0 · CAM0 (J12) | [ArmSoM Camera Module 1 (OV13850)](#sige-manual-using-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI0 · CAM0 (J12) | [SC132GS (DC132, colorido)](#sige-manual-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| MIPI-CSI1 · CAM1 (J25) | [ArmSoM Camera Module 1 (OV13850)](#sige-manual-using-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI1 · CAM1 (J25) | [SC132GS (DC132, colorido)](#sige-manual-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Atenção

**Desligue a alimentação antes de conectar ou remover o cabo flat.** Desative `PWM13-M2` (pino 31 de J4) ao usar OV13850 em J25.

:::

**Ativar a câmera pela linha de comando (todos os sistemas)**

No arquivo de inicialização, remova o `#` do início da linha da porta e do módulo em uso. Comente as demais linhas de câmera dessa porta.

```bash
sudo nano /boot/uEnv/uEnvarmsom-sige7.txt
```

```ini
# MIPI-CSI0 · CAM0 (J12)
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-ov13850-csi0-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-sc132gs-csi0-overlay.dtbo

# MIPI-CSI1 · CAM1 (J25)
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-ov13850-csi1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-sc132gs-csi1-overlay.dtbo
```

**Menu gráfico · apenas no ArmSoM OS**

Execute `sudo armsom-overlay` em um terminal. Use ↑/↓ e a barra de espaço para desmarcar o módulo anterior e selecionar o novo na mesma porta. Pressione Esc, selecione **OK** em **Review** e pressione Enter. Consulte o [guia de overlays](/advanced-manual/overlay#menu-config).

Depois de salvar as alterações por qualquer um dos métodos, execute `sudo reboot`. Se o overlay não estiver disponível, atualize o kernel e os arquivos da árvore de dispositivos da placa.

<span id="camera-list" className="armsom-section-anchor" />

**Identificar câmeras e nós de vídeo**

```bash
armsom-camera list
```

<details>
<summary>Exemplo de saída</summary>

```text
ov13850-m00  OV13850  J12  /dev/video22  /dev/v4l-subdev2
  2112x1568 @ 30 fps  (default 30 fps)
  4224x3136 @ 7.5 fps
sc132gs-m01  SC132GS  J25  /dev/video31  /dev/v4l-subdev7
  1080x1280 @ 15, 25, 30, 60, 120 fps  (default 60 fps)
  ISP scale (preview/photo/video only): 540x640@30, 540x640@60
```

</details>

Localize `/dev/videoN` pelo modelo e pelo conector e substitua o nó nos comandos abaixo.

<details>
<summary>Instalar as ferramentas de captura se necessário</summary>

Se o sistema não encontrar `gst-launch-1.0`, execute os comandos abaixo.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

As edições desktop e Server permitem tirar fotos e gravar vídeos. A prévia requer um desktop. Pressione `Ctrl+C` para sair. Interrompa todas as capturas antes de mudar de modo.

##### ArmSoM Camera Module 1 (OV13850) {#sige-manual-using-armsom-camera-module1}

[ArmSoM Camera Module 1](/armsom-camera-module1)

**Padrão ao iniciar · 2112×1568 @ 30 fps**

A exposição automática pode reduzir a taxa de quadros e aumentar o tempo para gravar o mesmo número de quadros.

<span id="sige-manual-capture-images-using-v4l2-ctl" className="armsom-section-anchor" />

**Capturar uma imagem JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

<span id="sige-manual-record-video-using-gst-launch-10" className="armsom-section-anchor" />

**Gravar vídeo H.264 (MP4, 300 quadros)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**Prévia no ambiente gráfico (tamanho da janela: 1056×784)**

```bash
gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Mudar para 4224×3136 @ 7.5 fps</summary>

Com duas OV13850 ativas, use o modo padrão.

```bash
sudo armsom-camera set --camera ov13850 --size 4224x3136 --fps 7.5
armsom-camera status --camera ov13850
```

**Capturar uma imagem JPEG**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**Gravar cerca de 10 segundos de vídeo H.264 (MP4)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=60 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**Prévia no ambiente gráfico (tamanho da janela: 1056×784)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

**Restaurar o modo padrão**

```bash
sudo armsom-camera reset --camera ov13850
```

</details>

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### SC132GS (DC132) {#sige-manual-sc132gs}

**Padrão ao iniciar · 1080×1280 @ 60 fps**

**Capturar uma imagem JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=120 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs.jpg
```

**Gravar cerca de 10 segundos de vídeo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=600 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs.mp4
```

**Prévia no ambiente gráfico (tamanho da janela: 756×896)**

```bash
gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Mudar para 1080×1280 @ 120 fps</summary>

Pare todas as capturas antes da troca. A ferramenta reinicia o serviço 3A e seleciona o perfil IQ automaticamente. Para 120 fps, o kernel e o overlay devem aceitar 300 e 600 MHz.

Os dois sensores SC132GS compartilham um arquivo IQ. `--all` aplica o mesmo modo a todos os SC132GS.

Substitua `120` pela taxa de quadros desejada.

```bash
sudo armsom-camera set --camera sc132gs --fps 120 --all
armsom-camera status
```

Ajuste `framerate=60/1` ao valor selecionado. Para gravar cerca de 10 segundos, defina `num-buffers` como dez vezes a taxa de quadros.

**Capturar uma imagem JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**Gravar cerca de 10 segundos de vídeo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**Prévia no ambiente gráfico (tamanho da janela: 756×896)**

```bash
gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
    videoconvert ! ximagesink sync=false
```

**Restaurar o modo padrão**

A 120 fps, os núcleos de alto desempenho entram automaticamente no modo de desempenho máximo. Após a captura, mude a taxa de quadros ou execute `reset` para restaurar a política de frequência anterior.

```bash
sudo armsom-camera reset --camera sc132gs --all
```

</details>

:::tip

No desktop do Debian 12, também é possível escolher a câmera e o modo no Cheese e no guvcview. Consulte [Aplicativos de câmera da ArmSoM](/advanced-manual/armsom-camera).

:::

#### MIPI DSI {#sige-manual-mipi-dsi}

O ArmSoM-Sige7/5/3 suporta uma resolução máxima de até 4K@60Hz.

1. Conecte os cabos conforme mostrado na imagem abaixo.

![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)

<div className="armsom-image-caption">sige7-display-10-hd</div>


2. Configurando a tela LCD de 10.1 polegadas MIPI

- Por padrão, a imagem Linux não tem a configuração da tela LCD MIPI habilitada. Para usar a tela LCD MIPI, você precisa habilitá-la manualmente.

- Usar `nano` para abrir o `/boot/armbianEnv.txt` arquivo:

```bash
sudo nano /boot/armbianEnv.txt
```

- Neste arquivo, encontre ou adicione a palavra-chave "overlays=".

```bash
// Choose according to your product
overlays=armsom-sige7-display-10hd // Sige7
overlays=armsom-sige5-display-10hd // Sige5
overlays=armsom-sige3-display-10hd // Sige3
```

Teclas de atalho: Ctrl + S para salvar Ctrl + X para sair

Após a edição, reinicie o dispositivo para aplicar as configurações de sobreposições e suportar Display 10 HD.

<span id="sige-manual-doc-section-4" className="armsom-section-anchor" />

### CPU/GPU/NPU/DDR {#sige-manual-cpugpunpuddr}

O exemplo a seguir usa Sige7 para ilustrar como definir a frequência fixa e os modos de desempenho para CPU, GPU, NPU e DDR.

#### Configurações de frequência fixa {#sige-manual-fixed-frequency-settings}
##### Frequência fixa da CPU {#sige-manual-cpu-fixed-frequency}
A CPU ArmSoM-Sige7 consiste em 4 núcleos A55 e 4 núcleos A76, gerenciados em três grupos separados. Os nós são os seguintes:

```
/sys/devices/system/cpu/cpufreq/policy0: (corresponding to 4 A55: CPU0-3)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

/sys/devices/system/cpu/cpufreq/policy4: (corresponding to 2 A76: CPU4-5)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

/sys/devices/system/cpu/cpufreq/policy6: (corresponding to 2 A76: CPU6-7)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies // Get current supported CPU frequencies
408000 600000 816000 1008000 1200000 1416000 1608000 1800000 2016000 2208000 2400000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors // Get CPU operating modes
conservative ondemand userspace powersave performance schedutil 
```

O padrão é o modo de escalonamento automático de frequência: schedutil (para restaurar, defina para este modo).

###### Configurações manuais de frequência fixa {#sige-manual-manual-fixed-frequency-settings}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 2016000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set frequency to 2016000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq  # Verify if set successfully
2016000
```
Os outros dois grupos de CPU podem ser definidos de forma semelhante operando os nós correspondentes.

##### Frequência fixa da GPU {#sige-manual-gpu-fixed-frequency}
###### Caminho do nó GPU {#sige-manual-gpu-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/fb000000.gpu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_frequencies  // Get supported GPU frequencies
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000 200000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_governors // Get GPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
O padrão é o modo de escala de frequência automática: simple_ondemand (para restaurar, defina para este modo).

###### Configurações manuais de frequência fixa {#sige-manual-manual-fixed-frequency-settings-1}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1000000000 | sudo tee /sys/class/devfreq/fb000000.gpu/userspace/set_freq > /dev/null  # Set frequency to 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq  // Verify if set successfully
1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/load   // Check GPU load
28@300000000Hz
```

##### Frequência Fixa DDR {#sige-manual-ddr-fixed-frequency}
###### Caminho do nó DDR {#sige-manual-ddr-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/dmc/
available_frequencies  cur_freq  downdifferential  load      min_freq  polling_interval  subsystem      target_freq  trans_stat  upthreshold
available_governors    device    governor          max_freq  name      power             system_status  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_frequencies // Get supported DDR frequencies
528000000 1068000000 1560000000 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_governors // Get DDR operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
O padrão é o modo de escala de frequência automática: dmc_ondemand (para restaurar, defina para este modo).

###### Configurações manuais de frequência fixa {#sige-manual-manual-fixed-frequency-settings-2}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/dmc/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 2112000000 | sudo tee /sys/class/devfreq/dmc/userspace/set_freq > /dev/null  # Set frequency to 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq   // Verify if set successfully
2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/load  // Check DDR load
7@528000000Hz
```

##### Frequência Fixa NPU {#sige-manual-npu-fixed-frequency}
###### Caminho do nó NPU {#sige-manual-npu-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat  userspace
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_frequencies     // Get supported NPU frequencies
200000000 300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_governors // Get NPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
O padrão é o modo de escala de frequência automática: simple_ondemand (para restaurar, defina para este modo).

###### Configurações manuais de frequência fixa {#sige-manual-manual-fixed-frequency-settings-3}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1000000000 | sudo tee /sys/class/devfreq/fdab0000.npu/userspace/set_freq > /dev/null  # Set frequency to 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq  // Verify if set successfully
1000000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load  # Check NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

#### Modos de desempenho {#sige-manual-performance-modes}

```
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/dmc/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null
```

<!-- SIGE_MANUAL_END -->

<span id="doc-section-5" className="armsom-section-anchor" />

## Certificado de produto {#product-certificate}

### CE/FCC/RoHS {#ce--fcc--rohs}

![sige7-sige7-ce-fc-rohs](/img/sige/sige7-ce-fc-rohs.jpeg)

<div className="armsom-image-caption">sige7-sige7-ce-fc-rohs</div>


<span id="doc-section-6" className="armsom-section-anchor" />

## Declaração de Fornecimento {#supply-statement}

O ArmSoM-Sige7 será produzido pelo menos até janeiro 2034.

## Comprar amostras  {#purchase-samples}
ArmSoM loja on-line: [https://www.armsom.org/product-page/sige7](https://www.armsom.org/product-page/sige7)

ArmSoM Loja online Aliexpress: [https://aliexpress.com/item/3256806184323776.html](https://aliexpress.com/item/3256806184323776.html)

ArmSoM Loja Taobao: [https://item.taobao.com/item.htm?id=757023687970](https://item.taobao.com/item.htm?id=757023687970)

OEM e ODM, entre em contato com: sales@armsom.org

## O que os outros dizem sobre o Sige7? {#what-do-others-say-about-the-sige7}

- [braço](https://www.arm.com/zh-TW/architecture/system-architectures/systemready-certification-program/ir): SystemReady IR é adaptado para atender às necessidades do ecossistema Linux/BSD incorporado em sistemas baseados em Arm SoCs incorporados.
- [software cnx](https://www.cnx-software.com/2024/01/30/banana-pi-bpi-m7-thin-rockchip-rk3588-sbc-dual-2-5gbe-m-2-nvme-storage-hdmi-2-1): ArmSoM-Sige7 – Um SBC Rockchip RK3588 fino com 2.5GbE duplo, M.2 NVMe armazenamento, HDMI 2.1 e muito mais
- [verificação de caderno](https://www.notebookcheck.net/Banana-Pi-BPI-M7-debuts-as-new-Pico-ITX-sized-single-board-computer-with-8K-video-outputs.768533.0.html): ArmSoM-Sige7 estreia como novo computador de placa única tamanho Pico-ITX com saídas de vídeo 8K
- [liliputando](https://liliputing.com/banana-pi-bpi-m7-router-board-now-available-for-165-rk3588-processor-dual-2-5-gb-ethernet-wifi-6-and-bt-5-2): ArmSoM-Sige7 placa roteadora agora disponível por $ 165 (processador RK3588, Ethernet dupla 2.5 Gb, WiFi 6 e BT 5.2)
- [seufoss](https://itsfoss.com/arosom-sige7-review/): Este SBC envergonha Raspberry Pi 5
- [laboratório de eletrônica](https://www.electronics-lab.com/armsom-sige7-review-a-rockchip-rk3588-sbc-with-dual-2-5gbe-ethernet-nvme-storage-and-triple-display-output): ArmSom Sige7 Revisão - A Rockchip RK3588 SBC com Ethernet dupla 2.5GbE, armazenamento NVMe e saída de vídeo tripla
- [revistamehatronika](https://magazinmehatronika.com/banana-pi-bpi-m7-a-k-a-armsom-sige7-recenzija): Armsom Sige7 comentários
- [sk](https://www.sk.rs/arhiva/clanak/33374/armsom-sige7-lici-na-bananu-ali-nije): Armsom Sige7
- [Tecnicamente inseguro](https://www.youtube.com/watch?v=Cw91DFgMFQQ): ArmSoM Sige7 vs Raspberry Pi 5: A batalha final de tabuleiro único – Quem reina supremo?
- [habr](https://habr.com/ru/companies/selectel/articles/774782/): Uma única placa que suporta 32 GB de RAM. Que tipo de dispositivo é esse?
- [Platima Tinkers](https://www.youtube.com/watch?v=dwth8_nQvG4): ArmSoM Forge1 e Sige7 - O melhor ARM SBC que já testei!
- [comparar](https://sbc.compare/18-armsom-sige7-8gb): Sige7 Comparação de benchmark em sbc.compare

## Caso de uso {#use-case}

- [Otimizando o Rockchip RK3588 SBC para Fragate NVR: descarregamento de CPU, GPU, NPU e VPU.](https://medium.com/@beegeenz/optimising-the-rockchip-rk3588-sbc-for-frigate-nvr-cpu-gpu-npu-and-vpu-offloading-ee226ee85cf1): Otimizando o Rockchip RK3588 SBC para Fragate NVR: descarregamento de CPU, GPU, NPU e VPU.


## Notas {#notes}

:::caution [Proteção Eletrostática]
1. Antes de manusear o dispositivo, certifique-se de usar uma pulseira antiestática ou tomar medidas de descarga eletrostática para evitar danos à placa de desenvolvimento.
2. A montagem deve ser realizada em ambiente seguro eletrostático, evitando operações em condições secas e de baixa umidade.
3. Quando não estiver em uso, guarde o dispositivo em um saco antiestático e mantenha-o em um ambiente com temperatura controlada e baixa umidade para evitar o acúmulo de eletricidade estática.
4. Ao manusear o dispositivo, evite atritos ou colisões para evitar a geração de eletricidade estática que pode causar danos.
5. Ao segurar o dispositivo, tente evitar o contato direto com os chips da placa-mãe para evitar danos estáticos.
6. Não conecte ou desconecte fios ou outros dispositivos enquanto o dispositivo estiver funcionando para evitar danos causados por picos elétricos.
7. Ao conectar ou desconectar as interfaces de expansão GPIO/MIPI, certifique-se de desligar a energia e desconectar o cabo de alimentação para evitar danos causados pela corrente elétrica.

:::

:::danger
perigo [Gerenciamento de calor]

Sem medidas eficazes de resfriamento, a temperatura da superfície do chip principal pode exceder 60 graus. Ao manusear o dispositivo, evite o contato direto com o SoC e os indutores de energia circundantes para evitar queimaduras. Certifique-se de que o ambiente esteja bem ventilado durante a operação para evitar o acúmulo de calor localizado, o que pode levar ao superaquecimento. Além disso, não coloque o dispositivo sob luz solar direta. Recomenda-se escolher entre o oficial [ventilador de resfriamento](./sige-active-cooling-kit), [dissipador de calor](./sige-diy-case1), ou kits de resfriamento de terceiros com base em condições de uso específicas para garantir desempenho ideal de resfriamento.

:::
