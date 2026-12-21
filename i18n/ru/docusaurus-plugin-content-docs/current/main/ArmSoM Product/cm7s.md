---
title: "ArmSoM CM7S | RK3588S Документация по вычислительному модулю"
description: "ArmSoM CM7S — это вычислительный модуль RK3588S для встроенных систем искусственного интеллекта и мультимедийных систем с процессором 8, производительностью NPU до 6 TOPS, опциями памяти и интерфейсами несущей платы высокой плотности."
keywords: [ArmSoM CM7S, RK3588S compute module, system on module, embedded AI, carrier board]
sidebar_label: "CM7s"
sidebar_position: 5
slug: /armsom-cm7s
image: /img/cm/armsom-cm7s.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 5
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="armsom-cm7s-product-introduction" className="armsom-section-anchor" />

<ProductIntro model="cm7s" title="ArmSoM-CM7s Знакомство с продуктом" />

Давайте познакомимся с ArmSoM-CM7s и ArmSoM-CM7s-IO за 5 минут.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## CM7s Введение {#cm7s-introduction}

**ArmSoM-CM7s Основная плата: компактная по размеру, мощная по производительности, созданная специально для сценариев с глубокими встраиваемыми системами.**
Плата оснащена Rockchip RK3588S 8-ядерным 64-битным флагманским процессором (4×Cortex-A76 @ 2.4GHz + 4×Cortex-A55 @ 1.8GHz), построенным на передовой Процесс 8нм, обеспечивающий высокую вычислительную мощность и превосходную энергоэффективность. Он оснащен высокопроизводительным графическим процессором ARM Mali-G610, полностью совместимым с графическими API OpenGL ES 3.2, OpenCL 2.2 и Vulkan 1.2. Он также оснащен мощным NPU 6 TOPS, поддерживающим вычисления смешанной точности INT4/INT8/INT16 и легко обрабатывающим логические выводы ИИ.

Модуль предлагает множество интерфейсов шины и расширения, поддерживает флэш-память eMMC различной емкости и может широко использоваться в промышленном Интернете вещей, периферийных вычислениях и интеллектуальных устройствах.

![ArmSoM-CM7s](/img/cm/armsom-cm7s.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s</div>


:::tip
подсказка Rockchip RK3588s
Опираясь на мощную экосистему и разнообразные аксессуары расширения, ArmSoM может помочь пользователям легко перейти от идей к прототипам и массовому производству, что делает его идеальной творческой платформой для творцов, мечтателей и любителей.

:::

:::tip

Armom-cm7s v1.1 Контакты CN2 2 и 4 не работают, будут исправлены в следующей версии v1.2

:::

### Ключевые параметры {#key-parameters}

* **SOC**:Rockchip RK3588S (процесс 8нм LP)
* **CPU**:8-ядро 64-бит（4×Cortex-A76@2.4GHz + 4×Cortex-A55@1.8GHz）
* **GPU**:Графический процессор ARM Mali-G610 3D, поддерживает OpenGL ES3.2 / OpenCL 2.2 / Vulkan 1.2
* **NPU**:6 TOPS вычислительная мощность, поддержка смешанных операций INT4/INT8/INT16
* **RAM**:Поддерживает 4GB/8GB/16GB/32GB LPDDR4/LPDDR4x
* **eMMC**：32/64/128/256GB eMMC
* **интерфейс**:Встроенный разъем 3×100 (DF40C-100DP-04V), поддерживает мультиплексированные шины и контакты управления, такие как Type-C/DP1.4, HDMI 2.1/eDP1.3, MIPI DPHY/CSI, USB 3.0/2.0, SATA III/PCIe 2.1 ×1, SDIO 3.0/RGMII, SDMMC и I2C/I2S/UART/SPI/CAN/PWM/GPIO.
- **Входное напряжение модуля**: Рекомендуется 4.0V; не превышать 5.5V
* **Размер**：55 x 40 x 1.6 mm
* **Рабочая температура**：0℃ ~ 80 ℃
- **Пиковый входной ток**: 3A
* **Выход**: DC 3.3 V макс. 600 mA и DC 1.8 V макс. 600 mA
* **Размер печатной платы**：55 x 40 x 1.6 mm (L x W x H)

### Питание модуля {#module-power-supply}

| Параметр | Рекомендация |
| --- | --- |
| Рекомендуемое напряжение питания | 4.0V DC |
| Верхний предел входного напряжения | 5.5V — предел, который нельзя превышать, а не рекомендуемое рабочее напряжение |
| Пиковый входной ток | 3A на входе модуля, без платы-носителя и периферии |

**Можно ли подавать на модуль 5V напрямую?**

Проектируйте питание на стабилизированные 4.0V, а не выбирайте 5V по умолчанию. Напряжение на входе PMIC не должно превышать 5.5V. Погрешность DC-DC, выброс при включении или изменении нагрузки могут превысить этот предел и повредить PMIC. Предусмотрите запас по напряжению; одного номинального значения источника недостаточно.

Источник должен обеспечивать пиковый входной ток модуля 3A с дополнительным запасом для платы-носителя, периферии и переходных процессов. Проверьте напряжение, пульсации и выбросы при включении и изменении нагрузки на входе модуля. Эти значения относятся только к модулю. Для DC-разъёма платы-носителя, USB и периферии действуют отдельные требования. Нельзя подавать входное напряжение платы-носителя, например 12V, непосредственно на выводы питания модуля.


### Интерфейсы модулей и мультиплексированные функции {#module-interfaces}

CM7s передает сигналы дисплея, камеры, USB и расширения памяти через межплатные разъемы для нестандартных конструкций носителей. В таблице ниже описаны возможности сигналов модуля; Количество физических разъемов и доступные функции зависят от конфигурации оборудования и программного обеспечения оператора связи.

| Категория интерфейса | Счет и функция | Примечания |
| --- | --- | --- |
| Тип-C / DisplayPort | 1 USB 3.0 / DP 1.4 группа сигналов | На схеме перечислены режимы 4-дорожки DP, Type-C USB и комбинированные режимы USB + 2-дорожки DP; доступность зависит от оператора связи и программного обеспечения. |
| HDMI / еДП | 1× HDMI 2.1 или eDP 1.3 | Мультиплексированные альтернативы, а не два независимых порта. |
| USB | канал Type-C USB 3.0 + дополнительный мультиплексированный канал 1 USB 3.0; 3× USB 2.0 | Канал Type-C отделен от группы высокоскоростного расширения 2 ниже. USB 2.0 содержит 1× OTG + 2× Хост; не учитывайте дважды мультиплексированные функции или нисходящие порты концентратора. |
| SDMMC | 1× СДММК | Для расширения хранилища на носителе. |
| SDIO / RGMII | SDIO 3.0 или RGMII | Мультиплексированные альтернативы, выбранные конструкцией несущей, а не два независимых интерфейса. |
| MIPI D-PHY ТХ | 1× 4-полоса + 1× 2-полоса | Два интерфейса передачи для расширения дисплея. |
| MIPI D-PHY RX | 2× 2-полоса | Два приемных интерфейса для расширения камеры. |
| MIPI CSI RX | 1× 4-полоса или 2× 2-полоса | Альтернативные конфигурации дорожек выбираются в соответствии с проводкой и конфигурацией камеры. |
| Группа высокоскоростного расширения 1 | 1× SATA III или PCIe 2.1 ×1 | Выберите одну функцию для этой группы сигналов. |
| Группа высокоскоростного расширения 2 | 1× SATA III, PCIe 2.1 ×1 или USB 3.0 | Выберите одну функцию для этой группы сигналов; три альтернативы не являются одновременно доступными портами. |

:::note
 Конструкция оператора связи и мультиплексирование интерфейсов
«Или» указывает на альтернативные функции внутри группы сигналов. Не добавляйте эти альтернативы вместе как одновременно доступные порты. Канал Type-C/DP также поддерживает комбинированные конфигурации полос USB + DP на схеме, поэтому это не всегда взаимоисключающий выбор. Type-C описывает форм-фактор разъема; Для функций DP и USB требуется соответствующая несущая схема. Подтвердите назначение контактов, сопоставление дорожек и комбинации одновременного использования со схемой, определениями контактов и конфигурацией дерева устройств для соответствующей версии оборудования.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## CM7s Информация об оборудовании {#cm7s-hardware-info}

### Аппаратный интерфейс {#hardware-interface}

![ArmSoM-CM7s-front & back](/img/cm/cm7s-interface.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s-спереди &amp; сзади</div>


:::tip
- Разработан как межплатный разъем.

:::

### ArmSoM CM7s против Raspberry Pi CM5 {#armsom-cm7s-vs-raspberry-pi-cm5}
Вот сравнительная таблица характеристик ArmSoM CM7s и Raspberry Pi CM5:

| Спецификация                | ArmSoM CM7s                             | Малиновый Пи CM5               |
|------------------------------|-----------------------------------------|--------------------------------|
| **Процессор**                | **RK3588S SoC**                         | Broadcom BCM2712               |
| **Архитектура ЦП**         | **Четырехъядерный процессор ARM Cortex-A76 и четырехъядерный процессор Cortex-A55** | Четырехъядерный процессор ARM Cortex-A76   |
| **GPU**                      | **АРМ Мали-G610 MP4**                   | Видеоядро VII                  |
| **NPU**                      | **6 TOPS вычислительная мощность**              | Нет встроенного NPU                |
| **Память**                   | **Поддерживает до 32GB LPDDR4X**          | 2GB, 4GB, 8GB, 16GB LPDDR4      |
| **Хранение**                  | eMMC хранилище (дополнительная емкость)        | eMMC хранилище (дополнительная емкость) |
| **Выход дисплея**           | HDMI 2.1 / eDP 1.3; Канал USB 3.0 / DP 1.4 (включая комбинированные режимы USB + DP) | 2x HDMI 2.0                    |
| **Разрешение видео**         | **Поддерживает 8K@60fps**                   | Поддерживает 4K@60fps              |
| **Сетевой интерфейс**        | Сигналы GMAC открыты; RJ45 на CM7s-IO | 1x порт Gigabit Ethernet       |
| **USB Порты**                | Тип-C USB 3.0 + дополнительный мультиплексный USB 3.0; 3× USB 2.0 | 2xUSB3.0，1xUSB2.0             |
| **GPIO**                     | GPIO открывается через межплатные разъемы; 40-контактный разъем на CM7s-IO | 40 контакт GPIO                    |
| **Расширяемость**            | 1× SATA III / PCIe 2.1 ×1; 1× SATA III / PCIe 2.1 ×1 / USB 3.0 (мультиплексируются внутри каждой группы) | 1x PCIe 2.0                    |
| **Интерфейс камеры**         | 2× 2-полоса D-PHY RX; CSI RX: 1× 4-полоса или 2× 2-полоса | 2x 4-канал MIPI CSI     |
| **Интерфейс дисплея**        | MIPI D-PHY TX: 1× 4-полоса + 1× 2-полоса | 2x 4-канал MIPI DSI     |
| **Входная мощность**              | Рекомендуется 4.0V; не превышать 5.5V | 5V                          |
| **Размеры**               | 55mm x 40mm                               | 55mm x 40mm                    |
| **Поддержка операционной системы** | Debian, Android, Ubuntu, Armbian и т. д.    | ОС Raspberry Pi, Ubuntu и т. д.  |
| **Основные случаи использования**        | Высокопроизводительные планшеты, периферийные вычисления, искусственный интеллект, облачные вычисления, AR/VR, интеллектуальная безопасность, умный дом и многое другое.  | Встроенные системы, промышленный контроль, искусственный интеллект/машинное обучение, цифровые вывески, Интернет вещей, периферийные вычисления       |

### Блок-схема продукта {#product-block-diagram}

![ArmSoM-CM7s-product](/img/cm/cm7s-product.png)

<div className="armsom-image-caption">ArmSoM-CM7s-продукт</div>


### Характеристики оборудования {#hardware-specs}
<table>
    <thead>
        <tr>
            <th>Категория</th>
            <th>Функция</th>
      </tr>
    </thead>
    <tbody align="left">
    <tr>
            <th>SOC</th>
            <th><li>РокЧип RK3588S</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588S четырехъядерный процессор Cortex-A76 @ 2.4GHz и четырехъядерный процессор Cortex-A55 @ 1.8GHz, 8нм техпроцесс</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>Графический процессор ARM Mali-G610 MP4</li><li>Четырехъядерный графический процессор ARM Mali-G610 MP4, поддерживает OpenGL ES 1.1/2.0/3.2, OpenCL 2.2, Vulkan 1.1/1.2, с вычислительной мощностью 450 GFLOPS</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8</li><li>Поддерживает смешанные операции INT4, INT8, INT16 и FP16.</li><li>Поддерживает платформы глубокого обучения: TensorFlow, PyTorch, Caffe и другие.</li></th>
        </tr>
         <tr>
            <th>ВПУ/кодек</th>
            <th><li>Аппаратное декодирование: поддерживает 8K@60fps (H.265/VP9/AVS2), 8K@30fps (H.264) и 4K@60fps (AV1).</li><li>Аппаратное кодирование: 8K@30fps (H.265/H.264), с одновременным кодированием и декодированием.</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>Встроенный интернет-провайдер 48MP, поддерживает HDR и 3DNR</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>Поддерживает 4GB/8GB/16GB/32GB LPDDR4/LPDDR4x</li></th>
        </tr>
        <tr >
            <th>Вспышка</th>
            <th><li>32GB/64GB/128GB/256GB eMMC</li><li>Сигналы SDMMC открыты; разъем microSD находится на носителе</li><li>PCIe 2.1 ×1 открыты сигналы; CM7s-IO имеет разъем M.2 Key M (PCIe 2.1 ×1)</li></th>
        </tr>
        <tr>
            <th>Дисплей</th>
            <th><li>1× HDMI 2.1 или eDP 1.3; HDMI поддерживает 8K@60Hz или 4K@120Hz</li><li>1 USB 3.0/ДП 1.4 группа сигналов, включая комбинированные режимы USB + ДП; DP поддерживает до 8K@30Hz</li><li>MIPI D-PHY TX: 1× 4-полоса + 1× 2-полоса; MIPI DSI поддерживает до 4K@60Hz</li></th>
        </tr>
        <tr>
            <th>Камера</th>
            <th><li>MIPI D-PHY RX: 2× 2-полоса</li><li>MIPI CSI RX: 1× 4-полоса или 2× 2-полоса</li><li>До 2.5Gbps за полосу; доступные комбинации зависят от проводки несущей и конфигурации программного обеспечения.</li></th>
        </tr>
        <tr>
            <th>Сеть</th>
            <th>
              <li>1x GMAC, обеспечивающий выход интерфейса RGMII/RMII</li><li>SDIO 3.0 или RGMII: мультиплексированные сигналы, выбранные в соответствии с конструкцией несущей.</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>Группа 1: 1× SATA III или PCIe 2.1 ×1</li><li>Группа 2: 1× SATA III, PCIe 2.1 ×1 или USB 3.0</li><li>Выберите одну функцию в каждой мультиплексированной группе</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>Канал Type-C USB 3.0; 1 дополнительный дополнительный мультиплексированный USB 3.0 канал; 3× USB 2.0</li><li>Дополнительный канал USB 3.0 использует одну группу высокоскоростного расширения 2 с PCIe/SATA; канал Type-C отдельный</li><li>Функциональность Type-C/DP зависит от конструкции носителя</li></th>
        </tr>
        <tr>
            <th>Аудио</th>
            <th><li>SPDIF_Tx x2</li><li>I2S x4</li><li>ДПМ x2</li></th>
        </tr>
         <tr>
            <th rowspan="3">Другие</th>
            <th ><li>UART ОТЛАДКА x1</li><li>Открыты сигналы управления вентилятором и сигналы реального времени; разъем вентилятора, микросхема RTC и разъем аккумулятора на CM7s-IO</li></th>
        </tr>
    </tbody>
</table>

### RK3588S Блок-схема {#rk3588s-block-diagram}
<details>
    <summary>
        RK3588S Блок-схема
    </summary>
    <img
  src="/img/sige/rk3588s.png"
  alt="rk3588S block diagram"
  className="session-details-live-video"/>
</details>

### Определение контакта {#pin-definition}

![ArmSoM-cm7s-pinlist](/img/cm/cm7s-pinlist.png)

<div className="armsom-image-caption">ArmSoM-cm7s-pinlist</div>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>ArmSoM-CM7s_Pinout</span>
</a>
<br/>

### документация по оборудованию {#hardware-documentation}

Получите схемы CM7s и CM7s-IO, файлы DXF и другие материалы по аппаратному обеспечению.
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
                <h2>CM7s / CM7s-IO SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO SMD</h2>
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

<span id="doc-section-3" className="armsom-section-anchor" />

## CM7s-IO Введение {#cm7s-io-introduction}
CM7s-IO — это плата ввода-вывода для ArmSoM CM7s размером 100x79x41 мм. Он отлично подходит для быстрой оценки возможностей платформы ArmSoM CM7s, отладки драйверов периферийных устройств и разработки прототипов системы. Он также может служить эталонным аппаратным обеспечением для таких продуктов, как промышленные шлюзы, периферийные терминалы вывода искусственного интеллекта и мультимедийные интерактивные устройства, помогая пользователям плавно перейти от прототипирования к массовому развертыванию.

<span id="doc-section-4" className="armsom-section-anchor" />

## CM7s-IO Информация об оборудовании {#cm7s-io-hardware-info}

### Характеристики оборудования {#hardware-specs-1}

Плата CM7s-IO — это плата расширения, разработанная специально для вычислительного модуля CM7s и призванная помочь в разработке системы и встроенных плат.

- Выход 1x HDMI, выход 1x типа C (DP)
- 4× USB 3.0 Тип-A (расширяется за счет концентратора RTS5411S USB и совместно использует восходящий канал)
- Поддерживает гигабитный Ethernet RJ45.
- Прошивка и режим устройства через USB Type-C
- GPIO: 40-контактный разъем
- Разъем питания: разъем постоянного тока для входной мощности 12V
- Расширение: M.2 (клавиша M, PCIe 2.1 ×1), microSD
- MIPI DSI: 1x 4-полоса MIPI DSI, поддерживает до 4K@60fps (x4)
- MIPI CSI0: 1x 4-полоса MIPI CSI, до 2.5Gbps на полосу
- MIPI CSI1: 1x 2-полоса MIPI CSI, до 2.5Gbps на полосу
- Другие: HPOUT, ВЕНТИЛЯТОР, VRTC
- Размеры: 100 x 79 x 1.6 mm (3.94 × 3.11 × 0.06 дюймов)
- Вес: 60г

### Аппаратный интерфейс {#hardware-interface-1}

![ArmSoM-CM7s-IO](/img/cm/cm7s-io-layout.png)

<div className="armsom-image-caption">ArmSoM-CM7s-ИО</div>


:::tip

Плата CM7s-IO использует питание постоянного тока 12V.

:::
### Определение контакта {#pin-definition-1}

<details id="board-40pin">
    <summary>
       40-PIN-разъем
    </summary>


![ArmSoM CM7S 40Pin](/img/board-pinouts/cm7s-40pin.svg)

[Открыть полноразмерную распиновку](/img/board-pinouts/cm7s-40pin.svg)

Сверено по схеме CM7S-IO V1.0. Числа на схеме — это физические контакты. NC означает «не подключено»; DNP означает «не заселен». Альтернативные функции требуют соответствующей конфигурации системы; устаревшие числа GPIO не являются смещениями строк Linux gpiochip.

<div className='gpio_style'>

| номер GPIO (старый) | Функция | Физический контакт | Физический контакт | Функция | номер GPIO (старый) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 63 | GPIO1_D7 / PWM15_IR_M3 / UART1_CTSN_M1 / I2C8_SDA_M2 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 62 | GPIO1_D6 / PWM14_M2 / UART1_RTSN_M1 / I2C8_SCL_M2 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 39 | GPIO1_A7 / PWM3_IR_M3 / SPI2_CS0_M0 / PDM1_SDI0_M1 | <div className='green'>7</div> | <div className='green'>8</div> | UART2_TX_M0 / GPIO0_B5 / I2S1_MCLK_M1 / I2C1_SCL_M0 | 13 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | UART2_RX_M0 / GPIO0_B6 / I2S1_SCLK_M1 / I2C1_SDA_M0 | 14 |
| 130 | GPIO4_A2 / I2S1_LRCK_M0 / SPI0_CLK_M1 | <div className='green'>11</div> | <div className='green'>12</div> | GPIO3_B2 / UART2_RX_M2 / I2S2_SDI_M1 / PWM3_IR_M1 | 106 |
| 131 | GPIO4_A3 / UART0_TX_M2 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 18 | GPIO0_C2 | <div className='green'>15</div> | <div className='green'>16</div> | GPIO1_A0 / UART6_RX_M1 / SPI4_MISO_M2 / I2C2_SDA_M4 | 32 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | GPIO1_A1 / UART6_TX_M1 / SPI4_MOSI_M2 / I2C2_SCL_M4 | 33 |
| 42 | GPIO1_B2 / UART4_RX_M2 / SPI0_MOSI_M2 / PDM1_SDI3_M1 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | GPIO1_B1 / SPI0_MISO_M2 / PDM1_SDI2_M1 | <div className='green'>21</div> | <div className='green'>22</div> | GPIO1_B0 / SPI2_CS1_M0 / PDM1_SDI1_M1 | 40 |
| 43 | GPIO1_B3 / UART4_TX_M2 / SPI0_CLK_M2 / PDM1_CLK1_M1 | <div className='green'>23</div> | <div className='green'>24</div> | GPIO1_B4 / UART7_RX_M2 / SPI0_CS0_M2 / PDM1_CLK0_M1 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / UART7_TX_M2 / SPI0_CS1_M2 | 45 |
| 57 | GPIO1_D1 / SPI1_MOSI_M2 / UART6_RX_M2 / I2C7_SDA_M0 / PDM0_SDI1_M0 / I2S0_SDO2 / I2S0_SDI3 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO1_D0 / SPI1_MISO_M2 / UART6_TX_M2 / I2C7_SCL_M0 / I2S0_SDO1 | 56 |
| 58 | GPIO1_D2 / SPI1_CLK_M2 / UART4_TX_M0 / PWM0_M1 / I2C1_SCL_M4 / PDM0_SDI2_M0 / I2S0_SDO3 / I2S0_SDI2 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 59 | GPIO1_D3 / SPI1_CS0_M2 / UART4_RX_M0 / PWM1_M1 / I2C1_SDA_M4 / PDM0_SDI3_M0 / I2S0_SDI1 | <div className='green'>31</div> | <div className='green'>32</div> | GPIO4_B2 / CAN1_RX_M1 / PWM14_M1 / I2S1_SDO1_M0 / UART8_RTSN_M0 / SPI0_CS0_M1 / I2C7_SCL_M3 | 138 |
| 139 | GPIO4_B3 / CAN1_TX_M1 / PWM15_IR_M1 / I2S1_SDO2_M0 / UART8_CTSN_M0 / I2C7_SDA_M3 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 52 | GPIO1_C4 / SPI4_CS1_M0 / PWM11_IR_M2 / I2C2_SDA_M3 / PDM0_CLK1_M0 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO1_D5 / SPI1_CS1_M2 / PDM0_SDI0_M0 | 61 |
| 54 | GPIO1_C6 / PWM15_IR_M2 / I2C4_SDA_M4 / PDM0_CLK0_M0 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO0_C4 / I2C4_SDA_M2 / PDM0_CLK1_M1 / UART0_RX_M0 / PWM2_M0 | 20 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO0_C5 / I2S1_SDI0_M1 / I2C4_SCL_M2 / PWM4_M0 / UART0_TX_M0 | 21 |

</div>
</details>

<details>
    <summary>
        FAN
    </summary>
Разъем 0.8mm (CN5)

|Пин-код |Назначение |   Описание |
 :--------: | :---------: | :--------: | 
|1    | VCC5V0_DEVICE_S0 | 5V выходная мощность |
|2    | GND | GND | 
|3    | Переключаемый возврат | Подключен к коллектору Q45 и управляется от FAN_PWM6_M0 до Q45/Q46; не прямой вывод PWM логического уровня |
</details>

<details>
    <summary>
        HPOUT
    </summary>
Разъем 0.8mm (CN4)

|Пин-код        | Назначение  | Описание|
|:--------: | :---------: | :--------:  | 
|1          | AOR         | Правый канал      |
|2          | AOL         | Левый канал      |
|3          | GND         | GND      |
</details>

<details>
    <summary>
        VRTC
    </summary>

Разъем 0.8mm (J27)

|Пин-код        | Назначение  | Описание|
 :--------: | :---------: | :--------: | 
|1          | +         | Положительный электрод  |
|2          | -         | отрицательный электрод  |
</details>

<span id="doc-section-5" className="armsom-section-anchor" />

## Начало работы {#getting-started}

<a href="#product-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>CM7s-IO Руководство пользователя</h2>
            <p>Как начать использовать комплект CM7s</p>
        </div>
    </div>
</a>

<span id="doc-section-6" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Материалы для разработки {#development-materials}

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
            <h2>ядро CM7s</h2>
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
            <h2>CM7s убут</h2>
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

### Ссылка на облачный диск {#cloud-drive-link}
Ссылки на Google Диск, включая информацию о программном обеспечении и оборудовании:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Ссылка на Google Диск</span>
</a>

### Официальное зеркало {#official-mirror}

ArmSoM предоставляет следующие официальные образы системы. Выберите соответствующую папку продукта и версию образа на общем диске. [Как прошить образ системы?](/getting-start/flash-img)📤📤

Следующие системы были официально протестированы и проверены ArmSoM:

| Логотип | Описание | Скачать |
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 для CM7s-IO:** <br/>Debian 12 (Книжный червь) образы системы. Откройте соответствующую папку продукта на общем диске; Там перечислены доступные версии и варианты для настольных компьютеров. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS для CM7s-IO:** <br/>Ubuntu 22.04 Образы системы LTS (Jammy Jellyfish). Выберите подходящее изображение в папке продукта на общем диске. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Стороннее зеркало {#third-party-mirror}

| логотип  | Описание  | Скачать|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian для CM7s-IO:** <br/>  Armbian — это среда сборки вычислений, которая позволяет пользователям создавать готовые к использованию образы с работающими ядрами на основе различных конфигураций одноплатного компьютера. Он предоставляет множество готовых образов для некоторых поддерживаемых одноплатных компьютеров, обычно на основе Debian или Ubuntu. | [Armbian Изображение](https://armbian.com/boards/armsom-cm7s-io) |

<span id="product-manual" className="armsom-section-anchor" />

## Руководство пользователя {#user-manual}
### 1. Подготовка к началу работы {#1-preparation-for-getting-started}

#### Подготовка инструмента {#tool-preparation}

Подготовьте блок питания. Для загрузки выберите встроенную память eMMC или карту microSD. Остальное оборудование зависит от способа работы.

| Сценарий | Что подготовить |
| --- | --- |
| Питание комплекта | CM7s + CM7s-IO V1.0 и блок питания (12 V DC). Нужен цилиндрический штекер с наружным диаметром 5,5 мм, подходящий к центральному штырю гнезда диаметром 2,0 мм. |
| Запись во встроенную память eMMC | Подключите порт USB-C на CM7s-IO к компьютеру кабелем USB-C с передачей данных. Оставьте питание включённым во время записи. |
| Загрузка с microSD | Карта microSD (TF) объёмом от 8 ГБ, класса 10 или выше, и картридер. |
| Работа за монитором | Монитор с входом HDMI, подходящий видеокабель, клавиатура и мышь. |
| Удалённый доступ по SSH | При первой установке задайте имя узла, создайте учётную запись, настройте сеть и SSH. Для проводного подключения понадобится кабель Ethernet. |
| Камера | Для OV13850 с четырьмя линиями подойдёт [ArmSoM Camera Module 1](./armsom-camera-module1). Для IMX219 с двумя линиями используйте [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) или [ArmSoM Camera Module 2](./armsom-camera-module2). |
| Дисплей MIPI | [Display 10 HD](./armsom-display-10-hd) |
| Дополнительное оборудование | Проводные наушники со штекером 3,5 мм. Для записи используется встроенный микрофон. |

ArmSoM проверила карты SanDisk: microSD на 32 ГБ для разработки, карты на 32 ГБ для видеорегистраторов и систем наблюдения для непрерывной работы, 8 ГБ Class 10 и 128 ГБ Class 10 microSDXC (48 МБ/с).

#### Источник питания {#power-supply}

Подключите блок питания 12 В постоянного тока к круглому разъёму на CM7s-IO. Центральный контакт — положительный.

#### Аккаунт необходим для входа {#account-needed-to-log-in}
| Имя пользователя | Пароль
| :----: | :----: |
| root | root | 
| armsom | armsom | 

#### Аксессуар {#accessory}

Официальные аксессуары, которые мы разработали для ArmSoM-CM7s-IO, призваны помочь вам добиться максимальной производительности вашего компьютера.

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Дисплей-10-hd</h2>
        <p>10.1-дюймовый сенсорный дисплей можно использовать для интерактивных проектов, таких как развлекательные системы и информационные панели.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-camera-module1-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Камера-модуль1</h2>
        <p>Модуль камеры1 совместим с OV13850 и представляет собой модуль камеры с низким энергопотреблением.</p>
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

### 2. Способы записи образа {#2-choose-burning-method}

<FlashOptions model="cm7s" />

## Проверка интерфейсов и производительности {#interface-performance-tests}

### 3. Использование интерфейса {#3-interface-usage}

Если вы впервые используете комплект CM7s, сначала ознакомьтесь с продуктами. [CM7s Аппаратный интерфейс](./armsom-cm7s#hardware-interface) и [CM7s-IO Аппаратный интерфейс](./armsom-cm7s#hardware-interface-1)，чтобы вы могли лучше понять следующее содержание.

#### 3.1 Отладка последовательного порта {#31-debugging-serial-port}

Подключите адаптер USB–TTL (CH340) к 40-контактному разъёму платы CM7s-IO. Соедините TX и RX перекрёстно, а GND с GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Отладочный UART платы CM7s-IO. Подключите контакт 6 (GND) к GND, контакт 8 (TX) к RX и контакт 10 (RX) к TX.](/img/cm/cm-io-debug-uart.svg)

<figcaption>Если кнопка RESET находится слева, в правом столбце сверху вниз идут чётные контакты, начиная с контакта 2.</figcaption>
</figure>

:::tip

Параметры последовательной связи
- Скорость передачи данных: 1500000
- Биты данных: 8
- Стоп-биты: 1
- Паритет: Нет
- Управление потоком: нет

:::

#### 3.2 Порт Ethernet {#32-ethernet-port}

1. Сначала подключите один конец кабеля Ethernet к порту Ethernet ArmSoM-CM7s-IO, а другой конец — к маршрутизатору, убедившись, что сеть работает правильно.
2. После запуска системы она автоматически назначит IP-адрес карте Ethernet через DHCP, никакой другой настройки не требуется.
3. В системе ArmSoM-CM7s Linux команда проверки IP-адреса показана ниже, где end1 — имя устройства Ethernet.

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: dummy0: <BROADCAST,NOARP> mtu 1500 qdisc noop state DOWN group default qlen 1000
    link/ether 46:fc:71:98:e2:45 brd ff:ff:ff:ff:ff:ff
3: end1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether d6:3c:08:0f:a4:05 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.156/24 brd 192.168.1.255 scope global dynamic noprefixroute end1
       valid_lft 43188sec preferred_lft 43188sec
    inet6 fd45:d3b4:e549::8a2/128 scope global dynamic noprefixroute
       valid_lft 43186sec preferred_lft 43186sec
    inet6 fd45:d3b4:e549:0:54c0:d3b4:6f75:62be/64 scope global dynamic noprefixroute
       valid_lft 5386sec preferred_lft 2686sec
    inet6 fe80::aeef:d7f3:1189:902b/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```
После запуска CM7s есть три способа проверить IP-адрес:

- Подключите монитор HDMI, войдите в систему и используйте терминал для входа в систему. `ip a` Команда для проверки IP-адреса.
- Подключите [отладка последовательного порта](./armsom-cm7s#31-debugging-serial-port) и воспользуйтесь терминалом для входа в `ip a` Команда для проверки IP-адреса.
- Если у вас нет последовательного порта отладки или монитора HDMI, вы также можете проверить IP-адрес Ethernet-порта комплекта CM7s через интерфейс управления маршрутизатора. Однако иногда IP-адрес может быть не виден на маршрутизаторе. Если IP-адрес не отображается, устраните неполадку следующим образом:
    - Сначала проверьте, нормально ли запустилась система Linux. Если зеленый свет на комплекте CM7s горит постоянно, в целом он запустился правильно.
    - Проверьте надежность подключения кабеля Ethernet или попробуйте другой кабель.
    - Попробуйте использовать другой маршрутизатор, поскольку возникали проблемы, когда маршрутизаторы не могли правильно назначать IP-адреса или назначенный IP-адрес не отображался на маршрутизаторе.
    - Если другого маршрутизатора нет, вам потребуется подключить монитор HDMI или использовать последовательный порт отладки для проверки IP-адреса.

:::tip

Обратите внимание, что автоматическое назначение IP-адреса DHCP на CM7s не требует какой-либо настройки.

:::

4. Используйте утилиту ping для проверки сетевого подключения.

Следующая команда проверяет сетевое подключение. Вы можете остановить пинг, нажав Ctrl+C.
```bash
armsom@armsom:~$ sudo ping -I end1 www.baidu.com
PING www.wshifen.com (103.235.46.96) from 192.168.1.156 end1: 56(84) bytes of data.
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=1 ttl=44 time=311 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=2 ttl=44 time=311 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=3 ttl=44 time=312 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=5 ttl=44 time=312 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=6 ttl=44 time=311 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 5 received, 16.6667% packet loss, time 5021ms
rtt min/avg/max/mdev = 311.040/311.447/311.866/0.296 ms
```
:::tip

Только обычным пользователям необходимо использовать sudo; корень нет.

:::

#### 3.3 HDMI {#33-hdmi}

CM7s-IO поддерживает от HDMI до 8Kp60.

1. Подключите CM7s-IO к монитору HDMI с помощью кабеля HDMI.
2. После загрузки Linux изображение на мониторе HDMI указывает на то, что порт HDMI работает правильно.

:::tip

Примечание. Хотя многие ноутбуки имеют порт HDMI, он обычно предназначен только для вывода и не поддерживает ввод HDMI. Это означает, что вывод HDMI другого устройства не может отображаться на экране ноутбука.
Прежде чем подключать выход HDMI платы разработки к ноутбуку, убедитесь, что ноутбук поддерживает вход HDMI.
Если дисплей HDMI отсутствует, сначала проверьте, включает ли установленная система среду рабочего стола. Серверная версия отображает только терминал.

:::

##### Тест дисплея HDMI-VGA {#hdmi-to-vga-display-test}
1. Подготовьте следующие аксессуары:
- Переходник HDMI-VGA
- Кабель VGA и монитор с портом VGA.

2. Тест дисплея с HDMI на VGA показан ниже.

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">Sige-HDMI-VGA</div>


:::tip

При использовании вывода изображения HDMI на VGA никаких настроек в комплекте CM7s или в Linux не требуется; Выход HDMI платы разработки должен работать только правильно. Если тест не пройден, проверьте адаптер HDMI-VGA, кабель VGA и монитор.

:::

#### 3.4 Дисплей DP (Тип-C) {#34-dp-display-type-c}

Порт Type-C на CM7s-IO поддерживает видеовыход DisplayPort (DP). Для подключения монитора с видеовходом Type-C используйте полнофункциональный кабель от USB-C до USB-C, который поддерживает передачу видео в альтернативном режиме DP. Кабель USB-C, предназначенный только для зарядки, не может передавать видео.

Для монитора со стандартным входом DisplayPort используйте видеокабель USB-C — DisplayPort, который поддерживает вывод сигнала от источника USB-C DP Alt Mode на монитор DP.

#### 3.5 USB {#35-usb}

##### Тестирование с помощью мыши или клавиатуры USB {#testing-with-a-usb-mouse-or-keyboard}
1. Подключите клавиатуру USB к порту USB на CM7s.
2. Подключите CM7s к монитору HDMI.
3. Если мышь или клавиатура могут нормально управлять системой, порт USB работает правильно (мышь можно использовать только с настольной системой).

##### Тестирование с помощью устройства хранения данных USB {#testing-with-a-usb-storage-device}
1. Сначала подключите флэш-накопитель USB или внешний жесткий диск USB к порту USB на ArmSoM-CM7s.
2. Выполните следующую команду. Если `sdX` устройство появляется в выходных данных, диск USB успешно обнаружен.
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. Используйте `mount` команда для монтирования диска USB под `/mnt`, то вы сможете просмотреть его файлы.

```bash
armsom@armsom:~$ mkdir -p /test
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. После установки используйте `df -h` для просмотра использования емкости диска USB и точки монтирования.

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /test
```

##### USB Камера {#cm7s-usb-camera}

1. Подключите USB-камеру с поддержкой UVC к порту USB Host на CM7s-IO.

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

#### 3.6 М.2 Ключ М {#36-m2-key-m}

CM7s-IO имеет разъем M.2 Key M:

- На задней панели изделия имеется разъем M.2 Key M. На плате имеется стандартное монтажное отверстие M.2 2280 для твердотельного накопителя M.2 2280 NVMe.  
  **<font color='red'>Примечание. Этот интерфейс M.2 не поддерживает твердотельные накопители M.2 SATA.</font>**

После подключения устройства NVMe попробуйте смонтировать его во вновь созданный каталог. Успешное монтирование означает, что оно работает.
```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```

#### 3.7 Слот для карты Micro SD {#37-micro-sd-card-slot}

CM7s-IO имеет стандартный встроенный слот для карты microSD, который в основном используется в качестве загрузочного диска системы или в качестве дополнительного хранилища.

1. Чтобы использовать SD-карту в качестве загрузочного диска системы, вставьте подготовленную загрузочную SD-карту в слот для карты Micro SD перед включением платы.
CM7s сначала загрузится с SD-карты.

2. Чтобы использовать SD-карту в качестве дополнительного хранилища, выполните следующие действия. Сначала проверьте сообщения журнала, генерируемые при вставке SD-карты:
```bash
armsom@armsom:~$ [  293.228591] mmc_host mmc1: Bus speed (slot 0) = 148500000Hz (slot req 150000000Hz, actual 148500000HZ div = 0)
[  293.309039] dwmmc_rockchip fe2c0000.mmc: Successfully tuned phase to 155
[  293.309114] mmc1: new ultra high speed SDR104 SDHC card at address 0001
[  293.310505] mmcblk1: mmc1:0001 ASTC 7.44 GiB
[  293.326321]  mmcblk1: p1 p2
```
Вывод показывает, что система обнаружила вставленную SD-карту (`mmcblk1`, емкость 7.44 ГиБ, с перегородками `p1` и `p2`). Затем проверьте информацию об устройстве SD-карты.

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
Раздел файловой системы `/dev/mmcblk1p2`. Установите SD-карту следующим образом:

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

Подключите проводные наушники со штекером 3,5 мм к CN4 на CM7S-IO. Для записи используется встроенный микрофон J9.

При загрузке система автоматически настраивает встроенную аналоговую звуковую карту. В командах ниже карта выбирается по идентификатору.

##### 1. Список звуковых карт {#1-view-the-systems-sound-cards}

```bash
aplay -l
arecord -l
```

Найдите `rockchipes8388` в списке устройств воспроизведения. Номер карты может измениться при перезагрузке.

##### 2. Проверка левого и правого каналов {#2-configure-audio-controls}

Первая команда проверяет каждый канал по одному разу. Вторая воспроизводит образец в правом канале. Можно указать путь к своему WAV-файлу.

```bash
speaker-test -D plughw:CARD=rockchipes8388,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8388,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

##### 3. Запись звука {#3-record-audio}

Говорите в микрофон в течение пяти секунд.

```bash
arecord -D plughw:CARD=rockchipes8388,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

##### 4. Прослушивание записи {#4-play-audio}

```bash
aplay -D plughw:CARD=rockchipes8388,DEV=0 /tmp/mic.wav
```

#### 3.9 40 ПИН-код {#39-40-pin}

CM7s имеет разъем 40 и GPIO, который совместим с наиболее распространенными сенсорными приложениями.

##### Использование проводки-армбиана {#using-wiring-armbian}

Загрузите исходный код WiringOP на плату разработки: [проводка-армбиан](https://github.com/ArmSoM/wiring-armbian)

- После загрузки исходного кода WiringOP соберите и установите его, выполнив следующие команды:
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ chmod +x build
armsom@armsom:~$ sudo ./build
```

- После завершения сборки отредактируйте `/etc/armbian-release`, измените имя доски на `'armsom-cm7s'`, затем сохраните и выйдите.
```bash
armsom@armsom:~$ sudo vi /etc/armbian-release
BOARD=armsom-cm7s
```

- Результат `gpio readall` тестовая команда показана ниже.
```bash
 armsom@armsom:~$ sudo gpio readall
 +------+-----+----------+--------+---+  ArmSoM-CM7s +---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |   63 |   0 | I2C8_SDA | (null) | 0 |  3 || 4  |   |        | 5V       |     |      |
 |   62 |   1 | I2C8_SCL | (null) | 0 |  5 || 6  |   |        | GND      |     |      |
 |   39 |   2 | GPIO1_A7 |     IN | 1 |  7 || 8  | 1 | ALT10  | UART2_TX | 3   | 13   |
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | UART2_RX | 4   | 14   |
 |  130 |   5 | GPIO4_A2 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO3_B2 | 6   | 106  |
 |   13 |   7 | GPIO4_A3 |  ALT10 | 1 | 13 || 14 |   |        | GND      |     |      |
 |   18 |   8 | GPIO0_C2 |     IN | 1 | 15 || 16 | 0 | IN     | UART6_RX | 9   | 32   |
 |      |     |     3.3V |        |   | 17 || 18 | 0 | IN     | UART6_TX | 10  | 33   |
 |   42 |  11 | SPI_MOSI |     IN | 0 | 19 || 20 |   |        | GND      |     |      |
 |   41 |  12 | SPI_MISO |     IN | 0 | 21 || 22 | 1 | IN     | GPIO1_B0 | 13  | 40   |
 |   43 |  14 | SPI_SCLK |     IN | 0 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 44   |
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 45   |
 |   57 |  17 | I2C7_SDA | (null) | 0 | 27 || 28 | 0 | (null) | I2C7_SCL | 18  | 56   |
 |   58 |  19 | UART4_TX | (null) | 0 | 29 || 30 |   |        | GND      |     |      |
 |   59 |  20 | UART4_RX | (null) | 0 | 31 || 32 | 1 | IN     | PWM14_M1 | 21  | 138  |
 |  139 |  22 |  CAN1_TX |     IN | 1 | 33 || 34 |   |        | GND      |     |      |
 |   52 |  23 | GPIO1_C4 |  ALT11 | 1 | 35 || 36 | 0 | (null) | GPIO1_D5 | 24  | 61   |
 |   54 |  25 | GPIO1_C6 |     IN | 1 | 37 || 38 | 1 | IN     | UART0_RX | 26  | 20   |
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | UART0_TX | 27  | 21   |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+  ArmSoM-CM7s +---+--------+----------+-----+------+
```

- Установите вывод GPIO в режим вывода. Аргументом является номер wPi, соответствующий выводу.

```bash
armsom@armsom:~$ sudo gpio mode 5 out
```

- Считайте текущий логический уровень соответствующего вывода.
```bash
armsom@armsom:~$ sudo gpio read 5
0
```

- Установите вывод GPIO для вывода высокого уровня. Затем измерьте напряжение на выводе мультиметром; значение 3.3 V указывает на успех.

```bash
armsom@armsom:~$ sudo gpio write 5 1
armsom@armsom:~$ sudo gpio read 5
1
```

- Установите вывод GPIO для вывода низкого уровня. Затем измерьте напряжение на выводе мультиметром; значение 0 V указывает на успех.
```bash
armsom@armsom:~$ sudo gpio write 5 0
armsom@armsom:~$ sudo gpio read 5
0
```

- Остальные контакты можно настроить таким же образом; просто измените номер wPi на номер, соответствующий нужному выводу.

#### 3.10 RGB-светодиод {#310-rgb-led}

CM7s имеет пользовательский светодиод (зеленый) и светодиодный индикатор питания (красный).

- Пользовательский светодиод
  По умолчанию он действует как индикатор сердечного ритма и может управляться пользователем.

- Светодиодный индикатор питания
  По умолчанию постоянно горящий светодиод указывает на то, что система работает нормально.

Пользовательским светодиодом можно управлять с помощью следующих команд.

```bash
armsom@armsom:~$ echo 0 > /sys/class/leds/led-green-usr/brightness (off)
armsom@armsom:~$ echo 1 > /sys/class/leds/led-green-usr/brightness (on continuously)
armsom@armsom:~$ echo heartbeat > /sys/class/leds/led-green-usr/trigger (restore heartbeat mode)
```

#### 3.11 РТК {#311-rtc}

- CM7s объединяет **LK8563S** РТК-чип. CM7s-IO также имеет встроенный разъем VRTC для батареи RTC.

```bash
armsom@armsom:~$ sudo dmesg | grep -w rtc
[    2.024480] rtc-hym8563 6-0051: rtc information is invalid
[    2.032951] rtc-hym8563 6-0051: registered as rtc0
[    2.033959] rtc-hym8563 6-0051: setting system clock to 2021-01-01T12:00:00 UTC (1609502400)
```

- Найдите `rtc0`, затем используйте следующие команды, чтобы установить системное время и синхронизировать его с `rtc0`.

```bash
// Read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00

// View the current system time
armsom@armsom:~$ date
Tue Apr 28 07:26:38 AM CST 2026

// Set the system time
armsom@armsom:~$ sudo date -s "2026-10-12 10:30:00"
Mon Oct 12 10:30:00 AM CST 2026

// Write the current system time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

// Read the RTC chip's time again
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-10-12 10:30:45.494092+08:00
```

- Если подключена батарея RTC, выключите питание и перезапустите CM7s, затем проверьте время RTC. Следующая команда должна показать, что RTC сохраняет установленное выше время (как будто он не потерял питание).
- Если батарея RTC не подключена, следующая команда покажет, что время сброшено, поскольку RTC потерял питание и данные.

```bash
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00
```

#### 3.12 MIPI-CSI {#312-mipi-csi}

| Разъём | Модуль камеры | Разрешение и частота кадров сенсора |
| --- | --- | --- |
| MIPI-CSI0 · CAM0 (J25) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (кадрирование)<br/>640×480 @ 30 fps |
| MIPI-CSI0 · CAM0 (J25) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (кадрирование)<br/>640×480 @ 30 fps |
| MIPI-CSI1 · CAM1 (J12) | [ArmSoM Camera Module 1 (OV13850)](#ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |

:::caution Внимание

**Отключите питание перед подключением или отсоединением шлейфа.** Выбирайте оверлей по фактическому адресу I²C датчика IMX219. Некоторые модули ArmSoM тоже используют `0x10`.

:::

<span id="enable-camera-configuration" className="armsom-section-anchor" />

**Включение камеры из командной строки (все системы)**

В файле конфигурации загрузки удалите `#` в начале строки для нужного разъёма и модуля. Закомментируйте остальные строки камер для этого разъёма.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm7s-io.txt
```

```ini
# MIPI-CSI0 · CAM0 (J25)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-raspberry-cam-v2-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-armsom-cam-m2-imx219-cs0-overlay.dtbo

# MIPI-CSI1 · CAM1 (J12)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-armsom-cam-m1-ov13850-cs1-overlay.dtbo
```

**Графическое меню · только ArmSoM OS**

Выполните `sudo armsom-overlay` в терминале. Перемещайтесь клавишами ↑/↓ и нажимайте пробел (Space), чтобы снять отметку со старого модуля и выбрать новый для того же разъёма. Нажмите Esc, в окне **Review** выберите **OK** и нажмите Enter. См. [руководство по настройке оверлеев](/advanced-manual/overlay#menu-config).

После сохранения настроек любым из двух способов выполните `sudo reboot`. Если нужного оверлея нет, обновите ядро и файлы дерева устройств для своей платы.

<span id="check-cameras-and-device-nodes" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Определение камер и видеоустройств**

```bash
armsom-camera list
```

Найдите `/dev/videoN` по модели и разъёму и подставьте этот путь в команды ниже.

<span id="tools-and-the-3a-service" className="armsom-section-anchor" />

<details>
<summary>Установка утилит для камеры при необходимости</summary>

Если система не находит `gst-launch-1.0`, выполните следующие команды.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Фото и видео можно снимать в настольной и серверной версиях. Для предпросмотра нужен рабочий стол. Для выхода нажмите `Ctrl+C`. Перед сменой режима остановите съёмку и закройте предпросмотр.

##### MIPI-CSI0 · J25 {#cm7s-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#imx219-camera}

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
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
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

<details>
<summary>MJPEG / AVI · 1920×1080 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videoconvert ! jpegenc ! avimux ! filesink location=imx219.avi
sudo armsom-camera reset --camera imx219
```

</details>

##### MIPI-CSI1 · J12 {#cm7s-io-csi-ov13850}

###### ArmSoM Camera Module 1 (OV13850) {#ov13850-camera}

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
    mpph264enc level=60 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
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

##### Предварительный просмотр обеих камер одновременно {#preview-both-cameras-simultaneously}

Загрузите [CM7s скрипт предварительного просмотра в двух окнах](/files/cm7s-dual-camera-preview.py) к доске. В локальном настольном терминале войдите в его каталог и запустите:

```bash
sudo apt-get install -y python3-gi gir1.2-gtk-3.0 gir1.2-gstreamer-1.0 gir1.2-gst-plugins-base-1.0
sudo systemctl restart rkaiq_3A.service
python3 cm7s-dual-camera-preview.py
```

Скрипт нацелен на экран 1920×1080 с IMX219 слева и OV13850 справа. Выходные данные каждого ISP имеют размер 640×480, масштабированный пропорционально 960×720 без обрезки. Обновите список камер, если номера узлов различаются. Пресса `Ctrl+C` выйти.

Пример предварительного просмотра с двойной камеры:

![CM7s IMX219 and OV13850 simultaneous preview](/img/cm/cm7s-dual-camera-preview.webp)

:::tip

В настольной версии Debian 12 камеру и режим также можно выбрать в Cheese и guvcview. См. [Приложения ArmSoM для работы с камерой](/advanced-manual/armsom-camera).

:::

#### 3.13 MIPI ДСИ {#313-mipi-dsi}

Интерфейс CM7s MIPI-DSI поддерживает разрешения до 2K@60Hz..

1. Подключите ленточный кабель, как показано ниже.

![cm5-io-display-10-hd](/img/cm/cm5-io-display-10-hd.png)

<div className="armsom-image-caption">cm5-io-display-10-hd</div>


2. Изображение Linux по умолчанию не включает конфигурацию ЖК-дисплея MIPI. Чтобы использовать ЖК-дисплей MIPI, включите его вручную.

```bash
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-cm7s-io.txt
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-display-1200x1900-10.1hd-overlay.dtbo
```
Раскомментируйте эту строку, сохраните и выйдите, затем перезагрузитесь. ЖК-дисплей должен загореться.

<span id="cm7s-certificates" className="armsom-section-anchor" />

## Сертификат продукта {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

![Сертификат CE, декларация поставщика о соответствии требованиям FCC и сертификат RoHS для ArmSoM-CM7S](/img/cm/cm7s-ce-fcc-rohs.webp)

<div className="armsom-image-caption">cm7s-ce-fcc-rohs</div>

## Заявление о поставках {#supply-statement}

ArmSoM-CM7s будут производиться как минимум до августа 2034.

## Приобретение образцов {#purchase-samples}

ArmSoM Официальный сайт: [https://www.armsom.org/product-page/cm7s](https://www.armsom.org/product-page/cm7s)

ArmSoM Официальный магазин AliExpress: [https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869](https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869) 

ArmSoM Официальный магазин Taobao: [https://item.taobao.com/item.htm?id=1074292029401](https://item.taobao.com/item.htm?id=1074292029401)

Для OEM и ODM, пожалуйста, свяжитесь с: sales@armsom.org

## Экспертная точка зрения {#expert-perspective}

<!-- - [itsfoss ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM7s Powerful Replacement for Raspberry Pi CM4
- [Technically Unsure](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 | Can it outperform Raspberry Pi CM5?
- [Platima Tinkers](https://www.youtube.com/watch?v=p55ehXBBLPE): ArmSoM CM5 review: an RK3576 compute module with true CM4 compatibility
- [sbc compare](https://sbc.compare/83-armsom-cm5-8gb): CM5  Benchmark Comparison on sbc.compare -->

## Случай пользователя {#user-case}

<!-- - [edge machine learning](https://www.armsom.org/post/accelerating-conservation-science-with-armsom-cm5-som): edge machine learning -->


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
