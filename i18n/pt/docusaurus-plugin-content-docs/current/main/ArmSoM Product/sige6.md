---
title: "ArmSoM Sige6 | Documentação do computador de placa única Allwinner A733"
description: "ArmSoM-Sige6 é alimentado pelo processador octa-core Allwinner A733, apresentando uma arquitetura de alto desempenho com Arm Cortex-A76 dual-core e Arm Cortex-A55 hexa-core. Construído em um processo 12nm com uma frequência de pico de 2.0GHz, ele integra um NPU 3 TOPS e uma GPU Imagination BXM-4-64 MC1, fornecendo poderosos recursos de IA e processamento multimídia."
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

<ProductIntro model="sige6" title="Introdução do produto: Sige6" />

Processador Allwinner A733 de oito núcleos · 3 TOPS NPU · Imagination BXM-4-64 MC1 GPU

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Introdução {#introduction}

O **ArmSoM-Sige6** é alimentado pelo **Allwinner A733** processador octa-core, apresentando uma arquitetura de alto desempenho com um **Braço Cortex-A76 dual-core** e um **Braço hexagonal Cortex-A55** (configuração big.LITTLE). Construído sobre um **Processo 12nm** com uma frequência de pico de **2.0GHz**, integra um **3 TOPSNPU** e um **Imaginação BXM-4-64 GPU MC1** para fornecer recursos robustos de processamento de IA e multimídia. 

É ideal para PCs ARM, computação de ponta, servidores em nuvem, inteligência artificial, computação em nuvem, VR/AR, blockchain e aplicativos NVR inteligentes.

![ArmSoM-sige6](/img/sige/sige6-bananer.jpg)

<div className="armsom-image-caption">ArmSoM-sige6</div>


### Especificações principais {#key-specifications}

- **SoC**: Allwinner A733-HN3
- **CPU**: Cortex-A76 dual-core @ 2.0GHz + Cortex-A55 hexa-core @ 1.8GHz (processo 12nm)
- **GPU**: Imaginação BXM-4-64 MC1; suporta OpenGL ES 3.2, Vulkan 1.3 e OpenCL 3.0
- **NPU**: 3 TOPS Motor de aceleração AI
- **VPU/Codec**:
  - **Decodificação de hardware**: H.265/VP9/AVS2 até 4K@60fps, H.264 até 4K@30fps
  - **Codificação de hardware**: H.264/H.265 até 4K@30fps
- **RAM**: 2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 (suporta até 16GB)
- **Flash**: 32GB/64GB/128GB eMMC, reserva SPI flash (a montagem depende da variante adquirida)
- **WIFI/BT**: Wi-Fi integrado 6 + BT 5.4
- **Tensão operacional**: 5V (±5% tolerância de tensão)
- **Temperatura operacional**: -25℃ ~ 115℃
- **Sistemas Operacionais**:
  - **Suporte Oficial**: Debian Linux, Android 13
  - **Suporte de terceiros**: Armbian
- **PCB**: Design de PCB de furo passante de camada 8
- **Peso**: 47.2g
- **Dimensões**: 89mm x 56mm x 21.6mm

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Hardware {#hardware}

### Interface de Hardware {#hardware-interface}

![ArmSoM-Sige6 front & back](/img/sige/armsom-sige6-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige6 frente &amp; atrás</div>


### Especificações de hardware {#hardware-spec}
<details>
<summary>
Sige6 Especificações de hardware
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
<th>SoC</th>
<th><li>Allwinner A733</li></th>
</tr>
<tr>
<th>CPU</th>
<th><li>Cortex-A76 dual-core @ 2.0GHz + Cortex-A55 hexa-core @ 1.8GHz; Processo 12nm</li></th>
</tr>
<tr>
<th>GPU</th>
<th><li>Imaginação BXM-4-64 MC1; Suporta OpenGL ES 3.2, Vulkan 1.3, OpenCL 3.0</li></th>
</tr>
<tr>
<th>NPU</th>
<th><li> 3 TOPS Mecanismo de aceleração AI</li></th>
</tr>
<tr>
<th>VPU/codec</th>
<th><li>Decodificação de hardware: H.265/VP9/AVS2 4K@60fps, H.264 4K@30fps</li><li>Codificação de hardware: H.264/H.265 4K@30fps</li></th>
</tr>
<tr >
<th>RAM</th>
<th><li>2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 (Até 16GB configurável)</li></th>
</tr>
<tr >
<th>Flash</th>
<th><li>32GB/64GB/128GB eMMC</li>SPI Flash: 64Mb, 128Mb, 256Mb (opcional)<li>Suporta expansão de cartão microSD</li><li>M.2 Soquete M-KEY: PCIe 3.0 NVMe SSD</li></th>
</tr>
<tr>
<th>PCIe</th> 
<th><li>1x M.2 Key M Slot (PCIe 3.0 2-lanes), suporta expansão SSD: Tipos 2280/2260/2242/2230</li></th>
</tr>
<tr>
<th>Rede</th>
<th><li>1x Porta Gigabit Ethernet (suporta PoE; requer PoE HAT externo)</li><li>Wi-Fi 6, BT 5, conector de antena externa</li></th>
</tr>
<tr>
<th>Saída de vídeo</th>
<th><li>1x HDMI 2.0 FORA, suporta 4K@60fps</li><li>1x 4-pista MIPI DSI</li></th>
</tr>
<tr>
<th>Entrada de vídeo</th>
<th><li>1x 4-lane e 1×2-lane MIPI CSI, até 2.0Gbps por lane</li></th>
</tr>
<tr>
<th>Áudio</th>
<th><li>1x Saída de áudio HP-OUT</li><li>1x Conector de áudio</li></th>
</tr>
<tr>
<th>USB Portas</th>
<th><li>1x USB 3.1, até 5Gbps taxa de dados</li><li>1x USB Tipo-C (OTG / Potência)</li><li>1x USB 2.0, suporta modos de alta velocidade (480Mbps), velocidade total (12Mbps) e baixa velocidade (1.5Mbps)</li></th>
</tr>
<tr>
<th>40-PIN Cabeçalho</th>
<th><li>Suporta GPIO / UART / SPI / I2C / PWM / 5V Potência / 3.3V Potência</li></th>
</tr>
<tr>
<th>Outro</th>
<th><li>1x 3 porta serial de depuração de pinos</li><li>1x 5V Cabeçalho do ventilador</li><li>1x Conector de entrada de bateria (para alimentar o chip RTC de baixa potência, LK8563S)</li><li>2x LEDs: O LED verde pisca quando o sistema está operando normalmente; o LED vermelho é controlável pelo usuário</li></th>
</tr>
<tr>
<th>Fonte de alimentação</th>
<th><li>Suporta entrada de energia 5V via USB Type-C</li><li>Suporta fonte de alimentação PoE (requer um PoE HAT externo)</li><li>Suporta entrada de energia 5V via pinos GPIO (cabeçalho de pinos 40: Pin 2 e 4)</li></th>
</tr>
<tr>
<th>Botões</th>
<th><li>1x Botão PWRON (suporta despertar do sono)</li><li>1x Botão Reset (suporta reinicialização do sistema)</li><li>1x Botão de inicialização (suporta entrada no modo de inicialização/piscando)</li></th>
</tr>
<tr>
<th>Sistema</th>
<th><li>Suporte oficial do Allwinner: Android 12.0, Debian 11, Buildroot</li><li>Suporte de terceiros: Armbian, Ubuntu 20.04, Ubuntu 22.04, Kylin OS</li></th>
</tr>
<tr>
<th>Dimensões</th>
<th><li>89mm x 56mm x 21.6mm</li></th>
</tr>
<tr>
<th>Temperatura operacional</th>
<th><li>-25°C ~ 115°C</li></th>
</tr>
</tbody>
</table>
</details>

<details>
   <summary>
    Tabela de comparação de computadores de placa única (SBCs) convencionais baseados no SoC A733
    </summary>

| Categoria | ArmSoM-Sige6 | Laranja Pi 4 Pro | Radxa Cubie A7A |
| :--- | :--- | :--- | :--- |
| **SoC** | Allwinner A733 | Allwinner A733 | Allwinner A733 |
| **Arquitetura de CPU** | Núcleo duplo Cortex-A76@2.0GHz + Hexa-núcleo Cortex-A55@1.8GHz | Núcleo duplo Cortex-A76@2.0GHz + Hexa-núcleo Cortex-A55@1.8GHz | Núcleo duplo Cortex-A76@2.0GHz + Hexa-núcleo Cortex-A55@1.8GHz |
| **GPU / NPU** | BXM-4-64 / 3 TOPS | BXM-4-64 / 3 TOPS | BXM-4-64 / 3 TOPS |
| **RAM (LPDDR5)** | 2GB/4GB/6GB/8GB/12GB/16GB (até 16GB) | Até 16GB suportado | 2GB / 4GB / 6GB / 8GB / 12GB / 16GB |
| **Armazenamento (eMMC)** | 16GB/32GB/64GB/128GB opcional | 16GB/32GB/64GB/128GB opcional | 16GB/32GB/64GB/128GB opcional |
| **Flash integrado (SPI)** | 64Mb, 128Mb, 256Mb opcional | 128Mb (padrão) / 256Mb opcional | 8MB SPI NOR Flash |
| **M.2 de alta velocidade** | **1x M.2 Chave M (PCIe 3.0 2-pistas)** | **1x M.2 Chave M (PCIe 3.0 2-pistas)** | 1x M.2 Chave M (PCIe 3.0 1-pista) |
| **Ethernet** | 1x Gigabit (PoE suportado via HAT externo) | 1x Gigabit (PoE suportado via HAT externo) | 1x Gigabit (PoE suportado via HAT externo) |
| **Sem fio** | Wi-Fi 6, BT 5.0 (antena externa) | Wi-Fi 6 + BT 5.4 (antena externa) | Wi-Fi 6, BT 5.4 (antena externa) |
| **Saída de vídeo** | HDMI 2.0 (4K@60fps) | HDMI 2.0 (4K@60fps) | HDMI 2.0 (4K@60fps) |
| **MIPI DSI** | 1x 4-pista MIPI DSI | 1x 4-pista MIPI DSI | 1x 4-pista MIPI DSI |
| **Câmera (CSI)** | **1x 2-pista + 1x 4-pista MIPI CSI** | **1x 2-pista + 1x 4-pista MIPI CSI** | 1x 4-pista ou 2x 2-pista MIPI CSI |
| **USB Interfaces** | 1x USB 3.1, 1x USB 2.0, 1x Tipo-C OTG | 1x USB 3.0, 3x USB 2.0 | 1x USB 3.1, 3x USB 2.0, 1x Tipo-C OTG |
| **Áudio** | Conector de áudio + HP-OUT | Entrada de áudio | Conector de áudio (estéreo) |
| **Expansão** | 40 Cabeçalho padrão de pinos | 40 Cabeçalho padrão de pinos | 40 Cabeçalho padrão de pinos |
| **Entrada de energia** | USB Tipo-C 5V / PoE / GPIO 5V | USB Tipo-C 5V / PoE / GPIO 5V | USB Tipo-C 5V / PoE / GPIO 5V |
| **Dimensões** | 89mm * 56mm | 89mm * 56mm | 89mm * 56mm |
| **Suporte de sistema operacional** | Debian, Android 13 | Ubuntu, Debian, Android 13 | Debian, Android 13 |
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

### Definições de pinos de hardware {#hardware-pin-definitions}

<details id="board-40pin">
    <summary>
        40-cabeçalho PIN
    </summary>
   


![ArmSoM SIGE6 40Pin](/img/board-pinouts/sige6-40pin.svg)

[Abra a pinagem em tamanho real](/img/board-pinouts/sige6-40pin.svg)

Verificado em relação ao esquema V1.0. Os números no diagrama são pinos físicos. NC significa não conectado; DNP significa não preenchido. Funções alternativas requerem configuração de sistema correspondente; números legados GPIO não são deslocamentos de linha Linux gpiochip.

<div className='gpio_style'>

| GPIO número (legado) | Função | Pino físico | Pino físico | Função | GPIO número (legado) |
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
| — | PK5 / PWM1-8 / PWM1-9 / SPI3-CLK | <div className='green'>37</div> | <div className='green'>38</div> | PK4 / I2S4-DOUT0 / I2S4-DIN1 | — |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | PK3 / UART6-RI / I2S4-DIN0 / I2S4-DOUT1 / TWI5-SCK | — |

</div>
</details>

As direções são relativas à placa/SoC: I = entrada, O = saída, P = potência. Dados/relógio CSI entram na placa; MCLK, PDN e RST são acionados pela placa.

<details>
    <summary>
      MIPI CSI0
    </summary>
0.5mm Conector FPC (J12)

| Fixar | Sinal | Tipo | Descrição |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | Terreno |
| **3** | MCSIC-D0N | I | MIPI faixa de dados 0 (negativo) |
| **5** | MCSIC-D0P | I | MIPI faixa de dados 0 (positivo) |
| **7** | GND | P | Terreno |
| **9** | MCSIC-D1N | I | MIPI faixa de dados 1 (negativo) |
| **11** | MCSIC-D1P | I | MIPI faixa de dados 1 (positivo) |
| **13** | GND | P | Terreno |
| **15** | MCSIC-CKN | I | MIPI faixa do relógio (negativo) |
| **17** | MCSIC-CKP | I | MIPI faixa do relógio (positiva) |
| **19** | GND | P | Terreno |
| **21** | MCSI-PDN-R2 | O | Controle de desligamento/redefinição da câmera (Desligar) |
| **23** | MCSI-MCLK-2 | O | Relógio mestre da câmera (Relógio Mestre) |
| **25** | TWI4-SCK | I/O | I2C relógio de configuração (SCL) |
| **27** | TWI4-SDA | I/O | I2C dados de configuração (SDA) |
| **29** | VCC33-LCD | P | 3.3V fornecimento de câmera |
</details>

<details>
    <summary>
      MIPI CSI1
    </summary>
0.5mm Conector FPC (J13)

| Fixar | Sinal | Tipo | Descrição |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | Terreno |
| **2** | MCSIB-D3N | I | MIPI faixa de dados 3 (negativo) |
| **3** | MCSIB-D3P | I | MIPI faixa de dados 3 (positivo) |
| **4** | GND | P | Terreno |
| **5** | MCSIB-D2N | I | MIPI faixa de dados 2 (negativo) |
| **6** | MCSIB-D2P | I | MIPI faixa de dados 2 (positivo) |
| **7** | GND | P | Terreno |
| **8** | NC | - | Não conectado (sem conexão) |
| **9** | NC | - | Não conectado (sem conexão) |
| **10** | GND | P | Terreno |
| **11** | MCSIB-D1N | I | MIPI faixa de dados 1 (negativo) |
| **12** | MCSIB-D1P | I | MIPI faixa de dados 1 (positivo) |
| **13** | GND | P | Terreno |
| **14** | MCSIB-D0N | I | MIPI faixa de dados 0 (negativo) |
| **15** | MCSIB-D0P | I | MIPI faixa de dados 0 (positivo) |
| **16** | GND | P | Terreno |
| **17** | MCSIB-CKN | I | MIPI faixa do relógio (negativo) |
| **18** | MCSIB-CKP | I | MIPI faixa do relógio (positiva) |
| **19** | GND | P | Terreno |
| **20** | MCSI-MCLK | O | Relógio mestre da câmera (série 22Ω R147) |
| **21** | NC | - | Não conectado (sem conexão) |
| **22** | NC | - | Não conectado (sem conexão) |
| **23** | MCSI-PDN-R | O | Controle de desligamento da câmera (Power Down) |
| **24** | TWI3-SCK | I/O | I2C relógio de configuração (série 22Ω R151) |
| **25** | TWI3-SDA | I/O | I2C dados de configuração (série 22Ω R148) |
| **26** | NC | - | Não conectado (sem conexão) |
| **27** | MCSI-RST-R | O | Redefinição de hardware da câmera (Redefinir) |
| **28** | NC | - | Não conectado (sem conexão) |
| **29** | NC | - | Não conectado (sem conexão) |
| **30** | GND | P | Terreno |
| **31** | PS (potência) | P | Alimentação da câmera (com capacitores de filtragem) |
| **32** | GND | P | Terreno |
| **33** | GND | P | Terreno |

</details>

<details>
    <summary>
      MIPI DSI
    </summary>
0.5mm Conector FPC (J15)

| Fixar | Sinal | Tipo | Descrição |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | Terreno |
| **2** | MIPI-DSI0-DN0 | O | Faixa de dados DSI 0 (negativo) |
| **3** | MIPI-DSI0-DP0 | O | Faixa de dados DSI 0 (positiva) |
| **4** | GND | P | Terreno |
| **5** | MIPI-DSI0-DN1 | O | Faixa de dados DSI 1 (negativo) |
| **6** | MIPI-DSI0-DP1 | O | Faixa de dados DSI 1 (positiva) |
| **7** | GND | P | Terreno |
| **8** | MIPI-DSI0-CKN | O | Pista do relógio DSI (negativo) |
| **9** | MIPI-DSI0-CKP | O | Pista do relógio DSI (positiva) |
| **10** | GND | P | Terreno |
| **11** | MIPI-DSI0-DN2 | O | Faixa de dados DSI 2 (negativo) |
| **12** | MIPI-DSI0-DP2 | O | Faixa de dados DSI 2 (positiva) |
| **13** | GND | P | Terreno |
| **14** | MIPI-DSI0-DN3 | O | Faixa de dados DSI 3 (negativo) |
| **15** | MIPI-DSI0-DP3 | O | Faixa de dados DSI 3 (positiva) |
| **16** | GND | P | Terreno |
| **17** | LCD-PWM | O | Controle de brilho da luz de fundo da tela (PWM) |
| **18** | BL-PWR-EN | O | Ativação de energia da luz de fundo |
| **19** | LCD-3V3 | P | 3.3V alimentação lógica (máximo 300mA) |
| **20** | LCD-RST | O | Exibir redefinição de hardware |
| **21** | GPADC5 | I | Entrada de sinal analógico (série 22Ω R270) |
| **22** | LCD-PWR-EN | O | Ativação de energia do display |
| **23** | TWI2-SCK | I/O | I2C relógio (configuração de toque ou painel) |
| **24** | TWI2-SDA | I/O | I2C dados (configuração de toque ou painel) |
| **25** | TP-INT | I | Interrupção de toque |
| **26** | TP-RST | O | Toque em redefinição de hardware |
| **27** | GND | P | Terreno |
| **28** | LCD-5V | P | 5V fonte (luz de fundo ou driver de vídeo) |
| **29** | LCD-5V | P | 5V fonte (luz de fundo ou driver de vídeo) |
| **30** | GND | P | Terreno |

</details>

<details>
    <summary>
        Depurar
    </summary>
2.54 conector (J17)

|Fixar |Tarefa |   Descrição |
 :--------: | :---------: | :--------: |
|1    | GND  | GND          |
|2    | CPUX-RX | UART receber |
|3    | CPUX-TX | UART transmitir |
</details>

<details>
    <summary>
        FAN
    </summary>
0.8mm conector (J19)

|Fixar |Tarefa |   Descrição |
 :--------: | :---------: | :--------: |
|1    | VCC_5V0 | 5V Saída de energia |
|2 | Retorno comutado por VENTILADOR | Retorno do lado inferior comutado em PWM; conecte o cabo negativo do ventilador aqui, não uma saída lógica PWM |
</details>

<details>
    <summary>
        HPOUT
    </summary>

0.8mm conector (J10)

|Fixar        | Tarefa  | Descrição|
 :--------: | :---------: | :--------: |
|1          | SPKR1+         | Saída de alto-falante (positiva)     |
|2          | SPKR1-         | Saída de alto-falante (negativa)      |
</details>

<details>
    <summary>
        VRTC
    </summary>
[conector 0.8mm](https://item.taobao.com/item.htm?id=742624228081)(J16)

|Fixar        | Tarefa  | Descrição|
 :--------: | :---------: | :--------: |
|1          | +         | Positivo  |
|2          | -         | Negativo  |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Recursos {#resources}

### Código Fonte {#source-code}
<div class="cards">
<a href="https://cnb.cool/armsom-2025/T527_AIOT_V1.4.8" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Allwinner-sdk </h2>
            <p>Construindo um Sistema Linux</p>
        </div>
    </div>
</a>
</div>

#### Como obter o SDK: {#how-to-obtain-the-sdk}
```bash
armsom@armsom:~$ git clone https://cnb.cool/armsom-2025/T527_AIOT_V1.4.8
armsom@armsom:~$ cd ~/T527_AIOT_V1.4.8
```
#### Método de construção do SDK: {#sdk-construction-method}
1. Antes de compilar o SDK, você precisa configurar as informações relevantes da seguinte forma

<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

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

2. Após configurar as informações relevantes, comece a compilar o SDK
```bash
armsom@armsom:~$ ./build.sh
```
3. Depois de compilar o SDK, empacote a imagem
```bash
armsom@armsom:~$ ./build.sh pack
```
Caminho de geração de firmware: ~/T527_AIOT_V1.4.8/out/a733_linux_armsom_sige6_uart0.img
#### Como compilar uma partição específica por conta própria {#how-to-compile-a-specific-partition-on-its-own}
1.Compile U-Boot
```bash
armsom@armsom:~$ ./build.sh bootloader
```
2.Kernel de compilação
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
### Link da unidade na nuvem {#cloud-drive-link}

`Google Drive links in general`, incluindo materiais de software e materiais de hardware
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Link do Google Drive</span>
</a>

<span id="flash-images" className="armsom-section-anchor" />

### Imagens oficiais do sistema {#official-mirror}

A equipe ArmSoM usa Debian bullseye como sistema operacional oficial.[Como fazer flash de imagem](./armsom-sige6#2-programming-method-selection)📤

Os seguintes sistemas foram testados e verificados pelo oficial ArmSoM:

| Logotipo | Descrição | Baixar |
|:--------: | :---------: | :--------:  | 
| ![Debian 11](/img/sige/debian11-1.png) | **Debian 11 para Sige6:** <br/>Debian 11 (Bullseye) imagens do sistema. Abra a pasta do produto correspondente na unidade compartilhada; as versões disponíveis e variantes de desktop estão listadas lá. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Sistema de Terceiros   {#third-party-system}

| logotipo  | Descrição  | Baixar|
|:--------: | :---------: | :--------:  | 
| ![Armbian](/img/armbian-logo.png) | **Armbian para Sige6:** <br/>Armbian é uma estrutura de construção de computação que permite aos usuários criar imagens prontas para uso com kernels funcionais em configurações variáveis de espaço de usuário para vários computadores de placa única. Ele fornece várias imagens pré-construídas para placas suportadas, geralmente baseadas em Debian ou Ubuntu. | [Armbian imagens](https://armbian.com/boards/armsom-sige6) |


### Recursos de hardware  {#hardware-resources}
Obtenha os esquemas Sige6, DXF e outros arquivos de hardware. `Cloud drive path: ArmSoM-Sige6 → hardware Files`

### Ferramentas de desenvolvimento {#development-tools}
Obtenha ferramentas para depuração ADB, atualização, portas seriais e criação de cartão SD. `Cloud drive path: ArmSoM-Sige6 → software → Development tools`

![armsom-sige6-Developtools](/img/general-tutorial/armsom-sige6-Devtools.png)

<div className="armsom-image-caption">armsom-sige6-Developtools</div>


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
| Gravar a eMMC | Um computador e um cabo USB-C de dados ligado à porta USB-C da placa que combina OTG e alimentação. |
| Arrancar por microSD | Um computador, um leitor de cartões e um cartão microSD (TF) de pelo menos 8 GB, classe 10 ou superior. |
| Ambiente de trabalho local | Um monitor HDMI e respetivo cabo, um teclado USB e um rato. |
| Acesso remoto por SSH | Na configuração inicial, defina o nome do sistema e a conta de utilizador, configure a rede e ative o SSH. Para uma ligação com fios, prepare um cabo Ethernet. |

**Cartões SanDisk testados pela ArmSoM**

8 GB classe 10, 32 GB para desenvolvimento, 32 GB para câmaras de bordo ou de vigilância em funcionamento contínuo e 128 GB microSDXC classe 10 (48 MB/s).

**Acessórios opcionais**

- Para uma câmara ou ecrã MIPI, pode utilizar o [Camera Module 1](./armsom-camera-module1) ou o [Display 10 HD](./armsom-display-10-hd).
- O cabo de áudio, a pilha RTC e a ventoinha ligam-se, quando necessários, aos respetivos conectores verticais de 0,8 mm.

#### Fonte de alimentação {#power-supply}

A tabela abaixo mostra as especificações de energia necessárias para alimentar o ArmSoM-Sige6. Você pode usar qualquer fonte de alimentação de alta qualidade que forneça o modo de energia correto.

| Modelo | Fonte de alimentação recomendada (tensão/corrente)  | Modo de fonte de alimentação
| ---- | :---: | --- |
| Sige6 | 5V/3A |  USB Tipo-C |

Conecte a alimentação na porta identificada como "PWR IN" e certifique-se de usar a porta correta!

#### Conta necessária para fazer login {#account-needed-to-log-in}
| Nome de usuário | Senha
| :----: | :----: |
| root | root | 

#### Acessórios {#accessories}

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/display-10-hd.webp')} alt="Display 10 HD" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Display 10 HD</h2>
        <p>Tela sensível ao toque MIPI DSI de 10,1 polegadas.</p>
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
        <p>Módulo de câmera OV13850 com interface MIPI CSI-2.</p>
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
        <p>Módulo de câmera MIPI CSI-2 de 8 megapixels com sensor Sony IMX219.</p>
    </div>
</div>
</a>

<a href="./sige-active-cooling-kit#sige6" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/sige6-front-optimized.webp')} alt="Kit de refrigeração ativa ArmSoM · Sige6" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Kit de refrigeração ativa ArmSoM</h2>
        <p>Kit com dissipador de calor e ventilador para Sige6.</p>
    </div>
</div>
</a>
</div>

### 2. Opções de gravação {#2-programming-method-selection}

<FlashOptions model="sige6" />

<span id="flash-tools" className="armsom-section-anchor" />

#### 2.1 Ferramentas de flash {#21-flashing-tools}
| ferramentas | Sistema operacional  | Descrição
| :----: | :---: | --- |
| Traje Fênix | janelas |  Atualização de partição e ferramenta completa de atualização de firmware |
| Cartão Phoenix | janelas |  Ferramenta de firmware de cartão SD |
| PhoenixUSBpro | janelas |  Ferramenta de atualização de produção em massa, suporta programação USB um para oito |

#### 2.2 Método de gravação {#22-burning-method}
Existem duas maneiras de fazer flash: usando um cabo USB para fazer flash em eMMC ou usando um leitor de cartão para fazer flash em microSD. Você pode escolher qualquer um deles.
<span id="flash-emmc" className="armsom-section-anchor" />

#### 2.2.1 Gravar a imagem na eMMC via USB {#221-burning-to-emmc-via-usb-cable}
Atualizar uma imagem para eMMC requer o uso da ferramenta de atualização PhoenixSuit e do driver USB (InstallUSBDrv.bat)
1. Primeiro, instale o driver USB clicando duas vezes e executando InstallUSBDrv.bat.
![armsom-sige6-USBDRV](/img/general-tutorial/armsom-sige6-USBDRV.png)

<div className="armsom-image-caption">armsom-sige6-USBDRV</div>


2. Depois de instalar o driver USB, você pode abrir o Gerenciador de Dispositivos no Windows e ver o dispositivo USB (VID_1f3a_PID_efe8) listado.
![armsom-sige6-DevManager](/img/general-tutorial/armsom-sige6-DevManager.png)

<div className="armsom-image-caption">armsom-sige6-DevManager</div>


3. Em seguida, abra a ferramenta de flash (execute PhoenixSuit.exe)
![armsom-sige6-Flashingtool](/img/general-tutorial/armsom-sige6-Flashingtool.png)

<div className="armsom-image-caption">armsom-sige6-Flashingtool</div>


4. Clique em 'One-Click Flash', depois clique em 'Browse' e escolha o caminho do firmware que deseja atualizar
![armsom-sige6-ChooseImage](/img/general-tutorial/armsom-sige6-ChooseImage.png)

<div className="armsom-image-caption">armsom-sige6-ChooseImage</div>


5. Mantenha pressionado o botão Recuperação na placa de desenvolvimento e ligue a placa até que o PhoenixSuit apareça com 'Isso apagará todos os dados do flash. Você deseja iniciar uma exclusão completa e atualização?' Depois é só clicar em Sim e esperar o firmware terminar de gravar.
![armsom-sige6-Flashing](/img/general-tutorial/armsom-sige6-Flashing.png)

<div className="armsom-image-caption">armsom-sige6-Piscando</div>


<span id="flash-sd" className="armsom-section-anchor" />

#### 2.2.2 Gravar a imagem no microSD com um leitor de cartões {#222-program-the-card-reader-to-mirosd}
1. Abra a ferramenta inicializável de criação de cartão SD e clique duas vezes em PhoenixCard.exe para executá-lo.
![armsom-sige6-SDFlashing](/img/general-tutorial/armsom-sige6-SDFlashing.png)

<div className="armsom-image-caption">armsom-sige6-SDFlashing</div>

2. Clique no firmware, escolha o caminho do firmware que deseja atualizar; marque 'Cartão de produção em massa' e clique em 'Gravar cartão'.
![armsom-sige6-FlashSD](/img/general-tutorial/armsom-sige6-FlashSD.png)

<div className="armsom-image-caption">armsom-sige6-FlashSD</div>

3. Insira o cartão SD preparado no slot de cartão TF da placa de desenvolvimento e ligue a placa para inicializar a partir do cartão SD.

## Testes de interfaces e desempenho {#interface-performance-tests}

### 3. Uso da interface {#3-interface-usage}

Se esta é a primeira vez que você usa o produto ArmSoM-Sige6, familiarize-se primeiro com as interfaces de hardware do produto para poder entender melhor o conteúdo a seguir.

| Interfaces de hardware  | [Sige6](./armsom-sige6#hardware-interface) |
| --------------- | ----- | 

#### 3.1 Depurando a porta serial {#31-debugging-the-serial-port}

Conecte o adaptador USB para TTL ao conector de três pinos identificado como Debug (J17) na placa Sige6. Cruze TX e RX e conecte GND a GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Conexão da UART de depuração J17 da placa Sige6. Ligue o pino 1 (GND) ao GND, o pino 2 (RX) ao TX e o pino 3 (TX) ao RX.](/img/sige/sige6-debug-uart.svg)

<figcaption>Com as portas USB na parte inferior, os pinos de J17 são GND, RX e TX, da esquerda para a direita.</figcaption>
</figure>

:::tip

Parâmetros de comunicação serial
 - Taxa de porta: 115200
 - Bits de dados: 8
 - Posição de parada: 1
 - Bits de soma de verificação: Nenhum
 - Controle de fluxo: Nenhum

:::

#### 3.2 Porta Ethernet {#32-ethernet-port}

1. Primeiro, conecte uma extremidade do cabo de rede na porta Ethernet ArmSoM-Sige6, conecte a outra extremidade ao roteador e certifique-se de fazer isso. A Internet está desobstruída
2. Após a inicialização do sistema, ele atribui automaticamente um endereço IP à placa Ethernet via DHCP, sem necessidade de configuração adicional
3. O comando para visualizar endereços IP no sistema ArmSoM-Sige6 Linux é o seguinte, onde eth0 é o nome do dispositivo da placa Ethernet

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
Existem três maneiras de verificar o endereço IP após o início de ArmSoM-Sige6:

- Conecte-se ao monitor HDMI, faça login no sistema e use o terminal para inserir o comando ip a para verificar o endereço IP
- Conecte-se a [a porta serial de depuração](#31-debugging-the-serial-port) terminal e digite o comando ip a para verificar o endereço IP
- Se não houver porta serial de depuração e nenhuma exibição HDMI, você também pode verificar o endereço IP da porta ArmSoM-Sige6 através da interface de gerenciamento do roteador. No entanto, este método muitas vezes faz com que as pessoas não consigam ver corretamente o endereço IP ArmSoM-Sige6. Se você não consegue ver, o método de depuração é o seguinte:
    - Primeiro, verifique se o sistema Linux iniciou normalmente. Se a luz verde do ArmSoM-SigeX permanecer acesa, geralmente ele inicia normalmente. Se apenas a luz vermelha estiver acesa, significa que o sistema não foi iniciado corretamente.
    - Verifique se o cabo de rede está conectado corretamente ou tente substituí-lo.
    - Tente trocar de roteador. Encontrei muitos problemas, como o roteador não atribuir endereços IP corretamente ou os endereços IP que foram atribuídos corretamente, mas não estão visíveis no roteador.
    - Se você não tiver um roteador para substituir, você só pode conectar um monitor HDMI ou usar uma porta serial de depuração para verificar o endereço IP.

:::tip

Além disso, observe que ArmSoM-Sige6 O DHCP aloca automaticamente endereços IP sem qualquer configuração.

:::


4. Use a ferramenta ping para verificar se a rede está conectada.

O comando para testar a conectividade de rede é o seguinte. O comando ping pode ser interrompido pressionando o atalho Ctrl+C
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

Todos os produtos da série ArmSoM-Sige são módulos Wi-Fi integrados, não requerem portas de rede externas e usam[antenas padrão da 4ª geração](https://www.armsom.org/product-page/sige7-metal-shell)

**O espelho da versão do servidor se conecta ao Wi-Fi via comando**

1. Primeiro, faça login no sistema Linux. Existem três maneiras de fazer isso
 - Se ArmSoM-SigeX estiver conectado a um cabo de rede, você poderá fazer login remotamente no sistema Linux via SSH
 - Se ArmSoM-SigeX estiver conectado à porta serial de depuração, você poderá fazer login no sistema Linux usando a porta do terminal serial
 - Se você conectar ArmSoM-SigeX a um monitor HDMI, poderá fazer login em Linux através do terminal de exibição HDMI Sistema

2. Use o comando nmcli dev Wi-Fi para verificar pontos de acesso Wi-Fi próximos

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


3. Use o comando nmcli para conectar-se ao Wi-Fi verificado

- wifi_name Altere o nome do ponto de acesso Wi-Fi ao qual deseja se conectar
- wifi_passwd Altere a senha do ponto de acesso Wi-Fi ao qual deseja se conectar

```bash
armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_passwd"
Device 'wlan0' successfully activated with '6f6c5ce0-7fd3-4ff7-a72f-94a2424600f3'.
```

4. Você pode visualizar o endereço IP Wi-Fi usando o comando ip addr show wlan0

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

5. O comando ping pode testar a conectividade da rede Wi-Fi, e você pode interromper o comando ping pressionando o atalho Ctrl+C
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

6.Depois de usar o Wi-Fi, se quiser se desconectar, você pode executar o seguinte comando, onde wifi_name é o nome do Wi-Fi ao qual você se conectou
```bash
armsom@armsom:~$ nmcli con down "wifi_name"
Connection 'wifi_name' successfully deactivated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/1)
```


**O espelho da versão do servidor se conecta ao Wi-Fi graficamente**

1. Existem três maneiras de fazer login no sistema Linux
- Se a placa de desenvolvimento estiver conectada a um cabo de rede, você poderá fazer login remotamente no sistema Linux via SSH
- Se a placa de desenvolvimento estiver conectada para depurar a porta serial, você pode fazer login no sistema Linux usando o terminal serial (use MobaXterm para software de porta serial; o minicom não pode exibir a interface gráfica).
- Se a placa de desenvolvimento estiver conectada a um monitor HDMI, você poderá efetuar login no sistema Linux através do terminal de exibição HDMI

2. Digite o comando nmtui na linha de comando para abrir a interface de conexão Wi-Fi

![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

<div className="armsom-image-caption">wifi-nmcli</div>


```bash
armsom@armsom:~$ nmtui
```

3. Selecione 'Ativar uma conexão' e pressione Enter

![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

<div className="armsom-image-caption">conexão wifi-nmcli</div>


4. Selecione o ponto de acesso Wi-Fi ao qual deseja se conectar e digite a senha. Após uma conexão Wi-Fi bem-sucedida, um "*" aparecerá antes do nome do Wi-Fi conectado.

![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

<div className="armsom-image-caption">wifi-nmcli-sucesso</div>


5. Você pode visualizar o endereço IP Wi-Fi usando o comando ip addr show wlan0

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

6. O comando ping pode testar a conectividade da rede Wi-Fi, e você pode interromper o comando ping pressionando o atalho Ctrl+C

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

**Métodos de teste para imagens de desktop**

1. Clique no ícone de configuração de rede [Selecione Rede] no canto superior direito da área de trabalho. Ao testar o Wi-Fi, não conecte a um cabo de rede.
2. Depois de se conectar ao Wi-Fi, você pode abrir um navegador para verificar se consegue acessar a internet

![wifi-desktop-sig6](/img/general-tutorial/wifi-desktop-sig6.jpg)

<div className="armsom-image-caption">wifi-desktop-sig6</div>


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
1. Antes de usar o recurso Bluetooth, vamos primeiro verificar se o nó do dispositivo Bluetooth existe para 
certifique-se de que o Bluetooth inicialize corretamente.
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

<div className="armsom-image-caption">par sige-bt</div>


3. Se o dispositivo Bluetooth que precisamos conectar for um telefone, você precisará baixar e ativar o serviço de áudio. (Se o dispositivo Bluetooth que você deseja conectar for um fone de ouvido/alto-falante Bluetooth, não será necessário executar as etapas a seguir.)

Antes de atualizar o índice, verifique o relógio do sistema e os repositórios em [Atualizar a lista de fontes de pacotes APT](/pt/getting-start/apt-update#fresh-image-apt).

```bash
armsom@armsom:~$ sudo apt update
armsom@armsom:~$ sudo apt -y install pulseaudio-module-bluetooth
armsom@armsom:~$ pulseaudio --start --system=false --realtime=false --log-target=journal
```

4. A seguir, podemos iniciar a conexão Bluetooth.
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
Se você encontrar o seguinte erro ao conectar, tente conectar-se ativamente a um dispositivo chamado 'localhost' no seu telefone:

![sige-bt-error](/img/general-tutorial/sige-bt-error.png)

<div className="armsom-image-caption">erro sige-bt</div>


Após uma conexão bem-sucedida, aparece conectado no telefone:          
![sige-bt-connect](/img/general-tutorial/sige-bt-connecten.png)

<div className="armsom-image-caption">sige-bt-connect</div>


#### 3.5 HDMI {#35-hdmi}

| Modelo |Sige7 | Sige6 | Sige5  | Sige3 | Sige1 |
| ----- |  ----- | ------ | ------ |----- | ----- |
| Resolução  | 8Kp60 |4Kp60| 4Kp120 |4Kp60|4Kp60|

1. Conecte o monitor ArmSoM-Sige e HDMI usando um cabo HDMI
2. Depois de iniciar o sistema Linux, se o monitor HDMI exibir imagens, significa que a porta HDMI está funcionando corretamente

:::tip

Observe que embora muitos laptops tenham portas HDMI, suas portas HDMI geralmente fornecem apenas funções de saída e não possuem funcionalidade HDMI, o que significa que não podem exibir as saídas HDMI de outros dispositivos na tela do laptop. Quando você quiser conectar a porta HDMI da placa de desenvolvimento à porta HDMI do laptop, primeiro confirme se o seu laptop suporta a funcionalidade HDMI IN. Se HDMI não for exibido, verifique primeiro se o sistema que você está usando é a versão desktop; se for a versão do servidor, apenas o terminal fica visível

:::

##### HDMI para teste de exibição VGA {#hdmi-to-vga-display-test}
1. Você precisa preparar os seguintes acessórios
- Conversor HDMI para VGA
- Um cabo VGA compatível com um monitor de interface VGA

2. O teste de exibição de HDMI para VGA é o seguinte

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

Ao usar HDMI para exibição VGA, os produtos ArmSoM-Sige e os sistemas Linux não requerem configuração; a porta HDMI da placa de desenvolvimento pode ser exibida normalmente. Portanto, se o teste mostrar problemas, verifique se há problemas no conversor HDMI para VGA, no cabo VGA e no monitor.

:::

#### 3.6 USB {#36-usb}

|  Modelo  |Sige6 |
| ----- |  ----- | 
| USB   | 1* Tipo-C 3.0, 1x USB3.0, 3x USB2.0 |

:::info
informações
As portas USB permitem conectar um hub USB para expandir o número de portas USB.

:::

##### Conecte um mouse ou teclado USB para teste {#connect-a-usb-mouse-or-keyboard-for-testing}
1. Insira o teclado com interface USB na porta USB do produto ArmSoM-Sige
2. Conecte produtos ArmSoM-Sige a monitores HDMI
3. Se o mouse ou teclado funcionar corretamente, o sistema operacional significa que a porta USB está funcionando corretamente (o mouse só pode ser usado em sistemas desktop).

:::tip

Nota: Ao conectar um mouse ou teclado, apenas as portas USB 2.0 são permitidas; USB 3.0 portas não são permitidas

:::

##### Testando conectando USB dispositivos de armazenamento {#testing-by-connecting-usb-storage-devices}
1. Primeiro, insira uma unidade USB ou disco rígido externo USB na porta USB do produto ArmSoM-Sige
2. Se você vir a saída do sdX executando o seguinte comando, significa que a unidade USB foi reconhecida com sucesso
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. Você pode usar o comando mount para montar a unidade USB em /mnt e, em seguida, visualizar os arquivos na unidade USB

```bash
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. Após a montagem, você pode usar o comando df -h para verificar o uso da capacidade da unidade USB e os pontos de montagem

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /mnt
```

#### 3.7 M.2 Tecla M {#37-m2-key-m}

ArmSoM-Sige6 fornece um conector M.2 Key M:

- A parte traseira do produto possui um conector M.2 Key M. A placa possui um orifício de montagem padrão M.2 2280, permitindo a implantação de SSDs M.2 2280 NVMe.  
  **<font color='red'>Nota: Esta interface M.2 não suporta SSDs M.2 SATA.</font>**

Você pode usar lsblk para verificar nossos dispositivos de disco rígido. Nas informações listadas abaixo, nvme0n1 é nosso disco NVMe.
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
Podemos tentar montar o disco NVMe em algum diretório vazio.
```bash
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```
Se a montagem não funcionar, pode ser porque sua unidade NVMe está completamente vazia (sem tabela de partição) e não possui nenhum sistema de arquivos. Você pode executar o seguinte comando para formatar a unidade em um sistema de arquivos ext4 e tentar montá-la novamente.

```bash
armsom@armsom:~$ sudo mkfs.ext4 /dev/nvme0n1
```

#### 3.8 Áudio {#38-audio}

Verifique a placa de som no sistema.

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

Por padrão, a gravação do microfone integrado está habilitada, os microfones dos fones de ouvido estão desligados e os alto-falantes integrados e o fone de ouvido estão ligados.

:::

Grave usando o microfone integrado e execute o seguinte comando

```bash
armsom@armsom:~$ arecord -D hw:0,0 -f S16_LE -r 44100 -c 2 -d 10 /tmp/test_mic1.wav
```

Se estiver gravando com um microfone de fone de ouvido, primeiro desligue o microfone integrado, depois ligue o microfone de fone de ouvido e siga o comando
```bash
armsom@armsom:~$ amixer -c 0 cset name='MIC1 Switch' off  //The onboard microphone is mic1
armsom@armsom:~$ amixer -c 0 cset name='MIC4 Switch' on  //The headset microphone is mic4
```
Depois de ligar o microfone do fone de ouvido, você pode executar o seguinte comando para teste (igual ao comando de gravação acima).
```bash
armsom@armsom:~$ arecord -D hw:0,0 -f S16_LE -r 44100 -c 2 -d 10 /tmp/test_mic2.wav
```
Reproduzir arquivos de áudio

```bash
armsom@armsom:~$ aplay -D hw:0,0 /tmp/test_mic1.wav (Playing the audio recorded with the headphones is replaced with test_mic2.wav)
```

#### 3.9 FÃ {#39-fan}

Os produtos Sige são equipados com um ventilador 5V e usam um conector 0.8mm

Use o comando echo para definir a velocidade do ventilador: PWM a faixa de controle é geralmente 0~255 (0 = parar, 255 = velocidade total).
- Como o sistema possui controle de temperatura, ao ligarmos o ventilador, caso ele atinja uma determinada temperatura, ele irá parar automaticamente de funcionar. Portanto, durante o teste a seguir, podemos primeiro desligar o controle de temperatura e executar o seguinte comando

```bash
armsom@armsom:~$ cat /sys/class/thermal/thermal_zone0/mode
enabled
armsom@armsom:~$ cat /sys/class/thermal/thermal_zone1/mode
enabled
armsom@armsom:~$ echo disabled | sudo tee /sys/class/thermal/thermal_zone0/mode > /dev/null
armsom@armsom:~$ echo disabled | sudo tee /sys/class/thermal/thermal_zone1/mode > /dev/null
```

- Depois de desligá-lo, você pode seguir estas etapas para ajustar a velocidade do ventilador
```bash
// Check current speed 
armsom@armsom:~$ cat /sys/class/hwmon/hwmon0/pwm1

//Set the fan to full speed
armsom@armsom:~$ echo 255 | sudo tee /sys/class/hwmon/hwmon0/pwm1 > /dev/null

//Turn off the fan
armsom@armsom:~$ echo 0 | sudo tee /sys/class/hwmon/hwmon0/pwm1 > /dev/null

```

#### 3.10 40 PIN {#310-40-pin}

Sige6 oferece um soquete 40-pin GPIO compatível com a maioria das aplicações de sensores no mercado.

##### método de fiação-armbian {#wiring-armbian-method}

Baixe o código wireOP para a placa de desenvolvimento [fiação-armbian](https://github.com/ArmSoM/wiring-armbian)

- Depois de baixar o código wireOP, primeiro compile e instale-o e, em seguida, execute o seguinte comando:
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ sudo ./build clean
armsom@armsom:~$ sudo ./build
```

- Após a compilação, a saída do comando test gpio readall é a seguinte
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

- Defina a porta GPIO como modo de saída, onde o terceiro parâmetro requer o índice WPI correspondente ao pino de entrada

```bash
armsom@armsom:~$ sudo gpio mode 1 out
```

- Defina a saída da porta GPIO para um nível alto. Após a configuração, você pode usar um multímetro para medir a tensão nos pinos. Se for 3.3V, significa que a configuração de alto nível foi bem-sucedida

```bash
armsom@armsom:~$ sudo gpio write 1 1
```

- Defina a saída da porta GPIO como baixa. Após a configuração, você pode usar um multímetro para medir a tensão nos pinos. Se for 0V, significa que o nível baixo foi definido com sucesso
```bash
armsom@armsom:~$ sudo gpio write 1 0
```

- Você também pode ler o status do nível atual do pino correspondente
```bash
armsom@armsom:~$ sudo gpio read 1
0
```

- As outras configurações de pinos são semelhantes; basta alterar o número de série do wPi para corresponder ao número de série do pino

#### 3.11LED RGB {#311-rgb-led}

O Sige6 possui uma luz de usuário (luz vermelha) e um indicador de energia (luz verde).

- Luz vermelha do usuário 
  Por padrão, é uma lâmpada de pulsação, que pode ser controlada pelo usuário.

- O indicador de energia está verde
  Por padrão, seu modo sempre ativo significa que o sistema está funcionando normalmente.

Os usuários podem controlá-lo via comando

```bash
armsom@armsom:~$ echo 0 | sudo tee /sys/class/leds/armsom:red:user/brightness > /dev/null  # (Close)
armsom@armsom:~$ echo 1 | sudo tee /sys/class/leds/armsom:red:user/brightness > /dev/null  # (Light up)
armsom@armsom:~$ echo heartbeat | sudo tee /sys/class/leds/armsom:red:user/trigger > /dev/null  # (heartbeat light)
```

#### 3.12 RTC {#312-rtc}

- Sige está equipado com um RTC IC LK8563S.
- Primeiro, use um conector de 2 pinos para inserir uma bateria RTC para alimentar o RTC IC.
- Observe que devemos manter a bateria RTC no conector RTC e confirmar se o dispositivo RTC LK8563S foi criado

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

- Encontre rtc0 e use o seguinte comando para definir a hora do sistema e sincronizar com rtc0.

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

- Desligue a bateria RTC, espere 10 minutos ou mais, depois insira a bateria RTC e inicie Sige6 para verificar o tempo RTC.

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
A interface MIPI-CSI suporta 0v13850 [módulo de câmera1](./armsom-camera-module1) e câmeras imx219
- Conecte o módulo da câmera 1 à interface MIPI-CSI1 na parte traseira da placa de desenvolvimento, conforme mostrado na imagem:

![armsom-sige6-mipi1](/img/lm/armsom-sige6-mipi1.jpg)

<div className="armsom-image-caption">armsom-sige6-mipi1</div>


- Conecte a câmera IMX219 à interface MIPI-CSI0 na parte frontal da placa de desenvolvimento, conforme mostrado na imagem:

![armsom-sige6-mipi0](/img/lm/armsom-sige6-mipi0.jpg)

<div className="armsom-image-caption">armsom-sige6-mipi0</div>


##### 3.13.1 Usando o ArmSoM módulo de câmera1 {#3131-using-the-armsom-camera-module1}

Você pode baixar arquivos de teste csi_test_mplane `Cloud drive path:ArmSoM-Sige6 → software → Camera testing program` e envie-o para a placa de desenvolvimento para execução.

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
Depois de executar o comando acima, você pode ver que alguns arquivos fb8_y5_2112_1568_Os arquivos *.bin foram gerados no diretório atual. Podemos usar o software 7yuv para visualizar as imagens RAW e selecionar os parâmetros correspondentes conforme mostrado na figura abaixo:

![armsom-w3-imx415-camera](/img/lm/armsom-sige6-ov13850-camera.png)

<div className="armsom-image-caption">câmera armsom-w3-imx415</div>

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### 3.13.2 Usando a câmera IMX219 {#3132--using-the-imx219-camera}

Você pode usar o [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) ou o [ArmSoM Camera Module 2](./armsom-camera-module2). Ambos os módulos usam o sensor Sony IMX219.

O método de teste é o mesmo acima, usando o seguinte comando
```bash
armsom@armsom:~$ ./csi_test_mplane 0 0 1920 1080 ./ 5 5
```
Depois de concluir os testes acima, você pode verificar os nós da câmera

<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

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

J15 em Sige6 expõe um link DSI0 de 4-lane. A733 Datasheet V1.01 especifica até 1920×1200@60fps sem DSC, ou 2000×1200@120fps com DSC (DSC 1.1 é suportado apenas em DSI0). Os modos disponíveis dependem do painel, driver e configuração de temporização; a especificação HDMI 4K@60Hz não se aplica a este conector.

1. Conecte o cabo de fita conforme mostrado na imagem abaixo

![Sige6 connected to a 10-inch display](/img/general-tutorial/display-10-hd-sige6.png)

<div className="armsom-image-caption">Sige6 conectado a uma tela de 10 polegadas</div>


2. Por padrão, o sistema desativa a tela MIPI-DSI. Para ligá-lo, você precisa ir ao SDK para abrir o nó correspondente na árvore de dispositivos

#### 3.15 CPU/GPU/NPU/DDR {#315-cpugpunpuddr}

Abaixo estão os métodos para definir configurações de CPU, GPU, NPU, DDR, fixação de frequência e modo de desempenho para ArmSoM-Sige6

##### Frequência fixa {#fixed-frequency}
###### Alterar frequência da CPU {#change-cpu-frequency}
As CPUs ArmSoM-Sige6 consistem em CPUs 6 A55 + 2 A76, divididas em grupos 3 gerenciados separadamente. Os nós são:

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

O padrão é o modo de frequência automática: schedutil (se quiser restaurá-lo, basta configurá-lo para este modo)

###### Definir frequência manual {#set-manual-frequency}
```bash
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq
416000   //Check current frequency
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 1612000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set the frequency to 1612000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq  # Check if it's set up successfully
1612000
#
```
Os outros dois conjuntos de CPUs são configurados de forma semelhante, bastando operar os nós correspondentes.

###### Alterar a frequência da GPU {#change-gpu-frequency}
###### Caminho do nó GPU {#gpu-node-path}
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
O padrão é o modo de conversão automática de frequência: simple_ondemand (para restaurá-lo, basta configurá-lo para este modo).

###### Definir frequência manual {#set-manual-frequency-1}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/cur_freq //Check current frequency
400000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/1800000.gpu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/1800000.gpu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/cur_freq  // Check if it's set up successfully
600000000
```
  **<font color='red'>Nota: Ao definir a frequência da GPU, você precisa continuar clicando ou deslizando a tela sensível ao toque (para atualizar a GPU)</font>**

###### Alterar frequência DDR {#change-ddr-frequency}
###### Caminho do nó DDR {#ddr-node-path}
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
O padrão é o modo de frequência automática: desempenho (se quiser restaurá-lo, basta configurá-lo para este modo)

###### Definir frequência manual  {#set-manual-frequency-2}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/cur_freq // Check current frequency
2400000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/a020000.dmcfreq/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 1200000000 | sudo tee /sys/class/devfreq/a020000.dmcfreq/userspace/set_freq > /dev/null  # Set the frequency to 1200000000
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/cur_freq   // Check if the setup was successful
1200000000
```

###### Alterar frequência NPU {#change-npu-frequency}
###### Caminho do nó da NPU {#npus-node-path}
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
O padrão é o modo de frequência automática: desempenho (se quiser restaurá-lo, basta configurá-lo para este modo).

###### Definir frequência manual  {#set-manual-frequency-3}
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

##### Modo de desempenho {#performance-mode}

```bash
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy0/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/1800000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/a020000.dmcfreq/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/3600000.npu/governor > /dev/null
```

<span id="doc-section-6" className="armsom-section-anchor" />

## Certificado de produto {#product-certificate}

### CE/FCC/RoHS {#ce--fcc--rohs}

## Declaração de Fornecimento {#supply-statement}

O ArmSoM-Sige6 será produzido pelo menos até janeiro 2036.

## Comprar amostras  {#purchase-samples}
ArmSoM loja on-line: 
ArmSoM Loja online Aliexpress: 

ArmSoM Loja Taobao: https://item.taobao.com/item.htm?id=1091107450553

OEM e ODM, entre em contato com: sales@armsom.org

## O que os outros dizem sobre o Sige6? {#what-do-others-say-about-the-sige6}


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

Sem medidas eficazes de resfriamento, a temperatura da superfície do chip principal pode exceder 60 graus. Ao manusear o dispositivo, evite o contato direto com o SoC e os indutores de energia circundantes para evitar queimaduras. Certifique-se de que o ambiente esteja bem ventilado durante a operação para evitar o acúmulo de calor localizado, o que pode levar ao superaquecimento. Além disso, não coloque o dispositivo sob luz solar direta. Veja o [Sige6 variante do ArmSoM Kit de resfriamento ativo](./sige-active-cooling-kit#sige6) para combinar pontos de montagem, fotos e orientações de instalação.

:::
