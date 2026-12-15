---
sidebar_label: "Главная страница"
title: "Центр разработчиков открытого оборудования ArmSoM"
description: "Официальная документация разработчика ArmSoM для одноплатных компьютеров и систем-на-модулях Rockchip. Найдите спецификации продукта, изображения Linux, аппаратные ресурсы и учебные пособия по разработке встроенных систем."
keywords: [ArmSoM, Rockchip SBC, system on module, RK3588, RK3576, embedded Linux, RKNN]
image: /img/armsom-docs-social-v2.png
sidebar_position: 1
slug: /
---

import useBaseUrl from "@docusaurus/useBaseUrl";

<div className="armsom-design-preview" data-page="home" />

<section class="armsom-hero">
  <div class="armsom-hero__copy">
    <p class="armsom-eyebrow">ОТКРЫТОЕ ОБОРУДОВАНИЕ · ВСТРОЕННЫЙ ИИ · ROCKCHIP</p>
    <h1>Создавайте следующий встроенный продукт быстрее.</h1>
    <p class="armsom-hero__lead">Изучите одноплатные компьютеры Rockchip, системы-на-модулях, образы Linux и практическую инженерную документацию — от первой загрузки до производственного оборудования.</p>
    <div class="armsom-hero__actions">
      <a class="armsom-button armsom-button--primary" href="#choose-your-platform">Выберите платформу <span>→</span></a>
      <a class="armsom-button armsom-button--secondary" href="./getting-start/cloud-disk">Начать строительство</a>
    </div>
    <div class="armsom-proof"><span><strong>6 TOPS</strong> крайний ИИ</span><span><strong>8K</strong> мультимедиа</span><span><strong>Открыть</strong> аппаратные ресурсы</span></div>
  </div>
  <div class="armsom-hero__visual"><img src={useBaseUrl("/img/banana.jpg")} alt="ArmSoM open-source hardware platforms" width="1362" height="451" loading="eager" fetchpriority="high" /></div>
</section>

<nav className="preview-resources" aria-label="Quick resources"><a href="/ru/getting-start/cloud-disk"><strong>Системные изображения <span>↗</span></strong><small>Загрузите и начните работу</small></a><a href="/ru/getting-start/flash-img"><strong>Руководство по миганию <span>↗</span></strong><small>Подготовьте свой первый ботинок</small></a><a href="/ru/armsom-faqs"><strong>Техническая поддержка <span>↗</span></strong><small>Найдите ответы на распространенные вопросы</small></a></nav>


## Выберите свою платформу {#choose-your-platform}

<p class="armsom-section-lead">Начните с желаемого результата. Каждая платформа включает спецификации, ссылки на интерфейсы, ресурсы программного обеспечения и руководство по настройке.</p>

<div class="armsom-choice-grid">
  <a class="armsom-choice-card" href="./armsom-sige7"><span class="armsom-choice-card__icon">✦</span><small>ВЫСОКАЯ ПРОИЗВОДИТЕЛЬНОСТЬ</small><h3>Sige7 · RK3588</h3><p>Edge AI, мультимедиа 8K, NAS и высокопроизводительный Linux.</p><strong>6 TOPS · двойной 2.5GbE →</strong></a>
  <a class="armsom-choice-card" href="./armsom-sige5"><span class="armsom-choice-card__icon">◈</span><small>СБАЛАНСИРОВАННЫЙ ИИ</small><h3>Sige5 · RK3576</h3><p>Практическая платформа для искусственного интеллекта, сетей и быстрого прототипирования.</p><strong>6 TOPS · Wi-Fi 6 →</strong></a>
  <a class="armsom-choice-card" href="./armsom-cm5"><span class="armsom-choice-card__icon">▣</span><small>ЗАКАЗНОЕ ОБОРУДОВАНИЕ</small><h3>CM5 · RK3576</h3><p>Вычислительный модуль и конструкция несущей платы для серийной продукции.</p><strong>SoM · конструкция носителя →</strong></a>
  <a class="armsom-choice-card" href="./armsom-forge1"><span class="armsom-choice-card__icon">⌁</span><small>ПРОМЫШЛЕННОЕ УПРАВЛЕНИЕ</small><h3>Forge1 · RK3506J</h3><p>Промышленный HMI, шлюзы и долговременные системы управления.</p><strong>Промышленный →</strong></a>
</div>

<div class="armsom-paths"><a href="#product-series"><strong>Какое семейство ArmSoM подойдет вашему проекту?</strong><span>Сравнить серии и варианты интеграции →</span></a><a href="#product-catalog-table"><strong>Нужно полное сравнение?</strong><span>Посмотреть каталог продукции →</span></a></div>

## Сравнение серий продуктов {#product-series}

Сначала выберите подход к разработке, а затем вычисления и возможности подключения. Сравните одноплатные компьютеры, вычислительные модули и промышленные платформы ниже.

| Семья | Форм-фактор | Основные характеристики | Типичные потребности |
| --- | --- | --- | --- |
| **Сиге** | Одноплатный компьютер (SBC) | Вычислительные и общие периферийные интерфейсы на одной плате | Обучение, быстрые прототипы, сети, мультимедиа и периферийный искусственный интеллект |
| **CM** | Межплатный вычислительный модуль | Компактный модуль с держателем для индивидуальных интерфейсов и размеров | Встроенные терминалы, специальное оборудование и производственные устройства |
| **AIM** | Вычислительный модуль на основе сокетов | Разъем модуля подключается к носителю; ориентирован на искусственный интеллект и мультимедиа, возможности варьируются в зависимости от модели | Модульные системы, интеллектуальные терминалы и машинное зрение |
| **LM** | Припаянный вычислительный модуль LGA | Припаян к держателю для фиксированной аппаратной конструкции. | Глубокая интеграция и встроенные производственные устройства |
| **Forge** | Совет по развитию промышленного контроля | Фокус на промышленной связи, управлении и HMI | Промышленные шлюзы, HMI и сбор данных |

Это приоритеты выбора, а не исключительные варианты использования. Проверьте конкретную модель и версию оборудования, чтобы узнать номинальные температуры, количество интерфейсов и поддержку программного обеспечения.


<details>
<summary>Выбор между CM, AIM и LM</summary>

Все три обеспечивают основные вычислительные функции. Ключевые различия заключаются в том, **как подключаются к оператору связи и как производится и обслуживается готовое устройство**.

| Рассмотрение | CM | AIM | LM |
| --- | --- | --- | --- |
| Подключение | Межплатные разъемы | Модульная розетка; AIM7 использует разъем 260 SO-DIMM | пайка LGA; LM7 использует контакты 506 |
| Приоритет интеграции | Компактные размеры и специальные держатели | Съемный модуль с механической фиксацией | Паяная интеграция в фиксированную конструкцию |
| Замена | Удалить при выключенном питании; учет монтажного оборудования | Удалить при выключенном питании; учет сокета и удержания | Требуется доработка пайки |
| Примеры | [CM1](./armsom-cm1), [CM3](./armsom-cm3), [CM5](./armsom-cm5), [CM7S](./armsom-cm7s) | [AIM3](./armsom-aim3), [AIM5](./armsom-aim5), [AIM7](./armsom-aim7) | [LM7](./armsom-lm7) |

:::note
 Проверьте совместимость
Соответствующая форма разъема не гарантирует взаимозаменяемости. Перед заменой модуля или использованием стороннего носителя проверьте назначение контактов, требования к питанию, размеры, мультиплексирование интерфейсов и поддержку программного обеспечения. Возможности искусственного интеллекта также зависят от модели, а не только от фамилии.

:::

</details>

<details>
<summary>Модули, носители и комплекты разработки</summary>

- **Вычислительный модуль**: объединяет функции процессора, памяти и хранилища в зависимости от модели и конфигурации.
- **Несущая плата**: обеспечивает подачу питания, разъём интерфейса и периферийные соединения.
- **Платформа или комплект разработки**: объединяет модуль и носитель для оценки, разработки программного обеспечения и прототипирования. При заказе подтвердите, какие детали включены.

| Модуль | Соответствующая платформа разработки | Цель |
| --- | --- | --- |
| [CM1](./armsom-cm1) | [CM1-ИО](./armsom-cm1#cm1-io-hardware-interface) | Промышленный контроль и оценка интерфейса |
| [CM5](./armsom-cm5) | [CM5-ИО](./armsom-cm5#cm5-io) | Справочник по встроенной разработке и конструкции носителя |
| [AIM7](./armsom-aim7) | [AIM-IO](./armsom-aim7#aim-io) | ИИ, мультимедиа и периферийная оценка |
| [LM7](./armsom-lm7) | [W3](./armsom-w3) | Платформа разработки на базе LM7 |

**W3 — это платформа разработки на базе LM7. Носитель ввода-вывода не является еще одним уровнем производительности вычислений.** После оценки вы можете разработать специальный носитель для вашего продукта.

</details>

<details>
<summary>Выбор внутри семьи Sige</summary>

| Модель | Процессор | Приоритет выбора |
| --- | --- | --- |
| [Sige1](./armsom-sige1) | Rockchip RK3528 | Начальный уровень Linux, базовые сетевые и легкие приложения |
| [Sige3](./armsom-sige3) | Rockchip RK3568B2 | Общая разработка встраиваемых систем, расширение сетей и периферийных устройств |
| [Sige5](./armsom-sige5) | Rockchip RK3576 | Общие вычисления и периферийный искусственный интеллект с NPU 6 TOPS |
| [Sige6](./armsom-sige6) | Оллвиннер А733 | Платформа Allwinner, выбранная с учетом экосистемы программного обеспечения. |
| [Sige7S](./armsom-sige7s) | Rockchip RK3588S | Высокопроизводительные вычисления и искусственный интеллект в компактном формате |
| [Sige7](./armsom-sige7) | Rockchip RK3588 | Производительность и высокоскоростное расширение, включая двойное хранилище 2.5GbE и PCIe 3.0 |

**Номера моделей не являются показателем межплатформенной производительности.** Sige6 использует процессор Allwinner и не является просто уровнем производительности между Sige5 и Sige7. Сравните размеры, сеть и расширение при выборе между Sige7S и Sige7. TOPS описывает теоретические вычисления с заданной точностью; реальная производительность ИИ зависит от модели, поддерживаемых операторов, памяти и развертывания.

</details>

<details>
<summary>Промышленное и специализированное применение</summary>

- **[Forge1](./armsom-forge1)**: Платформа на базе RK3506J для HMI, промышленных шлюзов и терминалов управления. Включает интерфейсы RS485 и CAN; в его документации указан рабочий диапазон от -40°C до 85°C.
- **[P2pro](./armsom-p2pro)**: Платформа на базе RK3308, ориентированная на аудиоинтерфейсы, голосовые приложения и приложения IoT.
- **[KVM](./armsom-kvm)**: предназначен для сетевого доступа с помощью клавиатуры, мыши и видео, а также удаленного управления оборудованием.

</details>

<details>
<summary>Начните с ваших требований</summary>

1. **Быстро запустите приложение**: начните с Сиге; рассмотрите Forge или KVM для промышленного контроля или удаленного управления.
2. **Настройте размеры, интерфейсы и корпус**: выберите CM, AIM или LM и оцените подходящего оператора связи.
3. **Определите потребности в вычислениях**: проверьте процессор, память, поддержку модели AI и обработку видео.
4. **Проверьте физическое соединение**: проверьте скорость Ethernet, количество USB, камер, дисплеев, PCIe и промышленных интерфейсов.
5. **Изучите производственные требования**: проверка образов системы, драйверов, питания, охлаждения, температуры, механической конструкции и доступных конфигураций.

</details>

## ArmSoM Дорожная карта платформы {#armsom-platform-roadmap}

<figure className="armsom-roadmap">
  <a href="/img/armsom-platform-roadmap.png" target="_blank" rel="noopener noreferrer">
    <img src={useBaseUrl("/img/armsom-platform-roadmap.png")} alt="ArmSoM Platform Roadmap" width="1373" height="676" loading="lazy" />
  </a>
  <figcaption><a href="/img/armsom-platform-roadmap.png" target="_blank" rel="noopener noreferrer">Посмотреть план действий в полном разрешении ↗</a></figcaption>
</figure>

## ArmSoM Обзор продукта   {#armsom-product-overview}

### Одноплатные компьютеры серии Sige {#sige-series-single-board-computers}

**Начните разработку программного обеспечения и оценку приложений на одной плате.** Sige объединяет процессор, память и общие периферийные интерфейсы для разработчиков, которые хотят загружать систему, подключать оборудование и быстро запускать приложения.

- **Обучение и прототипирование**: Linux разработка, обучение программированию, датчики и оценка приложений.
- **Сеть и мультимедиа**: выберите интерфейсы Ethernet, хранилища и дисплея для шлюзов, домашних серверов или цифровых вывесок.
- **Пограничный ИИ**: выберите модель, оснащенную NPU, для вашей рабочей нагрузки, затем проверьте поддержку оператора и инструменты развертывания.

Sige1 и Sige3 охватывают начальный уровень и общую разработку встраиваемых систем. Sige5 сочетает в себе общие вычисления с искусственным интеллектом, а Sige6 предлагает платформу Allwinner A733. Sige7S подчеркивает компактные размеры; Sige7 предлагает более высокоскоростную сеть и расширение хранилища.

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-Sige1](/armsom-sige1)<br/>Rockchip RK3528 | [ArmSoM-Sige3](/armsom-sige3)<br/>Rockchip RK3568B2 | [ArmSoM-Sige5](/armsom-sige5)<br/>Rockchip RK3576 |
| --- | --- | --- |
| ![ArmSoM Sige1](/img/sige/armsom-sige1.png) | ![ArmSoM Sige3](/img/sige/armsom-sige3.png) | ![ArmSoM Sige5](/img/sige/armsom-sige5.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-Sige6](/armsom-sige6)<br/>Оллвиннер А733 | [ArmSoM-Sige7](/armsom-sige7)<br/>Rockchip RK3588 | [ArmSoM-Sige7S](/armsom-sige7s)<br/>Rockchip RK3588S |
| --- | --- | --- |
| ![ArmSoM Sige6](/img/sige/armsom-sige6.png) | ![ArmSoM Sige7](/img/sige/armsom-sige7.png) | ![ArmSoM Sige7S](/img/sige/armsom-sige7s.png) |

</div>

<details>
    <summary>
       Сравнение характеристик Sige7s/7/6/5/3/1
    </summary>

|        | Sige7s |Sige7  | Sige6 |  Sige5 | Sige3 |Sige1 |
| --------- | --- | --- |--- | --- |  --- | --- |
| Процесс SoC | 8нм | 8нм | 12нм | 8нм | 22нм | 28нм |  
| CPU | Rockchip RK3588s <br/> Cortex-A76 x4 @ 2.4GHz и Cortex-A55 x4 @ 1.8GHz |  Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz и Cortex-A55 x4 @1.8GHz | Оллвиннер А733 <br/> Cortex-A76 x2 @ 2.0GHz и Cortex-A55 x6 @ 1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz и Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 до 2.0GHz | Rockchip RK3528 <br/> Cortex-A53 x4 до 2.0GHz | 
| GPU | АРМ Мали-G610 MP4 |  АРМ Мали-G610 MP4  | Воображение BXM-4-64 MC1 |Графический процессор ARM Mali G52 MC3 | Рука Mali‑G52‑2EE | Графический процессор ARM Mali-450 |
| NPU | 6 TOPS@INT8(3 ядро NPU) | 6TOPS@INT8(3 ядро NPU)  | 3 TOPS |6TOPS@INT8(2 ядро NPU) | 1TOP@INT8 | - |
| RAM |  2GB/4GB/8GB/16GB/32GB 64-бит LPDDR4x | 4GB/8GB/16GB/32GB 64-бит LPDDR4x | 2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 | 4/8/16GB 32-бит LPDDR4x | 2/4GB 32-бит LPDDR4x |  2/4GB 32-бит LPDDR4x|
| eMMC| 32GB/64GB/128GB eMMC | 64GB/128GB eMMC | 32GB/64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| TF-карта | Слот Molex, спецификация 2.x/3.x/4.x(SDSC/SDHC/SDXC) |  да| да| Да| Да |   Да|
| Выход | 1x HDMI 2.1, поддерживает 8K@60fps <br/> 1x MIPI DSI до 1280×800 <br/> 1x DP 1.4 до 4K@60fps |  1x HDMI 2.1, поддерживает 8K@60fps <br/> 1x MIPI DSI до 4K@60fps <br/> 1x DP 1.4 до 8K@30fps | 1x HDMI 2.0，поддерживает 4K@60fps <br/> 1x MIPI DSI, до 4K@60fps <br/> | 1x HDMI 2.1, поддерживает 4K@120fps <br/> 1x MIPI DSI, до 2K@60fps <br/>  1x DP1.4, до 4K@120fps | 1x MIPI DSI до 2K@60fps <br/> 1x HDMI OUT2.0, поддерживает 4K@60fps |  1x HDMI OUT2.0b, поддерживает 4K@60fps|
| Декодер | 8K@60fps Х.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8| 8K@60fps Х.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8| Х.265/VP9/AVS2 4K@60fps <br/> H.264 4K@30fps | H.264, H.265, VP9, AV1 и AVS2 до 8K@30fps или 4K@120fps | 4Кр60 Х.265/Х.264/ВП9 | H.265, H.264, AVS2 4K@60fps |
| Кодер | 8K@30fps H.265 / H.264 |  8K@30fps H.265 / H.264| 4K@30fps H264/H265  |H.264 и H.265 до 4K@60fps| 1080P60 H.264/H.265 | H.264 и H.265 вверх to1080@60fps|
| Wi-Fi | Модуль AIC8800 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax | AP6275P Модуль Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO с RSDB |  Модуль AIC8800 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax |SYN43752 Модуль Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO с RSDB |   SYN43752 Модуль Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO с RSDB | SYN43752 Модуль Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO с RSDB|
| PCIE | - | PCIe 3.0 4-полосы <br/> M.2 Ключ M 2280 NVMe Поддерживается SSD | PCIe 3.0 2-полосы <br/> M.2 Ключ M 2280 NVMe Поддерживается SSD | PCIe 2.1 1-полосы <br/> M.2 Ключ M 2280 NVMe Поддерживается SSD | PCIe 3.0 2-полосы <br/> M.2 Ключ M 2280 NVMe Поддерживается SSD |  -  |
| Ethernet |  1x Гигабитный Ethernet | 2x 2.5G Ethernet |  1x Гигабитный Ethernet |  2x Гигабитный Ethernet| Гигабитный Ethernet и 2.5G Ethernet| Гигабитный Ethernet и 2.5G Ethernet|
| USB Хозяин |  2x USB 3.0 & 2x USB 2.0 | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 3x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C |  1x USB-C Разъем питания | 1x USB-C Разъем питания и 1x USB Type-C 3.0(DP1.4/OTG) | 1x USB-C (Питание/OTG) | 1x USB-C Разъем питания и 1x USB Type-C 3.0(DP1.4/OTG)| 1x USB-C Разъем питания и 1x USB3.0 OTG |  1x USB-C Разъем питания и 1x USB2.0 OTG|
| MIPI CSI/DSI | 1x 2-полоса MIPI CSI <br/> 1x 2-полоса MIPI DSI | 2x 4-полоса MIPI CSI <br/> 1x 4-полоса MIPI DSI | 1x 4-полоса и 1x 2-полоса MIPI CSI <br/> 1x 4-полоса MIPI DSI | 2x 4-полоса MIPI CSI <br/> 1x 4-полоса MIPI DSI | 1x 4-полоса MIPI CSI <br/> 1x 4-полоса MIPI DSI  |  -  |
| 40-PIN-заголовок|  да | да |  да |да | да | да |
| светодиоды | 2x светодиодов | 2x светодиодов | 2x светодиодов | 2x светодиодов |2x светодиодов |  2x светодиодов|
|Размеры платы|  85 mm × 56 mm × 17 mm | 92mm × 62mm x 14.6mm | 89mm x 56mm x 21.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

### Система на модулях и несущих платах {#system-on-module-and-carrier-boards}

**Создавайте собственные интерфейсы на основе установленного вычислительного модуля.** Модуль обеспечивает функции основного процессора, памяти и хранилища; оператор обеспечивает питание и периферийные соединения. Оцените приложения на соответствующей платформе разработки, а затем спроектируйте специальный носитель с учетом ваших размеров, разъемов и требований к монтажу.

- **CM / Компактное межплатное соединение**: для пользовательских терминалов и встраиваемых устройств с опциями CM1, CM3, CM5 и CM7S для различных вычислительных потребностей.
- **AIM / Модули на базе сокетов**: для модульных интеллектуальных устройств, приложений искусственного интеллекта и мультимедийных приложений на платформах, включая AIM3, AIM5 и AIM7.
- **Интеграция LM/паянного LGA**: обозначается LM7 для конструкций с фиксированными модулями с соответствующими процессами сборки, тестирования и доработки.

CM5-IO, AIM-IO и W3 на базе LM7 предоставляют соответствующие платформы разработки и оценки интерфейса. Перед их сопряжением проверьте назначение контактов конкретного модуля и несущей панели, требования к электропитанию и поддержку программного обеспечения.

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-CM5](/armsom-cm5)<br/>Rockchip RK3576 | [ArmSoM-CM7S](/armsom-cm7s)<br/>Rockchip RK3588S | [ArmSoM-AIM5](/armsom-aim5)<br/>Rockchip RK3576 |
| --- | --- | --- |
| ![ArmSoM-CM5](/img/cm/armsom-cm5.png) | ![ArmSoM-CM7S](/img/cm/armsom-cm7s.png) | ![ArmSoM-AIM5](/img/aim/armsom-aim5.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-AIM7](/armsom-aim7)<br/>Rockchip RK3588 | [ArmSoM-LM7](/armsom-lm7)<br/>Rockchip RK3588 | [CM7S + CM7S-ИО](/armsom-cm7s)<br/>Rockchip RK3588S |
| --- | --- | --- |
| ![ArmSoM-AIM7](/img/aim/armsom-aim7.png) | ![ArmSoM-LM7](/img/lm/armsom-lm7.png) | ![CM7S + CM7S-IO](/img/cm/cm7s-with-carrier.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-CM5-ИО](/armsom-cm5#cm5-io)<br/>CM5 Набор для изготовления | [ArmSoM-AIM-IO](/armsom-aim7#aim-io)<br/>Комплект AIM Maker | [ArmSoM-W3](/armsom-w3)<br/>LM7 Набор для изготовления |
| --- | --- | --- |
| ![ArmSoM-CM5-IO](/img/cm/armsom-cm5-io.png) | ![ArmSoM-AIM-IO](/img/aim/armsom-aim-io.png) | ![ArmSoM-W3](/img/lm/armsom-w3.png) |

</div>

#### Промышленные модули управления {#industrial-control-modules}

[CM1](/armsom-cm1) использует RK3506J для HMI, управления оборудованием и промышленной связи. Использование [CM1-ИО](/armsom-cm1#cm1-io-hardware-interface) для оценки интерфейса, а затем разработайте специальный носитель при интеграции модуля в ваше собственное оборудование.

<div class="armsom-product-gallery armsom-product-gallery--2">

| [ArmSoM-CM1](/armsom-cm1)<br/>RK3506J вычислительный модуль | [ArmSoM-CM1-ИО](/armsom-cm1#cm1-io-hardware-interface)<br/>Оператор связи показан знаком CM1 |
| --- | --- |
| ![ArmSoM CM1 front and back](/img/cm/armsom-cm1-front&back1.jpg) | ![ArmSoM CM1-IO with CM1](/img/cm/armsom-cm1-io.png) |

</div>

### Платы промышленного развития серии Forge {#forge-series-industrial-development-boards}

**Разрабатывайте возможности подключения оборудования, управления и HMI.** Forge нацелен на промышленные шлюзы, операторские интерфейсы и сбор данных. Выбирайте в зависимости от интерфейсов связи, рабочей температуры и поддержки программного обеспечения вашей целевой системы.

[Forge1](/armsom-forge1) использует RK3506J и предоставляет промышленные интерфейсы связи, включая RS485 и CAN. В его документации указан рабочий диапазон от -40°C до 85°C. Используйте его для оценки протоколов устройств, отображения взаимодействия и управления приложениями; рассмотрите модуль CM1 на той же платформе процессора, если требуется специальный аппаратный формат.

<div class="armsom-product-gallery armsom-product-gallery--1">

| [ArmSoM-Forge1](/armsom-forge1) |
|---------|  
|![armsom-forge1](/img/forge/armsom-forge1.png)|

</div>


### Аксессуары {#accessories}

**Дополните свою платформу дисплеями, камерами, системами хранения, охлаждения и кожухами.** Выберите аксессуары для платы и приложения, чтобы создать практичный прототип.

Перед подключением аксессуаров проверьте поддерживаемые платы, назначение контактов, кабели, питание и драйверы. Соответствующий разъем 40 не гарантирует совместимость со всеми периферийными устройствами.

<div class="armsom-accessory-pairs">

<div class="armsom-product-gallery">

| [ArmSoM Дисплей 10 HD](/armsom-display-10-hd) | [ArmSoM Дисплей 7 HD](/armsom-display-7-hd) |
| --- | --- |
| ![ArmSoM Display 10 HD](/img/accessories/armsom-display-10hd.png) | ![ArmSoM Display 7 HD](/img/accessories/armsom-display-7hd.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--cameras">

| [ArmSoM Модуль камеры 1](/armsom-camera-module1) | [ArmSoM Модуль камеры 2](/armsom-camera-module2) |
| --- | --- |
| ![ArmSoM Модуль камеры 1](/img/accessories/camera-module1-front.webp) | ![ArmSoM Модуль камеры 2](/img/accessories/camera-module2-views.webp) |

</div>

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM Комплект активного охлаждения](/sige-active-cooling-kit) | [Чехол Sige DIY 1](/sige-diy-case1) | [64GB eMMC Модуль](/armsom-emmc-module)<br/>За Sige7S |
| --- | --- | --- |
| ![ArmSoM Active Cooling Kit](/img/accessories/sige-active-cooling-fan-real.png) | ![Sige DIY Case 1](/img/accessories/sige-diy-case.png) | ![ArmSoM eMMC Module](/img/accessories/armsom-emmc-module-optimized.webp) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3 armsom-product-gallery--heatsinks">

| [AIM7 Радиатор](/sige-active-cooling-kit#aim7) | [CM5/CM7S Радиатор](/sige-active-cooling-kit#cm5-cm7s) | [Sige6 Радиатор](/sige-active-cooling-kit#sige6) |
| --- | --- | --- |
| ![AIM7 Heatsink](/img/accessories/heatsinks/aim7-front-optimized.webp) | ![CM5/CM7S Heatsink](/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp) | ![Sige6 Heatsink](/img/accessories/heatsinks/sige6-front-optimized.webp) |

</div>

### Таблица каталога продукции   {#product-catalog-table}
| **Одноплатные компьютеры серии Sige** | **Система на модулях и несущих платах** | **Интернет вещей/промышленный контроль** | **Аксессуары** |  
|---------|--------------|--------------|---------|  
|[ArmSoM-Sige1](/armsom-sige1)  [Rockchip RK3528]|[ArmSoM-CM5](/armsom-cm5)  [Rockchip RK3576] <br/> [ArmSoM-CM5-ИО](/armsom-cm5#cm5-io)  [CM5 Набор для изготовления]|[ArmSoM-Forge1](/armsom-forge1)  [Rockchip RK3506J] | [дисплей-10-hd](/armsom-display-10-hd)|
|[ArmSoM-Sige3](/armsom-sige3)  [Rockchip RK3568B2]|[ArmSoM-AIM5](/armsom-aim5)  [Rockchip RK3576] <br/> [ArmSoM-AIM-IO](/armsom-aim7#aim-io)  [Комплект AIM Maker]|[ArmSoM-P2pro](/armsom-p2pro)  [Rockchip RK3308] | [ArmSoM Модуль камеры 1](/armsom-camera-module1) |
|[ArmSoM-Sige5](/armsom-sige5)  [Rockchip RK3576]|[ArmSoM-AIM7](/armsom-aim7)  [Rockchip RK3588] <br/> [ArmSoM-AIM-IO](/armsom-aim7#aim-io)  [Комплект AIM Maker]| [ArmSoM-КВМ](/armsom-kvm)  [Rockchip RK3568B2] | [ArmSoM Комплект активного охлаждения](/sige-active-cooling-kit) |
|[ArmSoM-Sige6](/armsom-sige6)  [Оллвиннер А733]|[ArmSoM-LM7](/armsom-lm7)  [Rockchip RK3588]<br/> [ArmSoM-W3](/armsom-w3)  [LM7 Набор для изготовления]| ---- | [ArmSoM Модуль камеры 2](/armsom-camera-module2) |
|[ArmSoM-Sige7](/armsom-sige7)  [Rockchip RK3588]|[ArmSoM-CM7s](/armsom-cm7s)  [Rockchip RK3588s]| ---- |  [Чехол Sige Diy 1](/sige-diy-case1)  |
|[ArmSoM-Sige7s](/armsom-sige7s)  [Rockchip RK3588s]| ---- | ---- | [64GB eMMC Модуль](/armsom-emmc-module) |
## Центр документации   {#documentation-center}

Если у вас возникнут какие-либо проблемы при использовании этой документации, свяжитесь с нами через [форум](http://forum.armsom.org/) или [Discord](https://discord.gg/THfTEatpfK), и мы оперативно ответим.  

### Присоединяйтесь к сообществу   {#join-the-community}

- **Официальный форум**: [ArmSoM Форум](http://forum.armsom.org/) - Основной канал технической поддержки, поддерживающий английский и китайский языки.  
- **Сообщество Discord**: [ArmSoM Discord](https://discord.gg/THfTEatpfK) - Место, где опытные пользователи и команда ArmSoM готовы вам помочь.  
- **Официальный GitHub**: [ArmSoM GitHub](https://github.com/armsom)  

### Свяжитесь с нами   {#contact-us}

**Официальная электронная почта**: sales@armsom.org  

### Внести свой вклад   {#contribute}

Мы приглашаем вас внести свой вклад в документацию ArmSoM, оставляя отзывы, отправляя исправления, обогащая контент и демонстрируя свою работу.  

### О нас   {#about-us}

ArmSoM была основана в 2021 командой страстных молодых разработчиков, движимых общим энтузиазмом в отношении инноваций и свободы с открытым исходным кодом.  

Первоначально основанная в Шэньчжэне, компания планирует в течение следующих трех лет перенести свою штаб-квартиру в Сингапур, чтобы привлечь таланты-единомышленники со всего мира.  

### Образец покупки   {#sample-purchase}

- [ArmSoM Официальный сайт](https://www.armsom.org/category/all-products)  
- [ArmSoM Официальный магазин AliExpress](https://www.aliexpress.com/store/1102800175)  
- [ArmSoM Официальный магазин Таобао](https://armsom.taobao.com/)
