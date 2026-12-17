---
description: "Официальная техническая документация ArmSoM для модуля камеры ArmSoM 1. Найдите спецификации продукта, этапы настройки, руководство по использованию и ссылки на встроенные разработки."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM  Camera Module 1"]
image: /img/accessories/armsom-camera-module1.png
sidebar_label: "Модуль камеры 1"
slug: /armsom-camera-module1
sidebar_position: 15
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Модуль камеры 1 {#armsom-camera-module-1}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Введение продукта</a><a href="#compatibility">Совместимость</a><a href="#pinout">Распиновка</a><a href="#purchase-samples">Приобретение образцов</a></nav>

## 1. Введение продукта {#product-introduction}

ArmSoM использует высокопроизводительную сверхпрозрачную камеру 4K ov13850.

Модуль OV13850 имеет следующие характеристики:
* Размер пикселя: 1.12 мкм × 1.12 мкм
* 13 миллионов пикселей, 30fps
* Поддерживает размеры изображений 13.2MP (4224 x 3136), 10MP (4224 x 2376), 2K (2112 x 1568), EIS1080P (2112 x 1188), EIS 720P (1408 x 792) и т. д.
Управление двухпроводной последовательной шиной (SCCB)
* До 4-канала MIPI последовательного выхода
* Диапазон рабочих температур: 0 ℃~60 ℃, диапазон температур хранения: -30 ℃~80 ℃.

<figure className="armsom-doc-figure" style={{maxWidth: 310}}>
  <img src={useBaseUrl('/img/accessories/camera-module1-front.webp')} width="848" height="848" style={{height: 'auto'}} alt="Вид спереди на ArmSoM Camera Module 1 с объективом и разъёмом для шлейфа" />
  <figcaption>Вид модуля камеры спереди</figcaption>
</figure>


<span id="doc-section-1" className="armsom-section-anchor" />

## 2. Совместимость {#compatibility}
- Sige 3/5/6/7
- LM7 & W3
- CM5 / CM7S
- AIM5 / AIM7

<span id="doc-section-2" className="armsom-section-anchor" />

## 3. Распиновка {#pinout}

<figure className="armsom-doc-figure" style={{maxWidth: 1040}}>
  <img src={useBaseUrl('/img/accessories/camera-module1-ribbon.webp')} width="1640" height="365" style={{height: 'auto'}} alt="ArmSoM Camera Module 1 с подключённым шлейфом FPC" />
  <figcaption>Модуль камеры с подключённым шлейфом FPC</figcaption>
</figure>

|№ контакта| SYMBOL| Описание |
| -------- | ----------- | ----------- |
|1| GND| Земля
|2| CSI_RX_D3N| Канал 3 дифференциальный отрицательный сигнал
|3| CSI_RX_D3P| Канал 3 дифференциальный положительный сигнал
|4| GND| Земля 
|5| CSI_RX_D2N| Канал 2 дифференциальный отрицательный сигнал
|6| CSI_RX_D2P| Канал 2 дифференциальный положительный сигнал
|7| GND |Земля 
|8| NC | NC
|9| NC | NC
|10| GND| Земля 
|11| CSI_RX_D1N | Канал 1 дифференциальный отрицательный сигнал
|12| CSI_RX_D1P |Канал 1 дифференциальный положительный сигнал
|13| GND| Земля 
|14| CSI_RX_D0N |Канал 0 дифференциальный отрицательный сигнал 
|15| CSI_RX_D0P| Канал 0 дифференциальный положительный сигнал
|16| GND| Земля 
|17| CSI_RX_CLK0N|выходной тактовый дифференциал, отрицательный сигнал
|18| CSI_RX_CLK0P|выходной тактовый дифференциал положительного сигнала
|19| MIPI_VSYNC| Сигнал кадровой синхронизации
|20| MIPI_CLKOUT |тактовый сигнал
|21| NC | NC
|22| NC | NC
|23| MIPI_CSI_PDN| сигнал управления
|24| I2C_SCL| I2C тактовый сигнал
|25| I2C_SDA| I2C сигнал данных 
|26|  NC | NC
|27| RESET| Сигнал глобального сброса
|28-29| VCC_3V3 |VCCIO 
|30-31| VCC_5V0 |VCCIO 
<br/>
<div class="cards">
    <a href="https://drive.google.com/file/d/1A4pPL4b7qqqc8NED2NxWfeoRC7hlyvSu/view?usp=drive_link" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>ArmSoM Модуль камеры 1</h2>
            </div>
        </div>
    </a>
</div>

<span id="doc-section-3" className="armsom-section-anchor" />

## 4. Приобретение образцов {#purchase-samples}
ArmSoM интернет-магазин: [https://www.armsom.org/product-page/camera-module-1](https://www.armsom.org/product-page/camera-module-1)
 
ArmSoM Интернет-магазин Алиэкспресс: [https://aliexpress.com/item/3256806937514891.html](https://aliexpress.com/item/3256806937514891.html) 

ArmSoM Магазин Таобао: [https://item.taobao.com/item.htm?ft=t&id=802634842391](https://item.taobao.com/item.htm?ft=t&id=802634842391)

OEM и ODM, пожалуйста, свяжитесь с: sales@armsom.org
