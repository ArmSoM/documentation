---
title: "ArmSoM LM7 | RK3588 Документация по системе-на-модуле LGA"
description: "ArmSoM LM7 — это система-на-модуле RK3588 LGA для глубоко интегрированных встраиваемых продуктов с процессором 8, производительностью NPU до 6 TOPS, опциями памяти и поддержкой индивидуальной конструкции несущей платы."
keywords: [ArmSoM LM7, RK3588 LGA module, system on module, embedded AI, custom carrier board]
sidebar_label: "LM7"
sidebar_position: 4
slug: /armsom-lm7
image: /img/lm/lm7.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';

<span id="product-introduction-lm7" className="armsom-section-anchor" />

<ProductIntro model="lm7" title="Введение продукта: LM7" />

<div className="armsom-design-preview" data-page="lm7" />

Давайте познакомимся с LM7 за 5 минут.

<section className="preview-product"><div className="preview-product__visual"><img src={require('@site/static/img/lm/lm7.png').default} alt="ArmSoM-lm7" width="636" style={{display: 'block', width: '636px', maxWidth: '100%', height: 'auto', margin: '1.25rem auto'}} /><div className="armsom-image-caption">ArmSoM-lm7</div></div><div className="preview-product__facts"><span className="preview-kicker">Вычислительный модуль LGA</span><h2>Rockchip RK3588</h2><p>Базовые вычисления. Ваш следующий продукт.</p><dl><div><dt>CPU</dt><dd>8 ядер</dd></div><div><dt>NPU</dt><dd>6 TOPS</dd></div><div><dt>LGA</dt><dd>506 ПИН-код</dd></div><div><dt>PCB</dt><dd>45 × 50 mm</dd></div></dl><a className="armsom-button armsom-button--primary" href="#doc-section-4">Изучите ресурсы ↗</a><a className="preview-text-link" href="#doc-section-2">Прочтите руководство пользователя →</a></div></section>

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Обзор {#overview}

В ArmSoM-LM7 используется новейший флагман Rockchip RK3588, который представляет собой восьмиядерный 64-битный процессор с максимальной частотой до 2.4GHz и NPU 6 TOPS. Он поддерживает до 32GB большой памяти.

Поддерживает кодирование и декодирование видео 8K, корпус LGA обеспечивает более высокую пропускную способность и стабильность. 






Мы можем предоставить пользователям эталонные материалы по проектированию плинтусов для самостоятельной настройки. 

Его можно применять в самых разных областях, таких как ПК ARM, периферийные вычисления, облачные серверы, искусственный интеллект, облачные вычисления, виртуальная/дополненная реальность, блокчейн, интеллектуальные сетевые видеорегистраторы и т. д.

:::tip
подсказка Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) SBC с ИИ;
- [ArmSoM-AIM7](./armsom-aim7) AIM7 основная плата, [ArmSoM-AIM-IO](./armsom-aim7#aim-io)  Плата ввода-вывода AIM Companion;
- [ArmSoM-LM7](./armsom-lm7) Основная плата LGA, [ArmSoM-W3](./armsom-w3) Комплект для изготовления основной платы LGA;

Благодаря мощной экосистеме и разнообразию модулей расширения ArmSoM может помочь пользователям легко перейти от идей к прототипу и массовому производству, что делает его идеальной творческой платформой для творцов, мечтателей и любителей.

:::

### Ключевые параметры  {#key-parameters}

- **SOC**: Rockchip RK3588
- **CPU**: RK3588 четырехъядерный процессор Cortex-A76 @ 2.4GHz + четырехъядерный процессор Cortex-A55 @ 1.8GHz, 8нм техпроцесс  
- **GPU**: ARM Mali-G610 MP4
- **NPU**: Вычислительная мощность до 6 TOPS (INT8), поддерживает смешанные вычисления INT4/INT8/INT16.
- **ВПУ/кодек**:  
  - **Аппаратное декодирование**: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **Аппаратное кодирование**: 8K@30fps H.265 / H.264
- **RAM**: 4GB/8GB/16GB (макс. 32GB) 64бит LPDDR4/LPDDR4x
- **Вспышка**: 16GB/32GB/64GB/128GB eMMC
- **Входное напряжение модуля**: Рекомендуется 4.0V; не превышать 5.5V. Пиковый входной ток: 3A.
- **Рабочая температура**: 0°C ~ 70°C
- **Тип интерфейса**: Корпус LGA, всего 506 контактов
- **Операционные системы**: 
  - **ArmSoM официальные изображения**: Debian 12, Ubuntu 22.04, Android 12
  - **При поддержке третьей стороны**: Armbian, Ubuntu 20.04, Ubuntu 22.04, Kylin OS
- **PCB**: 12-слойная конструкция печатной платы
- **Вес**: Около 13.4г  
- **Размер**: 45mm × 50mm × 4.5mm (сверху: 2.2mm + плата: 1.2mm + снизу: 1.1mm)

### Питание модуля {#module-power-supply}

| Параметр | Рекомендация |
| --- | --- |
| Рекомендуемое напряжение питания | 4.0V DC |
| Верхний предел входного напряжения | 5.5V — предел, который нельзя превышать, а не рекомендуемое рабочее напряжение |
| Пиковый входной ток | 3A на входе модуля, без платы-носителя и периферии |

**Можно ли подавать на модуль 5V напрямую?**

Проектируйте питание на стабилизированные 4.0V, а не выбирайте 5V по умолчанию. Напряжение на входе PMIC не должно превышать 5.5V. Погрешность DC-DC, выброс при включении или изменении нагрузки могут превысить этот предел и повредить PMIC. Предусмотрите запас по напряжению; одного номинального значения источника недостаточно.

Источник должен обеспечивать пиковый входной ток модуля 3A с дополнительным запасом для платы-носителя, периферии и переходных процессов. Проверьте напряжение, пульсации и выбросы при включении и изменении нагрузки на входе модуля. Эти значения относятся только к модулю. Для DC-разъёма платы-носителя, USB и периферии действуют отдельные требования. Нельзя подавать входное напряжение платы-носителя, например 12V, непосредственно на выводы питания модуля.

Для LM7 сохраняется рекомендуемая стабилизация 4.0V ±5% (3.8–4.2V). Предел 5.5V не означает, что весь интервал 3.8–5.5V проверен как рабочий диапазон.


<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Руководство пользователя {#getting-started}

<a href="./armsom-w3#user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>LM7 Руководство пользователя комплекта разработки</h2>
            <p>Как начать работу с комплектом разработки</p>
        </div>
    </div>
</a>

[Разъём J12 платы W3](/armsom-w3#mipi-csi) поддерживает OV13850 или SC132GS. Проверьте подтяжку RESET на модуле SC132GS.

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

<span id="doc-section-6" className="armsom-section-anchor" />

### Аксессуары {#accessories}

Эти аксессуары подключаются к LM7 через плату-носитель W3.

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
</div>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Аппаратное обеспечение {#hardware}

### Аппаратный интерфейс {#hardware-interface}

:::info  

ArmSoM-LM7 имеет чрезвычайно маленький размер, примерно половину размера кредитной карты.  

:::

![ArmSoM-LM7 front & back](/img/lm/armsom-rk3588_lga_core_board_front_back.png)

<div className="armsom-image-caption">ArmSoM-LM7 спереди &amp; сзади</div>

![ArmSoM-LM7 & Credit-Card-Size.webp](/img/lm/Credit-Card-Size.webp)

<div className="armsom-image-caption">ArmSoM-LM7 &amp; Размер кредитной карты.webp</div>


### Спецификация оборудования {#hardware-spec}

Информация об интерфейсе на этой странице была проверена на соответствие внутренней схеме основного модуля ArmSoM-LM7 V1.1, датированной 2023-12-26. Эта схема не была опубликована. Приведенные ниже возможности интерфейса относятся к сигналам модулей и требуют подходящей несущей платы; мультиплексированные функции, использующие одни и те же контакты или PHY, не являются дополнительными независимыми портами. Не приравнивайте эти возможности к разъемам, установленным на держателе W3.

<details>
    <summary>
        LM7 Спецификация оборудования
    </summary>
    <table>
    <thead>
        <tr>
            <th>Тип</th>
            <th>Функция</th>
            <th>Количество</th>
            <th colspan="2">Параметры</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr >
            <th rowspan="4">Интерфейс видеовхода</th>
            <th>MIPI Комбинированный PHY DC(DPHY/CPHY)</th>
            <th>2</th>
            <th><li>Поддержка DPHY или CPHY</li><li>Поддержка 4-канала MIPI DPHY V2.0，до 4.5Gbps на полосу </li><li>Поддержка 3-канала MIPI CPHY V1.1，до 2.5Gbps на полосу </li></th>
            <th  rowspan="2">Поддерживаемые комбинации MIPI камер:<li>2 MIPI DCPHY + 4 MIPI CSI DPHY (2 полосы)</li><li>2 MIPI DCPHY + 1 MIPI CSI DPHY (4 полос) + 2 MIPI CSI DPHY (2 полос)</li><li>2 MIPI DCPHY + 2 MIPI CSI DPHY (4 полосы)</li></th>
        </tr>
        <tr>
            <th>MIPI CSI DPHY</th>
            <th>4</th>
            <th><li>2-канал MIPI DPHY V1.2, до 2.5Gbps на полосу </li><li>Двойные полосы 2 DPHY можно объединить в одиночные полосы 4 DPHY.</li></th>
        </tr>
        <tr>
            <th>DVP</th>
            <th>≤1</th>
            <th colspan="2"><li>Стандартный 8/10/12/16-битный интерфейс DVP, ввод данных до 150MHz</li><li>Поддержка интерфейса BT.601/BT.656 и BT.1120 VI.</li></th>
        </tr>
        <tr>
            <th>HDMI Прием</th>
            <th>1</th>
            <th colspan="2"><li>Поддержка 3.4Gbps-6Gbps HDMI 2.0</li><li>Поддержка 250Mbps-3.4Gbps HDMI 1.4b</li><li>Поддержка HDCP2.3 и HDCP1.4</li></th>
        </tr>
        <tr>
            <th rowspan="4">Выходной интерфейс дисплея</th>
            <th>Интерфейс HDMI/eDP TX</th>
            <th>≤2</th>
            <th colspan="2"><li>Поддержка двойного мультиплексного интерфейса HDMI/eDP TX (HDMI и eDP в одном мультиплексном интерфейсе не могут работать одновременно
）</li><li>HDMI поддерживает разрешение 7680×4320@60Hz и пропускную способность 3,6,8,10,12Gbps, HDCP2.3 </li><li>eDP поддерживает разрешение 4K@60Hz, каждый интерфейс поддерживает конфигурации x1, x2, x4, поддерживает пропускную способность 1.62Gbps, 2.7Gbps и 5.4Gbps и HDCP1.3</li></th>
        </tr>
        <tr>
            <th>DP TX</th>
            <th>2</th>
            <th colspan="2"><li>Поддержка двух интерфейсов DP TX 1.4a, мультиплексированных с USB3.1 Gen1; каждый интерфейс DP поддерживает линии 1/2/4</li><li>Разрешение до 7680×4320@30Hz (RK3588 Технический паспорт V1.5)</li><li>Поддержка HDCP2.3, HDCP 1.3</li></th>
        </tr>
        <tr>
            <th>MIPI ДСИ</th>
            <th>2</th>
            <th colspan="2"><li>Поддержка двойного MIPI DPHY 2.0 или CPHY 1.1，Разрешение до 4K@60Hz</li><li>Поддержка двойного дисплея MIPI в режиме «левый-правый», поддержка форматов RGB/YUV (до 10бит)</li></th>
        </tr>
        <tr>
            <th>Видеовыход BT.1120</th>
            <th>≤1</th>
            <th colspan="2"><li>Поддержка формата RGB (до 8бит), скорость передачи данных до 150MHz,
                 </li><li>Максимальное разрешение до 1920x1080@60Hz</li></th>
        </tr>
        <tr>
            <th rowspan="3">Аудиоинтерфейс</th>
            <th>I2S</th>
            <th>≤4</th>
            <th colspan="2"><li>8 полосы I2S0/I2S1: поддержка TX и RX, разрешение звука 16-32 бит, частота дискретизации до 192KГц</li><li>2 полосы I2S2/I2S3: поддержка TX и RX, разрешение звука 16-32 бит, частота дискретизации до 192КГц </li></th>
        </tr>
        <tr>
            <th>SPDIF</th>
            <th>≤2</th>
            <th colspan="2"><li>Поддержка хранения аудиоданных 2x 16bit</li><li>Поддержка двухфазного стереовыхода</li></th>
        </tr>
        <tr>
            <th>PDM</th>
            <th>≤2</th>
            <th colspan="2"><li>До 8 каналов, разрешение звука 16-24 бит, частота дискретизации до 192КГц</li><li>Поддержка режима приема мастера PDM</li></th>
        </tr>
        <tr>
            <th>Сетевой порт</th>
            <th>GMAC</th>
            <th>≤2</th>
            <th colspan="2"><li>2 GMAC, обеспечивают интерфейс RGMII/RMII</li><li>Поддержка скорости передачи данных 10/100/1000Mbps</li></th>
        </tr>
        <tr>
            <th rowspan="10">Коммуникационные интерфейсы</th>
            <th>SDIO</th>
            <th>≤1</th>
            <th colspan="2"><li>Поддержка SDIO3.0</li></th>
        </tr>
        <tr>
            <th>USB 2.0 Хост</th>
            <th>2</th>
            <th colspan="2"><li>Поддержка двухканального USB2.0 Хоста</li></th>
        </tr>
        <tr>
            <th>SATA</th>
            <th>≤3</th>
            <th><li> Контроллеры 3 SATA3.0, мультиплексированные с контроллерами PCIe2.0 и USB_HOST2 через PIPE PHY0/1/2</li><li> Поддержка eSATA, скорость передачи данных до 6Gbps</li></th>
            <th rowspan="3"><li>Поддержка комбинированного PIPE PHY0: SATA/PCIe2.1</li><li>Поддержка комбинированного PIPE PHY1: SATA/PCIe2.1</li><li>Поддержка комбинированного PIPE PHY2: SATA/PCIe2.1/USB3.1 Gen1</li></th>
        </tr>
        <tr>
            <th>USB3.1 Gen1</th>
            <th>≤3</th>
            <th><li>USB3.1 Скорость передачи данных Gen1 до 5Gbps</li><li>Двухканальный USB3.1 OTG, мультиплексированный с DP TX (USB3OTG_0 и USB3OTG_1), USB3OTG_0 и USB3OTG_1, поддержка USB Type-C и DP Alt</li><li>Однополосный USB3.1 Хост, мультиплексированный с PIPE PHY2 (USB3OTG_2)</li></th>
        </tr>
        <tr>
            <th>PCIe2.1</th>
            <th>≤3</th>
            <th><li>Каждый интерфейс PCIe2.1 поддерживает полосу 1, скорость передачи данных до 5Gbps.</li></th>
        </tr>
        <tr>
            <th>PCIe3.0</th>
            <th>≤4</th>
            <th colspan="2" ><li>Поддержка RC и EP</li><li> Поддержка скорости передачи данных до 8Gbps на полосу</li><li>Поддержка 4 комбинированных режимов: 1 x4 полосы, 2 x2 полосы, 4 x1 полоса, 1 x2 полосы + 2 x1 полоса</li></th>
        </tr>
        <tr>
            <th>SPI</th>
            <th>≤5</th>
            <th colspan="2"><li>SoC имеет до 5 SPI контроллеров; SPI2 зарезервирован для управления питанием на плате. Для других контроллеров требуется подходящее мультиплексирование контактов и соединения с несущей платой.</li><li>Каждый контроллер поддерживает два выхода выбора чипа.</li><li>Поддержка последовательного ведущего, последовательного ведомого режимов, настройка программного обеспечения</li></th>
        </tr>
        <tr>
            <th>I2C</th>
            <th>≤9</th>
            <th colspan="2"><li>SoC имеет до 9 I2C контроллеров; I2C0 и I2C1 зарезервированы для управления встроенным питанием. Для других контроллеров требуется подходящее мультиплексирование контактов и соединения с несущей платой.</li><li>Поддержка режимов адреса 7-бит и 10-бит.</li><li>Скорость передачи данных в стандартном режиме до 100k бит/с, до 400k бит/с в быстром режиме</li></th>
        </tr>
        <tr>
            <th>UART</th>
            <th>≤10</th>
            <th colspan="2"><li>Встроенные 2 64bit FIFO, могут использоваться для TX и RX отдельно.</li><li>Поддержка передачи и приема последовательных данных 5-бит, 6-бит, 7-бит, 8-бит, скорость передачи данных до 4Mbps</li><li>10 UARTs поддержка режима автоматического управления потоком</li></th>
        </tr>
        <tr>
            <th>CAN</th>
            <th>≤3</th>
            <th colspan="2"><li>Поддержка каналов 3 CAN 2.0B</li><li>Поддержка передачи и приема стандартных и расширенных кадров CAN</li></th>
        </tr>
        <tr>
            <th rowspan="3">Другие интерфейсы</th>
            <th>GPIO</th>
            <th>GPIOs</th>
            <th colspan="2"><li>Напряжение GPIO зависит от мощности ввода-вывода. VCCIO1 и VCCIO3 используйте в этом дизайне 1.8V; не думайте, что все GPIOs являются 3.3V. Согласуйте напряжение логики несущей платы с каждым доменом контактов и используйте сдвиг уровня там, где это необходимо.</li><li>Все GPIOs можно использовать для генерации прерываний.</li><li>Прерывания по уровню поддержки и прерывания по фронту</li><li>Поддержка настраиваемого направления подтягивания (слабое подтягивание и слабое понижение)</li></th>
        </tr>
        <tr>
            <th>ADC</th>
            <th>≤7</th>
            <th colspan="2"><li>Поддержка 7 12bit однотактных входных SAR-АЦП, частота дискретизации до 1MS/s</li><li>SARADC_IN0 используется для выбора режима загрузки; SARADC_IN1 имеет надпись KEY/RECOVERY. Сохраните их функции загрузки/восстановления при проектировании внешних цепей.</li></th>
        </tr>
        <tr>
            <th>PWM</th>
            <th>≤16</th>
            <th colspan="2"><li>До 16 встроенных ШИМ, поддержка режима захвата</li><li>PWM3, PWM7, PWM11, PWM15 оптимизированы для ИК-приложений.</li></th>
        </tr>
    </tbody>
</table>
</details>

:::info   

Величины интерфейса в таблице представляют собой максимальные теоретические значения для аппаратной конструкции или ЦП. 

Большинство функциональных выводов имеют мультиплексированные связи. Для упрощения настройки см. **[Таблица функций выводов](#lm7-hardware-resources)** для LM7.

:::

### Бронирование автобусов на борту {#onboard-bus-reservations}

При проектировании несущей платы зарезервируйте следующие шины RK3588 для встроенной схемы управления питанием модуля LM7:

| Автобус | Использование на борту |
| --- | --- |
| I2C0 (M2) | Управляет регуляторами мощности больших ядер ЦП (RK860-2 / RK860-3). |
| I2C1 (M2) | Управляет регулятором мощности NPU (RK860-2). |
| SPI2 (M2) | Подключается к PMIC RK806-1 через сигналы PMIC_SPI. |

Эти шины зарезервированы для работы модуля; не переназначайте их контроллеры или мультиплексирование контактов для периферийных устройств несущей платы. Выбор другой группы мультиплексора (M0/M1/M2 и т. д.) не создает независимый контроллер.

Другие интерфейсы UART, SPI и I2C должны выбираться в соответствии с определениями контактов LM7 LGA, соединениями несущей платы и конфигурацией программного обеспечения. Контроллер, который не зарезервирован на плате, не может быть автоматически доступен в каждой группе мультиплексора, а мультиплексированные интерфейсы не обязательно могут работать одновременно. UARTs также можно назначить загрузчиком или консолью отладки Linux.

**Примечание к документации:** Приведенная выше информация была сверена со схемой основного модуля ArmSoM-LM7 V1.1 датированной 2023-12-26 (`ArmSoM-LM7_1V1_20231226 sch.pdf`). Это внутренняя схема основного модуля, а не схема несущей платы W3. Он не был публично выпущен и не включен в общедоступный веб-сайт или для загрузки на Google Диск. По вопросам назначения контактов или конструкции несущей платы обращайтесь [ArmSoM техническая поддержка](mailto:fae@armsom.org).

### Комплект разработчика (W3)  {#development-kit-w3}

[ArmSoM-LM7 Комплект разработчика (ArmSoM-W3)](./armsom-w3)

### Аппаратный интерфейс (W3) {#hardware-interface-w3}
<details>
    <summary>
        Аппаратный интерфейс (W3)
    </summary>
    <img
  src="/img/lm/armsom-lm7-development-kit.jpg"
  alt="W3 Hardware Interface"
  className="session-details-live-video"/>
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
            <h2>Ядро W3</h2>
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
            <h2>W3 убут</h2>
            <p>ArmSoM/u-загрузка</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-lm7.dtsi" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>LM7 основной Linux</h2>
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

### Официальные изображения   {#official-images}

ArmSoM предоставляет следующие официальные образы системы. Выберите соответствующую папку продукта и версию образа на общем диске.

Следующие системы были официально протестированы и проверены ArmSoM:  

Ссылка для скачивания:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Ссылка на Google Диск</span>
</a>

| логотип  | Описание  | Скачать|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 для LM7 (W3):** <br/>Debian 12 (Книжный червь) образы системы. Откройте соответствующую папку продукта на общем диске; Там перечислены доступные версии и варианты для настольных компьютеров. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS для LM7 (W3):** <br/>Ubuntu 22.04 Образы системы LTS (Jammy Jellyfish). Выберите подходящее изображение в папке продукта на общем диске. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android12 для LM7:** <br/>Android — это операционная система с открытым исходным кодом, основанная на ядре Linux, которая в основном используется для мобильных устройств, планшетов и умных часов, а также других интеллектуальных устройств. |[Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

#### Информация о выпуске {#release-information}

Посмотреть первоначальное официальное объявление о выпуске ArmSoM-W3 можно здесь:  [Уведомление о выпуске системы для ArmSoM-W3](http://forum.armsom.org/t/231115-system-release-notice-for-armsom-w3/139)

### Сторонние системы   {#third-party-systems}

| логотип  | Описание  | Скачать|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian для W3:** <br/>  Armbian — это платформа сборки вычислений, которая позволяет пользователям создавать готовые к использованию образы с работающими ядрами в переменных конфигурациях пользовательского пространства для различных одноплатных компьютеров. Он предоставляет различные предварительные образы для некоторых поддерживаемых плат. Обычно это ароматизаторы Debian или Ubuntu. | [изображение армянина](https://armbian.com/boards/armsom-w3) |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **Ubuntu-Rockchip для W3:** <br/> Целью этого проекта является предоставление возможностей Ubuntu по умолчанию для устройств Rockchip RK3588. Начните сегодня с образа сервера или рабочего стола Ubuntu для знакомой среды. | [Ubuntu-Rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |


### LM7 Аппаратные ресурсы  {#lm7-hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>LM7 Аппаратные ресурсы</span>
</a>

<br/>

<div class="cards">
    <a href="https://docs.google.com/spreadsheets/d/1hcwwZbGElfGMAEaGHhuznplZgvGaaYRy/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>LM7 Таблица функций выводов</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>LM7 Пакет</h2>
        </div>
    </div>
</a>
</div>
<br/>

#### Ресурсы комплекта разработки (W3) {#development-kit-w3-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>Схемы</h2>
                <p>исходные файлы (orcad)</p>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Контактные площадки платы</h2>
            <p>Исходные файлы печатных плат (PADS) </p>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>2D</h2>
            <p>2D CAD-файлов </p>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>SMD</h2>
            <p>Компоненты Позиция Ссылка на W3</p>
        </div>
    </div>
</a>
</div>

### Примечание   {#note}

:::tip

Не рекомендуется использовать LM7 для дисплея 8K, поскольку выход HDMI 8K предъявляет очень высокие требования к разводке компоновки, которые в принципе недостижимы при проектировании основной платы + базовой платы.  

Вот несколько советов для вашего дизайна:

1. Необходимо использовать цельную конструкцию платы. Обратите внимание, что на всем пути прохождения сигнала HDMI нет изменений слоев.  

2. Строго следуйте рекомендациям по эталонному проектированию аппаратного обеспечения для управления импедансом, согласования длины трасс и т. д.  

3. Разъем HDMI необходим для поддержки протокола HDMI 2.1 и совместимости с 8K.

:::

<span id="doc-section-5" className="armsom-section-anchor" />

## Сертификат продукта {#product-certificate}

### CE/FCC/РоХС {#ce--fcc--rohs}

![armsom-lm7-ce-fc-rohs](/img/lm/armsom-lm7-ce-fc-rohs.webp)

<div className="armsom-image-caption">Armsom-lm7-ce-fc-rohs</div>



## Заявление о поставках {#supply-statement}

ArmSoM-LM7 будут оставаться в производстве как минимум до 2035 января.

## Приобретение образцов  {#purchase-samples}
ArmSoM интернет-магазин: [https://www.armsom.org/product-page/lm7-development-kit](https://www.armsom.org/product-page/lm7-development-kit)
 
ArmSoM Интернет-магазин Алиэкспресс: [https://www.aliexpress.com/item/3256805435700769.html](https://www.aliexpress.com/item/3256805435700769.html) 

ArmSoM Магазин Таобао: [https://item.taobao.com/item.htm?id=714003739668](https://item.taobao.com/item.htm?id=714003739668)

OEM и ODM, пожалуйста, свяжитесь с: sales@armsom.org

## Что другие говорят о W3? {#what-do-others-say-about-the-w3-}

- [sbc сравнить](https://sbc.compare/69-armsom-w3-8gb): Сравнение тестов W3 на sbc.compare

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
