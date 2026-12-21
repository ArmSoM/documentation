---
title: "Construir e implantar"
description: "Crie imagens Linux e Android com os SDKs ArmSoM, faça backup de sistemas e implante aplicativos. Selecione um guia para o sistema e o fluxo de trabalho de implantação que você precisa."
image: /img/armsom-social-card.png
slug: /build-system-image
toc_max_heading_level: 2
directory:
  armsom-sdk: {label: "Manual do usuário do armsom-sdk", summary: "Configure a placa e compile a imagem com o SDK da ArmSoM."}
  android-sdk: {label: "Manual do usuário do android-sdk", summary: "Compile o firmware Android 14 para RK3576."}
  backup: {label: "Fazer backup", summary: "Salve o Debian como imagem de recuperação."}
  Deploy_application: {label: "Implantar aplicativos", summary: "Configure a inicialização automática ou crie um pacote deb."}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# Construir e implantar {#build-and-deploy}

Compile uma imagem, faça backup do sistema atual ou implante um aplicativo.

## SDKs e compilação de imagens {#1-sdks-and-image-builds}

<CategoryDocCards section="build-system-image" group="sdk" />

## Backup e implantação {#2-backup-and-application-deployment}

<CategoryDocCards section="build-system-image" group="deployment" />
