---
description: "Documentação técnica oficial do ArmSoM para uso do UART. Encontre especificações de produtos, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "UART Usage"]
image: /img/armsom-social-card.png
sidebar_label: "5. UART Uso"
slug: /interface-usage/uart
sidebar_position: 5
---
# 5. UART Uso {#5-uart-usage}
<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">5.1 Introdução a UART</a><a href="#doc-section-2">5.2 UART Exemplo de uso</a><a href="#doc-section-3">5.3 Porta serial do console</a><a href="#doc-section-4">5.4 Configuração da taxa de transmissão</a><a href="#doc-section-5">5.5 Usando DMA</a><a href="#doc-section-6">5.6 Usando controle de fluxo de hardware</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 5.1 Introdução a UART {#51-introduction-to-uart}

Rockchip UART (Receptor/Transmissor Assíncrono Universal) é baseado no padrão de porta serial 16550A e suporta os seguintes recursos:
- Suporta bits de dados 5, 6, 7, 8.
- Suporta bits de parada 1, 1.5, 2.
- Suporta paridade par e ímpar (paridade de marca e espaço não é suportada).
- Suporta recebimento FIFO e transmissão FIFO, geralmente 32 bytes ou 64 bytes.
- Suporta uma taxa de transmissão máxima de 4M, mas a taxa de transmissão real depende da estratégia de divisão do clock do chip.
- Suporta modo de transmissão acionado por interrupção e modo de transmissão DMA.
- Suporta controle de fluxo de hardware com RTS+CTS.

<span id="doc-section-2" className="armsom-section-anchor" />

## 5.2 UART Exemplo de uso {#52-uart-usage-example}
### 5.2.1 UART Alfinetes {#521-uart-pins}
- Tomando o ArmSoM-Sige7 como exemplo, o UARTs regular é integrado ao cabeçalho do pino 40 e pode ser multiplexado para a funcionalidade UART.
- O UARTs disponível para multiplexação no cabeçalho do pino 40: [Sige7 40Definição do PIN](/pt/interface-usage/40pin#16-armsom-sige7)

| UART       | Fixar    | UART       | Fixar    | Função     |
|------------|--------|------------|--------|--------------|
| UART2_TX_M0 | 8      | UART3_TX_M1 | 12     | Pino de transmissão |
| UART2_RX_M0 | 10     | UART3_RX_M1 | 35     | Receber alfinete  |
| UART7_TX_M1 | 15     | UART4_TX_M2 | 23     | Pino de transmissão |
| UART7_RX_M1 | 11     | UART4_RX_M2 | 19     | Receber alfinete  |
| UART7_TX_M2 | 26     | ----------- | ------ | Pino de transmissão |
| UART7_RX_M2 | 24     | ----------- | ------ | Receber alfinete  |

### 5.2.2 Habilitando UART Interface de comunicação {#522-enabling-uart-communication-interface}

Por padrão, as interfaces UART estão desabilitadas e precisam ser habilitadas para uso.

:::tip

A porta serial de depuração é habilitada por padrão, disponível nos pinos 8/10 do cabeçalho do pino 40.

:::

No sistema operacional Ubuntu/debian, o arquivo /boot/uEnv/uEnv. txt é usado para configurar parâmetros de inicialização do sistema e plug-ins da árvore de dispositivos. Você pode editar este arquivo para ativar ou desativar as sobreposições de árvore de dispositivos UART para garantir que o barramento UART seja carregado corretamente na inicialização.

Para verificar ou ativar sobreposições de árvore de dispositivos UART, siga estas etapas:

- **Exibir configuração de sobreposição de árvore de dispositivos**

Abrir arquivo: Abra o arquivo/boot/uEnv/uEnv. txt através do terminal, por exemplo:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

Por exemplo, para habilitar `uart3-m1`, adicione `rk3588-uart3-m1` para a seção de sobreposições como esta:

```
#dtoverlay=/dtb/overlay/rk3588-armsom-uart2-m2.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-uart3-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-uart4-m2.dtbo

```

Remova o `#` antes do dtoverlay, após a edição, salve o arquivo e saia do editor para reiniciar o sistema para que a configuração tenha efeito:

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- P: Se o sistema for reinicializado puxando diretamente a energia, é possível que os arquivos não sejam atualizados ou o sistema de sobreposição não consiga iniciar?
- R: Quando você desconecta a energia abruptamente ou força um desligamento, existe o risco de os arquivos não serem sincronizados corretamente da memória (RAM) para o dispositivo de armazenamento (por exemplo, disco rígido ou SSD). Isso acontece porque o sistema operacional normalmente armazena dados em cache na memória e os grava no disco periodicamente. Para evitar esse problema, é recomendável executar o comando "sync" antes de desligar, garantindo que todos os dados sejam gravados no disco antes de desligar ou desligar.

:::

- **Verifique se UART está ativado**

Após a reinicialização, você pode verificar se UART está funcionando corretamente executando o seguinte comando:

```bash
root@armsom:/home/armsom# ls /dev/tty*  # List terminal devices
// After configuring the serial port, the corresponding software nodes will be:
UART3:   /dev/ttyS3
UART4:   /dev/ttyS4
```

### 5.2.3 Usando porta serial para ativar o sistema {#523-using-serial-port-to-wake-up-the-system}
O recurso de ativação da porta serial mantém a porta serial aberta durante o modo de espera do sistema e define a interrupção da porta serial como fonte de ativação. Para usar isso, os seguintes parâmetros devem ser adicionados à fonte da árvore de dispositivos (DTS):

```bash
&uart1 {
    wakeup-source;
};
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 5.3 Porta serial do console {#53-console-serial-port}
- Em ArmSoM-Sige7, UART2 é usado como porta serial do console para os usuários visualizarem informações de inicialização e para depuração diária.
### 5.3.1 Motorista {#531-driver}

```bash
kernel/drivers/soc/rockchip/fiq_debugger/rk_fiq_debugger.c
```

### 5.3.2 Configuração DTS {#532-dts-configuration}
Desde o `fiq_debugger` e portas seriais regulares são mutuamente exclusivas, quando o `fiq_debugger` estiver habilitado, o nó UART regular correspondente deverá ser desabilitado.

```bash
fiq_debugger: fiq-debugger {
    compatible = "rockchip,fiq-debugger";
    rockchip,serial-id = <2>;
    rockchip,wake-irq = <0>;
    /* If enabling uart uses irq instead of fiq */
    rockchip,irq-mode-enable = <1>;
    rockchip,baudrate = <1500000>;  /* Only 115200 and 1500000 */
    interrupts = <GIC_SPI 423 IRQ_TYPE_LEVEL_LOW>;
    pinctrl-names = "default";
    pinctrl-0 = <&uart2m0_xfer>;
    status = "okay";
};

&uart2 {
    status = "disabled";
};
```
Aqui está uma breve explicação de alguns parâmetros:
- `rockchip,serial-id`: O número UART que está sendo usado. Alterar o serial-id registrará o `fiq_debugger` como um dispositivo ttyFIQ diferente.
- `rockchip,irq-mode-enable`: Defina como 1 para usar interrupções IRQ, 0 para usar interrupções FIQ.
- `interrupts`: Configuração para interrupções auxiliares, geralmente pode permanecer como padrão.

### 5.3.3 Teste {#533-testing}
Um programa de teste oficial está disponível para depuração UART: `ts_uart.uart` (armazenado na unidade de rede em 1. Ferramentas de desenvolvimento -&gt; Ferramentas de teste), junto com dois arquivos de teste `send_0x55` e `send_00_ff`. 

Envie o programa de teste para um caminho na placa de desenvolvimento:

```bash
adb root
adb remount
adb push ts_uart.uart /data
adb push send_0x55 /data
adb push send_00_ff /data
```

Defina as permissões executáveis para o programa de teste:

```bash
sudo chmod +x /data/ts_uart.uart
```

Use o seguinte comando para obter ajuda para o programa:

```bash
console:/ # ./data/ts_uart.uart
```
**Exemplos de teste:**
- Envio de dados:
```bash
ts_uart s init.rc 1500000 0 0 0 /dev/ttyS0
```
- Modo de loopback:
```bash
ts_uart m init.rc 1500000 0 0 0 /dev/ttyS0
```

### 5.3.3.1 Envio de teste {#5331-testing-send}
Envie dados usando o seguinte comando, com arquivos `send_0x55` e `send_00_ff` como os dados a serem enviados:

```bash
./data/ts_uart.uart s ./data/send_0x55 1500000 0 0 0 /dev/ttyS3
./data/ts_uart.uart s ./data/send_00_ff 1500000 0 0 0 /dev/ttyS3
```

Você pode usar um adaptador USB para UART conectado a um PC para validar a transmissão usando uma ferramenta de depuração de porta serial.

### 5.3.3.2 Teste de recebimento {#5332-testing-receive}
Para receber dados, use o seguinte comando, com `receive_0x55` como o arquivo para salvar os dados recebidos:

```bash
./data/ts_uart.uart r ./data/receive_0x55 1500000 0 0 0 /dev/ttyS1
```

Envie dados usando uma ferramenta de depuração serial no lado do PC e o programa verificará e imprimirá automaticamente os dados recebidos em valores hexadecimais ASCII.

### 5.3.3.3 Teste de loopback interno {#5333-internal-loop-back-test}
Para um teste de loopback interno, use o seguinte comando:

```bash
./data/ts_uart.uart m ./data/send_00_ff 1500000 0 0 0 /dev/ttyS3
```

Você pode interromper o teste pressionando Ctrl+C e verificar o log para comparar a consistência dos dados enviados e recebidos:

```bash
Sending data from file to port...
send:1172, receive:1172 total:1172 # Data matches, test successful
send:3441, receive:3537 total:3441 # Data mismatch, test failed
```

Se o teste falhar, isso pode indicar um problema com a porta serial ou com outro programa que usa a mesma porta serial. Você pode verificar qual programa está usando a porta serial com o seguinte comando:

```bash
lsof | grep ttyS3
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 5.4 Configuração da taxa de transmissão {#54-baud-rate-configuration}

A taxa de transmissão UART é calculada da seguinte forma: 

```
UART Baud Rate = Clock Source / Internal Divider / 16
```

Quando a fonte do clock é fornecida diretamente por um cristal 24M, o UART usará o divisor interno para atingir a taxa de transmissão desejada. Quando a fonte do relógio vem do módulo CRU com divisão PLL, a taxa de transmissão UART é geralmente 1/16 da fonte do relógio em funcionamento. A taxa de transmissão real suportada e a estabilidade da transmissão de dados são determinadas principalmente pela estratégia de divisão de clock UART.

Rockchip UART garante suporte estável para taxas de transmissão comuns, como 115200, 460800, 921600, 1500000, 3000000 e 4000000. Para taxas de transmissão especiais, podem ser necessários ajustes na estratégia de divisão do relógio de trabalho.

<span id="doc-section-5" className="armsom-section-anchor" />

## 5.5 Usando DMA {#55-using-dma}

O modo de transmissão DMA para UART é mais benéfico ao transmitir grandes quantidades de dados, pois reduz a carga da CPU. Em geral, o DMA não melhora significativamente a velocidade de transmissão em comparação com o modo de interrupção. Isso ocorre porque as CPUs modernas têm alto desempenho e os gargalos de transmissão são mais prováveis ​​no nível periférico. Além disso, iniciar o DMA requer recursos extras, e os dados UART geralmente têm comprimentos variáveis, o que pode reduzir a eficiência da transmissão do DMA.

Assim, geralmente é recomendado usar o modo de transmissão de interrupção padrão. Você poderá ver o seguinte log se o DMA não estiver disponível:

```bash
failed to request DMA, use interrupt mode
```

Se os canais DMA forem limitados, você poderá ver o seguinte log:

```bash
got rx dma channels only
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 5.6 Usando controle de fluxo de hardware {#56-using-hardware-flow-control}

Ao usar o controle de fluxo de hardware, certifique-se de que o driver UART habilite o recurso de controle de fluxo de hardware e que os pinos de controle de fluxo CTS e RTS estejam configurados corretamente no DTS. Recomenda-se usar controle de fluxo de hardware (quatro fios UART) em cenários com altas taxas de transmissão (1.5M e superiores) e grandes volumes de dados.
