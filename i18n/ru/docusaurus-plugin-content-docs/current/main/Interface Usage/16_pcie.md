---
description: "Официальная техническая документация ArmSoM по использованию PCIe. Найдите спецификации продукта, этапы настройки, руководство по использованию и ссылки на встроенные разработки."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "PCIe Usage"]
image: /img/armsom-social-card.png
sidebar_label: "16. PCIe Использование"
slug: /interface-usage/pcie
sidebar_position: 16
---

# 16. PCIe Использование {#16-pcie-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">16.1 Знакомство с PCIe</a><a href="#doc-section-2">16.2 PCIe Контроллеры на RK3588</a><a href="#doc-section-3">16.3 RK3588 Конфигурация DTS</a><a href="#doc-section-4">16.4 Как использовать PCIe Устройства</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 16.1 Знакомство с PCIe {#161-introduction-to-pcie}

PCIe (Peripheral Component Interconnect Express) — это стандарт высокоскоростного последовательного интерфейса, используемый для подключения материнской платы и внешних устройств. Это преемник технологии PCI, призванный обеспечить более высокую пропускную способность и лучшую производительность.

- Высокоскоростная передача: интерфейс PCIe обеспечивает высокоскоростной канал передачи данных, который можно использовать для подключения различных аппаратных устройств, таких как видеокарты, устройства хранения данных, сетевые адаптеры и т. д. Его скорость обычно выражается в количестве бит данных, передаваемых в секунду (например, PCIe x1, x4, x8, x16 и т. д.), а пропускная способность каждого канала может быть расширена по мере необходимости.
- Соединение «точка-точка»: PCIe использует архитектуру соединения «точка-точка», что означает, что каждое устройство напрямую подключается к слоту PCIe на материнской плате, не разделяя полосу пропускания с другими устройствами. Это помогает уменьшить задержку и повысить производительность.
- Поддержка горячего подключения: интерфейс PCIe поддерживает горячее подключение, что позволяет пользователям добавлять или удалять устройства PCIe во время работы компьютера без необходимости его перезагрузки.
- Широкое применение: интерфейс PCIe широко используется для подключения видеокарт, твердотельных накопителей (SSD), карт расширения, сетевых адаптеров и других высокопроизводительных устройств. Это позволяет пользователям компьютеров расширять и обновлять производительность и функциональность системы по мере необходимости.

Таким образом, PCIe — это высокоскоростной, гибкий и широко используемый стандарт последовательного интерфейса, который играет решающую роль в современных компьютерных системах, обеспечивая надежное решение для подключения различных внешних устройств.

<span id="doc-section-2" className="armsom-section-anchor" />

## 16.2 PCIe Контроллеры на RK3588 {#162-pcie-controllers-on-rk3588}

- Всего RK3588 имеет 5 PCIe контроллеров с одинаковым аппаратным IP-адресом, но с разными конфигурациями. Один из них — это режим 4-Lane DM, который может поддерживать использование в качестве EP, в то время как другие контроллеры 2-Lane и 3 1-Lane могут использоваться только в качестве RC.
- RK3588 имеет два типа PCIe PHY, один из которых представляет собой PCIe 3.0 PHY с портами 2 и полосами 4, а другой — это PCIe 2.0 PHY с Порты 3, каждый из которых представляет собой полосу 2.0 1 в сочетании с SATA и USB.
- Линии 4 физического уровня PCIe 3.0 могут быть разделены в соответствии с фактическими потребностями, и после разделения соответствующий контроллер необходимо разумно настроить. Все конфигурации выполняются в DTS без необходимости изменения драйвера.
  ![pcie-control](/img/general-tutorial/interface-usage/pcie-control.png)

Аппаратные ресурсы RK3588 PCIe и соответствующие взаимосвязи между узлами контроллера PCIe и узлами PHY в программном обеспечении показаны на следующем рисунке:

![pcie-node](/img/general-tutorial/interface-usage/pcie-node.png)

<div className="armsom-image-caption">pcie-узел</div>


<span id="doc-section-3" className="armsom-section-anchor" />

## 16.3 RK3588 Конфигурация DTS {#163-rk3588-dts-configuration}

### 16.3.1 PCIe Интерфейсы на ArmSoM-W3 {#1631-pcie-interfaces-on-armsom-w3}

- Здесь мы используем плату разработки ArmSoM-W3 в качестве примера, чтобы объяснить конфигурацию PCIe RK3588.
- Плата разработки ArmSoM-W3 имеет интерфейс 1 PCIe 3.0 x4 и два интерфейса PCIe 2.0, как показано на рисунке:

![pcie-armsom-w3](/img/general-tutorial/interface-usage/pcie-armsom-w3.png)

<div className="armsom-image-caption">pcie-armsom-w3</div>


### Конфигурация DTS, связанная с 16.3.2 PCIe, на плате разработки ArmSoM-W3: {#1632-pcie-related-dts-configuration-on-the-armsom-w3-development-board}

Как правило, согласно принципиальной схеме, контакты источника питания, контакты сброса, а также правильный узел контроллера PCIe и узел PHY настраиваются в DTS.

- В ядре/arch/arm64/boot/dts/rockchip/rk3588-armsom-w3.dts настройте следующим образом:


<details className="armsom-long-code"><summary>Развернуть полный код/команды и вывод (полный оригинал)</summary>

```bash
/ {
	vcc12v_dcin: vcc12v-dcin {
		compatible = "regulator-fixed";
		regulator-name = "vcc12v_dcin";
		regulator-always-on;
		regulator-boot-on;
		regulator-min-microvolt = <12000000>;
		regulator-max-microvolt = <12000000>;
	};

	vcc5v0_sys: vcc5v0-sys {
		compatible = "regulator-fixed";
		regulator-name = "vcc5v0_sys";
		regulator-always-on;
		regulator-boot-on;
		regulator-min-microvolt = <5000000>;
		regulator-max-microvolt = <5000000>;
		vin-supply = <&vcc12v_dcin>;
	};

	vcc3v3_pcie2x1l0: vcc3v3-pcie2x1l0 {
		compatible = "regulator-fixed";
		regulator-name = "vcc3v3_pcie2x1l0";
		regulator-min-microvolt = <3300000>;
		regulator-max-microvolt = <3300000>;
		enable-active-high;
		regulator-boot-on;
		regulator-always-on;
		gpios = <&gpio1 RK_PD2 GPIO_ACTIVE_HIGH>;
		startup-delay-us = <50000>;
		vin-supply = <&vcc5v0_sys>;
	};

	vcc3v3_pcie2x1l2: vcc3v3-pcie2x1l2 {
		compatible = "regulator-fixed";
		regulator-name = "vcc3v3_pcie2x1l2";
		regulator-min-microvolt = <3300000>;
		regulator-max-microvolt = <3300000>;
		startup-delay-us = <5000>;
		vin-supply = <&vcc_3v3_s3>;
	};

	vcc3v3_pcie30: vcc3v3-pcie30 {
		compatible = "regulator-fixed";
		regulator-name = "vcc3v3_pcie30";
		regulator-min-microvolt = <3300000>;
		regulator-max-microvolt = <3300000>;
		enable-active-high;
		gpios = <&gpio1 RK_PA4 GPIO_ACTIVE_HIGH>;
		startup-delay-us = <5000>;
		vin-supply = <&vcc5v0_sys>;
	};
}

&pcie2x1l0 {
	reset-gpios = <&gpio4 RK_PA5 GPIO_ACTIVE_HIGH>;
	vpcie3v3-supply = <&vcc3v3_pcie2x1l0>;
	status = "okay";
};

&pcie2x1l2 {
	reset-gpios = <&gpio3 RK_PB0 GPIO_ACTIVE_HIGH>;
	vpcie3v3-supply = <&vcc3v3_pcie2x1l2>;
	status = "okay";
};

&combphy1_ps {
	status = "okay";
};

&pcie30phy {
	rockchip,pcie30-phymode = <PHY_MODE_PCIE_AGGREGATION>;
	status = "okay";
};

&pcie3x4 {
	reset-gpios = <&gpio4 RK_PB6 GPIO_ACTIVE_HIGH>;
	vpcie3v3-supply = <&vcc3v3_pcie30>;
	status = "okay";
};
```

</details>


- pcie30phy, combphy1_ps: узлы PHY.

- pcie3x4, pcie2x1l0, pcie2x1l2: PCIe узлов контроллера

- reset-gpios: Сбросить атрибут контакта.

- vcc3v3_pcie2x1l0, vcc3v3_pcie2x1l2, vcc3v3_pcie30: контакты источника питания.

<span id="doc-section-4" className="armsom-section-anchor" />

## 16.4 Как использовать PCIe Устройства {#164-how-to-use-pcie-devices}

Выполнение `lspci` Команда выведет информацию обо всех устройствах PCI, включая производителя, модель, адрес PCI и т. д. Вывод обычно предоставляется в текстовой форме и сортируется по адресу шины (BDF: шина, устройство, функция).

```bash
armsom@armsom:~$ lspci
0000:00:00.0 PCI bridge: Rockchip Electronics Co., Ltd Device 3588 (rev 01)
0000:01:00.0 Non-Volatile memory controller: Intel Corporation NVMe Optane Memory Series
0002:20:00.0 PCI bridge: Rockchip Electronics Co., Ltd Device 3588 (rev 01)
0002:21:00.0 Ethernet controller: Realtek Semiconductor Co., Ltd. RTL8125 2.5GbE Controller (rev 05)
0003:30:00.0 PCI bridge: Rockchip Electronics Co., Ltd Device 3588 (rev 01)
0003:31:00.0 Network controller: Broadcom Inc. and subsidiaries Device 449d (rev 02)
0004:40:00.0 PCI bridge: Rockchip Electronics Co., Ltd Device 3588 (rev 01)
0004:41:00.0 Ethernet controller: Realtek Semiconductor Co., Ltd. RTL8125 2.5GbE Controller (rev 05)
```

Интерфейс PCIe обычно используется для подключения высокоскоростных твердотельных накопителей (SSD). Здесь мы используем контроллер энергонезависимой памяти (NVMe), производимый корпорацией Intel, в качестве примера, чтобы объяснить использование контроллера NVMe.

### 16.4.1 Использование контроллера NVMe {#1641-using-the-nvme-controller}

1. Проверьте, распознано ли устройство NVMe:

  - Запустите следующую команду, чтобы проверить, правильно ли система распознает устройство NVMe:

```bash
armsom@armsom:/$  lspci | grep NVMe
0000:01:00.0 Non-Volatile memory controller: Intel Corporation NVMe Optane Memory Series
```

Если вы видите информацию об устройстве NVMe, связанном с корпорацией Intel, это означает, что устройство распознано.

2. Найдите узел устройства:

```bash
ls /dev/nvme*
/dev/nvme0  /dev/nvme0n1
```

3. Просмотрите информацию о разделах устройства:

```bash
armsom@armsom:/$ lsblk
NAME         MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
mmcblk0      179:0    0 58.3G  0 disk
├─mmcblk0p1  179:1    0    4M  0 part
├─mmcblk0p2  179:2    0    4M  0 part
├─mmcblk0p3  179:3    0   64M  0 part
├─mmcblk0p4  179:4    0  128M  0 part
├─mmcblk0p5  179:5    0   32M  0 part
├─mmcblk0p6  179:6    0   14G  0 part
├─mmcblk0p7  179:7    0  128M  0 part
└─mmcblk0p8  179:8    0 43.9G  0 part
mmcblk0boot0 179:32   0    4M  1 disk
mmcblk0boot1 179:64   0    4M  1 disk
mmcblk1      179:96   0 29.7G  0 disk
├─mmcblk1p1  179:97   0  512M  0 part /boot/firmware
└─mmcblk1p2  179:98   0 29.2G  0 part /
nvme0n1      259:0    0 13.4G  0 disk /mnt
```


   Устройства NVMe обычно представляются в формате /dev/nvmeXnY, где X — номер устройства NVMe, а Y — номер раздела. В данном случае имя устройства NVMe — nvme0n1.

4. Отформатируйте в файловую систему EXT4 (запустите операцию форматирования в соответствии с вашими потребностями)

```bash
sudo mkfs.ext4 /dev/nvme0n1
```

5. Установите устройство

```bash
armsom@armsom:~$ sudo mount /dev/nvme0n1 /mnt
```

6. Посмотреть путь монтирования

```bash
df -h
/dev/nvme0n1     14G   24K   13G   1% /mnt
```

или

```bash
cat /proc/mounts  | grep nvme
/dev/nvme0n1 /mnt ext4 rw,relatime 0 0
```


7. Отключите устройство


```bash
umount /mnt
```

### 16.4.2 Тест скорости чтения и записи {#1642-read-and-write-speed-test}


 Используйте команду dd для тестирования чтения и записи:

  - Напишите тестовую команду:

```
sudo dd if=/dev/zero of=/dev/nvme0n1 bs=1M count=1000
```

Параметр if — это входной файл (обычно /dev/zero, используемый для тестирования записи), параметр of — это выходной файл (обычно ваше устройство NVMe), параметр bs — это размер блока, а параметр count — это количество блоков для выполнения.

 -  Прочитайте тестовую команду:

```
sudo dd if=/dev/nvme0n1 of=/dev/null bs=1M count=1000
```

На производительность чтения и записи могут влиять различные факторы, включая модель устройства, конфигурацию оборудования и условия тестирования.
