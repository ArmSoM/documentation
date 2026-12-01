---
description: "Documentação técnica oficial ArmSoM para introdução ao Watchdog. Encontre especificações de produtos, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Watchdog Introduction"]
image: /img/armsom-social-card.png
sidebar_label: "13. Uso de cão de guarda"
slug: /interface-usage/watchdog
sidebar_position: 13
---

# 13. Introdução ao cão de guarda {#13-watchdog-introduction}

**Cão de guarda** é um mecanismo de hardware ou software usado para monitorar o status operacional do sistema. Sua principal função é garantir que o sistema possa se recuperar ou reiniciar automaticamente em caso de falha, garantindo a estabilidade e confiabilidade do sistema. É especialmente importante em cenários como sistemas embarcados, servidores e dispositivos IoT que exigem operação contínua por um longo período.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">13.1 WPrincípio de funcionamento</a><a href="#doc-section-2">13.2 DTS &amp; Configuração Configuração</a><a href="#doc-section-3">13.3 Uso</a><a href="#doc-section-4">13.4 Configurações avançadas</a><a href="#doc-section-5">13.5 Watchdog Externo</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 13.1 WPrincípio de funcionamento {#131-working-principle}

O princípio de funcionamento de um Watchdog normalmente envolve o seguinte:

1. **Temporizador**: Quando o sistema é iniciado, o Watchdog ativa um cronômetro. Se o sistema não enviar um sinal de "chute" ao Watchdog dentro do tempo predefinido (ou seja, o sistema envia regularmente sinais para indicar operação normal), o Watchdog assume que o sistema falhou e executa a ação de recuperação predefinida, como reiniciar o sistema.

2. **Operação de chute**: Normalmente, o sistema enviará periodicamente (geralmente a cada poucos segundos ou minutos) um sinal ao Watchdog para indicar que o sistema está funcionando normalmente. Se o sistema falhar ou congelar e não conseguir enviar o sinal a tempo, o Watchdog irá acionar uma reinicialização para restaurar a operação do sistema.

<span id="doc-section-2" className="armsom-section-anchor" />

## 13.2 Configuração de DTS e configuração {#132-dts--config-configuration}

O nó DTS do Watchdog é definido no arquivo `kernel/arch/arm64/boot/dts/rockchip/rk3576.dtsi`, conforme mostrado abaixo:

```
wdt: watchdog@2ace0000 {
    compatible = "snps,dw-wdt";
    reg = <0x0 0x2ace0000 0x0 0x100>;
    clocks = <&cru TCLK_WDT0>, <&cru PCLK_WDT0>;
    clock-names = "tclk", "pclk";
    interrupts = <GIC_SPI 40 IRQ_TYPE_LEVEL_HIGH>;
    status = "disabled";
};
```

Os usuários precisam ativar o `wdt` nó no arquivo DTS, que normalmente é habilitado por padrão:

```
&wdt{
    status = "okay";
};
```

Certifique-se de que a seguinte configuração esteja habilitada:

```
CONFIG_WATCHDOG = y
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 13.3 Uso {#133-usage}

O dispositivo watchdog interno é denominado `/dev/watchdog`, e os usuários podem controlar o dispositivo através do `echo` comando.

```
# Write any character except uppercase 'V' to "kick" the watchdog
echo 12 > /dev/watchdog

# Write the uppercase 'V' character to allow the system to "kick" the watchdog automatically
echo V > /dev/watchdog
```

### 13.3.1 Tempo limite padrão do Watchdog {#1331-default-watchdog-timeout}

Por padrão, o sistema irá “chutar” automaticamente o watchdog. Se um caracter diferente do 'V' maiúsculo for escrito `/dev/watchdog`, o usuário deve "chutar" manualmente o watchdog. Se nenhum caracter for escrito em 44 segundos, o sistema será reiniciado.

**Cálculo:**

```
The default uses tclk 24M, wdt_torr is 0x3fffffff
0x3fffffff / 24000000 (clk) = 44 (sec)
wdt_torr ranges from 0x00000fff to 0x7fffffff with 16 levels.
```

### 13.3.2 Usando um Shell Script para expulsar o Watchdog {#1332-using-a-shell-script-to-kick-the-watchdog}

O script de shell a seguir "chuta" o watchdog a cada 30 segundos.

```
#!/bin/bash

# Watchdog device file path
WATCHDOG_DEVICE="/dev/watchdog"

# "Kick" the watchdog every 30 seconds
while true; do
  # Write to the watchdog device
  echo "1" > $WATCHDOG_DEVICE
  
  # Wait for 30 seconds
  sleep 30
done
```

### 13.3.3 Usando um programa C para chutar o cão de guarda {#1333-using-a-c-program-to-kick-the-watchdog}

O programa C a seguir "chuta" o watchdog a cada 30 segundos.


<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

```
#include <stdio.h>
#include <unistd.h>
#include <fcntl.h>
#include <sys/ioctl.h>
#include <linux/watchdog.h>

int main() {
    int wd;
    
    // Open the watchdog device
    wd = open("/dev/watchdog", O_WRONLY);
    if (wd == -1) {
        perror("Unable to open watchdog device");
        return 1;
    }

    // Set an infinite loop to "kick" the watchdog every 30 seconds
    while (1) {
        // Write to the watchdog device
        if (write(wd, "1", 1) == -1) {
            perror("Unable to write to watchdog device");
            close(wd);
            return 1;
        }

        // Wait for 30 seconds before "kicking" the watchdog again
        sleep(30);
    }

    // Close the device
    close(wd);

    return 0;
}
```

</details>


<span id="doc-section-4" className="armsom-section-anchor" />

## 13.4 Configurações avançadas {#134-advanced-settings}

`DW_WDT_DEFAULT_SECONDS` é usado para definir o valor de tempo limite padrão para o Watchdog. Por padrão, se o sistema não "chutar" o watchdog dentro desse período, o Watchdog acionará uma redefinição. A modificação deste valor altera o período de tempo limite que aciona o Watchdog.

### 13.4.1 Exemplo de modificação de código {#1341-example-code-modification}

Se quiser definir o tempo limite padrão para 1 segundos, você pode modificá-lo da seguinte forma:

```c
#define DW_WDT_DEFAULT_SECONDS 1  // Set default timeout to 1 second
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 13.5 Watchdog Externo {#135-external-watchdog}

Watchdogs de hardware externo geralmente interagem com o sistema host por meio de arquivos de dispositivos. Em um sistema Linux, se o dispositivo suportar um watchdog de hardware externo, ele normalmente gerará um arquivo de dispositivo chamado `wdt_XXX` no `/dev/` diretório, onde `XXX` representa o nome ou identificador do hardware específico.

Você pode verificar se os arquivos do dispositivo watchdog de hardware externo existem usando o seguinte comando:

```
ls /dev/wdt_*
```

Se o dispositivo existir, indica que o sistema suporta o watchdog de hardware externo.
