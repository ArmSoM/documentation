---
description: "Технические характеристики, поддерживаемые платы, расположение разъемов CSI и установка ленточного кабеля для модуля камеры 8-мегапикселей ArmSoM 2 с Sony IMX219."
keywords: [ArmSoM, IMX219, camera module, MIPI CSI-2]
image: /img/accessories/camera-module2-views.webp
sidebar_label: "Модуль камеры 2"
slug: /armsom-camera-module2
sidebar_position: 15.5
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM Модуль камеры 2 {#armsom-camera-module-2}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Введение продукта</a><a href="#specifications">Технические характеристики</a><a href="#compatibility">Совместимые платы</a><a href="#installation">Подключение и использование</a><a href="#purchase-samples">Приобретение образцов</a></nav>

## 1. Введение продукта {#product-introduction}

ArmSoM Модуль камеры 2 использует датчик Sony IMX219 для захвата неподвижных изображений с разрешением до 3280 × 2464 пикселей. Ленточный разъем 15 на задней панели соединяет модуль с портом MIPI CSI-2 на плате для предварительного просмотра в реальном времени, покадровой фотосъемки и проектов компьютерного зрения. Ищите `Cam Module 2` под линзой.

<figure className="armsom-doc-figure" style={{maxWidth: 680}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module2-views-680.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module2-views-680.webp') + ' 1x, ' + useBaseUrl('/img/accessories/camera-module2-views.webp') + ' 2x'}
    alt="ArmSoM Camera Module 2 showing the lens and board markings on the front and the ribbon connector on the back"
  />
  <figcaption>Сторона объектива (слева) и сторона разъема ленты (справа).</figcaption>
</figure>

## 2. Технические характеристики {#specifications}

| Товар | Спецификация |
| --- | --- |
| Датчик изображения | Sony IMX219, примерно 8 мегапикселей |
| Активное разрешение | 3280 × 2464 пикселей |
| Оптический формат/размер пикселя | 1/4 дюйм / 1.12 мкм × 1.12 мкм |
| Фокусное расстояние/диафрагма | 3.04 mm / F2.0 |
| Поле зрения | 62.2° по горизонтали, 48.8° по вертикали |
| Интерфейс модуля | 15-контактный ленточный разъем, двухполосный MIPI CSI-2 |

Доступная частота кадров зависит от разрешения и драйвера платы. Например, драйвер CM7S IMX219 обеспечивает 15 кадров в секунду при 3280 × 2464 и 30 кадров в секунду при 1920 × 1080. [См. режимы захвата CM7S.](./advanced-manual/armsom-camera#prepare)

## 3. Совместимые платы {#compatibility}

Модуль работает с платами ArmSoM, оснащенными портом камеры IMX219. В таблице перечислены разъемы, указанные в руководствах к плате. Для вычислительного модуля выберите разъем и ленточный кабель для его несущей платы.

| Плата / плата-носитель | Разъем IMX219 |
| --- | --- |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-mipi-csi) | MIPI-CSI0 (J25, 15 контактов) |
| CM5 + CM4 Nano B IO | CAM0 |
| [CM7S + CM7S-IO](./armsom-cm7s#312-mipi-csi) | CAM0 (J25, 2 линии) |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-9-mipi-csi) | CAM0 (J13) или CAM1 (J49) |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-9-mipi-csi) | CAM0 (J13) или CAM1 (J49) |
| [Sige6](./armsom-sige6#313-mipi-csi) | MIPI-CSI0 (J12, лицевая сторона) |
| [Sige7S](./armsom-sige7s#313-mipi-csi) | MIPI-CSI (J10, шаг 0,5 мм) |

## 4. Подключение и использование {#installation}

1. При выключенной плате подключите шлейф между модулем камеры и портом камеры на плате, указанным выше. Совместите металлические контакты с контактами в каждом гнезде, затем закройте обе защелки.
2. Включите плату и откройте настройки камеры. Выбрать **IMX219** для порта, который вы подключили, и включите его.

На CM5 с платой CM4 Nano B IO запустите `sudo armsom-overlay` и выберите пункт CAM0, соответствующий адресу I²C датчика IMX219. При ручном редактировании `/boot/uEnv/uEnvarmsom-cm5-cm4-nano-b-io.txt` включите только одну из двух строк. В примере выбран адрес `0x1a`.

- Raspberry Pi Camera Module 2 → `raspberrypi-camera-v2 (IMX219, CAM0, 0x10)`
- ArmSoM Camera Module 2 → `armsom-camera-m2 (IMX219, CAM0, 0x1a)`

```ini
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-raspberrypi-camera-v2-imx219-cs0-overlay.dtbo
dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-armsom-camera-m2-imx219-cs0-overlay.dtbo
```

<figure className="armsom-doc-figure" style={{maxWidth: 500}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module2-ribbon.webp')}
    srcSet={[
      useBaseUrl('/img/accessories/camera-module2-ribbon.webp') + ' 500w',
      useBaseUrl('/img/accessories/camera-module2-ribbon-1000.webp') + ' 1000w',
      useBaseUrl('/img/accessories/camera-module2-ribbon-full.webp') + ' 1086w',
    ].join(', ')}
    sizes="(max-width: 312px) calc(100vw - 2rem), 280px"
    style={{width: 280, maxHeight: 'none'}}
    loading="lazy"
    alt="The ribbon exits the lower edge of Camera Module 2 and folds back up on the right, exposing its metal contacts."
  />
  <figcaption>Открытые серебряные полоски на свободном конце — это контакты ленты.</figcaption>
</figure>

## 5. Приобретение образцов {#purchase-samples}

<PurchaseLinks product="camera-module2" />

По вопросам OEM и ODM пишите на [sales@armsom.org](mailto:sales@armsom.org).

Для образцов или объемных заказов укажите **ArmSoM Модуль камеры 2 (IMX219)** и модель вашей платы, чтобы отдел продаж мог подтвердить ленточный кабель.
