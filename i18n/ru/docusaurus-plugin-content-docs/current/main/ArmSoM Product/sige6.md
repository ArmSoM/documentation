---
title: "ArmSoM Sige6 | Документация к одноплатному компьютеру Allwinner A733"
description: "ArmSoM-Sige6 оснащен восьмиъядерным процессором Allwinner A733 с высокопроизводительной архитектурой с двухъядерным процессором Arm Cortex-A76 и шестиядерным процессором Arm Cortex-A55. Созданный на основе 12нм техпроцесса с пиковой частотой 2.0GHz, он объединяет NPU 3 TOPS и графический процессор Imagination BXM-4-64 MC1, обеспечивая мощные возможности искусственного интеллекта и обработки мультимедиа."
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

<ProductIntro model="sige6" title="Введение продукта: Sige6" />

Восьмиядерный процессор Allwinner A733 · 3 TOPS NPU · Imagination BXM-4-64 MC1 GPU

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Введение {#introduction}

Модель **ArmSoM-Sige6** питается от **Оллвиннер А733** восьмиядерный процессор с высокопроизводительной архитектурой **двухъядерный Arm Cortex-A76** и **шестиядерный Arm Cortex-A55** (конфигурация big.LITTLE). Построен на **процесс 12нм** с пиковой частотой **2.0GHz**, он объединяет **3 TOPS НПУ** и **Графический процессор Imagination BXM-4-64 MC1** для предоставления надежных возможностей искусственного интеллекта и обработки мультимедиа. 

Он идеально подходит для ПК ARM, периферийных вычислений, облачных серверов, искусственного интеллекта, облачных вычислений, VR/AR, блокчейна и интеллектуальных приложений NVR.

![ArmSoM-sige6](/img/sige/sige6-bananer.jpg)

<div className="armsom-image-caption">ArmSoM-sige6</div>


### Ключевые характеристики {#key-specifications}

- **SoC**: Allwinner A733-HN3
- **CPU**: Двухъядерный процессор Cortex-A76 @ 2.0GHz + Шестиядерный процессор Cortex-A55 @ 1.8GHz (процесс 12нм)
- **GPU**: Воображение BXM-4-64 MC1; поддерживает OpenGL ES 3.2, Vulkan 1.3 и OpenCL 3.0
- **NPU**: 3 TOPS Двигатель ускорения AI.
- **ВПУ/кодек**:
  - **Аппаратное декодирование**: H.265/VP9/AVS2 до 4K@60fps, H.264 до 4K@30fps
  - **Аппаратное кодирование**: H.264/H.265 до 4K@30fps
- **RAM**: 2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 (поддерживается до 16GB)
- **Вспышка**: 32GB/64GB/128GB eMMC, резервная SPI вспышка (сборка зависит от купленного варианта)
- **WIFI/BT**: Встроенный Wi-Fi 6 + BT 5.4
- **Рабочее напряжение**: 5V (±5% допуска по напряжению)
- **Рабочая температура**: -25℃ ~ 115℃
- **Операционные системы**:
  - **Официальная поддержка**: Debian Linux, Android 13
  - **Сторонняя поддержка**: Armbian
- **PCB**: 8-слойная конструкция печатной платы со сквозными отверстиями
- **Вес**: 47.2g
- **Размеры**: 89mm x 56mm x 21.6mm

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Аппаратное обеспечение {#hardware}

### Аппаратный интерфейс {#hardware-interface}

![ArmSoM-Sige6 front & back](/img/sige/armsom-sige6-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige6 спереди &amp; сзади</div>


### Спецификация оборудования {#hardware-spec}
<details>
<summary>
Sige6 Технические характеристики оборудования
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
<th>SoC</th>
<th><li>Оллвиннер А733</li></th>
</tr>
<tr>
<th>CPU</th>
<th><li>Двухъядерный Cortex-A76 @ 2.0GHz + шестиядерный Cortex-A55 @ 1.8GHz; Процесс 12нм</li></th>
</tr>
<tr>
<th>GPU</th>
<th><li>Воображение BXM-4-64 MC1; Поддерживает OpenGL ES 3.2, Vulkan 1.3, OpenCL 3.0</li></th>
</tr>
<tr>
<th>NPU</th>
<th><li> 3 TOPS Механизм ускорения искусственного интеллекта</li></th>
</tr>
<tr>
<th>ВПУ/кодек</th>
<th><li>Аппаратное декодирование: H.265/VP9/AVS2 4K@60fps, H.264 4K@30fps</li><li>Аппаратное кодирование: H.264/H.265 4K@30fps</li></th>
</tr>
<tr >
<th>RAM</th>
<th><li>2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 (настраивается до 16GB)</li></th>
</tr>
<tr >
<th>Вспышка</th>
<th><li>32GB/64GB/128GB eMMC</li>SPI Flash: 64МБ, 128МБ, 256МБ (необязательно)<li>Поддержка расширения карты microSD</li><li>M.2 Разъём M-KEY: PCIe 3.0 NVMe SSD</li></th>
</tr>
<tr>
<th>PCIe</th> 
<th><li>1x M.2 Key M Slot (PCIe 3.0 2-линии), поддерживает расширение SSD: типы 2280/2260/2242/2230</li></th>
</tr>
<tr>
<th>сеть</th>
<th><li>1x Порт Gigabit Ethernet (поддерживает PoE; требуется внешний PoE HAT)</li><li>Wi-Fi 6, BT 5, разъем для внешней антенны</li></th>
</tr>
<tr>
<th>Видеовыход</th>
<th><li>1x HDMI 2.0 ВЫХОД, поддерживает 4K@60fps</li><li>1x 4-полоса MIPI DSI</li></th>
</tr>
<tr>
<th>Видео вход</th>
<th><li>1x 4-полоса и 1×2-полоса MIPI CSI, до 2.0Gbps на полосу</li></th>
</tr>
<tr>
<th>Аудио</th>
<th><li>1x Аудиовыход HP-OUT</li><li>1x Аудиоразъем</li></th>
</tr>
<tr>
<th>USB Порты</th>
<th><li>1x USB 3.1, скорость передачи данных до 5Gbps</li><li>1x USB Тип-C (OTG/Питание)</li><li>1x USB 2.0, поддерживает высокоскоростной (480Mbps), полноскоростной (12Mbps) и низкоскоростной (1.5Mbps) режимы.</li></th>
</tr>
<tr>
<th>40-PIN-заголовок</th>
<th><li>Поддерживает GPIO / UART / SPI / I2C / PWM / 5V Мощность / 3.3V Мощность</li></th>
</tr>
<tr>
<th>Другое</th>
<th><li>1x 3-контактный последовательный порт отладки</li><li>1x 5V Разъем для вентилятора</li><li>1x Входной разъем батареи (для питания маломощного чипа RTC, LK8563S)</li><li>2x светодиоды: зеленый светодиод мигает, когда система работает нормально; красный светодиод контролируется пользователем</li></th>
</tr>
<tr>
<th>Источник питания</th>
<th><li>Поддерживает вход питания 5V через USB Type-C.</li><li>Поддерживает питание PoE (требуется внешняя PoE HAT)</li><li>Поддерживает вход питания 5V через контакты GPIO (разъем контактов 40: контакты 2 и 4)</li></th>
</tr>
<tr>
<th>Кнопки</th>
<th><li>1x Кнопка PWRON (поддерживает выход из сна)</li><li>1x Кнопка сброса (поддерживает перезагрузку системы)</li><li>1x Кнопка загрузки (поддерживает вход в режим загрузки/прошивки)</li></th>
</tr>
<tr>
<th>Система</th>
<th><li>Официальная поддержка Allwinner: Android 12.0, Debian 11, Buildroot</li><li>Сторонняя поддержка: Armbian, Ubuntu 20.04, Ubuntu 22.04, Kylin OS</li></th>
</tr>
<tr>
<th>Размеры</th>
<th><li>89mm x 56mm x 21.6mm</li></th>
</tr>
<tr>
<th>Рабочая температура</th>
<th><li>-25°C ~ 115°C</li></th>
</tr>
</tbody>
</table>
</details>

<details>
   <summary>
    Сравнительная таблица основных одноплатных компьютеров (SBC) на базе SoC A733
    </summary>

| Категория | ArmSoM-Sige6 | Оранжевый Пи 4 Про | Радкса Куби А7А |
| :--- | :--- | :--- | :--- |
| **SoC** | Оллвиннер А733 | Оллвиннер А733 | Оллвиннер А733 |
| **Архитектура ЦП** | Двухъядерный Cortex-A76@2.0GHz + Шестигранный сердечник Cortex-A55@1.8GHz | Двухъядерный Cortex-A76@2.0GHz + Шестигранный сердечник Cortex-A55@1.8GHz | Двухъядерный Cortex-A76@2.0GHz + Шестигранный сердечник Cortex-A55@1.8GHz |
| **GPU / NPU** | БХМ-4-64 / 3 TOPS | БХМ-4-64 / 3 TOPS | БХМ-4-64 / 3 TOPS |
| **ОЗУ (LPDDR5)** | 2GB/4GB/6GB/8GB/12GB/16GB (до 16GB) | Поддерживается до 16GB | 2GB / 4GB / 6GB / 8GB / 12GB / 16GB |
| **Хранилище (eMMC)** | 16GB/32GB/64GB/128GB опционально | 16GB/32GB/64GB/128GB опционально | 16GB/32GB/64GB/128GB опционально |
| **Встроенная вспышка (SPI)** | 64МБ, 128МБ, 256МБ опционально | 128МБ (по умолчанию) / 256МБ опционально | 8MB SPI НО-вспышка |
| **Высокоскоростной М.2** | **1x M.2 Ключ M (PCIe 3.0 2-дорожки)** | **1x M.2 Ключ M (PCIe 3.0 2-дорожки)** | 1x M.2 Ключ M (PCIe 3.0 1-полоса) |
| **Ethernet** | 1x Гигабит (PoE поддерживается через внешний HAT) | 1x Гигабит (PoE поддерживается через внешний HAT) | 1x Гигабит (PoE поддерживается через внешний HAT) |
| **Беспроводная связь** | Wi-Fi 6, BT 5.0 (внешняя антенна) | Wi-Fi 6 + BT 5.4 (Внешняя антенна) | Wi-Fi 6, BT 5.4 (внешняя антенна) |
| **Видеовыход** | HDMI 2.0 (4K@60fps) | HDMI 2.0 (4K@60fps) | HDMI 2.0 (4K@60fps) |
| **MIPI ДСИ** | 1x 4-полоса MIPI DSI | 1x 4-полоса MIPI DSI | 1x 4-полоса MIPI DSI |
| **Камера (CSI)** | **1x 2-полоса + 1x 4-полоса MIPI CSI** | **1x 2-полоса + 1x 4-полоса MIPI CSI** | 1x 4-полоса или 2x 2-полоса MIPI CSI |
| **USB Интерфейсы** | 1x USB 3.1, 1x USB 2.0, 1x OTG типа C | 1x USB 3.0, 3x USB 2.0 | 1x USB 3.1, 3x USB 2.0, 1x OTG типа C |
| **Аудио** | Аудиоразъем + HP-OUT | Аудио разъем | Аудиоразъем (стерео) |
| **Расширение** | Стандартный разъем 40-Pin | Стандартный разъем 40-Pin | Стандартный разъем 40-Pin |
| **Входная мощность** | USB Тип-C 5V / PoE / GPIO 5V | USB Тип-C 5V / PoE / GPIO 5V | USB Тип-C 5V / PoE / GPIO 5V |
| **Размеры** | 89mm * 56mm | 89mm * 56mm | 89mm * 56mm |
| **Поддержка ОС** | Debian, Android 13 | Ubuntu, Debian, Android 13 | Debian, Android 13 |
</details>

### Схема Allwinner a733 {#allwinner-a733-diagram}
<details>
    <summary>
      Схема Allwinner a733
    </summary>
        <img
  src="/img/sige/a733-block-diagram.png"
  alt="a733 block diagram"
  className="session-details-live-video"/>
</details>

### Определения контактов оборудования {#hardware-pin-definitions}

<details id="board-40pin">
    <summary>
        40-PIN-заголовок
    </summary>
   


![ArmSoM SIGE6 40Pin](/img/board-pinouts/sige6-40pin.svg)

[Открыть полноразмерную распиновку](/img/board-pinouts/sige6-40pin.svg)

Сверено по схеме V1.0. Числа на схеме — это физические контакты. NC означает «не подключено»; DNP означает «не заселен». Альтернативные функции требуют соответствующей конфигурации системы; устаревшие числа GPIO не являются смещениями строк Linux gpiochip.

<div className='gpio_style'>

| номер GPIO (старый) | Функция | Физический контакт | Физический контакт | Функция | номер GPIO (старый) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| — | PJ25/PWM1-7/UART4-RX/TWI4-SDA/SPI3-MOSI | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| — | PJ24/PWM1-6/UART4-TX/TWI4-SCK/SPI3-CLK | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| — | PL4/S-TWI2-SCK/S-PWM0-2 | <div className='green'>7</div> | <div className='green'>8</div> | PL2 / S-UART1-TX / S-UART0-TX / S-TWI1-SDA / S-PWM0-0 | — |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | PL3 / S-UART1-RX / S-UART0-RX / S-TWI1-SCK / S-IR-RX / S-PWM0-1 | — |
| — | PL5/S-TWI2-SDA/S-SPI0-CLK/S-PWM0-3 | <div className='green'>11</div> | <div className='green'>12</div> | ПК0/UART6-DCD/I2S4-BCLK | — |
| — | PL6 / S-UART0-TX / S-SPI0-MOSI / S-IR-RX / S-PWM0-4 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| — | PL7 / S-UART0-RX / S-SPI0-MISO / S-PWM0-5 | <div className='green'>15</div> | <div className='green'>16</div> | PB0 / UART2-TX / UART0-TX / SPI2-CS0 | — |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | PB1 / UART2-RX / UART0-RX / SPI2-CLK | — |
| — | PD12 / SPI1-МОСИ | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| — | PD13 / SPI1-МИСО | <div className='green'>21</div> | <div className='green'>22</div> | ПК6 / TWI2-SCK / UART4-TX / UART2-RTS / SPI3-MOSI | — |
| — | PD11 / SPI1-CLK | <div className='green'>23</div> | <div className='green'>24</div> | PD10 / SPI1-CS0 / PWM1-0 | — |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | PD15 / SPI1-CS1 / UART3-CTS | — |
| — | PJ27/PWM1-9/UART4-CTS/UART2-RX/TWI5-SDA | <div className='green'>27</div> | <div className='green'>28</div> | PJ26/PWM1-8/UART4-RTS/UART2-TX/TWI5-SCK/SPI3-MISO | — |
| — | PL10 / S-UART0-TX / S-TWI2-SCK / S-UART1-TX / S-PWM0-8 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| — | ПК1/UART6-DSR/I2S4-MCLK/TWI1-SCK | <div className='green'>31</div> | <div className='green'>32</div> | PL9 / S-TWI1-SDA / S-UART1-RX / S-TWI0-SDA / S-TWI2-SDA / S-PWM0-7 | — |
| — | PL8 / S-TWI1-SCK / S-UART1-TX / S-TWI0-SCK / S-TWI2-SCK / S-PWM0-6 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| — | ПК2 / UART6-DTR / I2S4-LRCK / HDMI-SDA / TWI5-SDA | <div className='green'>35</div> | <div className='green'>36</div> | PD14 / LCD0-D20 / SPI1-УДЕРЖАТЬ / UART3-RTS | — |
| — | ПК5/ШИМ1-8/ШИМ1-9/SPI3-CLK | <div className='green'>37</div> | <div className='green'>38</div> | PK4 / I2S4-DOUT0 / I2S4-DIN1 | — |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | ПК3/UART6-RI/I2S4-DIN0/I2S4-DOUT1/TWI5-SCK | — |

</div>
</details>

Направления указаны относительно платы/SoC: I = вход, O = выход, P = мощность. Данные/часы CSI поступают на плату; MCLK, PDN и RST управляются платой.

<details>
    <summary>
      MIPI CSI0
    </summary>
0.5mm Разъем FPC (J12)

| Пин-код | Сигнал | Тип | Описание |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | Земля |
| **3** | MCSIC-D0N | I | MIPI полоса данных 0 (отрицательная) |
| **5** | MCSIC-D0P | I | MIPI полоса данных 0 (положительный) |
| **7** | GND | P | Земля |
| **9** | MCSIC-D1N | I | MIPI полоса данных 1 (отрицательная) |
| **11** | MCSIC-D1P | I | MIPI полоса данных 1 (положительный) |
| **13** | GND | P | Земля |
| **15** | MCSIC-CKN | I | MIPI часовая полоса (отрицательная) |
| **17** | MCSIC-CKP | I | MIPI тактовая полоса (положительная) |
| **19** | GND | P | Земля |
| **21** | MCSI-PDN-R2 | O | Управление выключением/сбросом питания камеры (Power Down) |
| **23** | MCSI-MCLK-2 | O | Главные часы камеры (Master Clock) |
| **25** | TWI4-SCK | I/O | I2C часы конфигурации (SCL) |
| **27** | TWI4-SDA | I/O | I2C данные конфигурации (SDA) |
| **29** | VCC33-ЖК-дисплей | P | 3.3V поставка камеры |
</details>

<details>
    <summary>
      MIPI CSI1
    </summary>
0.5mm Разъем FPC (J13)

| Пин-код | Сигнал | Тип | Описание |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | Земля |
| **2** | MCSIB-D3N | I | MIPI полоса данных 3 (отрицательная) |
| **3** | MCSIB-D3P | I | MIPI полоса данных 3 (положительный) |
| **4** | GND | P | Земля |
| **5** | MCSIB-D2N | I | MIPI полоса данных 2 (отрицательная) |
| **6** | MCSIB-D2P | I | MIPI полоса данных 2 (положительный) |
| **7** | GND | P | Земля |
| **8** | NC | - | Не подключен (Нет подключения) |
| **9** | NC | - | Не подключен (Нет подключения) |
| **10** | GND | P | Земля |
| **11** | MCSIB-D1N | I | MIPI полоса данных 1 (отрицательная) |
| **12** | MCSIB-D1P | I | MIPI полоса данных 1 (положительный) |
| **13** | GND | P | Земля |
| **14** | MCSIB-D0N | I | MIPI полоса данных 0 (отрицательная) |
| **15** | MCSIB-D0P | I | MIPI полоса данных 0 (положительный) |
| **16** | GND | P | Земля |
| **17** | MCSIB-CKN | I | MIPI часовая полоса (отрицательная) |
| **18** | MCSIB-CKP | I | MIPI тактовая полоса (положительная) |
| **19** | GND | P | Земля |
| **20** | MCSI-MCLK | O | Главные часы камеры (серия 22Ω R147) |
| **21** | NC | - | Не подключен (Нет подключения) |
| **22** | NC | - | Не подключен (Нет подключения) |
| **23** | MCSI-PDN-R | O | Управление выключением камеры (Power Down) |
| **24** | TWI3-SCK | I/O | Часы конфигурации I2C (серия 22Ω R151) |
| **25** | TWI3-SDA | I/O | I2C данные конфигурации (серия 22Ω R148) |
| **26** | NC | - | Не подключен (Нет подключения) |
| **27** | MCSI-RST-R | O | Аппаратный сброс камеры (Сброс) |
| **28** | NC | - | Не подключен (Нет подключения) |
| **29** | NC | - | Не подключен (Нет подключения) |
| **30** | GND | P | Земля |
| **31** | ПС (Мощность) | P | Питание камеры (с фильтрующими конденсаторами) |
| **32** | GND | P | Земля |
| **33** | GND | P | Земля |

</details>

<details>
    <summary>
      MIPI ДСИ
    </summary>
0.5mm Разъем FPC (J15)

| Пин-код | Сигнал | Тип | Описание |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | Земля |
| **2** | MIPI-DSI0-DN0 | O | Полоса данных DSI 0 (отрицательная) |
| **3** | MIPI-DSI0-DP0 | O | Полоса данных DSI 0 (положительная) |
| **4** | GND | P | Земля |
| **5** | MIPI-DSI0-DN1 | O | Полоса данных DSI 1 (отрицательная) |
| **6** | MIPI-DSI0-DP1 | O | Полоса данных DSI 1 (положительная) |
| **7** | GND | P | Земля |
| **8** | MIPI-DSI0-CKN | O | Тактовая полоса DSI (отрицательная) |
| **9** | MIPI-DSI0-CKP | O | Тактовая полоса DSI (положительная) |
| **10** | GND | P | Земля |
| **11** | MIPI-DSI0-DN2 | O | Полоса данных DSI 2 (отрицательная) |
| **12** | MIPI-DSI0-DP2 | O | Полоса данных DSI 2 (положительная) |
| **13** | GND | P | Земля |
| **14** | MIPI-DSI0-DN3 | O | Полоса данных DSI 3 (отрицательная) |
| **15** | MIPI-DSI0-DP3 | O | Полоса данных DSI 3 (положительная) |
| **16** | GND | P | Земля |
| **17** | ЖК-PWM | O | Регулировка яркости подсветки дисплея (PWM) |
| **18** | BL-PWR-EN | O | Включение подсветки |
| **19** | ЖК-3V3 | P | Питание логики 3.3V (максимум 300mA) |
| **20** | LCD-RST | O | Аппаратный сброс дисплея |
| **21** | GPADC5 | I | Вход аналогового сигнала (серия 22Ом R270) |
| **22** | LCD-PWR-EN | O | Включение питания дисплея |
| **23** | TWI2-SCK | I/O | I2C часы (конфигурация с сенсорным экраном или панелью) |
| **24** | TWI2-SDA | I/O | I2C данные (конфигурация сенсорного экрана или панели) |
| **25** | TP-INT | I | Сенсорное прерывание |
| **26** | TP-RST | O | Сенсорный аппаратный сброс |
| **27** | GND | P | Земля |
| **28** | ЖК-5V | P | 5V питание (драйвер подсветки или дисплея) |
| **29** | ЖК-5V | P | 5V питание (драйвер подсветки или дисплея) |
| **30** | GND | P | Земля |

</details>

<details>
    <summary>
        Отладка
    </summary>
Разъем 2.54 (J17)

|Пин-код |Назначение |   Описание |
 :--------: | :---------: | :--------: |
|1    | GND  | GND          |
|2    | CPUX-RX | UART получить |
|3    | CPUX-TX | UART передать |
</details>

<details>
    <summary>
        FAN
    </summary>
Разъем 0.8mm (J19)

|Пин-код |Назначение |   Описание |
 :--------: | :---------: | :--------: |
|1    | VCC_5V0 | 5V Выходная мощность |
|2 | Возврат с переключением вентилятора | PWM-переключаемый возврат нижнего плеча; подключите сюда отрицательный провод вентилятора, а не логический выход PWM |
</details>

<details>
    <summary>
        HPOUT
    </summary>

Разъем 0.8mm (J10)

|Пин-код        | Назначение  | Описание|
 :--------: | :---------: | :--------: |
|1          | SPKR1+         | Выход динамика (положительный)     |
|2          | SPKR1-         | Выход динамика (отрицательный)      |
</details>

<details>
    <summary>
        VRTC
    </summary>
[0.8mm разъем](https://item.taobao.com/item.htm?id=742624228081)(J16)

|Пин-код        | Назначение  | Описание|
 :--------: | :---------: | :--------: |
|1          | +         | Позитивный  |
|2          | -         | Отрицательный  |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ресурсы {#resources}

### Исходный код {#source-code}
<div class="cards">
<a href="https://cnb.cool/armsom-2025/T527_AIOT_V1.4.8" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Allwinner-sdk </h2>
            <p>Создание системы Linux</p>
        </div>
    </div>
</a>
</div>

#### Как получить SDK: {#how-to-obtain-the-sdk}
```bash
armsom@armsom:~$ git clone https://cnb.cool/armsom-2025/T527_AIOT_V1.4.8
armsom@armsom:~$ cd ~/T527_AIOT_V1.4.8
```
#### Метод построения SDK: {#sdk-construction-method}
1. Перед компиляцией SDK вам необходимо настроить соответствующую информацию следующим образом.

<details className="armsom-long-code"><summary>Развернуть полный код/команды и вывод (полный оригинал)</summary>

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

2. После настройки соответствующей информации приступайте к компиляции SDK.
```bash
armsom@armsom:~$ ./build.sh
```
3. После компиляции SDK упакуйте образ.
```bash
armsom@armsom:~$ ./build.sh pack
```
Путь создания прошивки: ~/T527_AIOT_V1.4.8/out/a733_linux_armsom_sige6_uart0.img
#### Как скомпилировать конкретный раздел самостоятельно {#how-to-compile-a-specific-partition-on-its-own}
1.Компилировать U‑boot
```bash
armsom@armsom:~$ ./build.sh bootloader
```
2.Компилировать ядро
```bash
armsom@armsom:~$ ./build.sh kernel
```
3.Компилировать Debian
```bash
armsom@armsom:~$ ./build.sh debian_rootfs
```
4.Компилировать Buildroot
```bash
armsom@armsom:~$ ./build.sh buildroot_rootfs
```
### Ссылка на облачный диск {#cloud-drive-link}

`Google Drive links in general`, включая материалы программного обеспечения и аппаратные материалы
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Ссылка на Google Диск</span>
</a>

<span id="flash-images" className="armsom-section-anchor" />

### Официальные образы системы {#official-mirror}

Команда ArmSoM использует Debian Bullseye в качестве официальной операционной системы.[Как прошить изображение](./armsom-sige6#2-programming-method-selection)📤

Следующие системы были протестированы и проверены официальным лицом ArmSoM:

| Логотип | Описание | Скачать |
|:--------: | :---------: | :--------:  | 
| ![Debian 11](/img/sige/debian11-1.png) | **Debian 11 для Sige6:** <br/>Debian 11 (Яблочко) изображения системы. Откройте соответствующую папку продукта на общем диске; Там перечислены доступные версии и варианты для настольных компьютеров. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Сторонняя система   {#third-party-system}

| логотип  | Описание  | Скачать|
|:--------: | :---------: | :--------:  | 
| ![Armbian](/img/armbian-logo.png) | **Armbian для Sige6:** <br/>Armbian — это платформа сборки вычислений, которая позволяет пользователям создавать готовые к использованию образы с работающими ядрами в переменных конфигурациях пользовательского пространства для различных одноплатных компьютеров. Он предоставляет различные готовые образы для поддерживаемых плат, обычно на основе Debian или Ubuntu. | [Armbian изображений](https://armbian.com/boards/armsom-sige6) |


### Аппаратные ресурсы  {#hardware-resources}
Получите схемы Sige6, DXF и другие файлы оборудования. `Cloud drive path: ArmSoM-Sige6 → hardware Files`

### Инструменты разработки {#development-tools}
Получите инструменты для отладки ADB, прошивки, последовательных портов и создания SD-карт. `Cloud drive path: ArmSoM-Sige6 → software → Development tools`

![armsom-sige6-Developtools](/img/general-tutorial/armsom-sige6-Devtools.png)

<div className="armsom-image-caption">Armsom-sige6-Developtools</div>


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
| Запись на eMMC | Компьютер и кабель USB-C с передачей данных для совмещённого порта OTG и питания платы. |
| Загрузка с microSD | Компьютер, картридер и карта microSD (TF) объёмом от 8 ГБ, класса 10 или выше. |
| Локальный рабочий стол | Монитор HDMI с кабелем, USB-клавиатура и мышь. |
| Удалённый доступ по SSH | При первой настройке задайте имя хоста и учётную запись, настройте сеть и включите SSH. Для проводной сети понадобится кабель Ethernet. |

**Карты SanDisk, проверенные ArmSoM**

8 ГБ класса 10, 32 ГБ для разработки, 32 ГБ для видеорегистраторов и камер наблюдения при длительной работе, а также 128 ГБ microSDXC класса 10 (48 МБ/с).

**Дополнительные устройства**

- Для подключения камеры или дисплея MIPI подойдут [Camera Module 1](./armsom-camera-module1) и [Display 10 HD](./armsom-display-10-hd).
- При необходимости подключите аудиокабель, батарейку RTC или вентилятор к соответствующему вертикальному разъёму с шагом 0,8 мм.

#### Источник питания {#power-supply}

В таблице ниже показаны характеристики мощности, необходимые для питания ArmSoM–Sige6. Можно использовать любой качественный блок питания, обеспечивающий правильный режим питания.

| Модель | Рекомендуемый источник питания (напряжение/ток)  | Режим питания
| ---- | :---: | --- |
| Sige6 | 5V/3A |  USB Тип-C |

Подключите питание к порту с надписью «PWR IN» и убедитесь, что используете правильный порт!

#### Аккаунт необходим для входа {#account-needed-to-log-in}
| Имя пользователя | Пароль
| :----: | :----: |
| root | root | 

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

<a href="./sige-active-cooling-kit#sige6" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/sige6-front-optimized.webp')} alt="Комплект активного охлаждения ArmSoM · Sige6" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Комплект активного охлаждения ArmSoM</h2>
        <p>Радиатор и вентилятор для Sige6.</p>
    </div>
</div>
</a>
</div>

### 2. Способы записи образа {#2-programming-method-selection}

<FlashOptions model="sige6" />

<span id="flash-tools" className="armsom-section-anchor" />

#### 2.1 Инструменты для прошивки {#21-flashing-tools}
| инструменты | Операционная система  | Описание
| :----: | :---: | --- |
| ФениксКостюм | окна |  Инструмент обновления раздела и полного обновления прошивки |
| PhoenixCard | окна |  Инструмент прошивки SD-карты |
| PhoenixUSBpro | окна |  Инструмент обновления массового производства, поддерживает программирование USB от одного до восьми. |

#### 2.2 Метод сжигания {#22-burning-method}
Есть два способа прошивки: с помощью кабеля USB для прошивки на eMMC или с помощью кард-ридера для прошивки на microSD. Вы можете выбрать любой из них.
<span id="flash-emmc" className="armsom-section-anchor" />

#### 2.2.1 Запись образа на eMMC через USB {#221-burning-to-emmc-via-usb-cable}
Для прошивки образа на eMMC необходимо использовать инструмент для прошивки PhoenixSuit и драйвер USB (InstallUSBDrv.bat).
1. Сначала установите драйвер USB, дважды щелкнув и запустив InstallUSBDrv.bat.
![armsom-sige6-USBDRV](/img/general-tutorial/armsom-sige6-USBDRV.png)

<div className="armsom-image-caption">оружие-sige6-USBDRV</div>


2. После установки драйвера USB вы можете открыть Диспетчер устройств в Windows и увидеть в списке устройство USB (VID_1f3a_PID_efe8).
![armsom-sige6-DevManager](/img/general-tutorial/armsom-sige6-DevManager.png)

<div className="armsom-image-caption">вооружение-sige6-DevManager</div>


3. Далее открываем инструмент для прошивки (запускаем PhoenixSuit.exe)
![armsom-sige6-Flashingtool](/img/general-tutorial/armsom-sige6-Flashingtool.png)

<div className="armsom-image-caption">Armsom-sige6-Flashingtool</div>


4. Нажмите «Прошивка в один клик», затем нажмите «Обзор» и выберите путь к прошивке, которую вы хотите прошить.
![armsom-sige6-ChooseImage](/img/general-tutorial/armsom-sige6-ChooseImage.png)

<div className="armsom-image-caption">Armsom-sige6-ChooseImage</div>


5. Удерживайте кнопку Recovery на плате разработки, затем включите плату, пока не появится сообщение PhoenixSuit с надписью «Это сотрет все данные на флэш-памяти». Вы хотите начать полное удаление и обновление?» Затем просто нажмите «Да» и дождитесь завершения записи прошивки.
![armsom-sige6-Flashing](/img/general-tutorial/armsom-sige6-Flashing.png)

<div className="armsom-image-caption">Armsom-sige6-Мигает</div>


<span id="flash-sd" className="armsom-section-anchor" />

#### 2.2.2 Запись образа на microSD с помощью кардридера {#222-program-the-card-reader-to-mirosd}
1. Откройте инструмент создания загрузочной SD-карты и дважды щелкните PhoenixCard.exe, чтобы запустить его.
![armsom-sige6-SDFlashing](/img/general-tutorial/armsom-sige6-SDFlashing.png)

<div className="armsom-image-caption">armom-sige6-SDFпрошивка</div>

2. Нажмите на прошивку, выберите путь к прошивке, которую хотите прошить; отметьте «Карта массового производства», а затем просто нажмите «Записать карту».
![armsom-sige6-FlashSD](/img/general-tutorial/armsom-sige6-FlashSD.png)

<div className="armsom-image-caption">оружие-sige6-FlashSD</div>

3. Вставьте подготовленную SD-карту в слот TF-карты макетной платы и включите плату для загрузки с SD-карты.

## Проверка интерфейсов и производительности {#interface-performance-tests}

### 3. Использование интерфейса {#3-interface-usage}

Если вы впервые используете продукт ArmSoM-Sige6, сначала ознакомьтесь с аппаратными интерфейсами продукта, чтобы лучше понять последующее содержание.

| Аппаратные интерфейсы  | [Sige6](./armsom-sige6#hardware-interface) |
| --------------- | ----- | 

#### 3.1 Отладка последовательного порта {#31-debugging-the-serial-port}

Подключите адаптер USB–TTL к трёхконтактному разъёму J17 с маркировкой Debug на плате Sige6. Соедините TX и RX перекрёстно, а GND с GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Отладочный UART J17 платы Sige6. Подключите контакт 1 (GND) к GND, контакт 2 (RX) к TX и контакт 3 (TX) к RX.](/img/sige/sige6-debug-uart.svg)

<figcaption>Если порты USB находятся внизу, контакты J17 слева направо идут в порядке GND, RX, TX.</figcaption>
</figure>

:::tip

Параметры последовательной связи
 - Скорость порта: 115200
 - Биты данных: 8
 - Позиция остановки: 1
 - Биты контрольной суммы: нет
 - Управление потоком: нет

:::

#### 3.2 Порт Ethernet {#32-ethernet-port}

1. Сначала подключите один конец сетевого кабеля к порту Ethernet ArmSoM–Sige6, подключите другой конец к маршрутизатору и обязательно сделайте это. Интернет беспрепятственный.
2. После запуска системы она автоматически назначает IP-адрес карте Ethernet через DHCP, не требуя дополнительной настройки.
3. Команда для просмотра IP-адресов в системе ArmSoM-Sige6 Linux выглядит следующим образом, где eth0 — имя устройства Ethernet-карты.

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
Есть три способа проверить IP-адрес после запуска ArmSoM-Sige6:

- Подключитесь к монитору HDMI, затем войдите в систему и с помощью терминала введите команду ip для проверки IP-адреса.
- Подключиться к [последовательный порт отладки](#31-debugging-the-serial-port) терминал и введите ip команду, чтобы проверить IP-адрес
- Если нет последовательного порта отладки и нет дисплея HDMI, вы также можете проверить IP-адрес порта ArmSoM-Sige6 через интерфейс управления маршрутизатора. Однако из-за этого метода люди часто не видят IP-адрес ArmSoM-Sige6. Если вы этого не видите, метод отладки следующий:
    - Сначала проверьте, нормально ли запустилась система Linux. Если зеленый индикатор ArmSoM-SigeX горит постоянно, процесс обычно запускается нормально. Если горит только красный индикатор, это означает, что система не запустилась должным образом.
    - Проверьте, надежно ли подключен сетевой кабель, или попробуйте заменить кабель.
    - Попробуйте сменить роутер. Я столкнулся со многими проблемами, такими как маршрутизатор, который не назначает IP-адреса должным образом или IP-адреса, которые были назначены правильно, но не видны на маршрутизаторе.
    - Если у вас нет маршрутизатора для замены, вы можете подключить только монитор HDMI или использовать последовательный порт отладки для проверки IP-адреса.

:::tip

Кроме того, обратите внимание, что ArmSoM-Sige6 DHCP автоматически назначает IP-адреса без какой-либо настройки.

:::


4. Используйте инструмент ping, чтобы проверить, подключена ли сеть.

Команда для проверки сетевого подключения выглядит следующим образом. Выполнение команды ping можно прервать, нажав сочетание клавиш Ctrl+C.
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

#### 3.3 WИФИ {#33-wifi}

Все продукты серии ArmSoM-Sige представляют собой встроенные модули Wi-Fi, не требуют внешних сетевых портов и используют[стандартные антенны поколения 4](https://www.armsom.org/product-page/sige7-metal-shell)

**Зеркало серверной версии подключается к Wi-Fi по команде**

1. Сначала войдите в систему Linux. Есть три способа сделать это
 - Если ArmSoM-SigeX подключен к сетевому кабелю, вы можете удаленно войти в систему Linux через SSH.
 - Если ArmSoM-SigeX подключен к последовательному порту отладки, вы можете войти в систему Linux, используя последовательный порт терминала.
 - Если вы подключите ArmSoM-SigeX к монитору HDMI, вы сможете войти в систему Linux через систему терминала дисплея HDMI.

2. Используйте команду nmcli dev Wi-Fi для сканирования близлежащих точек доступа WIFI.

```bash
# 1. Open the WIFI
armsom@armsom:~$ nmcli r wifi on
# 2. Scan WIFI
armsom@armsom:~$ nmcli dev wifi
# 3. Connect to WIFI network
armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
```

![wifi-nmcli-scan](/img/general-tutorial/sige6-wifi.png)

<div className="armsom-image-caption">Wi-Fi-Nmcli-сканирование</div>


3. Используйте команду nmcli для подключения к отсканированному WIFI.

- wifi_name Измените имя точки доступа Wi-Fi, к которой вы хотите подключиться.
- wifi_passwd Измените пароль точки доступа Wi-Fi, к которой вы хотите подключиться.

```bash
armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_passwd"
Device 'wlan0' successfully activated with '6f6c5ce0-7fd3-4ff7-a72f-94a2424600f3'.
```

4. Вы можете просмотреть IP-адрес Wi-Fi с помощью команды ip addr show wlan0.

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

5. Команда ping может проверить подключение к сети Wi-Fi, и вы можете прервать команду ping, нажав сочетание клавиш Ctrl+C.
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

6. Если после использования Wi-Fi вы хотите отключиться, вы можете запустить следующую команду, где wifi_name — имя Wi-Fi, к которому вы подключились.
```bash
armsom@armsom:~$ nmcli con down "wifi_name"
Connection 'wifi_name' successfully deactivated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/1)
```


**Зеркало серверной версии подключается к Wi-Fi графически.**

1. Есть три способа войти в систему Linux.
- Если плата разработки подключена к сетевому кабелю, вы можете удаленно войти в систему Linux через SSH.
- Если плата разработки подключена для отладки последовательного порта, вы можете войти в систему Linux с помощью последовательного терминала (пожалуйста, используйте MobaXterm для программного обеспечения последовательного порта; minicom не может отображать графический интерфейс).
- Если плата разработки подключена к монитору HDMI, вы можете войти в систему Linux через терминал дисплея HDMI.

2. Введите команду nmtui в командной строке, чтобы открыть интерфейс подключения Wi-Fi.

![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

<div className="armsom-image-caption">Wi-Fi-NMCLI</div>


```bash
armsom@armsom:~$ nmtui
```

3. Выберите «Активировать соединение» и нажмите Enter.

![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

<div className="armsom-image-caption">Wi-Fi-nmcli-подключение</div>


4. Выберите точку доступа Wi-Fi, к которой хотите подключиться, и введите пароль. После успешного подключения Wi-Fi перед именем подключенного Wi-Fi появится знак «*».

![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

<div className="armsom-image-caption">Wi-Fi-nmcli-успех</div>


5. Вы можете просмотреть IP-адрес Wi-Fi с помощью команды ip addr show wlan0.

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

6. Команда ping может проверить подключение к сети Wi-Fi, и вы можете прервать команду ping, нажав сочетание клавиш Ctrl+C.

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

**Методы тестирования изображений изображений рабочего стола**

1. Нажмите значок конфигурации сети. [Выберите сеть] в правом верхнем углу рабочего стола. При тестировании Wi-Fi не подключайтесь к сетевому кабелю.
2. После подключения к Wi-Fi вы можете открыть браузер и проверить, есть ли у вас доступ к Интернету.

![wifi-desktop-sig6](/img/general-tutorial/wifi-desktop-sig6.jpg)

<div className="armsom-image-caption">Wi-Fi-рабочий стол-sig6</div>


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
1. Прежде чем использовать функцию Bluetooth, давайте сначала проверим, существует ли узел устройства Bluetooth, чтобы 
убедитесь, что Bluetooth инициализируется правильно.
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

<div className="armsom-image-caption">sige-BT-пара</div>


3. Если устройство Bluetooth, которое нам нужно подключить, является телефоном, вам необходимо загрузить и включить аудиосервис. (Если устройство Bluetooth, которое вы хотите подключить, представляет собой гарнитуру/динамик Bluetooth, вам не нужно выполнять следующие действия.)

Прежде чем обновлять индекс, проверьте системные часы и репозитории в [Обновите список источников пакетов APT.](/ru/getting-start/apt-update#fresh-image-apt).

```bash
armsom@armsom:~$ sudo apt update
armsom@armsom:~$ sudo apt -y install pulseaudio-module-bluetooth
armsom@armsom:~$ pulseaudio --start --system=false --realtime=false --log-target=journal
```

4. Далее мы можем запустить Bluetooth-соединение.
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
Если при подключении вы столкнулись со следующей ошибкой, попробуйте активно подключиться к устройству с именем «localhost» на вашем телефоне:

![sige-bt-error](/img/general-tutorial/sige-bt-error.png)

<div className="armsom-image-caption">sige-BT-ошибка</div>


После успешного подключения на телефоне отображается «Подключено»:          
![sige-bt-connect](/img/general-tutorial/sige-bt-connecten.png)

<div className="armsom-image-caption">Sige-BT-Connect</div>


#### 3.5 HDMI {#35-hdmi}

| Модель |Sige7 | Sige6 | Sige5  | Sige3 | Sige1 |
| ----- |  ----- | ------ | ------ |----- | ----- |
| Разрешение  | 8Kp60 |4Kp60| 4Кр120 |4Kp60|4Kp60|

1. Подключите монитор ArmSoM-Sige и HDMI с помощью кабеля HDMI.
2. Если после запуска системы Linux монитор HDMI выводит изображение, это означает, что порт HDMI работает правильно.

:::tip

Обратите внимание: хотя многие ноутбуки имеют порты HDMI, их порты HDMI обычно обеспечивают только функции вывода и не имеют функциональности HDMI, то есть они не могут отображать выходные данные HDMI других устройств на экране ноутбука. Если вы хотите подключить порт HDMI платы разработки к порту HDMI ноутбука, сначала убедитесь, что ваш ноутбук поддерживает функциональность HDMI IN. Если HDMI не отображается, сначала проверьте, является ли используемая вами версия настольной системы; если это серверная версия, виден только терминал

:::

##### HDMI к тесту дисплея VGA {#hdmi-to-vga-display-test}
1. Вам необходимо подготовить следующие аксессуары
- Конвертер HDMI в VGA
- Кабель VGA с поддержкой монитора с интерфейсом VGA.

2. Тест дисплея с HDMI на VGA выглядит следующим образом.

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">Sige-HDMI-VGA</div>


:::tip

При использовании дисплея с HDMI на VGA продукты ArmSoM-Sige и системы Linux не требуют настройки; Порт HDMI платы разработки может отображаться нормально. Поэтому, если тест показывает проблемы, проверьте преобразователь HDMI в VGA, кабель VGA и монитор на наличие проблем.

:::

#### 3.6 USB {#36-usb}

|  Модель  |Sige6 |
| ----- |  ----- | 
| USB   | 1* Тип-C 3.0, 1x USB3.0, 3x USB2.0 |

:::info

Порты USB позволяют подключить концентратор USB для расширения количества портов USB.

:::

##### Подключите мышь или клавиатуру USB для тестирования. {#connect-a-usb-mouse-or-keyboard-for-testing}
1. Вставьте клавиатуру с интерфейсом USB в порт USB продукта ArmSoM-Sige.
2. Подключите продукты ArmSoM-Sige к мониторам HDMI
3. Если мышь или клавиатура работают правильно, операционная система означает, что порт USB работает правильно (мышь можно использовать только в настольных системах).

:::tip

Примечание. При подключении мыши или клавиатуры разрешены только порты USB 2.0; Порты USB 3.0 не разрешены.

:::

##### Тестирование путем подключения USB устройств хранения данных {#testing-by-connecting-usb-storage-devices}
1. Сначала вставьте диск USB или внешний жесткий диск USB в порт USB продукта ArmSoM-Sige.
2. Если вы видите выходные данные sdX, выполнив следующую команду, это означает, что диск USB успешно распознан.
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. Вы можете использовать команду mount для монтирования диска USB в /mnt, а затем просматривать файлы на диске USB.

```bash
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. После монтирования вы можете использовать команду df -h, чтобы проверить использование емкости диска USB и точки монтирования.

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /mnt
```

#### 3.7 М.2 Ключ М {#37-m2-key-m}

ArmSoM-Sige6 обеспечивает разъем M.2 Ключ M:

- На задней панели изделия имеется разъем M.2 Key M. На плате имеется стандартное монтажное отверстие M.2 2280, позволяющее устанавливать твердотельные накопители M.2 2280 NVMe.  
  **<font color='red'>Примечание. Этот интерфейс M.2 не поддерживает твердотельные накопители M.2 SATA.</font>**

Вы можете использовать lsblk для проверки наших жестких дисков. В информации, указанной ниже, nvme0n1 — это наш диск NVMe.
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
Мы можем попробовать смонтировать диск NVMe в какой-нибудь пустой каталог.
```bash
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```
Если монтирование не работает, возможно, ваш диск NVMe совершенно пустой (без таблицы разделов) и не имеет файловой системы. Вы можете запустить следующую команду, чтобы отформатировать диск в файловую систему ext4, а затем попытаться смонтировать его снова.

```bash
armsom@armsom:~$ sudo mkfs.ext4 /dev/nvme0n1
```

#### 3.8 Аудио {#38-audio}

Проверьте звуковую карту в системе.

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

По умолчанию запись с встроенного микрофона включена, микрофоны наушников отключены, а встроенные динамики и наушник включены.

:::

Запишите с помощью встроенного микрофона и выполните следующую команду

```bash
armsom@armsom:~$ arecord -D hw:0,0 -f S16_LE -r 44100 -c 2 -d 10 /tmp/test_mic1.wav
```

При записи с помощью микрофона наушников сначала выключите встроенный микрофон, затем включите микрофон наушников и следуйте команде.
```bash
armsom@armsom:~$ amixer -c 0 cset name='MIC1 Switch' off  //The onboard microphone is mic1
armsom@armsom:~$ amixer -c 0 cset name='MIC4 Switch' on  //The headset microphone is mic4
```
После включения микрофона гарнитуры вы можете выполнить следующую команду для тестирования (такую же, как команда записи выше).
```bash
armsom@armsom:~$ arecord -D hw:0,0 -f S16_LE -r 44100 -c 2 -d 10 /tmp/test_mic2.wav
```
Воспроизведение аудиофайлов

```bash
armsom@armsom:~$ aplay -D hw:0,0 /tmp/test_mic1.wav (Playing the audio recorded with the headphones is replaced with test_mic2.wav)
```

#### 3.9 ВЕНТИЛЯТОР {#39-fan}

Продукты Sige оснащены вентилятором 5V и используют разъем 0.8mm.

Используйте команду echo, чтобы установить скорость вентилятора: диапазон управления PWM обычно составляет 0~255 (0 = остановка, 255 = полная скорость).
- Поскольку в системе имеется контроль температуры, при включении вентилятора, если он достигнет определенной температуры, он автоматически перестанет работать. Поэтому во время следующего теста мы можем сначала отключить контроль температуры и выполнить следующую команду:

```bash
armsom@armsom:~$ cat /sys/class/thermal/thermal_zone0/mode
enabled
armsom@armsom:~$ cat /sys/class/thermal/thermal_zone1/mode
enabled
armsom@armsom:~$ echo disabled | sudo tee /sys/class/thermal/thermal_zone0/mode > /dev/null
armsom@armsom:~$ echo disabled | sudo tee /sys/class/thermal/thermal_zone1/mode > /dev/null
```

- После выключения вы можете выполнить следующие действия, чтобы отрегулировать скорость вентилятора.
```bash
// Check current speed 
armsom@armsom:~$ cat /sys/class/hwmon/hwmon0/pwm1

//Set the fan to full speed
armsom@armsom:~$ echo 255 | sudo tee /sys/class/hwmon/hwmon0/pwm1 > /dev/null

//Turn off the fan
armsom@armsom:~$ echo 0 | sudo tee /sys/class/hwmon/hwmon0/pwm1 > /dev/null

```

#### 3.10 40 ПИН-код {#310-40-pin}

Sige6 предлагает разъем 40-контактный GPIO, совместимый с большинством датчиков, представленных на рынке.

##### проводка-армбиан метод {#wiring-armbian-method}

Загрузите код электропроводки на плату разработки. [проводка-армбиан](https://github.com/ArmSoM/wiring-armbian)

- После загрузки кода WiringOP сначала скомпилируйте и установите его, затем выполните следующую команду:
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ sudo ./build clean
armsom@armsom:~$ sudo ./build
```

- После компиляции вывод команды test gpio readall выглядит следующим образом:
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

- Установите порт GPIO в качестве режима вывода, где третий параметр требует индекса WPI, соответствующего входному контакту.

```bash
armsom@armsom:~$ sudo gpio mode 1 out
```

- Установите выход порта GPIO на высокий уровень. После настройки можно мультиметром измерить напряжение на выводах. Если это 3.3V, это означает, что настройка высокого уровня прошла успешно.

```bash
armsom@armsom:~$ sudo gpio write 1 1
```

- Установите выход порта GPIO на низкий уровень. После настройки можно мультиметром измерить напряжение на выводах. Если это 0V, это означает, что низкий уровень был установлен успешно.
```bash
armsom@armsom:~$ sudo gpio write 1 0
```

- Вы также можете прочитать текущий статус уровня соответствующего контакта.
```bash
armsom@armsom:~$ sudo gpio read 1
0
```

- Остальные настройки контактов аналогичны; просто измените серийный номер wPi, чтобы он соответствовал серийному номеру контакта.

#### 3.11 RGB-светодиод {#311-rgb-led}

Sige6 оснащен индикатором пользователя (красный свет) и индикатором питания (зеленый свет).

- Пользовательский красный свет 
  По умолчанию это лампа сердцебиения, которой может управлять пользователь.

- Индикатор питания зеленый
  По умолчанию режим «всегда включен» означает, что система работает нормально.

Пользователи могут управлять им с помощью команды

```bash
armsom@armsom:~$ echo 0 | sudo tee /sys/class/leds/armsom:red:user/brightness > /dev/null  # (Close)
armsom@armsom:~$ echo 1 | sudo tee /sys/class/leds/armsom:red:user/brightness > /dev/null  # (Light up)
armsom@armsom:~$ echo heartbeat | sudo tee /sys/class/leds/armsom:red:user/trigger > /dev/null  # (heartbeat light)
```

#### 3.12 РТК {#312-rtc}

- Sige оснащен микросхемой RTC LK8563S.
- Сначала используйте разъем 2, чтобы вставить батарею RTC для питания микросхемы RTC.
- Обратите внимание, что мы должны оставить батарею RTC в разъеме RTC и подтвердить, что устройство RTC LK8563S создано.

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

- Найдите rtc0, затем используйте следующую команду, чтобы установить системное время и синхронизировать его с rtc0.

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

- Выключите батарею RTC, подождите 10 минут или дольше, затем вставьте батарею RTC и запустите Sige6, чтобы проверить время RTC.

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
Интерфейс MIPI-CSI поддерживает 0v13850. [камера-модуль1](./armsom-camera-module1) и камеры imx219
- Подключите модуль камеры1 к интерфейсу MIPI-CSI1 на задней панели макетной платы, как показано на рисунке:

![armsom-sige6-mipi1](/img/lm/armsom-sige6-mipi1.jpg)

<div className="armsom-image-caption">оружие-sige6-mipi1</div>


- Подключите камеру IMX219 к интерфейсу MIPI-CSI0 на передней панели макетной платы, как показано на рисунке:

![armsom-sige6-mipi0](/img/lm/armsom-sige6-mipi0.jpg)

<div className="armsom-image-caption">оружие-sige6-mipi0</div>


##### 3.13.1 Использование модуля камеры ArmSoM1 {#3131-using-the-armsom-camera-module1}

Вы можете скачать тестовые файлы csi_test_mplane `Cloud drive path:ArmSoM-Sige6 → software → Camera testing program` и отправить его на панель разработки для выполнения.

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
После выполнения приведенной выше команды вы можете увидеть, что некоторые файлы fb8_y5_2112_1568_Файлы *.bin созданы в текущем каталоге. Мы можем использовать программное обеспечение 7yuv для просмотра изображений RAW и выбора соответствующих параметров, как показано на рисунке ниже:

![armsom-w3-imx415-camera](/img/lm/armsom-sige6-ov13850-camera.png)

<div className="armsom-image-caption">вооружение-w3-imx415-камера</div>

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### 3.13.2 Использование камеры IMX219. {#3132--using-the-imx219-camera}

Можно использовать [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) или [ArmSoM Camera Module 2](./armsom-camera-module2). Оба модуля оснащены сенсором Sony IMX219.

Метод тестирования тот же, что и выше, с использованием следующей команды
```bash
armsom@armsom:~$ ./csi_test_mplane 0 0 1920 1080 ./ 5 5
```
После выполнения вышеперечисленных тестов можно проверить узлы камеры.

<details className="armsom-long-code"><summary>Развернуть полный код/команды и вывод (полный оригинал)</summary>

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


#### 3.14 MIPI ДСИ {#314-mipi-dsi}

J15 на Sige6 предоставляет один канал DSI0 на 4. В таблице данных A733 V1.01 указано до 1920×1200@60fps без DSC или 2000×1200@120fps с DSC (DSC 1.1 поддерживается только на DSI0). Доступные режимы зависят от панели, драйвера и конфигурации синхронизации; спецификация HDMI 4K@60Hz не применима к этому разъему.

1. Подключите ленточный кабель, как показано на рисунке ниже.

![Sige6 connected to a 10-inch display](/img/general-tutorial/display-10-hd-sige6.png)

<div className="armsom-image-caption">Sige6 подключен к 10-дюймовому дисплею</div>


2. По умолчанию система отключает экран MIPI-DSI. Чтобы его включить, нужно зайти в SDK и открыть соответствующий узел в дереве устройств.

#### 3.15 ЦП/ГП/НПУ/DDR {#315-cpugpunpuddr}

Ниже приведены методы настройки ЦП, графического процессора, NPU, DDR, фиксации частоты и режима производительности для ArmSoM-Sige6.

##### Фиксированная частота {#fixed-frequency}
###### Изменить частоту процессора {#change-cpu-frequency}
Процессоры ArmSoM–Sige6 состоят из процессоров 6 A55 + 2 A76, разделенных на группы 3, управляемые отдельно. Узлы:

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

По умолчанию установлен автоматический режим частоты: schedutil (если вы хотите его восстановить, просто установите его в этот режим)

###### Установите частоту вручную {#set-manual-frequency}
```bash
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq
416000   //Check current frequency
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 1612000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set the frequency to 1612000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq  # Check if it's set up successfully
1612000
#
```
Два других набора процессоров настраиваются аналогичным образом, просто управляют соответствующими узлами.

###### Изменить частоту графического процессора {#change-gpu-frequency}
###### Путь к узлу графического процессора {#gpu-node-path}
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
По умолчанию установлен режим автоматического преобразования частоты: simple_ondemand (чтобы восстановить его, просто установите его в этот режим).

###### Установите частоту вручную {#set-manual-frequency-1}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/cur_freq //Check current frequency
400000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/1800000.gpu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/1800000.gpu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/cur_freq  // Check if it's set up successfully
600000000
```
  **<font color='red'>Примечание. При настройке частоты графического процессора вам необходимо продолжать нажимать или перемещать сенсорный экран (чтобы обновить графический процессор).</font>**

###### Изменить частоту DDR {#change-ddr-frequency}
###### Путь к узлу DDR {#ddr-node-path}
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
По умолчанию стоит автоматический режим частоты: производительность (если вы хотите его восстановить, просто установите этот режим)

###### Установите частоту вручную  {#set-manual-frequency-2}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/cur_freq // Check current frequency
2400000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/a020000.dmcfreq/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 1200000000 | sudo tee /sys/class/devfreq/a020000.dmcfreq/userspace/set_freq > /dev/null  # Set the frequency to 1200000000
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/cur_freq   // Check if the setup was successful
1200000000
```

###### Изменить частоту NPU {#change-npu-frequency}
###### Путь к узлу NPU {#npus-node-path}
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
По умолчанию стоит автоматический режим частоты: производительность (если вы хотите его восстановить, просто установите его в этот режим).

###### Установите частоту вручную  {#set-manual-frequency-3}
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

##### Режим производительности {#performance-mode}

```bash
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy0/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/1800000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/a020000.dmcfreq/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/3600000.npu/governor > /dev/null
```

<span id="doc-section-6" className="armsom-section-anchor" />

## Сертификат продукта {#product-certificate}

### CE/FCC/РоХС {#ce--fcc--rohs}

## Заявление о поставках {#supply-statement}

ArmSoM-Sige6 будут производиться как минимум до 2036 января.

## Приобретение образцов  {#purchase-samples}
ArmSoM интернет-магазин: 
ArmSoM Интернет-магазин Алиэкспресс: 

ArmSoM Магазин Таобао: https://item.taobao.com/item.htm?id=1091107450553

OEM и ODM, пожалуйста, свяжитесь с: sales@armsom.org

## Что другие говорят о Sige6? {#what-do-others-say-about-the-sige6}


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

Без эффективных мер охлаждения температура поверхности основного чипа может превысить 60 градусов. При обращении с устройством избегайте прямого контакта с SoC и окружающими силовыми индукторами во избежание ожогов. Во время работы обеспечьте хорошую вентиляцию помещения, чтобы предотвратить локальное накопление тепла, которое может привести к перегреву. Кроме того, не размещайте устройство под прямыми солнечными лучами. См. [Sige6 вариант комплекта активного охлаждения ArmSoM](./sige-active-cooling-kit#sige6) для сопоставления точек крепления, фотографий и инструкций по установке.

:::
