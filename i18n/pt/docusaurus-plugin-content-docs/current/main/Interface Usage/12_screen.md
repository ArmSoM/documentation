---
description: "Documentação técnica oficial ArmSoM para uso de tela e toque. Encontre especificações de produtos, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Screen&Touch Usage"]
image: /img/armsom-social-card.png
sidebar_label: "12. Uso de tela e toque"
slug: /interface-usage/screen
sidebar_position: 12
---

# 12.  Uso de tela e toque {#12--screentouch-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">12.1 Tela Mipi</a><a href="#doc-section-2">12.2 HDMI</a><a href="#doc-section-3">12.3 tipo c (exibição DP)</a><a href="#doc-section-4">12.4 Métodos de depuração de tela</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 12.1 Tela Mipi {#121-mipi-screen}

Produtos ArmSoM com MIPI-DSI suportam adaptação ao [ArmSoM Tela 10 HD] módulo

Conecte a fiação de acordo com o diagrama a seguir

![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)

<div className="armsom-image-caption">sige7-display-10-hd</div>


:::caution

A interface MIPI-DSI não suporta operações de troca a quente. Não conecte ou desconecte a tela enquanto o sistema estiver ligado. Conectar ou desconectar durante a ligação pode causar um curto-circuito no circuito, o que pode acionar o desligamento automático do mecanismo de proteção da placa. Em casos graves, pode danificar a interface do chip ou queimar o chip.

:::

### 12.1.2 Habilitar interface de comunicação MIPI-DSI {#1212-enable-mipi-dsi-communication-interface}

A interface MIPI-CSI está desativada por padrão e precisa ser habilitada para ser usada

No sistema operacional Ubuntu/debian, o arquivo /boot/uEnv/uEnv. txt é usado para configurar parâmetros de inicialização do sistema e plug-ins da árvore de dispositivos.

Se desejar verificar ou ativar os plug-ins da árvore de dispositivos relacionados ao MIPI-DSI, você pode seguir estas etapas:

-* * Ver configuração do plugin da árvore de dispositivos **

Abrir arquivo: Abra o arquivo/boot/uEnv/uEnv. txt através do terminal, por exemplo:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

Tomando a ativação de armsom sige5-display-10hd como exemplo, abra armsom sige5-display-10hd da seguinte forma:

```bash
# Display
dtoverlay=/dtb/overlay/rk3588-armsom-sige7-display-1200x1900-10.1hd-overlay.dtbo
```

Remova o `#` antes do dtoverlay, após a edição, salve o arquivo e saia do editor para reiniciar o sistema para que a configuração tenha efeito:

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

-Verifique se ArmSoM Display 10 HD está habilitado**

Depois de ativar o plug-in da árvore de dispositivos armsom-sige7-display-10hd, reinicie a placa para visualizar a tela mipi DSI exibindo a tela do sistema/registros do terminal

:::tip

-Q1: Se a energia for desconectada e reiniciada diretamente, isso pode resultar em arquivos não modificados ou falha na inicialização do sistema de sobreposição?
-A1: Ao desconectar diretamente ou desligar à força, pode haver uma situação em que os arquivos não sejam sincronizados da memória (RAM) para dispositivos de armazenamento (como discos rígidos, SSDs) em tempo hábil. Isso ocorre porque os sistemas operacionais normalmente armazenam dados temporariamente na memória e gravam esses dados periodicamente no disco. Para evitar esse problema, é recomendável executar o comando 'sync' antes de desligar para garantir que todos os dados foram gravados no disco e, em seguida, desconectar ou desligar.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 12.2 HDMI {#122-hdmi}

HDMI está ativado por padrão

|Modelo | Sige7 | Sige5 | Sige3 | Sige1 | LM7 (w3) | CM5|
| ----- |  ----- | ------ |----- | ----- |----- |----- |
|Resolução | 8Kp60 | 4Kp120 | 4Kp60 | 4Kp60 | 8Kp60 | 4Kp120|

1. Conecte produtos ArmSoM e monitores HDMI usando cabos HDMI
2. Se o monitor HDMI tiver saída de imagem após iniciar o sistema Linux, isso indica que a interface HDMI está funcionando corretamente

:::tip

Observe que muitos laptops vêm com uma interface HDMI, mas a interface HDMI do laptop geralmente tem apenas uma função de saída e não tem a função HDMI, o que significa que não pode exibir a saída HDMI de outros dispositivos na tela do laptop.
Quando você quiser conectar o HDMI da placa de desenvolvimento à interface HDMI do seu laptop, primeiro confirme se o seu laptop suporta a função HDMI.
Quando HDMI não estiver sendo exibido, verifique primeiro se o sistema que você está usando possui uma versão desktop. Se for uma versão servidor, apenas o terminal poderá ser visto

:::

#### 12.2.1 HDMI para teste de exibição VGA {#1221-hdmi-to-vga-display-test}
1. Os seguintes acessórios precisam ser preparados
-HDMI para conversor VGA
-Um cabo VGA, compatível com exibição de interface VGA

2. O teste de exibição de HDMI para VGA é o seguinte

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

Ao usar HDMI para exibição VGA, os produtos ArmSoM Sige e os sistemas Linux não requerem nenhuma configuração, desde que a interface HDMI da placa de desenvolvimento possa ser exibida normalmente. Portanto, se houver algum problema durante o teste, verifique se há algum problema com o conversor HDMI para VGA, cabo VGA e monitor.

:::

<span id="doc-section-3" className="armsom-section-anchor" />

## 12.3 tipo c (exibição DP) {#123-typec-dp-display}

O suporte ao display DP depende da placa, do roteamento da operadora e da imagem do sistema.

|Modelo | Sige7 | Sige5 | Sige3 | Sige1 | LM7 (w3) | CM5|
| ----- |  ----- | ------ |----- | ----- |----- |----- |
| Limite de resolução | 7680×4320@30Hz | 4K@120Hz | Sem DP Tipo C | Sem DP Tipo C | W3: 7680×4320@30Hz | CM5: 4K@120Hz, roteamento da operadora necessário |

Estes são limites de especificação de interface, não modos garantidos para cada painel/imagem. LM7 e CM5 são módulos e requerem uma portadora que roteia os sinais DP. Um conector Tipo C por si só não implica suporte DP.

1. Conecte produtos ArmSoM e monitores typec usando um cabo typec
2. Se houver saída de imagem do monitor TypeC após iniciar o sistema Linux, isso indica que a interface TypeC está funcionando corretamente

:::tip

Observe que a função de saída TypeC do produto ArmSoM é 5V/2A. Displays TypeC além desta faixa são recomendados para usar fonte de alimentação externa. Se a interface DP do dispositivo de exibição exigir uma fonte de alimentação externa, você precisará encontrar um adaptador de energia adequado.
Normalmente, o manual de instruções de um dispositivo de exibição especifica as especificações da fonte de alimentação necessária, como tensão, corrente e outros parâmetros. Certifique-se de usar um adaptador de energia que atenda aos requisitos para evitar danos ao dispositivo.

:::

<span id="doc-section-4" className="armsom-section-anchor" />

## 12.4 Métodos de depuração de tela {#124-screen-debugging-methods}

### 12.4.1 Tela Mipi {#1241-mipi-screen}

Ao depurar telas MIPI, geralmente é necessário prestar atenção especial à sequência de inicialização da tela (` panel in sequence `) e sequência de inicialização de desligamento (` panel exit sequence `).

**Trabalho de preparação**

Ao obter uma nova tela MIPI, os fabricantes de telas geralmente fornecem dois documentos importantes: * * folha de especificações da tela * * e * * sequência de inicialização da tela * *. Esses documentos são materiais essenciais para depuração e configuração de telas. O seguinte usa a tela ArmSoM Display 10 HD como exemplo para ilustrar como usar esses materiais.

-Livro de especificações de tela: No livro de especificações de tela, você pode encontrar parâmetros detalhados sobre a tela, como resolução, profundidade de cor, tipo de interface, etc.
-Sequência de inicialização: O fabricante da tela fornecerá uma sequência de inicialização que inclui comandos de controle e tempo para iniciar a tela. A sequência de inicialização inclui * * painel em sequência * * (inicialização na inicialização) e * * sequência de saída do painel * * códigos (inicialização desligada). A configuração adequada dessas sequências pode garantir que a tela funcione corretamente durante a inicialização e o desligamento.

Por exemplo, para a tela ArmSoM Display 10 HD, consulte a documentação relevante [ArmSoM Tela 10 HD] (/armsom-display-10-hd).

![mipi-dsi](/img/general-tutorial/interface-usage/mipi-dsi.png)

<div className="armsom-image-caption">mipi-dsi</div>


#### 12.4.1.1.  Análise da etapa de depuração {#12411--debugging-step-analysis}

O processo de iluminação da tela mipi usa ArmSoM-Sige5 como exemplo, github: [armsom-sige5-display-10hd.dts]( https://github.com/ArmSoM/rockchip-kernel/blob/rk-6.1-rkr4.1/arch/arm64/boot/dts/rockchip/overlay/armsom-sige5-display-10hd.dts )

**Etapa 1: Primeiro, ligue a luz de fundo da tela**

Na configuração da árvore de dispositivos ArmSoM, é necessário adicionar uma configuração referente ao controle de luz de fundo. A seguir estão as etapas relevantes para configurar a iluminação de fundo.

**Nó de configuração de luz de fundo**

De acordo com o diagrama do circuito de interface da tela MIPI, sabe-se que a luz de fundo da tela é controlada por PWM1. De acordo com o método de configuração da luz de fundo da tela RK, podemos obter os seguintes nós de configuração de 'luz de fundo':


<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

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


Análise de configuração
```
-Compatible="PWM backlight": Specify that the backlight control is PWM backlight.
-` pwms=<&pwm1_6ch_1 0 25000 0>`: Associate the PWM signal with backlight control, specifying PWM1, frequency 25KHz, and duty cycle as 0.
-Brightness levels: Define the brightness levels of the backlight, where 95 and 200 represent brightness values, 255 represents maximum brightness, and 88 to 255 are effective brightness levels.
-` default brightness level=<200>`: Define the default backlight brightness as 200.
```

**Etapa 2: Configurar nós MIPI DSI de acordo com as especificações da tela e sequência de inicialização**

Em sistemas Linux, as telas LCD normalmente passam por processos de inicialização e desinicialização. Portanto, é necessário converter o código de inicialização fornecido pelo fabricante na sequência DCS (Display Command Set) correspondente no driver MIPI DSI. Como o fabricante não forneceu um manual de registro, não precisamos saber quais registros estão especificamente configurados. Precisamos apenas converter o código de sequência de inicialização no formato de árvore de dispositivos para configuração.

Tomando o comando double byte como exemplo, o código de inicialização pode ser semelhante ao seguinte:

```
Generic_Short_Write_1P(0xB0,0x01);
```

Este código representa o envio do comando 0x15 com 2 bytes de dados '0xB0 0x01', seguido por um atraso de 5 milissegundos.

```
SET_GENERIC(4);
W_D(0x21); W_D(0xBF); W_D(0x80); W_D(0x99);
```
Iremos convertê-lo para a seguinte configuração:
```
39 00 04 21 BF 80 99
```

Através deste método, os usuários podem converter os códigos de inicialização fornecidos pelo fabricante em configurações DCS na árvore de dispositivos, um por um, garantindo que a tela inicie normalmente.

Organize o código de sequência de inicialização para obter a sequência DCS da tela RK, como segue



<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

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



Combinado com os parâmetros da tela no livro de especificações da tela, é obtida a seguinte configuração.
![screen-datasheet](/img/general-tutorial/interface-usage/screen-datasheet.png)

<div className="armsom-image-caption">folha de dados da tela</div>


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

**Etapa 3: Abra o nó DSI correspondente e use o logotipo de inicialização**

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

MIPI-Visualização DSI
![display-armsom-10-hd](/img/general-tutorial/interface-usage/display-armsom-10-hd.jpeg)

<div className="armsom-image-caption">display-armsom-10-hd</div>


#### 12.4.1.2 Depuração {#12412-debugging}

Você pode consultar o status do VOP usando o seguinte comando:

```bash
cat /sys/kernel/debug/dri/0/summary
```
O status VOP obtido é mostrado na figura a seguir:
![display-vop](/img/general-tutorial/interface-usage/display-vop.png)

<div className="armsom-image-caption">display-vop</div>

-Video Portx: Tabela mostrando o status atual da Porta de Vídeo
- Conector: A interface de saída atualmente conectada à porta de vídeo
- Modo de exibição: Tempo de saída atual da porta de vídeo
- Clusterx-winx(Esmartx-winx): Informações da camada 

### 12.4.2 Tela DP {#1242-dp-screen}
O hardware ArmSoM-W3 possui uma saída de interface Tipo C DP com uma resolução de até 7680×4320@30Hz (RK3588 Folha de dados V1.5) ， A velocidade do link PHY pode atingir 8.1Gbps/lane.

#### 12.4.2.1 Configuração DTS {#12421-dts-configuration}

A configuração do controlador DP é a seguinte:

```bash
&dp0 {
    status = "okay";
};
&dp0_in_vp2 {
    status = "okay";
};
```

A configuração PHY é a seguinte:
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

**Chip PD de configuração de interface tipo C**

A interface Tipo C precisa configurar o status da pista e HPD por meio de detecção CC e negociação PD do Tipo C, portanto também é necessário configurar o chip PD
(Atualmente com chips PD, como fusb302 e husb311):

<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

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


**Configurar logotipo de inicialização do DP**

```bash
&route_dp0 {
    status = "okay";
    connect = <&vp2_out_dp0>;
};
```

Deve-se notar que o atributo connect desta configuração permite que o DP ligue a Porta2 do VOP durante a fase U-Boot, portanto a configuração em dtsi deve permitir que o DP ligue a Porta2 do VOP:

```bash
&dp0_in_vp2 {
    status = "okay";
};
```

:::tip

Atualmente, não use o logotipo de inicialização DP com interface Type-C!

:::

#### 12.4.2.2 Depuração {#12422-debugging}
**Verifique o status do conector:**
No diretório/sys/class/drm, você pode ver as diversas placas registradas pelo driver, onde card0-DP-1 são dispositivos de exibição DP

```bash
armsom@armsom :~$  ls /sys/class/drm/
card0  card0-DP-1  card0-HDMI-A-1  card0-Writeback-1  card1  renderD128  renderD129  version
```

Tomando card0-DP-1 como exemplo, o seguinte conteúdo é gravado:

```bash
armsom@armsom :~$  ls /sys/class/drm/card0-DP-1/
device  dpms  edid  enabled  modes  power  status  subsystem  uevent
```

**Ative para visualizar o status ativado:**

```bash
armsom@armsom :~$  cat /sys/class/drm/card0-DP-1/enabled
disabled
```

**Visualização de status Status da conexão:**

```bash
armsom@armsom :~$  cat /sys/class/drm/card0-DP-1/status
disconnected
```

**Ativar/desativar DP obrigatório**

```bash
#Mandatory ban on DP
rk3588_s:/ # echo off > /sys/class/drm/card0-DP-1/status
#Mandatory Enable DP
rk3588_s:/ # echo on > /sys/class/drm/card0-DP-1/status
#Restore hot plug detection
rk3588_s:/ # echo detect > /sys/class/drm/card0-DP-1/status
```

###12.4.3 HDMI Tela

**Configuração DTS relacionada a HDMI**

- kernel\arch\arm64\boot\dts\rockchip\rk3588-armsom-w3.dts


<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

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

