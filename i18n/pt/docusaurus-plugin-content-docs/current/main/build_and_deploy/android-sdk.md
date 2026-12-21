---
title: "Manual do usuário do android-sdk"
description: "Obtenha o ArmSoM RK3576 Android 14 SDK das versões do GitHub, extraia os arquivos divididos, configure a placa e crie o firmware."
keywords: [ArmSoM, Rockchip, RK3576, Android 14, Android SDK, CM5IO, Sige5]
image: /img/armsom-social-card.png
sidebar_label: "Manual do usuário do android-sdk"
slug: /advanced-manual/sdk-build
sidebar_position: 2
---

# Manual do usuário do android-sdk {#2-android-sdk-usage}

ArmSoM fornece SDKs para Linux e Android para todos os seus produtos. Esses SDKs geralmente são hospedados no GitHub. Este guia usa ArmSoM-CM5-IO como exemplo para mostrar como obter e compilar o firmware do SDK. Consulte o [LEIA-ME do repositório SDK](https://github.com/ArmSoM/rk3576-andriod-sdk/blob/main/README.md). O SDK é lançado como pacotes compactados divididos por meio de versões do GitHub, e todos os comandos a seguir são executados em um host de desenvolvimento Linux.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 Baixe o SDK</a><a href="#doc-section-2">2.2 Extraia o SDK</a><a href="#doc-section-3">2.3 Configure o quadro de destino</a><a href="#doc-section-4">2.4 Construa o SDK</a><a href="#doc-section-5">2.5 Solução de problemas</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 Baixe o SDK {#21-download-the-sdk}

Abra o [rk3576_Android14RKR6 liberação](https://github.com/ArmSoM/rk3576-andriod-sdk/releases/tag/rk3576_Android14RKR6) e expandir **Ativos**. Baixe todas as partes do SDK 56, em `rk3576_Android14RKR6.tar.bz2.aa` através `rk3576_Android14RKR6.tar.bz2.cd`, no mesmo diretório. Mantenha os nomes dos arquivos originais.

:::tip

Baixe os ativos de arquivo dividido. O gerado automaticamente **Código fonte (zip)** e **Código fonte (tar.gz)** arquivos não substituem o SDK.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 2.2 Extraia o SDK {#22-extract-the-sdk}

No diretório que contém todas as partes baixadas, concatene-as e extraia-as:

```bash
cat rk3576_Android14RKR6.tar.bz2.* | tar xj
```

Usar `.*` para incluir o `.a*`, `.b*`e `.c*` peças. Usando apenas `.a*` omitiria partes posteriores e causaria falha na extração.

Insira a raiz do SDK extraída. O README usa o seguinte nome de diretório; substitua-o se o diretório extraído tiver um nome diferente:

```bash
cd rk3576_android14
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 Configure o quadro de destino {#23-configure-the-target-board}

O SDK contém código RK3576 comum. Selecione o destino da placa correspondente durante a configuração da compilação.

O README também descreve a aplicação de patches CM5IO. Se a sua versão do SDK exigir um conjunto de patches CM5IO separado, obtenha os patches correspondentes e aplique-os na raiz do SDK:

```bash
git am /path/to/your/patches/*.patch
```

Substituir `/path/to/your/patches/` com o diretório de patch real. A versão vinculada acima contém atualmente apenas partes de arquivo SDK, sem anexos de patch separados. Se você precisar desses patches, entre em contato com ArmSoM através do [Fórum SDK](https://forum.armsom.org/tag/sdk).

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 Construa o SDK {#24-build-the-sdk}

Na raiz do SDK, inicialize o ambiente de compilação e abra o menu de seleção de destino:

```bash
source build/envsetup.sh
lunch
```

Para CM5IO, selecione seu **depuração do usuário** alvo. Para outro tabuleiro, selecione o alvo correspondente. Em seguida, execute o comando build fornecido no README:

```bash
./build.sh -AUKup
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.5 Solução de problemas {#25-troubleshooting}

- Se a extração falhar, verifique se todas as partes 56 da mesma versão foram totalmente baixadas e se o comando inclui todas as partes.
- Se a aplicação de patches falhar, verifique se os patches correspondem à versão e à placa do SDK.
- Se a compilação falhar, mantenha a saída de erro e selecione `lunch` alvo e, em seguida, pesquise problemas conhecidos ou peça ajuda no [Fórum SDK](https://forum.armsom.org/tag/sdk).

Para versões e instruções atualizadas do SDK, consulte o [repositório LEIA-ME](https://github.com/ArmSoM/rk3576-andriod-sdk/blob/main/README.md) e [Página de lançamentos](https://github.com/ArmSoM/rk3576-andriod-sdk/releases).
