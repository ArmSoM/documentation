---
title: "ArmSoM AIM3 | Документация вычислительного модуля RK3568B2"
image: /img/armsom-social-card.png
description: "ArmSoM-AIM3"
keywords: [armsom, armsom-aim3, RK3568  Development Boards, RK3568 Core borad, rockchip]
sidebar_label: "AIM3"
sidebar_position: 3
slug: /armsom-aim3
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';

<span id="aim3-product-overview" className="armsom-section-anchor" />

<ProductIntro model="aim3" title="AIM3 Обзор продукта" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Обзор {#overview}
ArmSoM-AIM3 — это однокристальная система общего назначения (SoC) среднего и высокого класса, отличающаяся высокой производительностью и низким энергопотреблением. Созданный по техпроцессу 22nm, он объединяет:
- Четырехъядерный процессор ARM Cortex-A55 @ 2GHz
- Графический процессор ARM Mali G52
- NPU с поддержкой INT8/INT16/FP16/BFP16 с вычислительной мощностью 1 TOPS@INT8
- Усовершенствованный блок обработки видео, поддерживающий:
  - 4Kp60 H.265/VP9 декодирование
  - 1080p60 Кодировка H.264

### Ключевые характеристики {#key-specifications}
- **SOC**: Rockchip RK3568
- **Память**: 2/4/8GB LPDDR4x
- **Хранение**: 8/16/32/64GB eMMC
- **Входное напряжение модуля**: Рекомендуется 4.0V; не превышать 5.5V. Пиковый входной ток: 3A.
- **Рабочая температура**: 0℃ ~ 60℃
- **Размеры**: 92×62×14.6mm
- **Поддержка ОС**:
  - Официально: Android 12, Debian 11, Buildroot
  - Сообщество: Armbian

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

<span id="product-manual" className="armsom-section-anchor" />

## Руководство пользователя {#getting-started}
<a href="./armsom-aim7#aim-io-user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>Руководство пользователя AIM-IO</h2>
            <p>Краткое руководство по использованию AIM-IO</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Технические характеристики оборудования {#hardware-specifications}

### Макет интерфейса {#interface-layout}
![ArmSoM-AIM3-a](/img/aim/aim3-a.png)

<div className="armsom-image-caption">ArmSoM-AIM3-a</div>

![ArmSoM-AIM3-b](/img/aim/aim3-b.png)

<div className="armsom-image-caption">ArmSoM-AIM3-b</div>


:::tip

Все контакты GPIO поддерживают совместимость с платами разработки NVIDIA Jetson TX2 и Nano и имеют идентичный форм-фактор.

:::

### Блок-схема {#block-diagram}

<details>
    <summary>Rockchip RK3568B2 (SoC)</summary>

![Rockchip RK3568B2](/img/sige/rk3568b2.png)

</details>

### Подробные характеристики {#detailed-specifications}
<details>
    <summary>Полные характеристики оборудования</summary>

<table>
    <thead>
        <tr>
            <th>Категория</th>
            <th>Особенности</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>Дисплей</th>
            <td><li>1× HDMI интерфейс</li><li>Интерфейс 1× eDP, представленный отдельно от HDMI</li><li>1× 4-полоса MIPI Интерфейс DSI; перевозчик должен проложить необходимые полосы</li></td>
        </tr>
        <tr>
            <th>Камера</th>
            <td><li>2x 2-полоса MIPI CSI (2.5Gbps на полосу)</li></td>
        </tr>
        <tr>
            <th>сеть</th>
            <td>
              <li>1x GMAC с интерфейсом RGMII/RMII</li>
              <li>10/100/1000Mbps поддержка</li>
            </td>
        </tr>
        <tr>
            <th>высокоскоростной</th>
            <th><li>1x PCIe 2.0</li>
            <li>1x PCIe 3.0x2</li>
            <li>1x SATA</li>
            </th>
        </tr>
        <tr>
            <th>USB</th>
            <td><li>1x USB 3.0 (1-е поколение)</li><li>3x USB 2.0</li></td>
        </tr>
        <tr>
            <th>I/O</th>
            <td><li>Отладка UART x1, UART+FC x2</li>
                <li>SPI x2, I2C x4 (1.8V/3.3V)</li>
                <li>CAN x1, I2S x2</li>
                <li>СД 4.0/SDIO 3.0</li>
                <li>PWM x4, GPIOs</li></td>
        </tr>
    </tbody>
</table>
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ресурсы для разработки {#development-resources}

### Исходники SDK {#sdk-sources}

<div class="cards">
<a href="https://github.com/armbian/build" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Armbian</h2>
            <p>Система сборки Armbian Linux</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>AIM3 Linux</h2>
            <p>Ядро Linux для Rockchip</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>AIM3 U-Boot</h2>
            <p>Исходный код загрузчика</p>
        </div>
    </div>
</a>

<a href="./advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>Запуск моделей ИИ на Rockchip</p>
        </div>
    </div>
</a>
</div>

### Официальные изображения {#official-images}
ArmSoM предоставляет следующие официальные образы системы. Выберите соответствующую папку продукта и версию образа на общем диске.

| OS | Описание | Скачать |
|:---:|:---|:---:|
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 для AIM3:** <br/>Debian 12 (Книжный червь) образы системы. Откройте соответствующую папку продукта на общем диске; Там перечислены доступные версии и варианты для настольных компьютеров. | [Корневая папка Google Диска](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![android](/img/sige/android.png) | **Android 12 для AIM3:**  Улучшенный контроль конфиденциальности и функции на базе искусственного интеллекта | Скоро |

[Запись образа системы](./getting-start/flash-img)

### Изображения сообщества {#community-images}
| OS | Описание | Скачать |
|:---:|:---|:---:|
| ![armbian](/img/armbian-logo.png) | **Armbian для AIM3:**  Настраиваемые сборки Linux для SBC | [Armbian Изображение](https://armbian.com/boards?vendor=armsom) |

### Документация по оборудованию {#hardware-resources}

Откройте папку AIM3 на Google Диске.

<div class="cards">
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📦</i>
        </div>
        <div class="content">
            <h2>AIM3 · Электрические схемы</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📐</i>
        </div>
        <div class="content">
            <h2>AIM3 · Чертежи 2D</h2>
        </div>
    </div>
</a>
</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## Сертификаты {#certifications}
- Соответствует CE/FCC/RoHS

<span id="doc-section-6" className="armsom-section-anchor" />

## Доступность {#availability}
ArmSoM-AIM3 будут производиться как минимум до августа 2034.

## Покупка {#purchasing}
- Официальный магазин: 
- OEM запросы: sales@armsom.org

## Важные примечания {#important-notes}
:::caution
осторожно [Защита от ЭСР]
1. При работе всегда надевайте антистатические браслеты на запястья.
2. Храните в антистатических пакетах, когда не используете.
3. Избегайте прямого контакта с компонентами IC.

:::

:::danger [Управление температурным режимом]
- Температура поверхности чипа может превышать 60°C без охлаждения.
- Используйте официальный [комплекты охлаждения](./sige-active-cooling-kit) или сторонние решения
- Обеспечьте надлежащую вентиляцию во время работы.

:::
