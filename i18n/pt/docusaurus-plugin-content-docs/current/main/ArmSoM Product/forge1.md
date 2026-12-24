---
title: "ArmSoM Forge1 RK3506J – Placa industrial e imagens Linux"
description: "Consulte as interfaces da placa ArmSoM Forge1, escolha uma imagem Buildroot para cartão SD ou NAND e localize a árvore de dispositivos no Linux mainline."
keywords: [ArmSoM, Forge1, RK3506J, Linux, Buildroot, Device Tree]
sidebar_label: "Forge1"
sidebar_position: 10
slug: /armsom-forge1
image: /img/forge/armsom-forge1.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import SdkSourceCards from '@site/src/components/SdkSourceCards';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="forge1-product-introduction" className="armsom-section-anchor" />

<ProductIntro model="forge1" title="ArmSoM Forge1 com RK3506J" />

[Especificações e conectores da placa](https://www.armsom.org/pt-br/armsom-forge1) · [Linux mainline e SDK da ArmSoM](#linux-support) · [Baixar imagens](#flash-images)

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Visão geral   {#overview}
A ArmSoM Forge1 é uma placa industrial com o processador Rockchip RK3506J de três núcleos Cortex-A7. A faixa de temperatura de operação é de −40 °C a 85 °C. A placa foi projetada para gateways industriais, interfaces homem-máquina (IHMs), controladores lógicos programáveis (CLPs), terminais portáteis de pagamento e painéis de controle de eletrodomésticos.

O mecanismo de hardware 2D integrado e o mecanismo de saída de vídeo minimizam a sobrecarga da CPU para atender aos exigentes requisitos de renderização gráfica.

A placa oferece RS485, USB 2.0, RMII, CAN, DSMC e Flexbus para integrar sensores, controladores e outros periféricos.

![ArmSoM-Forge1](/img/forge/forge1-banner-en.jpg)

<div className="armsom-image-caption">ArmSoM-Forge1</div>

## Manual do usuário do Forge1 {#forge1-user-manual}

<a href="#product-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>Manual do usuário do Forge1</h2>
            <p>Como começar com seu Forge1</p>
        </div>
    </div>
</a>

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Informações de hardware   {#hardware-information}

### Interfaces de Hardware   {#hardware-interfaces}
![armsom-forge1-front-back](/img/forge/armsom-forge1-layout.jpg)  

<div className="armsom-image-caption">armsom-forge1-frente-trás</div>


### Especificações de hardware   {#hardware-specifications}

<table>  
    <thead>  
        <tr>  
            <th>Categoria</th>  
            <th>Especificações</th>  
        </tr>  
    </thead>  
    <tbody align="left">  
        <tr>  
            <th>SoC</th>
            <th><li>Rockchip RK3506J</li></th>
        </tr>  
        <tr>  
            <th>CPU</th>  
            <th><li>RK3506 Processador Cortex-A7 de três núcleos</li></th>  
        </tr>  
        <tr>  
            <th>GPU</th>  
            <th><li>2D Motor Gráfico</li><li>Hardware de aceleração 2D integrado de alto desempenho</li></th>  
        </tr>  
        <tr>  
            <th>Memória</th>  
            <th><li>512MBDDR3L</li></th>  
        </tr>  
        <tr>  
            <th>Armazenamento</th>  
            <th><li>512MBNAND</li><li>Suporta expansão de cartão microSD</li></th>
        </tr>  
        <tr>  
            <th>Rede</th>  
            <th><li>2 × 100M Ethernet</li></th>  
        </tr>  
        <tr>  
            <th>Saída de vídeo</th>  
            <th><li>1 x MIPI DSI (2Pista 1.5Gbps)</li></th>  
        </tr>  
        <tr>  
            <th>Áudio</th>  
            <th><li>1 × Alto-falante</li><li>1 × MIC</li></th>  
        </tr>  
        <tr>  
            <th>USB Interfaces</th>  
            <th><li>1 × Tipo C (somente alimentação e programação)</li>  
            <li>1 × USB2.0 HOST</li></th>  
        </tr>  
        <tr>  
            <th>40-PIN</th>  
            <th><li>Parcialmente compatível com Raspberry Pi 40 pinos para conectividade periférica</li><li>Suporta UART/SPI/I2C/I2S/PWM/5V Potência/3.3V Potência</li></th>  
        </tr>  
        <tr>  
            <th>Fonte de alimentação</th>  
            <th><li>ENTRADA DC 12V/1A</li><li>Tipo 5V/2A</li></th>  
        </tr>  
        <tr>  
            <th>Botões</th>  
            <th><li>1x Maskrom Key (entra no modo de flash do maskrom)</li></th>  
        </tr>  
        <tr>  
            <th>OS</th>  
            <th><li>Oficialmente suportado por Rockchip: Buildroot</li><li>Outras imagens: Ubuntu, Debian, Armbian</li></th>
        </tr>  
        <tr>  
            <th>Dimensões</th>  
            <th><li>92 mm x 62mm</li></th>  
        </tr>  
        <tr>  
            <th>Temperatura operacional</th>  
            <th><li>-40℃ ~ 85℃</li></th>  
        </tr>  
    </tbody>  
</table>  

### RK3506J Diagrama de blocos   {#rk3506j-block-diagram}
<details>  
    <summary>  
      RK3506J Diagrama de blocos  
    </summary>  
        <img  
  src="/img/forge/rk3506j.png"  
  alt="rk3506j block diagram"  
  className="session-details-live-video"/>  
</details>  

### Definições de pinos   {#pin-definitions}
<details>
    <summary>
     40-cabeçalho PIN（2.54mm）
    </summary>
       
<div className='gpio_style'>  

| GPIO Número |  Função  |   Fixar    |  Fixar     |  Função  | GPIO Número |  
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: |   
|             |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |             |  
|     4     |   RM_IO4/SAI0_SDI0/GPIO0_A4_d| <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |           |             |
|     5     | RM_IO5/SAI0_SDI1/GPIO0_A5_d  |  <div className='green'>5</div>  | <div className='black'>6</div>  |    GND    |           |             |
|59|DSMC_SLV_RDYN/RM_IO31/UART5_RX_M1<br/>FLEXBUS0_D0/DSMC_CSN3/VO_LCDC_D0<br/>GPIO1_D3_d |  <div className='green'>7</div>  | <div className='green'>8</div>  |<div className='orange-txt'>UART0_TX</div>RM_IO22/JTAG_TCK_M1/GPIO0_C6_u   |     22      |
||GND|  <div className='black'>9</div>  | <div className='green'>10</div> |<div className='orange-txt'>UART0_RX</div>RM_IO23/JTAG_TMS_M1/GPIO0_C7_u  |     23  |
|58|DSMC_SLV_CSN0/RM_IO30/UART5_TX_M1<br/>FLEXBUS0_D1/DSMC_CSN2/VO_LCDC_D1<br/>GPIO1_D2_d| <div className='green'>11</div>  |<div className='green'>12</div>|GPIO1_D1_d/DSMC_SLV_D7<br/>RM_IO29UART5_RTSN_M1/DSM_AUD_LP_M0<br/>FLEXBUS0_D2/DSMC_DQS1/VO_LCDC_D2|57|
| 52 |DSMC_SLV_D2/FLEXBUS0_D7<br/>DSMC_D11/VO_LCDC_D7<br/>GPIO1_C4_d | <div className='green'>13</div>  | <div className='green'>14</div> |GPIO1_C5_d<br/>DSMC_SLV_D3/FLEXBUS0_D6<br/>DSMC_D12/VO_LCDC_D6|53|
|51  |DSMC_SLV_D1/RM_IO28/SAI2_SDO_M1<br/>FLEXBUS1_CSN_M5/FLEXBUS0_D8<br/>DSMC_D10/VO_LCDC_D8<br/>GPIO1_C3_d | <div className='green'>15</div>  | <div className='green'>16</div> |GPIO1_C2_d<br/>DSMC_SLV_D0/RM_IO27SAI2_SDI_M1<br/>FLEXBUS0_CSN_M5/DSM_AUD_RP_M0<br/>FLEXBUS0_D9/DSMC_D9/VO_LCDC_D9| 50 |
|  |  +3.3V | <div className='red'>17</div> | <div className='green'>18</div> |GPIO1_C1_d/DSMC_SLV_DQS0/SAI2_MCLK_M1<br/>FLEXBUS1_CSN_M4/DSM_AUD_RN_M0<br/>FLEXBUS0_CLK/DSMC_D8/VO_LCDC_D10    |  49 |
| 48 |DSMC_SLV_CLK/FLEXBUS0_CSN_M4<br/>DSMC_INT1/FLEXBUS1_CLK<br/>DSMC_RESETN/VO_LCDC_D11<br/>GPIO1_C0_d| <div className='green'>19</div>  | <div className='green'>20</div> |SARADC_IN2/GPIO4_B2_z| 138  |
| 46 |FLEXBUS0_CSN_M3/FLEXBUS0_D11<br/>FLEXBUS1_D14/DSMC_CSN0<br/>VO_LCDC_D13/GPIO1_B6_d| <div className='green'>21</div>  | <div className='green'>22</div> |GPIO1_B7_d<br/>FLEXBUS1_CSN_M3/FLEXBUS0_D10<br/>FLEXBUS1_D15/DSMC_RDYN/VO_LCDC_D1 | 47  |
| 44 |FLEXBUS0_CSN_M2/FLEXBUS0_D13<br/>FLEXBUS1_D12/DSMC_D6<br/>VO_LCDC_D15GPIO1_B4_d| <div className='green'>23</div>  | <div className='green'>24</div> |GPIO1_B5_d<br/>FLEXBUS1_CSN_M2/FLEXBUS0_D12<br/>FLEXBUS1_D13/DSMC_D7/VO_LCDC_D14 | 45 |
| |  GND | <div className='black'>25</div>  | <div className='green'>26</div> |GPIO1_B3_d<br/>RM_IO26/SAI2_LRCK_M1FLEXBUS1_CSN_M1<br/>FLEXBUS0_D14/FLEXBUS1_D11<br/>DSMC_INT3/VO_LCDC_D16|     43      |
|  41 |RM_IO24/UART5_CTSN_M1<br/>FLEXBUS1_CSN_M0/FLEXBUS1_D9<br/>DSMC_CSN1/VO_LCDC_D184<br/>GPIO1_B1_d|  <div className='green'>27</div>  | <div className='green'>28</div> |GPIO1_B2_d<br/>RM_IO25/SAI2_SCLK_M1FLEXBUS0_CSN_M1<br/>FLEXBUS0_D15/FLEXBUS1_D10<br/>DSMC_INT2/VO_LCDC_D17| 42 |
|40  |FLEXBUS0_CSN_M0/FLEXBUS1_D8<br/>DSMC_D5/VO_LCDC_D19<br/>GPIO1_B0_d| <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |           |
|38 |FLEXBUS1_D6/DSMC_D3<br/>VO_LCDC_D21/GPIO1_A6_d| <div className='green'>31</div>  | <div className='green'>32</div> |GPIO1_A7_d/FLEXBUS1_D7<br/>DSMC_D4/VO_LCDC_D20|    39     |
| 37  |FLEXBUS1_D5/DSMC_D2VO_LCDC_D22<br/>GPIO1_A5_d| <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |      |
| 35  |FLEXBUS1_D3/DSMC_D0/VO_LCDC_CLK<br/>GPIO1_A3_d| <div className='green'>35</div>  | <div className='green'>36</div> |GPIO1_A4_d/FLEXBUS1_D4<br/>DSMC_D1/VO_LCDC_D23   |    36      |
|33 |DSMC_SLV_INT/DSMC_INT0<br/>FLEXBUS1_D1/DSMC_CLKN<br/>VO_LCDC_VSYNC/GPIO1_A1_d | <div className='green'>37</div>  | <div className='green'>38</div> |GPIO1_A2_d/FLEXBUS1_D2<br/>DSMC_DQS0/VO_LCDC_HSYNC|     34     |
| |  GND | <div className='black'>39</div>  | <div className='green'>40</div> |GPIO1_A0_d/FLEXBUS1_D0<br/>DSMC_CLKP/VO_LCDC_DEN|     32     |

</div>  
</details>


<details>
    <summary>
    14-Cabeçalho PIN（2.54mm）
    </summary>

| Fixar  | Tarefa   | Descrição                          | Fixar  | Tarefa   | Descrição                          |
    :--------: | :---------: | :--------: |  :--------: |  :--------: |  :--------: | 
| 1    | RS485_A      | Sinal diferencial RS485 (positivo) | 2    | RS485_B      | Sinal diferencial RS485 (negativo) |
| 3    | CAN_L        | CAN Diferencial de barramento baixo             | 4    | CAN_H        | CAN Diferencial de barramento alto            |
| 5    | GND          | Aterramento do Sistema                        | 6    | GND          | Aterramento do Sistema (Design Redundante)     |
| 7    | MICIN_P      | Entrada de microfone positiva (diferencial) | 8    | MICIN_N      | Entrada de microfone negativa (diferencial) |
| 9    | MICIN_P      | Entrada de microfone positiva (canal alternativo) | 10   | MICIN_N      | Entrada de microfone negativa (canal alternativo) |
| 11   | GND          | Terra de sinal de áudio                  | 12   | VBAT_RTC     | Entrada de energia da bateria RTC              |
| 13   | SPK_P        | Saída de alto-falante positiva (unidade diferencial) | 14   | SPK_N        | Saída de alto-falante negativa (unidade diferencial) |

</details>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Recursos de Desenvolvimento   {#development-resources}

### Código-fonte do SDK {#sdk-source-code}

<SdkSourceCards model="forge1" />

### Linux mainline e SDK da ArmSoM {#linux-support}

**Primeira inicialização** — Escolha a imagem Buildroot da Forge1 para cartão SD ou memória NAND. Ambas usam Linux 6.1. Mantenha o kernel e a árvore de dispositivos da mesma versão do pacote.

**Desenvolvimento com Linux mainline** — O repositório principal do Linux inclui o arquivo [`rk3506j-armsom-forge1.dts`](https://github.com/torvalds/linux/blob/master/arch/arm/boot/dts/rockchip/rk3506j-armsom-forge1.dts). Ele descreve os dois controladores Ethernet, a memória SPI NAND, a interface do cartão SD e a UART0. Verifique USB, CAN, RS485 e vídeo na revisão da placa e na versão do kernel que você pretende usar.

**Como verificar o sistema em execução** — No terminal da placa, confira a versão do kernel, o modelo informado pela árvore de dispositivos carregada e as interfaces de rede. O modelo por si só não identifica a origem do kernel. Verifique a conexão de cada porta separadamente.

```sh
uname -r
cat /proc/device-tree/model && echo
ls /sys/class/net
```

<span id="flash-images" className="armsom-section-anchor" />

### Imagem Oficial {#official-image}

A ArmSoM organiza as imagens oficiais por modelo de placa. No Google Drive, abra `ArmSoM-Forge1/software` para encontrar as imagens da Forge1. [Guia de gravação de imagens](/getting-start/flash-img)

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" className="btn">
  <span>Link do Google Drive</span>
</a>

| Logotipo | Imagem do sistema | Baixar |
| :---: | :---: | :---: |
| ![Buildroot](/img/forge/buildroot-logo.png) | **Buildroot para Forge1**<br/>Imagens com Linux 6.1 para cartão SD ou memória NAND. O SDK oferece suporte a LVGL, RT-Thread 4.1, aplicativos bare-metal e multiprocessamento heterogêneo (AMP) e inclui patches em tempo real para PREEMPT_RT e Xenomai. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu para Forge1**<br/>Selecione a imagem Ubuntu para o seu lançamento na pasta do produto Forge1 no Google Drive. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Debian](/img/sige/debian12-1.png) | **Debian para Forge1**<br/>Verifique os nomes dos arquivos na pasta do produto Forge1 para versões Debian disponíveis e variantes de desktop. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Sistema de Terceiros {#third-party-system}

| Logotipo | Descrição | Baixar |
| :---: | :---: | :---: |
| ![Armbian](/img/armbian-logo.png) | **Armbian para Forge1**<br/>Armbian é uma estrutura para construção de imagens Linux para computadores de placa única. Ele combina um kernel específico da placa com uma escolha de espaço de usuário para produzir um sistema inicializável. Imagens pré-construídas baseadas em Debian ou Ubuntu estão disponíveis para Forge1. | [Armbian Forge1 downloads](https://armbian.com/boards/armsom-forge1) |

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
                <h2>Forge1SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Forge1 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>Forge1SMD</h2>
        </div>
    </div>
</a>
</div>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Manual do usuário   {#user-manual}

<span id="flash-tools" className="armsom-section-anchor" />

### Preparação de ferramentas {#tools-preparation}

Prepare a ArmSoM Forge1, escolha uma fonte de alimentação e separe o material de acordo com o meio de inicialização.

| Utilização | Material necessário |
| --- | --- |
| Alimentação (escolha uma opção) | Adaptador CC de 12 V (plugue com diâmetro externo de 5,5 mm e pino central de 2,0 mm na tomada J1) ou fonte USB-C de 5 V / 2 A. |
| Inicialização pelo cartão microSD | Cartão microSD (TF) com uma imagem do sistema, com pelo menos 8 GB e classe 10 ou superior. Para gravar a imagem, precisa de um computador e de um leitor de cartões. |
| Inicialização pela memória interna | Utilize o armazenamento instalado na placa. Para gravar uma imagem, ligue o computador à porta USB-C de programação da Forge1 com um cabo de dados USB-C. |

**Acessórios opcionais**

| Utilização | Material necessário |
| --- | --- |
| Depuração pela porta serial | Cabo serial USB–TTL para acompanhar o log de inicialização e acessar o console. |
| Rede com fios | Cabo Ethernet para ligar a Forge1 a um router ou switch. |

#### Acessórios {#accessories}
Projetamos o acessório oficial ArmSoM-Sige​​ para ajudá-lo a obter o desempenho ideal do seu computador.

<div class="cards">
  <a href="./armsom-display-7-hd" class="card-link">
    <div class="card">
      <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-7hd.png')} alt="Card Image"/>
      </div>
      <div class="card-content">
        <h2>Tela-7-HD</h2>
        <p>Uma tela sensível ao toque de 7 polegadas projetada para projetos interativos, como sistemas de entretenimento e painéis de informações.</p>
      </div>
    </div>
  </a>
</div>

<span id="doc-section-5" className="armsom-section-anchor" />

### Opções de gravação {#image-flashing}

<FlashOptions model="forge1" />

<span id="doc-section-6" className="armsom-section-anchor" />

## Testes de interfaces e desempenho {#interface-usage}

Se esta é a primeira vez que você usa o produto ArmSoM-Forge1, familiarize-se com suas interfaces de hardware para entender melhor o conteúdo subsequente.  

| Interface de Hardware | [Forge1](./armsom-forge1#hardware-interfaces) |  
|--------------------|-----------------------------------------------|  

### Série de depuração    {#debug-serial}
Conecte o cabo serial USB para TTL conforme mostrado abaixo:  

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)  

<div className="armsom-image-caption">armsom-sige7-debug</div>


| Forge1 Alfinete       | Conexão | Módulo serial |  
|------------------|------------|---------------|  
| **GND** (Alfinete 6)  | →          | GND           |  
| **TX** (Alfinete 8)   | →          | RX            |  
| **RX** (Alfinete 10)  | →          | TX            |  

### Ethernet   {#ethernet}
1. Conecte uma extremidade de um cabo Ethernet à porta Ethernet do Forge1 e a outra extremidade a um roteador. Certifique-se de que a rede esteja disponível.  
2. O sistema atribuirá automaticamente um endereço IP à interface Ethernet via DHCP na inicialização.  
3. Para visualizar o endereço IP no sistema Linux de Forge1:  
```bash  
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000  
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00  
    inet 127.0.0.1/8 scope host lo  
       valid_lft forever preferred_lft forever  
2: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN group default qlen 10  
    link/can  
3: eth0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000  
    link/ether 9e:06:ad:d5:e3:91 brd ff:ff:ff:ff:ff:ff  
4: eth1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000  
    link/ether 7e:09:de:1d:0c:46 brd ff:ff:ff:ff:ff:ff  
    inet 192.168.1.150/24 brd 192.168.1.255 scope global dynamic noprefixroute eth1  
       valid_lft 43173sec preferred_lft 37773sec  
```  

4. Use o `ping` comando para verificar a conectividade da rede (pressione `Ctrl+C` para sair):  
```bash  
armsom@armsom:~$ ping www.baidu.com
PING www.baidu.com (183.2.172.17): 56 data bytes  
64 bytes from 183.2.172.17: seq=0 ttl=52 time=10.838 ms  
...  
^C  
--- www.baidu.com ping statistics ---  
6 packets transmitted, 6 received, 0% packet loss  
```  

### USBInterface   {#usb-interface}
| Modelo   | Forge1 |  
|---------|--------|  
| **USB** | 1× Tipo-C (PD e programação), 1× USB 2.0 HOST |  

**Testando USB Dispositivos de Armazenamento**  
1. Insira uma unidade flash USB ou HDD externo na porta USB do Forge1.  
2. Verifique a detecção com:  
```bash  
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name  
   8        0  122880000 sda  
```  
3. Monte a unidade USB:  
```bash  
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```  
4. Verifique o uso e o ponto de montagem:  
```bash  
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test  
```  

### Áudio   {#audio}
**Listar dispositivos de áudio**  
```bash  
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****  
card 0: rockchiprk730 [rockchip-rk730], device 0: dailink-multicodecs HiFi-0  
```  

**Gravação**  
```bash  
arecord -D hw:0,0 -f S16_LE -t wav -c2 -r 16000 -d 3 t.wav  
```  

**Reprodução**  
```bash  
aplay t.wav  
```  

### RTC   {#rtc}
• Forge1 inclui um **LK8563S RTC IC**.  
• Insira uma bateria RTC de 2 pinos para alimentar o RTC.  

**Verifique o dispositivo RTC**  
```bash  
armsom@armsom:~$ sudo dmesg | grep rtc
[    6.407133] rtc-hym8563 6-0051: registered as rtc0  
```  

**Sincronizar a hora do sistema com o RTC**  
```bash  
armsom@armsom:~$ sudo hwclock -r                # Read RTC time
armsom@armsom:~$ sudo hwclock -w                # Write system time to RTC
armsom@armsom:~$ sudo poweroff
```  

**Verificação pós-reconexão**  
Depois de reconectar a bateria RTC:  
```bash  
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:35:40.461910+00:00  
armsom@armsom:~$ date
Fri Nov 3 10:36:01 UTC 2023  
```  

### MIPI DSI   {#mipi-dsi}
**Resolução Máxima**: 1280x1280@60fps.  

![armsom-forge1-display](/img/forge/armsom-forge1-display.jpg)

<div className="armsom-image-caption">armsom-forge1-display</div>


### CANFD   {#can-fd}
**Listar interfaces de rede**  
```bash  
armsom@armsom:~$ ifconfig -a
can0: <NOARP,MTU=16> ...  
```  

**CAN Configuração**  
```bash  
ip link set can0 down  
ip link set can0 type can bitrate 1000000 dbitrate 3000000 fd on  
ip -details link show can0  
ip link set can0 up  
```  

**CAN Teste FD**  
• **Enviar quadro padrão**:  
  ```bash  
  cansend can0 123##1DEADBEEF  
  ```  
• **Enviar quadro estendido**:  
  ```bash  
  cansend can0 00000123##1DEADBEEF  
  ```  
• **Monitore CAN Mensagens**:  
  ```bash  
  candump can0 &  
  ```  

## Certificado de produto {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

## Disponibilidade   {#availability}
O **Forge1** permanecerá em produção até pelo menos **Maio 2035**.

## Comprar amostras {#purchase-samples}
ArmSoM Site Oficial: [https://www.armsom.org/product-page/forge1](https://www.armsom.org/product-page/forge1)

ArmSoM Loja oficial do AliExpress: [https://aliexpress.com/item/3256807356692995.html](https://aliexpress.com/item/3256807356692995.html) 

ArmSoM Loja Oficial Taobao: [https://item.taobao.com/item.htm?id=895906881225](https://item.taobao.com/item.htm?id=895906881225)

Para OEM e ODM, entre em contato com: sales@armsom.org

## O que os outros dizem sobre o Forge1? {#what-do-others-say-about-the-forge1}

- [CNX](https://www.cnx-software.com/2025/03/26/armsom-forge1-industrial-rockchip-rk3506j-sbc/): $23 ArmSoM Forge1 SBC industrial é alimentado por Rockchip RK3506J SoC
- [seufoss](https://news.itsfoss.com/armsom-forge1/): ArmSoM's Forge1 parece uma solução versátil para aplicativos incorporados e multimídia
- [laboratório de eletrônica](https://www.electronics-lab.com/armsom-forge1-sbc-features-rockchip-rk3506j-soc-with-cortex-a7-m0-cores-for-industrial-and-audio-applications/)：ArmSoM Forge1 Recursos SBC Rockchip RK3506J SoC com núcleos Cortex-A7/M0 para aplicações industriais e de áudio
- [verificação de caderno](https://www.notebookcheck.com/Forge1-Neue-IoT-Alternative-zum-Raspberry-Pi-startet-guenstig.986743.0.html)：Forge1: Nova alternativa de IoT para Raspberry Pi iniciada rapidamente
- [taoofmac](https://taoofmac.com/space/reviews/2025/07/26/2145)：O ArmSoM Forge1
- [Platima Tinkers](https://www.youtube.com/watch?v=dwth8_nQvG4): ArmSoM Forge1 e Sige7 - O melhor ARM SBC que já testei!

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
