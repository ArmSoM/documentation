---
title: "ArmSoM P2 Pro | RK3308 Документация платы разработки аудио и Интернета вещей"
description: "ArmSoM-P2pro оснащен процессором Rockchip RK3308B-S, который оснащен 64-битным четырехъядерным процессором ARM Cortex-A35, USB, Ethernet, Bluetooth, беспроводной связью и механизмом обнаружения голоса. Благодаря богатым аудиоинтерфейсам (таким как MIC/PDM/SPDIF/I2S),RK3308 — идеальный продукт для IoT и голосовых приложений." 
keywords: [armsom, armsom-p2pro, rockchip, open source router，open source hardware]
sidebar_label: "P2pro"
sidebar_position: 12
slug: /armsom-p2pro
image: /img/link/p2pro.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
---

# Введение продукта {#product-introduction}

Давайте познакомимся с P2pro за 5 минут.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">Обзор</a><a href="#doc-section-2">Аппаратное обеспечение</a><a href="#doc-section-3">Ресурсы</a><a href="#doc-section-4">Руководство пользователя</a><a href="#doc-section-5">Приобретение образцов</a><a href="#doc-section-6">Что другие говорят о P2 pro?</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## Обзор {#overview}

ArmSoM-P2pro оснащен процессором Rockchip RK3308B-S, который оснащен 64-битным четырехъядерным процессором ARM Cortex-A35, USB, Ethernet, Bluetooth, беспроводной связью и механизмом обнаружения голоса. Благодаря богатым аудиоинтерфейсам (таким как MIC/PDM/SPDIF/I2S),RK3308 — идеальный продукт для IoT и голосовых приложений. ArmSoM-p2pro использует 512MB ОЗУ DDR3 и использует eMMC (опционально) или SD-карту в качестве хранилища операционной системы.

![ArmSoM-P2pro](/img/link/p2pro.jpg)

<div className="armsom-image-caption">ArmSoM-P2pro</div>


### Ключевые параметры {#key-parameters}

- **SoC**: Rockchip RK3308
- **CPU**: Четырехъядерный процессор ARM Cortex-A35@ 1.2GHz, 28нм
- **RAM**: 512MB DDR3
- **Вспышка**: 8GB eMMC, необязательно
- **Wi-Fi и Bluetooth**: 802.11 a/b/g/n/ac и BT5.0 (AP6256)
- **Рабочее напряжение**: Широкий диапазон входного напряжения, 5V (допуск по напряжению ±5%)  
- **Рабочая температура**: 0°C ~ 70°C
- **Операционная система**: 
  - **Официальная поддержка Rockchip**: Debian11, Buildroot
  - **Сторонняя поддержка**: istoreos (openwrt)
- **Вес**: 42g
- **Размер**: 52.5mm × 65mm 

<span id="doc-section-2" className="armsom-section-anchor" />

## Аппаратное обеспечение {#hardware}

### Аппаратный интерфейс {#hardware-interface}

![armsom-p2pro-layout](/img/link/armsom-p2pro-layout.png)  

<div className="armsom-image-caption">Armom-p2pro-макет</div>


:::tip

Модуль PoE и модуль eMMC P2pro являются дополнительными аксессуарами.

:::

### Блок-схема rk3308b-s {#rk3308b-s-block-diagram}

<details>
    <summary>
      Блок-схема rk3308b-s
    </summary>
    <img
  src="/img/sige/rk3308b-s.png"
  alt="rk3308b-s block diagram"
  className="session-details-live-video"/>
</details>

### Спецификация оборудования   {#hardware-spec}

<details>
    <summary>
      Спецификация оборудования P2pro
    </summary>

|         Модель         |                        ArmSoM-p2 про                         |
| :-------------------: | :----------------------------------------------------------: |
|          SoC          |                      РокЧип RK3308B-S                      |
|          CPU          |               Четырехъядерный процессор ARM Cortex-A35@1.3GHz                |
|          RAM          |                      256MB/512MB, DDR3                       |
|         Вспышка         |      8GB, eMMC необязательно. Поддержка расширения карты MicroSD      |
|      сеть       | 1x 100Мбит/с Ethernet (PoE опционально), 802.11 a/b/g/n/ac и BT5.0 (AP6256) |
|          USB          |                   1x USB 2.0, 1x USB Тип-C                   |
|      Аудиовход      |        8x MIC (40PIN-заголовок), 1x PDM/I2S (40PIN-заголовок)         |
|     Аудиовыход      | 2x Линейный выход (40PIN-разъем), 1x SPDIF-выход (40PIN-разъем), 1x Аудиоразъем |
|   Другие интерфейсы    | 1x SPI/UART(12PIN-заголовок),1x I2S(40PIN Заголовок;8канал,SDI=4CH,SDO=4CH),1x I2C(12PIN-заголовок),1x UART(12PIN Заголовок),2x PWM(12PIN-заголовок),1x АЦП (40PIN-заголовок) |
|        Кнопки        |              1x Кнопка сброса, 1x Кнопка восстановления              |
|          LED          |                         1x светодиод (RGB)                          |
|     Источник питания      |                      USB Тип-C (5V/2A)                       |
|          OS           |                 Debian11, Buildroot,истореос                 |
|      Размеры       |                        65mm x 52.5mm                         |
|        Вес         |                             30g                              |
| Рабочая температура |                          0°C ~ 70°C                          |

</details>


### Определение аппаратного контакта    {#hardware-pin-definition}

<details>
    <summary>
        40-ПИН GPIO
    </summary>
   
<div className='gpio_style'>

| GPIO номер |               Функция               |               Пин-код               |               Пин-код               |            Функция             | GPIO номер |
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
        12-ПИН GPIO
    </summary>
   
<div className='gpio_style'>

| GPIO номер |                           Функция                           |               Пин-код               |               Пин-код               |          Функция          | GPIO номер |
| :---------: | :----------------------------------------------------------: | :-----------------------------: | :-----------------------------: | :------------------------: | :---------: |
|     65      |                UART0_TX / GPIO2_A1 / SPI0_TX                 | <div className='green'>1</div>  | <div className='green'>2</div>  |    I2C1_SDA / GPIO0_B3     |     11      |
|     64      |                UART0_RX / GPIO2_A0 / SPI0_RX                 | <div className='green'>3</div>  | <div className='green'>4</div>  |    I2C1_SCL / GPIO0_B4     |     12      |
| 57 |           SPI2_CS / I2C0_SCL / GPIO1_D1 / UART1_TX           | <div className='green'>5</div>  |  <div className='red'>6</div>   |        VCC_IO +3.3V        | |
| 56 |          SPI2_CLK / I2C0_SDA / GPIO1_D0 / UART1_RX           | <div className='green'>7</div>  | <div className='black'>8</div>  |            GND             |             |
|     55      | JTAG_TMS / <div className='orange-txt'>UART2_TX_M0</div> / GPIO1_C7 / SPI2_TX | <div className='green'>9</div>  | <div className='green'>10</div> | ШИМ2 / GPIO0_B7 / I2C3_SDA |     15      |
|     54      | JTAG_TCK / <div className='orange-txt'>UART2_RX_M0</div> / GPIO1_C6 / SPI2_RX | <div className='green'>11</div> | <div className='green'>12</div> |  ШИМ3 / GPIO0_C0 / IR_RX   |     16      |
</div>   
  
</details>

<span id="doc-section-3" className="armsom-section-anchor" />

## Ресурсы {#resources}

### Исходный код {#source-code}

<div class="cards">
<a href="https://github.com/ArmSoM/armsom-p2pro-bsp" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Исходный код</h2>
            <p>Armbian Linux каркас сборки</p>
        </div>
    </div>
</a>
</div>

### Официальное изображение {#official-image}

Команда ArmSoM использует Debian Bullseye в качестве официальной операционной системы.[Как прошить изображение](https://docs.armsom.org/getting-start/flash-img)📤

#### Скачать {#download}

Следующие системы были протестированы и проверены официальным лицом ArmSoM:

Адрес сетевого диска: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Ссылка на Google Диск</span>
</a>

| логотип  | Описание  | Скачать|
|:--------: | :---------: | :--------:  | 
| ![Debian 11](/img/sige/debian11-1.png) | **Debian 11 для P2pro:** <br/>Debian 11 (Яблочко) изображения системы. Откройте соответствующую папку продукта на общем диске; Там перечислены доступные версии и варианты для настольных компьютеров. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Сторонняя система   {#third-party-system}

| логотип  | Описание  | Скачать|
|:--------: | :---------: | :--------:  | 
|Опенврт | **Openwrt для P2pro:** <br/>Openwrt — это модульная и автоматизированная встроенная система Linux с мощными сетевыми компонентами и масштабируемостью. |[Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

### Аппаратные ресурсы {#hardware-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>p2pro СЧ</h2>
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
            <h2>p2pro СМД</h2>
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
</div>
<br/>

:::tip
 История изменений версий
v1.0 — внутренняя версия (сейчас не разглашается)  
:::

<span id="doc-section-4" className="armsom-section-anchor" />

## Руководство пользователя {#user-manual}

Руководство пользователя P2pro помогает пользователям понять основные принципы использования и подготовительные работы, необходимые для P2pro. 

Его модель и версию оборудования можно найти на плате, когда вы приобрели P2pro.

В этой статье представлен максимально подробный обзор информации о продукте.

### Начало работы {#getting-started}

Прежде чем начать использовать ArmSoM-P2pro, подготовьте следующие предметы.

#### Подготовка инструмента {#tool-preparation}

* Основная плата P2pro
* Источник питания: USB Тип-C
  * Поддержка 5V/2A
* Установка системы (выберите один) 
  * Загрузка карты MicroSD/TF
    * Карта MicroSD/TF-карта класса 10 или выше, не менее 8GB SDHC и кард-ридер
    * Ниже приведены высокоскоростные TF-карты, протестированные и проверенные командой ArmSoM.
      * SanDisk 32GB TF (MicroSD) (рекомендуется разработчиком)
      * SanDisk 32GB TF (MicroSD) Специальная карта памяти для записи вождения и наблюдения за безопасностью (рекомендуется долгосрочная эксплуатация)
      * Sandisk TF 8G microSD класса 10
      * Sandisk TF 128G Class10 microSD XC TF 128G 48MB/S:
  * Встроенная загрузка eMMC  
    * USB Кабель для передачи данных Type-C, порт Typec P2pro, подключенный к компьютеру, запись изображения.

#### Дополнительные опции {#optional-options}

* Ethernet-кабель
  * P2pro поддерживает доступ Ethernet до 100M.
  * Сетевой кабель используется для подключения P2pro к локальной сети и Интернету.
* Беспроводной Wi-Fi
  * P2pro поддерживает беспроводной доступ в Интернет и поддерживает 802.11 a/b/g/n/ac и BT5.0 (AP6256)
* Аудиокабель
  * Вы можете воспроизводить звук через динамики или наушники, используя стандартный разъем 3.5 mm.
* Кабель передачи данных от USB-A до USB-C

### Изображение мигает  {#image-flashing}

<div class="cards">
    <a href="./getting-start/flash-img" class="card-link">
        <div class="card">
            <div class="icon">
                <i>🎇</i>
            </div>
            <div class="content">
                <h2>Флэш-образ системы</h2>
            </div>
        </div>
    </a>
</div>


### Настройка интерфейса  {#interface-setup}

Если вы впервые используете ArmSoM-P2pro, ознакомьтесь с [Периферийные интерфейсы](#Аппаратный интерфейс), чтобы лучше понять следующее.

#### 100M Ethernet   {#100m-ethernet}

Если вы используете проводной доступ Ethernet, вставьте сетевой кабель в порт RJ45 на ArmSoM-P2pro, при этом индикатор сетевого порта начнет мигать, указывая на правильность подключения оборудования.  

Настройка Ethernet вручную

- Переключиться на пользователя root  

```bash 
sudo su
```

- Проверьте, правильно ли работает Ethernet, с помощью команды ifconfig, и она отобразит eth0 сетевой карты и IP-адрес Ethernet. Кроме того, используйте инструмент ping, чтобы определить, подключена ли сеть.

```bash
ifconfig
ping www.baidu.com  
```

- Если не удается выполнить пинг, попробуйте

```bash 
$ sudo dhclient eth0
```

#### Отладка последовательного порта    {#debug-serial-port}

Расположение последовательного порта отладки — это контакты 9 и 11 разъема 12.

| P2pro           | Подключение | Последовательный модуль |
| --------------- | ---------- | ------------- |
| **GND** (контактный номер 8) | --->      | GND           |
| **TX** (контактный номер 9)  | --->      | RX            |
| **RX** (контактный номер 11) | --->      | TX            |

![armsom-p2pro-debug](/img/link/armsom-p2pro-debug.png)  

<div className="armsom-image-caption">арсом-p2pro-отладка</div>


#### WIFI {#wifi}
```
# 1. Open the WIFI
root@linaro-alip:/# nmcli r wifi on
# 2. Scan WIFI
root@linaro-alip:/# nmcli dev wifi
# 3. Connect to WIFI network
root@linaro-alip:/# nmcli dev wifi connect "wifi_name" password "wifi_password"
```

| p2pro Wi-Fi       | 2.4G  | 5G |
| --------------- | ----- | ------ |
| Debian | Передача 25 Mbps Приём 46 Mbps | Передача 130 Mbps Приём 132 Mbps  |
| Истореос  | Передача 131 Mbps Приём 130 Mbps | Передача 194 Mbps Приём 193 Mbps|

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

#### Аудио {#audio}

**Просмотр звуковых карт в системе: ** 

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

**играть музыку**

```
root@linaro-alip:/# aplay -D plughw:0,0  ./usr/share/sounds/alsa/Rear_Right.wav
```

#### USB Интерфейс   {#usb-interface}

ArmSoM-P2pro предоставляет порт USB 2.0.

#### Микрофонный интерфейс {#mic-interface}

![armsom-p2pro-8mic](/img/link/armsom-p2pro-8mic.jpg)

<div className="armsom-image-caption">Armsom-p2pro-8mic</div>


**Просмотреть все преимущества встроенных кодеков**

```
amixer contents
```

Звук на выходе наушников слишком тихий

Проверьте текущее выходное усиление левого и правого каналов кодека:
```
amixer cget name='DAC HPOUT Left Volume'
amixer cget name='DAC HPOUT Right Volume'
```

При необходимости отрегулируйте базовое усиление:
```
amixer cset name='DAC HPOUT Left Volume' 18
amixer cset name='DAC HPOUT Right Volume' 18
```

Регулировка громкости (в процентах):

```
amixer cset name='Master Playback Volume' 40
```

**запись**

Регулировка усиления микрофона для встроенного кодека

- Группа 0: микрофон1/микрофон2; Группа 1: mic3/mic4; Группа 2: mic5/mic6; Группа 3: mic7/mic8

- Префикс «ADC MIC» указывает на регулировку линейного усиления входного микрофона PGA.

- Префикс «ADC ALC» указывает на регулировку линейного усиления заднего каскада ALC.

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

## Приобретение образцов  {#purchase-samples}
ArmSoM интернет-магазин: [https://www.armsom.org/product-page/p2pro](https://www.armsom.org/product-page/p2pro)
 
ArmSoM Интернет-магазин Алиэкспресс: [https://www.aliexpress.com/item/3256805779421715.html](https://www.aliexpress.com/item/3256805779421715.html) 

ArmSoM Магазин Таобао: [https://item.taobao.com/item.htm?id=735000017740](https://item.taobao.com/item.htm?id=735000017740)

OEM и ODM, пожалуйста, свяжитесь с: sales@armsom.org

<span id="doc-section-6" className="armsom-section-anchor" />

## Что другие говорят о P2 pro? {#what-do-others-say-about-the-p2-pro}

- [Морролинукс](https://www.youtube.com/watch?v=VpLqDEx-7H8): Похоже на Raspberry Pi, но с NPU для AI.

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
