---
title: "Периферийные устройства и интерфейсы"
description: "Подключайте и используйте периферийные устройства платы через контакты расширения, коммуникационные шины, мультимедийные интерфейсы и хранилище. Ознакомьтесь с документацией по продукту, чтобы узнать об интерфейсах и назначениях контактов, доступных на вашей плате."
image: /img/armsom-social-card.png
slug: /interface-usage
toc_max_heading_level: 2
directory:
  1_40pin: {label: "Разъём на 40 контактов", summary: "Проверить назначение контактов платы"}
  gpio: {label: "GPIO", summary: "Рассчитать номера выводов и задать уровни"}
  I2c: {label: "I²C", summary: "Включить шину и проверить подключение устройств"}
  can: {label: "CAN", summary: "Подключить шину и проверить обмен данными"}
  uart: {label: "UART", summary: "Настроить последовательный порт и скорость"}
  pwm: {label: "PWM", summary: "Настроить коэффициент заполнения и подсветку"}
  spi: {label: "SPI", summary: "Включить SPI и выполнить петлевой тест"}
  hp: {label: "Наушники", summary: "Подключить наушники и проверить звук"}
  camera: {label: "Камера", summary: "Включить камеру и проверить файлы устройств"}
  screen: {label: "Экран и сенсор", summary: "Проверить вывод через MIPI, HDMI и DP"}
  hdmi-in: {label: "HDMI IN", summary: "Настроить и проверить видеовход HDMI"}
  ethernet: {label: "Ethernet", summary: "Проверить соединение и скорость порта"}
  pcie: {label: "PCIe", summary: "Обнаружить NVMe и проверить чтение и запись"}
  sdcard: {label: "Накопители", summary: "Создать и смонтировать разделы"}
  fan: {label: "Вентилятор", summary: "Регулировать обороты по температуре"}
  rtc: {label: "RTC", summary: "Настроить и проверить часы реального времени"}
  watchdog: {label: "Сторожевой таймер", summary: "Задать тайм-аут и проверить перезапуск"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# Периферийные устройства и интерфейсы {#peripherals-and-interfaces}

Выберите интерфейс для подключения, настройки и тестирования. До подключения проверьте распиновку платы.

## Контакты расширения и шины {#1-expansion-pins-and-buses}

<CategoryDocCards section="interface-usage" group="buses" />

## Аудио, видео и дисплеи {#2-audio-cameras-and-displays}

<CategoryDocCards section="interface-usage" group="multimedia" />

## Сеть и накопители {#3-networking-and-storage}

<CategoryDocCards section="interface-usage" group="storage" />

## Управление платой {#4-board-management}

<CategoryDocCards section="interface-usage" group="management" />
