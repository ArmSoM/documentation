---
description: "Официальная техническая документация ArmSoM по использованию Screen&Touch. Найдите спецификации продукта, этапы настройки, руководство по использованию и ссылки на встроенные разработки."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Screen&Touch Usage"]
image: /img/armsom-social-card.png
sidebar_label: "12. Использование экрана и сенсорного экрана"
slug: /interface-usage/screen
sidebar_position: 12
---

# 12.  Использование экрана и сенсорного экрана {#12--screentouch-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">12.1 Экран Мипи</a><a href="#doc-section-2">12.2 HDMI</a><a href="#doc-section-3">12.3 typec (дисплей DP)</a><a href="#doc-section-4">12.4 Методы отладки экрана</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 12.1 Экран Мипи {#121-mipi-screen}

Продукты ArmSoM с поддержкой MIPI-DSI поддерживают адаптацию к [ArmSoM Дисплей 10 HD] модуль

Подключите проводку согласно следующей схеме.

![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)

<div className="armsom-image-caption">sige7-display-10-hd</div>


:::caution
осторожно
Интерфейс MIPI-DSI не поддерживает операции горячей замены. Не подключайте и не отключайте экран дисплея, пока система включена. Подключение или отключение во время включения питания может вызвать короткое замыкание в цепи, что может привести к автоматическому отключению защитного механизма платы. В тяжелых случаях это может привести к повреждению интерфейса чипа или его перегоранию.

:::

### 12.1.2 Включить интерфейс связи MIPI-DSI. {#1212-enable-mipi-dsi-communication-interface}

Интерфейс MIPI-DSI по умолчанию отключен, и для его использования его необходимо включить.

В образах Debian 12 и Ubuntu 22.04, собранных с помощью последней версии ArmSoM SDK, выберите один из двух способов настройки.

**Через меню** — Выполните в терминале команду [`sudo armsom-overlay`](/advanced-manual/overlay#menu-config). Выберите пункт MIPI-DSI с учётом модели платы и схемы подключения, сохраните изменения и перезагрузите плату.

**Вручную** — Откройте `/boot/uEnv/uEnv.txt` в текстовом редакторе и измените настройки для своей платы по примеру ниже.

```bash
sudo vi /boot/uEnv/uEnv.txt
```

Возьмем в качестве примера активацию вооружения sige5-display-10d, откройте оружие sige5-display-10hd следующим образом:

```bash
# Display
dtoverlay=/dtb/overlay/rk3588-armsom-sige7-display-1200x1900-10.1hd-overlay.dtbo
```

Удалите `#` перед dtoverlay, после редактирования сохраните файл и выйдите из редактора, чтобы перезагрузить систему, чтобы настройки вступили в силу:

```bash
// Run sync first
armsom@armsom:~$ sync
armsom@armsom:~$ sudo reboot
```

-Проверьте, включен ли ArmSoM Дисплей 10 HD**

После включения плагина дерева устройств Armom-sige7-display-10hd перезапустите плату, чтобы просмотреть экран MIPI DSI, отображающий системный экран/журналы терминала.

:::tip

-Q1: Если питание напрямую отключено и перезапущено, может ли это привести к неизменению файлов или сбою при запуске системы?
-A1: При прямом отключении или принудительном выключении может возникнуть ситуация, когда файлы не синхронизируются из памяти (ОЗУ) с устройствами хранения (такими как жесткие диски, твердотельные накопители) своевременно. Это связано с тем, что операционные системы обычно временно хранят данные в памяти и периодически записывают эти данные на диск. Чтобы избежать этой проблемы, рекомендуется выполнить команду «синхронизировать» перед выключением, чтобы убедиться, что все данные записаны на диск, а затем отключить или выключить диск.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 12.2 HDMI {#122-hdmi}

HDMI включено по умолчанию

|Модель | Sige7 | Sige5 | Sige3 | Sige1 | LM7 (w3) | CM5|
| ----- |  ----- | ------ |----- | ----- |----- |----- |
|Разрешение | 8Kp60 | 4Кр120 | 4Kp60 | 4Kp60 | 8Kp60 | 4Кр120|

1. Подключите продукты ArmSoM и мониторы HDMI с помощью кабелей HDMI.
2. Если на мониторе HDMI появляется изображение после запуска системы Linux, это означает, что интерфейс HDMI работает правильно.

:::tip

Обратите внимание, что многие ноутбуки оснащены интерфейсом HDMI, но интерфейс HDMI ноутбука обычно имеет только функцию вывода и не имеет функции HDMI, что означает, что он не может отображать вывод HDMI других устройств на экране ноутбука.
Если вы хотите подключить HDMI платы разработки к интерфейсу HDMI вашего ноутбука, сначала убедитесь, что ваш ноутбук поддерживает функцию HDMI.
Если HDMI не отображается, сначала проверьте, есть ли у используемой вами системы настольная версия. Если это серверная версия, то виден только терминал

:::

#### От 12.2.1 HDMI до теста дисплея VGA {#1221-hdmi-to-vga-display-test}
1. Необходимо подготовить следующие аксессуары
Конвертер -HDMI в VGA
-Один кабель VGA, поддерживающий отображение интерфейса VGA

2. Тест дисплея от HDMI до VGA выглядит следующим образом.

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">Sige-HDMI-VGA</div>


:::tip

При использовании дисплея HDMI-VGA продукты ArmSoM Sige и системы Linux не требуют каких-либо настроек, если интерфейс HDMI платы разработки может отображаться нормально. Поэтому, если во время тестирования возникнут какие-либо проблемы, проверьте, нет ли проблем с преобразователем HDMI в VGA, кабелем VGA и монитором.

:::

<span id="doc-section-3" className="armsom-section-anchor" />

## 12.3 typec (дисплей DP) {#123-typec-dp-display}

Поддержка дисплея DP зависит от платы, маршрутизации несущей и образа системы.

|Модель | Sige7 | Sige5 | Sige3 | Sige1 | LM7 (w3) | CM5|
| ----- |  ----- | ------ |----- | ----- |----- |----- |
| Предел разрешения | 7680×4320@30Hz | 4K@120Hz | Нет DP типа C | Нет DP типа C | W3: 7680×4320@30Hz | CM5: 4K@120Hz, требуется маршрутизация оператора связи |

Это ограничения спецификации интерфейса, а не гарантированные режимы для каждой панели/изображения. LM7 и CM5 являются модулями и требуют несущей, которая маршрутизирует сигналы DP. Разъем Type-C сам по себе не подразумевает поддержку DP.

1. Подключите продукты ArmSoM и дисплеи typec с помощью кабеля typec.
2. Если после запуска системы Linux на мониторе TypeC выводится изображение, это указывает на то, что интерфейс TypeC работает правильно.

:::tip

Обратите внимание, что функция вывода TypeC продукта ArmSoM — это 5V/2A. Для дисплеев TypeC, выходящих за пределы этого диапазона, рекомендуется использовать внешний источник питания. Если для интерфейса DP устройства отображения требуется внешний источник питания, вам необходимо найти подходящий адаптер питания.
Обычно в инструкции по эксплуатации устройства отображения указываются характеристики необходимого источника питания, такие как напряжение, ток и другие параметры. Обязательно используйте адаптер питания, соответствующий требованиям, чтобы не повредить устройство.

:::

<span id="doc-section-4" className="armsom-section-anchor" />

## 12.4 Методы отладки экрана {#124-screen-debugging-methods}

### 12.4.1 Экран Мипи {#1241-mipi-screen}

При отладке экранов MIPI обычно необходимо обращать особое внимание на последовательность включения питания экрана при инициализации (` panel in sequence `) и последовательность инициализации выключения питания (` panel exit sequence `).

**Подготовительные работы**

При приобретении нового экрана MIPI производители экранов обычно предоставляют два важных документа: * * спецификация экрана * * и * * последовательность инициализации экрана * *. Эти документы являются ключевыми материалами для отладки и настройки экранов. Ниже в качестве примера использования этих материалов используется экран ArmSoM Дисплей 10 HD.

-Книга спецификаций экрана: в книге спецификаций экрана вы можете найти подробные параметры экрана, такие как разрешение, глубина цвета, тип интерфейса и т. д.
-Последовательность инициализации: Производитель экрана предоставит последовательность инициализации, включающую команды управления и время запуска экрана. Последовательность инициализации включает * * панель по порядку * * (питание при инициализации) и * * последовательность выхода из панели * * (инициализация выключения питания) коды. Правильная настройка этих последовательностей может гарантировать правильную работу экрана во время запуска и завершения работы.

Например, информацию о экране ArmSoM Display 10 HD см. в соответствующей документации. [ArmSoM Дисплей 10 HD] (/armsom-display-10-hd).

![mipi-dsi](/img/general-tutorial/interface-usage/mipi-dsi.png)

<div className="armsom-image-caption">мипи-дси</div>


#### 12.4.1.1.  Анализ этапов отладки {#12411--debugging-step-analysis}

В качестве примера процесса освещения экрана MIPI взяты ArmSoM-Sige5, GitHub: [armsom-sige5-display-10hd.dts]( https://github.com/ArmSoM/rockchip-kernel/blob/rk-6.1-rkr4.1/arch/arm64/boot/dts/rockchip/overlay/armsom-sige5-display-10hd.dts )

**Шаг 1: Сначала включите подсветку экрана.**

В конфигурацию дерева устройств ArmSoM необходимо добавить конфигурацию, касающуюся управления подсветкой. Ниже приведены соответствующие шаги по настройке подсветки.

**Узел настройки подсветки**

Согласно принципиальной схеме интерфейса экрана MIPI известно, что подсветка экрана управляется ШИМ1. В соответствии с методом настройки подсветки экрана RK мы можем получить следующие узлы конфигурации «подсветки»:


<details className="armsom-long-code"><summary>Развернуть полный код/команды и вывод (полный оригинал)</summary>

```dts
backlight: backlight {
    status = "okay";
    compatible = "pwm-backlight";
    pwms = <&pwm1_6ch_1 0 25000 0>;
    brightness-levels = <
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    88  89  90  91  92  93  94  95
    96  97  98  99 100 101 102 103
    104 105 106 107 108 109 110 111
    112 113 114 115 116 117 118 119
    120 121 122 123 124 125 126 127
    128 129 130 131 132 133 134 135
    136 137 138 139 140 141 142 143
    144 145 146 147 148 149 150 151
    152 153 154 155 156 157 158 159
    160 161 162 163 164 165 166 167
    168 169 170 171 172 173 174 175
    176 177 178 179 180 181 182 183
    184 185 186 187 188 189 190 191
    192 193 194 195 196 197 198 199
    200 201 202 203 204 205 206 207
    208 209 210 211 212 213 214 215
    216 217 218 219 220 221 222 223
    224 225 226 227 228 229 230 231
    232 233 234 235 236 237 238 239
    240 241 242 243 244 245 246 247
    248 249 250 251 252 253 254 255
    >;
    default-brightness-level = <200>;
};
```

</details>


Анализ конфигурации
```
-Compatible="PWM backlight": Specify that the backlight control is PWM backlight.
-` pwms=<&pwm1_6ch_1 0 25000 0>`: Associate the PWM signal with backlight control, specifying PWM1, frequency 25KHz, and duty cycle as 0.
-Brightness levels: Define the brightness levels of the backlight, where 95 and 200 represent brightness values, 255 represents maximum brightness, and 88 to 255 are effective brightness levels.
-` default brightness level=<200>`: Define the default backlight brightness as 200.
```

**Шаг 2: Настройте узлы MIPI DSI в соответствии со спецификациями экрана и последовательностью инициализации.**

В системах Linux ЖК-экраны обычно подвергаются процессам инициализации и деинициализации. Поэтому необходимо преобразовать код инициализации, предоставленный производителем, в соответствующую последовательность DCS (набор команд дисплея) в драйвере MIPI DSI. Поскольку производитель не предоставил руководство по регистрам, нам не нужно знать, какие именно регистры настроены. Нам нужно только преобразовать код последовательности инициализации в формат дерева устройств для настройки.

Если взять в качестве примера двухбайтовую команду, код инициализации может быть похож на следующий:

```
Generic_Short_Write_1P(0xB0,0x01);
```

Этот код представляет собой отправку команды 0x15 с 2 байтами данных «0xB0 0x01», за которой следует задержка 5 миллисекунды.

```
SET_GENERIC(4);
W_D(0x21); W_D(0xBF); W_D(0x80); W_D(0x99);
```
Мы преобразуем его в следующую конфигурацию:
```
39 00 04 21 BF 80 99
```

С помощью этого метода пользователи могут преобразовать коды инициализации, предоставленные производителем, в конфигурации DCS в дереве устройств один за другим, гарантируя, что экран запустится нормально.

Организуйте код последовательности инициализации для получения последовательности DCS экрана RK следующим образом:



<details className="armsom-long-code"><summary>Развернуть полный код/команды и вывод (полный оригинал)</summary>

```
panel-init-sequence = [
        15 00 02 B0 01
        15 00 02 C0 26
        15 00 02 C1 10
        15 00 02 C2 0E
        15 00 02 C3 00
        15 00 02 C4 00
        15 00 02 C5 23
        15 00 02 C6 11
        15 00 02 C7 22
        15 00 02 C8 20
        15 00 02 C9 1E
        15 00 02 CA 1C
        15 00 02 CB 0C
        15 00 02 CC 0A
        15 00 02 CD 08
        15 00 02 CE 06
        15 00 02 CF 18
        15 00 02 D0 02
        15 00 02 D1 00
        15 00 02 D2 00
        15 00 02 D3 00
        15 00 02 D4 26
        15 00 02 D5 0F
        15 00 02 D6 0D
        15 00 02 D7 00
        15 00 02 D8 00
        15 00 02 D9 23
        15 00 02 DA 11
        15 00 02 DB 21
        15 00 02 DC 1F
        15 00 02 DD 1D
        15 00 02 DE 1B
        15 00 02 DF 0B
        15 00 02 E0 09
        15 00 02 E1 07
        15 00 02 E2 05
        15 00 02 E3 17
        15 00 02 E4 01
        15 00 02 E5 00
        15 00 02 E6 00
        15 00 02 E7 00
        15 00 02 B0 03
        15 00 02 BE 04
        15 00 02 B9 40
        15 00 02 CC 88
        15 00 02 C8 0C
        15 00 02 C9 07
        15 00 02 CD 01
        15 00 02 CA 40
        15 00 02 CE 1A
        15 00 02 CF 60
        15 00 02 D2 08
        15 00 02 D3 08
        15 00 02 DB 01
        15 00 02 D9 06
        15 00 02 D4 00
        15 00 02 D5 01
        15 00 02 D6 04
        15 00 02 D7 03
        15 00 02 C2 00
        15 00 02 C3 0E
        15 00 02 C4 00
        15 00 02 C5 0E
        15 00 02 DD 00
        15 00 02 DE 0E
        15 00 02 E6 00
        15 00 02 E7 0E
        15 00 02 C2 00
        15 00 02 C3 0E
        15 00 02 C4 00
        15 00 02 C5 0E
        15 00 02 DD 00
        15 00 02 DE 0E
        15 00 02 E6 00
        15 00 02 E7 0E
        15 00 02 B0 06
        15 00 02 C0 A5
        15 00 02 D5 1C
        15 00 02 C0 00
        15 00 02 B0 00
        15 00 02 BD 30

        15 00 02 F9 5C
        15 00 02 C2 14
        15 00 02 C4 14
        15 00 02 BF 15
        15 00 02 C0 0C


        15 00 02 B0 00
        15 00 02 B1 79
        15 00 02 BA 8F

        05 78 01 11
        05 78 01 29
	];
```

</details>



В сочетании с параметрами экрана из книги спецификаций экрана получается следующая конфигурация.
![screen-datasheet](/img/general-tutorial/interface-usage/screen-datasheet.png)

<div className="armsom-image-caption">таблица данных экрана</div>


```
disp_timings0: display-timings {
    native-mode = <&dsi1_timing0>;
    dsi1_timing0: timing0 {
    clock-frequency = <160000000>;
    hactive = <1200>;
    vactive = <1920>;
    hfront-porch = <80>;
    hsync-len = <1>;
    hback-porch = <60>;
    vfront-porch = <35>;
    vsync-len = <1>;
    vback-porch = <25>;
    hsync-active = <0>;
    vsync-active = <0>;
    de-active = <0>;
    pixelclk-active = <1>;
    };
};
```

**Шаг 3: Откройте соответствующий узел DSI и используйте логотип запуска.**

```bash
//Open the PWM node for backlight
&pwm1_6ch_1 {
    status = "okay";
    pinctrl-names = "active";
    pinctrl-0 = <&pwm1m0_ch1>;
};
	
&mipidcphy0 {
    status = "okay";
};
	
&dsi_in_vp1 {
    status = "okay";
};

&vp1 {
    assigned-clocks = <&cru DCLK_VP1_SRC>;
    assigned-clock-parents = <&cru PLL_VPLL>;
}
	
//Configure DSI to display the startup logo
&route_dsi {
    status = "okay";
};
```

MIPI-Предварительный просмотр DSI
![display-armsom-10-hd](/img/general-tutorial/interface-usage/display-armsom-10-hd.jpeg)

<div className="armsom-image-caption">дисплей-armsom-10-hd</div>


#### 12.4.1.2 Отладка {#12412-debugging}

Вы можете запросить статус VOP с помощью следующей команды:

```bash
cat /sys/kernel/debug/dri/0/summary
```
Полученный статус VOP показан на следующем рисунке:
![display-vop](/img/general-tutorial/interface-usage/display-vop.png)

<div className="armsom-image-caption">дисплей-воп</div>

-Video Portx: таблица, показывающая текущее состояние видеопорта.
- Разъем: выходной интерфейс, подключенный в данный момент к видеопорту.
- Режим отображения: текущая синхронизация вывода видеопорта.
- Clusterx-winx(Esmartx-winx): Информация о слое 

### 12.4.2 Экран DP {#1242-dp-screen}
Аппаратное обеспечение ArmSoM-W3 имеет выходной DP интерфейса Type-C с разрешением до 7680×4320@30Hz (RK3588 Datasheet V1.5). Скорость соединения PHY может достигать 8.1Gbps/полоса.

#### 12.4.2.1 Конфигурация DTS {#12421-dts-configuration}

Конфигурация контроллера DP следующая:

```bash
&dp0 {
    status = "okay";
};
&dp0_in_vp2 {
    status = "okay";
};
```

Конфигурация PHY следующая:
```bash
&usbdp_phy0 {
&usbdp_phy0 {
	status = "okay";
	orientation-switch;
	svid = <0xff01>;
	sbu1-dc-gpios = <&gpio4 RK_PA6 GPIO_ACTIVE_HIGH>;
	sbu2-dc-gpios = <&gpio4 RK_PA7 GPIO_ACTIVE_HIGH>;

	port {
		#address-cells = <1>;
		#size-cells = <0>;
		usbdp_phy0_orientation_switch: endpoint@0 {
			reg = <0>;
			remote-endpoint = <&usbc0_orien_sw>;
		};

		usbdp_phy0_dp_altmode_mux: endpoint@1 {
			reg = <1>;
			remote-endpoint = <&dp_altmode_mux>;
		};
	};
};
```

**Чип PD конфигурации интерфейса Type-C**

Интерфейсу Type-C необходимо настроить состояние полосы и HPD посредством обнаружения CC и согласования PD Type-C, поэтому также необходимо настроить чип PD.
(В настоящее время имеются чипы PD, такие как fusb302 и husb311):

<details className="armsom-long-code"><summary>Развернуть полный код/команды и вывод (полный оригинал)</summary>

```bash
&i2c4 {
	status = "okay";
	pinctrl-names = "default";
	pinctrl-0 = <&i2c4m1_xfer>;

	usbc0: fusb302@22 {
		compatible = "fcs,fusb302";
		reg = <0x22>;
		interrupt-parent = <&gpio3>;
		interrupts = <RK_PB4 IRQ_TYPE_LEVEL_LOW>;
		int-n-gpios = <&gpio3 RK_PB4 GPIO_ACTIVE_LOW>;
		pinctrl-names = "default";
		pinctrl-0 = <&usbc0_int>;
		//vbus-supply = <&vcc12v_dcin>;
		vbus-supply = <&vbus5v0_typec>;
		status = "okay";

		ports {
			#address-cells = <1>;
			#size-cells = <0>;

			port@0 {
				reg = <0>;
				usbc0_role_sw: endpoint@0 {
					remote-endpoint = <&dwc3_0_role_switch>;
				};
			};
		};

		usb_con: connector {
			compatible = "usb-c-connector";
			label = "USB-C";
			data-role = "dual";
			power-role = "dual";
			try-power-role = "sink";
			op-sink-microwatt = <1000000>;
			sink-pdos =
				<PDO_FIXED(5000, 3000, PDO_FIXED_USB_COMM)
				 PDO_FIXED(9000, 3000, PDO_FIXED_USB_COMM)
				 PDO_FIXED(12000, 3000, PDO_FIXED_USB_COMM)>;
			source-pdos =
				<PDO_FIXED(5000, 3000, PDO_FIXED_USB_COMM)>;

			altmodes {
				#address-cells = <1>;
				#size-cells = <0>;

				altmode@0 {
					reg = <0>;
					svid = <0xff01>;
					vdo = <0xffffffff>;
				};
			};

			ports {
				#address-cells = <1>;
				#size-cells = <0>;

				port@0 {
					reg = <0>;
					usbc0_orien_sw: endpoint {
						remote-endpoint = <&usbdp_phy0_orientation_switch>;
					};
				};

				port@1 {
					reg = <1>;
					dp_altmode_mux: endpoint {
						remote-endpoint = <&usbdp_phy0_dp_altmode_mux>;
					};
				};
			};
		};
	};
};
```

</details>


**Настройка логотипа запуска DP**

```bash
&route_dp0 {
    status = "okay";
    connect = <&vp2_out_dp0>;
};
```

Следует отметить, что атрибут подключения этой конфигурации позволяет DP связывать VOP Port2 во время фазы U-Boot, поэтому конфигурация в dtsi должна позволять DP связывать VOP Port2:

```bash
&dp0_in_vp2 {
    status = "okay";
};
```

:::tip

В настоящее время не используйте логотип запуска DP с интерфейсом Type-C!

:::

#### 12.4.2.2 Отладка {#12422-debugging}
**Проверьте состояние разъема:**
В каталоге /sys/class/drm вы можете увидеть различные карты, зарегистрированные драйвером, где card0-DP-1 — устройства отображения DP.

```bash
armsom@armsom:~$  ls /sys/class/drm/
card0  card0-DP-1  card0-HDMI-A-1  card0-Writeback-1  card1  renderD128  renderD129  version
```

На примере card0-DP-1 записывается следующее содержимое:

```bash
armsom@armsom:~$  ls /sys/class/drm/card0-DP-1/
device  dpms  edid  enabled  modes  power  status  subsystem  uevent
```

**Включите, чтобы просмотреть включенный статус:**

```bash
armsom@armsom:~$  cat /sys/class/drm/card0-DP-1/enabled
disabled
```

**Просмотр статуса Статус подключения:**

```bash
armsom@armsom:~$  cat /sys/class/drm/card0-DP-1/status
disconnected
```

**Обязательное включение/отключение DP**

```bash
#Mandatory ban on DP
rk3588_s:/ # echo off > /sys/class/drm/card0-DP-1/status
#Mandatory Enable DP
rk3588_s:/ # echo on > /sys/class/drm/card0-DP-1/status
#Restore hot plug detection
rk3588_s:/ # echo detect > /sys/class/drm/card0-DP-1/status
```

###12.4.3 HDMI Экран

**Конфигурация DTS, относящаяся к HDMI**

- ядро\arch\arm64\boot\dts\rockchip\rk3588-armsom-w3.dts


<details className="armsom-long-code"><summary>Развернуть полный код/команды и вывод (полный оригинал)</summary>

```bash
//Enable HDMI0 function
&hdmi0 {
    status = "okay";
};

//Open hardware phy for HDMI0
&hdptxphy_hdmi0 {
    status = "okay";
};

//Configure HDMI0 to VP0
&hdmi0_in_vp0 {
    status = "okay";
};

//Open HDMI0 audio output
&hdmi0_sound {
    status = "okay";
};

//Configure HDMI0 to display the startup logo
&route_hdmi0 {
    status = "okay";
};

//Open the hdmi1 function
&hdmi1 {
    status = "okay";
};

//Open the hardware phy of hdmi1
&hdptxphy_hdmi1 {
    status = "okay";
};

//Configure HDMI1 to VP1
&hdmi1_in_vp1 {
    status = "okay";
};

//Open HDMI1 audio output
&hdmi1_sound {
    status = "okay";
};

//Configure HDMI1 to display the boot logo on top
&route_hdmi1 {
    status = "okay";
};
```

</details>

