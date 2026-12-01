---
description: "PCIe の使用法に関する公式の ArmSoM 技術文書。製品仕様、構成手順、使用上のガイダンス、および組み込み開発リファレンスを検索します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "PCIe Usage"]
image: /img/armsom-social-card.png
sidebar_label: "16。 PCIe 使用方法"
slug: /interface-usage/pcie
sidebar_position: 16
---

# 16。 PCIe 使用方法 {#16-pcie-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">16.1 PCIe の紹介</a><a href="#doc-section-2">16.2 PCIe RK3588 のコントローラー</a><a href="#doc-section-3">16.3 RK3588 DTS 構成</a><a href="#doc-section-4">16.4 PCIe デバイスの使用方法</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 16.1 PCIe の紹介 {#161-introduction-to-pcie}

PCIe (Peripheral Component Interconnect Express) は、マザーボードと外部デバイスの接続に使用される高速シリアル インターフェイス規格です。これは PCI テクノロジーの後継であり、より高い帯域幅とより優れたパフォーマンスを提供することを目的としています。

- 高速伝送: PCIe インターフェースは、グラフィックス カード、ストレージ デバイス、ネットワーク アダプターなどのさまざまなハードウェア デバイスの接続に使用できる高速データ伝送チャネルを提供します。その速度は通常、1 秒あたりに転送されるデータ ビット数で表され (例: PCIe x1、x4、x8、x16 など)、各チャネルの帯域幅は必要に応じて拡張できます。
- ポイントツーポイント接続: PCIe はポイントツーポイント接続アーキテクチャを採用しています。つまり、各デバイスは他のデバイスと帯域幅を共有せずに、マザーボード上の PCIe スロットに直接接続されます。これにより、待ち時間が短縮され、パフォーマンスが向上します。
- ホットプラグのサポート: PCIe インターフェースはホットプラグをサポートしているため、ユーザーはコンピューターの実行中に、コンピューターを再起動することなく、PCIe デバイスを追加または削除できます。
- 幅広い用途: PCIe インターフェイスは、グラフィックス カード、ソリッド ステート ドライブ (SSD)、拡張カード、ネットワーク アダプター、その他の高性能デバイスの接続に広く使用されています。これにより、コンピュータ ユーザーは、必要に応じてシステムのパフォーマンスと機能を拡張およびアップグレードできます。

要約すると、PCIe は、現代のコンピューター システムで重要な役割を果たし、さまざまな外部デバイスを接続するための信頼できるソリューションを提供する、高速かつ柔軟で広く使用されているシリアル インターフェイス規格です。

<span id="doc-section-2" className="armsom-section-anchor" />

## 16.2 PCIe RK3588 のコントローラー {#162-pcie-controllers-on-rk3588}

- RK3588 には合計 5 PCIe のコントローラーがあり、ハードウェア IP は同じですが構成が異なります。それらの 1 つは EP としての使用をサポートできる 4-Lane DM モードですが、他の 2-Lane および 3 1-Lane コントローラーは RC としてのみ使用できます。
- RK3588 には 2 種類の PCIe PHY があり、1 つは 2 ポートと 4 レーンを備えた PCIe 3.0 PHY で、もう 1 つはPCIe 2.0 PHY です。 3 ポート。それぞれが 2.0 1 レーンと SATA および USB を組み合わせたものです。
- PCIe 3.0 PHY の 4 レーンは、実際のニーズに応じて分割できます。分割後、対応するコントローラーを合理的に構成する必要があります。すべての構成は DTS 内で行われ、ドライバーを変更する必要はありません。
  ![pcie-control](/img/general-tutorial/interface-usage/pcie-control.png)

RK3588 PCIe のハードウェア リソースと、ソフトウェアにおける PCIe コントローラー ノードと PHY ノード間の対応関係を次の図に示します。

![pcie-node](/img/general-tutorial/interface-usage/pcie-node.png)

<div className="armsom-image-caption">PCIEノード</div>


<span id="doc-section-3" className="armsom-section-anchor" />

## 16.3 RK3588 DTS 構成 {#163-rk3588-dts-configuration}

### 16.3.1 PCIe ArmSoM-W3 のインターフェイス {#1631-pcie-interfaces-on-armsom-w3}

- ここでは、ArmSoM-W3開発ボードを例に、RK3588のPCIeの構成を説明します。
- 図に示すように、ArmSoM-W3 開発ボードには、1 PCIe 3.0 x4 インターフェイスと 2 つの PCIe 2.0 インターフェイスがあります。

![pcie-armsom-w3](/img/general-tutorial/interface-usage/pcie-armsom-w3.png)

<div className="armsom-image-caption">pcie-armsom-w3</div>


### ArmSoM-W3 開発ボード上の 16.3.2 PCIe 関連の DTS 構成: {#1632-pcie-related-dts-configuration-on-the-armsom-w3-development-board}

一般に、回路図に従って、電源ピン、リセット ピン、および正しい PCIe コントローラー ノードと PHY ノードが DTS で構成されます。

- kernel/arch/arm64/boot/dts/rockchip/rk3588-armsom-w3.dts で、次のように設定します。


<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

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


- pcie30phy、combphy1_ps: PHY ノード

- pcie3x4、pcie2x1l0、pcie2x1l2: PCIe コントローラー ノード

- reset-gpios: ピン属性をリセット

- vcc3v3_pcie2x1l0、vcc3v3_pcie2x1l2、vcc3v3_pcie30: 電源ピンノード

<span id="doc-section-4" className="armsom-section-anchor" />

## 16.4 PCIe デバイスの使用方法 {#164-how-to-use-pcie-devices}

を実行する `lspci` このコマンドは、メーカー、モデル、PCI アドレスなどを含むすべての PCI デバイスに関する情報をリストします。出力は通常、テキスト形式で提供され、バス アドレス (BDF: バス、デバイス、機能) の順にソートされます。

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

PCIe インターフェイスは、高速ソリッド ステート ドライブ (SSD) の接続に一般的に使用されます。ここでは、Intel Corporation 製の不揮発性メモリ (NVMe) コントローラーを例に、NVMe コントローラーの使用方法を説明します。

### 16.4.1 NVMe コントローラーの使用 {#1641-using-the-nvme-controller}

1. NVMe デバイスが認識されているかどうかを確認します。

  - 次のコマンドを実行して、システムが NVMe デバイスを正しく認識しているかどうかを確認します。

```bash
armsom@armsom:/$  lspci | grep NVMe
0000:01:00.0 Non-Volatile memory controller: Intel Corporation NVMe Optane Memory Series
```

Intel Corporation に関連する NVMe デバイスに関する情報が表示された場合、そのデバイスが認識されていることを意味します。

2. デバイス ノードを見つけます。

```bash
ls /dev/nvme*
/dev/nvme0  /dev/nvme0n1
```

3. デバイスのパーティション情報を表示します。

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


   NVMe デバイスは通常、/dev/nvmeXnY の形式で表されます。X は NVMe デバイスの番号、Y はパーティション番号です。この場合、NVMe デバイス名は nvme0n1 です。

4. EXT4 ファイル システムとしてフォーマットします (必要に応じてフォーマット操作を実行します)

```bash
sudo mkfs.ext4 /dev/nvme0n1
```

5. デバイスをマウントする

```bash
armsom@armsom:~$ sudo mount /dev/nvme0n1 /mnt
```

6. マウント パスを表示する

```bash
df -h
/dev/nvme0n1     14G   24K   13G   1% /mnt
```

または

```bash
cat /proc/mounts  | grep nvme
/dev/nvme0n1 /mnt ext4 rw,relatime 0 0
```


7. デバイスをアンマウントする


```bash
umount /mnt
```

### 16.4.2 読み取りおよび書き込み速度テスト {#1642-read-and-write-speed-test}


 読み取りおよび書き込みテストには dd コマンドを使用します。

  - 書き込みテストコマンド:

```
sudo dd if=/dev/zero of=/dev/nvme0n1 bs=1M count=1000
```

if パラメータは入力ファイル (通常は /dev/zero、書き込みテストに使用)、of パラメータは出力ファイル (通常は NVMe デバイス)、bs パラメータはブロック サイズ、count パラメータは実行するブロックの数です。

 -  読み取りテストコマンド:

```
sudo dd if=/dev/nvme0n1 of=/dev/null bs=1M count=1000
```

読み取りおよび書き込みのパフォーマンスは、デバイス モデル、ハードウェア構成、テスト条件などのさまざまな要因の影響を受ける可能性があります。
