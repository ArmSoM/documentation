---
description: "PCIe 사용법에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 임베디드 개발 참조를 찾아보세요."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "PCIe Usage"]
image: /img/armsom-social-card.png
sidebar_label: "16. PCIe 사용법"
slug: /interface-usage/pcie
sidebar_position: 16
---

# 16. PCIe 사용법 {#16-pcie-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">16.1 PCIe 소개</a><a href="#doc-section-2">16.2 PCIe 컨트롤러 RK3588</a><a href="#doc-section-3">16.3 RK3588 DTS 구성</a><a href="#doc-section-4">16.4 사용방법 PCIe 기기</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 16.1 PCIe 소개 {#161-introduction-to-pcie}

PCIe(Peripheral Component Interconnect Express)은 마더보드와 외부 장치를 연결하는 데 사용되는 고속 직렬 인터페이스 표준입니다. 더 높은 대역폭과 더 나은 성능을 제공하는 것을 목표로 하는 PCI 기술의 후속 기술입니다.

- 고속 전송: PCIe 인터페이스는 그래픽 카드, 저장 장치, 네트워크 어댑터 등과 같은 다양한 하드웨어 장치를 연결하는 데 사용할 수 있는 고속 데이터 전송 채널을 제공합니다. 속도는 일반적으로 초당 전송되는 데이터 비트 수(예: PCIe x1, x4, x8, x16 등)로 표시되며 필요에 따라 각 채널의 대역폭을 확장할 수 있습니다.
- 지점 간 연결: PCIe는 지점 간 연결 아키텍처를 채택합니다. 즉, 각 장치는 다른 장치와 대역폭을 공유하지 않고 마더보드의 PCIe 슬롯에 직접 연결됩니다. 이는 대기 시간을 줄이고 성능을 향상시키는 데 도움이 됩니다.
- 핫 플러그 지원: PCIe 인터페이스는 핫 플러그를 지원하므로 사용자는 컴퓨터를 재부팅할 필요 없이 컴퓨터가 실행되는 동안 PCIe 장치를 추가하거나 제거할 수 있습니다.
- 광범위한 애플리케이션: PCIe 인터페이스는 그래픽 카드, SSD(Solid-State Drive), 확장 카드, 네트워크 어댑터 및 기타 고성능 장치를 연결하는 데 널리 사용됩니다. 이를 통해 컴퓨터 사용자는 필요에 따라 시스템 성능과 기능을 확장하고 업그레이드할 수 있습니다.

요약하자면, PCIe은 현대 컴퓨터 시스템에서 중요한 역할을 하는 유연하고 널리 사용되는 고속 직렬 인터페이스 표준으로, 다양한 외부 장치를 연결하기 위한 안정적인 솔루션을 제공합니다.

<span id="doc-section-2" className="armsom-section-anchor" />

## 16.2 PCIe 컨트롤러 RK3588 {#162-pcie-controllers-on-rk3588}

- RK3588에는 하드웨어 IP는 동일하지만 구성이 다른 총 5 PCIe 컨트롤러가 있습니다. 그 중 하나는 EP로 사용을 지원할 수 있는 4-Lane DM 모드이고, 다른 2-Lane 및 3 1-Lane 컨트롤러는 RC로만 사용할 수 있습니다.
- RK3588에는 두 가지 유형의 PCIe PHY가 있는데, 그 중 하나는 2 포트와 4 레인이 있는 PCIe 3.0 PHY이고, 다른 하나는 PCIe 2.0 PHY입니다. 3 포트. 각각은 SATA 및 USB와 결합된 2.0 1-레인입니다.
- PCIe 3.0 PHY의 4 레인은 실제 필요에 따라 분할될 수 있으며, 분할 후에는 해당 컨트롤러를 합리적으로 구성해야 합니다. 모든 구성은 드라이버를 수정할 필요 없이 DTS에서 수행됩니다.
  ![pcie-control](/img/general-tutorial/interface-usage/pcie-control.png)

RK3588 PCIe의 하드웨어 리소스와 PCIe 컨트롤러 노드와 소프트웨어의 PHY 노드 간의 해당 관계는 다음 그림에 표시됩니다.

![pcie-node](/img/general-tutorial/interface-usage/pcie-node.png)

<div className="armsom-image-caption">pcie 노드</div>


<span id="doc-section-3" className="armsom-section-anchor" />

## 16.3 RK3588 DTS 구성 {#163-rk3588-dts-configuration}

### 16.3.1 PCIe ArmSoM-W3의 인터페이스 {#1631-pcie-interfaces-on-armsom-w3}

- 여기서는 ArmSoM-W3 개발 보드를 예로 들어 RK3588의 PCIe 구성을 설명합니다.
- ArmSoM-W3 개발 보드에는 그림과 같이 1 PCIe 3.0 x4 인터페이스와 2개의 PCIe 2.0 인터페이스가 있습니다.

![pcie-armsom-w3](/img/general-tutorial/interface-usage/pcie-armsom-w3.png)

<div className="armsom-image-caption">pcie-armsom-w3</div>


### 16.3.2 PCIe 관련 ArmSoM-W3 개발 보드의 DTS 구성: {#1632-pcie-related-dts-configuration-on-the-armsom-w3-development-board}

일반적으로 회로도에 따르면 전원 공급 장치 핀, 재설정 핀, 올바른 PCIe 컨트롤러 노드 및 PHY 노드가 DTS에 구성됩니다.

- kernel/arch/arm64/boot/dts/rockchip/rk3588-armsom-w3.dts에서 다음과 같이 구성합니다.


<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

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


- pcie30phy, combphy1_ps: PHY 노드

- pcie3x4, pcie2x1l0, pcie2x1l2: PCIe 컨트롤러 노드

- Reset-gpios: 핀 속성 재설정

- vcc3v3_pcie2x1l0, vcc3v3_pcie2x1l2, vcc3v3_pcie30: 전원 공급 장치 핀 노드

<span id="doc-section-4" className="armsom-section-anchor" />

## 16.4 사용방법 PCIe 기기 {#164-how-to-use-pcie-devices}

실행 `lspci` 명령은 제조업체, 모델, PCI 주소 등을 포함하여 모든 PCI 장치에 대한 정보를 나열합니다. 출력은 일반적으로 텍스트 형식으로 제공되며 버스 주소(BDF: 버스, 장치, 기능) 순서로 정렬됩니다.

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

PCIe 인터페이스는 일반적으로 고속 SSD(Solid-State Drive)를 연결하는 데 사용됩니다. 여기서는 인텔사에서 생산한 비휘발성 메모리(NVMe) 컨트롤러를 예로 들어 NVMe 컨트롤러의 사용법을 설명합니다.

### 16.4.1 NVMe 컨트롤러 사용 {#1641-using-the-nvme-controller}

1. NVMe 장치가 인식되는지 확인하세요.

  - 다음 명령을 실행하여 시스템이 NVMe 장치를 올바르게 인식하는지 확인하세요.

```bash
armsom@armsom:/$  lspci | grep NVMe
0000:01:00.0 Non-Volatile memory controller: Intel Corporation NVMe Optane Memory Series
```

Intel Corporation과 관련된 NVMe 장치에 대한 정보가 표시되면 해당 장치가 인식되었음을 의미합니다.

2. 장치 노드를 찾으십시오.

```bash
ls /dev/nvme*
/dev/nvme0  /dev/nvme0n1
```

3. 장치의 파티션 정보를 봅니다.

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


   NVMe 장치는 일반적으로 /dev/nvmeXnY 형식으로 표시됩니다. 여기서 X는 NVMe 장치의 번호이고 Y는 파티션 번호입니다. 이 경우 NVMe 장치 이름은 nvme0n1입니다.

4. EXT4 파일 시스템으로 포맷(필요에 따라 포맷 작업 실행)

```bash
sudo mkfs.ext4 /dev/nvme0n1
```

5. 장치 마운트

```bash
armsom@armsom:~$ sudo mount /dev/nvme0n1 /mnt
```

6. 마운트 경로 보기

```bash
df -h
/dev/nvme0n1     14G   24K   13G   1% /mnt
```

또는

```bash
cat /proc/mounts  | grep nvme
/dev/nvme0n1 /mnt ext4 rw,relatime 0 0
```


7. 장치 마운트 해제


```bash
umount /mnt
```

### 16.4.2 읽기 및 쓰기 속도 테스트 {#1642-read-and-write-speed-test}


 읽기 및 쓰기 테스트에는 dd 명령을 사용하십시오.

  - 테스트 명령 작성:

```
sudo dd if=/dev/zero of=/dev/nvme0n1 bs=1M count=1000
```

if 매개변수는 입력 파일(일반적으로 쓰기 테스트에 사용되는 /dev/zero)이고, of 매개변수는 출력 파일(보통 NVMe 장치)이며, bs 매개변수는 블록 크기, count 매개변수는 실행할 블록 수입니다.

 -  테스트 명령 읽기:

```
sudo dd if=/dev/nvme0n1 of=/dev/null bs=1M count=1000
```

읽기 및 쓰기 성능은 장치 모델, 하드웨어 구성, 테스트 조건 등 다양한 요인에 의해 영향을 받을 수 있습니다.
