---
description: "Технические характеристики, поддерживаемые платы, расположение разъемов CSI и установка ленточного кабеля для модуля камеры 8-мегапикселей ArmSoM 2 с Sony IMX219."
keywords: [ArmSoM, IMX219, camera module, MIPI CSI-2]
image: /img/accessories/camera-module2-views.webp
sidebar_label: "Модуль камеры 2"
slug: /armsom-camera-module2
sidebar_position: 15.5
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Модуль камеры 2 {#armsom-camera-module-2}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Введение продукта</a><a href="#specifications">Технические характеристики</a><a href="#compatibility">Совместимые платы</a><a href="#installation">Подключение и использование</a><a href="#rk3576-imx219">Режимы съёмки</a><a href="#purchase-samples">Приобретение образцов</a></nav>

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

Выберите разъём для своей платы и платы-носителя. Фактический адрес I²C модуля должен совпадать с адресом в оверлее IMX219 из SDK.

| Плата / плата-носитель | Разъем IMX219 | I²C |
| --- | --- | --- |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-mipi-csi) | J25 (CAM0, контакт 15) | `0x10` / `0x1a` |
| [CM5 + CM4 Nano B IO](#cm5-cm4-nano-b-io) | CAM0 | `0x10` / `0x1a` |
| [CM7S + CM7S-IO](./armsom-cm7s#312-mipi-csi) | J25 · CAM0 (две полосы) | `0x10` / `0x1a` |
| [AIM5 + АИМ-ИО](./armsom-aim5#aim-io-9-mipi-csi) | CAM0 (J13) или CAM1 (J49) | `0x10` / `0x1a` |
| [AIM7 + АИМ-ИО](./armsom-aim7#aim-io-9-mipi-csi) | CAM0 (J13) или CAM1 (J49) | `0x10` / `0x1a` |
| [Sige6](./armsom-sige6#313-mipi-csi) | MIPI-CSI0 на передней панели платы | — |
| [Sige7S](./armsom-sige7s#313-mipi-csi) | J10 (MIPI-CSI, шаг 0.5 mm) | `0x10` / `0x1a` |

<details id="cm5-cm4-nano-b-io">
<summary>CM5 + CM4 Nano B IO · CAM0</summary>

По умолчанию оба оверлея отключены. Удалите `#` только в начале строки с нужным адресом I²C модуля, сохраните файл и перезагрузите плату.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm5-cm4-nano-b-io.txt
```

```ini
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-camera-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-armsom-cam-m2-imx219-cs0-overlay.dtbo
```

</details>

## 4. Подключение и использование {#installation}

1. При выключенной плате подключите шлейф между модулем камеры и портом камеры на плате, указанным выше. Совместите металлические контакты с контактами в каждом гнезде, затем закройте обе защелки.
2. Включите питание и откройте инструкцию по MIPI-CSI для своей платы по ссылке в таблице. На платах Rockchip включите один подходящий оверлей для каждого разъёма, сохраните настройки и перезагрузите плату.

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

### RK3576 / RK3588 / RK3588S · Режимы съёмки {#rk3576-imx219}

На CM5, AIM5, CM7S, AIM7 и SiGE7S режимы можно переключать в настольных и серверных образах Debian 12 и Ubuntu 22.04 с утилитой `armsom-camera-mode`. В режиме по умолчанию съёмка доступна сразу. Перед переключением остановите запись и предпросмотр со всех камер.

| Разрешение и частота кадров | Поле зрения | Команда для одной камеры |
| --- | --- | --- |
| **3280×2464 @ 15 fps** (по умолчанию) | Полное | `sudo armsom-camera-mode 3280x2464` |
| 1640×1232 @ 30 fps | Полное | `sudo armsom-camera-mode 1640x1232` |
| 1920×1080 @ 30 fps | Центральная область | `sudo armsom-camera-mode 1920x1080` |
| 640×480 @ 30 fps | Центральная область | `sudo armsom-camera-mode 640x480` |

Если на AIM5 или AIM7 используются две IMX219, переключайте их одновременно, например командой `sudo armsom-camera-mode --all 1640x1232`.

**Проверка режима и узла вывода ISP**

```bash
armsom-camera-mode --camera imx219 status
```

Примеры фотосъёмки, записи видео и предпросмотра для [CM5](/armsom-cm5#cm5-io-csi-imx219) · [AIM5](/armsom-aim5#aim-io-csi-imx219) · [CM7S](/armsom-cm7s#cm7s-io-csi-imx219) · [AIM7](/armsom-aim7#aim-io-csi-imx219) · [SiGE7S](/armsom-sige7s#sige7s-csi-imx219). В настольной версии Debian 12 режим также можно выбрать в [приложении камеры](/advanced-manual/armsom-camera#prepare).

## 5. Приобретение образцов {#purchase-samples}

Для образцов или объемных заказов укажите **ArmSoM Модуль камеры 2 (IMX219)** и модель вашей платы, чтобы отдел продаж мог подтвердить ленточный кабель. [Контакт ArmSoM отдел продаж](mailto:sales@armsom.org)
