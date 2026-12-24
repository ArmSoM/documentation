---
title: "ArmSoM Forge1 RK3506J — образы Linux и руководство"
description: "Выберите образ Buildroot для SD или NAND, найдите дерево устройств RK3506J в основном дереве Linux и проверьте версию ядра и сетевые интерфейсы."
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

<ProductIntro model="forge1" title="ArmSoM Forge1 — оборудование и Linux" />

[Характеристики платы и расположение разъёмов](https://www.armsom.org/ru/armsom-forge1) · [Основное ядро Linux и SDK ArmSoM](#linux-support) · [Скачать образы](#flash-images)

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Обзор   {#overview}
Forge1​​ — это продукт промышленного уровня, работающий на базе трёхъядерного прикладного процессора RK3506J Cortex-A7​​. Работая в диапазоне температур от -40℃ до 85℃​​, он специально разработан для промышленных шлюзов, HMI (человеко-машинных интерфейсов), ПЛК (программируемых логических контроллеров), портативных POS-устройств (точек продаж) и приложений отображения/управления бытовой техникой.

Встроенный аппаратный движок 2D и механизм вывода на дисплей минимизируют нагрузку на процессор, обеспечивая соответствие строгим требованиям к рендерингу графики.

Благодаря обширному набору периферийных интерфейсов, в том числе RS485, USB2, RMII (интерфейс с уменьшенной независимостью от носителя), CAN (сеть контроллера), DSMC (микроконтроллер цифровых сигналов), Flexbus и многие другие, он удовлетворяет разнообразные потребности разработки приложений, одновременно снижая сложность оборудования и затраты на разработку.

![ArmSoM-Forge1](/img/forge/forge1-banner-en.jpg)

<div className="armsom-image-caption">ArmSoM-Forge1</div>

## Руководство пользователя Forge1 {#forge1-user-manual}

<a href="#product-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>Руководство пользователя Forge1</h2>
            <p>Как начать работу со своим Forge1</p>
        </div>
    </div>
</a>

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Информация об оборудовании   {#hardware-information}

### Аппаратные интерфейсы   {#hardware-interfaces}
![armsom-forge1-front-back](/img/forge/armsom-forge1-layout.jpg)  

<div className="armsom-image-caption">Armsom-Forge1-перед-зад</div>


### Технические характеристики оборудования   {#hardware-specifications}

<table>  
    <thead>  
        <tr>  
            <th>Категория</th>  
            <th>Технические характеристики</th>  
        </tr>  
    </thead>  
    <tbody align="left">  
        <tr>  
            <th>SoC</th>
            <th><li>РокЧип RK3506J</li></th>  
        </tr>  
        <tr>  
            <th>CPU</th>  
            <th><li>RK3506 Трехъядерный процессор Cortex-A7</li></th>  
        </tr>  
        <tr>  
            <th>GPU</th>  
            <th><li>2D Графический движок</li><li>Встроенное высокопроизводительное аппаратное ускорение 2D.</li></th>  
        </tr>  
        <tr>  
            <th>Память</th>  
            <th><li>512MB DDR3L</li></th>  
        </tr>  
        <tr>  
            <th>Хранение</th>  
            <th><li>512MB NAND</li><li>Поддержка расширения карты microSD</li></th>
        </tr>  
        <tr>  
            <th>сеть</th>  
            <th><li>2 × 100M Ethernet</li></th>  
        </tr>  
        <tr>  
            <th>Видеовыход</th>  
            <th><li>1 x MIPI DSI (2Путь 1.5Gbps)</li></th>  
        </tr>  
        <tr>  
            <th>Аудио</th>  
            <th><li>1 × Динамик</li><li>1 × МИК</li></th>  
        </tr>  
        <tr>  
            <th>USB Интерфейсы</th>  
            <th><li>1 × Тип C (только питание и программирование)</li>  
            <li>1 × USB2.0 ХОСТ</li></th>  
        </tr>  
        <tr>  
            <th>40-ПИН-код</th>  
            <th><li>Частично совместим с контактом Raspberry Pi 40 для подключения периферийных устройств.</li><li>Поддерживает UART/SPI/I2C/I2S/PWM/5V Power/3.3V Power</li></th>  
        </tr>  
        <tr>  
            <th>Источник питания</th>  
            <th><li>Вход постоянного тока 12V/1A</li><li>Типc 5V/2A</li></th>  
        </tr>  
        <tr>  
            <th>Кнопки</th>  
            <th><li>1x Maskrom Key (переход в режим прошивки Maskrom)</li></th>  
        </tr>  
        <tr>  
            <th>OS</th>  
            <th><li>Официально поддерживается Rockchip: Buildroot</li><li>Другие изображения: Ubuntu, Debian, Armbian</li></th>
        </tr>  
        <tr>  
            <th>Размеры</th>  
            <th><li>92 mm x 62mm</li></th>  
        </tr>  
        <tr>  
            <th>Рабочая температура</th>  
            <th><li>-40℃ ~ 85℃</li></th>  
        </tr>  
    </tbody>  
</table>  

### RK3506J Блок-схема   {#rk3506j-block-diagram}
<details>  
    <summary>  
      RK3506J Блок-схема  
    </summary>  
        <img  
  src="/img/forge/rk3506j.png"  
  alt="rk3506j block diagram"  
  className="session-details-live-video"/>  
</details>  

### Определения выводов   {#pin-definitions}
<details>
    <summary>
     40-PIN-заголовок (2.54mm)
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
    14-PIN-заголовок (2.54mm)
    </summary>

| Пин-код  | Назначение   | Описание                          | Пин-код  | Назначение   | Описание                          |
    :--------: | :---------: | :--------: |  :--------: |  :--------: |  :--------: | 
| 1    | RS485_A      | Дифференциальный сигнал RS485 (положительный) | 2    | RS485_B      | Дифференциальный сигнал RS485 (отрицательный) |
| 3    | CAN_L        | CAN Низкий дифференциал шины             | 4    | CAN_H        | CAN Высокий дифференциал шины            |
| 5    | GND          | Системное заземление                        | 6    | GND          | Системное заземление (резервированная конструкция)     |
| 7    | MICIN_P      | Вход микрофона, положительный (дифференциальный) | 8    | MICIN_N      | Микрофонный вход, отрицательный (дифференциальный) |
| 9    | MICIN_P      | Положительный вход микрофона (альтернативный канал) | 10   | MICIN_N      | Минусовый вход микрофона (альтернативный канал) |
| 11   | GND          | Земля аудиосигнала                  | 12   | VBAT_RTC     | Вход питания от батареи RTC              |
| 13   | SPK_P        | Положительный выход динамика (дифференциальный привод) | 14   | SPK_N        | Выход динамика, отрицательный (дифференциальный привод) |

</details>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ресурсы для разработки   {#development-resources}

### Исходный код SDK {#sdk-source-code}

<SdkSourceCards model="forge1" />

### Основное ядро Linux и SDK ArmSoM {#linux-support}

**Первый запуск** — Выберите образ Buildroot для Forge1 под ваш носитель (SD или NAND). Оба образа используют Linux 6.1. Используйте ядро и дерево устройств из одного комплекта.

**Разработка на основном ядре** — В основное дерево Linux включён файл [`rk3506j-armsom-forge1.dts`](https://github.com/torvalds/linux/blob/master/arch/arm/boot/dts/rockchip/rk3506j-armsom-forge1.dts). В нём описаны два контроллера Ethernet, SPI NAND, интерфейс SD и UART0. Проверьте USB, CAN, RS485 и дисплей на своей ревизии платы с выбранным ядром.

**Проверка работающей системы** — В терминале платы проверьте версию ядра, модель из загруженного дерева устройств и список сетевых интерфейсов. По модели нельзя определить происхождение ядра. Проверьте соединение на каждом порту отдельно.

```sh
uname -r
cat /proc/device-tree/model && echo
ls /sys/class/net
```

<span id="flash-images" className="armsom-section-anchor" />

### Официальное изображение {#official-image}

ArmSoM упорядочивает свои официальные изображения по доскам. На Google Диске откройте `ArmSoM-Forge1/software` чтобы найти Forge1 изображений. [Руководство по перепрошивке изображения](/getting-start/flash-img)

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" className="btn">
  <span>Ссылка на Google Диск</span>
</a>

| Логотип | Образ системы | Скачать |
| :---: | :---: | :---: |
| ![Buildroot](/img/forge/buildroot-logo.png) | **Buildroot для Forge1**<br/>Linux 6.1 изображения для SD-карт или флэш-памяти NAND. SDK поддерживает LVGL, RT-Thread 4.1, приложения без ОС и гетерогенную многопроцессорную обработку (AMP), а также включает исправления в реальном времени для PREEMPT_RT и Xenomai. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu для Forge1**<br/>Выберите изображение Ubuntu для своего выпуска в папке продукта Forge1 на Google Диске. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Debian](/img/sige/debian12-1.png) | **Debian для Forge1**<br/>Проверьте имена файлов в папке продукта Forge1 на наличие доступных выпусков Debian и вариантов для настольных компьютеров. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Сторонняя система {#third-party-system}

| Логотип | Описание | Скачать |
| :---: | :---: | :---: |
| ![Armbian](/img/armbian-logo.png) | **Armbian для Forge1**<br/>Armbian — это фреймворк для создания образов Linux для одноплатных компьютеров. Он сочетает в себе ядро ​​для конкретной платы и выбор пользовательского пространства для создания загрузочной системы. Предварительно созданные изображения на основе Debian или Ubuntu доступны для Forge1. | [Armbian Forge1 загрузок](https://armbian.com/boards/armsom-forge1) |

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
                <h2>Forge1 СЧ</h2>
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
            <h2>Forge1 СМД</h2>
        </div>
    </div>
</a>
</div>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Руководство пользователя   {#user-manual}

<span id="flash-tools" className="armsom-section-anchor" />

### Подготовка инструментов {#tools-preparation}

Подготовьте плату ArmSoM-Forge1, выберите один способ питания и носитель для загрузки системы.

| Задача | Что понадобится |
| --- | --- |
| Питание (один вариант) | Адаптер постоянного тока 12 В (наружный диаметр штекера 5,5 мм, диаметр центрального штырька гнезда J1 — 2,0 мм) или блок питания USB-C 5 В / 2 А. |
| Загрузка с microSD | Карта microSD (TF) с образом системы, объёмом не менее 8 ГБ и классом скорости не ниже Class 10. Для самостоятельной записи образа понадобятся компьютер и кардридер. |
| Загрузка со встроенного накопителя | Используйте накопитель, установленный на плате. Для записи образа соедините компьютер с портом программирования USB-C на Forge1 кабелем USB-C с поддержкой передачи данных. |

**Дополнительное оборудование**

| Задача | Что понадобится |
| --- | --- |
| Последовательная консоль | Кабель USB–TTL для просмотра журнала загрузки и доступа к консоли. |
| Проводная сеть | Кабель Ethernet для подключения Forge1 к маршрутизатору или коммутатору. |

#### Аксессуары {#accessories}
Мы разработали официальный аксессуар ArmSoM-Sige​​, который поможет вам добиться оптимальной производительности вашего компьютера.

<div class="cards">
  <a href="./armsom-display-7-hd" class="card-link">
    <div class="card">
      <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-7hd.png')} alt="Card Image"/>
      </div>
      <div class="card-content">
        <h2>Дисплей-7-HD</h2>
        <p>Сенсорный дисплей размером 7 дюймов, предназначенный для интерактивных проектов, таких как развлекательные системы и информационные панели.</p>
      </div>
    </div>
  </a>
</div>

<span id="doc-section-5" className="armsom-section-anchor" />

### Способы записи образа {#image-flashing}

<FlashOptions model="forge1" />

<span id="doc-section-6" className="armsom-section-anchor" />

## Проверка интерфейсов и производительности {#interface-usage}

Если вы впервые используете продукт ArmSoM-Forge1, ознакомьтесь с его аппаратными интерфейсами, чтобы лучше понять последующее содержимое.  

| Аппаратный интерфейс | [Forge1](./armsom-forge1#hardware-interfaces) |  
|--------------------|-----------------------------------------------|  

### Отладка серийного номера    {#debug-serial}
Подключите последовательный кабель USB-TTL, как показано ниже:  

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)  

<div className="armsom-image-caption">вооружение-sige7-отладка</div>


| Forge1 Пин       | Подключение | Последовательный модуль |  
|------------------|------------|---------------|  
| **GND** (Пин-код 6)  | →          | GND           |  
| **TX** (Пин-код 8)   | →          | RX            |  
| **RX** (Пин-код 10)  | →          | TX            |  

### Ethernet   {#ethernet}
1. Подключите один конец кабеля Ethernet к порту Ethernet Forge1, а другой конец — к маршрутизатору. Убедитесь, что сеть доступна.  
2. Система автоматически назначит IP-адрес интерфейсу Ethernet через DHCP при запуске.  
3. Чтобы просмотреть IP-адрес в системе Forge1 Linux:  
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

4. Используйте `ping` команда для проверки сетевого подключения (нажмите `Ctrl+C` для выхода):  
```bash  
armsom@armsom:~$ ping www.baidu.com
PING www.baidu.com (183.2.172.17): 56 data bytes  
64 bytes from 183.2.172.17: seq=0 ttl=52 time=10.838 ms  
...  
^C  
--- www.baidu.com ping statistics ---  
6 packets transmitted, 6 received, 0% packet loss  
```  

### USB Интерфейс   {#usb-interface}
| Модель   | Forge1 |  
|---------|--------|  
| **USB** | 1× Type-C (PD и программирование), 1× USB 2.0 ХОСТ |  

**Тестирование USB устройств хранения данных**  
1. Вставьте флэш-накопитель USB или внешний жесткий диск в порт USB устройства Forge1.  
2. Проверьте обнаружение с помощью:  
```bash  
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name  
   8        0  122880000 sda  
```  
3. Подключите диск USB:  
```bash  
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```  
4. Проверьте использование и точку монтирования:  
```bash  
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test  
```  

### Аудио   {#audio}
**Получение списка аудиоустройств**  
```bash  
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****  
card 0: rockchiprk730 [rockchip-rk730], device 0: dailink-multicodecs HiFi-0  
```  

**Запись**  
```bash  
arecord -D hw:0,0 -f S16_LE -t wav -c2 -r 16000 -d 3 t.wav  
```  

**Воспроизведение**  
```bash  
aplay t.wav  
```  

### RTC   {#rtc}
• Forge1 включает **LK8563S RTC IC**.  
• Вставьте батарею RTC с контактом 2 для питания часов реального времени.  

**Проверьте устройство RTC**  
```bash  
armsom@armsom:~$ sudo dmesg | grep rtc
[    6.407133] rtc-hym8563 6-0051: registered as rtc0  
```  

**Синхронизировать системное время с RTC**  
```bash  
armsom@armsom:~$ sudo hwclock -r                # Read RTC time
armsom@armsom:~$ sudo hwclock -w                # Write system time to RTC
armsom@armsom:~$ sudo poweroff
```  

**Проверка после повторного подключения**  
После повторного подключения батареи RTC:  
```bash  
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:35:40.461910+00:00  
armsom@armsom:~$ date
Fri Nov 3 10:36:01 UTC 2023  
```  

### MIPI ДСИ   {#mipi-dsi}
**Максимальное разрешение**: 1280x1280@60fps.  

![armsom-forge1-display](/img/forge/armsom-forge1-display.jpg)

<div className="armsom-image-caption">арсом-forge1-дисплей</div>


### CAN ФД   {#can-fd}
**Получение списка сетевых интерфейсов**  
```bash  
armsom@armsom:~$ ifconfig -a
can0: <NOARP,MTU=16> ...  
```  

**CAN Конфигурация**  
```bash  
ip link set can0 down  
ip link set can0 type can bitrate 1000000 dbitrate 3000000 fd on  
ip -details link show can0  
ip link set can0 up  
```  

**CAN Тестирование ФД**  
• **Отправить стандартный кадр**:  
  ```bash  
  cansend can0 123##1DEADBEEF  
  ```  
• **Отправить расширенный кадр**:  
  ```bash  
  cansend can0 00000123##1DEADBEEF  
  ```  
• **Мониторинг CAN Сообщений**:  
  ```bash  
  candump can0 &  
  ```  

## Сертификат продукта {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

## Доступность   {#availability}
Модель **Forge1** будет оставаться в производстве, по крайней мере, до тех пор, пока **Май 2035**.

## Приобретение образцов {#purchase-samples}
ArmSoM Официальный сайт: [https://www.armsom.org/product-page/forge1](https://www.armsom.org/product-page/forge1)

ArmSoM Официальный магазин AliExpress: [https://aliexpress.com/item/3256807356692995.html](https://aliexpress.com/item/3256807356692995.html) 

ArmSoM Официальный магазин Taobao: [https://item.taobao.com/item.htm?id=895906881225](https://item.taobao.com/item.htm?id=895906881225)

Для OEM и ODM, пожалуйста, свяжитесь с: sales@armsom.org

## Что другие говорят о Forge1? {#what-do-others-say-about-the-forge1}

- [CNX](https://www.cnx-software.com/2025/03/26/armsom-forge1-industrial-rockchip-rk3506j-sbc/): $23 ArmSoM Forge1 промышленный SBC работает на базе Rockchip RK3506J SoC
- [Итсфосс](https://news.itsfoss.com/armsom-forge1/): ArmSoM Forge1 выглядит как универсальное решение для встраиваемых и мультимедийных приложений
- [лаборатория электроники](https://www.electronics-lab.com/armsom-forge1-sbc-features-rockchip-rk3506j-soc-with-cortex-a7-m0-cores-for-industrial-and-audio-applications/): ArmSoM Forge1 Функции SBC Rockchip RK3506J SoC с ядрами Cortex-A7/M0 для промышленных и аудиоприложений
- [блокнотпроверка](https://www.notebookcheck.com/Forge1-Neue-IoT-Alternative-zum-Raspberry-Pi-startet-guenstig.986743.0.html):Forge1: Новая альтернатива IoT для Raspberry Pi, стартовавшая
- [таофмак](https://taoofmac.com/space/reviews/2025/07/26/2145)：АрмСом Forge1
- [Платима Тинкерс](https://www.youtube.com/watch?v=dwth8_nQvG4): ArmSoM Forge1 и Sige7 — лучший ARM SBC, который я когда-либо тестировал!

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
