---
title: "ArmSoM CM1 | RK3506J Документация по промышленному вычислительному модулю"
image: /img/armsom-social-card.png
description: "ArmSoM-CM1 — это продукт промышленного класса с трёхъядерным прикладным процессором RK3506J Cortex-A7. Он работает в диапазоне температур от -40°C до 85°C и специально разработан для промышленных шлюзов, HMI, ПЛК, портативных POS-систем и приложений управления дисплеями бытовой техники."
keywords: [armsom, armsom-CM1, RK3506J Development Boards, RK3506J Core board, rockchip]
sidebar_label: "CM1"
sidebar_position: 5
slug: /armsom-cm1
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="armsom-cm1-and-cm1-io-development-kit" className="armsom-section-anchor" />

<ProductIntro model="cm1" title="Комплект разработчика ArmSoM-CM1 и CM1-IO" />

<span id="product-introduction" className="armsom-section-anchor" />

## Введение продукта {#11-product-introduction}

ArmSoM-CM1 — это компьютер-на-модуле (COM) на базе Rockchip RK3506J (трехъядерный Cortex-A7 + одноядерный Cortex-M0). Он оснащен богатым набором периферийных интерфейсов, таких как SAI, USB2 OTG, RMII и CAN. Этот модуль соответствует минимальным системным требованиям и включает в себя встроенный порт питания и программирования Type-C, интерфейс дисплея MIPI DSI и слот расширения для SD-карты.

Комплект ArmSoM-CM1 состоит из модуля CM1 в сочетании с несущей платой CM1-IO, предлагая еще более богатые периферийные ресурсы: два порта Ethernet 10/100, два порта USB2. 0 Хост-порты, встроенный Wi-Fi, MIPI Интерфейс дисплея DSI, разъем для наушников, вход для микрофона и 72 GPIOs, выведенные из основного модуля.

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1.jpg" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1.jpg" alt="CM1 module and development kit" loading="lazy" /></a><figcaption>Модуль CM1 и комплект разработки · Нажмите, чтобы просмотреть изображение</figcaption></figure>

Пакет средств разработки ArmSoM-CM1 предоставляет **полная документация по разработке системы Linux** и **ресурсы программного обеспечения с открытым исходным кодом**. Корпоративные клиенты могут напрямую приобрести основной модуль для разработки конечного продукта. ArmSoM доставляет **полный исходный код системы** (включая исправления для настройки ядра, драйверы периферийных устройств и наборы инструментов) в качестве оборудования с открытым исходным кодом, что значительно ускоряет циклы разработки продуктов для клиентов.

Чтобы максимизировать эффективность развития предприятия и сократить циклы исследований и разработок, мы систематически интегрируем следующие **ресурсы для разработки полного жизненного цикла** для пользователей основного модуля:

​1. **Ресурсы для проектирования аппаратного обеспечения**
- Справочные схемы базового модуля/несущей платы (включая рекомендации по проектированию обеспечения целостности высокоскоростного сигнала)
- Механическая структура Модели 3D (формат STEP)
- Библиотеки посадочных мест ключевых компонентов
- Технические характеристики промышленных разъемов и руководства по определению интерфейсов

​2. **Пакет доставки программного обеспечения**
- Предварительно проверенные образы заводской системы (созданные с помощью Buildroot)
- Инструментарий кросс-компиляции
- Пакет поддержки платы (BSP) и шаблоны конфигурации дерева устройств
- Модульная среда разработки драйверов периферийных устройств

## Области применения {#12-application-areas}

RK3506J находит широкое применение в различных областях, включая промышленный контроль, управление дисплеями интеллектуальных устройств, HMI (человеко-машинный интерфейс), а также промышленную информацию и обработку данных.

<span id="product-hardware" className="armsom-section-anchor" />

## Информация об оборудовании {#hardware-information}

### CM1 Аппаратные интерфейсы {#cm1-hardware-interfaces}

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1-front&back1.jpg" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1-front&back1.jpg" alt="CM1 module interfaces" loading="lazy" /></a><figcaption>CM1 Интерфейсы модулей · Нажмите, чтобы просмотреть изображение</figcaption></figure>

### CM1 Технические характеристики оборудования {#cm1-hardware-specifications}

<table className="armsom-spec-table">
    <thead>
        <tr>
            <th>Категория</th>
            <th>Спецификация</th>
            <th>Категория</th>
            <th>Спецификация</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th scope="row">SOC</th>
            <td><li>РокЧип RK3506j</li></td>
            <th scope="row">CPU</th>
            <td><li>RK3506 Трехъядерный процессор Cortex-A7 и одноядерный процессор Cortex-M0</li></td>
        </tr>
        <tr>
            <th scope="row">GPU</th>
            <td><li>2D Графический движок</li><li>Интегрированное высокопроизводительное аппаратное ускорение 2D</li></td>
            <th scope="row">Память</th>
            <td><li>256/512MB DDR3L</li></td>
        </tr>
        <tr >
            <th scope="row">Хранение</th>
            <td><li>256/512MB Флэш-память NAND</li><li>Поддержка расширения карты MicroSD</li></td>
            <th scope="row">Видеовыход</th>
            <td><li>1 x MIPI DSI (2Лейн, 1.5Gbps)</li></td>
        </tr>
        <tr>
            <th scope="row">40-ПИН и 44-ПИН</th>
            <td><li>Предоставляет все остальные функции чипа RK3506J.</li></td>
            <th scope="row">Кнопки</th>
            <td><li>1x Maskrom Key (для входа в режим программирования Maskrom)</li></td>
        </tr>
        <tr>
            <th scope="row">Источник питания</th>
            <td><li>Тип-C 5V</li></td>
            <th scope="row">Поддержка ОС</th>
            <td><li>Официально поддерживается Rockchip: Buildroot</li></td>
        </tr>
        <tr>
            <th scope="row">Размеры</th>
            <td><li>70 mm x 42mm</li></td>
            <th scope="row">Рабочая температура</th>
            <td><li>-40°C ~ 85°C</li></td>
        </tr>
    </tbody>
</table>

### CM1-IO Аппаратный интерфейс {#cm1-io-hardware-interface}
![ArmSoM CM1-IO](/img/cm/armsom-cm1-io.jpg)

<div className="armsom-image-caption">ArmSoM CM1-ИО</div>


### Технические характеристики оборудования CM1-IO {#cm1-io-hardware-specifications}

<table className="armsom-spec-table">
    <thead>
        <tr>
            <th>Категория</th>
            <th>Спецификация</th>
            <th>Категория</th>
            <th>Спецификация</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th scope="row">40-PIN и 44-PIN гнездовой заголовок</th>
            <td><li>Расширяет оставшиеся функции основного модуля.</li></td>
            <th scope="row">40-PIN-заголовок</th>
            <td><li>Частично совместим по контактам с контактом Raspberry Pi 40 для подключения множества дополнительных периферийных устройств.</li><li>Поддерживает UART/SPI/I2C/I2S/PWM/5V Power/3.3V Power</li></td>
        </tr>
        <tr>
            <th scope="row">USB Интерфейсы</th>
            <td><li>1 × Тип C (только питание и программирование)</li>
            <li>2 × USB2.0 ХОСТ</li></td>
            <th scope="row">сеть</th>
            <td><li>2 × 10/100 Порты Ethernet</li><li>1 × WiFi5/BT4.2</li></td>
        </tr>
        <tr>
            <th scope="row">Аудио</th>
            <td><li>1 × Аудиоразъем (наушники/микрофон)</li></td>
            <th scope="row">12-PIN-заголовок</th>
            <td><li>Поддерживает RS485/CAN/MICIN/SPK</li></td>
        </tr>
        <tr>
            <th scope="row">Источник питания</th>
            <td><li>Тип-C 5V</li><li>DC 12V Джек</li></td>
            <th scope="row">Поддержка ОС</th>
            <td><li>Официально поддерживается Rockchip: Buildroot</li></td>
        </tr>
        <tr>
            <th scope="row">Размеры</th>
            <td><li>100 mm x 70mm</li></td>
            <th scope="row">Рабочая температура</th>
            <td><li>-40°C ~ 85°C</li></td>
        </tr>
    </tbody>
</table>

### RK3506j Блок-схема {#rk3506j-block-diagram}
<details>
    <summary>
      RK3506j Блок-схема
    </summary>
        <img
  src="/img/forge/rk3506j.png"
  alt="rk3506j block diagram"
  className="session-details-live-video"/>
</details>

### Определения выводов {#pin-definitions}

<details>
    <summary>
     40-PIN-заголовок
    </summary>
       
<div className='gpio_style'>  

| GPIO Номер |  Функция  |   Пин-код    |  Пин-код     |  Функция  | GPIO Номер |  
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
    12-PIN-заголовок
    </summary>

| Пин-код  | Назначение   | Описание                  | Пин-код  | Назначение   | Описание                  |
    :--------: | :---------: | :--------: |  :--------: |  :--------: |  :--------: | 
| 1    | RS485_A      | Дифференциальный сигнал RS485 (+) | 2    | RS485_B      | Дифференциальный сигнал RS485 (-) |
| 3    | CAN_L        | CAN Дифференциальный сигнал шины (низкий) | 4    | CAN_H        | CAN Дифференциальный сигнал шины (высокий) |
| 5    | GND          | Системное заземление              | 6    | VBAT_RTC    | Вход батареи для часов реального времени RTC |
| 7    | MICIN_P      | Микрофонный вход (+) (дифференциальный) | 8    | MICIN_N      | Вход микрофона (-) (Дифференциальный) |
| 9    | MICIN_P      | Вход микрофона (+) (альтернативный канал) | 10   | MICIN_N      | Вход микрофона (-) (альтернативный канал) |
| 11   | SPK_P        | Выход динамика (+) (дифференциальный) | 12  | SPK_N        | Выход динамика (-) (Дифференциальный) |
</details>

### FLEXBUS {#flexbus}
<details>
    <summary>
    ФЛЕКСБУС Корреспонденция
    </summary>

| контакт J8002 | Назначение  |    GPIO номер     | FlexBUS0 |
 :--------: | :---------: | :--------: |  :--------: | 
| 1~8  | DSMC_* / FLEXBUS1_D0~D7  | GPIO1_A0~A7 | Только ввод       |
| 9    | DSMC_D5 / FLEXBUS1_D8    | GPIO1_B0    | FLEXBUS0_CSN_M0  |
|11    | CAN1_TX / FLEXBUS1_D10   | GPIO1_B2    | FLEXBUS0_D15
|12~16 | CAN1_RX … DSMC_RDYN      | GPIO1_B3~B7 | FLEXBUS0_D14~D10 |
|18    | DSM_AUD_RN               | GPIO1_C1    | FLEXBUS0_CLK     |
|19    | DSM_AUD_RP               | GPIO1_C2    | FLEXBUS0_D9      |
|20~24 | MIPI_DSI_TE ~ RMII1_RSTn | GPIO1_C3~C7 | FLEXBUS0_D8~D4   |
|25    | USB20_OTG1_DRV_H         | GPIO1_D0    | FLEXBUS0_D3      |
|26    | UART4_RTSN               | GPIO1_D1    | FLEXBUS0_D2      |
|27    | UART4_RX                 | GPIO1_D2    | FLEXBUS0_D1      |
|28    | UART4_TX                 | GPIO1_D3    | FLEXBUS0_D0      |
</details>

Мы всегда считали, что лучшие продукты рождаются в результате глубоких бесед с пользователями. Спасибо практикующему специалисту из нашего сообщества открытого исходного кода, который четко определил области, требующие улучшения в нашей документации ArmSoM-CM1, и активно разработал 
[ArmSoM CM1 — плагин Claude Code](https://github.com/savaughn/armsom) для нас это облегчит пользователям понимание сопоставления FLEXBUS в ArmSoM-CM1.

<span id="product-resources" className="armsom-section-anchor" />

## Ресурсы для разработки {#development-resources}

### Исходный код SDK {#sdk-source-code}
<div class="cards">
    <a href="https://github.com/ArmSoM/rk3506-rkr4.2-sdk" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>Исходный код</h2>
                <p>Linux для плат разработки ARM</p>
            </div>
        </div>
    </a>
</div>

<span id="flash-images" className="armsom-section-anchor" />

### Официальные изображения {#official-images}

Команда ArmSoM использует Buildroot в качестве основы для официальной операционной системы CM1. [Как прошить образ системы?](/getting-start/flash-img)📤

Следующие системы были протестированы и проверены ArmSoM:

Адрес облачного диска:

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Ссылка на Google Диск</span>
</a>

| логотип | Описание | Скачать|
|:--------: | :---------: | :--------: |
|построить корень | **buildroot для CM1:** <br/> Linux Ядро 6.1, поддержка RT-Thread 4.1, <br/> поддержка программ «голого железа», поддержка многоядерных гетерогенных AMP, <br/> Патчи реального времени Preempt-RT/Xenomai, <br/> облегченный фреймворк пользовательского интерфейса LVGL. |[Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Аппаратные ресурсы {#hardware-resources}

Получите CM1 схемы, файлы DXF и другие аппаратные ресурсы.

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
                <h2>CM1 СЧ</h2>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>CM1 2D Чертеж</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>CM1 Карта условного обозначения</h2>
        </div>
    </div>
</a>
</div>

<span id="product-manual" className="armsom-section-anchor" />

## Руководство пользователя {#user-manual}

:::tip

В следующем тексте используется комплект CM1 для обозначения CM1+CM1-IO.

:::

<span id="flash-tools" className="armsom-section-anchor" />

### Подготовка инструмента {#tool-preparation}

Подготовьте блок питания. Для загрузки выберите встроенную память NAND или карту microSD. Остальное оборудование зависит от способа работы.

| Сценарий | Что подготовить |
| --- | --- |
| Питание комплекта | CM1 + CM1-IO V1.1 и блок питания (12 V DC, 2 A). Нужен цилиндрический штекер с наружным диаметром 5,5 мм, подходящий к центральному штырю гнезда диаметром 2,0 мм. |
| Запись во встроенную память NAND | Подключите порт USB-C на CM1 к компьютеру кабелем USB-C с передачей данных. Оставьте питание включённым во время записи. |
| Загрузка с microSD | Карта microSD (TF) объёмом от 8 ГБ, класса 10 или выше, и картридер. |
| Дополнительное оборудование | Для последовательной консоли нужен адаптер USB–TTL. По необходимости подготовьте кабель Ethernet, ЖК-дисплей, аудиокабель для разъёма 0,8 мм или наушники со штекером 3,5 мм. |

ArmSoM проверила карты SanDisk: microSD на 32 ГБ для разработки, карты на 32 ГБ для видеорегистраторов и систем наблюдения для непрерывной работы, 8 ГБ Class 10 и 128 ГБ Class 10 microSDXC (48 МБ/с).

#### Аксессуары {#accessories}

Наши официальные аксессуары, разработанные для комплекта ArmSoM-CM1, призваны помочь вам добиться максимальной производительности вашего компьютера.

<div class="cards">
<a href="./armsom-display-7-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-7hd.png')} alt="ArmSoM Display 7 HD"/>
    </div>
    <div class="card-content">
        <h2>Дисплей-7-hd</h2>
        <p>Сенсорный дисплей размером 7 дюймов подходит для интерактивных проектов, таких как развлекательные системы и информационные панели.</p>
    </div>
</div>
</a>
</div>

### Питание {#power-supply}

При использовании комплекта подключите источник постоянного тока 12 В к круглому разъёму питания на плате CM1-IO. При отдельном использовании модуля CM1 на его разъём USB-C можно подать 5 В.

### Способы записи образа {#selection-of-burning-method}

<FlashOptions model="cm1" />

## Проверка интерфейсов и производительности {#interface-usage}

Если вы используете комплект CM1 впервые, ознакомьтесь с описанием каждого продукта. [аппаратный интерфейс](#cm1-io-hardware-interface).

Если вы вошли в Buildroot как `root`, вводите приведённые ниже команды без `sudo`.

### Отладочный порт {#debug-port}


<img src="/img/cm/armsom-cm1-debug.png" alt="CM1-IO USB to TTL serial connection" width="400" style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

Подключите последовательный кабель USB к TTL, как показано ниже:

| CM1-ИО       | подключить  | порт |
| --------------- | ----- | ------ |
| **GND** (контактный номер 6) | ---> | GND |
| **TX** (контактный номер 8)  | ---> | RX |
| **RX** (контактный номер 10) | ---> | TX |

ПК также может подключаться к интерфейсу Type-C для отладки adb.

### gmac {#gmac}

1. Сначала вставьте один конец кабеля Ethernet в интерфейс Ethernet комплекта CM1, подключите другой конец кабеля к маршрутизатору и убедитесь, что сеть беспрепятственна.
2. После запуска системы она автоматически назначит IP-адрес карте Ethernet через DHCP, без необходимости какой-либо другой настройки.
3. Команда для просмотра IP-адресов в системе Linux комплекта CM1 выглядит следующим образом.
```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
2: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN group default qlen 10
    link/can
3: eth0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 16:b1:42:f4:f6:69 brd ff:ff:ff:ff:ff:ff
4: eth1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 32:81:2f:73:98:c8 brd ff:ff:ff:ff:ff:ff
5: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether cc:64:1a:61:e9:b5 brd ff:ff:ff:ff:ff:ff
```

4. Используйте инструмент ping, чтобы определить, подключена ли сеть.

Команда для проверки сетевого подключения выглядит следующим образом. Команду ping можно прервать, нажав сочетание клавиш Ctrl+C.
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

### WIFI {#wifi}

#### WI-FI станция {#wifi-station}

Режим Wi-Fi Station — это режим работы, который позволяет устройству Wi-Fi подключаться к сети Wi-Fi и взаимодействовать с другими устройствами.

<details className="armsom-terminal-details">
<summary>Просмотр полных команд и вывода терминала</summary>

```bash
armsom@armsom:~$ sudo ifconfig wlan0 up #Open wlan0
armsom@armsom:~$ ifconfig -a
armsom@armsom:~$ ifconfig -a
can0 Link encap:UNSPEC HWaddr 00-00-00-00-00-00-00-00-00-00-00-00-00-00-00-00
NOARP MTU:16 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:10
RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:45

eth0 Link encap:Ethernet HWaddr 9E:3C:0C:CC:4D:1D
UP BROADCAST MULTICAST MTU:1500 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000
RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:54 Base address:0x2000

eth1 Link encap:Ethernet HWaddr A2:3C:0C:CC:4D:1D
UP BROADCAST MULTICAST MTU:1500 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000 RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:56 Base address:0x2000

lo Link encap:Local Loopback
inet addr:127.0.0.1 Mask:255.0.0.0
UP LOOPBACK RUNNING MTU:65536 Metric:1
RX packets:578 errors:0 dropped:0 overruns:0 frame:0
TX packets:578 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000
RX bytes:28940 (28.2 KiB) TX bytes:28940 (28.2 KiB)

wlan0 Link encap:Ethernet HWaddr CC:64:1A:61:E8:19
BROADCAST MULTICAST MTU:1500 Metric: 1
RX packets: 0 errors: 0 dropped: 0 overruns: 0 frame: 0
TX packets: 0 errors: 0 dropped: 0 overruns: 0 carrier: 0
collisions: 0 txqueuelen: 1000
RX bytes: 0 (0.0 B) TX bytes: 0 (0.0 B)
armsom@armsom:~$ connmanctl #Enter the Wi-Fi console
connmanctl> enable wifi #Enable Wi-Fi, enabled by default
connmanctl> agent on #Turn on the agent
connmanctl> scan wifi #Turn on Wi-Fi scanning, supports multiple scans
connmanctl> services #List scanned Wi-Fi networks
connmanctl> services
 TP-Link_210A         wifi_cc641a61e819_54502d4c696e6b5f32313041_managed_psk
    lulu                 wifi_cc641a61e819_6c756c75_managed_psk
    Triductor_5GAp       wifi_cc641a61e819_547269647563746f725f35474170_managed_none
    OrayBox-2.4G-FD5C    wifi_cc641a61e819_4f726179426f782d322e34472d46443543_managed_none
    R4R-2G               wifi_cc641a61e819_5234522d3247_managed_psk
                         wifi_cc641a61e819_hidden_managed_psk
    R3mini_Router2G      wifi_cc641a61e819_52336d696e695f526f757465723247_managed_psk
    R4R-5G               wifi_cc641a61e819_5234522d3547_managed_psk
    lulu_5G              wifi_cc641a61e819_6c756c755f3547_managed_psk
    OrayBox-5G-FD5C      wifi_cc641a61e819_4f726179426f782d35472d46443543_managed_none
    ydtx                 wifi_cc641a61e819_79647478_managed_psk
    Tri_Mesh_FH_         wifi_cc641a61e819_5472695f4d6573685f46485f_managed_psk
    Triductor_2GAp       wifi_cc641a61e819_547269647563746f725f32474170_managed_none
    R3mini_Router5G      wifi_cc641a61e819_52336d696e695f526f757465723547_managed_psk
    DIRECT-a4-HP M227f LaserJet wifi_cc641a61e819_4449524543542d61342d4850204d32323766204c617365724a6574_managed_psk
    CFG_2G               wifi_cc641a61e819_4346475f3247_managed_psk
                         wifi_cc641a61e819_hidden_managed_none
    Kingstar-Lo          wifi_cc641a61e819_4b696e67737461722d4c6f_managed_psk
    jachunfree_5         wifi_cc641a61e819_6a616368756e667265655f35_managed_psk
    ChinaNet-mbCu-5G     wifi_cc641a61e819_4368696e614e65742d6d6243752d3547_managed_psk
    HH-V-1               wifi_cc641a61e819_48482d562d31_managed_psk
    ChinaNet-2MNZ        wifi_cc641a61e819_4368696e614e65742d324d4e5a_managed_psk
    ChinaNet-AtTi        wifi_cc641a61e819_4368696e614e65742d41745469_managed_psk
    ChinaNet-mbCu        wifi_cc641a61e819_4368696e614e65742d6d624375_managed_psk
    recynova             wifi_cc641a61e819_726563796e6f7661_managed_psk
    DIRECT-sk-HUAWEI PixLab X1 wifi_cc641a61e819_4449524543542d736b2d485541574549205069784c6162205831_managed_psk
    ChinaNet-AtTi-5G     wifi_cc641a61e819_4368696e614e65742d417454692d3547_managed_psk
    recynova-5G          wifi_cc641a61e819_726563796e6f76612d3547_managed_psk
    Eureka-office        wifi_cc641a61e819_457572656b612d6f6666696365_managed_psk
    BTWIFI6-042426       wifi_cc641a61e819_425457494649362d303432343236_managed_psk
    Eureka-guest         wifi_cc641a61e819_457572656b612d6775657374_managed_psk
    ACCO-TEST            wifi_cc641a61e819_4143434f2d54455354_managed_psk
    Kingstar-Lo-5G       wifi_cc641a61e819_4b696e67737461722d4c6f2d3547_managed_psk
    jachun_link5g        wifi_cc641a61e819_6a616368756e5f6c696e6b3567_managed_psk
    ChinaNet-Ns24        wifi_cc641a61e819_4368696e614e65742d4e733234_managed_psk
    CMCC-YM6M            wifi_cc641a61e819_434d43432d594d364d_managed_none
```

</details>
В отсканированном списке Wi-Fi используйте Connect XXXX для подключения.

```bash
connmanctl> connect wifi_cc641a61e819_79647478_managed_psk
connmanctl> exit #Exit the terminal.
```
После успешного подключения используйте команду ifconfig, чтобы просмотреть IP-адрес, полученный wlan0.

```bash
armsom@armsom:~$ ping www.baidu.com
```

### BT {#bt}

**1. Посмотреть Bluetooth**

```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: USB
        BD Address: CC:64:1A:61:E9:B6  ACL MTU: 1021:6  SCO MTU: 255:12
        UP RUNNING
        RX bytes:824 acl:0 sco:0 events:63 errors:0
        TX bytes:2289 acl:0 sco:0 commands:63 errors:0
        Features: 0xff 0xff 0xff 0xfa 0xdb 0xbf 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV2 HV3
        Link policy: RSWITCH HOLD SNIFF PARK
        Link mode: PERIPHERAL ACCEPT
        Name: 'BlueZ 5.77'
        Class: 0x000414
        Service Classes: Unspecified
        Device Class: Audio/Video, Loudspeaker
        HCI Version: 5.2 (0xb)  Revision: 0xddc8
        LMP Version: 5.2 (0xb)  Subversion: 0x1141
        Manufacturer: Realtek Semiconductor Corporation (93)
```
**Bluetoothctl**
```bash
armsom@armsom:~$ bluetoothctl
```
**Введите следующую команду для подключения**
```bash
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair yourDeviceMAC
```

### USB {#usb}

**USB хранилище**
1. Сначала вставьте флэш-накопитель USB или портативный жесткий диск USB в интерфейс USB комплекта CM1.
2. Если вы можете увидеть выходные данные sdX, выполнив следующую команду, это означает, что распознавание диска USB прошло успешно.
```
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. Команду mount можно использовать для монтирования диска USB в /mnt, а затем можно просмотреть файлы на диске USB.

```
armsom@armsom:~$ sudo mount /dev/sda1 /mnt
```

4. После установки можно использовать `df - h` команда для просмотра использования емкости и точек подключения флэш-накопителя USB

```
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /mnt
```

### аудио {#audio}

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1-sound.png" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1-sound.png" alt="CM1-IO audio wiring" loading="lazy" /></a><figcaption>Аудиопроводка CM1-IO · Нажмите, чтобы просмотреть изображение</figcaption></figure>
Проверьте звуковую карту в системе.

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchiprk730 [rockchip-rk730], device 0: dailink-multicodecs HiFi-0 [dailink-multicodecs HiFi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

звукозапись
```bash
arecord -D hw:0,0 -f S16_LE -t wav -c2 -r 16000 -d 5 /userdata/t.wav
```

воспроизведение
```bash
aplay /userdata/t.wav
```

## Заявление о долговечности продукта {#product-longevity-statement}

ArmSoM-CM1 будут производиться как минимум до 2035 июля.

## Приобретение образцов {#purchase-samples}

ArmSoM Независимый сайт: [https://item.taobao.com/item.htm?ft=t&id=965592864051](https://item.taobao.com/item.htm?ft=t&id=965592864051)

ArmSoM Официальный магазин AliExpress:

ArmSoM Официальный магазин Taobao: [https://item.taobao.com/item.htm?ft=t&id=965592864051](https://item.taobao.com/item.htm?ft=t&id=965592864051)

Для OEM и ODM, пожалуйста, свяжитесь с: sales@armsom.org

## Важные примечания {#important-notes}

:::caution
осторожно [Защита от электростатического разряда (ESD)]
1. Прежде чем прикасаться к устройству, всегда надевайте антистатический браслет или принимайте меры предосторожности от электростатического разряда, чтобы предотвратить повреждение.
2. Сборку следует выполнять в среде, контролируемой электростатическим разрядом. Избегайте эксплуатации в сухих условиях и с низкой влажностью.
3. Когда устройство не используется, храните его в антистатическом пакете в помещении с контролируемой температурой и низкой влажностью.
4. Избегайте трения или столкновений при обращении с устройством, чтобы предотвратить образование статического электричества.
5. Берите устройство за края, избегая прямого контакта с микросхемами материнской платы.
6. Не подключайте и не отключайте кабели или другие устройства, когда система включена, чтобы избежать повреждений из-за скачков тока.
7. Перед подключением/отключением интерфейсов расширения GPIO/MIPI выключите устройство и отсоедините кабель питания.

:::

:::danger [Управление температурным режимом]

Без эффективных мер охлаждения температура поверхности основного SoC может превышать 60°C. Избегайте прямого контакта с SoC и окружающими силовыми индукторами, чтобы предотвратить ожоги. Обеспечьте достаточную вентиляцию вокруг устройства во время работы. Не размещайте SBC под прямыми солнечными лучами. Рекомендуется использовать официальный [Комплект охлаждающего вентилятора и радиатора](./sige-active-cooling-kit) или [Чехол своими руками](./sige-diy-case1)или подходящие решения для охлаждения сторонних производителей для обеспечения оптимальных тепловых характеристик.

:::
