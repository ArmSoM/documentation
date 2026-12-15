---
description: "Как задать вопрос о документации ArmSoM, сообщить об ошибке, предложить изменения и устранить проблемы с загрузкой Sige7."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAQ"]
image: /img/armsom-social-card.png
sidebar_label: "Часто задаваемые вопросы"
slug: /armsom-faqs
sidebar_position: 19
---

import '@site/src/components/CategoryDocCards/overview.css';

# Часто задаваемые вопросы {#faq}

Выберите тему, чтобы найти ответ или связаться с нами.

## Документация и обратная связь {#documentation-feedback}

<details className="armsom-directory-faq" open>
<summary>Где задать вопрос по документации?</summary>

Поищите похожие обсуждения на [форуме ArmSoM](http://forum.armsom.org/). В сообщении укажите модель платы, версию системы, шаги для воспроизведения проблемы и текст ошибок. Инженеры технической поддержки ежедневно отвечают на вопросы на форуме.

</details>

<details className="armsom-directory-faq">
<summary>Как сообщить об ошибке в документации?</summary>

Создайте обращение в разделе [Issues на GitHub](https://github.com/ArmSoM/documentation/issues) в репозитории документации. Добавьте ссылку на страницу, укажите место ошибки и предложите исправление.

</details>

<details className="armsom-directory-faq">
<summary>Как предложить новую тему или участвовать в подготовке документации?</summary>

Напишите на [fae@armsom.org](mailto:fae@armsom.org) и укажите, какую тему вы хотели бы добавить или какой раздел дополнить. На этот же адрес можно отправить заявку на участие в работе над документацией.

</details>

## Загрузка Sige7 {#sige7-faq}

<details className="armsom-directory-faq">
<summary>Что делать, если Sige7 не загружается или постоянно перезагружается?</summary>

Плата ArmSoM-Sige7 поддерживает согласование напряжения 9, 12, 15 или 20 В по протоколу USB PD. Система потребляет около 30 Вт с учётом Wi-Fi, SSD и периферийных устройств USB.

Если за согласование PD отвечает драйвер ядра, процесс начинается только на этапе загрузки ядра. Некоторые блоки питания отключают питание по истечении времени ожидания ещё до этого этапа. Это может привести к циклической перезагрузке.

Попробуйте один из следующих вариантов.

- Используйте блок питания USB-C на 12 В без поддержки PD.
- Используйте прошивку Armbian, в которой согласование PD выполняет загрузчик U-Boot. См. [патч для U-Boot](https://github.com/armbian/build/blob/31e88922ad2b7a387c30ca9fbda618306dbd638b/patch/u-boot/legacy/u-boot-radxa-rk35xx/board_armsom-sige7/add-u-boot-pd-negotiation-support.patch#L4).
- Загрузитесь с eMMC или используйте более быструю SD-карту.

</details>
