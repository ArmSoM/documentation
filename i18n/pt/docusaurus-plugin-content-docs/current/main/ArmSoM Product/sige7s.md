---
title: "ArmSoM Sige7S | RK3588S Documentação do computador de placa única"
description: "O ArmSoM-Sige7s é alimentado pelo Rockchip RK3588s, um processador octa-core 64-bit carro-chefe da nova geração. Ele apresenta uma rica variedade de interfaces de hardware, cobrindo barramentos de comunicação comumente usados ​​na indústria embarcada, como I2C, SPI, UART e CAN. Para multimídia, a porta micro HDMI suporta saída de vídeo de até 8K a 60fps. Sua CPU octa-core, com clock de até 2.4GHz, atende às necessidades diárias de multitarefa para aplicativos como servidores e gateways. O NPU integrado oferece 6 TOPS de poder de computação, melhorando significativamente o desempenho de vários algoritmos de modelo."
keywords: [armsom, armsom-sige7s, rk3588s maker kit, rockchip, rk3588s product overview]
sidebar_label: "Sige7s"
sidebar_position: 2
slug: /armsom-sige7s
image: /img/sige/sige7s-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';


import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige7s" className="armsom-section-anchor" />

<ProductIntro model="sige7s" title="Introdução do produto: Sige7s" />

Processador Rockchip RK3588S de oito núcleos · 6 TOPS NPU · Até 32 GB de RAM

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Visão geral {#overview}

O ArmSoM-Sige7s é alimentado pelo mais recente carro-chefe do Rockchip, RK3588s, processador octa-core 64-bit, com uma frequência máxima de 2.4GHz, um 6 TOPS NPU e até 32GB de RAM. 

![ArmSoM-sige7s](/img/sige/sige7s-bananer.png)

<div className="armsom-image-caption">ArmSoM-sige7s</div>


Sige7s é aplicado para várias aplicações, como PCs ARM, computação de ponta, servidores em nuvem, IA, computação em nuvem, realidade virtual/aumentada, blockchain, NVRs inteligentes e muito mais.
 

O SoC suporta decodificação de vídeo de até 8K e codificação 8K@30fps H.264/H.265; os modos reais dependem do software do sistema.

### Parâmetro chave {#key-parameter}

- **SoC**: Rockchip RK3588s
- **CPU**: 4x Cortex-A76 @ 2.4GHz + 4x Cortex-A55 @ 1.8GHz, 8nm
- **GPU**: ARM Mali-G610 MP4 
- **NPU**: Até 6 TOPS (INT8), suporta computação mista INT4/INT8/INT16
- **VPU/codec**:
  - **Decodificação de hardware**: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **Codificação de hardware**: 8K@30fps H.265 / H.264
- **RAM**: 2GB/4GB/8GB/16GB/32GB (máx. 32GB) 64bit LPDDR4/LPDDR4x
- **Armazenamento**: 16GB/32GB/64GB/128GB eMMC módulo, integrado 16MB SPI flash; veja o [64GB eMMC guia do módulo](./armsom-emmc-module) para informações de instalação e compra.
- **WIFI/BT**: IEEE 802.11a/b/g/n/ac/ax WIFI6 e BT5 
- **Tensão operacional**: Ampla tensão de entrada, 5V a 23V (±5% de tolerância)
- **Temperatura operacional**: 0°C ~ 80°C  
- **OS**: 
  - **Oficial**: Debian 12, Ubuntu 22.04
  - **3terceira festa**: Armbian, Arco Linux, openSUSE
- **PCB**: camada 12
- **Peso**: 46.6g
- **Tamanho**: 92mm × 62mm x 14.6mm

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Hardware {#hardware}

### Interface de Hardware {#hardware-interface}

![ArmSoM-Sige7s front & back](/img/sige/armsom-sige7s-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige7s frente &amp; atrás</div>

 
### Especificações de hardware {#hardware-spec}
<details>
    <summary>
        Sige7s Especificações de hardware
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
            <th><li>Rockchip RK3588s</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588s Cortex-A76 de quatro núcleos @ 2.4GHz + Cortex-A55 de quatro núcleos @ 1.8GHz, processo 8nm</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>GPU Mali-G610 MP4 (4x256 KB de cache L2)</li><li>Suporta OpenGL ES3.2 / OpenCL2.2 / Vulkan1.1</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS @ INT8 (3 núcleos NPU)</li><li>Suporta operações mistas INT4/INT8/INT16</li><li>Suporta estruturas de aprendizagem profunda: TensorFlow, MXNet, PyTorch, Caffe, Tflite, Onnx NN, Android NN, etc.</li></th>
        </tr>
         <tr>
            <th>VPU/Codec</th>
            <th><li>Decodificação de hardware: 8K @ 60fps H.265 / VP9 / AVS2, 8K @ 30fps H.264 AVC/MVC, 4K @ 60fps AV1, 1080P @ 60fps MPEG-2/-1 / VC-1 / VP8</li><li>Codificação de hardware: 8K @ 30fps H.265 / H.264</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>ISP 48MP integrado com HDR e 3DNR</li></th>
        </tr>
        <tr>
            <th>RAM</th>
            <th><li>2GB / 4GB / 8GB / 16GB / 32GB (Configuração máxima até 32GB) 64 bits LPDDR4 / LPDDR4x</li></th>
        </tr>
        <tr>
            <th>Flash</th>
            <th><li>16GB / 32GB / 64GB / 128GB eMMC</li><li>Suporta expansão de cartão MicroSD</li></th>
        </tr>
        <tr>
            <th>Rede</th>
            <th><li>Wi-Fi 6 + BT5.0 (AIC8800)</li><li>Porta Gigabit Ethernet com função PoE (requer um módulo PoE adicional)</li></th>
        </tr>
        <tr>
            <th>Saída de vídeo</th>
            <th><li>1x DP1.4 (2-Lane), suporta até 4K @ 60fps</li><li>1x HDMI 2.1, suporta até 8K @ 60fps</li><li>1x DSI (2-Lane), suporta resolução de exibição máxima de 1280×800</li></th>
        </tr>
        <tr>
            <th>Entrada de vídeo</th>
            <th><li>1 × MIPI CSI-2 (2 lanes) · IMX219 · 3280×2464 @ 15 fps</li></th>
        </tr>
        <tr>
            <th>Áudio</th>
            <th><li>1x HDMI saída de áudio</li><li>1x saída de áudio HP-OUT (fone de ouvido)</li><li>1x USB Tipo-C 3.0 (DP1.4) saída de áudio</li></th>
        </tr>
        <tr>
            <th>USB Interfaces</th>
            <th><li>2x USB 3.0 (suporta USB 3.1 Gen1) com taxas de dados de até 5Gbps</li><li>2x USB 2.0, suportando modos de alta velocidade (480Mbps), velocidade total (12Mbps) e baixa velocidade (1.5Mbps)</li></th>
        </tr>
        <tr>
            <th>40-PIN</th>
            <th><li>Totalmente compatível com o conector Raspberry Pi 40-pin, permitindo a conexão a uma ampla gama de acessórios e periféricos</li><li>Suporta UART / SPI / I2C / I2S / PWM / ADC / 5V Potência / 3.3V Potência</li></th>
        </tr>
        <tr>
            <th>Outros</th>
            <th><li>1x Conector de entrada de bateria para alimentar o chip RTC de baixa potência (LK8563S)</li><li>2x LEDs de status (o LED verde acende durante a operação normal do sistema)</li></th>
        </tr>
        <tr>
            <th>Fonte de alimentação</th>
            <th><li>Tensão de entrada de ampla faixa: 5V – 23V</li></th>
        </tr>
        <tr>
            <th>Botões</th>
            <th><li>1x Botão PWRON (suporta funcionalidade dormir/despertar)</li><li>1x Botão Maskrom (suporta entrar no modo de flash Maskrom)</li></th>
        </tr>
        <tr>
            <th>Suporte de sistema operacional</th>
            <th><li>Suporte Oficial: Debian 12, Ubuntu 22.04</li><li>Suporte de terceiros: Armbian</li></th>
        </tr>
        <tr>
            <th>Dimensões</th>
            <th><li>85 mm × 56 mm × 17 mm</li></th>
        </tr>
        <tr>
            <th>Temperatura operacional</th>
            <th><li>0°C ~ 80°C</li></th>
        </tr>
    </tbody>
</table>
</details>

### RK3588s Diagrama de blocos {#rk3588s-block-diagram}

<details>
    <summary>
        RK3588s Diagrama de blocos
    </summary>
    <img
  src="/img/sige/rk3588s.png"
  alt="rk3588s block diagram"
  className="session-details-live-video"/>
</details>

### Definições de pinos de hardware {#hardware-pin-definitions}

<details id="board-40pin">
    <summary>
        40-cabeçalho PIN
    </summary>
   


![ArmSoM SIGE7S 40Pin](/img/board-pinouts/sige7s-40pin.svg)

[Abra a pinagem em tamanho real](/img/board-pinouts/sige7s-40pin.svg)

Verificado em relação ao esquema V1.0. Os números no diagrama são pinos físicos. NC significa não conectado; DNP significa não preenchido. Funções alternativas requerem configuração de sistema correspondente; números legados GPIO não são deslocamentos de linha Linux gpiochip. O pino 7 é GPIO1_B7; PWM3_IR_M3 está no pino 12, GPIO1_A7.

Exemplos de nós de dispositivo da tabela anterior: `/dev/i2c1`, `/dev/i2c6`, `/dev/ttyS2`. Os nomes dependem do sistema operacional e da árvore de dispositivos e não são definições de pinos.

<div className='gpio_style'>

| GPIO número (legado) | Função | Pino físico | Pino físico | Função | GPIO número (legado) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 29 | GPIO0_D5 / I2C1_SDA_M2 / SPI3_CS1_M2 / I2S1_SDO3_M1 / CAN2_TX_M1 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 28 | GPIO0_D4 / I2C1_SCL_M2 / SPI3_CS0_M2 / I2S1_SDO2_M1 / CAN2_RX_M1 / PWM3_IR_M0 / PDM0_SDI2_M1 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 47 | GPIO1_B7 / SPDIF1_TX_M0 / PWM13_M2 / UART1_RX_M1 / I2C5_SDA_M3 | <div className='green'>7</div> | <div className='green'>8</div> | GPIO0_B5 / UART2_TX_M0 / I2S1_MCLK_M1 / I2C1_SCL_M0 / JTAG_TCK_M2 | 13 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | GPIO0_B6 / UART2_RX_M0 / I2S1_SCLK_M1 / I2C1_SDA_M0 / JTAG_TMS_M2 | 14 |
| 128 | GPIO4_A0 / I2S1_MCLK_M0 / SPI0_MISO_M1 / UART9_RTSN_M1 | <div className='green'>11</div> | <div className='green'>12</div> | GPIO1_A7 / PWM3_IR_M3 / SPI2_CS0_M0 / PDM1_SDI0_M1 | 39 |
| 129 | GPIO4_A1 / I2S1_SCLK_M0 / SPI0_MOSI_M1 / UART9_CTSN_M1 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 130 | GPIO4_A2 / I2S1_LRCK_M0 / SPI0_CLK_M1 | <div className='green'>15</div> | <div className='green'>16</div> | UART6_TX_M1 / GPIO1_A1 / SPI4_MOSI_M2 / I2C2_SCL_M4 | 33 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | GPIO1_A0 / UART6_RX_M1 / SPI4_MISO_M2 / I2C2_SDA_M4 | 32 |
| 42 | GPIO1_B2 / SPI0_MOSI_M2 / UART4_RX_M2 / PDM1_SDI3_M1 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | GPIO1_B1 / SPI0_MISO_M2 / PDM1_SDI2_M1 | <div className='green'>21</div> | <div className='green'>22</div> | GPIO1_B0 / SPI2_CS1_M0 / PDM1_SDI1_M1 | 40 |
| 43 | GPIO1_B3 / SPI0_CLK_M2 / UART4_TX_M2 / PDM1_CLK1_M1 | <div className='green'>23</div> | <div className='green'>24</div> | GPIO1_B4 / SPI0_CS0_M2 / UART7_RX_M2 / PDM1_CLK0_M1 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / SPI0_CS1_M2 / UART7_TX_M2 | 45 |
| 136 | GPIO4_B0 / I2C6_SDA_M3 / I2S1_SDI3_M0 / UART8_TX_M0 / SPI2_CS1_M1 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO4_B1 / I2C6_SCL_M3 / I2S1_SDO0_M0 / UART8_RX_M0 / SPI0_CS1_M1 / SPDIF1_TX_M1 | 137 |
| 131 | GPIO4_A3 / UART0_TX_M2 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 132 | GPIO4_A4 / UART0_RX_M2 / SPI2_MISO_M1 / I2C3_SCL_M2 | <div className='green'>31</div> | <div className='green'>32</div> | GPIO3_B1 / PWM2_M1 / UART2_TX_M2 | 105 |
| 133 | GPIO4_A5 / UART3_TX_M2 / I2S1_SDI0_M0 / SPI2_MOSI_M1 / I2C3_SDA_M2 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 134 | GPIO4_A6 / UART3_RX_M2 / I2S1_SDI1_M0 / SPI2_CLK_M1 / I2C5_SCL_M2 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO4_B2 / CAN1_RX_M1 / PWM14_M1 / I2S1_SDO1_M0 / UART8_RTSN_M0 / SPI0_CS0_M1 / I2C7_SCL_M3 | 138 |
| 135 | GPIO4_A7 / I2S1_SDI2_M0 / SPI2_CS0_M1 / I2C5_SDA_M2 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO4_B3 / CAN1_TX_M1 / PWM15_IR_M1 / I2S1_SDO2_M0 / UART8_CTSN_M0 / I2C7_SDA_M3 | 139 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO3_C3 / PWM15_IR_M0 / UART7_CTSN_M1 / SPI1_CS1_M1 / I2C8_SDA_M4 | 115 |

</div>


#### Funções alternativas e limites de uso {#alternate-functions-and-usage-limits}

O diagrama e a tabela incluem opções comuns UART, SPI, I2C, I2S, PWM, CAN, PDM, SPDIF e JTAG dos símbolos SoC nas folhas esquemáticas 2 e 10, mapeadas para pinos físicos por meio da folha 23. **Esses são recursos SoC configuráveis, e não uma afirmação de que todos os modos estão habilitados ou testados nesta placa.** Funções que compartilham um pino não podem operar simultaneamente. Tela dedicada, câmera, PCIe, GMAC e modos de gerenciamento de energia estão fora do escopo deste diagrama de interface comum.

| Grupo de sinal | Pinos físicos expostos no cabeçalho | Limitação |
| --- | --- | --- |
| SPI4_M2 | 16: MOSI; 18: MISSO | CLK e CS0 não são expostos aqui; esta não é uma interface SPI4 completa |
| SPI3_M2 | 5: CS0; 3: CS1 | Chip seleciona apenas, não um barramento SPI3 completo |
| SPI1_M1 | 40: CS1 | Apenas um sinal de seleção de chip |
| I2C8_M4 | 40: SDA | SCL não está exposto aqui |
| UART9_M1 | 11: RTSN; 13: CTSN | Somente controle de fluxo; TX/RX não são expostos aqui |
| UART7_M1 | 40: CTSN | Um sinal de controle de fluxo; distinto de UART7_M2 nos pinos 24/26 |
| UART2_M2 | 32: TX | RX não está exposto aqui; distinto de UART2_M0 nos pinos 8/10 |

Os pinos 3/5 passam por U34, os pinos 32/40 por U35 e os pinos 8/10 por U36 (RS0102YH8), traduzindo entre 1.8V e 3.3V. Antes de selecionar outros modos nesses pinos, verifique a direção, velocidade, carregamento e requisitos de pull-up dos tradutores. Verifique também as configurações da árvore de dispositivos e as funções integradas compartilhadas. Configure I2S/PDM com os grupos completos de relógio e sinais de dados necessários.

</details>

<details>
    <summary>
        MIPICSI
    </summary>
    
0.5mm Conector FPC (J10)

| PIN | Nome |
| :---: | :--- |
| 1 | VCC_CAM(3.3v) |
| 2 | I2C8_SDA_M2 |
| 3 | I2C8_SCL_M2 |
| 4 | CIF_CLKOUT |
| 5 | PWDN_GPIO1_A6 |
| 6 | GND |
| 7 | MIPI_CSI_RX_CLK0P |
| 8 | MIPI_CSI_RX_CLK0N |
| 9 | GND |
| 10 | MIPI_CSI_RX_D1P |
| 11 | MIPI_CSI_RX_D1N |
| 12 | GND |
| 13 | MIPI_CSI_RX_D0P |
| 14 | MIPI_CSI_RX_D0N |
| 15 | GND |
</details>

<details>
    <summary>
        MIPI DSI
    </summary>

0.5mm Conector FPC (J11)

| PIN | Nome |
| :---: | :--- |
| 1 | VCC_MIPI |
| 2 | VCC_MIPI |
| 3 | GND |
| 4 | I2C4_SDA_M3 |
| 5 | I2C4_SCL_M3 |
| 6 | GND |
| 7 | MIPI_DSI_TX1_D0P |
| 8 | MIPI_DSI_TX1_D0N |
| 9 | GND |
| 10 | MIPI_DSI_TX1_CLKP |
| 11 | MIPI_DSI_TX1_CLKN |
| 12 | GND |
| 13 | MIPI_DSI_TX1_D1P |
| 14 | MIPI_DSI_TX1_D1N |
| 15 | GND |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mm conector (J18)

|Fixar        | Tarefa  | Descrição|
 :--------: | :---------: | :--------: | 
|1          | +         | Pólo positivo      |
|2          | -         | Pólo negativo    |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Recursos {#resources}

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
            <h2>Sige7s núcleo</h2>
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
            <h2>Sige7suboot</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-sige7s.dts" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige7s linux principal</h2>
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

### Link da unidade na nuvem {#cloud-drive-link}
`Google Drive links in general`, incluindo materiais de software e materiais de hardware
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Link do Google Drive</span>
</a>

<span id="flash-images" className="armsom-section-anchor" />

### Espelho oficial {#official-mirror}

ArmSoM fornece as seguintes imagens oficiais do sistema. Selecione a pasta do produto e a versão da imagem correspondentes no drive compartilhado. [Como fazer flash de imagem](#2-choose-burning-method)📤

#### Baixar {#download}

Os seguintes sistemas foram testados e verificados pelo oficial ArmSoM:

| Logotipo | Descrição | Baixar |
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para Sige7s:** <br/>Debian 12 (Bookworm) imagens do sistema. Abra a pasta do produto correspondente na unidade compartilhada; as versões disponíveis e variantes de desktop estão listadas lá. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS para Sige7s:** <br/>Ubuntu 22.04 Imagens do sistema LTS (Jammy Jellyfish). Selecione a imagem correspondente na pasta do produto no drive compartilhado. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Sistema de Terceiros {#third-party-system}

| logotipo  | Descrição  | Baixar|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian para Sige7s:** <br/> Armbian é uma estrutura de construção de computação que permite aos usuários criar imagens prontas para uso com um kernel funcional baseado nas configurações variáveis de espaço do usuário de vários computadores de placa única. Ele fornece uma variedade de imagens pré-construídas para alguns computadores de placa única suportados, geralmente baseados em Debian ou Ubuntu. | [download de firmware armiano](https://armbian.com/boards?vendor=armsom)     |

### Recursos de hardware {#hardware-resources}

Obtenha os esquemas Sige7s, DXF e outros arquivos de hardware. `Cloud drive path: ArmSoM-Sige7s → hardware Files`

:::tip
 Histórico de alterações de versão
V1.1 
* VOL_IC: Pino da peça de troca U27/U7/U6301;
* USB：U15 de TypeC1 muda para TypeC0; CN31 de um USB3. 0 mude para USB2. 0;
* 40PIN：adicionar UARTProteção; J 2&CN2&CN32 mudam para WF0. 8;
* CAM：DEL R6352, CSI _1 I2C3 mude para I2C4；
* Módulo WIFI: AP6275S muda para AP6275P;

:::

<span id="doc-section-5" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Manual do usuário {#user-manual}

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="getting-started" className="armsom-section-anchor" />

### 1. Primeiros passos {#1-preparation-for-getting-started}

Se já houver um sistema inicializável instalado, prepare a fonte de alimentação e os acessórios para o acesso pretendido. Para instalar um novo sistema, escolha eMMC ou microSD e descarregue a imagem para o seu modelo.

#### Ferramentas prontas {#tools-ready}

| Utilização | Material necessário |
| --- | --- |
| Gravar a eMMC | Um módulo eMMC instalado, um computador e um cabo de dados USB-A macho para USB-A macho. Ligue o computador à porta USB 3.0 azul superior (a mais afastada da placa) e ligue a alimentação USB-C em separado. Separe um jumper ou um fio Dupont para unir os pinos de gravação. |
| Arrancar por microSD | Um computador, um leitor de cartões e um cartão microSD (TF) de pelo menos 8 GB, classe 10 ou superior. |
| Ambiente de trabalho local | Um monitor HDMI ou DisplayPort com cabo ou adaptador HDMI ou Mini DisplayPort adequado, um teclado USB e um rato. |
| Acesso remoto por SSH | Na configuração inicial, defina o nome do sistema e a conta de utilizador, configure a rede e ative o SSH. Para uma ligação com fios, prepare um cabo Ethernet. |

**Cartões SanDisk testados pela ArmSoM**

8 GB classe 10, 32 GB para desenvolvimento, 32 GB para câmaras de bordo ou de vigilância em funcionamento contínuo e 128 GB microSDXC classe 10 (48 MB/s).

**Acessórios opcionais**

- Pode utilizar um módulo de câmara IMX219, um ecrã DSI Waveshare de 7 polegadas (800 × 480) ou auscultadores com microfone e ficha de 3,5 mm.

#### Fonte de alimentação {#power-supply}

A tabela abaixo mostra as especificações de energia necessárias para alimentar o ArmSoM-Sige7s. Você pode usar qualquer fonte de alimentação de alta qualidade que forneça o modo de energia correto.

| Modelo | Fonte de alimentação recomendada (tensão/corrente)  | Modo de fonte de alimentação
| ---- | :---: | --- |
| Sige7s | 5V/3A |  USB Tipo-C |


Conecte a alimentação na porta identificada como "POWER IN" e certifique-se de usar a porta correta!

#### Conta necessária para fazer login {#account-needed-to-log-in}
| Nome de usuário | Senha
| :----: | :----: |
| root | root | 
| armsom | armsom | 

#### Acessórios {#accessories}

<div class="cards cards--two-column">
<a href="./armsom-camera-module2" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module2.webp')} alt="Camera Module 2" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 2</h2>
        <p>Módulo de câmera MIPI CSI-2 de 8 megapixels com sensor Sony IMX219.</p>
    </div>
</div>
</a>

<a href="./armsom-emmc-module" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/emmc-module.webp')} alt="64GB eMMC" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>64GB eMMC</h2>
        <p>Módulo eMMC removível de 64 GB para Sige7S.</p>
    </div>
</div>
</a>

<a href="#314-mipi-dsi" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/general-tutorial/display-7-hd-sige7s.jpg')} alt="Waveshare 7-inch DSI" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Waveshare 7-inch DSI</h2>
        <p>Conexão e configuração da tela DSI de 800 × 480.</p>
    </div>
</div>
</a>
</div>

### 2. Opções de gravação {#2-choose-burning-method}

<FlashOptions model="sige7s" />
ArmSoM-sige7s suporta inicialização a partir de eMMC ou cartão SD. Abaixo, apresentaremos duas maneiras de atualizar o firmware em eMMC ou cartão SD e como apagar o Flash SPI.

<span id="emmc-flashing" className="armsom-section-anchor" />

<span id="flash-emmc" className="armsom-section-anchor" />

#### 2.1 Gravar a imagem na eMMC via USB {#21-flash-the-firmware-to-the-emmc}
- Para entrar no modo Maskrom, conecte Maskrom a GND com um jumper ou um cabo Dupont fêmea-fêmea. Para o modo Loader, conecte Recovery a GND da mesma forma.
- Conecte o computador à **porta superior do conector duplo USB 3.0 azul** (a mais distante da placa) com um cabo de dados USB-A para USB-A. Conecte a fonte de alimentação à porta USB-C marcada como POWER IN.

<div className="sige7s-flash-figure">

[![Conexões da Sige7S para gravação. A porta USB 3.0 superior conecta-se ao computador e a USB-C fornece alimentação. Da esquerda para a direita, os pinos do jumper são Loader (Recovery), GND e Maskrom.](/img/sige/sige7s-flashing.webp)](/img/sige/sige7s-flashing.webp)

</div>

                                                                                        
1. Depois de conectar tudo conforme descrito acima, vamos primeiro instalar o driver USB. Abra o RK Driver Assistant e siga as etapas ①②③:           

<div className="sige7s-flash-figure">

![armsom-sige7s-usb-driver](/img/general-tutorial/armsom-sige7s-usb-driver_en.png)

<div className="armsom-image-caption">armsom-sige7s-usb-driver</div>

</div>


2. Após instalar o driver, abra a ferramenta de flashing RKDevTool e verifique qual modo é reconhecido em ④. Se mostrar o modo Maskrom ou o modo Loader, você pode clicar em ① para selecionar o firmware, depois clicar em ② para atualizar e continuar até que a barra de informações à direita mostre que a atualização do firmware foi concluída.                                  

<div className="sige7s-flash-figure">

![armsom-sige7s-rkdevtool](/img/general-tutorial/armsom-sige7s-rkdevtool_en.png)

<div className="armsom-image-caption">armsom-sige7s-rkdevtool</div>

</div>


3. Se o local marcado ④ acima mostrar 'Dispositivo ADB encontrado' e você quiser mudar para o modo intermitente, clique no botão ③ na imagem até mostrar 'Mudar para Rockusb com sucesso'. Espere um momento e você verá ④ exibido como modo Maskrom ou modo Loader. Neste ponto, você pode voltar à etapa dois para atualizar o firmware.             

<div className="sige7s-flash-figure">

![armsom-sige7s-returnmode](/img/general-tutorial/armsom-sige7s-returnmode_en.png)

<div className="armsom-image-caption">armsom-sige7s-returnmode</div>

</div>


<span id="flash-sd" className="armsom-section-anchor" />

#### 2.2 Gravar a imagem no microSD com um leitor de cartões {#22-flash-the-firmware-to-the-sd-card}
- Insira o cartão SD no leitor de cartão SD, conecte-o ao computador e clique duas vezes para executar SD_Firmware_Tool.exe e siga as etapas ①②③:                                             

<div className="sige7s-flash-figure">

![armsom-sige7s-sdflash](/img/general-tutorial/armsom-sige7s-sdflash_en.png)

<div className="armsom-image-caption">armsom-sige7s-sdflash</div>

</div>


<span id="flash-erase" className="armsom-section-anchor" />

#### 2.3 Apagar a memória flash SPI {#23-erase-spi-flash}
- Às vezes você pode encontrar falhas ou anomalias na atualização do firmware, ou dados de inicialização restantes no eMMC ou SPI Nor Flash interferindo na inicialização do novo sistema. Nesses casos, podemos tentar primeiro apagar os dados do Flash para forçar o dispositivo no modo Maskrom e, em seguida, recarregar o firmware. Você pode fazer isso da seguinte maneira:                                         

1. ① Abra a ferramenta de gravação RKDevTool, ② selecione Recursos Avançados, ③ escolha o firmware MiniLoaderAll.bin, ④ clique em Download e espere que termine.

<div className="sige7s-flash-figure">

![armsom-sige7s-loadbin](/img/general-tutorial/armsom-sige7s-loadbin_en.png)

<div className="armsom-image-caption">armsom-sige7s-loadbin</div>

</div>


2. ⑤ Selecione o dispositivo de armazenamento como SPINOR, ⑥ clique em alternar armazenamento, ⑦ clique em apagar tudo e espere até que o apagamento seja concluído         

<div className="sige7s-flash-figure">

![armsom-sige7s-eraseflash](/img/general-tutorial/armsom-sige7s-eraseflash_en.png)

<div className="armsom-image-caption">armsom-sige7s-eraseflash</div>

</div>



## Testes de interfaces e desempenho {#interface-performance-tests}

### 3. Uso da interface {#3-interface-usage}

Se esta é a primeira vez que você usa o produto ArmSoM-Sige7s, familiarize-se primeiro com as interfaces de hardware do produto para poder entender melhor o conteúdo a seguir.

| Interfaces de hardware  | [Sige7s](./armsom-sige7s#hardware-interface) |
| --------------- | ----- | 

<span id="debug-uart" className="armsom-section-anchor" />

#### 3.1 Depurando a porta serial {#31-debugging-the-serial-port}

Conecte o cabo serial USB para TTL ao soquete 40 na placa, conforme mostrado:

![armsom-sige7s-debug](/img/sige/armsom-sige7s-debug.jpg)

<div className="armsom-image-caption">armsom-sige7s-debug</div>


| Sige7s   | Conexão | Módulo de porta serial |
| -------- | ----- | ------ |
| **GND(Pino6)** | ---> | GND |
| **TX (Pino 8)**  | ---> | RX |
| **RX (Pino 10)** | ---> | TX |

:::tip

Parâmetros de comunicação serial
 - Taxa de porta: 1500000
 - Bits de dados: 8
 - Posição de parada: 1
 - Bits de soma de verificação: Nenhum
 - Controle de fluxo: Nenhum

:::

#### 3.2 Porta Ethernet {#32-ethernet-port}

1. Primeiro, conecte uma extremidade do cabo Ethernet na porta Ethernet ArmSoM-Sige7s e conecte a outra extremidade ao roteador, certificando-se de que a rede esteja funcionando corretamente.
2. Depois que o sistema for iniciado, ele atribuirá automaticamente um endereço IP à placa Ethernet via DHCP, nenhuma outra configuração será necessária.
3. O comando para verificar o endereço IP no sistema Linux de ArmSoM-Sige7s é mostrado abaixo, onde enP4p65s0 é o nome do dispositivo da placa Ethernet.

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: dummy0: <BROADCAST,NOARP> mtu 1500 qdisc noop state DOWN group default qlen 1000
    link/ether e2:98:22:4b:3e:f1 brd ff:ff:ff:ff:ff:ff
3: enP4p65s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 00:55:7b:b5:7d:f7 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.132/24 brd 192.168.1.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 43178sec preferred_lft 43178sec
    inet6 fd45:d3b4:e549::467/128 scope global dynamic noprefixroute
       valid_lft 43176sec preferred_lft 43176sec
    inet6 fd45:d3b4:e549:0:3ea4:eaca:17e4:ad67/64 scope global dynamic noprefixroute
       valid_lft 5377sec preferred_lft 2677sec
    inet6 fe80::465b:fc4c:ca13:37e4/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
```
Existem três maneiras de verificar o endereço IP após iniciar ArmSoM-Sige7s:

- Conecte um monitor HDMI ou DP, faça login no sistema e use o terminal para digitar o comando 'ip a' para verificar o endereço IP
- Conecte-se ao [depurar porta serial](#31-debugging-the-serial-port) e digite o comando 'ip a' no terminal para verificar o endereço IP
- Se você não tiver uma porta serial de depuração ou um monitor HDMI, ainda poderá verificar o endereço IP da porta de rede ArmSoM-Sige7s através da interface de gerenciamento do roteador. No entanto, muitas pessoas muitas vezes não conseguem ver o endereço IP ArmSoM-Sige7s desta forma. Se você não consegue ver, o método de depuração é o seguinte:
    - Primeiro, verifique se o sistema Linux iniciou normalmente. Se a luz verde em ArmSoM-Sige7s estiver constante, geralmente significa que ele foi iniciado corretamente. Se apenas a luz vermelha estiver acesa, significa que o sistema não foi iniciado corretamente. 
    - Verifique se o cabo de rede está conectado corretamente ou tente um cabo diferente.
    - Tente outro roteador. Problemas de roteador são bastante comuns, como o roteador não atribuir um endereço IP corretamente ou mesmo se tiver atribuído um endereço IP, você pode não vê-lo no roteador.
    - Se você não tiver outro roteador, você terá que conectar um monitor HDMI ou usar a porta serial de depuração para verificar o endereço IP.

:::tip

Outra coisa a notar é que ArmSoM-Sige7s atribui automaticamente endereços IP via DHCP, portanto nenhuma configuração é necessária.

:::


4. Use a ferramenta ping para verificar se a rede está conectada.

O comando para testar a conectividade de rede é o seguinte, e o comando ping pode ser interrompido usando o atalho Ctrl+C.
```bash
armsom@armsom:~$ sudo ping -I enP4p65s0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.132 enP4p65s0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=2 ttl=47 time=157 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=7 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=11 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=12 ttl=47 time=158 ms
^C
--- www.wshifen.com ping statistics ---
12 packets transmitted, 5 received, 58.3333% packet loss, time 11087ms
rtt min/avg/max/mdev = 155.723/156.571/157.717/0.699 ms
```
:::tip

Apenas usuários regulares precisam usar o sudo; o usuário root não.

:::

#### 3.3 WIFI {#33-wifi}

ArmSoM-Sige7s é um módulo WiFi integrado e antena, sem necessidade de um dispositivo de rede externo ou antena externa.

**A imagem da versão do servidor se conecta ao Wi-Fi via comando**

1. Primeiro, faça login no sistema Linux; existem três maneiras de fazer isso:
 - Se ArmSoM-Sige7s estiver conectado a um cabo de rede, você poderá usar SSH para fazer login remotamente no sistema Linux.
 - Se ArmSoM-Sige7s estiver conectado a uma porta serial de depuração, você poderá usar um terminal serial para efetuar login no sistema Linux.
 - Se ArmSoM-Sige7s estiver conectado a um monitor HDMI, você poderá efetuar login no sistema Linux através do terminal exibido em HDMI.

2. Use o comando nmcli dev wifi para verificar pontos de acesso Wi-Fi próximos

```bash
# 1. Open the WIFI
armsom@armsom:~$ sudo nmcli r wifi on
# 2. Scan WIFI
armsom@armsom:~$ sudo nmcli dev wifi
# 3. Connect to WIFI network
armsom@armsom:~$ sudo nmcli dev wifi connect "wifi_name" password "wifi_password"
```

![wifi-nmcli-scan](/img/general-tutorial/sige6-wifi.png)

<div className="armsom-image-caption">wifi-nmcli-scan</div>


3. Use o comando nmcli para conectar-se a um Wi-Fi digitalizado

 - Mude wifi_name para o nome do ponto de acesso Wi-Fi ao qual deseja se conectar
 - Altere wifi_passwd para a senha do ponto de acesso Wi-Fi ao qual deseja se conectar

```bash
armsom@armsom:~$ sudo nmcli dev wifi connect "wifi_name" password "wifi_password"
Device 'wlan0' successfully activated with '31dbde81-1528-4d2b-839b-422cf88cb7d4'.
```

4. Pode verificar o endereço IP do Wi-Fi com o comando 'ip addr show wlan0'.

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.205/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43029sec preferred_lft 43029sec
    inet6 fd45:d3b4:e549::468/128 scope global dynamic noprefixroute
       valid_lft 43028sec preferred_lft 43028sec
    inet6 fd45:d3b4:e549:0:20df:5d70:a5e:c43c/64 scope global dynamic noprefixroute
       valid_lft 5229sec preferred_lft 2529sec
    inet6 fe80::86c0:175a:be0d:28e1/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

5. Você pode usar o comando ping para testar a conectividade da rede Wi-Fi e interrompê-lo pressionando Ctrl + C.

```bash
armsom@armsom:~$ sudo ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.205 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=193 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=4 ttl=47 time=161 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=5 ttl=47 time=169 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=6 ttl=47 time=162 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 5047ms
rtt min/avg/max/mdev = 160.909/171.260/193.269/13.133 ms
```

6.Depois de usar o Wi-Fi, se quiser se desconectar, você pode executar o seguinte comando, onde wifi_name é o nome do Wi-Fi ao qual você está conectado.
```bash
armsom@armsom:~$ sudo nmcli con down "wifi_name"
Connection 'wifi_name' successfully deactivated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/3)
```


**A imagem da edição do servidor se conecta através de uma interface gráfica WIFI**

1. Existem três maneiras de fazer login em um sistema Linux
- Se a placa de desenvolvimento estiver conectada a um cabo de rede, você poderá fazer login no sistema Linux remotamente via SSH. 
- Se a placa de desenvolvimento tiver uma porta serial de depuração conectada, você pode usar um terminal serial para fazer login no sistema Linux (use MobaXterm para o software serial, o minicom não pode exibir a interface gráfica). 
- Se a placa de desenvolvimento estiver conectada a um monitor HDMI, você poderá efetuar login no sistema Linux através do terminal exibido em HDMI.

2. Digite o comando ‘nmtui’ na linha de comando para abrir a interface de conexão Wi-Fi.

![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

<div className="armsom-image-caption">wifi-nmcli</div>


```bash
armsom@armsom:~$ sudo nmtui
```

3. Selecione 'Ativar uma conexão' e pressione Enter

![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

<div className="armsom-image-caption">conexão wifi-nmcli</div>


4. Escolha o ponto de acesso Wi-Fi ao qual deseja se conectar e digite a senha. Uma vez conectado, um '*' aparecerá na frente do nome do Wi-Fi.

![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

<div className="armsom-image-caption">wifi-nmcli-sucesso</div>


5. Pode verificar o endereço IP do Wi-Fi com o comando 'ip addr show wlan0'.

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.205/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43029sec preferred_lft 43029sec
    inet6 fd45:d3b4:e549::468/128 scope global dynamic noprefixroute
       valid_lft 43028sec preferred_lft 43028sec
    inet6 fd45:d3b4:e549:0:20df:5d70:a5e:c43c/64 scope global dynamic noprefixroute
       valid_lft 5229sec preferred_lft 2529sec
    inet6 fe80::86c0:175a:be0d:28e1/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

6. Você pode usar o comando ping para testar a conectividade da rede Wi-Fi e interrompê-lo pressionando Ctrl + C.

```bash
armsom@armsom:~$ sudo ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.205 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=193 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=4 ttl=47 time=161 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=5 ttl=47 time=169 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=6 ttl=47 time=162 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 5047ms
rtt min/avg/max/mdev = 160.909/171.260/193.269/13.133 ms

```

**Métodos de teste para a imagem da versão desktop**

1. Clique no ícone de configuração de rede no canto superior direito da área de trabalho [Rede disponível]. Ao testar o Wi-Fi, não conecte um cabo Ethernet.
2. Depois de se conectar ao Wi-Fi, você pode abrir o navegador para verificar se consegue acessar a internet.

![wifi-desktop-sig7s](/img/general-tutorial/wifi-desktop-sig7s.jpg)

<div className="armsom-image-caption">wifi-desktop-sig7s</div>


**Configurações de rede**
<div class="cards">
<a href="./getting-start/startup/#43-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>Método de login</h2>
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


#### 3.4BT {#34-bt}
1. Antes de usar o recurso Bluetooth, vamos primeiro verificar se o nó do dispositivo Bluetooth existe para garantir que o Bluetooth seja inicializado corretamente.
```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: UART
        BD Address: 0C:CD:D0:E0:96:D4  ACL MTU: 1021:9  SCO MTU: 255:4
        UP RUNNING
        RX bytes:918 acl:0 sco:0 events:71 errors:0
        TX bytes:5480 acl:0 sco:0 commands:71 errors:0
        Features: 0xbf 0xee 0xcd 0xfe 0xd8 0x3f 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV3
        Link policy: RSWITCH SNIFF
        Link mode: PERIPHERAL ACCEPT
        Name: 'armsom'
        Class: 0x7c0000
        Service Classes: Rendering, Capturing, Object Transfer, Audio, Telephony
        Device Class: Miscellaneous,
        HCI Version: 5.2 (0xb)  Revision: 0x14
        LMP Version: 5.2 (0xb)  Subversion: 0x14
        Manufacturer: RivieraWaves S.A.S (96)
```

2. Em seguida, você pode usar o bluetoothctl para conectar o Bluetooth.

<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

```bash
armsom@armsom:~$ bluetoothctl
Agent registered
1. Enable Bluetooth controller
[bluetooth]# power on    
Changing power on succeeded
2. Set the controller to be discoverable
[bluetooth]# discoverable on
Changing discoverable on succeeded
[CHG] Controller 0C:CD:D0:E0:96:D4 Discoverable: yes
3. Set the controller to pairable
[bluetooth]# pairable on
Changing pairable on succeeded
4. Turn on Bluetooth device scanning
[bluetooth]# scan on
Discovery started
[NEW] Device 53:18:0C:5D:37:D7 53-18-0C-5D-37-D7
[CHG] Device 5E:16:CF:E1:CF:8A RSSI: -79
[NEW] Device 24:2A:EA:61:0F:28 Donleon  # Jot down the MAC address of the device you want to connect
[NEW] Device 20:45:30:42:40:8A V9
5. Turn off scanning
[bluetooth]# scan off
Discovery stopped
[CHG] Device 24:2A:EA:61:0F:28 RSSI is nil
[CHG] Controller 0C:CD:D0:E0:96:D4 Discovering: no
6. Set this device as a trusted device
[bluetooth]# trust 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Trusted: yes  
Changing 24:2A:EA:61:0F:28 trust succeeded
7. Pair with the device via MAC address
[bluetooth]# pair 24:2A:EA:61:0F:28
Attempting to pair with 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Request confirmation
[agent] Confirm passkey 514608 (yes/no): yes     # Enter yes here, and you also need to confirm the pairing on your phone
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes
[CHG] Device 24:2A:EA:61:0F:28 Paired: yes
Pairing successful    # When it shows pairing successful here, we can exit (might need to wait a bit)
8. Connect Bluetooth device
[bluetooth]# connect 24:2A:EA:61:0F:28
Attempting to connect to 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Connection successful
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes  # Just show that the connection is successful here
9. View paired devices
[Donleon]# devices
Device 24:2A:EA:61:0F:28 Donleon
10. Check the details of a device
[Donleon]# info 24:2A:EA:61:0F:28
11. Remove a device
[Donleon]# remove 24:2A:EA:61:0F:28
12. Exit
[Donleon]# exit
```

</details>

Verifique se o seu telefone está emparelhado com a placa de desenvolvimento nas configurações de Bluetooth:            
![sige7s-bt-pair](/img/general-tutorial/sige7s-bt-pair_en.png)

<div className="armsom-image-caption">par sige7s-bt</div>


Após uma conexão bem-sucedida, aparece conectado no telefone:         
![sige7s-bt-connect](/img/general-tutorial/sige7s-bt-connect_en.png)

<div className="armsom-image-caption">sige7s-bt-connect</div>


#### 3.5 HDMI&DP {#35-hdmidp}
Existem duas maneiras de conectar o Sige7s a um monitor HDMI ou DP:

| Interface integrada | HDMI fora | DP fora |
| :-------: | :-----: | :------: |
| Resolução  | 8Kp60 | 4Kp60 |

##### 1. Use um cabo Micro HDMI para conectar a porta de saída HDMI do Sige7s e do monitor HDMI {#1-use-a-micro-hdmi-cable-to-connect-the-hdmi-out-port-of-the-sige7s-and-the-hdmi-monitor}
- Use um cabo de barramento Micro HDMI a HDMI (requer um cabo duplo HDMI adicional).               
![sige7s-MicroHDMI-a](/img/general-tutorial/sige7s-MicroHDMI-a.jpg)

<div className="armsom-image-caption">sige7s-MicroHDMI-a</div>


- Use um cabo público Micro HDMI para HDMI (pode conectar diretamente às telas HDMI)                              
![sige7s-MicroHDMI-b](/img/general-tutorial/sige7s-MicroHDMI-b.jpg)

<div className="armsom-image-caption">sige7s-MicroHDMI-b</div>


##### 2. Use um cabo Mini DP para conectar a porta de saída DP do Sige7s e o monitor HDMI ou monitor DP: {#2-use-a-mini-dp-cable-to-connect-the-sige7ss-dp-out-port-and-the-hdmi-monitor-or-dp-monitor}
- Usando um Mini DP ativo para cabo macho HDMI (pode ser conectado diretamente à tela HDMI)                                                              
![sige7s-MiniDP-a](/img/general-tutorial/sige7s-MiniDP-a.jpg)

<div className="armsom-image-caption">sige7s-MiniDP-a</div>


- Use um barramento Mini DP para DP (requer um cabo DP duplo adicional)                                                                            
![sige7s-MiniDP-b](/img/general-tutorial/sige7s-MiniDP-b.jpg)

<div className="armsom-image-caption">sige7s-MiniDP-b</div>


##### 3. Após iniciar o sistema Linux, se o monitor exibir imagens, significa que HDMI e as portas DP estão funcionando normalmente {#3-after-starting-the-linux-system-if-the-monitor-outputs-images-it-means-hdmi-and-dp-ports-are-working-normally}

:::tip
- Muitos laptops têm portas HDMI, mas suas portas HDMI geralmente fornecem apenas funções de saída e não possuem funcionalidade HDMI IN, o que significa que não podem exibir as saídas HDMI de outros dispositivos na tela do laptop.
- Se HDMI não for exibido, verifique primeiro se o sistema que você está usando é a versão desktop; se for a versão do servidor, apenas o terminal fica visível
- O cabo Mini DP para HDMI deve estar ativo e não pode ser passivo

:::

#### 3.6 USB {#36-usb}

|  Modelo  |Sige7s |
| ----- |  ----- | 
| USB   |  2x USB3.0, 2x USB2.0 |

:::info
informações
As portas USB permitem conectar um hub USB para expandir o número de portas USB.

:::

##### Conecte um mouse ou teclado USB para teste {#connect-a-usb-mouse-or-keyboard-for-testing}
1. Insira o teclado USB na porta USB do Sige7s
2. Conecte o Sige7s a um HDMI ou monitor DP
3. Se o mouse ou teclado funcionar corretamente, o sistema operacional significa que a porta USB está funcionando corretamente (o mouse só pode ser usado em sistemas desktop).

##### Testando conectando USB dispositivos de armazenamento {#testing-by-connecting-usb-storage-devices}
1. Primeiro, insira uma unidade USB ou disco rígido externo USB na porta USB do ArmSoM-Sige7s
2. Se você vir a saída do sdX executando o seguinte comando, significa que a unidade USB foi reconhecida com sucesso
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. Você pode usar o comando mount para montar a unidade USB em /mnt e, em seguida, visualizar os arquivos na unidade USB

```bash
armsom@armsom:~$ mkdir -p /test
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. Após a montagem, você pode usar o comando df -h para verificar o uso da capacidade da unidade USB e os pontos de montagem

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /test
```

##### USB Câmera {#sige7s-usb-camera}

1. Conecte uma câmera USB compatível com UVC a uma porta USB host de Sige7s.

2. Use `v4l2-ctl --list-devices` para identificar o nó de captura da câmera USB. Este exemplo usa `/dev/video40`.
```bash
v4l2-ctl --list-devices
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

#### 3.7 Slot para cartão Micro SD {#37-micro-sd-card-slot}

O Sige7s vem com um slot para cartão microSD padrão, usado principalmente como disco de inicialização do sistema ou para expandir o espaço de armazenamento.

1. Ao usar um cartão SD como disco de inicialização do sistema, basta inserir o cartão de inicialização SD preparado no slot para cartão Micro SD antes de ligar e, em seguida, ligar. O Sige7s priorizará a inicialização a partir do cartão SD.

2. Ao usar um cartão SD para expandir o espaço de armazenamento, você pode seguir estas etapas. Primeiro, verifique o log de inserção do cartão SD:
```bash
armsom@armsom:~$ [  293.228591] mmc_host mmc1: Bus speed (slot 0) = 148500000Hz (slot req 150000000Hz, actual 148500000HZ div = 0)
[  293.309039] dwmmc_rockchip fe2c0000.mmc: Successfully tuned phase to 155
[  293.309114] mmc1: new ultra high speed SDR104 SDHC card at address 0001
[  293.310505] mmcblk1: mmc1:0001 ASTC 7.44 GiB
[  293.326321]  mmcblk1: p1 p2
```
Pelas informações de saída, pode-se observar que o sistema reconheceu o cartão SD inserido (mmcblk1, capacidade 7.44 GiB, partições p1 e p2), e então confirmamos as informações do dispositivo do cartão SD

```bash
armsom@armsom:~$ sudo fdisk -l /dev/mmcblk1
Disk /dev/mmcblk1: 7.44 GiB, 7990149120 bytes, 15605760 sectors
Units: sectors of 1 * 512 = 512 bytes
Sector size (logical/physical): 512 bytes / 512 bytes
I/O size (minimum/optimal): 512 bytes / 512 bytes
Disklabel type: gpt
Disk identifier: BDFDC9CF-2FC3-46BB-AF10-C9DF254BB1E2

Device           Start      End  Sectors  Size Type
/dev/mmcblk1p1   32768  1081343  1048576  512M Linux extended boot
/dev/mmcblk1p2 1081344 15605726 14524383  6.9G Linux filesystem
```
Você pode ver que a partição do sistema de arquivos é /dev/mmcblk1p2. A seguir, anexamos nosso cartão SD da seguinte maneira

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/sdcard
armsom@armsom:~$ sudo mount /dev/mmcblk1p2 /mnt/sdcard
[  491.938107] EXT4-fs (mmcblk1p2): recovery complete
[  491.939897] EXT4-fs (mmcblk1p2): mounted filesystem with ordered data mode. Quota mode: disabled.
mount: (hint) your fstab has been modified, but systemd still uses
       the old version; use 'systemctl daemon-reload' to reload.
armsom@armsom:~$ df -h /mnt/sdcard
Filesystem      Size  Used Avail Use% Mounted on
/dev/mmcblk1p2  6.8G  6.6G     0 100% /mnt/sdcard
armsom@armsom:~$ cd /mnt/sdcard/
armsom@armsom:~$ ls
bin   dev  home  lost+found  mnt  proc  run   snap  swapfile  tmp  var
boot  etc  lib   media       opt  root  sbin  srv   sys       usr
```

#### 3.8 Áudio {#38-audio}

##### 1. Verifique a placa de som no sistema. {#1-check-the-sound-card-in-the-system}

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchipdp0 [rockchip-dp0], device 0: rockchip-dp0 spdif-hifi-0 [rockchip-dp0 spdif-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 1: rockchiphdmi0 [rockchip-hdmi0], device 0: rockchip-hdmi0 i2s-hifi-0 [rockchip-hdmi0 i2s-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 2: rockchipes8316c [rockchip,es8316-codec], device 0: dailink-multicodecs ES8316 HiFi-0 [dailink-multicodecs ES8316 HiFi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```
Entre as informações listadas da placa de som, `card 2: rockchipes8316c` é o codec de áudio es8316 integrado, usado para entrada e saída de fone de ouvido 3.5mm (microfone) e saída (reprodução de áudio).

##### 2. Habilitar serviços de áudio {#2-enable-audio-services}
Antes de testar a gravação e a reprodução, primeiro executamos o seguinte comando para automatizar a configuração de áudio
```bash
armsom@armsom:~$ sudo systemctl start es8316-audio-setup
```

##### 3. Gravar áudio {#3-record-audio}
Este recurso requer que os fones de ouvido suportem a funcionalidade do microfone e gravem áudio usando o comando arecord.
```bash
armsom@armsom:~$ arecord -D hw:2,0 -f S16_LE -r 44100 -c 2 -d 5 /tmp/record.wav
Recording WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
```
##### 4. Reproduzir áudio {#4-play-audio}
```bash
armsom@armsom:~$ aplay -D hw:2,0 /tmp/record.wav
Playing WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
```

#### 3.9 40 PIN {#39-40-pin}

A Sige oferece um soquete 40-pin GPIO compatível com a maioria das aplicações de sensores do mercado.

##### método de fiação-armbian {#wiring-armbian-method}

Baixe o código wireOP para a placa de desenvolvimento. [fiação-armbian](https://github.com/ArmSoM/wiring-armbian)

- Depois de baixar o código wireOP, primeiro compile e instale-o e, em seguida, execute o seguinte comando:
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ ./build clean
armsom@armsom:~$ ./build
```

- Após a compilação, a saída do comando test gpio readall é a seguinte
```bash
 armsom@armsom:~$ gpio readall
 +------+-----+----------+--------+---+  ArmSoM-Sige7s +---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |   29 |   0 | I2C1_SDA |   ALT9 | 1 |  3 || 4  |   |        | 5V       |     |      |
 |   28 |   1 | I2C1_SCL |   ALT9 | 1 |  5 || 6  |   |        | GND      |     |      |
 |   47 |   2 | GPIO1_B7 |   ALT3 | 0 |  7 || 8  | 1 | ALT10  | UART2_TX | 3   | 13   |
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | UART2_RX | 4   | 14   |
 |  128 |   5 | GPIO4_A0 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO1_A7 | 6   | 39   |
 |  129 |   7 | GPIO4_A1 |     IN | 0 | 13 || 14 |   |        | GND      |     |      |
 |  130 |   8 | GPIO4_A2 |     IN | 0 | 15 || 16 | 1 | ALT10  | UART6_TX | 9   | 33   |
 |      |     |     3.3V |        |   | 17 || 18 | 1 | ALT10  | UART6_RX | 10  | 32   |
 |   43 |  11 |  SPI0_TX |     IN | 0 | 19 || 20 |   |        | GND      |     |      |
 |   42 |  12 |  SPI0_RX |     IN | 0 | 21 || 22 | 1 | IN     | GPIO1_B0 | 13  | 40   |
 |   44 |  14 | SPI0_CLK |     IN | 1 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 45   |
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 46   |
 |  136 |  17 | I2C6_SDA |   ALT9 | 1 | 27 || 28 | 1 | ALT9   | I2C6_SCL | 18  | 137  |
 |  131 |  19 | GPIO4_A3 |     IN | 0 | 29 || 30 |   |        | GND      |     |      |
 |  132 |  20 | GPIO4_A4 |     IN | 0 | 31 || 32 | 1 | ALT11  | PWM2     | 21  | 105  |
 |  133 |  22 | GPIO4_A5 |     IN | 0 | 33 || 34 |   |        | GND      |     |      |
 |  134 |  23 | GPIO4_A6 |     IN | 0 | 35 || 36 | 1 | IN     | GPIO4_B2 | 24  | 138  |
 |  135 |  25 | GPIO4_A7 |     IN | 0 | 37 || 38 | 1 | IN     | GPIO4_B3 | 26  | 139  |
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | GPIO3_C3 | 27  | 115  |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+  ArmSoM-Sige7s +---+--------+----------+-----+------+
```

- Defina a porta GPIO como modo de saída, onde o terceiro parâmetro requer o índice WPI correspondente ao pino de entrada

```bash
armsom@armsom:~$ gpio mode 5 out
```

- Leia o status do nível atual do pino correspondente
```bash
armsom@armsom:~$ gpio read 5
0
```

- Defina a saída da porta GPIO para um nível alto. Após a configuração, você pode usar um multímetro para medir a tensão nos pinos. Se for 3.3V, significa que a configuração de alto nível foi bem-sucedida

```bash
armsom@armsom:~$ gpio write 5 1
armsom@armsom:~$ gpio read 5
1
```

- Defina a saída da porta GPIO como baixa. Após a configuração, você pode usar um multímetro para medir a tensão nos pinos. Se for 0V, significa que o nível baixo foi definido com sucesso
```bash
armsom@armsom:~$ gpio write 5 0
armsom@armsom:~$ gpio read 5
0
```                                 
- As outras configurações de pinos são semelhantes; basta alterar o número de série do wPi para corresponder ao número de série do pino

#### 3.10LED RGB {#310-rgb-led}

O Sige7s possui um usuário (luz verde) e um indicador de energia (luz vermelha).

- Luz do usuário Por padrão, ela está desligada e pode ser controlada pelo usuário.

- Luz indicadora de energia Por padrão, seu modo sempre ligado significa que o sistema está funcionando normalmente.

As luzes do usuário podem ser controladas via comando

```bash
armsom@armsom:~$ echo 1 | sudo tee /sys/class/leds/led2-green-usr/brightness （Light up）
armsom@armsom:~$ echo 0 | sudo tee /sys/class/leds/led2-green-usr/brightness （Close）
armsom@armsom:~$ echo heartbeat | sudo tee /sys/class/leds/led2-green-usr/trigger （Heartbeat light）
```

#### 3.12 RTC {#312-rtc}

- O Sige7s integra um chip de relógio RTC **LK8563** dentro do tabuleiro. 

```bash
armsom@armsom:~$ dmesg | grep -w rtc
[    1.774649] rtc-hym8563 6-0051: rtc information is invalid
[    1.783043] rtc-hym8563 6-0051: registered as rtc0
[    1.784043] rtc-hym8563 6-0051: setting system clock to 2021-01-01T12:00:00 UTC (1609502400)
```

- Encontre rtc0 e use o seguinte comando para definir a hora do sistema e sincronizar com rtc0.

```bash
# Read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 04:10:12.869672+08:00

# Check the system's current time
armsom@armsom:~$ date
Tue Apr 28 04:11:21 AM CST 2026

# Set system time
armsom@armsom:~$ sudo date -s "2026-07-13 10:30:00"
Mon Jul 13 10:30:00 AM CST 2026

# Write the system's current time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

# Then read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-07-13 10:30:58.518923+08:00
```

- Desligue a bateria RTC (desligue a energia), aguarde 10 minutos ou mais, depois reinicie o Sige7s e verifique o tempo RTC.

```bash
# Because the RTC lost power and the data was lost, when I use the hwclock command to check the RTC clock, it goes back to the previous initial date.
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 03:50:21.479385+08:00
```

#### 3.13 MIPI-CSI {#313-mipi-csi}

| Porta | Módulo de câmera | Resolução e taxa de quadros do sensor | Ponte CIF |
| --- | --- | --- | --- |
| MIPI-CSI (J10) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#sige7s-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps | `rkcif-mipi-lvds2` |
| MIPI-CSI (J10) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#sige7s-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps | `rkcif-mipi-lvds2` |

:::caution Atenção

**Desligue a alimentação antes de conectar ou remover o cabo flat.** Desative `I2C8-M4`.

:::

![armsom-sige7s-mipi-csi](/img/lm/armsom-sige7s-mipi-csi.png)

**Ativar a câmera pela linha de comando (todos os sistemas)**

J10 usa `0x10` por padrão. Para usar `0x1a`, adicione `#` no início da primeira linha `dtoverlay` e remova-o da segunda.

```bash
sudo nano /boot/uEnv/uEnvarmsom-sige7s.txt
```

```ini
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
dtoverlay=/dtb/overlay/rk3588s-armsom-sige7s-camera-imx219-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588s-armsom-sige7s-armsom-camera-module2-imx219-j10-overlay.dtbo
```

**Menu gráfico · apenas no ArmSoM OS (Debian 12 personalizado)**

Execute `sudo armsom-overlay` em um terminal. Use ↑/↓ e a barra de espaço para desmarcar o módulo anterior e selecionar o novo na mesma porta. Pressione Esc, selecione **OK** em **Review** e pressione Enter. Consulte o [guia de overlays](/advanced-manual/overlay#menu-config).

Depois de salvar as alterações por qualquer um dos métodos, execute `sudo reboot`. Se o overlay não estiver disponível, atualize o kernel e os arquivos da árvore de dispositivos da placa.

**Identificar a saída do ISP**

Confira se `/dev/media1` corresponde ao nome CIF da tabela. Substitua `/dev/video11` pelo nó retornado para `rkisp_mainpath`.

```bash
v4l2-ctl --list-devices
media-ctl -d /dev/media1 -p
media-ctl -d /dev/media1 -e rkisp_mainpath
sudo systemctl start rkaiq_3A.service
```

<details>
<summary>Instalar as ferramentas de captura se necessário</summary>

Se o sistema não encontrar `gst-launch-1.0`, execute os comandos abaixo.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

É possível capturar fotos e vídeos nas versões desktop e Server. A prévia requer um ambiente gráfico. Pressione `Ctrl+C` para sair. [Aplicativos de câmera da ArmSoM](/advanced-manual/armsom-camera)

<span id="armsom-sige7s-is-compatible-with-the-following-two-imx219-cameras" className="armsom-section-anchor" />

##### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#sige7s-csi-imx219}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

A câmera inicia em 3280×2464 @ 15 fps. Para mudar o modo, pare todas as capturas e execute um dos comandos abaixo. A mudança reinicia o serviço 3A.

| IMX219 | Debian 12 / Ubuntu 22.04 | Janela de prévia |
| --- | --- | --- |
| 3280×2464 @ 15 fps | `sudo armsom-camera-mode 3280x2464` | 820×616 |
| 1640×1232 @ 30 fps | `sudo armsom-camera-mode 1640x1232` | 820×616 |
| 1920×1080 @ 30 fps | `sudo armsom-camera-mode 1920x1080` | 960×540 |
| 640×480 @ 30 fps | `sudo armsom-camera-mode 640x480` | 640×480 |

Verifique o modo e o nó de vídeo com `armsom-camera-mode --camera imx219 status`. Os exemplos usam o modo padrão. Após a troca, ajuste `width`, `height` e `framerate`.

**Capturar uma imagem JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=30 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219.jpg
```

**Gravar cerca de 10 segundos de vídeo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=150 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219.mp4
```

**Prévia no ambiente gráfico (tamanho da janela: 820×616)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videoscale ! video/x-raw,width=820,height=616 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Gravar em 1920×1080 a 30 fps (cerca de 10 segundos)</summary>

```bash
sudo armsom-camera-mode 1920x1080
armsom-camera-mode --camera imx219 status
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
```

</details>

Pare a captura e execute `sudo armsom-camera-mode --camera imx219 reset` ou reinicie a placa para voltar a 3280×2464 a 15 fps.

<details>
<summary>Trocar o modo em imagens antigas</summary>

Se `armsom-camera-mode` estiver ausente, atualize para uma imagem RK3588S que inclua a ferramenta. `export GST_V4L2SRC_MAX_RESOLUTION=3840x2464` só aumenta o limite de altura no terminal atual.

</details>

![IMX219 · ISP](/img/lm/armsom-sige7s-isp.jpg)

#### 3.14 MIPI DSI {#314-mipi-dsi}

ArmSoM-Sige7s MIPI Interface DSI compatível com o wareshare (compatível com Raspberry Pi) Tela de 7 polegadas, link de compra:           
https://item.taobao.com/item.htm?id=646210381978

##### 1. Conecte o cabo flexível conforme mostrado no diagrama abaixo {#1-connect-the-flex-cable-as-shown-in-the-diagram-below}
- #### Conector DSI {#dsi-connector}
  Use 15 canais de cabo flexível plano (FFC) para conectar ① o conector FFC da tela e ② os SIGE7s MIPI DSI
- #### GPIO cabeçalhos de pinos {#gpio-pin-headers}
  Use um cabo de alimentação GPIO para conectar a tela ③ na interface 5V e GND e ④ os pinos 5V e GND no 40pin Sige7s, como o pino 4 e o pino 6 (se o pino 6 for usado aqui, o pino GND da porta serial precisa ser conectado a outros pinos GND).

![sige7s-display-7-hd](/img/general-tutorial/display-7-hd-sige7s.jpg)

<div className="armsom-image-caption">sige7s-display-7-hd</div>


##### 2. Por padrão, o sistema desliga a tela MIPI-DSI. Para ligá-lo, siga estas etapas para ativar a sobreposição do display LCD {#2-by-default-the-system-turns-off-the-mipi-dsi-screen-to-turn-it-on-follow-these-steps-to-enable-the-lcd-display-overlay}
```bash
armsom@armsom:~$ sudo vi /boot/uEnv/uEnvarmsom-sige7s.txt
#Find this part and just uncomment the line below to enable the overlay:
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7s-display-800x480-7hd-overlay.dtbo
armsom@armsom:~$ sudo reboot  #Save and restart after exiting
```
Após a sobreposição ser ativada, observe se a tela LCD é exibida e entra na área de trabalho

#### 3.15 CPU/GPU/NPU/DDR {#315-cpugpunpuddr}

Abaixo estão os métodos para definir as configurações de CPU, GPU, NPU DDR, fixação de frequência e modo de desempenho para ArmSoM-Sige7s

##### Frequência fixa {#fixed-frequency}
###### Frequência fixa da CPU {#cpu-fixed-frequency}
As CPUs ArmSoM-Sige7s consistem em processadores 4 A55 + 4 A76, gerenciados separadamente em grupos 3. Os nós são:


<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

```bash
armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy0  （Corresponding to 4 A55：CPU0-3）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy4  （Corresponding to 2 A76：CPU4-5）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy6   （Corresponding to 2 A76：CPU6-7）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies # Get the current CPU-supported frequency points
408000 600000 816000 1008000 1200000 1416000 1608000 1800000 2016000 2208000 2256000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors # Get the CPU's running mode
interactive conservative ondemand userspace powersave performance schedutil 
# The default is the on-demand frequency scaling mode: ondemand (if you want to restore it, just set it to this mode)
```

</details>

**<font color='red'>Nota: As seguintes operações devem ser executadas como usuário root</font>**

###### Definir frequência manual {#set-manual-frequency}
```bash
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq
600000   # Check current frequency
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed-frequency mode:userspace
armsom@armsom:~$ echo 1608000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set the frequency to 1,608,000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq    # Check if the setup was successful
1608000
```
Os outros dois grupos de CPU são configurados de forma semelhante; basta operar o nó correspondente.

###### Frequência fixa da GPU {#gpu-fixed-frequency}
###### Caminho do nó GPU {#gpu-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/fb000000.gpu
available_frequencies  governor  name              target_freq
available_governors    load      polling_interval  timer
cur_freq               max_freq  power             trans_stat
device                 min_freq  subsystem         uevent
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_frequencies  # Get GPU-supported frequency bands
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000  
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_governors  # Get the mode in which the GPU is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
O padrão é o modo geral de escala de frequência sob demanda: simple_ondemand (para restaurar, basta configurá-lo para este modo).

###### Definir frequência manual {#set-manual-frequency-1}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq # Check current frequency
300000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/fb000000.gpu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq  # Check if it's set up successfully
600000000
```

###### Frequência fixa NPU {#npu-fixed-frequency}
###### Caminho do nó NPU {#npu-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  device    max_freq  power        trans_stat
available_governors    governor  min_freq  subsystem    uevent
cur_freq               load      name      target_freq
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_frequencies  # Get the frequency bands supported by the NPU
300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_governors # Get the mode in which the NPU is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
O padrão é o modo de frequência sob demanda: rknpu_ondemand (para restaurar, basta configurá-lo para este modo).

###### Definir frequência manual {#set-manual-frequency-2}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq # Check current NPU frequency
1000000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null  # Manual Frequency Mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/fdab0000.npu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq  # Check if it's set up successfully
600000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load # Check the NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

###### Frequência fixa DDR {#ddr-fixed-frequency}
###### Caminho do nó DDR {#ddr-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/dmc/
available_frequencies  downdifferential  min_freq   system_status  upthreshold
available_governors    governor          name       target_freq
cur_freq               load              power      trans_stat
device                 max_freq          subsystem  uevent
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_frequencies # Get DDR-supported frequency bands
528000000 1068000000 1560000000 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_governors # Get the mode in which DDR is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
O padrão é o modo de frequência sob demanda: dmc_ondemand (para restaurá-lo, basta configurá-lo para este modo).

###### Definir frequência manual {#set-manual-frequency-3}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq # Check current frequency
528000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/dmc/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1560000000 | sudo tee /sys/class/devfreq/dmc/userspace/set_freq > /dev/null  # Set the frequency to 1560000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq   # Check if the setup was successful
1560000000
```

##### Modo de desempenho {#performance-mode}
```bash
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/dmc/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null
```

<span id="doc-section-6" className="armsom-section-anchor" />

## Certificado de produto {#product-certificate}

### CE/FCC/RoHS {#ce--fcc--rohs}

## Declaração de Fornecimento {#supply-statement}

O ArmSoM-Sige7s será produzido pelo menos até janeiro 2034.

## Comprar amostras {#purchase-samples}
ArmSoM loja on-line: [https://www.armsom.org/product-page/sige7s](https://www.armsom.org/product-page/sige7s)
 
ArmSoM Loja online Aliexpress: [https://www.aliexpress.com/item/1005013466912805.html?gatewayAdapt=4itemAdapt](https://www.aliexpress.com/item/1005013466912805.html?gatewayAdapt=4itemAdapt)

ArmSoM Loja Taobao: [https://item.taobao.com/item.htm?id=1094853240285](https://item.taobao.com/item.htm?id=1094853240285)

OEM e ODM, entre em contato com: sales@armsom.org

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

Sem medidas eficazes de resfriamento, a temperatura da superfície do chip principal pode exceder 60 graus. Ao manusear o dispositivo, evite o contato direto com o SoC e os indutores de energia circundantes para evitar queimaduras. Certifique-se de que o ambiente esteja bem ventilado durante a operação para evitar o acúmulo de calor localizado, o que pode levar ao superaquecimento. Além disso, não coloque o dispositivo sob luz solar direta. Selecione uma solução de resfriamento de terceiros adequada para as condições operacionais.

:::
