---
title: "ArmSoM Sige7S | RK3588S Документация по одноплатному компьютеру"
description: "ArmSoM-Sige7s оснащен Rockchip RK3588s, флагманским восьмиядерным 64-битным процессором нового поколения. Он имеет богатый набор аппаратных интерфейсов, охватывающих коммуникационные шины, обычно используемые во встраиваемых системах, такие как I2C, SPI, UART и CAN. Для мультимедиа порт micro HDMI поддерживает вывод видео до 8K со скоростью 60fps. Его восьмиядерный процессор с тактовой частотой до 2.4GHz отвечает ежедневным требованиям многозадачности для таких приложений, как серверы и шлюзы. Интегрированный NPU обеспечивает 6 TOPS вычислительной мощности, значительно повышая производительность различных алгоритмов модели."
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

<ProductIntro model="sige7s" title="Введение продукта: Sige7s" />

Восьмиядерный процессор Rockchip RK3588S · 6 TOPS NPU · До 32 ГБ оперативной памяти

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Обзор {#overview}

ArmSoM-Sige7s оснащен новейшим флагманским Rockchip RK3588s восьмиъядерным 64-битным процессором с максимальной частотой 2.4GHz, NPU 6 TOPS и оперативной памятью до 32GB. 

![ArmSoM-sige7s](/img/sige/sige7s-bananer.png)

<div className="armsom-image-caption">ArmSoM-sige7s</div>


Sige7s применяется для различных приложений, таких как ПК ARM, периферийные вычисления, облачные серверы, искусственный интеллект, облачные вычисления, виртуальная/дополненная реальность, блокчейн, интеллектуальные сетевые видеорегистраторы и многое другое.
 

SoC поддерживает декодирование видео до 8K и кодирование 8K@30fps H.264/H.265; фактические режимы зависят от системного программного обеспечения.

### Ключевой параметр {#key-parameter}

- **SoC**: Rockchip RK3588s
- **CPU**: 4x Cortex-A76 @ 2.4GHz + 4x Cortex-A55 @ 1.8GHz, 8нм
- **GPU**: ARM Mali-G610 MP4 
- **NPU**: До 6 TOPS (INT8), поддерживает смешанные вычисления INT4/INT8/INT16.
- **ВПУ/кодек**:
  - **Аппаратное декодирование**: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **Аппаратное кодирование**: 8K@30fps H.265 / H.264
- **RAM**: 2GB/4GB/8GB/16GB/32GB (макс. 32GB) 64бит LPDDR4/LPDDR4x
- **Хранение**: модуль 16GB/32GB/64GB/128GB eMMC, встроенный 16MB SPI вспышка; увидеть [64GB eMMC руководство по модулю](./armsom-emmc-module) информацию по установке и покупке.
- **WIFI/BT**: IEEE 802.11a/b/g/n/ac/ax WIFI6 и BT5 
- **Рабочее напряжение**: Широкий входное напряжение, от 5V до 23V (допуск ±5%)
- **Рабочая температура**: 0°C ~ 80°C  
- **OS**: 
  - **Официальный**: Debian 12, Ubuntu 22.04
  - **3-я вечеринка**: Armbian, Arch Linux, openSUSE
- **PCB**: 12-слой
- **Вес**: 46.6g
- **Размер**: 92mm × 62mm x 14.6mm

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Аппаратное обеспечение {#hardware}

### Аппаратный интерфейс {#hardware-interface}

![ArmSoM-Sige7s front & back](/img/sige/armsom-sige7s-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige7s спереди &amp; сзади</div>

 
### Спецификация оборудования {#hardware-spec}
<details>
    <summary>
        Sige7s Технические характеристики оборудования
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
            <th><li>Rockchip RK3588s</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588s Четырехъядерный процессор Cortex-A76 @ 2.4GHz + Четырехъядерный процессор Cortex-A55 @ 1.8GHz, 8нм техпроцесс</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>GPU Mali-G610 MP4 (кэш L2: 4x256KB)</li><li>Поддерживает OpenGL ES3.2 / OpenCL2.2 / Vulkan1.1</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS @ INT8 (3 ядра NPU)</li><li>Поддерживает смешанные операции INT4/INT8/INT16.</li><li>Поддерживает платформы глубокого обучения: TensorFlow, MXNet, PyTorch, Caffe, Tflite, Onnx NN, Android NN и т. д.</li></th>
        </tr>
         <tr>
            <th>ВПУ/кодек</th>
            <th><li>Аппаратное декодирование: 8K @ 60fps H.265 / VP9 / AVS2, 8K @ 30fps H.264 AVC/MVC, 4K @ 60fps AV1, 1080P @ 60fps MPEG-2/-1 / VC-1 / VP8</li><li>Аппаратное кодирование: 8K @ 30fps H.265 / H.264</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>Встроенный интернет-провайдер 48MP с HDR и 3DNR</li></th>
        </tr>
        <tr>
            <th>RAM</th>
            <th><li>2GB / 4GB / 8GB / 16GB / 32GB (Максимальная конфигурация до 32GB) 64-бит LPDDR4 / LPDDR4x</li></th>
        </tr>
        <tr>
            <th>Вспышка</th>
            <th><li>16GB / 32GB / 64GB / 128GB eMMC</li><li>Поддержка расширения карты MicroSD</li></th>
        </tr>
        <tr>
            <th>сеть</th>
            <th><li>Wi-Fi 6 + BT5.0 (AIC8800)</li><li>Порт Gigabit Ethernet с функцией PoE (требуется дополнительный модуль PoE)</li></th>
        </tr>
        <tr>
            <th>Видеовыход</th>
            <th><li>1x DP1.4 (2-полоса), поддерживает до 4K @ 60fps</li><li>1x HDMI 2.1, поддерживает до 8K @ 60fps</li><li>1x DSI (2-Lane), поддерживает максимальное разрешение экрана 1280×800</li></th>
        </tr>
        <tr>
            <th>Видео вход</th>
            <th><li>1 × MIPI CSI-2 (2 lanes) · IMX219 · 3280×2464 @ 15 fps</li></th>
        </tr>
        <tr>
            <th>Аудио</th>
            <th><li>1x HDMI аудиовыход</li><li>1x Аудиовыход HP-OUT (наушники)</li><li>1x USB Type-C 3.0 (DP1.4) аудиовыход</li></th>
        </tr>
        <tr>
            <th>USB Интерфейсы</th>
            <th><li>2x USB 3.0 (поддерживает USB 3.1 Gen1) со скоростью передачи данных до 5Gbps</li><li>2x USB 2.0, поддержка высокоскоростного (480Mbps), полноскоростного (12Mbps) и низкоскоростного (1.5Mbps) режимов.</li></th>
        </tr>
        <tr>
            <th>40-ПИН-код</th>
            <th><li>Полностью совместим с разъемом Raspberry Pi 40, что позволяет подключать широкий спектр аксессуаров и периферийных устройств.</li><li>Поддерживает UART / SPI / I2C / I2S / PWM / АЦП / 5V Питание / 3.3V Питание</li></th>
        </tr>
        <tr>
            <th>Другие</th>
            <th><li>1x Входной разъем батареи для питания маломощного чипа RTC (LK8563S)</li><li>2x Светодиодные индикаторы состояния (зеленый светодиод загорается при нормальной работе системы)</li></th>
        </tr>
        <tr>
            <th>Источник питания</th>
            <th><li>Широкий диапазон входного напряжения: 5V – 23V</li></th>
        </tr>
        <tr>
            <th>Кнопки</th>
            <th><li>1x Кнопка PWRON (поддерживает функцию сна/пробуждения)</li><li>1x Кнопка Maskrom (поддерживает вход в режим прошивки Maskrom)</li></th>
        </tr>
        <tr>
            <th>Поддержка ОС</th>
            <th><li>Официальная поддержка: Debian 12, Ubuntu 22.04</li><li>Сторонняя поддержка: Armbian</li></th>
        </tr>
        <tr>
            <th>Размеры</th>
            <th><li>85 mm × 56 mm × 17 mm</li></th>
        </tr>
        <tr>
            <th>Рабочая температура</th>
            <th><li>0°C ~ 80°C</li></th>
        </tr>
    </tbody>
</table>
</details>

### RK3588s Блок-схема {#rk3588s-block-diagram}

<details>
    <summary>
        RK3588s Блок-схема
    </summary>
    <img
  src="/img/sige/rk3588s.png"
  alt="rk3588s block diagram"
  className="session-details-live-video"/>
</details>

### Определения контактов оборудования {#hardware-pin-definitions}

<details id="board-40pin">
    <summary>
        40-PIN-заголовок
    </summary>
   


![ArmSoM SIGE7S 40Pin](/img/board-pinouts/sige7s-40pin.svg)

[Открыть полноразмерную распиновку](/img/board-pinouts/sige7s-40pin.svg)

Сверено по схеме V1.0. Числа на схеме — это физические контакты. NC означает «не подключено»; DNP означает «не заселен». Альтернативные функции требуют соответствующей конфигурации системы; устаревшие числа GPIO не являются смещениями строк Linux gpiochip. Контакт 7 равен GPIO1_B7; PWM3_IR_M3 находится на контактах 12, GPIO1_A7.

Примеры устройств-узлов из предыдущей таблицы: `/dev/i2c1`, `/dev/i2c6`, `/dev/ttyS2`. Имена зависят от ОС и дерева устройств и не являются определениями контактов.

<div className='gpio_style'>

| номер GPIO (старый) | Функция | Физический контакт | Физический контакт | Функция | номер GPIO (старый) |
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


#### Альтернативные функции и ограничения использования {#alternate-functions-and-usage-limits}

Схема и таблица включают общие параметры UART, SPI, I2C, I2S, PWM, CAN, PDM, SPDIF и JTAG из символов SoC на листах схем 2 и 10, сопоставленных с физическими выводами через лист. 23. **Это настраиваемые возможности SoC, а не утверждение, что на этой плате включен или протестирован каждый режим.** Функции, использующие общий вывод, не могут работать одновременно. Выделенный дисплей, камера, PCIe, GMAC и режимы управления питанием выходят за рамки этой схемы общего интерфейса.

| Группа сигналов | Физические контакты, выставленные на заголовке | Ограничение |
| --- | --- | --- |
| SPI4_M2 | 16: МОСИ; 18: МИСО | CLK и CS0 здесь не представлены; это не полный интерфейс SPI4 |
| SPI3_M2 | 5: CS0; 3: CS1 | Чип выбирает только, а не полную шину SPI3 |
| SPI1_M1 | 40: CS1 | Только один сигнал выбора чипа |
| I2C8_M4 | 40: ПДД | SCL здесь не раскрывается |
| UART9_M1 | 11: РТСН; 13: ЦТСН | Только управление потоком; TX/RX здесь не отображаются |
| UART7_M1 | 40: ЦТСН | Один сигнал управления потоком; отличается от UART7_M2 на контактах 24/26 |
| UART2_M2 | 32: Техас | RX здесь не отображается; отличается от UART2_M0 на контактах 8/10 |

Контакты 3/5 проходят через U34, контакты 32/40 через U35, а контакты 8/10 через U36 (RS0102YH8), перемещаясь между 1.8V и 3.3V. Прежде чем выбирать другие режимы на этих контактах, проверьте направление, скорость, требования к нагрузке и подтягиванию трансляторов. Также проверьте настройки дерева устройств и общие встроенные функции. Настройте I2S/PDM с необходимыми полными группами сигналов синхронизации и данных.

</details>

<details>
    <summary>
        MIPI CSI
    </summary>
    
0.5mm Разъем FPC (J10)

| PIN | Имя |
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
        MIPI ДСИ
    </summary>

0.5mm Разъем FPC (J11)

| PIN | Имя |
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

Разъем 0.8mm (J18)

|Пин-код        | Назначение  | Описание|
 :--------: | :---------: | :--------: | 
|1          | +         | Положительный полюс      |
|2          | -         | Отрицательный полюс    |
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
            <h2>ядро Sige7s</h2>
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
            <h2>Sige7s убут</h2>
            <p>ArmSoM/u-загрузка</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-sige7s.dts" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige7s основной Linux</h2>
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

### Ссылка на облачный диск {#cloud-drive-link}
`Google Drive links in general`, включая материалы программного обеспечения и аппаратные материалы
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Ссылка на Google Диск</span>
</a>

<span id="flash-images" className="armsom-section-anchor" />

### Официальное зеркало {#official-mirror}

ArmSoM предоставляет следующие официальные образы системы. Выберите соответствующую папку продукта и версию образа на общем диске. [Как прошить изображение](#2-choose-burning-method)📤

#### Скачать {#download}

Следующие системы были протестированы и проверены официальным лицом ArmSoM:

| Логотип | Описание | Скачать |
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 для Sige7s:** <br/>Debian 12 (Книжный червь) образы системы. Откройте соответствующую папку продукта на общем диске; Там перечислены доступные версии и варианты для настольных компьютеров. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS для Sige7s:** <br/>Ubuntu 22.04 Образы системы LTS (Jammy Jellyfish). Выберите подходящее изображение в папке продукта на общем диске. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Сторонняя система {#third-party-system}

| логотип  | Описание  | Скачать|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian для Sige7s:** <br/> Armbian — это вычислительная среда сборки, которая позволяет пользователям создавать готовые к использованию образы с работающим ядром на основе переменных конфигураций пользовательского пространства различных одноплатных компьютеров. Он предоставляет множество готовых образов для некоторых поддерживаемых одноплатных компьютеров, обычно на основе Debian или Ubuntu. | [скачать прошивку для армбиана](https://armbian.com/boards?vendor=armsom)     |

### Аппаратные ресурсы {#hardware-resources}

Получите схемы Sige7s, DXF и другие файлы оборудования. `Cloud drive path: ArmSoM-Sige7s → hardware Files`

:::tip
 История изменения версий
V1.1 
* VOL_IC: U27/U7/U6301 замените штифт детали;
* USB: U15 с TypeC1 изменить на TypeC0; CN31 от USB3. 0 измените на USB2. 0;
* 40PIN: добавьте UART Защита; J 2&CN2&CN32 измените на WF0. 8;
* CAM:DEL R6352, CSI _1 I2C3 изменить на I2C4;
* Модуль WIFI: замена AP6275S на AP6275P;

:::

<span id="doc-section-5" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Руководство пользователя {#user-manual}

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="getting-started" className="armsom-section-anchor" />

### 1. Начало работы {#1-preparation-for-getting-started}

Если на плате уже установлена загрузочная система, подготовьте питание и выберите способ доступа. Для установки новой системы выберите eMMC или microSD и скачайте образ для своей модели.

#### Инструменты готовы {#tools-ready}

| Задача | Что потребуется |
| --- | --- |
| Запись на eMMC | Установленный модуль eMMC, компьютер и кабель передачи данных USB-A с двумя штекерами. Подключите компьютер к верхнему синему порту USB 3.0 (дальше от печатной платы), а питание подайте отдельно через USB-C. Для замыкания контактов прошивки подготовьте перемычку или один провод Dupont. |
| Загрузка с microSD | Компьютер, картридер и карта microSD (TF) объёмом от 8 ГБ, класса 10 или выше. |
| Локальный рабочий стол | Монитор HDMI или DisplayPort с подходящим кабелем или переходником HDMI либо Mini DisplayPort, USB-клавиатура и мышь. |
| Удалённый доступ по SSH | При первой настройке задайте имя хоста и учётную запись, настройте сеть и включите SSH. Для проводной сети понадобится кабель Ethernet. |

**Карты SanDisk, проверенные ArmSoM**

8 ГБ класса 10, 32 ГБ для разработки, 32 ГБ для видеорегистраторов и камер наблюдения при длительной работе, а также 128 ГБ microSDXC класса 10 (48 МБ/с).

**Дополнительные устройства**

- Можно подключить камеру IMX219, 7-дюймовый DSI-дисплей Waveshare (800 × 480) или проводную гарнитуру с микрофоном и штекером 3,5 мм.

#### Источник питания {#power-supply}

В таблице ниже показаны характеристики мощности, необходимые для питания ArmSoM–Sige7s. Можно использовать любой качественный блок питания, обеспечивающий правильный режим питания.

| Модель | Рекомендуемый источник питания (напряжение/ток)  | Режим питания
| ---- | :---: | --- |
| Sige7s | 5V/3A |  USB Тип-C |


Подключите питание к порту с надписью «POWER IN» и убедитесь, что используете правильный порт!

#### Аккаунт необходим для входа {#account-needed-to-log-in}
| Имя пользователя | Пароль
| :----: | :----: |
| root | root | 
| armsom | armsom | 

#### Аксессуары {#accessories}

<div class="cards cards--two-column">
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

<a href="./armsom-emmc-module" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/emmc-module.webp')} alt="64GB eMMC" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>64GB eMMC</h2>
        <p>Съёмный модуль eMMC на 64 ГБ для Sige7S.</p>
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
        <p>Подключение и настройка дисплея DSI с разрешением 800 × 480.</p>
    </div>
</div>
</a>
</div>

### 2. Способы записи образа {#2-choose-burning-method}

<FlashOptions model="sige7s" />
ArmSoM-sige7s поддерживает загрузку с eMMC или SD-карты. Ниже мы рассмотрим два способа прошивки прошивки на eMMC или SD-карту, а также как стереть SPI Flash.

<span id="emmc-flashing" className="armsom-section-anchor" />

<span id="flash-emmc" className="armsom-section-anchor" />

#### 2.1 Запись образа на eMMC через USB {#21-flash-the-firmware-to-the-emmc}
- Для входа в режим Maskrom замкните контакты Maskrom и GND перемычкой или проводом Dupont с двумя гнездовыми разъёмами. Для режима Loader так же замкните Recovery и GND.
- Кабелем передачи данных USB-A — USB-A соедините компьютер с **верхним из двух синих разъёмов USB 3.0** (тем, который дальше от платы). Подключите питание к разъёму USB-C с маркировкой POWER IN.

<div className="sige7s-flash-figure">

[![Подключение Sige7S для прошивки. Верхний порт USB 3.0 подключён к компьютеру, питание подаётся через USB-C. Контакты перемычки слева направо: Loader (Recovery), GND и Maskrom.](/img/sige/sige7s-flashing.webp)](/img/sige/sige7s-flashing.webp)

</div>

                                                                                        
1. После подключения всего, как описано выше, давайте сначала установим драйвер USB. Откройте RK Driver Assistant и выполните шаги ①②③:           

<div className="sige7s-flash-figure">

![armsom-sige7s-usb-driver](/img/general-tutorial/armsom-sige7s-usb-driver_en.png)

<div className="armsom-image-caption">Armsom-sige7s-USB-драйвер</div>

</div>


2. После установки драйвера откройте инструмент для прошивки RKDevTool и проверьте, какой режим распознан в ④. Если отображается режим Maskrom или режим загрузчика, вы можете нажать ①, чтобы выбрать прошивку, затем нажать ②, чтобы обновить, и продолжать, пока информационная панель справа не покажет, что обновление прошивки завершено.                                  

<div className="sige7s-flash-figure">

![armsom-sige7s-rkdevtool](/img/general-tutorial/armsom-sige7s-rkdevtool_en.png)

<div className="armsom-image-caption">Armom-sige7s-rkdevtool</div>

</div>


3. Если в месте, отмеченном ④ выше, отображается «Обнаружено устройство ADB», и вы хотите переключиться в режим мигания, нажимайте переключатель ③ на рисунке, пока не появится сообщение «Переключение на Rockusb выполнено успешно». Подождите немного, и вы увидите ④ на дисплее как режим Maskrom или режим загрузчика. На этом этапе вы можете вернуться ко второму шагу, чтобы обновить прошивку.             

<div className="sige7s-flash-figure">

![armsom-sige7s-returnmode](/img/general-tutorial/armsom-sige7s-returnmode_en.png)

<div className="armsom-image-caption">Armsom-sige7s-returnmode</div>

</div>


<span id="flash-sd" className="armsom-section-anchor" />

#### 2.2 Запись образа на microSD с помощью кардридера {#22-flash-the-firmware-to-the-sd-card}
- Вставьте SD-карту в устройство чтения SD-карт, подключите ее к компьютеру, затем дважды щелкните, чтобы запустить SD_Firmware_Tool.exe, и выполните шаги ①②③:                                             

<div className="sige7s-flash-figure">

![armsom-sige7s-sdflash](/img/general-tutorial/armsom-sige7s-sdflash_en.png)

<div className="armsom-image-caption">Armsom-sige7s-sdflash</div>

</div>


<span id="flash-erase" className="armsom-section-anchor" />

#### 2.3 Очистка SPI-флеш-памяти {#23-erase-spi-flash}
- Иногда вы можете столкнуться со сбоями или аномалиями обновления прошивки, а также с остатками загрузочных данных в eMMC или SPI Nor Flash, которые мешают запуску новой системы. В таких случаях мы можем попробовать сначала стереть данные Flash, чтобы перевести устройство в режим Maskrom, а затем перезагрузить прошивку. Вы можете сделать это следующим образом:                                         

1. ① Откройте инструмент записи RKDevTool, ② выберите «Дополнительные функции», ③ выберите прошивку MiniLoaderAll.bin, ④ нажмите «Загрузить» и дождитесь завершения.

<div className="sige7s-flash-figure">

![armsom-sige7s-loadbin](/img/general-tutorial/armsom-sige7s-loadbin_en.png)

<div className="armsom-image-caption">Armsom-sige7s-loadbin</div>

</div>


2. ⑤ Выберите устройство хранения данных как SPINOR, ⑥ нажмите «Переключить хранилище», ⑦ нажмите «Стереть все» и подождите, пока удаление не завершится.         

<div className="sige7s-flash-figure">

![armsom-sige7s-eraseflash](/img/general-tutorial/armsom-sige7s-eraseflash_en.png)

<div className="armsom-image-caption">Armsom-sige7s-eraseflash</div>

</div>



## Проверка интерфейсов и производительности {#interface-performance-tests}

### 3. Использование интерфейса {#3-interface-usage}

Если вы впервые используете продукт ArmSoM-Sige7s, сначала ознакомьтесь с аппаратными интерфейсами продукта, чтобы лучше понять последующее содержание.

| Аппаратные интерфейсы  | [Sige7s](./armsom-sige7s#hardware-interface) |
| --------------- | ----- | 

<span id="debug-uart" className="armsom-section-anchor" />

#### 3.1 Отладка последовательного порта {#31-debugging-the-serial-port}

Подключите последовательный кабель USB-TTL к контактному разъему 40 на плате, как показано:

![armsom-sige7s-debug](/img/sige/armsom-sige7s-debug.jpg)

<div className="armsom-image-caption">Armsom-sige7s-отладка</div>


| Sige7s   | Подключение | Модуль последовательного порта |
| -------- | ----- | ------ |
| **GND(Вывод 6)** | ---> | GND |
| **Передача (контакт 8)**  | ---> | RX |
| **RX (контакт 10)** | ---> | TX |

:::tip

Параметры последовательной связи
 - Скорость порта: 1500000
 - Биты данных: 8
 - Позиция остановки: 1
 - Биты контрольной суммы: нет
 - Управление потоком: нет

:::

#### 3.2 Порт Ethernet {#32-ethernet-port}

1. Сначала подключите один конец кабеля Ethernet к порту Ethernet ArmSoM–Sige7s, а другой конец подключите к маршрутизатору, убедившись, что сеть работает правильно.
2. После запуска системы она автоматически назначит IP-адрес карте Ethernet через DHCP, никакой другой настройки не требуется.
3. Команда для проверки IP-адреса в системе Linux ArmSoM-Sige7s показана ниже, где enP4p65s0 — имя устройства карты Ethernet.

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
Есть три способа проверить IP-адрес после запуска ArmSoM-Sige7s:

- Подключите монитор HDMI или DP, войдите в систему и введите в терминале команду 'ip a' для проверки IP-адреса.
- Подключитесь к [отладка последовательного порта](#31-debugging-the-serial-port) и введите в терминале команду 'ip a', чтобы проверить IP-адрес
- Если у вас нет последовательного порта отладки или монитора HDMI, вы все равно можете проверить IP-адрес сетевого порта ArmSoM-Sige7s через интерфейс управления маршрутизатора. Однако многие люди часто не видят IP-адрес ArmSoM-Sige7s таким образом. Если вы этого не видите, метод отладки следующий:
    - Сначала проверьте, нормально ли запустилась система Linux. Если зеленый свет на ArmSoM-Sige7s горит постоянно, это обычно означает, что запуск начался правильно. Если горит только красный индикатор, это означает, что система запустилась неправильно. 
    - Проверьте, правильно ли подключен сетевой кабель, или попробуйте другой кабель.
    - Попробуйте другой роутер. Проблемы с маршрутизатором довольно распространены: например, маршрутизатор не назначает IP-адрес должным образом или даже если он назначил IP-адрес, вы можете не увидеть его в маршрутизаторе.
    - Если у вас нет другого маршрутизатора, вам придется подключить дисплей HDMI или использовать последовательный порт отладки для проверки IP-адреса.

:::tip

Еще следует отметить, что ArmSoM-Sige7s автоматически назначает IP-адреса через DHCP, поэтому никакой настройки не требуется.

:::


4. Используйте инструмент ping, чтобы проверить, подключена ли сеть.

Команда для проверки сетевого подключения выглядит следующим образом: команду ping можно прервать с помощью сочетания клавиш Ctrl+C.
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

Только обычным пользователям необходимо использовать sudo; пользователь root этого не делает.

:::

#### 3.3 WИФИ {#33-wifi}

ArmSoM-Sige7s — это встроенный модуль Wi-Fi и антенна, нет необходимости во внешнем сетевом устройстве или внешней антенне.

**Изображение версии сервера подключается к Wi-Fi с помощью команды**

1. Сначала войдите в систему Linux; Есть три способа сделать это:
 - Если ArmSoM-Sige7s подключено к сетевому кабелю, вы можете использовать SSH для удаленного входа в систему Linux.
 - Если ArmSoM-Sige7s подключен к последовательному порту отладки, вы можете использовать последовательный терминал для входа в систему Linux.
 - Если ArmSoM-Sige7s подключен к монитору HDMI, вы можете войти в систему Linux через терминал, отображаемый на HDMI.

2. Используйте команду nmcli dev wifi для сканирования близлежащих точек доступа Wi-Fi.

```bash
# 1. Open the WIFI
armsom@armsom:~$ sudo nmcli r wifi on
# 2. Scan WIFI
armsom@armsom:~$ sudo nmcli dev wifi
# 3. Connect to WIFI network
armsom@armsom:~$ sudo nmcli dev wifi connect "wifi_name" password "wifi_password"
```

![wifi-nmcli-scan](/img/general-tutorial/sige6-wifi.png)

<div className="armsom-image-caption">Wi-Fi-Nmcli-сканирование</div>


3. Используйте команду nmcli для подключения к отсканированному Wi-Fi.

 - Измените wifi_name на имя точки доступа Wi-Fi, к которой вы хотите подключиться.
 - Замените wifi_passwd на пароль точки доступа Wi-Fi, к которой вы хотите подключиться.

```bash
armsom@armsom:~$ sudo nmcli dev wifi connect "wifi_name" password "wifi_password"
Device 'wlan0' successfully activated with '31dbde81-1528-4d2b-839b-422cf88cb7d4'.
```

4. IP-адрес Wi-Fi можно проверить командой 'ip addr show wlan0'.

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

5. Вы можете использовать команду ping для проверки подключения к сети Wi-Fi и остановить ее, нажав Ctrl+C.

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

6. Если после использования Wi-Fi вы хотите отключиться, вы можете запустить следующую команду, где wifi_name — имя Wi-Fi, к которому вы подключены.
```bash
armsom@armsom:~$ sudo nmcli con down "wifi_name"
Connection 'wifi_name' successfully deactivated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/3)
```


**Образ серверной редакции подключается через графический интерфейс WIFI.**

1. Есть три способа войти в систему Linux.
- Если плата разработки подключена к сетевому кабелю, вы можете войти в систему Linux удаленно через SSH. 
- Если к плате разработки подключен последовательный порт отладки, вы можете использовать последовательный терминал для входа в систему Linux (пожалуйста, используйте MobaXterm для последовательного программного обеспечения, minicom не может отображать графический интерфейс). 
- Если плата разработки подключена к монитору HDMI, вы можете войти в систему Linux через терминал, отображаемый на HDMI.

2. Введите команду «nmtui» в командной строке, чтобы открыть интерфейс подключения Wi-Fi.

![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

<div className="armsom-image-caption">Wi-Fi-NMCLI</div>


```bash
armsom@armsom:~$ sudo nmtui
```

3. Выберите «Активировать соединение» и нажмите Enter.

![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

<div className="armsom-image-caption">Wi-Fi-nmcli-подключение</div>


4. Выберите точку доступа Wi-Fi, к которой хотите подключиться, и введите пароль. После подключения перед именем Wi-Fi появится символ «*».

![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

<div className="armsom-image-caption">Wi-Fi-nmcli-успех</div>


5. IP-адрес Wi-Fi можно проверить командой 'ip addr show wlan0'.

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

6. Вы можете использовать команду ping для проверки подключения к сети Wi-Fi и остановить ее, нажав Ctrl+C.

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

**Методы тестирования образа десктопной версии**

1. Нажмите значок настройки сети в правом верхнем углу рабочего стола. [Доступная сеть]. При тестировании Wi-Fi не подключайте кабель Ethernet.
2. После подключения к Wi-Fi вы можете открыть браузер и проверить, есть ли у вас доступ к Интернету.

![wifi-desktop-sig7s](/img/general-tutorial/wifi-desktop-sig7s.jpg)

<div className="armsom-image-caption">Wi-Fi-рабочий стол-sig7s</div>


**Настройки сети**
<div class="cards">
<a href="./getting-start/startup/#43-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>Способ входа</h2>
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


#### 3.4 БТ {#34-bt}
1. Прежде чем использовать функцию Bluetooth, давайте сначала проверим, существует ли узел устройства Bluetooth, чтобы убедиться, что Bluetooth инициализируется правильно.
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

2. Далее вы можете использовать bluetoothctl для подключения Bluetooth.

<details className="armsom-long-code"><summary>Развернуть полный код/команды и вывод (полный оригинал)</summary>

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

Убедитесь, что ваш телефон сопряжен с макетной платой в настройках Bluetooth:            
![sige7s-bt-pair](/img/general-tutorial/sige7s-bt-pair_en.png)

<div className="armsom-image-caption">sige7s-BT-пара</div>


После успешного подключения на телефоне отображается «Подключено»:         
![sige7s-bt-connect](/img/general-tutorial/sige7s-bt-connect_en.png)

<div className="armsom-image-caption">sige7s-bt-connect</div>


#### 3.5 HDMI&ДП {#35-hdmidp}
Существует два способа подключения Sige7s к монитору HDMI или DP:

| Встроенный интерфейс | HDMI выход | выход ДП |
| :-------: | :-----: | :------: |
| Разрешение  | 8Kp60 | 4Kp60 |

##### 1. Используйте кабель Micro HDMI для подключения выходного порта HDMI монитора Sige7s и монитора HDMI. {#1-use-a-micro-hdmi-cable-to-connect-the-hdmi-out-port-of-the-sige7s-and-the-hdmi-monitor}
- Используйте один кабель шины Micro HDMI–HDMI (требуется дополнительный двойной кабель HDMI).               
![sige7s-MicroHDMI-a](/img/general-tutorial/sige7s-MicroHDMI-a.jpg)

<div className="armsom-image-caption">sige7s-MicroHDMI-a</div>


- Используйте общедоступный кабель Micro от HDMI до HDMI (можно подключать напрямую к экранам HDMI)                              
![sige7s-MicroHDMI-b](/img/general-tutorial/sige7s-MicroHDMI-b.jpg)

<div className="armsom-image-caption">sige7s-MicroHDMI-b</div>


##### 2. Используйте кабель Mini DP для подключения выходного порта DP Sige7s к монитору HDMI или монитору DP: {#2-use-a-mini-dp-cable-to-connect-the-sige7ss-dp-out-port-and-the-hdmi-monitor-or-dp-monitor}
- Использование одного активного кабеля Mini DP с разъемом HDMI (можно подключить напрямую к экрану HDMI)                                                              
![sige7s-MiniDP-a](/img/general-tutorial/sige7s-MiniDP-a.jpg)

<div className="armsom-image-caption">sige7s-MiniDP-a</div>


- Используйте одну шину Mini DP — DP (требуется дополнительный двойной кабель DP)                                                                            
![sige7s-MiniDP-b](/img/general-tutorial/sige7s-MiniDP-b.jpg)

<div className="armsom-image-caption">sige7s-MiniDP-b</div>


##### 3. Если после запуска системы Linux монитор выводит изображение, это означает, что порты HDMI и DP работают нормально. {#3-after-starting-the-linux-system-if-the-monitor-outputs-images-it-means-hdmi-and-dp-ports-are-working-normally}

:::tip
- Многие ноутбуки имеют порты HDMI, но их порты HDMI обычно обеспечивают только функции вывода и не имеют функции HDMI IN, что означает, что они не могут отображать выходные данные HDMI других устройств на экране ноутбука.
- Если HDMI не отображается, сначала проверьте, является ли используемая вами версия настольной системы; если это серверная версия, виден только терминал
- Кабель Mini DP – HDMI должен быть активным и не может быть пассивным.

:::

#### 3.6 USB {#36-usb}

|  Модель  |Sige7s |
| ----- |  ----- | 
| USB   |  2x USB3.0, 2x USB2.0 |

:::info

Порты USB позволяют подключить концентратор USB для расширения количества портов USB.

:::

##### Подключите мышь или клавиатуру USB для тестирования. {#connect-a-usb-mouse-or-keyboard-for-testing}
1. Вставьте клавиатуру USB в порт USB на Sige7s.
2. Подключите Sige7s к монитору HDMI или DP.
3. Если мышь или клавиатура работают правильно, операционная система означает, что порт USB работает правильно (мышь можно использовать только в настольных системах).

##### Тестирование путем подключения USB устройств хранения данных {#testing-by-connecting-usb-storage-devices}
1. Сначала вставьте диск USB или внешний жесткий диск USB в порт USB ArmSoM-Sige7s.
2. Если вы видите выходные данные sdX, выполнив следующую команду, это означает, что диск USB успешно распознан.
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. Вы можете использовать команду mount для монтирования диска USB в /mnt, а затем просматривать файлы на диске USB.

```bash
armsom@armsom:~$ mkdir -p /test
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. После монтирования вы можете использовать команду df -h, чтобы проверить использование емкости диска USB и точки монтирования.

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /test
```

##### USB Камера {#sige7s-usb-camera}

1. Подключите USB-камеру с поддержкой UVC к порту USB Host на Sige7s.

2. Команда `v4l2-ctl --list-devices` покажет узел захвата USB-камеры. В этом примере используется `/dev/video40`.
```bash
v4l2-ctl --list-devices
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

#### 3.7 Слот для карты Micro SD {#37-micro-sd-card-slot}

Sige7s оснащен стандартным слотом для карт памяти microSD, который в основном используется в качестве загрузочного диска системы или для расширения места для хранения данных.

1. При использовании SD-карты в качестве загрузочного диска системы просто вставьте подготовленную загрузочную карту SD в слот для карты Micro SD перед включением питания, а затем включите питание. Sige7s будет отдавать приоритет загрузке с SD-карты.

2. При использовании SD-карты для расширения места для хранения вы можете выполнить следующие действия. Сначала проверьте журнал вставки SD-карты:
```bash
armsom@armsom:~$ [  293.228591] mmc_host mmc1: Bus speed (slot 0) = 148500000Hz (slot req 150000000Hz, actual 148500000HZ div = 0)
[  293.309039] dwmmc_rockchip fe2c0000.mmc: Successfully tuned phase to 155
[  293.309114] mmc1: new ultra high speed SDR104 SDHC card at address 0001
[  293.310505] mmcblk1: mmc1:0001 ASTC 7.44 GiB
[  293.326321]  mmcblk1: p1 p2
```
Из выходной информации видно, что система распознала вставленную SD-карту (mmcblk1, емкость 7.44 ГиБ, разделы p1 и p2), а затем мы подтверждаем информацию об устройстве SD-карты.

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
Вы можете видеть, что раздел файловой системы — /dev/mmcblk1p2. Далее подключаем нашу SD-карту следующим образом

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

#### 3.8 Аудио {#38-audio}

##### 1. Проверьте звуковую карту в системе. {#1-check-the-sound-card-in-the-system}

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
Среди перечисленной информации о звуковой карте, `card 2: rockchipes8316c` — это встроенный аудиокодек es8316, используемый для входа для наушников 3.5mm (микрофон) и выхода (воспроизведение звука).

##### 2. Включить аудиосервисы {#2-enable-audio-services}
Прежде чем тестировать запись и воспроизведение, мы сначала запускаем следующую команду для автоматизации настройки звука.
```bash
armsom@armsom:~$ sudo systemctl start es8316-audio-setup
```

##### 3. Запись звука {#3-record-audio}
Эта функция требует, чтобы наушники поддерживали функцию микрофона и записывали звук с помощью команды arecord.
```bash
armsom@armsom:~$ arecord -D hw:2,0 -f S16_LE -r 44100 -c 2 -d 5 /tmp/record.wav
Recording WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
```
##### 4. Воспроизвести аудио {#4-play-audio}
```bash
armsom@armsom:~$ aplay -D hw:2,0 /tmp/record.wav
Playing WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
```

#### 3.9 40 ПИН-код {#39-40-pin}

Компания Sige предлагает разъем 40-pin GPIO, совместимый с большинством датчиков, представленных на рынке.

##### проводка-армбиан метод {#wiring-armbian-method}

Загрузите код электромонтажа на плату разработки. [проводка-армбиан](https://github.com/ArmSoM/wiring-armbian)

- После загрузки кода WiringOP сначала скомпилируйте и установите его, затем выполните следующую команду:
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ ./build clean
armsom@armsom:~$ ./build
```

- После компиляции вывод команды test gpio readall выглядит следующим образом:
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

- Установите порт GPIO в качестве режима вывода, где третий параметр требует индекса WPI, соответствующего входному контакту.

```bash
armsom@armsom:~$ gpio mode 5 out
```

- Прочтите текущий статус уровня соответствующего контакта.
```bash
armsom@armsom:~$ gpio read 5
0
```

- Установите выход порта GPIO на высокий уровень. После настройки можно мультиметром измерить напряжение на выводах. Если это 3.3V, это означает, что настройка высокого уровня прошла успешно.

```bash
armsom@armsom:~$ gpio write 5 1
armsom@armsom:~$ gpio read 5
1
```

- Установите выход порта GPIO на низкий уровень. После настройки можно мультиметром измерить напряжение на выводах. Если это 0V, это означает, что низкий уровень был установлен успешно.
```bash
armsom@armsom:~$ gpio write 5 0
armsom@armsom:~$ gpio read 5
0
```                                 
- Остальные настройки контактов аналогичны; просто измените серийный номер wPi, чтобы он соответствовал серийному номеру контакта.

#### 3.10 RGB-светодиод {#310-rgb-led}

У Sige7s есть пользователь (зеленый свет) и индикатор питания (красный свет).

- Пользовательский индикатор По умолчанию он выключен и может управляться пользователем.

- Индикатор питания. По умолчанию его постоянно включенный режим означает, что система работает нормально.

Пользовательскими светильниками можно управлять с помощью команды

```bash
armsom@armsom:~$ echo 1 | sudo tee /sys/class/leds/led2-green-usr/brightness （Light up）
armsom@armsom:~$ echo 0 | sudo tee /sys/class/leds/led2-green-usr/brightness （Close）
armsom@armsom:~$ echo heartbeat | sudo tee /sys/class/leds/led2-green-usr/trigger （Heartbeat light）
```

#### 3.12 РТК {#312-rtc}

- В Sige7s встроен чип часов RTC. **LK8563** внутри доски. 

```bash
armsom@armsom:~$ dmesg | grep -w rtc
[    1.774649] rtc-hym8563 6-0051: rtc information is invalid
[    1.783043] rtc-hym8563 6-0051: registered as rtc0
[    1.784043] rtc-hym8563 6-0051: setting system clock to 2021-01-01T12:00:00 UTC (1609502400)
```

- Найдите rtc0, затем используйте следующую команду, чтобы установить системное время и синхронизировать его с rtc0.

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

- Выключите батарею RTC (отключите питание), подождите 10 минут или дольше, затем перезапустите Sige7s и проверьте время RTC.

```bash
# Because the RTC lost power and the data was lost, when I use the hwclock command to check the RTC clock, it goes back to the previous initial date.
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 03:50:21.479385+08:00
```

#### 3.13 MIPI-CSI {#313-mipi-csi}

| Разъём | Модуль камеры | Разрешение и частота кадров сенсора | Мост CIF |
| --- | --- | --- | --- |
| MIPI-CSI (J10) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#sige7s-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (кадрирование)<br/>640×480 @ 30 fps | `rkcif-mipi-lvds2` |
| MIPI-CSI (J10) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#sige7s-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (кадрирование)<br/>640×480 @ 30 fps | `rkcif-mipi-lvds2` |

:::caution Внимание

**Отключите питание перед подключением или отсоединением шлейфа.** Отключите `I2C8-M4`.

:::

![armsom-sige7s-mipi-csi](/img/lm/armsom-sige7s-mipi-csi.png)

**Включение камеры из командной строки (все системы)**

По умолчанию для J10 выбран адрес `0x10`. Чтобы использовать `0x1a`, добавьте `#` в начале первой строки `dtoverlay` и удалите его в начале второй.

```bash
sudo nano /boot/uEnv/uEnvarmsom-sige7s.txt
```

```ini
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
dtoverlay=/dtb/overlay/rk3588s-armsom-sige7s-camera-imx219-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588s-armsom-sige7s-armsom-camera-module2-imx219-j10-overlay.dtbo
```

**Графическое меню · только ArmSoM OS (адаптированная версия Debian 12)**

Выполните `sudo armsom-overlay` в терминале. Перемещайтесь клавишами ↑/↓ и нажимайте пробел (Space), чтобы снять отметку со старого модуля и выбрать новый для того же разъёма. Нажмите Esc, в окне **Review** выберите **OK** и нажмите Enter. См. [руководство по настройке оверлеев](/advanced-manual/overlay#menu-config).

После сохранения настроек любым из двух способов выполните `sudo reboot`. Если нужного оверлея нет, обновите ядро и файлы дерева устройств для своей платы.

**Как найти выход ISP**

Проверьте `/dev/media1` по имени CIF в таблице. Вместо `/dev/video11` укажите узел, полученный для `rkisp_mainpath`.

```bash
v4l2-ctl --list-devices
media-ctl -d /dev/media1 -p
media-ctl -d /dev/media1 -e rkisp_mainpath
sudo systemctl start rkaiq_3A.service
```

<details>
<summary>Установка утилит для камеры при необходимости</summary>

Если система не находит `gst-launch-1.0`, выполните следующие команды.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Фото и видео можно снимать в настольной и серверной версиях. Для предпросмотра нужен графический рабочий стол. Выход по `Ctrl+C`. [Приложения ArmSoM для работы с камерой](/advanced-manual/armsom-camera)

<span id="armsom-sige7s-is-compatible-with-the-following-two-imx219-cameras" className="armsom-section-anchor" />

##### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#sige7s-csi-imx219}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

При запуске камера работает в режиме 3280×2464 @ 15 fps. Для смены режима остановите захват со всех камер и выполните одну из команд ниже. При переключении служба 3A перезапускается.

| IMX219 | Debian 12 / Ubuntu 22.04 | Окно предпросмотра |
| --- | --- | --- |
| 3280×2464 @ 15 fps | `sudo armsom-camera-mode 3280x2464` | 820×616 |
| 1640×1232 @ 30 fps | `sudo armsom-camera-mode 1640x1232` | 820×616 |
| 1920×1080 @ 30 fps | `sudo armsom-camera-mode 1920x1080` | 960×540 |
| 640×480 @ 30 fps | `sudo armsom-camera-mode 640x480` | 640×480 |

Проверьте режим и видеоустройство командой `armsom-camera-mode --camera imx219 status`. Примеры приведены для режима по умолчанию. После переключения измените `width`, `height` и `framerate`.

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
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219.mp4
```

**Предпросмотр на рабочем столе (размер окна: 820×616)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videoscale ! video/x-raw,width=820,height=616 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Запись 1920×1080 при 30 fps (около 10 секунд)</summary>

```bash
sudo armsom-camera-mode 1920x1080
armsom-camera-mode --camera imx219 status
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
```

</details>

Остановите съёмку и выполните `sudo armsom-camera-mode --camera imx219 reset` или перезагрузите плату для возврата к 3280×2464 при 15 fps.

<details>
<summary>Смена режима в старых образах</summary>

Если нет `armsom-camera-mode`, обновите систему до образа RK3588S с этой утилитой. Команда `export GST_V4L2SRC_MAX_RESOLUTION=3840x2464` только увеличивает ограничение высоты кадра в текущем терминале.

</details>

![IMX219 · ISP](/img/lm/armsom-sige7s-isp.jpg)

#### 3.14 MIPI ДСИ {#314-mipi-dsi}

ArmSoM-Sige7s MIPI Интерфейс DSI, совместимый с WarShare (совместим с Raspberry Pi) 7-дюймовый экран, ссылка для покупки:           
https://item.taobao.com/item.htm?id=646210381978

##### 1. Подсоедините гибкий кабель, как показано на схеме ниже. {#1-connect-the-flex-cable-as-shown-in-the-diagram-below}
- #### разъем DSI {#dsi-connector}
  Используйте 15 каналов плоского гибкого кабеля (FFC) для подключения ① разъема FFC экрана и ② модулей SIGE7 MIPI DSI.
- #### GPIO контактные разъемы {#gpio-pin-headers}
  Используйте кабель питания GPIO для подключения экрана ③ к интерфейсу 5V и GND и ④ к контактам 5V и GND к контактам 40 и Sige7s, например контакту 4 и контакту 6 (если здесь используется контакт 6, контакт GND последовательного порта необходимо соединить с другими контактами GND).

![sige7s-display-7-hd](/img/general-tutorial/display-7-hd-sige7s.jpg)

<div className="armsom-image-caption">sige7s-display-7-hd</div>


##### 2. По умолчанию система отключает экран MIPI-DSI. Чтобы включить его, выполните следующие действия, чтобы включить наложение ЖК-дисплея. {#2-by-default-the-system-turns-off-the-mipi-dsi-screen-to-turn-it-on-follow-these-steps-to-enable-the-lcd-display-overlay}
```bash
armsom@armsom:~$ sudo vi /boot/uEnv/uEnvarmsom-sige7s.txt
#Find this part and just uncomment the line below to enable the overlay:
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7s-display-800x480-7hd-overlay.dtbo
armsom@armsom:~$ sudo reboot  #Save and restart after exiting
```
После активации наложения посмотрите, отображается ли ЖК-экран и переходит ли он на рабочий стол.

#### 3.15 ЦП/ГП/НПУ/DDR {#315-cpugpunpuddr}

Ниже приведены методы настройки ЦП, графического процессора, NPU DDR, фиксации частоты и режима производительности для ArmSoM-Sige7s.

##### Фиксированная частота {#fixed-frequency}
###### Фиксированная частота процессора {#cpu-fixed-frequency}
Процессоры ArmSoM–Sige7s состоят из процессоров 4 A55 + 4 A76, управляемых отдельно в группах 3. Узлы:


<details className="armsom-long-code"><summary>Развернуть полный код/команды и вывод (полный оригинал)</summary>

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

**<font color='red'>Примечание. Следующие операции следует выполнять от имени пользователя root.</font>**

###### Установите частоту вручную {#set-manual-frequency}
```bash
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq
600000   # Check current frequency
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed-frequency mode:userspace
armsom@armsom:~$ echo 1608000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set the frequency to 1,608,000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq    # Check if the setup was successful
1608000
```
Две другие группы ЦП настраиваются аналогично; просто управляйте соответствующим узлом.

###### Фиксированная частота графического процессора {#gpu-fixed-frequency}
###### Путь к узлу графического процессора {#gpu-node-path}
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
По умолчанию используется общий режим масштабирования частоты по требованию: simple_ondemand (для восстановления просто установите этот режим).

###### Установите частоту вручную {#set-manual-frequency-1}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq # Check current frequency
300000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/fb000000.gpu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq  # Check if it's set up successfully
600000000
```

###### Фиксированная частота NPU {#npu-fixed-frequency}
###### Путь к узлу NPU {#npu-node-path}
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
По умолчанию установлен режим частоты по требованию: rknpu_ondemand (для восстановления просто установите этот режим).

###### Установите частоту вручную {#set-manual-frequency-2}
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

###### Фиксированная частота DDR {#ddr-fixed-frequency}
###### Путь к узлу DDR {#ddr-node-path}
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
По умолчанию установлен режим частоты по требованию: dmc_ondemand (чтобы восстановить его, просто установите его в этот режим).

###### Установите частоту вручную {#set-manual-frequency-3}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq # Check current frequency
528000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/dmc/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1560000000 | sudo tee /sys/class/devfreq/dmc/userspace/set_freq > /dev/null  # Set the frequency to 1560000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq   # Check if the setup was successful
1560000000
```

##### Режим производительности {#performance-mode}
```bash
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/dmc/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null
```

<span id="doc-section-6" className="armsom-section-anchor" />

## Сертификат продукта {#product-certificate}

### CE/FCC/РоХС {#ce--fcc--rohs}

## Заявление о поставках {#supply-statement}

ArmSoM-Sige7s будут производиться как минимум до 2034 января.

## Приобретение образцов {#purchase-samples}
ArmSoM интернет-магазин: [https://www.armsom.org/product-page/sige7s](https://www.armsom.org/product-page/sige7s)
 
ArmSoM Интернет-магазин Алиэкспресс: [https://www.aliexpress.com/item/1005013466912805.html?gatewayAdapt=4itemAdapt](https://www.aliexpress.com/item/1005013466912805.html?gatewayAdapt=4itemAdapt)

ArmSoM Магазин Таобао: [https://item.taobao.com/item.htm?id=1094853240285](https://item.taobao.com/item.htm?id=1094853240285)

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

Без эффективных мер охлаждения температура поверхности основного чипа может превысить 60 градусов. При обращении с устройством избегайте прямого контакта с SoC и окружающими силовыми индукторами во избежание ожогов. Во время работы обеспечьте хорошую вентиляцию помещения, чтобы предотвратить локальное накопление тепла, которое может привести к перегреву. Кроме того, не размещайте устройство под прямыми солнечными лучами. Выберите подходящее решение для охлаждения стороннего производителя, соответствующее условиям эксплуатации.

:::
