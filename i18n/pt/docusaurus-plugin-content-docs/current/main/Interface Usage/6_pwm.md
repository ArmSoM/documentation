---
description: "Documentação técnica oficial do ArmSoM para uso do PWM. Encontre especificações de produtos, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "PWM Usage"]
image: /img/armsom-social-card.png
sidebar_label: "6. PWM Uso"
slug: /interface-usage/pwm
sidebar_position: 6
---

# 6. PWM Uso {#6-pwm-usage}

Modulação por largura de pulso (PWM) é uma técnica usada para controlar a transmissão de energia ajustando a largura do sinal de pulso. É comumente usado em aplicações como controle de velocidade do motor, ajuste de brilho do LED e outros cenários onde sinais digitais são usados ​​para simular controle analógico.

**Principais recursos do PWM**

- **Ciclo de trabalho ajustável**: O principal recurso de PWM é a capacidade de ajustar o ciclo de trabalho, que é a proporção entre o estado "ligado" e o estado "desligado" do sinal. Ao ajustar o ciclo de trabalho, a potência entregue à carga pode ser controlada de forma eficiente.

- **Controle de frequência**: A frequência de um sinal PWM determina a taxa na qual os pulsos são repetidos. A frequência pode variar de alguns Hertz (Hz) a vários quilohertz (kHz), dependendo das necessidades da aplicação.

- **Alta eficiência**: Os sinais PWM são altamente eficientes porque o sinal está totalmente "ligado" ou totalmente "desligado", minimizando assim a perda de energia.

- **Simulação de controle analógico usando sinais digitais**: Embora os sinais PWM sejam digitais, seus diferentes ciclos de trabalho podem simular efetivamente uma tensão analógica contínua, tornando-os ideais para controlar dispositivos como motores e luzes.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">6.1 PWM Princípio de funcionamento</a><a href="#doc-section-2">6.2 PWM Exemplos de uso</a><a href="#doc-section-3">6.3 Detalhado PWM Uso</a><a href="#doc-section-4">6.4 PWM Luz de fundo</a><a href="#doc-section-5">6.5 Problemas comuns</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 6.1 PWM Princípio de funcionamento {#61-pwm-working-principle}

Um sinal PWM é uma onda quadrada, onde a duração do nível alto (ON) é chamada de largura de pulso e a duração do nível baixo (OFF) é a parte restante do período. O ciclo de trabalho do sinal é a relação entre o tempo de alto nível e o período total.

O ciclo de trabalho é geralmente expresso como uma porcentagem:

**Ciclo de trabalho = (tempo/período de alto nível) × 100%**

Por exemplo:

- Um ciclo de trabalho de 50% significa que o sinal permanece em um nível alto durante metade do período e em um nível baixo na outra metade.
- Um ciclo de trabalho de 25% significa que o sinal permanece alto durante um quarto do período e baixo durante os três quartos restantes.

<span id="doc-section-2" className="armsom-section-anchor" />

## 6.2 PWM Exemplos de uso {#62-pwm-usage-examples}

### 6.2.1 PWM Alfinetes {#621-pwm-pins}

A placa da série ArmSoM possui pinos PWM em todos os pinos 40, tomando Sige7 como exemplo: [Sige7 40Definição do PIN](https://docs.armsom.org/armsom-sige7#hardware-pin-definitions)

### 6.2.2 Habilitando PWM Interfaces de Comunicação {#622-enabling-pwm-communication-interfaces}

As interfaces PWM estão desabilitadas por padrão e precisam ser habilitadas para uso.

No sistema operacional Ubuntu/debit, o arquivo /boot/uEnv/uEnv. txt é usado para configurar parâmetros de inicialização do sistema e plug-ins da árvore de dispositivos. Você pode ativar ou desativar o plugin de árvore de dispositivos PWM editando este arquivo

Para verificar ou ativar sobreposições relacionadas a PWM, siga estas etapas:

- **Exibir configuração de sobreposição de árvore de dispositivos**

Abrir arquivo: Abra o arquivo/boot/uEnv/uEnv. txt através do terminal, por exemplo:

```bash
root@armsom:/home/armsom# sudo /boot/uEnv/uEnvarmsom-sige7.txt
```

Tomando a ativação de pwm2-m1 e pwm5-m2 como exemplo, modifique da seguinte forma:
```
root@armsom:~# vi /boot/uEnv/uEnvarmsom-sige7.txt
...
dtoverlay=/dtb/overlay/rk3588-armsom-pwm2-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm3-m1.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-pwm5-m2.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm6-m2.dtbo
.....
```

Após a edição, salve o arquivo e saia do editor. Reinicie o sistema para que as alterações tenham efeito:

```bash
// First execute sync
root@armsom-sige5:/home/armsom# sync
root@armsom-sige5:/home/armsom# sudo reboot
```

:::tip
- P: Se o sistema for reinicializado puxando diretamente a energia, é possível que os arquivos não sejam atualizados ou o sistema de sobreposição não consiga iniciar?
- R: Quando você desconecta a energia abruptamente ou força um desligamento, existe o risco de os arquivos não serem sincronizados corretamente da memória (RAM) para o dispositivo de armazenamento (por exemplo, disco rígido ou SSD). Isso acontece porque o sistema operacional normalmente armazena dados em cache na memória e os grava no disco periodicamente. Para evitar esse problema, é recomendável executar o comando "sync" antes de desligar, garantindo que todos os dados sejam gravados no disco antes de desligar ou desligar.

:::

<span id="doc-section-3" className="armsom-section-anchor" />

## 6.3 Detalhado PWM Uso {#63-detailed-pwm-usage}

Para uso do kernel e do espaço do usuário de PWM, consulte o `Documentation/pwm.txt` arquivo. Abaixo está um foco na seção de espaço do usuário. Conforme descrito no `pwm.txt` documento, PWM fornece interfaces de espaço do usuário sob o `/sys/class/pwm/` diretório. Depois que o driver PWM for carregado com sucesso, um `pwmchip0` diretório é criado em `/sys/class/pwm/`. Para ativar o temporizador PWM 0, escreva `0` para o `export` arquivo. Isto cria um `pwm0` diretório. Por outro lado, escrever `0` para o `unexport` arquivo desativa o temporizador PWM e exclui o `pwm0` diretório. O diretório contém os seguintes arquivos:

- `enable`: Escrever `1` para ativar PWM, escreva `0` para desativar PWM.
- `polarity`: As opções são `normal` ou `inversed`, indicando se o nível do pino de saída está invertido.
- `duty_cycle`: No modo normal, representa a duração do período de alto nível dentro de um ciclo (em nanossegundos). No modo reverso, isto representa a duração de baixo nível.
- `period`: Representa o período da onda PWM (em nanossegundos).
- `oneshot_count`: Representa o número de formas de onda PWM no modo one-shot. O valor não pode exceder 255.

### 6.3.1 Verifique o equipamento PWM {#631-check-pwm-equipment}

Depois de ativar a interface de comunicação PWM, você pode usar o seguinte comando para verificar se PWM está ativado

```
root@armsom:~# ls /sys/class/pwm/
pwmchip0  pwmchip1  pwmchip2
root@armsom:~# cat /sys/kernel/debug/pwm
platform/febd0010.pwm, 1 PWM device
 pwm-0   ((null)              ): period: 0 ns duty: 0 ns polarity: normal

platform/fd8b0020.pwm, 1 PWM device
 pwm-0   ((null)              ): period: 0 ns duty: 0 ns polarity: normal

platform/fd8b0010.pwm, 1 PWM device
 pwm-0   (pwm-fan             ): requested period: 50000 ns duty: 0 ns polarity: normal
```
O padrão do sistema é ativar o ventilador PWM. Quando vários plug-ins de árvore de dispositivos PWM estão habilitados, quanto menor o valor do controlador PWM, menor será o chip PWM alocado pelo sistema. Por exemplo, no exemplo acima
Pwmchip1 corresponde a pwm2-m1, pwmchip2 corresponde a pwm5-m2 e o nó correspondente a pwm-fan é pwm1 correspondente a pwmchip0.

### 6.3.2 PWM modo de controle {#632-pwm-control-mode}

Abaixo está um exemplo para `pwmchip1` definir `pwm2` frequência de saída para 100KHz, com um ciclo de trabalho de 50%, polaridade normal, no modo One-shot:

```

echo 0 > /sys/class/pwm/pwmchip1/export


echo 1000000 > /sys/class/pwm/pwmchip1/pwm0/period


echo 500000 > /sys/class/pwm/pwmchip1/pwm0/duty_cycle


echo "normal" > /sys/class/pwm/pwmchip1/pwm0/polarity


echo 1 > /sys/class/pwm/pwmchip1/pwm0/enable


echo 0 > /sys/class/pwm/pwmchip1/unexport
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 6.4 PWM Luz de fundo {#64-pwm-backlight}

O modo contínuo é o usado com mais frequência para PWM, especialmente para iluminação de fundo.

### 6.4.1 Luz de fundo DTS {#641-backlight-dts}

Abaixo está um nó típico de configuração de luz de fundo no arquivo DTS:


<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

```
backlight: backlight {
    compatible = "pwm-backlight";
    pwms = <&pwm0 0 25000 0>;
    brightness-levels = <
        0 1 2 3 4 5 6 7
        8 9 10 11 12 13 14 15
        16 17 18 19 20 21 22 23
        24 25 26 27 28 29 30 31
        32 33 34 35 36 37 38 39
        40 41 42 43 44 45 46 47
        48 49 50 51 52 53 54 55
        56 57 58 59 60 61 62 63
        64 65 66 67 68 69 70 71
        72 73 74 75 76 77 78 79
        80 81 82 83 84 85 86 87
        88 89 90 91 92 93 94 95
        96 97 98 99 100 101 102 103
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
    enable-gpios = <&gpio1 13 GPIO_ACTIVE_HIGH>;
};
```

</details>


- `pwms = <&pwm0 0 25000 0>` é descrito na seção do nó PWM acima.
- O `brightness-levels` array normalmente contém elementos 256, com 255 representando brilho total em PWM.
- `default-brightness-level` especifica o nível de luz de fundo padrão, que é definido como 200 neste exemplo.
- `enable-gpios` indica o pino GPIO usado para ativar a luz de fundo, que pode ser excluído se não for usado.

### 6.4.2 PWM Depuração de luz de fundo {#642-pwm-backlight-debugging}

Para determinar o valor de luz de fundo desligada para o `brightness-level`, você pode depurar o brilho da luz de fundo por meio da linha de comando, escrevendo valores em `/sys/class/backlight/backlight/brightness`. Se PWM estiver definido para polaridade normal, os valores variam de 0 a 255. Você pode ajustar o `brightness-levels` array de acordo, alterando os valores mínimo e máximo com base no brilho da luz de fundo observado.

<span id="doc-section-5" className="armsom-section-anchor" />

## 6.5 Problemas comuns {#65-common-issues}

### 6.5.1 PWM Configuração de tração de pino para regulador PWM {#651-pwm-pin-pull-configuration-for-pwm-regulator}

Durante uma reinicialização, os registros GRF podem não ser redefinidos, fazendo com que a tensão padrão do regulador PWM mude. Para evitar isso, configure o pull-up ou pull-down do pino PWM para corresponder ao seu estado padrão. Isto só é necessário ao usar PWM para regulação de tensão.

- Use o esquema de hardware para determinar o estado pull-up ou pull-down padrão para o pino PWM. Por exemplo, para PWM2 como regulador de tensão, verifique o esquema para sua configuração pull (por exemplo, "d" para pull-down, "u" para pull-up).

- No arquivo DTS, defina o pinctrl suspenso PWM:

```
pwm2_pin_pull_down: pwm2-pin-pull-down {
    rockchip,pins =
    <1 19 RK_FUNC_1 &pcfg_pull_down>;
};
```

- Em seguida, aplique o pinctrl PWM no DTS:

```
&pwm2 {
    status = "okay";
    pinctrl-names = "active";
    pinctrl-0 = <&pwm2_pin_pull_down>;
};
```

### 6.5.2 Incapaz de detectar PWM Forma de onda no osciloscópio {#652-unable-to-detect-pwm-waveform-on-oscilloscope}

Se a forma de onda não estiver visível no osciloscópio, verifique o seguinte:

1. Inspecione o registro do contador PWM para verificar se os valores mudam. Se o registro não estiver mudando, indica um problema com a operação PWM.
2. Problemas comuns incluem problemas de relógio, configurações incorretas de registro PWM (por exemplo, habilitando PWM, configurando o ciclo de trabalho correto) e configurações adicionais necessárias para chips como o RK3368.

Se o registro do contador estiver mudando, mas o sinal ainda não estiver visível, o problema pode estar na configuração dos pinos, como:

1. Problemas do IOMUX.
2. Configurações incorretas do domínio IO.
