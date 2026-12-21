---
title: "Manual de usuario de android-sdk"
description: "Obtenga el ArmSoM RK3576 Android 14 SDK de las versiones de GitHub, extraiga los archivos divididos, configure la placa y cree el firmware."
keywords: [ArmSoM, Rockchip, RK3576, Android 14, Android SDK, CM5IO, Sige5]
image: /img/armsom-social-card.png
sidebar_label: "Manual de usuario de android-sdk"
slug: /advanced-manual/sdk-build
sidebar_position: 2
---

# Manual de usuario de android-sdk {#2-android-sdk-usage}

ArmSoM proporciona SDK para Linux y Android para todos sus productos. Estos SDK suelen estar alojados en GitHub. Esta guía toma ArmSoM-CM5-IO como ejemplo para mostrar cómo obtener y compilar el firmware del SDK. Consulte el [README del repositorio de SDK](https://github.com/ArmSoM/rk3576-andriod-sdk/blob/main/README.md). El SDK se lanza como paquetes comprimidos divididos a través de versiones de GitHub y todos los comandos siguientes se ejecutan en un host de desarrollo Linux.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 Descarga el SDK</a><a href="#doc-section-2">2.2 Extraer el SDK</a><a href="#doc-section-3">2.3 Configurar el tablero de destino</a><a href="#doc-section-4">2.4 Construya el SDK</a><a href="#doc-section-5">2.5 Solución de problemas</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 Descarga el SDK {#21-download-the-sdk}

Abre el [rk3576_Android14RKR6 liberación](https://github.com/ArmSoM/rk3576-andriod-sdk/releases/tag/rk3576_Android14RKR6) y expandir **Activos**. Descargue todas las piezas del 56 SDK, desde `rk3576_Android14RKR6.tar.bz2.aa` a través de `rk3576_Android14RKR6.tar.bz2.cd`, en el mismo directorio. Mantenga los nombres de archivos originales.

:::tip

Descargue los recursos del archivo dividido. El generado automáticamente **Código fuente (zip)** y **Código fuente (tar.gz)** Los archivos no reemplazan el SDK.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 2.2 Extraer el SDK {#22-extract-the-sdk}

En el directorio que contiene todas las partes descargadas, concatenelas y extráigalas:

```bash
cat rk3576_Android14RKR6.tar.bz2.* | tar xj
```

uso `.*` para incluir el `.a*`, `.b*`, y `.c*` partes. Usando solo `.a*` omitiría partes posteriores y provocaría que fallara la extracción.

Ingrese la raíz del SDK extraída. El README utiliza el siguiente nombre de directorio; reemplácelo si el directorio extraído real tiene un nombre diferente:

```bash
cd rk3576_android14
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 Configurar el tablero de destino {#23-configure-the-target-board}

El SDK contiene código RK3576 común. Seleccione el objetivo de la placa coincidente durante la configuración de compilación.

El README también describe la aplicación de parches CM5IO. Si su versión de SDK requiere un conjunto de parches CM5IO independiente, obtenga parches coincidentes y aplíquelos desde la raíz del SDK:

```bash
git am /path/to/your/patches/*.patch
```

Reemplazar `/path/to/your/patches/` con el directorio de parches real. La versión vinculada anteriormente contiene actualmente solo partes del archivo SDK, sin archivos adjuntos de parches separados. Si necesita estos parches, comuníquese con ArmSoM a través del [Foro del SDK](https://forum.armsom.org/tag/sdk).

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 Construya el SDK {#24-build-the-sdk}

Desde la raíz del SDK, inicialice el entorno de compilación y abra el menú de selección de destino:

```bash
source build/envsetup.sh
lunch
```

Para CM5IO, seleccione su **depuración de usuario** objetivo. Para otro tablero, seleccione el objetivo correspondiente. Luego ejecute el comando de compilación proporcionado en el archivo README:

```bash
./build.sh -AUKup
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.5 Solución de problemas {#25-troubleshooting}

- Si la extracción falla, verifique que todas las 56 partes de la misma versión se hayan descargado por completo y que el comando incluya todas las partes.
- Si falla la aplicación de parches, verifique que los parches coincidan con la versión y la placa del SDK.
- Si la compilación falla, mantenga la salida de error y seleccione `lunch` objetivo, luego busque problemas conocidos o solicite ayuda en el [Foro del SDK](https://forum.armsom.org/tag/sdk).

Para obtener instrucciones y versiones actualizadas del SDK, consulte la [repositorio README](https://github.com/ArmSoM/rk3576-andriod-sdk/blob/main/README.md) y [Página de lanzamientos](https://github.com/ArmSoM/rk3576-andriod-sdk/releases).
