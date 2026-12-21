---
title: "ArmSoM CM5 | RK3576 Документация по вычислительному модулю"
description: "ArmSoM CM5 — это вычислительный модуль RK3576 для специализированных встраиваемых продуктов, сочетающий в себе процессор ядра 8, производительность NPU до 6 TOPS, обработку мультимедиа и поддержку проектирования несущей платы."
keywords: [ArmSoM CM5, RK3576 compute module, system on module, embedded AI, custom carrier board]
sidebar_label: "CM5"
sidebar_position: 5
slug: /armsom-cm5
image: /img/cm/cm5.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-armsom-cm5" className="armsom-section-anchor" />

<ProductIntro model="cm5" title="Введение продукта: ArmSoM-CM5" />

Познакомьтесь с ArmSoM-CM5 за 5 минут.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## CM5 Обзор {#overview}

ArmSoM-CM5 — это вычислительный модуль, работающий на базе высокопроизводительной AIoT-платформы 8нм второго поколения Rockchip RK3576. Он включает в себя четырехъядерный процессор Cortex-A72 @ 2.2GHz и четырехъядерный процессор Cortex-A53 @ 1.8GHz, а также специальный сопроцессор NEON, NPU 6 TOPS и поддерживает до 16GB большой памяти. Он поддерживает кодирование и декодирование видео 4K, имеет богатый набор интерфейсов и поддерживает различные операционные системы.

![ArmSoM-CM5](/img/cm/cm5.png)

<div className="armsom-image-caption">ArmSoM-CM5</div>


:::tip
подсказка Rockchip RK3576
- [ArmSoM-Sige5](./armsom-sige5) Одноплатный компьютер;
- [ArmSoM-CM5](./armsom-cm5) RK3576 CM5 Вычислительный модуль, [ArmSoM-CM5-ИО](#cm5-io) CM5 сопутствующая плата ввода-вывода;

Используя надежную экосистему и разнообразные аксессуары для расширения, ArmSoM помогает пользователям легко переходить от концепции к прототипу и к массовому производству, что делает его идеальной творческой платформой для творцов, мечтателей и любителей.

:::

:::tip

Возникла проблема с выводом 21 на ArmSoM-CM5 v1.2, который не работает должным образом, но это было исправлено в версии 1.3. Все платы, которые в настоящее время продаются и будут выпущены, имеют версию v1.3 или выше, поэтому вы можете с уверенностью покупать и использовать их. Позже мы также выпустим версию CM5 v2.0 (версию LPDDR4X), чтобы учесть разные цены на память.

:::

### Ключевые характеристики {#key-specifications}

- **SoC:** Rockchip RK3576
- **CPU:** Интегрирует четырехъядерный процессор Cortex-A72 @ 2.2GHz, четырехъядерный процессор Cortex-A53 @ 1.8GHz и выделенный сопроцессор NEON.
- **GPU:** Графический процессор ARM Mali G52 MC3.
- **NPU:** Вычислительная мощность до 6 TOPS (INT8), поддержка вычислений смешанной точности INT4/INT8/INT16.
- **Видеокодек/видеокодек:**
  - **Расшифровка:** Поддерживает H.264, H.265, VP9, AV1 и AVS2 до 8K@30fps или 4K@120fps, а также высококачественное декодирование JPEG до 4K@60fps..
  - **Кодировка:** Поддерживает H.264 и H.265, JPEG до 4K@60fps..
- **RAM:** 2/4/8/16GB 32бит LPDDR5 (V1.3) / LPDDR4X (V2.0), с поддержкой RK3576 до 16GB.
- **Вспышка:** 32/64/128GB eMMC.
- **WIFI/BT**: Встроенный IEEE 802.11a/b/g/n/ac/ax WIFI6 и BT5.3 [син43752](https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo)
- **Входное напряжение модуля**: Рекомендуется 4.0V; не превышать 5.5V. Пиковый входной ток: 3A.
- **Рабочая температура:** 0℃ ~ 80℃
- **Вес:** 12g
- **Размеры:**
    - CM5: 55 x 40 mm x 4.9mm
    - CM5-IO: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 дюймов)

### Питание модуля {#module-power-supply}

| Параметр | Рекомендация |
| --- | --- |
| Рекомендуемое напряжение питания | 4.0V DC |
| Верхний предел входного напряжения | 5.5V — предел, который нельзя превышать, а не рекомендуемое рабочее напряжение |
| Пиковый входной ток | 3A на входе модуля, без платы-носителя и периферии |

**Можно ли подавать на модуль 5V напрямую?**

Проектируйте питание на стабилизированные 4.0V, а не выбирайте 5V по умолчанию. Напряжение на входе PMIC не должно превышать 5.5V. Погрешность DC-DC, выброс при включении или изменении нагрузки могут превысить этот предел и повредить PMIC. Предусмотрите запас по напряжению; одного номинального значения источника недостаточно.

Источник должен обеспечивать пиковый входной ток модуля 3A с дополнительным запасом для платы-носителя, периферии и переходных процессов. Проверьте напряжение, пульсации и выбросы при включении и изменении нагрузки на входе модуля. Эти значения относятся только к модулю. Для DC-разъёма платы-носителя, USB и периферии действуют отдельные требования. Нельзя подавать входное напряжение платы-носителя, например 12V, непосредственно на выводы питания модуля.

Токи в таблице измерены при указанных условиях CPU-стресс-теста и не являются пиками для всех нагрузок. Источник модуля по-прежнему должен обеспечивать пиковый входной ток 3A.


<span id="doc-section-2" className="armsom-section-anchor" />

## Начало работы {#getting-started}

<a href="#cm5-io-getting-started" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>CM5 Руководство пользователя</h2>
            <p>Как начать использовать модуль CM5</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## CM5 Аппаратное обеспечение {#hardware}

### Аппаратный интерфейс {#hardware-interface}

![ArmSoM-CM5-front & back](/img/cm/armsom-cm5-front&back1.jpg)

<div className="armsom-image-caption">ArmSoM-CM5-спереди &amp; сзади</div>

![ArmSoM-CM5-rpi-cm4-io](/img/cm/cm5-rpi-cm4-io.png)

<div className="armsom-image-caption">ArmSoM-CM5-rpi-cm4-io</div>


:::tip
- Разработан как межплатный разъем.
- Из-за ограничений PIN-кода чипа RK3576 он поддерживает только 1 HDMI и 1 DSI, тогда как Raspberry Pi CM4 поддерживает до 2 HDMI и 2 DSI.
- ArmSoM-CM5 имеет дополнительные PCIe и USB3 по сравнению с Raspberry Pi CM4.

Вы можете использовать плинтус Raspberry Pi CM4.

:::

### ArmSoM CM5 против Raspberry Pi CM4 {#armsom-cm5-vs-raspberry-pi-cm4}

Ниже приведена сравнительная таблица между ArmSoM CM5 и Raspberry Pi CM4:

| Спецификация           | ArmSoM CM5                        | Малиновый Пи CM4               |
|-------------------------|----------------------------------|--------------------------------|
| **Процессор**           | **RK3576 SoC**                    | Broadcom BCM2711               |
| **Архитектура ЦП**    | **Четырехъядерный процессор ARM Cortex-A72 и четырехъядерный процессор Cortex-A53** | Четырехъядерный процессор ARM Cortex-A72      |
| **GPU**                 | **Графический процессор ARM Mali G52 MC3**          | Видеоядро VI                   |
| **Память**              | **До 16GB LPDDR5 (V1.3) / LPDDR4X (V2.0)**             | 1GB, 2GB, 4GB, 8GB LPDDR4      |
| **Хранение**             | eMMC хранилище (дополнительная емкость) | Нет встроенной памяти, поддерживает карты microSD. |
| **Выход дисплея**      | 1x HDMI 2.1, 1x ДП               | 2x HDMI 2.0                    |
| **Разрешение видео**    | **Поддерживает 4K@120fps**            | Поддерживает 4K@30fps              |
| **Сетевой интерфейс**   | Встроенный гигабитный PHY с открытыми сигналами MDI | 1x порт Gigabit Ethernet       |
| **USB Порты**           | USB/DP + USB/PCIe/SATA мультиплексирование; см. примечания к интерфейсу   | 1x USB 2.0                  |
| **GPIO**                | GPIO открывается через разъемы; CM5-IO обеспечивает заголовок контакта 40. | 40-ПИН GPIO                    |
| **Расширяемость**       | PCIe0/SATA0 + PCIe1/SATA1/USB3     | 1x PCIe 2.0                    |
| **Интерфейс камеры**    | 1x 4-полоса MIPI CSI, 1x 2-полоса MIPI CSI | 1x 4-полоса MIPI CSI, 1x 2-полоса MIPI CSI |
| **Интерфейс дисплея**   | 1x 4-полоса MIPI DSI                | 2x 4-полоса MIPI DSI             |
| **Входная мощность**         | Рекомендуется 4.0V; не превышать 5.5V | 5V                             |
| **Размеры**          | 55mm x 40mm                       | 55mm x 40mm                    |
| **Поддержка операционной системы** | Debian, Android, Ubuntu и т. д. | ОС Raspberry Pi, Ubuntu, другие|
| **Основные случаи использования**   | Разработка искусственного интеллекта, встроенные системы, промышленный контроль, DIY-проекты, образование, Интернет вещей | DIY-проекты, образование, Интернет вещей и т. д. |

### CM5 Блок-схема {#cm5-block-diagram}

![ArmSoM-CM5-product](/img/cm/cm5-product.png)

<div className="armsom-image-caption">ArmSoM-CM5-продукт</div>


### Спецификация оборудования {#hardware-spec}

<table>
    <thead>
        <tr>
            <th>Категория</th>
            <th>Функция</th>
      </tr>
    </thead>
    <tbody align="left">
    <tr>
            <th>SoC</th>
            <th><li>РокЧип RK3576</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3576 Четырехъядерный процессор Cortex-A72@2.2GHz и четырехъядерный процессор Cortex-A53@1.8GHz, 8нм процесс</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>Графический процессор ARM Mali G52 MC3</li><li>Полностью совместим с OpenGL ES 1.1, 2.0 и 3.2, OpenCL до 2.0 и Vulkan 1.1. Специальный аппаратный механизм 2D с MMU максимизирует производительность дисплея и обеспечивает очень плавную работу.</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8</li><li>Поддерживает смешанную точность INT4, INT8, INT16, FP16, BF16 и TF32.</li><li>Поддерживает платформы глубокого обучения: TensorFlow, Caffe, TFLite, PyTorch, ONNX, Android NN и т. д.</li></th>
        </tr>
         <tr>
            <th>ВПУ/кодек</th>
            <th><li>Аппаратное декодирование: поддерживает H.264, H.265, VP9, AV1 и AVS2 до 8K@30fps или 4K@120fps, а также высококачественное декодирование JPEG до 4K@60fps..</li><li>Аппаратное кодирование: поддерживает H.264 и H.265, JPEG до 4K@60fps..</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>Интернет-провайдер, 16MP</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>2GB/4GB/8GB/16GB (до 16GB) 32-бит LPDDR5 (V1.3) / LPDDR4X (V2.0)</li></th>
        </tr>
        <tr >
            <th>Вспышка</th>
            <th><li>32/64/128GB eMMC</li><li>Расширение microSD через слот для карты несущей платы</li><li>PCIe 2.1 ×1 NVMe SSD через разъем M.2 M-Key на CM5-IO</li></th>
        </tr>
        <tr>
            <th>Дисплей</th>
            <th><li>1x HDMI ВЫХОД 2.1, поддерживает 4K@120fps</li><li>1x MIPI Разрешение DSI до 2560×1600@60Hz</li><li>1x DP 1.4 разрешение до 4K@120fps</li></th>
        </tr>
        <tr>
            <th>Камера</th>
            <th><li>1x 4Полосы MIPI CSI, до 2.5Gbps на полосу</li><li>1x 2Полосы MIPI CSI, до 2.5Gbps на полосу</li></th>
        </tr>
        <tr>
            <th>Сеть</th>
            <th>
              <li>Встроенный PHY Gigabit Ethernet (семейство RTL8211F) с дифференциальными сигналами MDI, передаваемыми через межплатный разъем; разъем RJ45 находится на носителе</li>
               <li>Встроенный IEEE 802.11a/b/g/n/ac/ax WIFI6 и BT5.3 <a href="https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo">син43752</a></li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>2 мультиплексированные PCIe 2.1 ×1 интерфейсы (до 5ГТ/с); см. примечания к интерфейсу ниже</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1 USB 3.2 Группа интерфейсов Gen1/DP (альтернативный режим Type-C)</li><li>1 дополнительный USB 3.2 интерфейс Gen1, мультиплексированный с PCIe1/SATA1; обе группы имеют сопутствующие сигналы USB 2.0, с учетом ограничений мультиплексирования.</li></th>
        </tr>
        <tr>
            <th>Аудио</th>
            <th><li>SPDIF_Tx x1</li><li>Аналоговый левый/правый звук, обеспечиваемый кодеком ES8388 на CM5-IO</li><li>I2S x1</li></th>
        </tr>
         <tr>
            <th rowspan="3">Другие</th>
            <th ><li>UART ОТЛАДКА x1</li><li>ВЕНТИЛЯТОР х1</li><li>РТК x1</li></th>
        </tr>
    </tbody>
</table>

### Интерфейсы модулей и мультиплексирование {#module-interfaces}

На основе схем CM5 V1.3 и CM5-IO V1.1 и таблицы данных RK3576 V1.0 (страницы 16–20). Ограничения по чипам не подразумевают одновременную доступность каждого интерфейса; фактическая работа зависит от проводки носителя и конфигурации программного обеспечения.

| Группа интерфейсов | Доступные функции | Ограничения |
| --- | --- | --- |
| USBDP | USB 3.2 Gen1 (5Gbps) / DP 1.4, с альтернативным режимом Type-C | ДП до 4K@120Hz; USB и DP используют высокоскоростные полосы движения и требуют соответствующей конфигурации полос. |
| Комбо PHY0 | PCIe 2.1 ×1 / SATA 3.1 | Выберите один; PCIe до 5ГТ/с, SATA до 6ГТ/с |
| Комбо PHY1 | PCIe 2.1 ×1 / SATA 3.1 / USB 3.2 Gen1 | Выберите один; выбор PCIe1 или SATA1 отключает как USB3 OTG1, так и сопутствующий ему USB2 OTG1. |
| HDMI | HDMI 2.1, до 4K@120Hz | CM5-IO предоставляет сокет HDMI; Мультиплексирование на уровне чипа HDMI/eDP само по себе не обеспечивает поддержку несущей для eDP |
| MIPI ДСИ | 1×4-полоса D-PHY, до 2560×1600@60Hz | Требуется совместимая панель синхронизации, драйверы и кабели. |
| MIPI CSI | 1×4-полоса + 1×2-полоса | По маршруту CM5-IO |

CM5-IO использует PCIe0 для M.2 и режим USB другого комбинированного интерфейса для своего концентратора USB. Разъемы microSD, разъемы M.2, 40, вентилятор и наушники находятся на держателе; модуль выдает соответствующие сигналы. USB 3.2 Gen1 также обычно называют USB 3.0 (5Gbps).

### RK3576 Блок-схема {#rk3576-block-diagram}
<details>
    <summary>
        RK3576 Блок-схема
    </summary>
    <img
  src="/img/sige/rk3576.png"
  alt="rk3576 block diagram"
  className="session-details-live-video"/>
</details>

### Определения контактов оборудования {#hardware-pin-definitions}

![ArmSoM-cm5-pinlist](/img/cm/cm5-pinlist.png)

<div className="armsom-image-caption">ArmSoM-cm5-пинлист</div>


### Электрические характеристики {#electrical-characteristics}
Вот таблица, показывающая текущее потребление ArmSoM-CM5 и ArmSoM-CM5-IO в разных состояниях:

| Нет. | Продукт | SoC | Входное напряжение постоянного тока | Ток в режиме ожидания (интерфейс ОС) | Ток в выключенном состоянии | Максимальный ток (стресс-тест процессора) |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | CM5 | RK3576 | 4.0 V | 350 mA | 0.1 mA | 1040 mA |
| 4 | CM5-ИО | RK3576 | 12.0 V | 480 mA | 27 mA | 735 mA |

Рекомендуемое входное напряжение модуля CM5 составляет 4.0V и не должно превышать 5.5V. В таблице сохранены исходные измерения энергопотребления. Запись CM5-IO 12.0V относится к входу несущей платы, а не к питанию модуля; следуйте отдельным требованиям к питанию CM5-IO, приведенным ниже.


## CM5-IO Знакомство с продуктом {#cm5-io}

CM5-IO — это плата ввода-вывода для ArmSoM CM5 размером 100x80x29 мм. Это миниатюрный компьютер с искусственным интеллектом, разработанный специально для создателей, учащихся и разработчиков и позволяющий быстро применять технологии искусственного интеллекта к различным интеллектуальным устройствам.

<span id="cm5-io-doc-section-1" className="armsom-section-anchor" />

## CM5-Информация об оборудовании {#cm5-io-hardware-information}

### Технические характеристики оборудования {#cm5-io-hardware-specifications}

Плата CM5-IO — это плата расширения, специально разработанная для вычислительного модуля CM5 и призванная помочь в разработке систем и встроенных плат.

- 1x HDMI выход, 1x выход Typec(DP)
- 4x USB 3.0 Тип-A, расширенный за счёт концентратора RTS5411S, совместно использующего один восходящий канал USB 3.0
- Gigabit Ethernet RJ45 с отводами PoE, открытыми на разъеме J5; Для питания PoE требуется совместимый модуль питания PoE.
- Прошивка и режим устройства через USB Type-C
- GPIO: 40-заголовок PIN-кода.
- Разъем питания: гнездо постоянного тока для входной мощности 12V, внешний диаметр 5.5mm, внутренний диаметр 2.0mm, центральный положительный, внешний отрицательный
- Расширение: M.2 (M-ключ, поддерживает PCIe), microSD
- MIPI DSI: 1x 4-полоса MIPI DSI, возможности чипа до 2560×1600@60Hz, при условии поддержки панели и программного обеспечения
- MIPI CSI0: 1x 4-полоса MIPI CSI, каждая полоса до 2.5Gbps
- MIPI CSI1: 1x 2-полоса MIPI CSI, каждая полоса до 2.5Gbps
- Другие: HPOUT, ВЕНТИЛЯТОР, VRTC
- Диапазон напряжения: 5V-23V
- Размеры: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 дюймов)
- Вес: 65.2г

### Аппаратные интерфейсы {#cm5-io-hardware-interfaces}

![ArmSoM-cm5-io](/img/cm/cm5-io-layout.png)

<div className="armsom-image-caption">ArmSoM-см5-ио</div>


:::tip

Плата cm5-io использует источник питания постоянного тока 12V.

:::

### Определение контакта {#cm5-io-pin-definition}

<details>
    <summary>
        40-PIN-заголовок
    </summary>
<div className='gpio_style'>

| GPIO номер |  Функция |   Пин-код    |  Пин-код     |  Функция  | GPIO номер |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
| |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |      |  
|140| CAN1_RX_M2 / I2C3_SDA_M0 / UART2_RX_M1 / GPIO4_B4_d   | <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |      |
|141| CAN1_TX_M2 / I2C3_SCL_M0 / UART2_TX_M1 / GPIO4_B5_d   |  <div className='green'>5</div>  | <div className='black'>6</div>  |GND | -           |
|20| PWM0_CH0_M0 / GPIO0_C4_d  |  <div className='green'>7</div>  | <div className='green'>8</div>  |  <div className='orange-txt'>UART0_TX_M0</div> / GPIO0_D4_u |28|
|  - |   GND    |  <div className='black'>9</div>  | <div className='green'>10</div> |  <div className='orange-txt'>UART0_RX_M0</div> / GPIO0_D5_u |     29      |
| - |  -   | <div className='green'>11</div>  | <div className='green'>12</div> | -    |     -     |
|-|- | <div className='green'>13</div>  | <div className='black'>14</div> |    GND     |             |
| - | - | <div className='green'>15</div>  | <div className='green'>16</div> | GPIO2_D1_d /  UART4_RX_M0 / I2C6_SDA_M2 / PWM2_CH1_M2  | 89 |
|  |  +3.3V | <div className='red'>17</div> | <div className='green'>18</div> |   GPIO2_D0_d / UART4_TX_M0 / I2C6_SCL_M2 / PWM2_CH0_M2  |88|
| 97 |  I2C7_SDA_M1 / SPI3_MOSI_M0 / UART3_RX_M0 / GPIO3_A1_d | <div className='green'>19</div>  | <div className='black'>20</div> |    GND     |  - |
| 98 |  CAN1_TX_M3 / SPI3_MISO_M0 / SPDIF_RX1_M1 / UART3_CTSN_M0 / GPIO3_A2_d  | <div className='green'>21</div>  | <div className='green'>22</div> | SARADC_VIN4 |  - |
| 96 |  I2C7_SCL_M1 / SPI3_CLK_M0 / UART3_TX_M0 / GPIO3_A0_d  | <div className='green'>23</div>  | <div className='green'>24</div> | GPIO3_A3_d / CAN1_RX_M3 / SPI3_CSN0_M0  / UART3_RTSN_M0 / SPDIF_TX1_M1 | 99|
|- |  GND | <div className='black'>25</div>  | <div className='green'>26</div> | - | - |
|  111 |  I2C4_SDA_M3 / UART2_RX_M2 / GPIO3_B7_d |  <div className='green'>27</div>  | <div className='green'>28</div> | GPIO2_D6_d / PWM2_CH6_M2 / SAI3_MCLK_M2  | 94 |
|112| I2C4_SCL_M3 / UART2_TX_M2 / GPIO3_C0_d  | <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |      -     |
|126|   SPI3_MOSI_M1 / PWM2_CH6_M3 / GPIO3_D6_d| <div className='green'>31</div>  | <div className='green'>32</div> | -  | -  |
| -  | - | <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |  -    |
| -  | -   | <div className='green'>35</div>  | <div className='green'>36</div> |  - |   - |
| - | - | <div className='green'>37</div> | <div className='green'>38</div> |  -    |   -   |
| -|  GND | <div className='black'>39</div>  | <div className='green'>40</div> | -   |     -     |

</div>
</details>

:::note
 Общий контакт 40 и сигнал вентилятора
Пин 28 акции `PWM2_CH6_M2 / SAI3_MCLK_M2` с управлением вентилятором; их нельзя настроить одновременно как две независимые функции. А `-` в таблице указывает на функцию, не представленную на этом носителе, и ее нельзя рассматривать как доступную GPIO. Вывод 22 является входом АЦП, а не цифровым входом общего назначения GPIO.

:::


<details>
    <summary>
        FAN
    </summary>
Разъем 0.8mm (CN32)

|Пин-код |Назначение |   Описание |
 :--------: | :---------: | :--------: | 
|1    | VCC_5V0 | 5V Выходная мощность |
|2    | GND | GND |
|3    | Переключаемый возврат вентилятора | Подключен к коллектору Q45 и управляется Q45/Q46; не прямой вывод логического уровня PWM |
</details>

<details>
    <summary>
        HPOUT
    </summary>
Разъем 0.8mm (CN3)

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

Разъем 0.8mm (J27)

|Пин-код        | Назначение  | Описание|
 :--------: | :---------: | :--------: | 
|1          | +         | Положительный полюс      |
|2          | -         | Отрицательный полюс    |
</details>

<details>
    <summary>
        PoE-вход(J5)
    </summary>

| Пин-код  | Назначение | Описание |
| :--: | :--------: | :---------: |
|  1   |    VC1     |     TX1     |
|  2   |    VC2     |     RX1     |
|  3   |    VC3     |     TX2     |
|  4   |    VC4     |     RX2     |

</details>


<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ресурсы {#resources}

### Исходный код SDK {#sdk-source-code}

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
            <h2>ядро CM5</h2>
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
            <h2>CM5 убут</h2>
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
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 для CM5:** <br/>Debian 12 (Книжный червь) образы системы. Откройте соответствующую папку продукта на общем диске; Там перечислены доступные версии и варианты для настольных компьютеров. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android14 для CM5:** <br/>Сделайте свое устройство более персональным, защищенным и доступным с помощью новейшего обновления ОС. Улучшено качество фотографий, новые темы и обои, созданные искусственным интеллектом. Обновления конфиденциальности для вашего здоровья, безопасности и данных. И расширенные специальные возможности. |[Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS для CM5:** <br/>Ubuntu 22.04 Образы системы LTS (Jammy Jellyfish). Выберите подходящее изображение в папке продукта на общем диске. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Сторонняя система   {#third-party-system}

| логотип  | Описание  | Скачать|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian для CM5 :** <br/>  Armbian — это платформа сборки вычислений, которая позволяет пользователям создавать готовые к использованию образы с работающими ядрами в переменных конфигурациях пользовательского пространства для различных одноплатных компьютеров. Он предоставляет различные предварительные образы для некоторых поддерживаемых плат. Обычно это ароматизаторы Debian или Ubuntu. |**CM5-ИО**:[изображение армянина](https://armbian.com/boards/armsom-cm5-io)   <br/>  **CM5-RPI-CM4-IO**:[изображение армянина](https://armbian.com/boards/armsom-cm5-rpi-cm4-io)   |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **Ubuntu-Rockchip для CM5:** <br/> Целью этого проекта является предоставление возможностей Ubuntu по умолчанию для устройств Rockchip RK3588. Начните сегодня с образа сервера или рабочего стола Ubuntu для знакомой среды. | [образ Ubuntu-Rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
| ![Maskrom Studio](/img/maskrom-studio-logo.png) | **Windows on Arm для CM5-IO (UEFI от сообщества)** <br/> Windows 11 23H2 загружается с eMMC с прошивкой [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) от версии 0.6.2. [woa-rk3576](https://github.com/gahingwoo/woa-rk3576) от версии 0.6.3 (WinPE) и Maskrom Studio от версии 0.2.6 принимают модули на 32, 64 и 128 ГБ. На плате CM5-IO установку проверили с модулем на 32 ГБ. Конфигурации на 64 и 128 ГБ проверены только в CI. Проект сообщества без технической поддержки ArmSoM. [Установка и поддержка оборудования](../Getting%20Started/16.windows-on-arm-cm5-io.md) | **CM5-IO** <br/> [Прошивка UEFI](https://github.com/gahingwoo/edk2-rk3576/releases/latest) <br/> [Драйверы Windows](https://github.com/gahingwoo/woa-rk3576/releases/latest) <br/> [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases/latest) |

### Аппаратные ресурсы  {#hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>CM5 Аппаратные ресурсы</span>
</a>
<br/>

[ArmSoM-CM5 таблица контактов](https://docs.google.com/spreadsheets/d/1TFBTV2u73eYIFKA2MqlkeFjA-SvN_Uhu/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true) - стол с булавками

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>CM5</h2>
                <p>СЧ,2D</p>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📗</i>
            </div>
            <div class="content">
                <h2>CM5-ИО</h2>
                <p>СЧ, печатная плата, 2D, SMD</p>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Технический паспорт</h2>
            <p>IC, таблица данных разъема</p>
        </div>
    </div>
</a>
</div>

<span id="cm5-io-doc-section-2" className="armsom-section-anchor" />

### CM5-IO Ресурсы {#cm5-io-resources}

#### Исходный код SDK {#cm5-io-sdk-source-code}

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

<a href="https://github.com/ArmSoM/rk3576-andriod-sdk" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Android14 SDK</h2>
            <p>Улучшено Rockchip Android</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>ядро CM5</h2>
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
            <h2>CM5 убут</h2>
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

#### Официальные изображения {#cm5-io-official-images}

ArmSoM предоставляет следующие официальные образы системы. Выберите соответствующую папку продукта и версию образа на общем диске. [Как прошить изображение](/getting-start/flash-img)📤

##### Скачать {#cm5-io-download}

Следующие системы были протестированы и проверены официальным лицом ArmSoM:

Адрес сетевого диска: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Ссылка на Google Диск</span>
</a>

| Логотип | Описание | Скачать |
|:----:|:-----------:|:--------:|
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 для CM5-IO:** <br/>Debian 12 (Книжный червь) образы системы. Откройте соответствующую папку продукта на общем диске; Там перечислены доступные версии и варианты для настольных компьютеров. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS для CM5-IO:** <br/>Ubuntu 22.04 Образы системы LTS (Jammy Jellyfish). Выберите подходящее изображение в папке продукта на общем диске. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Android](/img/sige/android.png) | **Android 14 для CM5:** <br/> Последнее обновление ОС делает ваше устройство более персонализированным, безопасным и доступным. Он предлагает улучшенное качество фотографий, новые темы и обои, созданные искусственным интеллектом. Обновления конфиденциальности защищают ваше здоровье, безопасность и данные, одновременно расширяя специальные возможности. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

#### Сторонние изображения {#cm5-io-third-party-images}

| Логотип | Описание | Скачать |
|:----:|:-----------:|:--------:|
| ![armbian-logo](/img/armbian-logo.png) | **Armbian для CM5:** <br/> Armbian — это фреймворк сборки, который позволяет пользователям создавать готовые к использованию образы с работающим ядром на основе различных конфигураций пользовательского пространства для одноплатных компьютеров. Он предоставляет множество предварительно созданных образов для некоторых поддерживаемых SBC, обычно на основе Debian или Ubuntu. | [Armbian Изображение](https://armbian.com/boards/armsom-cm5-io) |
| ![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4) | **Ubuntu-Rockchip для CM5:** <br/> Целью этого проекта является предоставление возможностей Ubuntu по умолчанию для устройств Rockchip RK3588. Начните прямо сейчас, выбрав подходящий образ сервера или рабочего стола Ubuntu, и наслаждайтесь знакомой средой. | [Ubuntu-Rockchip Изображение](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |
| ![Maskrom Studio](/img/maskrom-studio-logo.png) | **Windows on Arm для CM5-IO (UEFI от сообщества)** <br/> Windows 11 23H2 загружается с eMMC с прошивкой [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) от версии 0.6.2. [woa-rk3576](https://github.com/gahingwoo/woa-rk3576) от версии 0.6.3 (WinPE) и Maskrom Studio от версии 0.2.6 принимают модули на 32, 64 и 128 ГБ. На плате CM5-IO установку проверили с модулем на 32 ГБ. Конфигурации на 64 и 128 ГБ проверены только в CI. Проект сообщества без технической поддержки ArmSoM. [Установка и поддержка оборудования](../Getting%20Started/16.windows-on-arm-cm5-io.md) | [Прошивка UEFI](https://github.com/gahingwoo/edk2-rk3576/releases/latest) <br/> [Драйверы Windows](https://github.com/gahingwoo/woa-rk3576/releases/latest) <br/> [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases/latest) |

#### Аппаратные ресурсы {#cm5-io-hardware-resources}

Получите схемы, печатную плату, DXF и другую аппаратную документацию для комплекта разработки cm5-io, чтобы быстро начать разработку.


<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>CM5 Аппаратные ресурсы</span>
</a>
<br/>

[ArmSoM-CM5 таблица контактов](https://docs.google.com/spreadsheets/d/1TFBTV2u73eYIFKA2MqlkeFjA-SvN_Uhu/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true) - стол с булавками

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>CM5</h2>
                <p>СЧ,2D</p>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📗</i>
            </div>
            <div class="content">
                <h2>CM5-ИО</h2>
                <p>СЧ, печатная плата, 2D, SMD</p>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Технический паспорт</h2>
            <p>IC, таблица данных разъема</p>
        </div>
    </div>
</a>
</div>


<span id="product-manual" className="armsom-section-anchor" />

## CM5 Руководство пользователя {#cm5-manual}

<span id="cm5-io-doc-section-3" className="armsom-section-anchor" />

### Начало работы {#cm5-io-getting-started}

:::tip

В следующем тексте «Комплект CM5» относится к CM5 + CM5-IO.

:::

#### Подготовка инструментов {#cm5-io-tools-preparation}

Подготовьте блок питания. Для загрузки выберите встроенную память eMMC или карту microSD. Остальное оборудование зависит от способа работы.

| Сценарий | Что подготовить |
| --- | --- |
| Питание комплекта | CM5 + CM5-IO V1.1 и блок питания (12 V DC). Нужен цилиндрический штекер с наружным диаметром 5,5 мм, подходящий к центральному штырю гнезда диаметром 2,0 мм. |
| Запись во встроенную память eMMC | Подключите порт USB-C на CM5-IO к компьютеру кабелем USB-C с передачей данных. Оставьте питание включённым во время записи. |
| Загрузка с microSD | Карта microSD (TF) объёмом от 8 ГБ, класса 10 или выше, и картридер. |
| Работа за монитором | Монитор с входом HDMI, подходящий видеокабель, клавиатура и мышь. |
| Удалённый доступ по SSH | При первой установке задайте имя узла, создайте учётную запись, настройте сеть и SSH. Для проводного подключения понадобится кабель Ethernet. |
| Камера | Для OV13850 с четырьмя линиями подойдёт [ArmSoM Camera Module 1](./armsom-camera-module1). Для IMX219 с двумя линиями используйте [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) или [ArmSoM Camera Module 2](./armsom-camera-module2). |
| Дисплей MIPI | [Display 10 HD](./armsom-display-10-hd) |
| Дополнительное оборудование | Аудиокабель, батарея RTC и вентилятор подключаются к отдельным вертикальным разъёмам 0,8 мм. Подготовьте нужную периферию. |

ArmSoM проверила карты SanDisk: microSD на 32 ГБ для разработки, карты на 32 ГБ для видеорегистраторов и систем наблюдения для непрерывной работы, 8 ГБ Class 10 и 128 ГБ Class 10 microSDXC (48 МБ/с).

#### Источник питания {#cm5-io-power-supply}

Подключите блок питания 12 В постоянного тока к круглому разъёму на CM5-IO. Центральный контакт — положительный.

<span id="doc-section-6" className="armsom-section-anchor" />

#### Аксессуары {#accessories}

Официальные аксессуары, разработанные для ArmSoM-CM5-IO, призваны помочь вам добиться оптимальной производительности вашего компьютера.

<div class="cards cards--two-column">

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

<a href="./armsom-camera-module2" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module2.webp')} alt="ArmSoM Camera Module 2 (IMX219)"/>
    </div>
    <div class="card-content">
        <h2>Модуль камеры 2</h2>
        <p>Модуль камеры MIPI CSI-2 с 8-мегапиксельным сенсором Sony IMX219.</p>
    </div>
</div>
</a>

<a href="./sige-active-cooling-kit#cm5-cm7s" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp')} alt="Комплект активного охлаждения ArmSoM · CM5 / CM7S" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Комплект активного охлаждения ArmSoM</h2>
        <p>Радиатор и вентилятор для CM5 / CM7S.</p>
    </div>
</div>
</a>
</div>

#### Способы записи образа {#cm5-io-choosing-a-flashing-method}

<FlashOptions model="cm5" />

## Проверка интерфейсов и производительности {#interface-performance-tests}

<span id="cm5-io-doc-section-4" className="armsom-section-anchor" />

### Использование интерфейса {#cm5-io-interface-usage}

Если вы используете комплект CM5 впервые, ознакомьтесь с [аппаратные интерфейсы](#cm5-io-hardware-interfaces) каждого продукта, что поможет вам лучше понять следующее содержание.

#### Отладка последовательного порта {#cm5-io-debugging-serial-port}

Подключите адаптер USB–TTL к 40-контактному разъёму платы CM5-IO. Соедините TX и RX перекрёстно, а GND с GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Отладочный UART платы CM5-IO. Подключите контакт 6 (GND) к GND, контакт 8 (TX) к RX и контакт 10 (RX) к TX.](/img/cm/cm-io-debug-uart.svg)

<figcaption>Если кнопка RESET находится слева, в правом столбце сверху вниз идут чётные контакты, начиная с контакта 2.</figcaption>
</figure>

#### Ethernet-порт {#cm5-io-ethernet-port}

1. Сначала вставьте один конец кабеля Ethernet в порт Ethernet комплекта CM5, а другой конец подключите к маршрутизатору, убедившись, что сеть работает правильно.
2. После запуска системы IP-адрес будет автоматически назначен Ethernet-карте через DHCP без необходимости дополнительной настройки.
3. Чтобы просмотреть IP-адрес в системе Linux на комплекте CM5, используйте следующую команду:

```
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: end0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c6:9c:b0:7e:2b:1f brd ff:ff:ff:ff:ff:ff permaddr aa:a6:84:1b:0d:21
    inet 192.168.10.78/24 brd 192.168.10.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 86221sec preferred_lft 86221sec
    inet6 fe80::5bb0:d96f:926d:b334/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
3: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether cc:64:1a:33:b5:40 brd ff:ff:ff:ff:ff:ff
4: wlan1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether ce:64:1a:33:b5:40 brd ff:ff:ff:ff:ff:ff
```

После запуска комплекта CM5 есть три способа проверить IP-адрес:

- Подключите монитор HDMI, войдите в систему и используйте терминал для входа в систему. `ip a` Команда для проверки IP-адреса.
- Подключите [отладка последовательного порта](#cm5-io-debugging-serial-port) и используйте терминал для входа в `ip a` Команда для проверки IP-адреса.
- Если у вас нет последовательного порта отладки или монитора HDMI, вы также можете проверить IP-адрес Ethernet-порта комплекта CM5 через интерфейс управления маршрутизатора. Однако иногда IP-адрес может быть не виден на маршрутизаторе. Если IP-адрес не отображается, устраните неполадку следующим образом:
    - Сначала проверьте, нормально ли запустилась система Linux. Если зеленый свет на комплекте CM5 горит постоянно, в целом он запустился правильно.
    - Проверьте надежность подключения кабеля Ethernet или попробуйте другой кабель.
    - Попробуйте использовать другой маршрутизатор, поскольку возникали проблемы, когда маршрутизаторы не могли правильно назначать IP-адреса или назначенный IP-адрес не отображался на маршрутизаторе.
    - Если другого маршрутизатора нет, вам потребуется подключить монитор HDMI или использовать последовательный порт отладки для проверки IP-адреса.

:::tip

Обратите внимание, что автоматическое назначение IP-адреса DHCP на комплекте CM5 не требует какой-либо настройки.

:::

4. Используйте `ping` инструмент для проверки сетевого подключения.

Команда для проверки сетевого подключения показана ниже. Вы можете прервать `ping` команду, нажав `Ctrl+C`.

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

#### Wi-Fi {#cm5-io-wifi}

В комплект CM5 входит встроенный модуль Wi-Fi, поэтому внешние сетевые устройства не требуются. Он использует [стандартная антенна 4 поколения](https://www.armsom.org/product-page/sige7-metal-shell).

**Подключитесь к Wi-Fi, используя образ сервера через командную строку.**

1. Сначала войдите в систему Linux. Вы можете сделать это одним из трех способов:
   - Если комплект CM5 подключен к сетевому кабелю, вы можете удаленно войти в систему через SSH.
   - Если комплект CM5 подключен к последовательному порту отладки, для входа в систему можно использовать последовательный терминал.
   - Если комплект CM5 подключен к дисплею HDMI, вы можете войти в систему с помощью терминала, отображаемого на экране HDMI.

2. Используйте `nmcli dev wifi` Команда для сканирования близлежащих точек доступа Wi-Fi.

   ```bash
   # 1. Enable WiFi
   armsom@armsom:~$ nmcli r wifi on
   # 2. Scan for WiFi
   armsom@armsom:~$ nmcli dev wifi
   # 3. Connect to a WiFi network
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![Wi-Fi nmcli scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. Используйте `nmcli` команда для подключения к сканируемой сети Wi-Fi:

   - Заменить `wifi_name` с названием точки доступа Wi-Fi, к которой вы хотите подключиться.
   - Заменить `wifi_password` с паролем для этой точки доступа Wi-Fi.

   ```bash
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. Используйте `ip addr show wlan0` Команда для просмотра IP-адреса Wi-Fi-соединения.

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. Используйте `ping` команда для проверки сетевого подключения через Wi-Fi. Вы можете прервать команду ping, используя `Ctrl+C`.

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

**Подключитесь к Wi-Fi с помощью образа сервера через графический интерфейс.**

1. Войдите в систему Linux. Вы можете сделать это одним из трех способов:
   - Если комплект CM5 подключен к сетевому кабелю, вы можете удаленно войти в систему через SSH.
   - Если комплект CM5 подключен к последовательному порту отладки, вы можете использовать последовательный терминал для входа в систему (используйте MobaXterm, поскольку Minicom не может отображать графический интерфейс).
   - Если комплект CM5 подключен к дисплею HDMI, вы можете войти в систему с помощью терминала, отображаемого на экране HDMI.

2. В командной строке введите `nmtui` команда, чтобы открыть интерфейс подключения Wi-Fi.

   ![Wi-Fi nmtui](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom:~$ nmtui
   ```

3. Выберите «Активировать соединение» и нажмите Enter.

   ![Wi-Fi nmtui connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. Выберите точку доступа Wi-Fi, к которой хотите подключиться, и введите пароль. После подключения рядом с подключенной сетью Wi-Fi появится звездочка (*).

   ![Wi-Fi nmtui success](/img/general-tutorial/wifi-nmcli-success.png)

5. Используйте `ip addr show wlan0` Команда для просмотра IP-адреса WiFi-соединения.

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. Используйте `ping` команда для проверки подключения к сети Wi-Fi. Вы можете прервать команду ping, используя `Ctrl+C`.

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

1. Нажмите значок конфигурации сети на рабочем столе (при проверке Wi-Fi убедитесь, что сетевой кабель отключен).
2. После успешного подключения к Wi-Fi вы можете открыть браузер и проверить, есть ли у вас доступ к Интернету.

   ![Wi-Fi desktop set](/img/general-tutorial/wifi-desktop-set.png)

**Настройки сети**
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

#### Bluetooth {#cm5-io-bluetooth}

```bash
# 1. Activate Bluetooth
armsom@armsom:~$ sudo service bluetooth start
# 2. Enter bluetoothctl
armsom@armsom:~$ bluetoothctl
# 3. Enter the following commands to connect
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair yourDeviceMAC
```

#### HDMI {#cm5-io-hdmi}

Комплект CM5 поддерживает версии от HDMI до 4Kp120.

1. Используйте кабель HDMI для подключения комплекта CM5 к дисплею HDMI.
2. Если после загрузки системы Linux на дисплее HDMI отображается изображение, это означает, что интерфейс HDMI работает нормально.

:::tip

Примечание. Многие ноутбуки имеют порт HDMI, но обычно он поддерживает только вывод, а не ввод HDMI. Это означает, что он не может отображать вывод HDMI с других устройств на экране ноутбука. Если вы планируете подключить HDMI платы разработки к порту HDMI ноутбука, сначала убедитесь, что ваш ноутбук поддерживает вход HDMI. Если HDMI ничего не отображает, проверьте, есть ли у используемой вами системы настольная версия, поскольку серверная версия отображает только терминал.

:::

##### HDMI к тесту дисплея VGA {#cm5-io-hdmi-to-vga-display-test}

1. Вам понадобятся следующие аксессуары:
   - Переходник HDMI на VGA
   - Кабель VGA и монитор, поддерживающий вход VGA.

2. Тест дисплея с HDMI на VGA показан ниже:

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">Sige-HDMI-VGA</div>


:::tip

При использовании дисплея HDMI с VGA нет необходимости что-либо настраивать в комплекте CM5 или системе Linux. Пока интерфейс HDMI на плате разработки отображается правильно, он должен работать. Если у вас возникли проблемы, проверьте адаптер HDMI-VGA, кабель VGA и монитор.

:::

#### USB {#cm5-io-usb}

##### USB Проверка подключения мыши или клавиатуры {#cm5-io-usb-mouse-or-keyboard-connection-test}

1. Вставьте клавиатуру USB в порт USB комплекта CM5.
2. Подключите комплект CM5 к дисплею HDMI.
3. Если мышь или клавиатура могут нормально управлять системой, это означает, что порт USB работает правильно (мышь можно использовать только в настольной версии системы).

##### USB Проверка подключения устройства хранения данных {#cm5-io-usb-storage-device-connection-test}

1. Вставьте флэш-накопитель USB или внешний жесткий диск USB в порт USB комплекта CM5.
2. Выполните следующую команду. Если вы видите результат для `sdX`, это означает, что диск USB успешно распознан:

```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```

3. Используйте `mount` команда для подключения диска USB к `/mnt/`, а затем вы сможете просмотреть файлы на диске USB:

```bash
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```

4. После установки используйте `df -h` Команда для проверки емкости диска USB и точки монтирования:

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

##### USB Камера {#cm5-io-usb-camera}

1. Подготовьте камеру USB, поддерживающую протокол UVC, затем вставьте камеру USB в порт USB комплекта CM5.

2. Команда `v4l2-ctl --list-devices` покажет узел захвата USB-камеры. В этом примере используется `/dev/video40`.

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
Logitech HD Webcam C93 (usb-xhci-hcd.5.auto-1):
        /dev/video40
        /dev/video41
        /dev/media4
```

3. В сеансе рабочего стола USB-камеру можно открыть напрямую через Cheese/guvcview. Инструкции приведены в разделе [ArmSoM Приложения для камеры](../Advanced%20Manual/2.armsom-camera.md).

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">Sige-USB-камера</div>

Команда для фотографирования:

```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! jpegenc ! multifilesink location=/home/armsom/test.jpg;
```

Команда для записи видео:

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


#### М.2 Ключ М {#cm5-io-m2-key-m}

В комплект CM5 входит разъем M.2 Key M:

- На задней стороне изделия имеется разъем M.2 Key M. На плате имеется стандартное монтажное отверстие M.2 2280 для установки твердотельного накопителя M.2 2280 NVMe.  
  **<font color='red'>Примечание. Этот интерфейс M.2 не поддерживает твердотельные накопители M.2 SATA.</font>**

```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```

#### Аудио {#cm5-io-audio}

Подключите наушники к HPOUT на CM5-IO.

При загрузке система автоматически настраивает встроенную аналоговую звуковую карту. В командах ниже карта выбирается по идентификатору.

**Список звуковых карт**

```bash
aplay -l
arecord -l
```

Найдите `rockchipes8388c` в списке устройств воспроизведения. Номер карты может измениться при перезагрузке.

**Проверка левого и правого каналов**

Первая команда проверяет каждый канал по одному разу. Вторая воспроизводит образец в правом канале. Можно указать путь к своему WAV-файлу.

```bash
speaker-test -D plughw:CARD=rockchipes8388c,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8388c,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

**Запись звука**

:::tip Подключение микрофона

На плате предусмотрены две тестовые площадки для микрофона, `T34` и `T35`. Для записи через встроенный аудиокодек необходимо самостоятельно припаять внешний дифференциальный микрофон к этим площадкам. Разъём для наушников предназначен только для воспроизведения.

:::

Говорите в микрофон в течение пяти секунд.

```bash
arecord -D plughw:CARD=rockchipes8388c,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

**Прослушивание записи**

```bash
aplay -D plughw:CARD=rockchipes8388c,DEV=0 /tmp/mic.wav
```

#### FAN {#cm5-io-fan}

В комплект CM5 входит вентилятор 5V с разъемом 0.8mm.

Вентилятор имеет пять состояний по умолчанию:

| Температура | Государство | PWM Скорость |
| ----------- | ----- | --------- |
| Ниже 50°C   | 0     | 0         |
| 50°C-55°C    | 1     | 50        |
| 55°C-60°C    | 2     | 100       |
| 60°C-65°C    | 3     | 150       |
| 65°C-70°C    | 4     | 200       |
| Выше 70°C   | 5     | 250       |

```bash
// Check the current speed 
armsom@armsom:~$ cat /sys/class/hwmon/hwmon9/pwm1
```

#### 40 ПИН-код {#cm5-io-40-pin}

В комплект CM5 входит разъем 40-PIN GPIO, совместимый с большинством датчиков, представленных на рынке.

#### RGB LED {#cm5-io-rgb-led}

Комплект CM5 имеет зеленый светодиод.

- **Пользовательский зеленый светодиод:** По умолчанию он остается включенным, что указывает на нормальную работу системы.

#### RTC {#cm5-io-rtc}

- Комплект CM5 оснащен микросхемой RTC. **LK8563S**.
- Сначала вставьте батарею RTC в разъем 2 для питания микросхемы RTC.
- Примечание. Батарея RTC должна оставаться в разъеме RTC. Подтвердите создание устройства rtc LK8563S.

```bash
armsom@armsom:~$ sudo dmesg | grep rtc
[    3.476710] rtc-hym8563 2-0051: rtc information is valid
[    3.488534] rtc-hym8563 2-0051: registered as rtc0
[    3.490109] rtc-hym8563 2-0051: setting system clock to 2024-06-16T09:45:52 UTC (1718531152)
```

- Найдите rtc0, затем используйте следующие команды, чтобы установить системное время и синхронизировать его с rtc0.

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:32:40.461910+00:00
armsom@armsom:~$ date
Fri Nov 03 2023 10:33:12 UTC
armsom@armsom:~$ sudo hwclock -w
armsom@armsom:~$ sudo hwclock -r
armsom@armsom:~$ sudo poweroff
```

- Извлеките батарею RTC, подождите 10 минут или дольше, снова вставьте батарею RTC и включите питание Sige7. Проверьте, синхронизированы ли часы реального времени с системными часами.

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:35:40.461910+00:00
armsom@armsom:~$ date
Fri Nov 03 2023 10:36:01 UTC
```

#### MIPI-CSI {#cm5-io-mipi-csi}

| Разъём | Модуль камеры | Разрешение и частота кадров сенсора |
| --- | --- | --- |
| MIPI-CSI0 (J25) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#cm5-io-using-raspberry-pi-camera-module-2) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (кадрирование)<br/>640×480 @ 30 fps |
| MIPI-CSI0 (J25) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#cm5-io-using-raspberry-pi-camera-module-2) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (кадрирование)<br/>640×480 @ 30 fps |
| MIPI-CSI1 (J12) | [ArmSoM Camera Module 1 (OV13850)](#cm5-io-using-the-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI1 (J12) | [SC132GS (DC132, цветной)](#cm5-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Внимание

**Отключите питание перед подключением или отсоединением шлейфа.** Разъёмы J25 и J12 можно использовать одновременно. На J25 выбирайте оверлей по фактическому адресу I²C модуля. Для `0x10` выберите `raspberrypi-camera-v2`, для `0x1a` — `armsom-camera-m2`.

:::

<span id="cm5-io-enable-camera-configuration" className="armsom-section-anchor" />

**Включение камеры из командной строки (все системы)**

В файле конфигурации загрузки удалите `#` в начале строки для нужного разъёма и модуля. Закомментируйте остальные строки камер для этого разъёма.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm5-io.txt
```

```ini
# MIPI-CSI0 (J25)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-raspberry-cam-v2-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-cam-m2-imx219-cs0-overlay.dtbo

# MIPI-CSI1 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-cam-m1-ov13850-cs1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-dc132-sc132gs-cs1-overlay.dtbo
```

**Графическое меню · только ArmSoM OS**

Выполните `sudo armsom-overlay` в терминале. Перемещайтесь клавишами ↑/↓ и нажимайте пробел (Space), чтобы снять отметку со старого модуля и выбрать новый для того же разъёма. Нажмите Esc, в окне **Review** выберите **OK** и нажмите Enter. См. [руководство по настройке оверлеев](/advanced-manual/overlay#menu-config).

- J25 · Raspberry Pi Camera Module 2 (`0x10`) → `raspberrypi-camera-v2 (imx219-cs0)`
- J25 · ArmSoM Camera Module 2 (`0x1a`) → `armsom-camera-m2 (imx219-cs0)`
- J12 · ArmSoM Camera Module 1 → `armsom-camera-m1 (ov13850-cs1)`
- J12 · SC132GS → `ArmSoM DC132 (SC132GS, J12 CSI1)`

После сохранения настроек любым из двух способов выполните `sudo reboot`. Если нужного оверлея нет, обновите ядро и файлы дерева устройств для своей платы.

<span id="cm5-io-basic-commands" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Определение камер и видеоустройств**

```bash
armsom-camera list
```

Найдите `/dev/videoN` по модели и разъёму и подставьте этот путь в команды ниже. Для двух камер одной модели вместо модели укажите ID или видеоустройство из вывода `list`.

<span id="cm5-io-install-gst-launch-10" className="armsom-section-anchor" />

<details>
<summary>Установка утилит для камеры при необходимости</summary>

Если система не находит `gst-launch-1.0`, выполните следующие команды.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Фото и видео можно снимать в настольной и серверной версиях. Для предпросмотра нужен рабочий стол. Для выхода нажмите `Ctrl+C`. Перед сменой режима остановите съёмку и закройте предпросмотр.

##### MIPI-CSI0 · J25 {#cm5-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#cm5-io-using-raspberry-pi-camera-module-2}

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

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30
armsom-camera status --camera imx219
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
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30` |

**Вернуть исходный режим**

```bash
sudo armsom-camera reset --camera imx219
```

</details>

<figure className="armsom-doc-figure">

![CM5 IMX219 sample photo of a desk and a rubber duck](/img/cm/cm5-imx219-sample.webp)

<figcaption>armsom-camera-module-2</figcaption>
</figure>

##### MIPI-CSI1 · J12 {#cm5-io-csi-ov13850-sc132gs}

###### ArmSoM Camera Module 1 (OV13850) {#cm5-io-using-the-armsom-camera-module1}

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

###### SC132GS (DC132) {#cm5-io-sc132gs}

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

Для всех пяти частот кадров используется один файл IQ для ISP39. Для 120 fps ядро и оверлей должны поддерживать частоты 300 и 600 МГц.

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

:::tip

В настольной версии Debian 12 камеру и режим также можно выбрать в Cheese и guvcview. См. [Приложения ArmSoM для работы с камерой](/advanced-manual/armsom-camera).

:::

#### MIPI ДСИ {#cm5-io-mipi-dsi}

Комплект CM5 поддерживает разрешения до 2560×1600@60Hz..

1. Подключите ленточный кабель, как показано на рисунке ниже:

![cm5-io-display-10-hd](/img/cm/cm5-io-display-10-hd.png)

<div className="armsom-image-caption">cm5-io-display-10-hd</div>


2. Настройка 10.1-дюймового MIPI ЖК-экрана:

- Изображение Linux по умолчанию не включает конфигурацию ЖК-экрана MIPI. Чтобы использовать ЖК-экран MIPI, вам необходимо включить его вручную.

- Использование `nano` открыть `/boot/armbianEnv.txt` файл:

```bash
sudo nano /boot/armbianEnv.txt
```

- Найдите или добавьте ключевое слово «overlays=" в файл.

```bash
// Choose one based on the product you have
overlays=armsom-cm5-io-display-10hd // cm5-kit
overlays=armsom-cm5-rpi-cm4-io-display // cm5-rpi-cm4-io
```

Сочетания клавиш: Ctrl + S для сохранения, Ctrl + X для выхода.

```bash
// Remount the file system
armsom@armsom:~$ sudo mount -o remount
// or
armsom@armsom:~$ sync
```

Если вам также необходимо использовать сенсорный функционал, вам потребуется загрузить соответствующий драйвер:

```bash
armsom@armsom:~$ sudo insmod /usr/lib/modules/6.1.75-vendor-rk35xx/kernel/drivers/input/touchscreen/gt9xx/goodix_gt9xx.ko
```

Перезагрузите устройство, чтобы применить настройки наложений и включить поддержку дисплея 10 HD.

## Сертификаты продукции {#cm5-certificates}

### CE / FCC / RoHS {#ce--fcc--rohs}

![Сертификат CE, декларация поставщика о соответствии требованиям FCC и сертификат RoHS для ArmSoM-CM5](/img/cm/cm5-ce-fcc-rohs.webp)

<div className="armsom-image-caption">cm5-ce-fcc-rohs</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## Декларация о поставке  {#supply-declaration}

ArmSoM-CM5 будут производиться как минимум до августа 2034.

## Приобретение образцов {#purchase-samples}

ArmSoM Официальный сайт: [https://www.armsom.org/product-page/cm5](https://www.armsom.org/product-page/cm5)

ArmSoM Официальный магазин AliExpress: [https://aliexpress.com/item/3256807679122184.html](https://aliexpress.com/item/3256807679122184.html) 

ArmSoM Официальный магазин Taobao: [https://item.taobao.com/item.htm?id=842137173767](https://item.taobao.com/item.htm?id=842137173767)

Для OEM и ODM, пожалуйста, свяжитесь с: sales@armsom.org

<span id="cm5-io-doc-section-5" className="armsom-section-anchor" />

### CM5-IO · Приобретение образцов {#cm5-io-purchase-samples}

ArmSoM Официальный сайт: [https://www.armsom.org/product-page/cm5](https://www.armsom.org/product-page/cm5)

ArmSoM Официальный магазин AliExpress: [https://aliexpress.com/item/3256807679122184.html](https://aliexpress.com/item/3256807679122184.html) 

ArmSoM Официальный магазин Taobao: [https://item.taobao.com/item.htm?id=842137173767](https://item.taobao.com/item.htm?id=842137173767)

Для OEM и ODM, пожалуйста, свяжитесь с: sales@armsom.org

## Что другие говорят о CM5? {#what-do-others-say-about-the-cm5}

- [Итсфосс ArmSoM-CM5](https://itsfoss.com/armsom-cm5):ArmSoM CM5 Мощная замена Raspberry Pi CM4
- [Технически не уверен](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 &#124; Сможет ли он победить Raspberry Pi CM5?
- [Платима Тинкерс](https://www.youtube.com/watch?v=p55ehXBBLPE): ArmSoM CM5 Обзор: RK3576 Вычислительный модуль с РЕАЛЬНОЙ совместимостью с CM4
- [sbc сравнить](https://sbc.compare/83-armsom-cm5-8gb): CM5 Сравнение эталонов на sbc.compare

<span id="cm5-io-doc-section-6" className="armsom-section-anchor" />

### CM5-IO · Что другие говорят о CM5? {#cm5-io-what-do-others-say-about-the-cm5}

- [Итсфосс ArmSoM-CM5](https://itsfoss.com/armsom-cm5):ArmSoM CM5 Мощная замена Raspberry Pi CM4
- [Технически не уверен](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 &#124; Сможет ли он победить Raspberry Pi CM5?

## Вариант использования {#use-case}

- [периферийное машинное обучение](https://www.armsom.org/post/accelerating-conservation-science-with-armsom-cm5-som): периферийное машинное обучение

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

Без эффективных мер охлаждения температура поверхности основного чипа может превысить 60 градусов. При обращении с устройством избегайте прямого контакта с SoC и окружающими силовыми индукторами во избежание ожогов. Во время работы обеспечьте хорошую вентиляцию помещения, чтобы предотвратить локальное накопление тепла, которое может привести к перегреву. Кроме того, не размещайте устройство под прямыми солнечными лучами. Рекомендуется выбирать между официальными [выделенный радиатор](./sige-active-cooling-kit#cm5-cm7s)или комплекты охлаждения сторонних производителей, рассчитанные на конкретные условия использования и обеспечивающие оптимальную эффективность охлаждения.

:::

### CM5-IO · Примечания {#cm5-io-notes}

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

Без эффективных мер охлаждения температура поверхности основного чипа может превысить 60 градусов. При обращении с устройством избегайте прямого контакта с SoC и окружающими силовыми индукторами во избежание ожогов. Во время работы обеспечьте хорошую вентиляцию помещения, чтобы предотвратить локальное накопление тепла, которое может привести к перегреву. Кроме того, не размещайте устройство под прямыми солнечными лучами. Рекомендуется выбирать между официальными [выделенный радиатор](./sige-active-cooling-kit#cm5-cm7s)или комплекты охлаждения сторонних производителей, рассчитанные на конкретные условия использования и обеспечивающие оптимальную эффективность охлаждения.

:::
