---
title: "Руководство пользователя android-sdk"
description: "Получите ArmSoM RK3576 Android 14 SDK из выпусков GitHub, извлеките разделенные архивы, настройте плату и соберите прошивку."
keywords: [ArmSoM, Rockchip, RK3576, Android 14, Android SDK, CM5IO, Sige5]
image: /img/armsom-social-card.png
sidebar_label: "Руководство пользователя android-sdk"
slug: /advanced-manual/sdk-build
sidebar_position: 2
---

# Руководство пользователя android-sdk {#2-android-sdk-usage}

ArmSoM предоставляет SDK для Linux и Android для всех своих продуктов. Эти SDK обычно размещаются на GitHub. В этом руководстве в качестве примера используется ArmSoM-CM5-IO, чтобы показать, как получить и скомпилировать прошивку SDK. Обратитесь к [Репозиторий SDK README](https://github.com/ArmSoM/rk3576-andriod-sdk/blob/main/README.md). SDK выпускается в виде разделенных сжатых пакетов через GitHub Releases, и все следующие команды выполняются на хосте разработки Linux.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 Загрузите SDK</a><a href="#doc-section-2">2.2 Извлеките SDK.</a><a href="#doc-section-3">2.3 Настройте целевую плату.</a><a href="#doc-section-4">2.4 Сборка SDK</a><a href="#doc-section-5">2.5 Устранение неполадок</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 Загрузите SDK {#21-download-the-sdk}

Откройте [rk3576_Android14RKR6 выпуск](https://github.com/ArmSoM/rk3576-andriod-sdk/releases/tag/rk3576_Android14RKR6) и расширить **Активы**. Загрузите все части 56 SDK с сайта `rk3576_Android14RKR6.tar.bz2.aa` через `rk3576_Android14RKR6.tar.bz2.cd`, в тот же каталог. Сохраните исходные имена файлов.

:::tip

Загрузите разделенные архивные ресурсы. Автоматически сгенерированный **Исходный код (zip)** и **Исходный код (tar.gz)** архивы не заменяют SDK.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 2.2 Извлеките SDK. {#22-extract-the-sdk}

В каталоге, содержащем все загруженные части, объедините и извлеките их:

```bash
cat rk3576_Android14RKR6.tar.bz2.* | tar xj
```

Использование `.*` включить `.a*`, `.b*`и `.c*` части. Использование только `.a*` будут пропущены более поздние части и это приведет к сбою извлечения.

Введите извлеченный корень SDK. README использует следующее имя каталога; замените его, если фактический извлеченный каталог имеет другое имя:

```bash
cd rk3576_android14
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 Настройте целевую плату. {#23-configure-the-target-board}

SDK содержит общий код RK3576. Выберите соответствующую цель платы во время настройки сборки.

README также описывает применение исправлений CM5IO. Если для вашей версии SDK требуется отдельный набор исправлений CM5IO, получите соответствующие исправления и примените их из корня SDK:

```bash
git am /path/to/your/patches/*.patch
```

Заменить `/path/to/your/patches/` с фактическим каталогом патча. Выпуск, указанный выше, в настоящее время содержит только части архива SDK без отдельных вложений исправлений. Если вам нужны эти патчи, обращайтесь по номеру ArmSoM через [Форум SDK](https://forum.armsom.org/tag/sdk).

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 Сборка SDK {#24-build-the-sdk}

Из корня SDK инициализируйте среду сборки и откройте меню выбора цели:

```bash
source build/envsetup.sh
lunch
```

Для CM5IO выберите его **пользовательская отладка** цель. Для другой доски выберите соответствующую цель. Затем запустите команду сборки, указанную в README:

```bash
./build.sh -AUKup
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.5 Устранение неполадок {#25-troubleshooting}

- Если извлечение не удалось, убедитесь, что все части 56 из одного выпуска полностью загружены и что команда включает каждую часть.
- Если применить исправления не удалось, убедитесь, что исправления соответствуют версии SDK и плате.
- Если сборка не удалась, сохраните вывод ошибки и выберите `lunch` цель, затем найдите известные проблемы или обратитесь за помощью на [Форум SDK](https://forum.armsom.org/tag/sdk).

Обновленные версии SDK и инструкции см. [репозиторий README](https://github.com/ArmSoM/rk3576-andriod-sdk/blob/main/README.md) и [Страница релизов](https://github.com/ArmSoM/rk3576-andriod-sdk/releases).
