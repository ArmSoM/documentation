---
description: "Официальная техническая документация ArmSoM для дисплея ArmSoM Display 10 HD. Найдите спецификации продукта, этапы настройки, руководство по использованию и ссылки на встроенные разработки."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM Display 10 HD"]
image: /img/armsom-social-card.png
sidebar_label: "Дисплей 10 HD"
sidebar_position: 18
slug: /armsom-display-10-hd
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Дисплей 10 HD {#armsom-display-10-hd}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Введение продукта</a><a href="#compatibility">Совместимость</a><a href="#general-information">Общая информация</a><a href="#pinout">Распиновка</a><a href="#resources">Ресурсы</a><a href="#purchase-samples">Приобретение образцов</a></nav>

## 1. Введение продукта {#product-introduction}

Модель дисплея ArmSoM Дисплей 10 HD1 представляет собой модуль TFT LCD (тонкопленочный транзисторный жидкокристаллический дисплей) с круглосуточным режимом работы. Эта модель состоит из ЖК-панели TFT, схемы управления и подсветки, а также имеет активную область дисплея размером 10.1 дюйма по диагонали с разрешением FHD (1200 по горизонтали и 1920 по вертикали) в виде полосок. Отображение 16.7M цветов с помощью 8-битного входного сигнала RGB.

Подходит для интерактивных проектов, таких как планшеты, развлекательные системы и информационные панели.

<figure className="armsom-doc-figure">
  <a href="/img/accessories/armsom-display-10hd.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="armsom-display-10hd" /></a>
  <figcaption>Armom-Display-10hd</figcaption>
</figure>


<span id="doc-section-1" className="armsom-section-anchor" />

## 2. Совместимость {#compatibility}
- Сиге 3/5/7
- CM5
- LM7 & W3

<span id="doc-section-2" className="armsom-section-anchor" />

## 3. Общая информация {#general-information}
- Габаритные размеры: 143×228.70×2.25 (ТИП.) мм 
- Площадь дисплея: 135.36(H)×216.58(V) мм 
- Количество пикселей: 1200RGB(H)×1920(V) пикселей 
- Шаг пикселя: 0.1128 (H)×0.1128(V) мм 
- Расположение пикселей: RGB с вертикальной полосой. 
- Режим дисплея: IPS 
- Обработка поверхности: AG 
- Подсветка: Белый светодиод 
- Системный интерфейс: полоса 4 MIPI 
- NTSC: 72(тип) % 
- Направление просмотра: ВСЕ ВИД 
- Потребляемая мощность: подлежит уточнению, мВт


<span id="doc-section-3" className="armsom-section-anchor" />

## 4. Распиновка {#pinout}
|№ контакта| SYMBOL| Описание |
| -------- | ----------- | ----------- |
|1| NC| OPEN 
|2-3| VDDIN | ИСТОЧНИК ПИТАНИЯ 3.3V
|4| GND| Земля 
|5| RESET| Сигнал глобального сброса, =VDDIN 
|6| NC| OPEN 
|7| GND |Земля 
|8| MIPI_TDN0| MIPI ввод данных. 
|9| MIPI_TDP0| MIPI ввод данных. 
|10| GND| Земля 
|11| MIPI_TDN1| MIPI ввод данных. 
|12| MIPI_TDP1 |MIPI ввод данных. 
|13| GND| Земля 
|14| MIPI_TCN |MIPI тактовый вход. 
|15| MIPI_TCP| MIPI тактовый вход. 
|16| GND| Земля 
|17| MIPI_TDN2| MIPI ввод данных. 
|18| MIPI_TDP2 |MIPI ввод данных. 
|19| GND| Земля 
|20| MIPI_TDN3 |MIPI ввод данных. 
|21| MIPI_TDP3| MIPI ввод данных. 
|22| GND | Земля
|23-24| NC| OPEN 
|25| GND| Земля 
|26| NC| OPEN 
|27| CABC |PWM сигнал управления светодиодным драйвером 
|28-29| NC |OPEN 
|30| GND| Земля 
|31-32| LEDK |Светодиодный катод 
|33-38| NC |OPEN 
|39-40| LEDA |Светодиодный анод
<span id="doc-section-4" className="armsom-section-anchor" />

## 5. Ресурсы {#resources}
<div class="cards">
    <a href="https://drive.google.com/file/d/13BqkwRQGyNxGWXQ_LBf9IrNkQIbPgAB4/view?usp=drive_link" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>Armsom-10HD.dwg</h2>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1thrBg90Zbeda20YROLaKWQCQYW65OX6S" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📜</i>
            </div>
            <div class="content">
                <h2>armsom-10HD.pdf</h2>
            </div>
        </div>
    </a>

</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## 6. Приобретение образцов {#purchase-samples}

ArmSoM интернет-магазин: [https://www.armsom.org/product-page/armsom-display-10-hd](https://www.armsom.org/product-page/armsom-display-10-hd)
 
ArmSoM Интернет-магазин Алиэкспресс: [https://aliexpress.com/item/3256806439494827.html](https://aliexpress.com/item/3256806439494827.html) 

ArmSoM Магазин Таобао: [https://item.taobao.com/item.htm?id=770587380434](https://item.taobao.com/item.htm?id=770587380434)

OEM и ODM, пожалуйста, свяжитесь с: sales@armsom.org
