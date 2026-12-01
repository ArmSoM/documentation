---
description: "Documentação técnica oficial do ArmSoM para uso do SPI. Encontre especificações de produtos, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "SPI Usage"]
image: /img/armsom-social-card.png
sidebar_label: "7. SPI Uso"
slug: /interface-usage/spi
sidebar_position: 7
---

# 7. SPI Uso {#7-spi-usage}

SPI (Serial Peripheral Interface) é um protocolo comum de comunicação serial síncrona usado para troca de dados entre microcontroladores (MCU) e dispositivos externos. Foi proposto pela Motorola no início de 1980 e é amplamente utilizado em vários sistemas embarcados, como sensores, monitores, dispositivos de armazenamento e muito mais.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">7.1 SPI Princípio de funcionamento da comunicação</a><a href="#doc-section-2">7.2 SPI Exemplo de uso</a><a href="#doc-section-3">7.3 Teste de loopback</a><a href="#doc-section-4">7.4 Problemas comuns</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 7.1 SPI Princípio de funcionamento da comunicação {#71-spi-communication-working-principle}

O protocolo SPI utiliza uma arquitetura mestre-escravo, onde um dispositivo mestre controla um ou mais dispositivos escravos para troca de dados. Seu princípio de funcionamento inclui principalmente quatro linhas de sinal e controle de tempo:

1. Linhas de Sinal
- **MOSI (Master Out Slave In)**: A linha de dados usada para enviar dados do dispositivo mestre para o dispositivo escravo.
- **MISO (Mestre em Escravo Fora)**: A linha de dados usada para enviar dados do dispositivo escravo para o dispositivo mestre.
- **SCK (relógio serial)**: O sinal de relógio gerado pelo dispositivo mestre para sincronizar a transmissão de dados.
- **SS/CS (seleção de escravo/seleção de chip)**: A linha usada pelo dispositivo mestre para selecionar o dispositivo escravo para comunicação. Quando a linha SS está baixa, indica que um dispositivo escravo específico está selecionado para comunicação.

2. Transmissão de dados
- **Transmissão síncrona**: Os dados são transmitidos de forma síncrona sob o controle do sinal de clock. Cada pulso de clock transmite um bit de dados, que é enviado através da linha MOSI ou MISO.
- **Comunicação full-duplex**: SPI é um protocolo de comunicação full-duplex, o que significa que tanto os dispositivos mestre quanto os escravos podem enviar e receber dados simultaneamente.

3. Polaridade e fase do relógio
- **Polaridade do Relógio (CPOL)**: O nível da linha do clock (alto ou baixo) determina o tempo de transmissão de dados.
- **Fase do Relógio (CPHA)**: O tempo de amostragem de dados, normalmente na borda ascendente ou descendente do pulso de clock.
- SPI suporta quatro configurações de clock diferentes (combinações de CPOL e CPHA), o que permite compatibilidade com diferentes periféricos.

<span id="doc-section-2" className="armsom-section-anchor" />

## 7.2 SPI Exemplo de uso {#72-spi-usage-example}

### 7.2.1 SPI Alfinetes {#721-spi-pins}

As placas da série ArmSoM possuem periféricos SPI no conector de pinos 40. O exemplo a seguir usa a placa Sige7. [Sige7 40Pinagem PIN](https://docs.armsom.org/zh/armsom-sige7#%E5%BC%95%E8%84%9A%E5%AE%9A%E4%B9%89).

| SPI    | Fixar         | Função  | 
| -------- | ----------- | ----------- |
| SPI0_MOSI_M2 | 19            | Linha de dados mestre-escravo. |
| SPI0_MISO_M2 | 21            | Linha de dados escravo para mestre. |
| SPI0_CLK_M2  | 23            | Sinal de clock gerado pelo mestre. |
| SPI0_CS0_M2 | 24            | Usado para selecionar o dispositivo escravo específico. |
| SPI0_CS1_M2 | 26            | Usado para selecionar o dispositivo escravo específico.|

### 7.2.2 Habilitando SPI Interface de comunicação {#722-enabling-spi-communication-interface}

As interfaces SPI estão desabilitadas por padrão e precisam ser habilitadas para uso.

No sistema operacional Ubuntu/debian, o arquivo /boot/uEnv/uEnv. txt é usado para configurar parâmetros de inicialização do sistema e plug-ins da árvore de dispositivos. Você pode ativar ou desativar o plug-in da árvore de dispositivos SPI editando este arquivo para garantir que o barramento SPI possa ser carregado corretamente na inicialização.

Para verificar ou ativar as sobreposições da árvore de dispositivos SPI, siga estas etapas:

- **Verifique a configuração da sobreposição da árvore de dispositivos**

Abrir arquivo: Abra o arquivo/boot/uEnv/uEnv. txt através do terminal, por exemplo:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

Tomando a ativação de spi0 e spi1 como exemplo, abra rk3588-armsom-spi1-m1-cs0-spidev da seguinte forma:

```
dtoverlay=/dtb/overlay/rk3588-armsom-spi0-m2-cs0-cs1-spidev.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-spi1-m1-cs0-spidev.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-uart2-m0.dtbo
```

Remova o `#` antes do dtoverlay, após a edição, salve o arquivo e saia do editor para reiniciar o sistema para que a configuração tenha efeito:

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- **P: Se a energia for desligada abruptamente, os arquivos poderão permanecer sem serem salvos ou o sistema de sobreposição poderá falhar ao inicializar?**
- **A:** Quando a energia é desligada abruptamente ou o sistema é desligado à força, existe o risco de os arquivos não serem sincronizados da memória (RAM) para os dispositivos de armazenamento (como discos rígidos ou SSDs). Isso acontece porque o sistema operacional normalmente armazena dados em cache na memória e os grava periodicamente no disco. Para evitar esse problema, é recomendável executar o comando “sync” antes de desligar para garantir que todos os dados sejam gravados no disco antes de desligar.

:::

- **Verifique se SPI está ativado**

Depois de ativar o plugin da árvore de dispositivos SPI, reinicie a placa e use o arquivo de dispositivo SPI para determinar se o driver SPI foi carregado com sucesso.

```bash
armsom@armsom-sige5:~$ ls /dev/spi*
/dev/spidev4.1
```
Os arquivos de dispositivo correspondentes a SPI_0 são spidev0.0 e spidev0.1. A diferença entre spidev0.0 e spidev0.1 está no sinal de seleção do chip. spidev0.0 usa CS0, spidev0.1 usa CS1 e o nó de spid1 é/dev/spidev1.0.

<span id="doc-section-3" className="armsom-section-anchor" />

## 7.3 Teste de loopback {#73-loopback-test}

De acordo com os parâmetros relevantes do ioctl, SPI programas de teste podem ser escritos. Para simplificar, este exemplo conduz apenas testes de loopback SPI. Durante o teste, simplesmente curto-circuite os pinos MISO e MOSI de SPI na placa (pinos 19 e 21 na placa) através dos jumpers para realizar o teste de loopback.

Desta forma, os dados enviados podem ser retornados, facilitando a verificação se a funcionalidade SPI está funcionando corretamente.

Código de teste:


<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

```c
#include <sys/ioctl.h>
#include <sys/types.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <unistd.h>
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <linux/spi/spidev.h>

#define SPI_DEV_PATH "/dev/spidev4.1"

/* SPI receive and send buffers */
unsigned char tx_buffer[100] = "hello the world ! ArmSoM is awesome!";
unsigned char rx_buffer[100];

int fd;                  					// SPI device file descriptor
static unsigned  mode = SPI_MODE_2;         // SPI mode
static uint8_t bits = 8;        			// Bits per word for data
static uint32_t speed = 10000000; 			// Transmission speed
static uint16_t delay = 0;          			// Delay between transmissions

// SPI transfer function
void transfer(int fd, uint8_t const *tx, uint8_t const *rx, size_t len)
{
  	int ret;
  	struct spi_ioc_transfer tr = {
      	.tx_buf = (unsigned long)tx,
      	.rx_buf = (unsigned long)rx,
      	.len = len,
      	.delay_usecs = delay,
      	.speed_hz = speed,
      	.bits_per_word = bits,
      	.tx_nbits = 1,
      	.rx_nbits = 1
  	};

  	// Perform SPI transfer
  	ret = ioctl(fd, SPI_IOC_MESSAGE(1), &tr);
  	if (ret < 1)
  	  	perror("SPI transfer failed");
}

// SPI initialization function
void spi_init(int fd)
{
  	int ret;

	// Set SPI mode
  	ret = ioctl(fd, SPI_IOC_WR_MODE32, &mode);
  	if (ret == -1)
  	  	perror("Can't set SPI mode");

	// Set bits per word
  	ret = ioctl(fd, SPI_IOC_WR_BITS_PER_WORD, &bits);
  	if (ret == -1)
    	perror("Can't set bits per word");

	// Set maximum speed
  	ret = ioctl(fd, SPI_IOC_WR_MAX_SPEED_HZ, &speed);
  	if (ret == -1)
    	perror("Can't set max speed");

	// Print configuration
   	printf("SPI Mode: 0x%x\n", mode);
    printf("Bits per word: %d\n", bits);
    printf("Max speed: %d Hz (%d KHz)\n", speed, speed / 1000);
}

int main(int argc, char *argv[])
{
	if (argc < 2) {
    	fprintf(stderr, "Usage: %s [device_path]\n", argv[0]);
    	return -1;
	}

	// Open SPI device
	fd = open(argv[1], O_RDWR); // Open the file and enable read/write
    if (fd < 0) {
        perror("Can't open SPI device");
        return -1;
    }

	// Initialize SPI configuration
	spi_init(fd);

	// Clear receive buffer
	memset(rx_buffer, 0, sizeof(rx_buffer));

	// Perform data transmission and reception
	transfer(fd, tx_buffer, rx_buffer, sizeof(tx_buffer));

	// Print the contents of send and receive buffers
	printf("TX Buffer: %s\n", tx_buffer);
	printf("RX Buffer: %s\n", rx_buffer);

	// Close the device
	close(fd);

	return 0;
}
```

</details>


### 7.3.1 Compilar e executar {#731-compile-and-run}

```
# Compile
armsom@armsom-sige5:~$ gcc spi_selftest.c -o spi_selftest

# Run
armsom@armsom-sige5:~$ sudo ./spi_selftest /dev/spidev4.1 // Shorted
SPI Mode: 0x2
Bits per word: 8
Max speed: 10000000 Hz (10000 KHz)
TX Buffer: hello the world ! ArmSoM is awesome!
RX Buffer: hello the world ! ArmSoM is awesome!

armsom@armsom-sige5:~$ sudo ./spi_selftest /dev/spidev4.1 // Not shorted
SPI Mode: 0x2
Bits per word: 8
Max speed: 10000000 Hz (10000 KHz)
TX Buffer: hello the world ! ArmSoM is awesome!
RX Buffer: ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒
```


<span id="doc-section-4" className="armsom-section-anchor" />

## 7.4 Problemas comuns {#74-common-issues}

### 7.4.1 SPI Sem sinal {#741-spi-no-signal}

Aqui estão algumas etapas para solucionar problemas de SPI sem sinal:

1. **Certifique-se de que o driver esteja em execução**: Antes de depurar, certifique-se de que o driver SPI esteja funcionando corretamente e que o sistema esteja configurado para lidar com operações SPI.
   
2. **Verifique a configuração do IOMUX**: Verifique se a configuração IOMUX para os quatro pinos SPI (MOSI, MISO, SCK, CS) está correta e alinhada com a configuração do seu hardware.

3. **Verifique a integridade do sinal**: Ao transmitir dados (TX), verifique se há uma forma de onda normal no pino TX. Além disso, verifique se o sinal de clock (CLK) está presente e se a linha Chip Select (CS) está baixa.

4. **Melhore a qualidade do sinal**: Se a frequência do clock for alta, pode ser necessário aumentar a potência do drive para melhorar a qualidade do sinal.

5. **Verifique se o DMA está ativado**: Se você quiser confirmar se o DMA está habilitado, procure mensagens específicas nos logs UART. A ausência das seguintes mensagens indica que o DMA está habilitado:

```
[ 0.457137] Failed to request TX DMA channel
[ 0.457237] Failed to request RX DMA channel
```

### 7.4.2 Configuração de atraso de amostragem do relógio {#742-clock-sampling-delay-configuration}

Para altas taxas de E/S SPI, o modo SPI padrão pode não ser capaz de corresponder ao atraso de saída do dispositivo externo. Isso pode resultar na falha do mestre SPI na captura de dados válidos. Nesses casos, é necessária a ativação da lógica SPI Read Sample Delay (rsd). Os principais recursos da lógica de controle rsd são:

- Os valores de atraso configuráveis são 0, 1, 2 e 3.
- A unidade de atraso é 1 SPI ciclo de clock (relógio operacional do controlador).

Por exemplo, se o relógio SPI (spi_clk) for 200MHz (com um período de ciclo 5ns), a configuração real do atraso em termos de valor efetivo seria:

- Para uma configuração 12ns rx-sample-delay, o valor de atraso válido mais próximo é 10ns (já que o sistema suporta 0ns, 5ns, 10ns e 15ns).

Assim, se você definir um atraso de 12ns, ele será arredondado para 10ns.

### 7.4.3 SPI Taxa de transferência e alta otimização de utilização da CPU {#743-spi-transfer-rate-and-high-cpu-utilization-optimization}

Quando a taxa de transferência SPI é baixa ou há alta carga de E/S, a utilização da CPU pode ser alta devido aos seguintes motivos:

- **Granularidade de transferência pequena**: Se o tamanho da transferência SPI for pequeno, mas muitas transferências forem necessárias, isso irá desencadear agendamentos e interrupções frequentes.
  - SPI agendamento de threads.
  - Agendamento de interrupção (se forem usadas transferências orientadas por interrupção).
  - Agendamento ocioso da CPU.

**Direções de otimização**:

1. **Ativar tempo de execução automático**: defina o atraso de suspensão automática do tempo de execução como 500ms (esse valor pode variar com base nos testes reais). Você pode modificar isso adicionando o `rockchip,autosuspend-delay-ms` atributo à árvore de dispositivos (DTS).

2. **Menor carga de CPU**: mude para transferências controladas por interrupção (IRQ) em vez de transferências diretas, o que pode fornecer uma vantagem de desempenho. Para uma transferência baseada em DMA, talvez seja necessário otimizar também os manipuladores de interrupção.

3. **Reduza a carga da CPU com DMA**: Se estiver usando DMA, ajuste o pipeline TX DMA para reduzir o tempo de espera nas funções de retorno de chamada DMA e garantir que a CPU gaste menos tempo esperando que o FIFO termine a transmissão.
