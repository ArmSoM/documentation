---
title: "ArmSoM Sige7 | RK3588 Документация по одноплатному компьютеру"
description: "ArmSoM Sige7 — это одноплатный компьютер RK3588 для периферийного искусственного интеллекта, 8K мультимедиа и высокоскоростных встроенных разработок, с процессором 8-ядерным процессором, производительностью NPU до 6 TOPS, двумя 2.5GbE и PCIe расширение."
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

<ProductIntro model="sige7" title="Введение продукта: Sige7" />

Давайте познакомимся с Sige7 за 5 минут.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Обзор {#overview}

ArmSoM-Sige7 оснащен новейшим флагманским Rockchip RK3588 восьмиъядерным 64-битным процессором с максимальной частотой 2.4GHz, NPU 6 TOPS и оперативной памятью до 32GB. 

![ArmSoM-sige7](/img/sige/sige7-bananer.png)

<div className="armsom-image-caption">ArmSoM-sige7</div>


:::tip
подсказка Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) SBC с ИИ;
- [ArmSoM-AIM7](./armsom-aim7) AIM7 основная плата, [ArmSoM-AIM-IO](./armsom-aim7#aim-io)  Плата ввода-вывода AIM Companion;
- [ArmSoM-LM7](./armsom-lm7) Основная плата LGA, [ArmSoM-W3](./armsom-w3) Комплект для изготовления основной платы LGA;

Благодаря мощной экосистеме и разнообразию модулей расширения ArmSoM может помочь пользователям легко перейти от идей к прототипу и массовому производству, что делает его идеальной творческой платформой для творцов, мечтателей и любителей.

:::

Sige 7 применяется для различных приложений, таких как ПК ARM, периферийные вычисления, облачные серверы, искусственный интеллект, облачные вычисления, виртуальная/дополненная реальность, блокчейн, интеллектуальные сетевые видеорегистраторы и многое другое.
 

### Ключевой параметр {#key-parameter}

- **SoC**: Rockchip RK3588
- **CPU**: 4x Cortex-A76 @ 2.4GHz + 4x Cortex-A55 @ 1.8GHz, 8нм
- **GPU**: ARM Mali-G610 MP4 
- **NPU**: До 6 TOPS (INT8), поддерживает смешанные вычисления INT4/INT8/INT16.
- **ВПУ/кодек**:
  - **Аппаратное декодирование**: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **Аппаратное кодирование**: 8K@30fps H.265 / H.264
- **RAM**: 8GB/16GB/32GB (макс. 32GB) 64бит LPDDR4/LPDDR4x
- **Хранение**: 64GB/128GB eMMC
- **WIFI/BT**: IEEE 802.11a/b/g/n/ac/ax WIFI6 и BT5 [AP6275P](https://www.ampak.com.tw/tw/product/WiFi-Bluetooth/Stamp-Type-2T2R/AP6275P)
- **Рабочее напряжение**: Широкий входное напряжение, от 5V до 23V (допуск ±5%)
- **Рабочая температура**: 0°C ~ 80°C  
- **OS**: 
  - **Официальный**: Android 12.0, Debian 11, Buildroot
  - **3-я вечеринка**: Armbian, Ubuntu 22.04, Ubuntu 24.04, Arch Linux, openSUSE
- **PCB**: 12-слой
- **Вес**: 46.6g
- **Размер**: 92mm × 62mm x 14.6mm

<span id="doc-section-2" className="armsom-section-anchor" />

## Начало работы {#getting-started}

<a href="#sige-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>Sige7 Руководство пользователя</h2>
            <p>Как начать использовать Sige</p>
        </div>
    </div>
</a>





<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Аппаратное обеспечение {#hardware}

### Аппаратный интерфейс {#hardware-interface}

![ArmSoM-Sige7 front & back](/img/sige/armsom-sige7-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige7 спереди &amp; сзади</div>

![ArmSoM-sige7-Metal-shell](/img/sige/sige7-Metal-shell.jpeg)

<div className="armsom-image-caption">ArmSoM-sige7-Металлическая оболочка</div>


:::tip

На Sige7 есть два идентичных порта Type-C, но только порт Type-C (только PD) предназначен для подачи питания.

:::
 
### Спецификация оборудования {#hardware-spec}
<details>
    <summary>
        Sige7 Спецификация оборудования
    </summary>
    <table>
    <thead>
        <tr>
            <th>Категория</th>
            <th>Функциональные параметры</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>SOC</th>
            <th><li>РокЧип RK3588</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588 Четырехъядерный процессор Cortex-A76@ 2.4GHz+Четырехъядерный процессор Cortex-A55@ 1.8GHz，8нм процесс</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>GPU Mali-G610 MP4 (кэш L2: 4x256KB)</li><li>Поддерживает OpenGL ES3.2/OpenCL2.2/Vulkan1.1</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8(3 ядро NPU)</li><li>Поддерживает смешанные вычисления INT4/INT8/INT16.</li><li>Поддерживает такие платформы, как TensorFlow, MXNet, PyTorch, Caffe, Tflite, Onnx NN, Android NN и т. д.</li></th>
        </tr>
         <tr>
            <th>ВПУ/кодек</th>
            <th><li>Аппаратное декодирование: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1 и 1080P@60fps MPEG-2/-1/VC-1/VP8</li><li>Аппаратная кодировка: 8K@30fps H.265 / H.264</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>Встроенный интернет-провайдер 48MP с HDR и 3DNR</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>8GB/16GB/32GB（макс. 32GB ）64бит LPDDR4/LPDDR4x</li></th>
        </tr>
        <tr >
            <th>Вспышка</th>
            <th><li>32GB/64GB/128GB eMMC</li><li>Поддержка расширения карты MicroSD</li><li>M.2 Разъем M-KEY: PCIe3.0 NVMe SSD</li></th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>1x M.2 Ключ M (PCIe 3.0 4-дорожки). Расширяемая поддержка SSD для карт SSD 2280/2260/2242/2230 M.2 </li></th>
        </tr>
        <tr>
            <th>сеть</th>
            <th><li>2x 2.5G Ethernet</li><li>Встроенный IEEE 802.11a/b/g/n/ac/ax WIFI6 и BT5 (AP6275P)</li></th>
        </tr>
        <tr>
            <th>Видеовыход</th>
            <th><li>1x HDMI 2.1, поддерживает 8K@60fps</li><li>1x MIPI DSI до 4K@60fps</li><li>1x DP 1.4 до 8K@30fps</li></th>
        </tr>
        <tr>
            <th>Видео вход</th>
            <th><li>2x 4-полоса MIPI CSI, до 2.5Gbps на полосу</li></th>
        </tr>
        <tr>
            <th>Аудио</th>
            <th><li>1x HDMI аудиовыход</li><li>1x аудиовыход HP</li><li>1x USB Type-C 3.0 (DP1.4) аудиовыход</li></th>
        </tr>
        <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (USB 3.1 Ген 1), до 5Gbps</li><li>1x USB Тип-C 3.0(DP1.4/OTG)</li><li>1x USB 2.0 High（480Mbps）/Full（12Mbps）/Low-Speed（1.5Mbps） режимы </li></th>
        </tr>
        <tr>
            <th>40-ПИН-код</th>
            <th><li>Полностью совместим с разъемом Raspberry Pi 40-PIN для подключения множества дополнительных модулей. </li><li>Поддерживает UART/SPI/I2C/I2S/PWM/ADC/5V Power/3.3V Power</li></th>
        </tr>
        <tr>
            <th>Другое</th>
            <th><li>1x 5V интерфейс вентилятора</li><li>1x разъем батареи для маломощного чипа RTC HYM8563TS </li><li>2x светодиодов — зеленый светодиод мигает при запуске системы, красный светодиод контролируется пользователем.</li></th>
        </tr>
        <tr>
            <th>Входная мощность</th>
            <th><li>Широкий диапазон входного напряжения 5V-23V: поддерживает USB PD типа C 2.0, 9V/2A, 12V/2A, 15V/2А, 20V/2А</li></th>
        </tr>
        <tr>
            <th>Кнопки</th>
            <th><li>1x Кнопка PWRON для режима сна/пробуждения</li><li>1x Кнопка сброса для перезагрузки</li><li>1x Кнопка Maskrom для режима записи Maskrom.</li></th>
        </tr>
        <tr>
            <th>Поддержка ОС</th>
            <th><li>Официально: :Android 12.0，Debian11，Buildroot</li><li>3rd Party: Armbian, Ubuntu 20.04, Ubuntu22.04, Kylin OS</li></th>
        </tr>
        <tr>
            <th>Размеры</th>
            <th><li>92 mm x 62mm</li></th>
        </tr>
        <tr>
            <th>Рабочая температура</th>
            <th><li>0℃ ~ 80℃</li></th>
        </tr>
    </tbody>
</table>
</details>

<details>
    <summary>
       Сравнение характеристик Sige7/5/3/1
    </summary>

|        | Sige7  | Sige5 | Sige3 |Sige1 |
| --------- | ----- | --- |--- | --- | 
| Процесс SoC | 8нм | 8нм | 22нм | 28нм |  
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz и Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz и Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 @2GHz | Rockchip RK3528 <br/> Cortex-A53 x4 @2GHz | 
| GPU | АРМ Мали-G610 MP4  | Графический процессор ARM Mali G52 MC3 | Рука Mali‑G52‑2EE | Графический процессор ARM Mali-450 |
| NPU | 6TOPS@INT8(3 ядро NPU)  | 6TOPS@INT8(2 ядро NPU) | 1TOP@INT8 | - |
| RAM | 4GB/8GB/16GB/32GB 64-бит LPDDR4x | 4/8/16GB 32-бит LPDDR4x | 2/4GB 32-бит LPDDR4x |  2/4GB 32-бит LPDDR4x|
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| TF-карта | Слот Molex, спецификация 2.x/3.x/4.x(SDSC/SDHC/SDXC)| Да| Да |   Да|
| Выход | 1x HDMI 2.1, поддерживает 8K@60fps <br/> 1x MIPI DSI до 4K@60fps <br/> 1x DP 1.4 до 8K@30fps | 1x HDMI 2.1, поддерживает 4K@120fps <br/> 1x MIPI DSI, до 2K@60fps <br/>  1x DP1.4, до 4K@120fps | 1x MIPI DSI до 2K@60fps <br/> 1x HDMI OUT2.0, поддерживает 4K@60fps |  1x HDMI OUT2.0b, поддерживает 4K@60fps|
| Декодер |  8K@60fps Х.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 и AVS2 и т. д. до 8K@30fps or4K@120fps| 4КП60 Х.265/Х.264/ВП9  |  H.265, H.264, AVS2 4K@60fps|
| Кодер | 8K@30fps H.265 / H.264| H.264 и H.265 до 4K@60fps| 1080P60 H.264/H.265 | H.264 и H.265 вверх to1080@60fps|
| Wi-Fi | AP6275P Модуль Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO с RSDB | SYN43752 Модуль Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO с RSDB |   SYN43752 Модуль Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO с RSDB | SYN43752 Модуль Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO с RSDB|
| PCIE | PCIe 3.0 4-полосы <br/> M.2 Ключ M 2280 NVMe Поддерживается SSD | PCIe 2.1 1-полосы <br/> M.2 Ключ M 2280 NVMe Поддерживается SSD | PCIe 3.0 2-полосы <br/> M.2 Ключ M 2280 NVMe Поддерживается SSD |  - |
| Ethernet | 2x 2.5G Ethernet |   2x Гигабитный Ethernet| Гигабитный Ethernet и 2.5G Ethernet| Гигабитный Ethernet и 2.5G Ethernet|
| USB Хозяин | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C | 1x USB-C Разъем питания и 1x USB Type-C 3.0(DP1.4/OTG) | 1x USB-C Разъем питания и 1x USB Type-C 3.0(DP1.4/OTG)| 1x USB-C Разъем питания и 1x USB3.0 OTG |  1x USB-C Разъем питания и 1x USB2.0 OTG|
| MIPI CSI/DSI | 2x 4-полоса MIPI CSI <br/> 1x 4-полоса MIPI DSI | 2x 4-полоса MIPI CSI <br/> 1x 4-полоса MIPI DSI | 1x 4-полоса MIPI CSI <br/> 1x 4-полоса MIPI DSI  |   -|
| 40-PIN-заголовок| да | да | да | да |
| светодиоды | 2x светодиодов | 2x светодиодов |2x светодиодов |  2x светодиодов|
|Размеры платы| 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

### RK3588 Блок-схема {#rk3588-block-diagram}

<details>
    <summary>
        RK3588 Блок-схема
    </summary>
    <img
  src="/img/sige/rk3588.png"
  alt="rk3588 block diagram"
  className="session-details-live-video"/>
</details>

### Определения контактов оборудования {#hardware-pin-definitions}

<details>
    <summary>
        40-PIN-заголовок
    </summary>
   
<div className='gpio_style'>

| GPIO номер |  Функция |   Пин-код    |  Пин-код     |  Функция  | GPIO номер |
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
    
0.5mm Разъем FPC (J12)

| Пин-код       | Имя сигнала                | Описание                                                                 |
|-----------|---------------------------|-----------------------------------------------------------------------------|
| 1,4,7,10,13,16 | PGND/SGND          | **Наземные самолеты**<br/>- PGND: Земля питания (обратный путь сильного тока)<br/>- SGND: Сигнальная земля (малошумящий опорный сигнал). |
| 2         | MIPI_CSI0_RX_D3N           | **MIPI CSI-2 Канал приема 3**<br/>- Дифференциальный отрицательный вход (согласование 100Ом ±10%) |
| 3         | MIPI_CSI0_RX_D3P           | **MIPI CSI-2 Канал приема 3**<br/>- Дифференциальный положительный вход          |
| 5         | MIPI_CSI0_RX_D2N           | **MIPI CSI-2 Канал приема 2**<br/>- Дифференциальный отрицательный вход          |
| 6         | MIPI_CSI0_RX_D2P           | **MIPI CSI-2 Канал приема 2**<br/>- Дифференциальный положительный вход          |
| 8         | MIPI_CSI0_RX_CLK1N         | **Вторичный тактовый канал**<br/>- Дифференциальный отрицательный (до 1.5GHz)      |
| 9         | MIPI_CSI0_RX_CLK1P         | **Вторичный тактовый канал**<br/>- Дифференциальный положительный                     |
| 11        | MIPI_CSI0_RX_D1N           | **MIPI CSI-2 Канал приема 1**<br/>- Дифференциальный отрицательный вход          |
| 12        | MIPI_CSI0_RX_D1P           | **MIPI CSI-2 Канал приема 1**<br/>- Дифференциальный положительный вход         |
| 14        | MIPI_CSI0_RX_D0N           | **MIPI CSI-2 Канал приема 0**<br/>- Дифференциальный отрицательный вход          |
| 15        | MIPI_CSI0_RX_D0P           | **MIPI CSI-2 Канал приема 0**<br/>- Дифференциальный положительный вход          |
| 17        | MIPI_CSI0_RX_CLK0N         | **Первичный тактовый канал**<br/>- Дифференциальный отрицательный                       |
| 18        | MIPI_CSI0_RX_CLK0P         | **Первичный тактовый канал**<br/>- Дифференциальный положительный                       |
| 19        | MIPI_VSYNC                 | **Сигнал вертикальной синхронизации**<br/>- 1.8V уровень LVCMOS                            |
| 20        | MIPI_CAM3_CLKOUT           | **Входной сигнал датчика**<br/>- 1.8V ±5%                                      |
| 21        | MIPI_HSYNC                 | **Сигнал горизонтальной синхронизации**<br/>- 1.8V уровень LVCMOS                          |
| 22        | MIPI_CAM1_CLKOUT           | **Входной сигнал датчика**<br/>- 1.8V ±5%                                      |
| 23        | MIPI_CSI0_PDN0_H(GPIO1_B0) | **Управление выключением питания**<br/>- 1.8V GPIO, активный высокий уровень                          |
| 24        | I2C3_SCL_M0_MIPI           | **Линия синхронизации I²C**<br/>- 1.8V выход с открытым стоком                             |
| 25        | I2C3_SDA_M0_MIPI           | **Линия передачи данных I²C**<br/>- 1.8V выход с открытым стоком                              |
| 26        | MIPI_CSI0_PDN1_H(GPIO1_A7) | **Вторичный контроль отключения питания**<br/>- 1.8V GPIO, активный высокий уровень               |
| 27        | CM_RST_L(GPIO4_A0)         | **Сброс модуля камеры**<br/>- 3.3V уровень LVCMOS<br/>- Активный низкий            |
| 28,29     | VCC_RX                     | **3.3V Силовая шина**<br/>- Выход, допуск ±5%                            |
| 30,31     | VCC_5V0                    | **5.0V Силовая шина**<br/>- Выход, допуск ±5%      
</details>

<details>
    <summary>
        MIPI CSI1
    </summary>
0.5mm Разъем FPC (J25)

|Пин-код |   MIPI-CSI |   Описание   |
|:--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16 |  GND  |   Заземление питания и сигнальное заземление |
|2     | MIPI_CSI1_RX_D3N   |     MIPI RX Lane3 iввод N |
|3     | MIPI_CSI1_RX_D3P   |   MIPI RX Lane3 iuput P |
|5     | MIPI_CSI1_RX_D2N |   MIPI RX Lane2 вход N |
|6     | MIPI_CSI1_RX_D2P|   MIPI RX Lane2 iuput P |
|8     | MIPI_CSI1_RX_CLK1N|   MIPI RX Clock iuput N |
|9     | MIPI_CSI1_RX_CLK1P |   MIPI RX Clock iuput P |
|11    | MIPI_CSI1_RX_D1N |   MIPI RX Lane1 ввод N |
|12    | MIPI_CSI1_RX_D1P |   MIPI RX Lane1 iupput P |
|14    | MIPI_CSI1_RX_D0N|    MIPI RX Lane0 iввод N |
|15    | MIPI_CSI1_RX_D0P |    MIPI RX Lane0 iuput P |
|17    | MIPI_CSI1_RX_CLK0N|   MIPI RX Clock iuput N |
|18    | MIPI_CSI1_RX_CLK0P|  MIPI RX Clock iuput P |
|19    | MIPI_VSYNC        |    |
|20    | MIPI_CAM3_CLKOUT / GPIO1_B7 |    1.8V, выход часов для датчика / GPIO |
|21    | MIPI_HSYNC        |    |
|22    | MIPI_CAM0_CLKOUT |   1.8V, выход часов для датчика |
|23    | MIPI_CSI1_PDN0_H(GPIO1_B0) |    1.8V, GPIO |
|24    | I2C3_SCL_M0_MIPI |   1.8V, I2C Часы, поднятые до 1.8V с 2.2K на Sige7 |
|25    | I2C3_SDA_M0_MIPI |  1.8V, I2C Часы, поднятые до 1.8V с 2.2K на Sige7 |
|26    | MIPI_CSI0_PDN1_H(GPIO1_A7)|  1.8V, GPIO |
|27    | CM2_RST_L(GPIO4_A0)|   3.3V, GPIO |
|28,29 | VCC_RX|   3.3V Выходная мощность |
|30,31 | VCC_5V0|   5V Выходная мощность |
</details>

<details>
    <summary>
        MIPI ДСИ
    </summary>

0.5mm Разъем FPC (J23)

|Пин-код |   MIPI-DSI  |   Описание     |
 :--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16,27,33,34      | GND                |   Питание и сигнальная земля | 
|2                            | MIPI_DPHY1_TX_D0N  |  Выход MIPI1 TX Lane0 N | 
|3                            | MIPI_DPHY1_TX_D0P      |   Выход MIPI1 TX Lane0 P |
|5                            | MIPI_DPHY1_TX_D1N        |    Выход MIPI1 TX Lane1 N |
|6                            | MIPI_DPHY1_TX_D1P         |   Выход MIPI1 TX Lane1 P | 
|8                            | MIPI_DPHY1_TX_CLKN   |   Выход тактового сигнала MIPI1 TX N | 
|9                            | MIPI_DPHY1_TX_CLKP           |    Выход тактового сигнала MIPI1 TX P |
|11                           | MIPI_DPHY1_TX_D2N                |   Выход MIPI1 TX Lane2 N |
|12                           | MIPI_DPHY1_TX_D2P                |   Выход MIPI1 TX Lane2 P |
|14                           | MIPI_DPHY1_TX_D3N |   Выход MIPI1 TX Lane3 N | 
|15                           | MIPI_DPHY1_TX_D3P |   Выход MIPI1 TX Lane3 P | 
|17                           | LCD_PWM (PWM2_M2/GPIO4_C2) |   1.8V, GPIO/PWM |
|18,19                        | VCC3V3_LCD |   3.3V Выходная мощность | 
|20                           | LCD_RESET (GPIO2_C1) |   1.8V, GPIO |
|21                           | /NC |   Нет соединения | 
|22                           | LCD_BL_EN (GPIO3_A1) |   3.3V, GPIO |
|23                           | I2C6_SCL_M0 |  1.8V, I2C Часы, поднятые до 1.8V с 2.2K на Sige7 |
|24                           | I2C6_SDA_M0 |  1.8V, I2C Данные, увеличенные до 1.8V с 2.2K на Sige7 |
|25                           | TP_INT (GPIO0_D3) |    1.8V, GPIO |
|26                           | TP_RST (GPIO0_C6)|   1.8V, GPIO |
|28,29                        | VCC5V0_LCD |  5V Выходная мощность |
|31,32                        | VCC_1V8 |  1.8V Выходная мощность |
</details>
<details>
    <summary>
        FAN
    </summary>

Разъем 0.8mm (CN32)

|Пин-код |Назначение |   Описание |
 :--------: | :---------: | :--------: | 
|1    | VCC_5V0 | 5V Выходная мощность |
|2    | GND | GND |
|3 | Возврат с переключением вентилятора | PWM-переключаемый возврат нижнего плеча, а не автономная логика PWM выход |
</details>
<details>
    <summary>
        HPOUT
    </summary>

Разъем 0.8mm (CN2)

|Пин-код        | Назначение  | Описание|
 :--------: | :---------: | :--------: | 
|1          | AOR         | правый канал      |
|2          | AOL         | левый канал      |
|3          | GND         | GND          |
</details>

<details>
    <summary>
        VRTC
    </summary>

Разъем 0.8mm (J2)

|Пин-код        | Назначение  | Описание|
 :--------: | :---------: | :--------: | 
|1          | +         | Положительный полюс      |
|2          | -         | Отрицательный полюс    |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ресурсы {#resources}

### готовая система рук {#arm-systemready}

гитхаб: [СистемаГотова](https://github.com/ArmSoM/SystemReady) 

### Исходный код {#source-code}

<div class="cards">
<a href="https://github.com/ArmSoM/manifests" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>АрмСом-бсп </h2>
            <p>Создание системы Linux</p>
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
            <p>Armbian Linux каркас сборки</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>ядро Sige7</h2>
            <p>Улучшено Rockchip Linux</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige7 убут</h2>
            <p>ArmSoM/u-загрузка</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-sige7.dts" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige7 основной Linux</h2>
            <p>Торвальдс Linux</p>
        </div>
    </div>
</a>

<a href="/ru/advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📕</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>Модели искусственного интеллекта на Rockchip чипах</p>
        </div>
    </div>
</a>
</div>

### Официальное изображение {#official-image}

ArmSoM предоставляет следующие официальные образы системы. Выберите соответствующую папку продукта и версию образа на общем диске. [Как прошить изображение](/getting-start/flash-img)📤

#### Скачать {#download}

Следующие системы были протестированы и проверены официальным лицом ArmSoM:

Адрес сетевого диска: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Ссылка на Google Диск</span>
</a>

| логотип  | Описание  | Скачать|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 для Sige7:** <br/>Debian 12 (Книжный червь) образы системы. Откройте соответствующую папку продукта на общем диске; Там перечислены доступные версии и варианты для настольных компьютеров. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android12 для Sige7:** <br/>Android — это операционная система с открытым исходным кодом, основанная на ядре Linux, которая в основном используется для мобильных устройств, планшетов и умных часов, а также других интеллектуальных устройств. |[Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS для Sige7:** <br/>Ubuntu 22.04 Образы системы LTS (Jammy Jellyfish). Выберите подходящее изображение в папке продукта на общем диске. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Сторонняя система   {#third-party-system}

| логотип  | Описание  | Скачать|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian для Sige7(bpi-m7):** <br/>  Armbian — это платформа сборки вычислений, которая позволяет пользователям создавать готовые к использованию образы с работающими ядрами в переменных конфигурациях пользовательского пространства для различных одноплатных компьютеров. Он предоставляет различные предварительные образы для некоторых поддерживаемых плат. Обычно это ароматизаторы Debian или Ubuntu. | [Армбианин](https://armbian.com/boards/armsom-sige7)     |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **Ubuntu-Rockchip для Sige7:** <br/> Целью этого проекта является предоставление возможностей Ubuntu по умолчанию для устройств Rockchip RK3588. Начните сегодня с образа сервера или рабочего стола Ubuntu для знакомой среды. | [Ubuntu-Rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
|Арка Linux | **Установщик Arch Linux Автор: kwankiu:** <br/>Arch Linux — это независимо разработанный дистрибутив общего назначения GNU/Linux, который стремится предоставлять последние стабильные версии большинства программ, следуя модели непрерывных выпусков. Установка по умолчанию представляет собой минимальную базовую систему, настроенную пользователем так, чтобы добавлять только то, что необходимо. |Просто прошейте образ и следуйте инструкциям установщика.<br/>ПРИМЕЧАНИЕ. Для этого установщика требуется подключение к Интернету. (Драйверам Ethernet может потребоваться некоторое время для загрузки, и программа установки повторит попытку несколько раз, это нормально.) [скачать](https://github.com/kwankiu/archlinux-installer/releases) |
| ![openSUSE](https://static.opensuse.org/favicon.svg) | **openSUSE:** <br/>Отличный выбор для пользователей настольных компьютеров, разработчиков и системных администраторов. | [скачать](https://download.opensuse.org/ports/aarch64/tumbleweed/appliances/) |
|[леде](https://github.com/coolsnowwolf/lede) | **Леде для Sige7 :** <br/>lede — это модульная и автоматизированная встроенная система Linux с мощными сетевыми компонентами и возможностью масштабирования. |[Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |
| [LibreELEC](https://github.com/coolsnowwolf/lede) | **LibreELEC.tv за Sige7:** <br/>LibreELEC — это минималистичный дистрибутив Linux «Ровно достаточно ОС» для запуска Kodi. | [LibreELEC.tv](https://github.com/ShigeakiAsai/LibreELEC.tv/releases)  |

### Аппаратные ресурсы  {#hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Ссылка на Google Диск</span>
</a>
<br/>

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>Sige7 СЧ</h2>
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
            <h2>Sige7 СМД</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📑</i>
        </div>
        <div class="content">
            <h2>Технический паспорт</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>💡</i>
        </div>
        <div class="content">
            <h2>Дело 3D</h2>
        </div>
    </div>
</a>
</div>
<br/>


:::tip
 История изменения версий
V1.1 
* VOL_IC: U27/U7/U6301 замените штифт детали;
* USB: U15 с TypeC1 изменить на TypeC0; CN31 от USB3. 0 измените на USB2. 0;
* 40PIN: добавьте UART Защита; J 2&CN2&CN32 измените на WF0. 8;
* CAM:DEL R6352, CSI _1 I2C3 изменить на I2C4;
* Модуль WIFI: замена AP6275S на AP6275P;

:::

<!-- SIGE_MANUAL_START -->
<span id="sige-manual" />

:::note

Полное руководство по семейству Sige приведено ниже. Интерфейсы различаются в зависимости от модели; используйте характеристики оборудования на этой странице, чтобы выбрать соответствующие разделы. Оригинальные этикетки моделей и примеры сохраняются.

:::

<span id="product-manual" className="armsom-section-anchor" />

## Sige7 Руководство пользователя {#sige-manual-sige-family-user-manual}

Руководство пользователя Sige помогает пользователям понять основы использования продуктов Sige и необходимые приготовления для начала использования ArmSoM-Sige🚀.

<details>
    <summary>
       Сравнение характеристик Sige7/5/3/1
    </summary>

|        | Sige7  | Sige5 | Sige3 |Sige1 |
| --------- | ----- | --- |--- | --- | 
| Процесс SoC | 8нм | 8нм | 22нм | 28нм |  
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz и Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz и Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 @2GHz | Rockchip RK3528 <br/> Cortex-A53 x4 @2GHz | 
| GPU | АРМ Мали-G610 MP4  | Графический процессор ARM Mali G52 MC3 | Рука Mali‑G52‑2EE | Графический процессор ARM Mali-450 |
| NPU | 6TOPS@INT8(3 ядро NPU)  | 6TOPS@INT8(2 ядро NPU) | 1TOP@INT8 | - |
| RAM | 4GB/8GB/16GB/32GB 64-бит LPDDR4x | 4/8/16GB 32-бит LPDDR4x | 2/4GB 32-бит LPDDR4x |  2/4GB 32-бит LPDDR4x|
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| TF-карта | Слот Molex, спецификация 2.x/3.x/4.x(SDSC/SDHC/SDXC)| Да| Да |   Да|
| Выход | 1x HDMI 2.1, поддерживает 8K@60fps <br/> 1x MIPI DSI до 4K@60fps <br/> 1x DP 1.4 до 8K@30fps | 1x HDMI 2.1, поддерживает 4K@120fps <br/> 1x MIPI DSI, до 2K@60fps <br/>  1x DP1.4, до 4K@120fps | 1x MIPI DSI до 2K@60fps <br/> 1x HDMI OUT2.0, поддерживает 4K@60fps |  1x HDMI OUT2.0b, поддерживает 4K@60fps|
| Декодер |  8K@60fps Х.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 и AVS2 и т. д. до 8K@30fps or4K@120fps| 4КП60 Х.265/Х.264/ВП9  |  H.265, H.264, AVS2 4K@60fps|
| Кодер | 8K@30fps H.265 / H.264| H.264 и H.265 до 4K@60fps| 1080P60 H.264/H.265 | H.264 и H.265 вверх to1080@60fps|
| Wi-Fi | AP6275P Модуль Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO с RSDB | SYN43752 Модуль Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO с RSDB |   SYN43752 Модуль Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO с RSDB | SYN43752 Модуль Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO с RSDB|
| PCIE | PCIe 3.0 4-полосы <br/> M.2 Ключ M 2280 NVMe Поддерживается SSD | PCIe 2.1 1-полосы <br/> M.2 Ключ M 2280 NVMe Поддерживается SSD | PCIe 3.0 2-полосы <br/> M.2 Ключ M 2280 NVMe Поддерживается SSD |  - |
| Ethernet | 2x 2.5G Ethernet |   2x Гигабитный Ethernet| Гигабитный Ethernet и 2.5G Ethernet| Гигабитный Ethernet и 2.5G Ethernet|
| USB Хозяин | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C | 1x USB-C Разъем питания и 1x USB Type-C 3.0(DP1.4/OTG) | 1x USB-C Разъем питания и 1x USB Type-C 3.0(DP1.4/OTG)| 1x USB-C Разъем питания и 1x USB3.0 OTG |  1x USB-C Разъем питания и 1x USB2.0 OTG|
| MIPI CSI/DSI | 2x 4-полоса MIPI CSI <br/> 1x 4-полоса MIPI DSI | 2x 4-полоса MIPI CSI <br/> 1x 4-полоса MIPI DSI | 1x 4-полоса MIPI CSI <br/> 1x 4-полоса MIPI DSI  |   -|
| 40-PIN-заголовок| да | да | да | да |
| светодиоды | 2x светодиодов | 2x светодиодов |2x светодиодов |  2x светодиодов|
|Размеры платы| 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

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

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#sige-manual-doc-section-1">Начало работы</a><a href="#sige-manual-doc-section-2">Способы записи образа</a><a href="#sige-manual-doc-section-3">Использование интерфейса</a><a href="#sige-manual-doc-section-4">CPU/GPU/NPU/DDR</a></nav>

<span id="sige-manual-doc-section-1" className="armsom-section-anchor" />

### Начало работы {#sige-manual-getting-started}

Если на плате уже установлена загрузочная система, подготовьте питание и выберите способ доступа. Для установки новой системы выберите eMMC или microSD и скачайте образ для своей модели.

#### Необходимые инструменты {#sige-manual-tools-required}

| Задача | Что потребуется |
| --- | --- |
| Запись на eMMC | Компьютер и кабель USB-C с передачей данных. Подключите компьютер к порту USB-C OTG платы. |
| Загрузка с microSD | Компьютер, картридер и карта microSD (TF) объёмом от 8 ГБ, класса 10 или выше. |
| Локальный рабочий стол | Монитор HDMI с кабелем, USB-клавиатура и мышь. |
| Удалённый доступ по SSH | При первой настройке задайте имя хоста и учётную запись, настройте сеть и включите SSH. Для проводной сети понадобится кабель Ethernet. |

**Карты SanDisk, проверенные ArmSoM**

8 ГБ класса 10, 32 ГБ для разработки, 32 ГБ для видеорегистраторов и камер наблюдения при длительной работе, а также 128 ГБ microSDXC класса 10 (48 МБ/с).

**Дополнительные устройства**

- Для подключения камеры или дисплея MIPI подойдут [Camera Module 1](./armsom-camera-module1) / [SC132GS](#sige-manual-sc132gs) и [Display 10 HD](./armsom-display-10-hd).
- При необходимости подключите аудиокабель, батарейку RTC или вентилятор к соответствующему вертикальному разъёму с шагом 0,8 мм.

#### Источник питания {#sige-manual-power-supply}

В таблице ниже показаны характеристики мощности, необходимые для питания серии ArmSoM-Sige. Можно использовать любой качественный блок питания, обеспечивающий правильный режим питания.

| Модель    | Рекомендуемая мощность (напряжение/ток) | Режим мощности |
| -------- | ---------------------------------- | ---------- |
| Sige7    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-ПД     |
| Sige5    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-ПД     |
| Sige3    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-ПД     |
| Sige1    | 5V/2.5A, 12V/2A                    | Не-ПД     |

Вставьте источник питания в порт с надписью «PD Only». Пожалуйста, убедитесь, что используете правильный порт!

#### Аксессуары {#accessories}

Официальные аксессуары, разработанные для ArmSoM-Sige, призваны помочь вам добиться оптимальной производительности вашего компьютера.

<div class="cards cards--two-column">
<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-camera-module1-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Модуль камеры 1</h2>
        <p>Модуль камеры 1, совместимый с датчиком OV13850, представляет собой модуль камеры с низким энергопотреблением.</p>
    </div>
</div>
</a>
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Дисплей-10-HD</h2>
        <p>Сенсорный дисплей размером 10.1 дюймов идеально подходит для интерактивных проектов, таких как развлекательные системы и информационные панели.</p>
    </div>
</div>
</a>
<a href="./sige-diy-case1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/sige-diy-case.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Чехол Sige DIY 1</h2>
        <p>Металлический корпус, сочетающий в себе высококачественную конструкцию и лаконичный минималистский дизайн, придает устройству премиальный вид.</p>
    </div>
</div>
</a>
<a href="./sige-active-cooling-kit#sige-blower" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/sige-active-cooling-fan-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Комплект активного охлаждения</h2>
        <p>Комплект активного охлаждения обеспечивает бесперебойную работу Sige даже при выполнении самых ресурсоемких задач.</p>
    </div>
</div>
</a>
</div>

<span id="sige-manual-doc-section-2" className="armsom-section-anchor" />

### Способы записи образа {#sige-manual-image-flashing}

<FlashOptions />

## Проверка интерфейсов и производительности {#interface-performance-tests}

<span id="sige-manual-doc-section-3" className="armsom-section-anchor" />

### Использование интерфейса {#sige-manual-interface-usage}

Если вы используете продукты ArmSoM-Sige впервые, ознакомьтесь с аппаратными интерфейсами каждого продукта, чтобы лучше понять следующее содержание.

| Аппаратный интерфейс | [Sige7](./armsom-sige7#hardware-interface) | [Sige5](./armsom-sige5#hardware-interface) | [Sige1](./armsom-sige1#hardware-interface) |
| ------------------ | ------------------------------------------ | ----------------------------------------- | ----------------------------------------- |

#### Отладка последовательного порта {#sige-manual-debug-serial-port}

Подключите последовательный кабель USB к TTL следующим образом:

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)

<div className="armsom-image-caption">вооружение-sige7-отладка</div>


| Sige7/5/3/1       | Подключение | Последовательный модуль |
| ----------------- | ---------- | ------------- |
| **GND** (контактный номер 6)   | --->       | GND           |
| **TX** (контактный номер 8)    | --->       | RX            |
| **RX** (контактный номер 10)   | --->       | TX            |

#### Ethernet-порт {#sige-manual-ethernet-port}

1. Сначала подключите один конец сетевого кабеля к порту Ethernet ArmSoM-SigeX, а другой конец — к маршрутизатору. Убедитесь, что сеть работает.
2. После загрузки системы она автоматически назначит IP-адрес порту Ethernet через DHCP без какой-либо дополнительной настройки.
3. Чтобы проверить IP-адрес в системе ArmSoM-SigeX Linux, используйте следующую команду:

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

Есть три способа проверить IP-адрес ArmSoM-SigeX после его запуска:

- Подключите монитор HDMI, войдите в систему и используйте команду терминала. `ip a` для просмотра IP-адреса.
- Используйте [отладка последовательного порта](#sige-manual-debug-serial-port) терминал и введите `ip a` Команда для проверки IP-адреса.
- Если ни последовательный порт отладки, ни монитор HDMI недоступны, вы можете проверить IP-адрес порта Ethernet ArmSoM-SigeX через интерфейс управления маршрутизатора. Однако иногда этот метод может не отображать IP-адрес ArmSoM-SigeX. Если вы его не видите, попробуйте выполнить следующие действия по устранению неполадок:
  - Проверьте, правильно ли запустилась система Linux. Если зеленый свет на ArmSoM-SigeX горит постоянно, это обычно означает, что система загрузилась правильно; если горит только красный индикатор, система не загрузилась должным образом.
  - Убедитесь, что сетевой кабель надежно подключен, или попробуйте другой кабель.
  - Попробуйте использовать другой роутер. Общие проблемы с маршрутизаторами включают невозможность назначить IP-адреса или назначить их правильно, но не отобразить их в интерфейсе маршрутизатора.
  - Если альтернативный маршрутизатор недоступен, используйте монитор HDMI или последовательный порт отладки для проверки IP-адреса.

:::tip

Обратите внимание, что DHCP, автоматически назначающий IP-адрес ArmSoM-SigeX, не требует дополнительной настройки.

:::

4. Используйте `ping` инструмент для проверки сетевого подключения.

Команда для проверки сетевого подключения показана ниже. Вы можете остановить `ping` команду с помощью сочетания клавиш Ctrl+C.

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

Продукты серии ArmSoM-Sige оснащены встроенным модулем Wi-Fi, поэтому нет необходимости во внешних сетевых устройствах. Они используют [стандартная антенна 4-го поколения](https://www.armsom.org/product-page/sige7-metal-shell).

**Подключение к WIFI через командную строку в образе сервера**

1. Сначала войдите в систему Linux одним из следующих способов:
   - Если ArmSoM-SigeX подключен к сетевому кабелю, вы можете войти в систему удаленно через SSH.
   - Если ArmSoM-SigeX подключен через последовательный порт отладки, используйте последовательный терминал для входа в систему Linux.
   - Если ArmSoM-SigeX подключен к монитору HDMI, вы можете войти в систему Linux через дисплей HDMI.

2. Используйте `nmcli dev wifi` Команда для сканирования доступных точек доступа WIFI:

   ```bash
   # 1. Enable WIFI
   armsom@armsom:~$ nmcli r wifi on
   # 2. Scan for WIFI
   armsom@armsom:~$ nmcli dev wifi
   # 3. Connect to a WIFI network
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![wifi-nmcli-scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. Используйте `nmcli` команда для подключения к отсканированному WIFI:

   - Заменить `wifi_name` с названием точки доступа WIFI, к которой вы хотите подключиться.
   - Заменить `wifi_password` с паролем для точки доступа WIFI.

   ```bash
   armsom@armsom:~$ nmcli dev wifi connect "ydtx_5G" password "ydtx123456"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. Используйте `ip addr show wlan0` Команда для просмотра IP-адреса WIFI:

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. Используйте `ping` команда для проверки подключения к сети WIFI. Вы можете прервать `ping` команда с помощью сочетания клавиш Ctrl+C:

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

**Подключение к WIFI через графический интерфейс на образе сервера**

1. Войдите в систему Linux одним из следующих способов:
   - Если плата разработки подключена к сетевому кабелю, вы можете войти в систему удаленно через SSH.
   - Если плата разработки подключена через последовательный порт отладки, используйте последовательный терминал для входа в систему Linux (используйте MobaXterm для последовательного программного обеспечения, поскольку minicom не может отображать графический интерфейс).
   - Если плата разработки подключена к монитору HDMI, войдите в систему Linux через дисплей HDMI.

2. Введите `nmtui` Команда в терминале, чтобы открыть интерфейс подключения WIFI:

   ![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom:~$ nmtui
   ```

3. Выберите «Активировать соединение» и нажмите Enter:

   ![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. Выберите точку доступа WIFI, к которой хотите подключиться, и введите пароль. После успешного подключения рядом с именем подключенного WIFI появится звездочка «*»:

   ![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

5. Используйте `ip addr show wlan0` Команда для просмотра IP-адреса WIFI:

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. Используйте `ping` команда для проверки подключения к сети WIFI. Вы можете прервать `ping` команда с помощью сочетания клавиш Ctrl+C:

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

**Метод тестирования изображения рабочего стола**

1. Нажмите значок конфигурации сети на рабочем столе (не подключайте сетевой кабель во время тестирования WIFI).
2. После подключения к WIFI откройте браузер и проверьте, есть ли у вас доступ к Интернету:

   ![wifi-desktop-set](/img/general-tutorial/wifi-desktop-set.png)

**Настройки сети**
<div class="cards">
<a href="./getting-start/startup/#3-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>Методы входа</h2>
            <p>Доступ к последовательному порту, доступ по SSH</p>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#56-static-network-configuration" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🌐</i>
        </div>
        <div class="content">
            <h2>Установить статический IP-адрес</h2>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#57-create-wifi-hotspot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Точка доступа Wi-Fi</h2>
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

| Модель | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| Разрешение | 8Kp60 | 4Кр120 | 4Kp60 | 4Kp60 |

1. Подключите ArmSoM-Sige к дисплею HDMI с помощью кабеля HDMI.
2. Если после загрузки системы Linux на дисплее HDMI отображается изображение, интерфейс HDMI работает правильно.

:::tip

Обратите внимание, что многие ноутбуки, хотя и имеют порты HDMI, обычно имеют только выход HDMI и не поддерживают вход HDMI. Это означает, что вы не можете отображать вывод HDMI с другого устройства на экране ноутбука. Прежде чем подключать HDMI платы разработки к порту HDMI ноутбука, убедитесь, что ваш ноутбук поддерживает HDMI функциональность. Если дисплея нет, сначала проверьте, является ли ваша система настольной версией; версии сервера могут отображать только терминал.

:::

##### HDMI к тесту дисплея VGA {#sige-manual-hdmi-to-vga-display-test}
1. Необходимые аксессуары:
- Конвертер HDMI в VGA
- Кабель VGA и дисплей с портом VGA.

2. Тест дисплея с HDMI на VGA показан ниже:

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">Sige-HDMI-VGA</div>


:::tip

При использовании преобразования HDMI в VGA дополнительная настройка для продуктов ArmSoM-Sige или системы Linux не требуется. Если у вас возникли проблемы, проверьте преобразователь HDMI в VGA, кабель VGA и дисплей на наличие проблем.

:::
#### USB {#sige-manual-usb}

| Модель | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| USB | 1x Type-C 3.0, 1x USB3.0, 1x USB2.0 | 1x Type-C 3.0, 1x USB3.0, 1x USB2.0 | 1x Type-C 3.0, 1x USB3.0, 1x USB2.0 | 2x USB2.0 |

:::info

Интерфейсы USB можно расширить с помощью концентратора USB.

:::

##### Тестирование USB Мыши или Клавиатуры {#sige-manual-testing-usb-mouse-or-keyboard}
1. Вставьте клавиатуру USB в порт USB продукта ArmSoM-Sige.
2. Подключите изделие ArmSoM-Sige к дисплею HDMI.
3. Если мышь или клавиатура нормально управляют системой, интерфейс USB работает правильно (мышь будет работать только в настольных версиях системы).

##### Тестирование устройства хранения USB {#sige-manual-testing-usb-storage-device}
1. Вставьте флэш-накопитель USB или внешний жесткий диск USB в порт USB продукта ArmSoM-Sige.
2. Выполните следующую команду; если ты видишь `sdX` вывод, диск USB распознан успешно:
```
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. Используйте `mount` команда для подключения диска USB к `/mnt` и просмотрите файлы на диске USB:
```
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```
4. После установки используйте `df -h` Команда для проверки использования емкости диска USB и точки монтирования:
```
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

##### USB Камера {#sige-manual-usb-camera}

1. Подготовьте камеру USB, поддерживающую протокол UVC, и подключите ее к порту USB продукта ArmSoM-Sige.

2. Команда `v4l2-ctl --list-devices` покажет узел захвата USB-камеры. В этом примере используется `/dev/video40`.
```
armsom@armsom:~$ v4l2-ctl --list-devices
Logitech HD Webcam C93 (usb-xhci-hcd.5.auto-1):
        /dev/video40
        /dev/video41
        /dev/media4
```

3. В сеансе рабочего стола USB-камеру можно открыть напрямую через Cheese/guvcview. Инструкции приведены в разделе [ArmSoM Приложения для камеры](../Advanced%20Manual/2.armsom-camera.md).

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">Sige-USB-камера</div>

Чтобы сделать снимок:
```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! jpegenc ! multifilesink location=/home/armsom/test.jpg;
```

Чтобы записать видео:
```bash
gst-launch-1.0 v4l2src num-buffers=512 device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw, format=NV12, width=1920, height=1080, framerate=30/1 ! tee name=t ! queue ! mpph264enc ! queue ! h264parse ! mpegtsmux ! filesink location=/home/armsom/test.mp4
```

Проверьте разрешения и частоты кадров MJPEG, доступные на узле захвата.

```bash
v4l2-ctl -d /dev/video40 --list-formats-ext
```

В сеансе рабочего стола используйте следующую команду для предпросмотра с аппаратным декодированием. В примере используется узел захвата `/dev/video40`.

```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>


#### М.2 Ключ М {#sige-manual-m2-key-m}

ArmSoM-Sige7/5/3 имеет разъем M.2 Key M:

- Изделие оснащено разъемом M.2 Key M на задней панели. На плате имеется стандартное монтажное отверстие M.2 2280 для установки твердотельного накопителя M.2 2280 NVMe.  
  **<font color='red'>Примечание. Этот интерфейс M.2 не поддерживает твердотельные накопители M.2 SATA.</font>**

```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ mount /dev/nvme0n1 temp
```

#### Аудио {#sige-manual-audio}

Подключите наушники к CN2.

При загрузке система автоматически настраивает встроенную аналоговую звуковую карту. В командах ниже карта выбирается по идентификатору.

**Список звуковых карт**

```bash
aplay -l
arecord -l
```

Найдите `rockchipes8316` в списке устройств воспроизведения. Номер карты может измениться при перезагрузке.

**Проверка левого и правого каналов**

Первая команда проверяет каждый канал по одному разу. Вторая воспроизводит образец в правом канале. Можно указать путь к своему WAV-файлу.

```bash
speaker-test -D plughw:CARD=rockchipes8316,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8316,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

**Запись звука**

:::tip Подключение микрофона

На плате предусмотрены две тестовые площадки для микрофона, `T34` и `T35`. Для записи через встроенный аудиокодек необходимо самостоятельно припаять внешний микрофон к этим площадкам. Разъём для наушников предназначен только для воспроизведения.

:::

Говорите в микрофон в течение пяти секунд.

```bash
arecord -D plughw:CARD=rockchipes8316,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

**Прослушивание записи**

```bash
aplay -D plughw:CARD=rockchipes8316,DEV=0 /tmp/mic.wav
```

#### FAN {#sige-manual-fan}

Изделия Sige оснащены вентилятором 5V с разъемом 0.8mm.

В настоящее время вентилятор работает в пяти состояниях по умолчанию:

| Температурный диапазон | Государство | PWM Скорость |
| ----------------- | ----- | --------- |
| Менее 50°C    | 0     | 0         |
| 50°C - 55°C       | 1     | 50        |
| 55°C - 60°C       | 2     | 100       |
| 60°C - 65°C       | 3     | 150       |
| 65°C - 70°C       | 4     | 200       |
| Выше 70°C        | 5     | 250       |

```
// Check current fan speed
armsom@armsom:~$ cat /sys/class/hwmon/hwmon9/pwm1
```

#### 40 ПИН-код {#sige-manual-40-pin}

Продукты Sige имеют разъем 40-PIN GPIO, совместимый с большинством датчиков, представленных на рынке.   

##### Проводка-армбиан Инструкция {#sige-manual-wiring-armbian-instructions}

Загрузите код электропроводки с сайта [проводка-армбиан](https://github.com/ArmSoM/wiring-armbian).

- Проверьте вывод `gpio readall` команда, как показано ниже:

:::note

Ниже приведены исторические данные Sige7 от WiringOP, а не ссылки на проводку для текущих плат. Его старое сопоставление контактов 13/15 отличается от схемы V1.1: 13=GPIO3_C0 (112), 15=GPIO3_B7 (111). Следуйте определению контактов продукта и проверьте соответствие установленной платы WiringOP. Не используйте повторно эти номера примеров на других моделях Sige.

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

- Установите вывод GPIO в режим вывода. Третий параметр требует номера wPi, соответствующего выводу.

```
armsom@armsom:~$ sudo gpio mode 2 out
```

- Установите вывод GPIO для вывода низкого уровня. После настройки можно измерить напряжение на выводе мультиметром; если отображается 0V, низкий уровень установлен успешно.

```
armsom@armsom:~$ sudo gpio write 2 0
```

- Установите вывод GPIO для вывода высокого уровня. После настройки можно измерить напряжение на выводе мультиметром; если отображается 3.3V, высокий уровень установлен успешно.

```
armsom@armsom:~$ sudo gpio write 2 1
```

- Метод настройки для других контактов аналогичен; просто измените номер wPi на номер соответствующего контакта.

#### RGB LED {#sige-manual-rgb-led}

Sige оснащен двумя светодиодными индикаторами пользователя: зеленым и красным. 

- Пользовательский зеленый светодиод  
  Постоянно указывает работающее ядро по умолчанию.   

- Пользовательский красный светодиод
  По умолчанию выключено, может контролироваться пользователем.  

Пользователи могут управлять с помощью команд:   

```  
armsom@armsom:~$ sudo su
armsom@armsom:~$ echo timer > /sys/class/leds/red/trigger
armsom@armsom:~$ echo activity > /sys/class/leds/red/trigger
```

#### RTC {#sige-manual-rtc}

- Sige имеет **hym8563** РТК-чип.  
- Сначала вставьте батарею RTC, используя контактный разъем 2, чтобы подать питание на микросхему RTC.
- Обратите внимание, что мы должны оставить батарею RTC в разъеме RTC и подтвердить создание устройства rtc hym8563. 

```bash 
armsom@armsom:~$ dmesg | grep rtc
[ 6.407133] rtc-hym8563 6-0051: rtc information is valid  
[ 6.412731] rtc-hym8563 6-0051: registered as rtc0  
[ 6.413779] rtc-hym8563 6-0051: setting system clock to 2022-06-22T01:22:26 UTC (1655860946)  
```

- Найдите rtc0, затем используйте следующие команды для установки системного времени и синхронизации с rtc0:  

```bash
armsom@armsom:~$ hwclock -r
2023-11-03 10:32:40.461910+00:00  
armsom@armsom:~$ date
Fri 3rd Nov 10:33:12 UTC 2023
armsom@armsom:~$ hwclock -w
armsom@armsom:~$ hwclock -r
armsom@armsom:~$ poweroff
```

- Выключите батарею RTC на 10+ минут, вставьте батарею снова, загрузите Sige7 и проверьте, синхронизированы ли RTC с системными часами:   

```bash
armsom@armsom:~$ hwclock -r
2023-11-03 10:35:40.461910+00:00  
armsom@armsom:~$ date
Fri 3rd Nov 10:36:01 UTC 2023
```

#### MIPI-CSI {#sige-manual-mipi-csi}

| Разъём | Модуль камеры | Разрешение и частота кадров сенсора |
| --- | --- | --- |
| MIPI-CSI0 · CAM0 (J12) | [ArmSoM Camera Module 1 (OV13850)](#sige-manual-using-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI0 · CAM0 (J12) | [SC132GS (DC132, цветной)](#sige-manual-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| MIPI-CSI1 · CAM1 (J25) | [ArmSoM Camera Module 1 (OV13850)](#sige-manual-using-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI1 · CAM1 (J25) | [SC132GS (DC132, цветной)](#sige-manual-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Внимание

**Отключите питание перед подключением или отсоединением шлейфа.** При подключении OV13850 к J25 отключите `PWM13-M2` (контакт 31 разъёма J4).

:::

**Включение камеры из командной строки (все системы)**

В файле конфигурации загрузки удалите `#` в начале строки для нужного разъёма и модуля. Закомментируйте остальные строки камер для этого разъёма.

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

**Графическое меню · только ArmSoM OS**

Выполните `sudo armsom-overlay` в терминале. Перемещайтесь клавишами ↑/↓ и нажимайте пробел (Space), чтобы снять отметку со старого модуля и выбрать новый для того же разъёма. Нажмите Esc, в окне **Review** выберите **OK** и нажмите Enter. См. [руководство по настройке оверлеев](/advanced-manual/overlay#menu-config).

После сохранения настроек любым из двух способов выполните `sudo reboot`. Если нужного оверлея нет, обновите ядро и файлы дерева устройств для своей платы.

<span id="camera-list" className="armsom-section-anchor" />

**Определение камер и видеоустройств**

```bash
armsom-camera list
```

<details>
<summary>Пример вывода</summary>

```text
ov13850-m00  OV13850  J12  /dev/video22  /dev/v4l-subdev2
  2112x1568 @ 30 fps  (default 30 fps)
  4224x3136 @ 7.5 fps
sc132gs-m01  SC132GS  J25  /dev/video31  /dev/v4l-subdev7
  1080x1280 @ 15, 25, 30, 60, 120 fps  (default 60 fps)
  ISP scale (preview/photo/video only): 540x640@30, 540x640@60
```

</details>

Найдите `/dev/videoN` по модели и разъёму и подставьте этот путь в команды ниже.

<details>
<summary>Установка утилит для камеры при необходимости</summary>

Если система не находит `gst-launch-1.0`, выполните следующие команды.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Фото и видео можно снимать в настольной и серверной версиях. Для предпросмотра нужен рабочий стол. Для выхода нажмите `Ctrl+C`. Перед сменой режима остановите съёмку и закройте предпросмотр.

##### ArmSoM Camera Module 1 (OV13850) {#sige-manual-using-armsom-camera-module1}

[ArmSoM Camera Module 1](/armsom-camera-module1)

**По умолчанию при загрузке · 2112×1568 @ 30 fps**

Автоэкспозиция может снизить частоту кадров. В этом случае запись того же числа кадров займёт больше времени.

<span id="sige-manual-capture-images-using-v4l2-ctl" className="armsom-section-anchor" />

**Снимок в формате JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

<span id="sige-manual-record-video-using-gst-launch-10" className="armsom-section-anchor" />

**Запись видео H.264 (MP4, 300 кадров)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**Предпросмотр на рабочем столе (размер окна: 1056×784)**

```bash
gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Переключение на 4224×3136 @ 7.5 fps</summary>

При двух активных OV13850 используйте режим по умолчанию.

```bash
sudo armsom-camera set --camera ov13850 --size 4224x3136 --fps 7.5
armsom-camera status --camera ov13850
```

**Снимок в формате JPEG**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**Запись видео H.264 в MP4 (около 10 секунд)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=60 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**Предпросмотр на рабочем столе (размер окна: 1056×784)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

**Вернуть исходный режим**

```bash
sudo armsom-camera reset --camera ov13850
```

</details>

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### SC132GS (DC132) {#sige-manual-sc132gs}

**По умолчанию при загрузке · 1080×1280 @ 60 fps**

**Снимок в формате JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=120 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs.jpg
```

**Запись видео H.264 в MP4 (около 10 секунд)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=600 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs.mp4
```

**Предпросмотр на рабочем столе (размер окна: 756×896)**

```bash
gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Переключение на 1080×1280 @ 120 fps</summary>

Перед переключением остановите все потоки. Утилита перезапускает службу 3A и автоматически выбирает профиль IQ. Для 120 кадр/с ядро и оверлей должны поддерживать частоты 300 и 600 МГц.

Два датчика SC132GS используют общий файл IQ. Параметр `--all` переключает все SC132GS в один режим.

Замените `120` нужной частотой кадров.

```bash
sudo armsom-camera set --camera sc132gs --fps 120 --all
armsom-camera status
```

Замените `framerate=60/1` в команде захвата на выбранную частоту. Для записи примерно 10 секунд задайте `num-buffers` равным частоте кадров, умноженной на 10.

**Снимок в формате JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**Запись видео H.264 в MP4 (около 10 секунд)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**Предпросмотр на рабочем столе (размер окна: 756×896)**

```bash
gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
    videoconvert ! ximagesink sync=false
```

**Вернуть исходный режим**

При 120 fps производительные ядра автоматически переходят в режим максимальной производительности. После съёмки выберите другую частоту кадров или выполните `reset`, чтобы вернуть прежнюю политику управления частотой процессора.

```bash
sudo armsom-camera reset --camera sc132gs --all
```

</details>

:::tip

В настольной версии Debian 12 камеру и режим также можно выбрать в Cheese и guvcview. См. [Приложения ArmSoM для работы с камерой](/advanced-manual/armsom-camera).

:::

#### MIPI ДСИ {#sige-manual-mipi-dsi}

ArmSoM-Sige7/5/3 поддерживает максимальное разрешение до 4K@60Hz..

1. Подключите кабели, как показано на рисунке ниже.

![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)

<div className="armsom-image-caption">sige7-display-10-hd</div>


2. Настройка 10.1-дюймового MIPI ЖК-экрана

- По умолчанию для изображения Linux не включена конфигурация ЖК-экрана MIPI. Чтобы использовать ЖК-экран MIPI, вам необходимо включить его вручную.

- Использование `nano` открыть `/boot/armbianEnv.txt` файл:

```bash
sudo nano /boot/armbianEnv.txt
```

- В этом файле найдите или добавьте ключевое слово «overlays=".

```bash
// Choose according to your product
overlays=armsom-sige7-display-10hd // Sige7
overlays=armsom-sige5-display-10hd // Sige5
overlays=armsom-sige3-display-10hd // Sige3
```

Сочетания клавиш: Ctrl + S для сохранения, Ctrl + X для выхода.

После редактирования перезагрузите устройство, чтобы применить настройки наложений и поддержать дисплей 10 HD.

<span id="sige-manual-doc-section-4" className="armsom-section-anchor" />

### CPU/GPU/NPU/DDR {#sige-manual-cpugpunpuddr}

В следующем примере используется Sige7, чтобы проиллюстрировать, как установить фиксированную частоту и режимы производительности для ЦП, графического процессора, NPU и DDR.

#### Настройки фиксированной частоты {#sige-manual-fixed-frequency-settings}
##### Фиксированная частота процессора {#sige-manual-cpu-fixed-frequency}
ЦП ArmSoM-Sige7 состоит из 4 ядер A55 и 4 ядер A76, управляемых тремя отдельными группами. Узлы следующие:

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

По умолчанию установлен режим автоматического масштабирования частоты: schedutil (для восстановления установите этот режим).

###### Ручные настройки фиксированной частоты {#sige-manual-manual-fixed-frequency-settings}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 2016000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set frequency to 2016000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq  # Verify if set successfully
2016000
```
Две другие группы ЦП можно настроить аналогичным образом, управляя соответствующими узлами.

##### Фиксированная частота графического процессора {#sige-manual-gpu-fixed-frequency}
###### Путь к узлу графического процессора {#sige-manual-gpu-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/fb000000.gpu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_frequencies  // Get supported GPU frequencies
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000 200000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_governors // Get GPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
По умолчанию установлен режим автоматического масштабирования частоты: simple_ondemand (для восстановления установите этот режим).

###### Ручные настройки фиксированной частоты {#sige-manual-manual-fixed-frequency-settings-1}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1000000000 | sudo tee /sys/class/devfreq/fb000000.gpu/userspace/set_freq > /dev/null  # Set frequency to 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq  // Verify if set successfully
1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/load   // Check GPU load
28@300000000Hz
```

##### Фиксированная частота DDR {#sige-manual-ddr-fixed-frequency}
###### Путь к узлу DDR {#sige-manual-ddr-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/dmc/
available_frequencies  cur_freq  downdifferential  load      min_freq  polling_interval  subsystem      target_freq  trans_stat  upthreshold
available_governors    device    governor          max_freq  name      power             system_status  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_frequencies // Get supported DDR frequencies
528000000 1068000000 1560000000 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_governors // Get DDR operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
По умолчанию установлен режим автоматического масштабирования частоты: dmc_ondemand (для восстановления установите этот режим).

###### Ручные настройки фиксированной частоты {#sige-manual-manual-fixed-frequency-settings-2}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/dmc/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 2112000000 | sudo tee /sys/class/devfreq/dmc/userspace/set_freq > /dev/null  # Set frequency to 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq   // Verify if set successfully
2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/load  // Check DDR load
7@528000000Hz
```

##### Фиксированная частота NPU {#sige-manual-npu-fixed-frequency}
###### Путь к узлу NPU {#sige-manual-npu-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat  userspace
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_frequencies     // Get supported NPU frequencies
200000000 300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_governors // Get NPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
По умолчанию установлен режим автоматического масштабирования частоты: simple_ondemand (для восстановления установите этот режим).

###### Ручные настройки фиксированной частоты {#sige-manual-manual-fixed-frequency-settings-3}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1000000000 | sudo tee /sys/class/devfreq/fdab0000.npu/userspace/set_freq > /dev/null  # Set frequency to 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq  // Verify if set successfully
1000000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load  # Check NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

#### Режимы производительности {#sige-manual-performance-modes}

```
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/dmc/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null
```

<!-- SIGE_MANUAL_END -->

<span id="doc-section-5" className="armsom-section-anchor" />

## Сертификат продукта {#product-certificate}

### CE/FCC/РоХС {#ce--fcc--rohs}

![sige7-sige7-ce-fc-rohs](/img/sige/sige7-ce-fc-rohs.jpeg)

<div className="armsom-image-caption">sige7-sige7-ce-fc-rohs</div>


<span id="doc-section-6" className="armsom-section-anchor" />

## Заявление о поставках {#supply-statement}

ArmSoM-Sige7 будут производиться как минимум до 2034 января.

## Приобретение образцов  {#purchase-samples}
ArmSoM интернет-магазин: [https://www.armsom.org/product-page/sige7](https://www.armsom.org/product-page/sige7)

ArmSoM Интернет-магазин Алиэкспресс: [https://aliexpress.com/item/3256806184323776.html](https://aliexpress.com/item/3256806184323776.html)

ArmSoM Магазин Таобао: [https://item.taobao.com/item.htm?id=757023687970](https://item.taobao.com/item.htm?id=757023687970)

OEM и ODM, пожалуйста, свяжитесь с: sales@armsom.org

## Что другие говорят о Sige7? {#what-do-others-say-about-the-sige7}

- [рука](https://www.arm.com/zh-TW/architecture/system-architectures/systemready-certification-program/ir): SystemReady IR адаптирован для удовлетворения потребностей встроенной экосистемы Linux/BSD в системах на базе встроенных SoC Arm.
- [cnx-программное обеспечение](https://www.cnx-software.com/2024/01/30/banana-pi-bpi-m7-thin-rockchip-rk3588-sbc-dual-2-5gbe-m-2-nvme-storage-hdmi-2-1): ArmSoM-Sige7 — тонкий Rockchip RK3588 SBC с двумя 2.5GbE, M.2 NVMe хранилищем, HDMI 2.1 и другими
- [блокнотпроверка](https://www.notebookcheck.net/Banana-Pi-BPI-M7-debuts-as-new-Pico-ITX-sized-single-board-computer-with-8K-video-outputs.768533.0.html): ArmSoM-Sige7 дебютирует как новый одноплатный компьютер размера Pico-ITX с видеовыходами 8K
- [лилипутация](https://liliputing.com/banana-pi-bpi-m7-router-board-now-available-for-165-rk3588-processor-dual-2-5-gb-ethernet-wifi-6-and-bt-5-2): плата маршрутизатора ArmSoM-Sige7 теперь доступна по цене 165 долларов США (процессор RK3588, двойной Ethernet 2.5 Gb, WiFi 6 и BT 5.2)
- [Итсфосс](https://itsfoss.com/arosom-sige7-review/): Этот SBC посрамляет Raspberry Pi 5
- [лаборатория электроники](https://www.electronics-lab.com/armsom-sige7-review-a-rockchip-rk3588-sbc-with-dual-2-5gbe-ethernet-nvme-storage-and-triple-display-output): Обзор ArmSom Sige7 — A Rockchip RK3588 SBC с двумя 2.5GbE Ethernet, NVMe хранилищем и тройным выходом дисплея
- [магазинМехатроника](https://magazinmehatronika.com/banana-pi-bpi-m7-a-k-a-armsom-sige7-recenzija): Армсом Sige7 рецензия
- [ск](https://www.sk.rs/arhiva/clanak/33374/armsom-sige7-lici-na-bananu-ali-nije): Армсом Sige7
- [Технически не уверен](https://www.youtube.com/watch?v=Cw91DFgMFQQ): ArmSoM Sige7 против Raspberry Pi 5: Великая битва за одиночную плату – кто правит верховно?
- [хабр](https://habr.com/ru/companies/selectel/articles/774782/): одна плата, поддерживающая 32 GB ОЗУ. Что это за устройство?
- [Платима Тинкерс](https://www.youtube.com/watch?v=dwth8_nQvG4): ArmSoM Forge1 и Sige7 — лучший ARM SBC, который я когда-либо тестировал!
- [sbc сравнить](https://sbc.compare/18-armsom-sige7-8gb): Sige7 Сравнение эталонов на sbc.compare

## Вариант использования {#use-case}

- [Оптимизация Rockchip RK3588 SBC для Frigate NVR: разгрузка CPU, GPU, NPU и VPU.](https://medium.com/@beegeenz/optimising-the-rockchip-rk3588-sbc-for-frigate-nvr-cpu-gpu-npu-and-vpu-offloading-ee226ee85cf1): Оптимизация Rockchip RK3588 SBC для Frigate NVR: разгрузка CPU, GPU, NPU и VPU.


## Примечания {#notes}

:::caution
осторожно [Электростатическая защита]
1. Прежде чем прикасаться к устройству, наденьте антистатический браслет или примите меры по удалению электростатического заряда, чтобы предотвратить повреждение макетной платы.
2. Сборку следует выполнять в электростатически безопасной среде, избегая операций в сухих условиях и условиях низкой влажности.
3. Когда устройство не используется, храните его в антистатическом пакете и в помещении с подходящей температурой и низкой влажностью, чтобы предотвратить накопление статического электричества.
4. При обращении с устройством избегайте трения и столкновений, чтобы предотвратить образование статического электричества, которое может привести к повреждению.
5. Удерживая устройство, старайтесь избегать прямого контакта с чипами на материнской плате, чтобы предотвратить статическое повреждение.
6. Не подключайте и не отключайте провода или другие устройства во время работы устройства, чтобы избежать повреждений из-за скачков напряжения.
7. При подключении или отключении интерфейсов расширения GPIO/MIPI обязательно выключите питание и отсоедините кабель питания, чтобы предотвратить повреждение электрическим током.

:::

:::danger [Управление теплом]

Без эффективных мер охлаждения температура поверхности основного чипа может превысить 60 градусов. При обращении с устройством избегайте прямого контакта с SoC и окружающими силовыми индукторами во избежание ожогов. Во время работы обеспечьте хорошую вентиляцию помещения, чтобы предотвратить локальное накопление тепла, которое может привести к перегреву. Кроме того, не размещайте устройство под прямыми солнечными лучами. Рекомендуется выбирать между официальными [охлаждающий вентилятор](./sige-active-cooling-kit), [радиатор](./sige-diy-case1)или комплекты охлаждения сторонних производителей, рассчитанные на конкретные условия использования и обеспечивающие оптимальную эффективность охлаждения.

:::
