---
description: "Importe arquivos ArmSoM Allegro PCB para Altium Designer: pré-requisitos BRD, conversão ALG, etapas de importação e verificações."
keywords: [ArmSoM, Allegro, Altium Designer, PCB, BRD, ALG]
image: /img/armsom-social-card.png
sidebar_label: "Allegro para Altium"
sidebar_position: 19
slug: /getting-start/allegro-to-altium
---

# Importe arquivos Allegro PCB para Altium Designer {#import-allegro-pcb-files-into-altium-designer}

ArmSoM fornece designs de hardware Allegro. Baixe o produto correspondente e a revisão do PCB em [Recursos de hardware](./1.cloud-disk.md). Trabalhe em uma cópia; guarde o original como referência.

## Escolha um fluxo de trabalho {#choose-a-workflow}

| Arquivos/ferramentas disponíveis | Fluxo de trabalho |
| --- | --- |
| `.brd` + Allegro/Extracta licenciado | Converta localmente ou em outra estação de trabalho Allegro |
| `.alg` + Altium | Importe o arquivo ASCII diretamente |
| `.brd` + Somente Altium | Obtenha um `.alg` conversão primeiro |

A importação de PCB não recria o esquema de um PDF.

## Converta quando necessário {#convert-when-necessary}

Na estação de trabalho Allegro licenciada, coloque a placa e o Altium `System/Allegro2Altium.bat` em uma pasta de trabalho. Antes de AD 26.1, inclua também a correspondência `AllegroExportViews.txt` e `AllegroPackageExportViews.txt`. No prompt de comando, execute:

```bat
Allegro2Altium.bat "board.brd"
```

Copie o resultado `board.brd.alg` para a estação de trabalho Altium. Verifique `extract.log` em caso de falha. Extracta deve suportar a versão do arquivo de origem; a documentação oficial do importador lista atualmente o suporte através do Allegro 17.4. Veja [pré-requisitos de conversão e solução de problemas](https://www.altium.com/documentation/knowledge-base/altium-designer/import-allegro-files-to-altium).

## Importar e revisar {#import-and-review}

1. Habilite o importador Allegro da Altium.
2. Selecione **Arquivo → Assistente de Importação → Arquivos Allegro Design**.
3. Adicionar `.alg`, ou `.brd` quando o Allegro licenciado estiver disponível localmente.
4. Incluir `.DCFX` restrições se fornecidas; revise o mapeamento da camada e a localização da saída.
5. Conclua e inspecione o gerado `.PcbDoc` e registro de tradução.

Compare o contorno da placa, os furos, as camadas, os números dos blocos e as conexões críticas com o original. Antes da fabricação, revise as restrições e execute verificações de regras de projeto; abrir com sucesso não é validação de fabricação.

Veja [Guia de importação da Altium](https://www.altium.com/documentation/altium-designer/design-tools-interfacing/allegro-import). Este fluxo de trabalho não foi testado para conversão em todos os designs ArmSoM; a compatibilidade depende das versões dos arquivos e das ferramentas.
