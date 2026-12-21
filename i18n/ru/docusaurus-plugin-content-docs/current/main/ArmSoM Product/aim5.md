---
title: "ArmSoM AIM5 | RK3576 Документация по вычислительному модулю"
description: "ArmSoM-AIM5 использует высокопроизводительный процессор платформы AIoT 8нм Rockchip RK3576 второго поколения"
keywords: [ArmSoM, armsom-aim5, RK3576  Development Boards, RK3576 Core board, Rockchip]
sidebar_label: "AIM5"
sidebar_position: 3
slug: /armsom-aim5
image: /img/aim/aim5.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-aim5" className="armsom-section-anchor" />

<ProductIntro model="aim5" title="Введение продукта: AIM5" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Обзор {#overview}
ArmSoM-AIM5 использует высокопроизводительный процессор платформы AIOT Rockchip RK3576 второго поколения 8нм, объединяющий 4 Cortex-A72 и 4 Cortex-A53 и независимые сопроцессоры NEON; Встроенный в несколько мощных встроенных аппаратных механизмов, обеспечивающий превосходную производительность для высокопроизводительных приложений и поддерживающий декодеры 4K@120fps H.265, VP9, ​​AVS2 и AV1, а также декодер 4k@60fps H.264; Также поддерживаются кодеры 4K@60fps H.264 и H.265, встроенный графический процессор 3D, полностью совместимый с OpenGL ES1.1/2.0/3.2, OpenCL 2.0 и Vulkan. 1.1.

Он применим к ПК ARM, периферийным вычислениям, персональным мобильным интернет-устройствам и другим мультимедийным продуктам.
![ArmSoM-AIM5](/img/aim/aim5.jpg)

<div className="armsom-image-caption">ArmSoM-AIM5</div>


### Ключевые параметры {#key-parameters}

- СОЦ: Rockchip RK3576
- ЦП: интегрирован с четырехъядерным процессором Cortex-A72 @ 2.2GHz и четырехъядерным процессором Cortex-A53 @ 1.8GHz, а также отдельным сопроцессором NEON.
- Графический процессор: графический процессор ARM Mali G52 MC3.
- NPU: Обладая вычислительной мощностью до 6TOP (INT8), он поддерживает смешанные операции INT4/INT8/INT16.
- Видеопроцессор/кодек:
  - Жесткое декодирование: поддерживает H.264, H.265, VP9, AV1 и AVS2, а также другие 8K@30fps или 4K@120fps Декодер JPEG высочайшего качества 4K@60fps
  - Жестко закодировано: поддерживает H.264 и H.265, причем JPEG является самым высоким 4K@60fps .
- ОЗУ: 8/16GB 32-бит LPDDR5, RK3576 поддерживает до 16GB.
- Вспышка: 32/64/128GB eMMC.
- **Входное напряжение модуля**: Рекомендуется 4.0V; не превышать 5.5V. Пиковый входной ток: 3A.
- Рабочая температура: 0℃ ~ 80℃
- Операционная система
  - Rockchip официальная поддержка: Android 14，Debian12，Buildroot
  - Сторонняя поддержка: Armbian
- Размер: 69.6 mm x 45 mm

### Питание модуля {#module-power-supply}

| Параметр | Рекомендация |
| --- | --- |
| Рекомендуемое напряжение питания | 4.0V DC |
| Верхний предел входного напряжения | 5.5V — предел, который нельзя превышать, а не рекомендуемое рабочее напряжение |
| Пиковый входной ток | 3A на входе модуля, без платы-носителя и периферии |

**Можно ли подавать на модуль 5V напрямую?**

Проектируйте питание на стабилизированные 4.0V, а не выбирайте 5V по умолчанию. Напряжение на входе PMIC не должно превышать 5.5V. Погрешность DC-DC, выброс при включении или изменении нагрузки могут превысить этот предел и повредить PMIC. Предусмотрите запас по напряжению; одного номинального значения источника недостаточно.

Источник должен обеспечивать пиковый входной ток модуля 3A с дополнительным запасом для платы-носителя, периферии и переходных процессов. Проверьте напряжение, пульсации и выбросы при включении и изменении нагрузки на входе модуля. Эти значения относятся только к модулю. Для DC-разъёма платы-носителя, USB и периферии действуют отдельные требования. Нельзя подавать входное напряжение платы-носителя, например 12V, непосредственно на выводы питания модуля.


<span id="doc-section-2" className="armsom-section-anchor" />

## Начало работы {#getting-started}

<a href="#aim-io-user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>AIM5 Руководство пользователя</h2>
            <p>Как начать использовать модуль AI</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Аппаратное обеспечение {#hardware}

### Аппаратный интерфейс {#hardware-interface}

![ArmSoM-AIM5-front & back](/img/aim/armsom-aim5-front&back.png)

<div className="armsom-image-caption">ArmSoM-AIM5-спереди &amp; сзади</div>


:::tip

Все контакты AIM5 совместимы с NVIDIA Jetson TX2 и NVIDIA Jetson Nano, имеют одинаковые размеры.

:::

### Схема продукта {#product-diagram}


**Топология USB:** USBHUB_HOST1–4 в таблице разъемов модуля — это нисходящие порты концентратора модуля, а не четыре независимых контроллера SoC. AIM-IO V1.1 также имеет концентратор RTS5411S; его порты USB-A используют общую полосу пропускания в восходящем направлении. Одновременная работа USB3, PCIe и SATA зависит от мультиплексирования PHY модуля и образа системы.

### Технические характеристики оборудования {#hardware-specifications}
<details>
    <summary>
        AIM5 Технические характеристики оборудования
    </summary>

<table>
    <thead>
        <tr>
            <th>Категория</th>
            <th>Функция</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>Дисплей</th>
            <th><li>1x интерфейс DP</li><li>Комбинированный интерфейс 1x HDMI/eDP</li> <li>2-полоса MIPI Порт DSI </li></th>
        </tr>
        <tr>
            <th>камера</th>
            <th><li>1x 4-полоса + 4x 2-полоса MIPI Интерфейс CSI, до 2.5Gbps на строку</li></th>
        </tr>
        <tr>
            <th>Сеть</th>
            <th>
              <li>1 GMAC, с интерфейсом RGMII/RMII</li>
              <li>поддерживает скорость передачи данных 10/100/1000Mbps</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>2 выбираемые PCIe 2.1 ×1 интерфейсы, до 5 Gbps каждый; ни одной ссылки ×2. Функции PCIe/SATA/USB3, совместно использующие PHY, являются взаимоисключающими.</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (1-е поколение)</li><li>3x USB 2.0</li></th>
        </tr>
         <tr>
            <th rowspan="3">Другие</th>
            <th ><li>UART ОТЛАДКА x1, UART+управление потоком x2</li><li>SPI x2</li><li>I2C 1.8V x1，I2C 3.3V x3</li><li>может х1</li><li>I2S x2</li><li>SD 4.0, SDHOST 4.0 и SDIO 3.0</li><li>PWM x4, несколько GPIO</li></th>
        </tr>
    </tbody>
</table>

</details>

### Сравнение характеристик конкурентов {#competitor-specifications-comparison}

<details>
    <summary>
        AIM5 Спецификация оборудования
    </summary>

| Спецификация                        | ArmSoM-AIM5               | Jetson Нано (NVIDIA)                |
|--------------------------------------|-----------------------------------|--------------------------------|
| CPU  |<div className='armsom-color'>Четырехъядерный процессор ARM®Cortex®-A72 + Четырехъядерный процессор ARM®Cortex®-A53</div> | Четырехъядерный процессор ARM® Cortex®-A57 MPCore  | 
| GPU        |  Графический процессор ARM Mali G52 MC3  |128-ядерный графический процессор Maxwell  |
| NPU | 6ТОП(INT8) | - |
| Память           |8/16GB 32бит LPDDR4X, 2112МГц   | 4GB 64-бит LPDDR4, 1600MHz                                   |
| Хранение          |  Карта microSD, 32/64/128GB eMMC 5.1 флэш-память | Карта microSD, 16GB eMMC 5.1 флэш-память                    |
| Кодирование видео   | <div className='armsom-color'>Поддерживает H.264 и H.265, причем JPEG является самым высоким 4K@60fps.</div>| 250 Мп/сек, 1x 4K@30 (HEVC), 2x 1080p@60 (HEVC), 4x 1080p@30 (HEVC) | 
| Декодирование видео   | <div className='armsom-color'>8K@30fps или 4K@120fps H.264, H.265, VP9, AV1 и AVS2, максимум 4K JPEG</div> | 500 Мп/с, 1x 4K@60 (HEVC), 2x 4K@30 (HEVC), 4x 1080p@60 (HEVC), 8x 1080p@30 (HEVC) |
| USB Порты        | 1 USB 3.0,  3 USB 2.0       | 1 USB 3.0, 3 USB 2.0                                         | 
| Ethernet         | 1 10/100/1000 БАЗА-Т   | 1 10/100/1000 БАЗА-Т                                         | 
| CSI-интерфейсы   |1x 4-полоса + 4x 2-полоса MIPI Интерфейс CSI, максимум 2.5Gbps на линию, максимум 2.5Gbps на линию| 12 каналы (3x4 или 4x2) MIPI CSI-2 D-PHY 1.1 (18 Gbps)      |
| I/O               |3 UARTs, 2 SPIs, 2 I2S, 4 I2Cs, множественный GPIOs               | 3 UARTs, 2SPIs, 2 I2S, 4 I2Cs, кратный GPIOs  | 
| PCIE             |<div className='armsom-color'>2 × PCIe 2.1 ×1 (мультиплексор)</div>| 1 1/2/4полоса PCIE2.0 |
| HDMI Выход      |<div className='armsom-color'>1 HDMI ВЫХ2.1 / 1 eDP 1.3 </div>| 1 HDMI 2.0                                                   |
| ДП-интерфейс     | 1 DP1.4a | 1 ДП1.2                                                      |
| Интерфейс eDP/DP | <div className='armsom-color'>1 eDP 1.3 / 1 HDMI OUT2.1</div>| 1 eDP 1.4 / 1 DP                                             |
| Интерфейс DSI    | 1 DSI (1 x2) 2 синхронизация|1 DSI (1 x2) 2 синхронизация                                          | 
| Поддержка ОС       | <div className='armsom-color'>Поддержка Debian，Ubuntu，Armbian</div>  | Программный пакет NVIDIA JetPack                                | 
| Размер             | 69.6 mm x 45 mm  | 69.6 mm x 45 mm                                              | 
| Форм-фактор      | 260-контактный краевой разъем                                       | 260-контактный краевой разъем     |

</details>

### Определение функционального интерфейса {#function-interface-definition}

<details>
    <summary>
       40-ПИН-код
    </summary>
AIM5 использует тот же носитель AIM-IO, что и AIM7. Эта таблица сопоставляет J41 на AIM-IO V1.1 с RK3576 GPIOs на AIM5; не используйте номера AIM7/RK3588 GPIO. В числах используется банк × 32 + группа × 8 + смещение. Выберите функции мультиплексирования в дереве устройств; сигналы, проходящие через преобразователи уровня, также ограничиваются схемой несущей.

<div className='gpio_style'>

| GPIO номер | Функция | Пин-код | Пин-код | Функция | GPIO номер |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
|  | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V |  |
| 23 | SAI0_LRCK_M1/I2C3_SDA_M1/SPI0_CLK_M0/GPIO0_C7_d | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V |  |
| 22 | SAI0_SCLK_M1/I2C3_SCL_M1/SPI0_CSN0_M0/GPIO0_C6_d | <div className='green'>5</div> | <div className='black'>6</div> | GND |  |
| 60 | UART10_RTSN_M1/I2C5_SCL_M1/GPIO1_D4_d | <div className='green'>7</div> | <div className='green'>8</div> | UART5_TX_M0/SPI3_MISO_M1/I2C3_SDA_M2/GPIO3_D5_d | 125 |
|  | GND | <div className='black'>9</div> | <div className='green'>10</div> | UART5_RX_M0/SPI3_CLK_M1/I2C3_SCL_M2/GPIO3_D4_d | 124 |
| 127 | UART5_RTSN_M0/SPI3_CSN1_M1/PWM2_CH7_M3/GPIO3_D7_d | <div className='green'>11</div> | <div className='green'>12</div> | SAI2_SCLK_M0/UART10_RX_M1/I3C0_SDA_PU_M1/GPIO1_D1_d | 57 |
| 75 | UART1_RTSN_M1/SPI4_CLK_M3/GPIO2_B3_d | <div className='green'>13</div> | <div className='black'>14</div> | GND |  |
| 49 | SAI3_MCLK_M1/UART3_RX_M2/GPIO1_C1_d | <div className='green'>15</div> | <div className='green'>16</div> | UART8_TX_M1/SPI4_CSN1_M3/I2C4_SCL_M2/GPIO2_A6_d | 70 |
|  | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | UART1_CTSN_M1/SPI4_CSN0_M3/GPIO2_B2_d | 74 |
| 82 | UART11_CTSN_M1/SPI1_MOSI_M1/PWM1_CH2_M2/GPIO2_C2_d | <div className='green'>19</div> | <div className='black'>20</div> | GND |  |
| 83 | UART11_RTSN_M1/SPI1_MISO_M1/PWM0_CH0_M2/GPIO2_C3_d | <div className='green'>21</div> | <div className='green'>22</div> | UART7_RTSN_M0/SPI4_MISO_M3/GPIO2_B5_d | 77 |
| 85 | UART11_RX_M1/SPI1_CLK_M1/PWM1_CH4_M2/GPIO2_C5_d | <div className='green'>23</div> | <div className='green'>24</div> | UART11_TX_M1/SPI1_CSN0_M1/PWM1_CH3_M2/GPIO2_C4_d | 84 |
|  | GND | <div className='black'>25</div> | <div className='green'>26</div> | UART9_TX_M0/SPI1_CSN1_M1/PWM1_CH1_M2/GPIO2_C1_d | 81 |
| 16 | I2C2_SDA_M0/UART1_RX_M0/PWM1_CH3_M0/GPIO0_C0_d | <div className='green'>27</div> | <div className='green'>28</div> | I2C2_SCL_M0/UART1_TX_M0/PWM1_CH4_M0/GPIO0_B7_d | 15 |
| 98 | UART3_CTSN_M0/SPI3_MISO_M0/CAN1_TX_M3/GPIO3_A2_d | <div className='green'>29</div> | <div className='black'>30</div> | GND |  |
| 0 | GPIO0_A0_d | <div className='green'>31</div> | <div className='green'>32</div> | UART6_RX_M1/I3C1_SDA_M0/PWM2_CH3_M2/GPIO2_D3_d | 91 |
| 95 | UART9_CTSN_M0/SPI3_CSN1_M0/PWM2_CH7_M2/GPIO2_D7_d | <div className='green'>33</div> | <div className='black'>34</div> | GND |  |
| 58 | SAI2_LRCK_M0/I3C0_SCL_M1/PWM1_CH3_M1/GPIO1_D2_d | <div className='green'>35</div> | <div className='green'>36</div> | UART5_CTSN_M0/SPI3_MOSI_M1/PWM2_CH6_M3/GPIO3_D6_d | 126 |
| 76 | UART7_CTSN_M0/SPI4_MOSI_M3/GPIO2_B4_d | <div className='green'>37</div> | <div className='green'>38</div> | SAI2_SDI_M0/I3C0_SDA_M1/PWM1_CH4_M1/GPIO1_D3_d | 59 |
|  | GND | <div className='black'>39</div> | <div className='green'>40</div> | SAI2_SDO_M0/UART10_TX_M1/GPIO1_D0_d | 56 |
</div>
</details>

<details>
    <summary>
        Определение контакта
    </summary>

:::caution
осторожно
На схеме AIM5 V1.0 метки цепей DP и имена функций разъема не совпадают по полярности на контактах 41/47/53/59. В таблице сохраняются исходные сетевые этикетки для возможности отслеживания. Не используйте эти метки DP в качестве ориентира для маршрутизации печатной платы, не проверив исходный список соединений САПР. Это не связано с подтвержденным использованием носителя AIM-IO.

:::

|ArmSoM-AIM5 функция |	Номер контакта	|Номер контакта|	ArmSoM-AIM5 функция|
|------------------|-------------------------|-------------------------|-------------------------|
|GND_1|	1|	2|	GND_2|
|MIPI_DPHY_CSI3_RX_D0N|	3|	4|	MIPI_DPHY_CSI1_RX_D0N|
|MIPI_DPHY_CSI3_RX_D0P|	5|	6|	MIPI_DPHY_CSI1_RX_D0P|
|GND_3|	7|	8|	GND_4|
|MIPI_DPHY_CSI3_RX_CLKN|	9|	10|	MIPI_DPHY_CSI1_RX_CLKN|
|MIPI_DPHY_CSI3_RX_CLKP|	11|	12|	MIPI_DPHY_CSI1_RX_CLKP|
|GND_5|	13|	14|	GND_6|
|MIPI_DPHY_CSI3_RX_D1N|	15|	16|	MIPI_DPHY_CSI1_RX_D1N|
|MIPI_DPHY_CSI3_RX_D1P|	17|	18|	MIPI_DPHY_CSI1_RX_D1P|
|GND_7|	19|	20|	GND_8|
|MIPI_DPHY_CSI3_RX_D2N|	21|	22|	MIPI_DPHY_CSI1_RX_D2N|
|MIPI_DPHY_CSI3_RX_D2P|	23|	24|	MIPI_DPHY_CSI1_RX_D2P|
|GND_9|	25|	26|	GND_10|
|MIPI_DPHY_CSI4_RX_CLKN|	27|	28|	MIPI_DPHY_CSI2_RX_CLKN|
|MIPI_DPHY_CSI4_RX_CLKP|	29|	30|	MIPI_DPHY_CSI2_RX_CLKP|
|GND_11|	31|	32|	GND_12|
|MIPI_DPHY_CSI3_RX_D3N|	33|	34|	MIPI_DPHY_CSI1_RX_D3N|
|MIPI_DPHY_CSI3_RX_D3P|	35|	36|	MIPI_DPHY_CSI1_RX_D3P|
|GND_13|	37|	38|	GND_14|
|DP_TX_D0N/USB3_OTG0_SSRX1N|	39|	40|	MIPI_DPHY_CSI1_RX_D2N|
|DP_TX_D0N/USB3_OTG0_SSRX1P|	41|	42|	MIPI_DPHY_CSI1_RX_D2P|
|GND_15|	43|	44|	GND_16|
|DP_TX_D1N/USB3_OTG0_SSTX1N|	45|	46|	MIPI_DPHY_CSI1_RX_D0N|
|DP_TX_D1N/USB3_OTG0_SSTX1P|	47|	48|	MIPI_DPHY_CSI1_RX_D0P|
|GND_17|	49|	50|	GND_18|
|DP_TX_D2N/USB3_OTG0_SSRX2N|	51|	52|	MIPI_DPHY_CSI0_RX_CLKN|
|DP_TX_D2N/USB3_OTG0_SSRX2P|	53|	54|	MIPI_DPHY_CSI0_RX_CLKP|
|GND_19|	55|	56|	GND_20|
|DP_TX_D3N/USB3_OTG0_SSTX2N|	57|	58|	MIPI_DPHY_CSI0_RX_D1N|
|DP_TX_D3N/USB3_OTG0_SSTX2P|	59|	60|	MIPI_DPHY_CSI0_RX_D1P|
|GND_21|61|	62|	GND_22|
|HDMI_TX_D2N/EDP_TX_D2N|	63|	64|	MIPI_DPHY_CSI0_RX_D3N|
|HDMI_TX_D2P/EDP_TX_D2P|	65|	66|	MIPI_DPHY_CSI0_RX_D3P|
|GND_23|	67|	68|	GND_24|
|HDMI_TX_D1N/EDP_TX_D1N|	69|	70|	DSI_D0_N|
|HDMI_TX_D1P/EDP_TX_D1P|	71|	72|	DSI_D0_P|
|GND_25|	73|	74|	GND_26|
|HDMI_TX_D0N/EDP_TX_D0N|	75|	76|	DSI_CLK_N|
|HDMI_TX_D0P/EDP_TX_D0P|	77|	78|	DSI_CLK_P|
|GND_27|	79|	80|	GND_28|
|HDMI_TX_D3N/EDP_TX_D3N|	81|	82|	DSI_D1_N|
|HDMI_TX_D3P/EDP_TX_D3P|	83|	84|	DSI_D1_P|
|GND_29|	85|	86|	GND_30|
|GPIO2_B0|	87|	88|	DP_HPDIN_M0|
|SPI1_MOSI_M1|	89|	90|	DP_TX_AUXN|
|SPI1_CLK_M1|	91|	92|	DP_TX_AUXP|
|SPI1_MISO_M1|	93|	94|	HDMI_TX_CEC_M0|
|SPI1_CSN0_M1|	95|	96|	HDMI_TX_HPDIN_M0|
|SPI1_CSN1_M1|	97|	98|	CON98|
|UART3_TX_M1|	99|	100|	CON100|
|UART3_RX_M1|	101|	102|	GND_31|
|UART3_RTSN_M1|	103|	104|	SPI4_MOSI_M3|
|UART3_CTSN_M1|	105|	106|	SPI4_CLK_M3|
|GND_32|	107|	108|	SPI4_MISO_M3|
|USB0_DM|	109|	110|	SPI4_CSN0_M3|
|USB0_DP|	111|	112|	SPI4_CSN1_M3|
|GND_33|	113|	114|	MIPI_DCPHY_CSI_CAM0_PDN_H|
|USBHUB_HOST1_DM|	115|	116|	MIPI_DCPHY_CSI_CAM0_CLKOUT|
|USBHUB_HOST1_DP|	117|	118|	GPIO3_A2/VI_CIF_CLKO|
|GND_34|	119|	120|	MIPI_DPHY_CSI_CAM1_PDN_H|
|USBHUB_HOST2_DM|	121|	122|	MIPI_DPHY_CSI_CAM1_CLKOUT|
|USBHUB_HOST2_DP|	123|	124|	GPIO4_A3/PCIE1_WAKEn_M2|
|GND_35|	125|	126|	GPIO0_A7/SDMMC0_DET_L|
|GPIO2_B1|	127|	128|	GPIO2_B6|
|GND_36|	129|	130|	GPIO2_B7|
|PCIE0_RXN/SATA0_RXN|	131|	132|	GND_37|
|PCIE0_RXP/SATA0_RXP|	133|	134|	PCIE0_TXN/SATA0_TXN|
|GND_38|	135|	136|	PCIE0_TXP/SATA0_TXP|
|USBHUB_HOST3_DM|	137|	138|	GND_39|
|USBHUB_HOST3_DP|	139|	140|	USBHUB_HOST4_DM|
|GND_40|	141|	142|	USBHUB_HOST4_DP|
|CAN1_RX_M1|	143|	144|	GND_41|
|CAN1_TX_M1|	145|	146|	GND_42|
|GND_43|	147|	148|	UART4_CTSN_M0|
|UART4_TX_M0|	149|	150|	UART4_RTSN_M0|
|UART4_RX_M0|	151|	152|	GND_44|
|GND_45|	153|	154|	UART8_CTSN_M0|
|UART8_TX_M0|	155|	156|	UART8_RTSN_M0|
|UART8_RX_M0|	157|	158|	GND_46|
|GND_47|	159|	160|	PCIE0_REFCLKN|
|USB3_HOST1_SSRXN|	161|	162|	PCIE0_REFCLKP|
|USB3_HOST1_SSRXP|	163|	164|	GND_48|
|GND_49|	165|	166|	USB3_HOST1_SSTXN|
|PCIE1_RXN|	167|	168|	USB3_HOST1_SSTXP|
|PCIE1_RXP|	169|	170|	GND_50|
|GND_51|	171|	172|	PCIE1_TXN|
|PCIE1_REFCLKN|	173|	174|	PCIE1_TXP|
|PCIE1_REFCLKP|	175|	176|	GND_52|
|GND_53|	177|	178|	MOD_SLEEP|
|PCIE0_WAKEn_M2|	179|	180|	PCIE0_CLKREQn_M2|
|PCIE0_PERSTn|	181|	182|	PCIE1_CLKREQn_M2|
|PCIE1_PERSTn|	183|	184|	PHY0_MDI0-|
|I2C2_SCL_M0_CC_RTC|	185|	186|	PHY0_MDI0+|
|I2C2_SDA_M0_CC_RTC|	187|	188|	PHY0_LED2/CFG_LDO1|
|I2C3_SCL_M1|	189|	190|	PHY0_MDI1-|
|I2C3_SDA_M1|	191|	192|	PHY0_MDI1+|
|SAI2_SDO_M0|	193|	194|	PHY0_LED0/CFG_EXT|
|SAI2_SDI_M0|	195|	196|	PHY0_MDI2-|
|SAI2_LRCK_M0|	197|	198|	PHY0_MDI2+|
|SAI2_SCLK_M0|	199|	200|	GND_54|
|GND_55|	201|	202|	PHY0_MDI3-|
|UART5_TX_M0|	203|	204|	PHY0_MDI3+|
|UART5_RX_M0|	205|	206|	GPIO2_D3/PWM2_CH3_M2|
|UART5_RTSN_M0|	207|	208|	GPIO2_D4/PWM2_CH4_M2|
|UART5_CTSN_M0|	209|	210|	CLK1_32K_OUT|
|GPIO1_D4/SAI2_MCLK_M0| 211| 212|  GPIO2_C0|
|I2C4_SCL_M1|	213|	214|	RECOVERY_KEY|
|I2C4_SDA_M1|	215|	216|	GPIO0_A0/REF_CLK0_OUT|
|GND_56|	217|	218|	GPIO1_C1/SAI3_MCLK_M1|
|SDMMC_DAT0|	219|	220|	SAI3_SDO_M1|
|SDMMC_DAT1|	221|	222|	SAI3_SDI_M1|
|SDMMC_DAT2|	223|	224|	SAI3_LRCK_M1|
|SDMMC_DAT3|	225|	226|	SAI3_SCLK_M1|
|SDMMC_CMD|	227|	228|	GPIO2_D7/CAM2_CLKOUT|
|SDMMC_CLK|	229|	230|	GPIO2_D5/PWM2_CH5_M2|
|GND_57|	231|	232|	I2C0_SCL_M0|
|SHUTDOWN_REQ|	233|234|	I2C0_SDA_M0|
|PMIC_BBAT|	235|	236|	UART0_TX_M0_DEBUG|
|POWER_EN|	237|	238|	UART0_RX_M0_DEBUG|
|SYS_RESET|	239|	240|	SLEEP/WAKE
|GND|	241|	242|	GND|
|GND|	243|	244|	GND|
|GND|	245|	246|	GND|
|GND|	247|	248|	GND|
|GND|	249|	250|	GND|
|VDD_IN|	251|	252|	VDD_IN|
|VDD_IN|	253|	254|	VDD_IN|
|VDD_IN|	255|	256|	VDD_IN|
|VDD_IN|	257|	258|	VDD_IN|
|VDD_IN|	259|	260|	VDD_IN  |

</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ресурсы {#resources}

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
            <h2>ядро AIM5</h2>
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
            <h2>AIM5 убут</h2>
            <p>ArmSoM/u-загрузка</p>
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

### Официальные изображения {#official-images}

ArmSoM предоставляет следующие официальные образы системы. Выберите соответствующую папку продукта и версию образа на общем диске.

Следующие системы были официально протестированы и проверены ArmSoM: 

Гугл Диск:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Гугл Диск</span>
</a>

| логотип  | Описание  | Скачать|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 для AIM5:** <br/>Debian 12 (Книжный червь) образы системы. Откройте соответствующую папку продукта на общем диске; Там перечислены доступные версии и варианты для настольных компьютеров. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android 14 для AIM5:** <br/>Сделайте свое устройство более персональным, защищенным и доступным с помощью новейшего обновления ОС. Улучшено качество фотографий, новые темы и обои, созданные искусственным интеллектом. Обновления конфиденциальности для вашего здоровья, безопасности и данных. И расширенные специальные возможности. |[Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Сторонние системы {#third-party-systems}

| логотип  | Описание  | Скачать|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian для AIM5 :** <br/>  Armbian — это среда построения вычислений, которая позволяет пользователям создавать готовые к использованию образы с работающим ядром на основе изменяемой конфигурации пользовательского пространства различных одноплатных компьютеров. Он предоставляет различные предварительно созданные образы для некоторых поддерживаемых одноплатных компьютеров, обычно на основе Debian или Ubuntu. | [изображение армянина](https://armbian.com/boards?vendor=armsom)     |

### Аппаратный материал {#hardware-material}

Получите информацию об оборудовании, такую как схемы комплектов разработки, печатные платы, DXF и т. д., и быстро инвестируйте в разработку.

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Ссылка для скачивания</span>
</a>

<br/>

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>AIM5 Схемы</h2>
            </div>
        </div>
    </a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>AIM5 2D</h2>
        </div>
    </div>
</a>

</div>

<span id="aim-io-doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## AIM5 Руководство пользователя {#aim-io-user-manual}

Руководство пользователя AIM-IO помогает пользователям понять основы использования продуктов AIM и подготовку, необходимую для начала работы с ArmSoM-AIM 🚀.

<span id="aim-io-doc-section-3" className="armsom-section-anchor" />

### Начало работы {#aim-io-getting-started}

#### Подготовка инструментов {#aim-io-tools-preparation}

Подготовьте блок питания. Для загрузки выберите встроенную память eMMC или карту microSD. Остальное оборудование зависит от способа работы.

| Сценарий | Что подготовить |
| --- | --- |
| Питание комплекта | AIM5 + AIM-IO V1.1 и блок питания (12 V DC, 2–3 A). Нужен цилиндрический штекер с наружным диаметром 5,5 мм и внутренним диаметром 2,0 мм. |
| Запись во встроенную память eMMC | Подключите порт USB-C на AIM-IO к компьютеру кабелем USB-C с передачей данных. Оставьте питание включённым во время записи. |
| Загрузка с microSD | Карта microSD (TF) объёмом от 8 ГБ, класса 10 или выше, и картридер. |
| Работа за монитором | Монитор с входом HDMI или DisplayPort, подходящий видеокабель, клавиатура и мышь. |
| Удалённый доступ по SSH | При первой установке задайте имя узла, создайте учётную запись, настройте сеть и SSH. Для проводного подключения понадобится кабель Ethernet. |
| Камера | [ArmSoM Camera Module 1](./armsom-camera-module1) (OV13850) |
| Дисплей MIPI | [Display 10 HD](./armsom-display-10-hd) |

ArmSoM проверила карты SanDisk: microSD на 32 ГБ для разработки, карты на 32 ГБ для видеорегистраторов и систем наблюдения для непрерывной работы, 8 ГБ Class 10 и 128 ГБ Class 10 microSDXC (48 МБ/с).

#### Источник питания {#aim-io-power-supply}

Подключите адаптер к круглому разъёму питания платы AIM-IO. Параметры питания самого модуля приведены в разделе [«Питание модуля»](#module-power-supply).

#### Аксессуары {#accessories}

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/display-10-hd.webp')} alt="Display 10 HD" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Display 10 HD</h2>
        <p>10,1-дюймовый сенсорный дисплей MIPI DSI.</p>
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
        <p>Модуль камеры OV13850 с интерфейсом MIPI CSI-2.</p>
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
        <p>8-мегапиксельный модуль камеры MIPI CSI-2 с датчиком Sony IMX219.</p>
    </div>
</div>
</a>
</div>

<span id="aim-io-doc-section-4" className="armsom-section-anchor" />

### Способы записи образа {#aim-io-image-burning-options}

<FlashOptions model="aim5" />

Образы систем серии ArmSoM включают в себя различные корневые файловые системы, и вы можете выбрать образ, соответствующий вашим потребностям.

:::info

Образ системы включает в себя ядро Linux, базовые программы и т. д., необходимые для работы продуктов серии ArmSoM. Поэтому нам необходимо установить образ перед работой с продуктом.

:::

#### Получение образа системы {#aim-io-obtaining-the-system-image}

Посетите вводную страницу ресурса Google Диска, чтобы получить образ системы: [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

:::tip
1. Имя пользователя и пароль по умолчанию для официальных изображений — ArmSoM/armsom или root/root.
2. Ubuntu, Armbian и OpenWrt предлагают больше возможностей для энтузиастов открытого исходного кода, предоставляемых ArmSoM.

:::

#### Сжигание систем Ubuntu, Armbian или OpenWrt {#aim-io-burning-ubuntu-armbian-or-openwrt-systems}

<span id="flash-community-sd" className="armsom-section-anchor" />

##### Запись образа на microSD с помощью кардридера {#aim-io-using-a-card-reader-to-burn-to-microsd}

**Использование Etcher для записи образа операционной системы на microSD**

Этот метод подходит для записи системы на SD-карту и доступен в операционных системах Windows, macOS и Linux x64.

:::tip
подсказка Подготовка
1. Карта microSD
2. Устройство чтения SD-карт
3. Загрузите соответствующий образ системы Ubuntu/Armbian/OpenWrt.
4. Вставьте SD-карту в SD-ридер и подключите ее к порту USB вашего компьютера.

:::

**Использование Etcher для записи образа операционной системы на microSD**

1. Загрузите balenaEtcher с сайта [сайт балены](https://etcher.balena.io/), выбрав версию для вашей операционной системы. Версия Linux имеет формат AppImage.
2. Вставьте карту microSD в устройство чтения microSD.
3. Откройте окно Etcher, выберите «Прошить из файла» и найдите загруженное изображение. Дважды щелкните, чтобы выбрать его.

![balenaEtcher-flash-from-file](/img/tools/balenaEtcher-flash-from-file.png)

<div className="armsom-image-caption">balenaEtcher-flash-из-файла</div>


4. Нажмите «Выбрать цель», чтобы выбрать карту microSD, на которую вы хотите записать.
5. Нажмите «Прошить» и дождитесь завершения процесса; это может занять некоторое время.
6. В случае успешной записи вы увидите сообщение с подтверждением.

![balenaEtcher-flash-success](/img/tools/balenaEtcher-flash-success.png)

<div className="armsom-image-caption">balenaEtcher-flash-успех</div>


:::tip
подсказка, если перепрошивка не удалась
1. В Windows процесс записи образа должен быть «Запуск от имени администратора». Некоторым пользователям Linux может потребоваться использовать `chmod` команду, чтобы сделать ее исполняемой.
2. Если запись изображения не удалась, попробуйте еще раз.

:::

**Использование Win32DiskImager для записи образа операционной системы на microSD**

1. [Скачать](https://win32diskimager.org/) инструмент Win32DiskImager.
2. Откройте Win32DiskImager.
3. Щелкните значок папки и выберите изображение, которое хотите записать.
4. После выполнения предыдущих действий нажмите кнопку «Записать», чтобы начать запись изображения, и дождитесь завершения процесса.

<span id="flash-community-emmc" className="armsom-section-anchor" />

##### Запись образа на eMMC через USB {#aim-io-using-usb-cable-to-burn-to-emmc}

###### Приобретение и установка инструмента {#aim-io-tool-acquisition-and-installation}

Для записи образа в eMMC требуется инструмент записи RKDevTool и RK Driver Assistant (Помощник водителя).

Нажмите на ссылку: [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

![baidu-flash-tool](/img/general-tutorial/baidu-flash-tool.jpeg)

<div className="armsom-image-caption">Baidu-flash-инструмент</div>


###### Установка Помощника водителя {#aim-io-installing-driver-assistant}

Разархивируйте пакет программного обеспечения Driver Assistant и дважды щелкните DriverInstall.exe, чтобы войти в интерфейс установки драйверов.

Нажмите «Установить драйвер», чтобы начать установку. Если вы не уверены, установлена ​​ли уже старая версия драйвера, сначала нажмите «Удалить драйвер», чтобы удалить его, затем нажмите «Установить драйвер».

![Установка Driver Assistant](/img/general-tutorial/install-driver-assitant.png)

<div className="armsom-image-caption">помощник по установке драйверов</div>


###### Установка RKDevTool {#aim-io-installing-rkdevtool}

RKDevTool — это специальный инструмент записи USB для продуктов Rockchip на платформе Windows, позволяющий загружать образ системы в продукт через USB.

После распаковки пакета его можно использовать без установки; дважды щелкните RKDevTool.exe, чтобы получить доступ к программному интерфейсу.

Программа имеет три основных раздела: загрузка образа (запись образа по адресу), обновление прошивки и расширенные функции.

###### MASKROM/режим загрузчика для записи изображений {#aim-io-maskromloader-mode-for-image-burning}

Этот режим подходит для продуктов, у которых не была записана система или если записанная система повреждена и не может работать. **(Применимо ко всем ситуациям)**.

Мы открываем инструмент записи RKDevTool и переводим продукт в режим записи.

```
Please refer to the product-related instructions for operations; the methods to enter Maskrom mode are generally similar across different products.

1. Prepare a Type-C cable for image burning.
2. Disconnect all possible power connections to the product, such as power cables, USB cables, etc.
3. Connect one end of the Type-C cable to the product's OTG interface and the other end to your computer's USB port, then open the RKDevTool software.
4. Short the 10 and 11 pins on the 12-pin interface (as shown) to enter loader mode, then power the product using DC.
5. Wait for the software to prompt that a MASKROM/LOADER device has been found (as shown below), then you can release the button.
6. If it does not succeed, repeat steps 2-5.
```

Замыкаем контакты 10 и 11 для входа в режим загрузчика.
![aimio-recovery](/img/aim/aimio-recovery.png)

<div className="armsom-image-caption">Амио-восстановление</div>


Удерживайте кнопку маскирома на AIM5, чтобы войти в режим маскирома.

![aimio-maskrom](/img/aim/aimio-maskrom.png)

<div className="armsom-image-caption">аимио-маскром</div>


Начинаем сжигать систему.

![rkdevtool-install-emmc](/img/general-tutorial/rkdevtool-install-emmc.png)

<div className="armsom-image-caption">rkdevtool-install-emmc</div>


1. Выберите опцию «Загрузить изображение».
2. Убедитесь, что плата перешла в режим Maskrom.
3. Щелкните пустую ячейку, чтобы выбрать файлы MiniLoaderAll и Image для использования; соответствующие MiniLoaderAll и Image хранятся на Google Диске.
4. В разделе «Хранилище» выберите целевой носитель eMMC, выберите «Принудительная запись по адресу», затем нажмите «Выполнить».
5. Дождитесь завершения записи, после чего устройство автоматически перезагрузится, как показано в правой части изображения с надписью «Загрузить изображение ОК».

#### Горящая система Debian {#aim-io-burning-debian-system}

##### Использование картридера для записи на microSD {#aim-io-using-a-card-reader-to-burn-to-microsd-1}

###### Установка SDDiskTool {#aim-io-installing-sddisktool}

Для записи образа в microSD необходимо использовать инструмент записи SDDiskTool_version.exe.

Нажмите на ссылку: [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

![baidu-SDDiskTool](/img/general-tutorial/baidu-sd-disk-tool.png)

<div className="armsom-image-caption">baidu-SDDiskTool</div>


После распаковки пакета вы сможете использовать его без установки; дважды щелкните SD_Firmware_Tool.exe, чтобы получить доступ к интерфейсу программного обеспечения.

###### Запись изображения {#aim-io-burning-the-image}

Откройте исполняемый файл SDDiskTool (SD_Firmware_Tool.exe) и вставьте SD-карту.

Сначала выберите правильную SD-карту для записи, затем установите режим функции «SD Boot», выберите образ для записи и, наконец, нажмите «Пуск», чтобы создать образ записи на SD-карте.

![SDDiskTool](/img/general-tutorial/sd-disk-tool.png)

<div className="armsom-image-caption">SDDiskTool</div>


Будьте терпеливы, пока SD-карта записывается. Если изображение большое, время горения соответственно увеличится.

:::tip
напоминание
1. Нажатие «Создать» иногда может привести к появлению ошибки о том, что запись невозможна; вы можете закрыть окно ошибки и попробовать начать создание заново. Если это по-прежнему не работает, попробуйте отформатировать SD-карту.
2. Прошивку, загруженную с Google Диска, перед загрузкой необходимо извлечь. На ПК с Windows для работы инструмент необходимо запускать с правами администратора.

:::

##### Использование кабеля USB для записи в eMMC {#aim-io-using-usb-cable-to-burn-to-emmc-1}

Мы открываем инструмент записи RKDevTool и переводим продукт в режим записи.

```
1. Prepare a Type-C cable for image burning.
2. Disconnect all possible power connections to the product, such as power cables, USB cables, etc.
3. Connect one end of the Type-C cable to the product's OTG interface and the other end to your computer's USB port, then open the RKDevTool software.
4. Press and hold the Recovery button, then power the product using DC.
5. Wait for the software to prompt that a LOADER device has been found (as shown below), then you can release the button.
6. If it does not succeed, repeat steps 2-5.
```

![recovery-flash-tool](/img/general-tutorial/recovery-flash-update.png)

<div className="armsom-image-caption">инструмент восстановления-flash</div>


![Утилита прошивки Maskrom](/img/general-tutorial/maskroot-flash-update.jpg)

<div className="armsom-image-caption">маскарум-flash-инструмент</div>


Ход перепрошивки будет отображаться справа, а по завершении вам будет предложено:
![rkdevtool-success](/img/tools/rkdevtool-success.png)

<div className="armsom-image-caption">rkdevtool-успех</div>


:::tip
 Анализ ошибок прошивки
Если в процессе перепрошивки возникает ошибка «Download Boot Fail» или возникают ошибки в процессе, как показано на изображении, то это обычно связано с плохим соединением кабеля USB, некачественными кабелями или недостаточным питанием от порта USB компьютера. Для устранения неполадок замените кабель USB или порт USB на компьютере.

:::

Конечно! Вот перевод:

---

## Проверка интерфейсов и производительности {#interface-performance-tests}

<span id="aim-io-doc-section-5" className="armsom-section-anchor" />

### Использование интерфейса {#aim-io-interface-usage}

В примерах вывода используется AIM7 с официальными Debian 12 / Linux 6.1. Подтвердите имена устройств, номера GPIO и наложения для вашего модуля и образа.

#### 1. Отладка последовательного порта {#aim-io-1-debug-serial-port}

Подключите последовательный адаптер USB-TTL к отладочному разъему несущей платы, как показано ниже. Перекрестите RX/TX и подключите GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Отладочный UART платы AIM-IO. Контакт 3 — RX, контакт 4 — TX, контакты 7, 9 и 11 — GND.](/img/aim/aim-io-debug-uart.svg)

<figcaption>Считайте контакты слева направо, как на фото. Подключите GND к одному из контактов 7, 9 или 11.</figcaption>
</figure>

Эти числа относятся к заголовку отладки на изображении, а не к заголовку контакта 40.

:::tip
 Настройки последовательного порта

- Скорость передачи данных: **1500000**
- Биты данных: 8
- Стоп-биты: 1
- Паритет: Нет
- Управление потоком: нет

:::

Настройте последовательный терминал, затем включите плату, чтобы просмотреть журналы загрузки и войти в систему.

| Имя пользователя | Пароль по умолчанию |
| --- | --- |
| `root` | `root` |
| `armsom` | `armsom` |

#### 2. Ethernet-порт {#aim-io-2-ethernet-port}

1. Сначала подключите один конец кабеля Ethernet к порту Ethernet ArmSoM-AIM, а другой конец подключите к маршрутизатору, проверив работоспособность сети.
2. После загрузки система автоматически назначит IP-адрес карте Ethernet через DHCP без какой-либо дополнительной настройки.
3. Чтобы проверить IP-адрес в системе ArmSoM-AIM Linux, используйте следующую команду:

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c2:ed:bc:48:3b:7a brd ff:ff:ff:ff:ff:ff
    inet 192.168.10.106/24 brd 192.168.10.255 scope global dynamic noprefixroute eth0
       valid_lft 86396sec preferred_lft 86396sec
    inet6 fe80::7351:88a9:9b4c:11be/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

После загрузки ArmSoM-AIM есть три способа проверить IP-адрес:

- Подключитесь к дисплею HDMI, войдите в систему и используйте терминал для входа в систему. `ip a` команда.
- Используйте терминал последовательного порта отладки, чтобы войти в `ip a` Команда для проверки IP-адреса.
- Если нет последовательного порта отладки или дисплея HDMI, вы можете проверить IP-адрес ArmSoM-AIM через интерфейс управления маршрутизатора. Однако этот метод часто не отображает IP-адрес ArmSoM-AIM. Если он не отображается, выполните следующие действия по устранению неполадок:
    - Сначала проверьте, правильно ли загрузилась система Linux. Если зеленый светодиод ArmSoM-AIM горит постоянно, это обычно указывает на нормальную загрузку. Если горит только красный светодиод, система загрузилась неправильно.
    - Убедитесь, что кабель Ethernet надежно подключен, или попробуйте другой кабель.
    - Протестируйте на другом маршрутизаторе, так как многие проблемы возникают из-за того, что маршрутизаторы неправильно назначают IP-адреса или назначают их, но не отображают их в интерфейсе управления.
    - Если альтернативный маршрутизатор недоступен, подключите дисплей HDMI или используйте последовательный порт отладки для проверки IP-адреса.

:::tip

Важно отметить, что ArmSoM-AIM автоматически назначает IP-адрес через DHCP без каких-либо настроек.

:::

4. Используйте `ping` Команда для проверки сетевого подключения.

Команда для проверки сетевого подключения выглядит следующим образом. Вы можете прервать `ping` команду с помощью сочетания клавиш Ctrl+C:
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

#### 3. M.2 Клавиша E (Wi-Fi/Bluetooth) {#aim-io-3-m2-key-e-wi-fi--bluetooth}

AIM-IO имеет слот M.2 Key E. В следующем примере используется проверенный **Интел AX200**: Wi-Fi использует PCIe, а Bluetooth — USB. Установите карту и подключите ее антенны перед включением платы.

##### Идентификация AX200 {#aim-io-identify-the-ax200}

```bash
armsom@armsom:~$ lspci -nnk -s 01:00.0
```

Вывод, полученный с платы:

```text
01:00.0 Network controller [0280]: Intel Corporation Wi-Fi 6 AX200 [8086:2723] (rev 1a)
        Subsystem: Intel Corporation Wi-Fi 6 AX200NGW [8086:0084]
        Kernel driver in use: iwlwifi
        Kernel modules: iwlwifi
```

Использование `lspci -nn` чтобы сначала найти фактический адрес PCIe. `Kernel driver in use: iwlwifi` подтверждает, что водитель связан. Если журнал сообщает `no suitable firmware found`, убедитесь, что изображение содержит `/lib/firmware/iwlwifi-cc-a0-72.ucode`.

##### Использовать Wi-Fi {#aim-io-use-wi-fi}

1. Запустите NetworkManager, включите Wi-Fi и проверьте имя беспроводного интерфейса (`wlp1s0` в этом примере):

```bash
armsom@armsom:~$ sudo systemctl start NetworkManager
armsom@armsom:~$ sudo nmcli radio wifi on
armsom@armsom:~$ nmcli device status
```

2. Сканирование и составление списка близлежащих сетей Wi-Fi:

```bash
armsom@armsom:~$ sudo nmcli device wifi list ifname wlp1s0 --rescan yes
```

3. Подключитесь к сети и введите пароль при появлении запроса:

```bash
armsom@armsom:~$ sudo nmcli --ask device wifi connect 'YourWiFiName' ifname wlp1s0
```

NetworkManager сохраняет успешное соединение и повторно подключается при последующих загрузках. Проверьте статус подключения:

```bash
armsom@armsom:~$ nmcli -f DEVICE,TYPE,STATE device
```

Выдержка из доски:

```text
DEVICE          TYPE      STATE
wlp1s0          wifi      connected
```

4. Отключите текущее соединение Wi-Fi:

```bash
armsom@armsom:~$ sudo nmcli device disconnect wlp1s0
```

##### Использовать Bluetooth {#aim-io-use-bluetooth}

```bash
armsom@armsom:~$ lsusb -d 8087:0029
armsom@armsom:~$ bluetoothctl show
```

Выдержка из доски:

```text
Bus 004 Device 002: ID 8087:0029 Intel Corp. AX200 Bluetooth
Controller 38:7A:0E:75:1A:15 (public)
        Name: armsom
        Alias: armsom
        Class: 0x007c0000
        Powered: yes
```

Переведите целевое устройство в режим обнаружения/сопряжения, затем используйте `bluetoothctl`. Замените адрес примера адресом, найденным при сканировании:

```text
armsom@armsom:~$ bluetoothctl
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair AA:BB:CC:DD:EE:FF
[bluetooth]# trust AA:BB:CC:DD:EE:FF
[bluetooth]# connect AA:BB:CC:DD:EE:FF
[bluetooth]# scan off
[bluetooth]# quit
```

#### 4. HDMI {#aim-io-4-hdmi}

| Модель | AIM7 | AIM5  |
| ----- | ----- | ------ |
| Разрешение | 8Kp60 | 4Кр120 |

1. Используйте кабель HDMI для подключения ArmSoM-AIM к дисплею HDMI.
2. Если дисплей HDMI выводит изображение после загрузки системы Linux, интерфейс HDMI работает правильно.

:::tip

Обратите внимание, что многие ноутбуки имеют порты HDMI, которые поддерживают только функции вывода. Это означает, что они не могут отображать вывод HDMI с других устройств на своих экранах. При попытке подключить HDMI платы разработки к порту HDMI ноутбука убедитесь, что ваш ноутбук поддерживает функцию ввода HDMI. Если дисплей не отображается, сначала проверьте, включает ли версия системы среду рабочего стола, поскольку в серверных версиях отображается только терминал.

:::

#### 5. ДП (DisplayPort) {#aim-io-5-dp-displayport}

| Модель | AIM7 | AIM5  |
| ----- | ----- | ------ |
| Разрешение | 4Kp60 | 4Kp60 |

1. Используйте кабель DP для подключения ArmSoM-AIM к дисплею DP.
2. Если дисплей DP выводит изображение после загрузки системы Linux, интерфейс DP работает правильно.

#### 6. USB {#aim-io-6-usb}

AIM-IO предоставляет четыре порта USB 3.0 Type-A для клавиатур, мышей, приводов USB и камер UVC.

##### Клавиатура, мышь и скорость USB {#aim-io-keyboard-mouse-and-usb-speed}

Подключите клавиатуру или мышь, чтобы использовать ее на рабочем столе. Проверьте топологию USB с помощью:

```bash
armsom@armsom:~$ lsusb -t
```

Выдержка из доски:

```text
/:  Bus 03.Port 1: Dev 1, Class=root_hub, Driver=xhci-hcd/1p, 5000M
    |__ Port 1: Dev 2, If 0, Class=Hub, Driver=hub/4p, 5000M
        |__ Port 4: Dev 3, If 0, Class=Mass Storage, Driver=usb-storage, 5000M
```

Проверьте скорость на реальной линии устройства: `5000M` указывает USB 3.0 для этого диска; `480M` указывает USB 2.0. Более низкие скорости являются нормальными для клавиатур и мышей. Скорость корневого концентратора сама по себе не определяет скорость периферийного устройства.

##### USB Хранилище {#aim-io-usb-storage}

```bash
armsom@armsom:~$ lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS /dev/sda
```

Вывод, полученный с платы:

```text
NAME    SIZE TYPE FSTYPE MOUNTPOINTS
sda    29.3G disk
└─sda1 29.3G part vfat
```

Перед установкой подтвердите фактическое устройство и раздел. В этом примере используется `/dev/sda1`:

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/usb
armsom@armsom:~$ sudo mount /dev/sda1 /mnt/usb
armsom@armsom:~$ ls /mnt/usb
# Unmount before unplugging the drive.
armsom@armsom:~$ sudo umount /mnt/usb
```

##### USB Камера {#aim-io-usb-camera}

Подключите UVC-совместимую камеру USB и найдите ее узел и поддерживаемые форматы. Не используйте для этого теста узел камеры MIPI.

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
armsom@armsom:~$ v4l2-ctl -d /dev/videoX --list-formats-ext
```

Замените `/dev/videoX` на фактический узел захвата UVC. В настольном образе камеру также можно просмотреть в Cheese.

В сеансе рабочего стола используйте следующую команду для предпросмотра с аппаратным декодированием. В примере используется узел захвата `/dev/video40`.

```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>

##### USB Мигающий тип C {#aim-io-usb-type-c-flashing}

Порт Type-C несущей платы подключается к компьютеру для прошивки в режиме Loader/Maskrom. См. [Параметры записи изображений](#aim-io-image-burning-options) на этой странице. Подайте питание на плату через вход постоянного тока 12V, описанный выше.

#### 7. TF-карта {#aim-io-7-tf-card}

Загрузитесь с eMMC, вставьте карту TF/microSD и проверьте ее устройство и разделы. На тестируемой плате `/dev/mmcblk1` это TF-карта и `/dev/mmcblk0` составляет eMMC; не путайте их.

```bash
armsom@armsom:~$ lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS /dev/mmcblk1
armsom@armsom:~$ cat /sys/class/block/mmcblk1/device/type
```

Вывод, полученный с платы:

```text
NAME         SIZE TYPE FSTYPE MOUNTPOINTS
mmcblk1     29.1G disk
├─mmcblk1p1    8M part
├─mmcblk1p2  128M part ext2
└─mmcblk1p3   29G part ext4
SD
```

Этот пример карты содержит образ системы; карта данных может иметь разные разделы. Выберите раздел с файловой системой из `lsblk`. В следующем примере третий раздел монтируется только для чтения:

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/tfcard
armsom@armsom:~$ sudo mount -o ro /dev/mmcblk1p3 /mnt/tfcard
armsom@armsom:~$ ls /mnt/tfcard
armsom@armsom:~$ sudo umount /mnt/tfcard
```

#### 8. РТК {#aim-io-8-rtc}

Тестируемый AIM7 использует RTC, совместимый с HYM8563, на `i2c4`. Подключите резервную батарею RTC и подтвердите регистрацию устройства:

```bash
armsom@armsom:~$ cat /sys/class/rtc/rtc0/name
armsom@armsom:~$ dmesg | grep rtc-hym8563
```

Выдержка из доски:

```text
rtc-hym8563 4-0051
[    2.149494] rtc-hym8563 4-0051: rtc information is valid
[    2.156470] rtc-hym8563 4-0051: registered as rtc0
```

Убедитесь, что системное время правильное, прежде чем записывать его в RTC:

```bash
armsom@armsom:~$ date
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
armsom@armsom:~$ sudo poweroff
```

Оставьте батарею RTC подключенной и отключите только основное питание. Включите питание снова через несколько минут и используйте `hwclock -r -f /dev/rtc0` чтобы проверить, что время продвинулось. Отсоединение резервной батареи не проверяет хронометраж с батарейным питанием.

#### 9. MIPI-CSI {#aim-io-9-mipi-csi}

| Разъём | Модуль камеры | Разрешение и частота кадров сенсора |
| --- | --- | --- |
| CAM0 (J13) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (кадрирование)<br/>640×480 @ 30 fps |
| CAM0 (J13) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (кадрирование)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (кадрирование)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (кадрирование)<br/>640×480 @ 30 fps |
| CAM2 (J12) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM2 (J12) | [SC132GS (DC132, цветной)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| CAM3 (J24) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM3 (J24) | [SC132GS (DC132, цветной)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Внимание

- **Отключите питание перед подключением или отсоединением шлейфа.** Выбирайте оверлей по фактическому адресу I²C датчика IMX219.
- CAM2 использует те же контакты 40-контактного разъёма, что и `I²C4-M3`. При подключении OV13850 к CAM3 отключите `PWM2_CH7_M2`.

:::

<span id="aim-io-camera-ports-and-overlays" className="armsom-section-anchor" />

**Включение камеры из командной строки (все системы)**

В файле конфигурации загрузки удалите `#` в начале строки для нужного разъёма и модуля. Закомментируйте остальные строки камер для этого разъёма.

```bash
sudo nano /boot/uEnv/uEnvarmsom-aim5-io.txt
```

```ini
# CAM0 (J13)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-armsom-camera-module2-imx219-j13-overlay.dtbo

# CAM1 (J49)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-imx219-cs1-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-armsom-camera-module2-imx219-j49-overlay.dtbo

# CAM2 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-ov13850-cs2-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-sc132gs-cs2-overlay.dtbo

# CAM3 (J24)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-ov13850-cs3-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-sc132gs-cs3-overlay.dtbo
```

**Графическое меню · только ArmSoM OS**

Выполните `sudo armsom-overlay` в терминале. Перемещайтесь клавишами ↑/↓ и нажимайте пробел (Space), чтобы снять отметку со старого модуля и выбрать новый для того же разъёма. Нажмите Esc, в окне **Review** выберите **OK** и нажмите Enter. См. [руководство по настройке оверлеев](/advanced-manual/overlay#menu-config).

После сохранения настроек любым из двух способов выполните `sudo reboot`. Если нужного оверлея нет, обновите ядро и файлы дерева устройств для своей платы.

<span id="aim-io-check-sensor-ids" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Определение камер и видеоустройств**

```bash
armsom-camera list
```

Найдите `/dev/videoN` по модели и разъёму и подставьте этот путь в команды ниже. Для двух камер одной модели вместо модели укажите ID или видеоустройство из вывода `list`.

<span id="aim-io-basic-commands-and-tools" className="armsom-section-anchor" />

<details>
<summary>Установка утилит для камеры при необходимости</summary>

Если система не находит `gst-launch-1.0`, выполните следующие команды.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Фото и видео можно снимать в настольной и серверной версиях. Для предпросмотра нужен рабочий стол. Для выхода нажмите `Ctrl+C`. Перед сменой режима остановите съёмку и закройте предпросмотр.

##### CAM0 (J13) / CAM1 (J49) {#aim-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#aim-io-imx219-camera}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

**По умолчанию при загрузке · 3280×2464 @ 15 fps**

**Снимок в формате JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=30 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219.jpg
```

**Запись видео H.264 в MP4 (около 10 секунд)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=150 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=imx219.mp4
```

**Предпросмотр на рабочем столе (размер окна: 820×616)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videoscale ! video/x-raw,width=820,height=616 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Переключение на 1920×1080 @ 30 fps</summary>

Две IMX219 используют общий профиль. Добавьте `--all` в конце команд `set` и `reset`, чтобы переключать их вместе.

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30 --all
armsom-camera status
```

**Снимок в формате JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219-1080p.jpg
```

**Запись видео H.264 в MP4 (около 10 секунд)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
```

**Предпросмотр на рабочем столе (размер окна: 960×540)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videoscale ! video/x-raw,width=960,height=540 ! \
    videoconvert ! ximagesink sync=false
```

| IMX219 | Команда |
| --- | --- |
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30 --all` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30 --all` |

**Вернуть исходный режим**

```bash
sudo armsom-camera reset --camera imx219 --all
```

</details>

##### CAM2 (J12) / CAM3 (J24) {#aim-io-csi-ov13850-sc132gs}

###### ArmSoM Camera Module 1 (OV13850) {#aim-io-ov13850-camera}

[ArmSoM Camera Module 1](/armsom-camera-module1)

**По умолчанию при загрузке · 2112×1568 @ 30 fps**

Автоэкспозиция может снизить частоту кадров. В этом случае запись того же числа кадров займёт больше времени.

**Снимок в формате JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

**Запись видео H.264 (MP4, 300 кадров)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**Предпросмотр на рабочем столе (размер окна: 1056×784)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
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
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**Запись видео H.264 в MP4 (около 10 секунд)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=52 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**Предпросмотр на рабочем столе (размер окна: 1056×784)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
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

###### SC132GS (DC132) {#aim-io-sc132gs}

**По умолчанию при загрузке · 1080×1280 @ 60 fps**

**Снимок в формате JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=120 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs.jpg
```

**Запись видео H.264 в MP4 (около 10 секунд)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=600 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    identity drop-allocation=true ! queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs.mp4
```

**Предпросмотр на рабочем столе (размер окна: 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Переключение на 1080×1280 @ 120 fps</summary>

Для всех пяти частот кадров используется один файл IQ для ISP39. Для 120 fps ядро и оверлей должны поддерживать частоты 300 и 600 МГц. Режимы 15, 25 и 30 fps доступны только с одной SC132GS.

```bash
sudo armsom-camera set --camera sc132gs --fps 120
armsom-camera status --camera sc132gs
```

**Снимок в формате JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**Запись видео H.264 в MP4 (около 10 секунд)**

```bash
taskset -c 4-7 gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=dmabuf num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**Предпросмотр на рабочем столе (размер окна: 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

Замените `120` нужной частотой и укажите её в `framerate` в GStreamer.

**Вернуть исходный режим**

При 120 fps производительные ядра автоматически переходят в режим максимальной производительности. После съёмки выберите другую частоту кадров или выполните `reset`, чтобы вернуть прежнюю политику управления частотой процессора.

```bash
sudo armsom-camera reset --camera sc132gs
```

</details>

<figure className="armsom-doc-figure">

![Предпросмотр изображения с камеры SC132GS на рабочем столе SiGE5](/img/general-tutorial/armsom-sc132gs.webp)

<figcaption>armsom-sc132gs</figcaption>
</figure>

<span id="aim-io-preview-four-cameras-simultaneously" className="armsom-section-anchor" />

[Предпросмотр с четырёх камер на AIM7](/armsom-aim7#aim-io-preview-four-cameras-simultaneously) приведён только для примера. Указанные там номера устройств не подходят для AIM5. Перед объединением потоков проверьте каждый разъём AIM5 отдельно.

:::tip

В настольной версии Debian 12 камеру и режим также можно выбрать в Cheese и guvcview. См. [Приложения ArmSoM для работы с камерой](/advanced-manual/armsom-camera).

:::

#### 10. MIPI ДСИ {#aim-io-10-mipi-dsi}

Используйте наложение AIM5 для своей панели. В приведенном ниже примере используется панель 800 × 1280.

```bash
armsom@armsom:~$ ls /boot/dtb/overlay/rk3576-armsom-aim5-display-*.dtbo
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-aim5-io.txt
```

Включите соответствующую строку:

```ini
dtoverlay=/dtb/overlay/rk3576-armsom-aim5-display-800x1280-8hd-overlay.dtbo
```

Сохраните и перезагрузите компьютер, затем проверьте подключение дисплея и сенсорные устройства ввода:

```bash
armsom@armsom:~$ ls /sys/class/drm/
armsom@armsom:~$ cat /sys/class/drm/card*-DSI-*/status
armsom@armsom:~$ cat /proc/bus/input/devices
```

Сенсорный ввод требует соответствующей панели, контроллера и наложения.

#### 11. ФАН {#aim-io-11-fan}

Подключите вентилятор к разъему вентилятора несущей платы. Официальное дерево устройств `pwm-fan` водитель регулирует его в зависимости от температуры. Нумерация hwmon может измениться, поэтому найдите `pwmfan` сначала:

```bash
armsom@armsom:~$ grep -H '^pwmfan$' /sys/class/hwmon/hwmon*/name
```

Тестируемая плата использует `hwmon7`:

```bash
armsom@armsom:~$ cat /sys/class/hwmon/hwmon7/name
armsom@armsom:~$ cat /sys/class/hwmon/hwmon7/pwm1
```

```text
pwmfan
0
```

`pwm1` представляет собой контрольное значение PWM от 0 до 255, а не значение числа оборотов в минуту. Значение 0 при низкой температуре является нормальным.

#### 12. 40 ПИН-код {#aim-io-12-40-pin}

Разъем AIM-IO 40 предоставляет мультиплексированные сигналы GPIO, I2C, SPI, UART и PWM. **Модель [булавочный стол](./armsom-aim7#aim-io-pin-definition) и конфликты ниже являются AIM7 примерами**; используйте документацию модуля AIM5, чтобы подтвердить его сопоставление GPIO. Доступные функции зависят от дерева устройств и других подключенных периферийных устройств.

| Включенная функция | Физические контакты заголовка, которых следует избегать |
| --- | --- |
| I2C4 (RTC, CAM1 и некоторые сенсорные контроллеры дисплея) | 3, 5 |
| САМ0 I2C2 | 27, 28 |
| Сброс OV13850, PWDN и часы | 11, 15, 31, 33, 36 |
| Конфигурация дисплея MIPI DSI выше. | 7, 32 |

Не меняйте контакты, используемые камерой или RTC, на выходы GPIO. Перед использованием проверьте текущее право собственности:

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/gpio
armsom@armsom:~$ sudo cat /sys/kernel/debug/pinctrl/pinctrl-rockchip-pinctrl/pinmux-pins
```

См. [GPIO Использование](<../Interface Usage/2_gpio.md>), [UART Использование](<../Interface Usage/5_uart.md>), [SPI Использование](<../Interface Usage/7_spi.md>)и [PWM Использование](<../Interface Usage/6_pwm.md>), выбирая сигналы из определения контактов вашего модуля. Выключите питание перед подключением периферийных устройств и проверьте соответствие напряжения сигнала определению и схеме несущего контакта.


<span id="doc-section-5" className="armsom-section-anchor" />

## Сертификаты продукции {#product-certifications}

### CE/FCC/РоХС {#ce--fcc--rohs}

<span id="doc-section-6" className="armsom-section-anchor" />

## Заявление о поставках {#supply-statement}

ArmSoM-AIM5 будут оставаться в производстве как минимум до августа 2034.


## Приобретение образцов  {#purchase-samples}

CrowdSupply: [https://www.crowdsupply.com/armsom/rk3588-ai-module5](https://www.crowdsupply.com/armsom/rk3588-ai-module7)

ArmSoM интернет-магазин: [https://www.armsom.org/product-page/aim5](https://www.armsom.org/product-page/aim7)
 
ArmSoM Интернет-магазин Алиэкспресс: [https://www.aliexpress.com/item/3256805434864544.html](https://www.aliexpress.com/item/3256805434864544.html) 

ArmSoM Магазин Таобао: [https://item.taobao.com/item.htm?id=714794342755](https://item.taobao.com/item.htm?id=714794342755)

OEM и ODM, пожалуйста, свяжитесь с: sales@armsom.org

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
