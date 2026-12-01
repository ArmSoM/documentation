---
title: "ArmSoM P2 Pro | RK3308 Documentação da placa de desenvolvimento de áudio e IoT"
description: "O ArmSoM-P2pro é alimentado pelo Rockchip RK3308B-S, que vem com um processador ARM Cortex-A35 quad-core de 64 bits, USB, Ethernet, Bluetooth, conectividade sem fio e um mecanismo de detecção de voz. MIC/PDM/SPDIF/I2S),RK3308 é o produto ideal para aplicações de IoT e voz." 
keywords: [armsom, armsom-p2pro, rockchip, open source router，open source hardware]
sidebar_label: "P2pro"
sidebar_position: 12
slug: /armsom-p2pro
image: /img/link/p2pro.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
---

# Introdução do produto {#product-introduction}

Vamos conhecer o P2pro em 5 minutos.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">Visão geral</a><a href="#doc-section-2">Hardware</a><a href="#doc-section-3">Recursos</a><a href="#doc-section-4">Manual do usuário</a><a href="#doc-section-5">Comprar amostras</a><a href="#doc-section-6">O que os outros dizem sobre o P2 pro?</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## Visão geral {#overview}

O ArmSoM-P2pro é alimentado pelo Rockchip RK3308B-S, que vem com um processador ARM Cortex-A35 quad-core de 64 bits, USB, Ethernet, Bluetooth, conectividade sem fio e um mecanismo de detecção de voz. MIC/PDM/SPDIF/I2S),RK3308 é o produto ideal para aplicações de IoT e voz. O ArmSoM-p2pro usa 512MB RAM DDR3 e usa eMMC (opcional) ou cartão SD como armazenamento do sistema operacional.

![ArmSoM-P2pro](/img/link/p2pro.jpg)

<div className="armsom-image-caption">ArmSoM-P2pro</div>


### Parâmetros principais {#key-parameters}

- **SoC**: Rockchip RK3308
- **CPU**: ARM Cortex-A35@ de núcleo quádruplo 1.2GHz, 28nm
- **RAM**: 512MB DDR3
- **Flash**: 8GB eMMC, opcional
- **Wi-Fi e Bluetooth**: 802.11 a/b/g/n/ac & BT5.0 (AP6256)
- **Tensão operacional**: Tensão de entrada de ampla faixa, 5V (tolerância de tensão ±5%)  
- **Temperatura operacional**: 0°C ~ 70°C
- **Sistema operacional**: 
  - **Oficialmente apoiado por Rockchip**: Debian11, Buildroot
  - **Suporte de terceiros**: istoreos (openwrt)
- **Peso**: 42g
- **Tamanho**: 52.5mm × 65mm 

<span id="doc-section-2" className="armsom-section-anchor" />

## Hardware {#hardware}

### Interface de Hardware {#hardware-interface}

![armsom-p2pro-layout](/img/link/armsom-p2pro-layout.png)  

<div className="armsom-image-caption">armsom-p2pro-layout</div>


:::tip

O módulo PoE e o módulo eMMC do P2pro são acessórios opcionais.

:::

### Diagrama de blocos rk3308b-s {#rk3308b-s-block-diagram}

<details>
    <summary>
      Diagrama de blocos rk3308b-s
    </summary>
    <img
  src="/img/sige/rk3308b-s.png"
  alt="rk3308b-s block diagram"
  className="session-details-live-video"/>
</details>

### Especificações de hardware   {#hardware-spec}

<details>
    <summary>
      Especificações de hardware P2pro
    </summary>

|         Modelo         |                        ArmSoM-p2 pro                         |
| :-------------------: | :----------------------------------------------------------: |
|          SoC          |                      RockChip RK3308B-S                      |
|          CPU          |               ARM quad-core Cortex-A35@1.3GHz                |
|          RAM          |                      256MB/512MB, DDR3                       |
|         Flash         |      8GB, eMMC opcional. Suporta expansão de cartão MicroSD      |
|      Rede       | 1x 100Mbit/s Ethernet (PoE opcional),802.11 a/b/g/n/ac & BT5.0 (AP6256) |
|          USB          |                   1x USB 2.0,1x USB Tipo-C                   |
|      Entrada de áudio      |        8x MIC(40PIN Cabeçalho),1x PDM/I2S(40PIN Cabeçalho)         |
|     Saída de áudio      | 2x Saída de linha (40PIN Header),1x SPDIF out (40PIN Header),1x Conector de áudio |
|   Outras interfaces    | 1x SPI/UART(12Cabeçalho PIN),1x I2S(40PIN Cabeçalho;8canal,SDI=4CH,SDO=4CH),1x I2C(12PIN Cabeçalho),1x UART(12PIN Cabeçalho),2x PWM(12Cabeçalho PIN),1x ADC(40Cabeçalho PIN) |
|        Botões        |              1x Botão de reinicialização, 1x Botão de recuperação              |
|          LED          |                         1xLED(RGB)                          |
|     Fonte de alimentação      |                      USB Tipo-C(5V/2A)                       |
|          OS           |                 Debian11, Buildroot,istoreos                 |
|      Dimensões       |                        65mm x 52.5mm                         |
|        Peso         |                             30g                              |
| Temperatura operacional |                          0°C ~ 70°C                          |

</details>


### Definição de pino de hardware    {#hardware-pin-definition}

<details>
    <summary>
        40-PIN GPIO
    </summary>
   
<div className='gpio_style'>

| número GPIO |               Função               |               Fixar               |               Fixar               |            Função             | número GPIO |
| :---------: | :----------------------------------: | :-----------------------------: | :-----------------------------: | :-----------------------------: | :---------: |
|             |                +3.3V                 |  <div className='red'>1</div>   |  <div className='red'>2</div>   |              +5.0V              |             |
|             |             ADC_KEY_IN1              | <div className='green'>3</div>  |  <div className='red'>4</div>   |              +5.0V              |             |
|     69      |       GPIO2_A5 / I2S0_SCLK_TX        | <div className='green'>5</div>  | <div className='black'>6</div>  |       SPDIF_TX / GPIO0_C1       |     17      |
|     70      |  I2S0_SCLK_RX / GPIO2_A6 / PDM_CLK   | <div className='green'>7</div>  | <div className='green'>8</div>  |     I2S0_LRCK_TX / GPIO2_A7     |     71      |
|     68      | I2S0_8CH_MCLK / GPIO2_A4 / I2S0_MCLK | <div className='black'>9</div>  | <div className='green'>10</div> |     I2S0_LRCK_RX / GPIO2_B0     |     72      |
|     73      |         GPIO2_B1 / I2S0_SDO0         | <div className='green'>11</div> | <div className='green'>12</div> | PDM_SDI0 / GPIO2_B5 / I2S0_SDI0 |     77      |
|     74      |         GPIO2_B2 / I2S0_SDO1         | <div className='green'>13</div> | <div className='black'>14</div> | PDM_SDI1 / GPIO2_B6 /I2S0_SDI1  |     78      |
|     75      |         GPIO2_B3 / I2S0_SDO2         | <div className='green'>15</div> | <div className='green'>16</div> | PDM_SDI2 / GPIO2_B7 / I2S0_SDI2 |     79      |
|     76      |         GPIO2_B4 / I2S0_SDO3         | <div className='green'>17</div> | <div className='green'>18</div> | GPIO2_C0 / PDM_SDI3 / I2S0_SDI3 |     80      |
|             |                 GND                  | <div className='green'>19</div> | <div className='black'>20</div> |               GND               |             |
|             |              LINEOUT_L               | <div className='green'>21</div> | <div className='green'>22</div> |            LINEOUT_R            |             |
|             |               MICBIAS1               | <div className='green'>23</div> | <div className='green'>24</div> |            MICBIAS2             |             |
|             |                MICP1                 | <div className='green'>25</div> | <div className='green'>26</div> |              MICN1              |             |
|             |                MICP2                 | <div className='green'>27</div> | <div className='green'>28</div> |              MICN2              |             |
|             |                MICP3                 | <div className='green'>29</div> | <div className='green'>30</div> |              MICN3              |             |
|             |                MICP4                 | <div className='green'>31</div> | <div className='green'>32</div> |              MICN4              |             |
|             |                MICP5                 | <div className='green'>33</div> | <div className='green'>34</div> |              MICN5              |             |
|             |                MICP6                 | <div className='green'>35</div> | <div className='green'>36</div> |              MICN6              |             |
|             |                MICP7                 | <div className='green'>37</div> | <div className='green'>38</div> |              MICN7              |             |
|             |                MICP8                 | <div className='green'>39</div> | <div className='green'>40</div> |              MICN8              |             |

</div>  
</details>
 
<details>
    <summary>
        12-PIN GPIO
    </summary>
   
<div className='gpio_style'>

| número GPIO |                           Função                           |               Fixar               |               Fixar               |          Função          | número GPIO |
| :---------: | :----------------------------------------------------------: | :-----------------------------: | :-----------------------------: | :------------------------: | :---------: |
|     65      |                UART0_TX / GPIO2_A1 / SPI0_TX                 | <div className='green'>1</div>  | <div className='green'>2</div>  |    I2C1_SDA / GPIO0_B3     |     11      |
|     64      |                UART0_RX / GPIO2_A0 / SPI0_RX                 | <div className='green'>3</div>  | <div className='green'>4</div>  |    I2C1_SCL / GPIO0_B4     |     12      |
| 57 |           SPI2_CS / I2C0_SCL / GPIO1_D1 / UART1_TX           | <div className='green'>5</div>  |  <div className='red'>6</div>   |        VCC_IO +3.3V        | |
| 56 |          SPI2_CLK / I2C0_SDA / GPIO1_D0 / UART1_RX           | <div className='green'>7</div>  | <div className='black'>8</div>  |            GND             |             |
|     55      | JTAG_TMS / <div className='orange-txt'>UART2_TX_M0</div> / GPIO1_C7 / SPI2_TX | <div className='green'>9</div>  | <div className='green'>10</div> | PWM2 / GPIO0_B7 / I2C3_SDA |     15      |
|     54      | JTAG_TCK / <div className='orange-txt'>UART2_RX_M0</div> / GPIO1_C6 / SPI2_RX | <div className='green'>11</div> | <div className='green'>12</div> |  PWM3 / GPIO0_C0 / IR_RX   |     16      |
</div>   
  
</details>

<span id="doc-section-3" className="armsom-section-anchor" />

## Recursos {#resources}

### Código Fonte {#source-code}

<div class="cards">
<a href="https://github.com/ArmSoM/armsom-p2pro-bsp" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Código Fonte</h2>
            <p>Armbian Linux estrutura de construção</p>
        </div>
    </div>
</a>
</div>

### Imagem Oficial {#official-image}

A equipe ArmSoM usa Debian bullseye como sistema operacional oficial.[Como fazer flash de imagem](https://docs.armsom.org/getting-start/flash-img)📤

#### Baixar {#download}

Os seguintes sistemas foram testados e verificados pelo oficial ArmSoM:

Endereço do disco de rede: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Link do Google Drive</span>
</a>

| logotipo  | Descrição  | Baixar|
|:--------: | :---------: | :--------:  | 
| ![Debian 11](/img/sige/debian11-1.png) | **Debian 11 para P2pro:** <br/>Debian 11 (Bullseye) imagens do sistema. Abra a pasta do produto correspondente na unidade compartilhada; as versões disponíveis e variantes de desktop estão listadas lá. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Sistema de Terceiros   {#third-party-system}

| logotipo  | Descrição  | Baixar|
|:--------: | :---------: | :--------:  | 
|Openwrt | **Openwrt para P2pro:** <br/>Openwrt é um sistema Linux embarcado altamente modular e automatizado com componentes de rede poderosos e escalabilidade. |[Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

### Recursos de hardware {#hardware-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>p2pro SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>p2pro 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>SMD p2pro</h2>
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
</div>
<br/>

:::tip
 Histórico de alterações de versão
v1.0 é uma versão interna (não divulgue agora)  
:::

<span id="doc-section-4" className="armsom-section-anchor" />

## Manual do usuário {#user-manual}

O manual do usuário do P2pro ajuda os usuários a compreender o uso básico e o trabalho de preparação necessário para o P2pro. 

Seu modelo e versão de hardware podem ser encontrados impressos na placa quando você adquiriu o P2pro.

Este artigo fornece uma visão geral das informações do produto com o máximo de detalhes possível.

### Primeiros passos {#getting-started}

Antes de começar a usar ArmSoM-P2pro, prepare os seguintes itens

#### Preparação de ferramentas {#tool-preparation}

* Placa principal P2pro
* Fonte de alimentação: USB Tipo-C
  * Suporte 5V/2A
* Instalação do sistema (escolha uma) 
  * Inicialização do cartão MicroSD/cartão TF
    * Cartão MicroSD/cartão TF, Classe 10 ou superior, pelo menos 8GB SDHC e leitor de cartão
    * A seguir estão os cartões TF de alta velocidade testados e verificados pela equipe ArmSoM
      * SanDisk 32GB TF (MicroSD) (recomendado pelo desenvolvedor)
      * SanDisk 32GB TF (MicroSD) Gravador de direção e cartão de armazenamento dedicado para vigilância de segurança (recomendado para uso de longo prazo)
      * Sandisk TF 8G Class10 microSD
      * Sandisk TF 128G Class10 microSD XC TF 128G 48MB/S:
  * Inicialização eMMC integrada  
    * USB Cabo de dados tipo C, porta tipo P2pro conectada ao computador, gravação de imagem.

#### Opções opcionais {#optional-options}

* Cabo Ethernet
  * P2pro suporta acesso Ethernet, até 100M.
  * O cabo de rede é usado para conectar o P2pro à rede local e à Internet.
* WI-FI sem fio
  * P2pro suporta acesso à Internet sem fio e suporta 802.11 a/b/g/n/ac e BT5.0 (AP6256)
* Cabo de áudio
  * Você pode reproduzir áudio através de alto-falantes ou fones de ouvido usando um conector 3.5 mm padrão.
* Cabo de dados USB-A a USB-C

### Imagem piscando  {#image-flashing}

<div class="cards">
    <a href="./getting-start/flash-img" class="card-link">
        <div class="card">
            <div class="icon">
                <i>🎇</i>
            </div>
            <div class="content">
                <h2>Imagem do sistema Flash</h2>
            </div>
        </div>
    </a>
</div>


### Configuração da interface  {#interface-setup}

Se esta é a primeira vez que usa o ArmSoM-P2pro, familiarize-se com o [Interfaces periféricas](#Hardware Interface) primeiro para entender melhor o seguinte.

#### 100M Ethernet   {#100m-ethernet}

Se você estiver usando acesso Ethernet com fio, insira o cabo de rede na porta RJ45 em ArmSoM-P2pro e a luz da porta de rede piscará, indicando que o hardware está conectado corretamente.  

Configurar Ethernet manualmente

- Mudar para usuário root  

```bash 
sudo su
```

- Verifique se a Ethernet está funcionando corretamente com o comando ifconfig, e ele exibirá a placa de rede eth0 e o endereço IP Ethernet. Além disso, use a ferramenta ping para determinar se a rede está conectada.

```bash
ifconfig
ping www.baidu.com  
```

- Se não conseguir fazer ping, tente

```bash 
$ sudo dhclient eth0
```

#### Depurar porta serial    {#debug-serial-port}

A localização da porta serial de depuração é o pino 9 e 11 do cabeçalho do pino 12

| P2pro           | Conexão | Módulo serial |
| --------------- | ---------- | ------------- |
| **GND** (pino 8) | --->      | GND           |
| **TX** (pino 9)  | --->      | RX            |
| **RX** (pino 11) | --->      | TX            |

![armsom-p2pro-debug](/img/link/armsom-p2pro-debug.png)  

<div className="armsom-image-caption">armsom-p2pro-depurar</div>


#### WIFI {#wifi}
```
# 1. Open the WIFI
root@linaro-alip:/# nmcli r wifi on
# 2. Scan WIFI
root@linaro-alip:/# nmcli dev wifi
# 3. Connect to WIFI network
root@linaro-alip:/# nmcli dev wifi connect "wifi_name" password "wifi_password"
```

| wi-fi p2pro       | 2.4G  | 5G |
| --------------- | ----- | ------ |
| debian | Tx 25 Mbps Rx 46 Mbps | Tx 130 Mbps Rx 132 Mbps  |
| istoreos  | Tx 131 Mbps Rx 130 Mbps | Tx 194 Mbps Rx 193 Mbps|

#### BT {#bt}

```
# 1. Activate Bluetooth
root@linaro-alip:/# service bluetooth start
# 2. Enter bluetoothctl
root@linaro-alip:/# bluetoothctl
# 3. Enter the following command to connect
root@linaro-alip:/# power on
root@linaro-alip:/# agent on
root@linaro-alip:/# default-agent
root@linaro-alip:/# scan on
root@linaro-alip:/# pair yourDeviceMAC
```

#### Áudio {#audio}

**Veja as placas de som no sistema: ** 

```bash
root@linaro-alip:~# aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchiprk3308a [rockchip,rk3308-acodec], device 0: dailink-multicodecs ff560000.acodec-0 [dailink-multicodecs ff560000.acodec-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 7: Loopback [Loopback], device 0: Loopback PCM [Loopback PCM]
  Subdevices: 8/8
  Subdevice #0: subdevice #0
  Subdevice #1: subdevice #1
  Subdevice #2: subdevice #2
  Subdevice #3: subdevice #3
  Subdevice #4: subdevice #4
  Subdevice #5: subdevice #5
  Subdevice #6: subdevice #6
  Subdevice #7: subdevice #7
card 7: Loopback [Loopback], device 1: Loopback PCM [Loopback PCM]
  Subdevices: 8/8
  Subdevice #0: subdevice #0
  Subdevice #1: subdevice #1
  Subdevice #2: subdevice #2
  Subdevice #3: subdevice #3
  Subdevice #4: subdevice #4
  Subdevice #5: subdevice #5
  Subdevice #6: subdevice #6
  Subdevice #7: subdevice #7

```

**tocar música**

```
root@linaro-alip:/# aplay -D plughw:0,0  ./usr/share/sounds/alsa/Rear_Right.wav
```

#### USBInterface   {#usb-interface}

ArmSoM-P2pro fornece uma porta USB 2.0.

#### Interface de microfone {#mic-interface}

![armsom-p2pro-8mic](/img/link/armsom-p2pro-8mic.jpg)

<div className="armsom-image-caption">armsom-p2pro-8mic</div>


**Ver todos os ganhos de codec integrados**

```
amixer contents
```

O som de saída do fone de ouvido está muito baixo

Verifique o ganho atual de saída dos canais esquerdo e direito do codec:
```
amixer cget name='DAC HPOUT Left Volume'
amixer cget name='DAC HPOUT Right Volume'
```

Ajuste o ganho base conforme necessário:
```
amixer cset name='DAC HPOUT Left Volume' 18
amixer cset name='DAC HPOUT Right Volume' 18
```

Ajustar o volume (porcentagem):

```
amixer cset name='Master Playback Volume' 40
```

**gravação**

Ajuste de ganho de microfone para codec integrado

- Grupo 0: mic1/mic2; Grupo 1: mic3/mic4; Grupo 2: mic5/mic6; Grupo 3: mic7/mic8

- O prefixo "ADC MIC" indica ajuste do ganho linear do estágio frontal MIC PGA

- O prefixo "ADC ALC" indica ajuste do ganho linear do backstage ALC

```
amixer cset name='ADC MIC Group 0 Right Gain'  3
amixer cset name='ADC MIC Group 0 Left Gain'  3
amixer cset name='ADC ALC Group 0 Left Volume'  31
amixer cset name='ADC ALC Group 0 Right Volume'  31

amixer cset name='ADC MIC Group 1 Right Gain'  3
amixer cset name='ADC MIC Group 1 Left Gain'  3
amixer cset name='ADC ALC Group 1 Left Volume'  31
amixer cset name='ADC ALC Group 1 Right Volume'  31

amixer cset name='ADC MIC Group 2 Right Gain'  3
amixer cset name='ADC MIC Group 2 Left Gain'  3
amixer cset name='ADC ALC Group 2 Left Volume'  31
amixer cset name='ADC ALC Group 2 Right Volume'  31

amixer cset name='ADC MIC Group 3 Right Gain'  3
amixer cset name='ADC MIC Group 3 Left Gain'  3
amixer cset name='ADC ALC Group 3 Left Volume'  31
amixer cset name='ADC ALC Group 3 Right Volume'  31

export ALSA_LIB_ADD_GAIN=3

// When the sampling rate is greater than 16000hz, the recording command should add the parameters --period-size=1024 --buffer-size=4096
arecord -D hw:0,0 -c 8 -r 44100 -f S16_LE --period-size=1024 --buffer-size=4096 test.wav

```

<span id="doc-section-5" className="armsom-section-anchor" />

## Comprar amostras  {#purchase-samples}
ArmSoM loja on-line: [https://www.armsom.org/product-page/p2pro](https://www.armsom.org/product-page/p2pro)
 
ArmSoM Loja online Aliexpress: [https://www.aliexpress.com/item/3256805779421715.html](https://www.aliexpress.com/item/3256805779421715.html) 

ArmSoM Loja Taobao: [https://item.taobao.com/item.htm?id=735000017740](https://item.taobao.com/item.htm?id=735000017740)

OEM e ODM, entre em contato com: sales@armsom.org

<span id="doc-section-6" className="armsom-section-anchor" />

## O que os outros dizem sobre o P2 pro? {#what-do-others-say-about-the-p2-pro}

- [morrolinux](https://www.youtube.com/watch?v=VpLqDEx-7H8): Parece um Raspberry Pi, mas com um NPU para IA.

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
