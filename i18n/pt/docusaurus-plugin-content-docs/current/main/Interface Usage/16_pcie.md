---
description: "Documentação técnica oficial do ArmSoM para uso do PCIe. Encontre especificações de produtos, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "PCIe Usage"]
image: /img/armsom-social-card.png
sidebar_label: "16. PCIe Uso"
slug: /interface-usage/pcie
sidebar_position: 16
---

# 16. PCIe Uso {#16-pcie-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">16.1 Introdução a PCIe</a><a href="#doc-section-2">16.2 PCIe Controladores em RK3588</a><a href="#doc-section-3">16.3 RK3588 Configuração DTS</a><a href="#doc-section-4">16.4 Como usar dispositivos PCIe</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 16.1 Introdução a PCIe {#161-introduction-to-pcie}

PCIe (Peripheral Component Interconnect Express) é um padrão de interface serial de alta velocidade usado para conectar a placa-mãe e dispositivos externos. É o sucessor da tecnologia PCI, visando proporcionar maior largura de banda e melhor desempenho.

- Transmissão de alta velocidade: A interface PCIe fornece um canal de transmissão de dados de alta velocidade que pode ser usado para conectar vários dispositivos de hardware, como placas gráficas, dispositivos de armazenamento, adaptadores de rede, etc. Sua velocidade é normalmente expressa no número de bits de dados transferidos por segundo (por exemplo, PCIe x1, x4, x8, x16, etc.), e a largura de banda de cada canal pode ser expandida conforme necessário.
- Conexão ponto a ponto: PCIe adota uma arquitetura de conexão ponto a ponto, o que significa que cada dispositivo é conectado diretamente ao slot PCIe na placa-mãe, sem compartilhar largura de banda com outros dispositivos. Isso ajuda a reduzir a latência e melhorar o desempenho.
- Suporte hot-plug: A interface PCIe suporta hot-plugging, permitindo aos usuários adicionar ou remover dispositivos PCIe enquanto o computador está em execução, sem a necessidade de reinicializá-lo.
- Ampla aplicação: A interface PCIe é amplamente usada para conectar placas gráficas, unidades de estado sólido (SSDs), placas de expansão, adaptadores de rede e outros dispositivos de alto desempenho. Isso permite que os usuários de computador expandam e atualizem o desempenho e a funcionalidade do sistema conforme necessário.

Em resumo, PCIe é um padrão de interface serial de alta velocidade, flexível e amplamente utilizado que desempenha um papel crítico em sistemas de computadores modernos, fornecendo uma solução confiável para conectar vários dispositivos externos.

<span id="doc-section-2" className="armsom-section-anchor" />

## 16.2 PCIe Controladores em RK3588 {#162-pcie-controllers-on-rk3588}

- RK3588 possui um total de controladores 5 PCIe, com o mesmo IP de hardware, mas configurações diferentes. Um deles é um modo DM 4-Lane que pode suportar o uso como EP, enquanto os outros controladores 2-Lane e 3 1-Lane só podem ser usados ​​como RCs.
- RK3588 tem dois tipos de PCIe PHYs, um dos quais é um PCIe 3.0 PHY com 2 portas e 4 pistas, enquanto o outro é um PCIe 2.0 PHY com 3 portas, cada uma sendo uma 2.0 1-Lane combinada com SATA e USB.
- As pistas 4 do PCIe 3.0 PHY podem ser divididas de acordo com as necessidades reais e, após a divisão, o controlador correspondente precisa ser configurado razoavelmente. Todas as configurações são feitas no DTS sem a necessidade de modificação do driver.
  ![pcie-control](/img/general-tutorial/interface-usage/pcie-control.png)

Os recursos de hardware de RK3588 PCIe e os relacionamentos correspondentes entre os nós controladores PCIe e os nós PHY no software são mostrados na figura a seguir:

![pcie-node](/img/general-tutorial/interface-usage/pcie-node.png)

<div className="armsom-image-caption">nó pcie</div>


<span id="doc-section-3" className="armsom-section-anchor" />

## 16.3 RK3588 Configuração DTS {#163-rk3588-dts-configuration}

### 16.3.1 PCIe Interfaces em ArmSoM-W3 {#1631-pcie-interfaces-on-armsom-w3}

- Aqui, usamos a placa de desenvolvimento ArmSoM-W3 como exemplo para explicar a configuração PCIe de RK3588.
- A placa de desenvolvimento ArmSoM-W3 possui interface 1 PCIe 3.0 x4 e duas interfaces PCIe 2.0, conforme mostrado na figura:

![pcie-armsom-w3](/img/general-tutorial/interface-usage/pcie-armsom-w3.png)

<div className="armsom-image-caption">pcie-armsom-w3</div>


### Configuração DTS relacionada a 16.3.2 PCIe na placa de desenvolvimento ArmSoM-W3: {#1632-pcie-related-dts-configuration-on-the-armsom-w3-development-board}

Geralmente, de acordo com o diagrama esquemático, os pinos da fonte de alimentação, os pinos de reinicialização e o nó controlador PCIe correto e o nó PHY são configurados no DTS.

- Em kernel/arch/arm64/boot/dts/rockchip/rk3588-armsom-w3.dts, configure da seguinte forma:


<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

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


- pcie30phy, combphy1_ps: nós PHY

- pcie3x4, pcie2x1l0, pcie2x1l2: PCIe nós controladores

- reset-gpios: Redefinir atributo pin

- vcc3v3_pcie2x1l0, vcc3v3_pcie2x1l2, vcc3v3_pcie30: Nós de pinos da fonte de alimentação

<span id="doc-section-4" className="armsom-section-anchor" />

## 16.4 Como usar dispositivos PCIe {#164-how-to-use-pcie-devices}

Executando o `lspci` O comando listará informações sobre todos os dispositivos PCI, incluindo fabricante, modelo, endereço PCI, etc. A saída normalmente é fornecida em formato de texto e classificada em ordem de endereço de barramento (BDF: Barramento, Dispositivo, Função).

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

A interface PCIe é comumente usada para conectar unidades de estado sólido (SSDs) de alta velocidade. Aqui, usamos o controlador de memória não volátil (NVMe) produzido pela Intel Corporation como exemplo para explicar o uso do controlador NVMe.

### 16.4.1 Usando o controlador NVMe {#1641-using-the-nvme-controller}

1. Verifique se o dispositivo NVMe é reconhecido:

  - Execute o seguinte comando para verificar se o sistema reconhece corretamente o dispositivo NVMe:

```bash
armsom@armsom:/$  lspci | grep NVMe
0000:01:00.0 Non-Volatile memory controller: Intel Corporation NVMe Optane Memory Series
```

Se você vir informações sobre um dispositivo NVMe relacionado à Intel Corporation, significa que o dispositivo foi reconhecido.

2. Encontre o nó do dispositivo:

```bash
ls /dev/nvme*
/dev/nvme0  /dev/nvme0n1
```

3. Veja as informações da partição do dispositivo:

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


   Os dispositivos NVMe são normalmente representados no formato /dev/nvmeXnY, onde X é o número do dispositivo NVMe e Y é o número da partição. Neste caso, o nome do dispositivo NVMe é nvme0n1.

4. Formate como sistema de arquivos EXT4 (execute a operação de formatação de acordo com suas necessidades)

```bash
sudo mkfs.ext4 /dev/nvme0n1
```

5. Monte o dispositivo

```bash
armsom@armsom:~$ sudo mount /dev/nvme0n1 /mnt
```

6. Veja o caminho de montagem

```bash
df -h
/dev/nvme0n1     14G   24K   13G   1% /mnt
```

ou

```bash
cat /proc/mounts  | grep nvme
/dev/nvme0n1 /mnt ext4 rw,relatime 0 0
```


7. Desmonte o dispositivo


```bash
umount /mnt
```

### 16.4.2 Teste de velocidade de leitura e gravação {#1642-read-and-write-speed-test}


 Use o comando dd para testes de leitura e gravação:

  - Comando de teste de gravação:

```
sudo dd if=/dev/zero of=/dev/nvme0n1 bs=1M count=1000
```

O parâmetro if é o arquivo de entrada (geralmente /dev/zero, usado para teste de gravação), o parâmetro of é o arquivo de saída (geralmente seu dispositivo NVMe), o parâmetro bs é o tamanho do bloco e o parâmetro count é o número de blocos a serem executados.

 -  Leia o comando de teste:

```
sudo dd if=/dev/nvme0n1 of=/dev/null bs=1M count=1000
```

O desempenho de leitura e gravação pode ser afetado por vários fatores, incluindo modelo do dispositivo, configuração de hardware e condições de teste.
