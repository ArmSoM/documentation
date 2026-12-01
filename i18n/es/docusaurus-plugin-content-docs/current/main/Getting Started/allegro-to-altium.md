---
description: "Importe archivos ArmSoM Allegro PCB a Altium Designer: requisitos previos de BRD, conversión de ALG, pasos de importación y comprobaciones."
keywords: [ArmSoM, Allegro, Altium Designer, PCB, BRD, ALG]
image: /img/armsom-social-card.png
sidebar_label: "Allegro a Altium"
sidebar_position: 19
slug: /getting-start/allegro-to-altium
---

# Importe archivos Allegro PCB a Altium Designer {#import-allegro-pcb-files-into-altium-designer}

ArmSoM proporciona diseños de hardware Allegro. Descargue el producto correspondiente y la revisión de PCB desde [Recursos de hardware](./1.cloud-disk.md). Trabajar en una copia; Conserve el original como referencia.

## Elija un flujo de trabajo {#choose-a-workflow}

| Archivos/herramientas disponibles | Flujo de trabajo |
| --- | --- |
| `.brd` + licencia Allegro/Extracta | Convierta localmente o en otra estación de trabajo Allegro |
| `.alg` + Altium | Importar el archivo ASCII directamente |
| `.brd` + Solo Altium | Obtener un `.alg` conversión primero |

La importación de PCB no recrea el esquema desde un PDF.

## Convertir cuando sea necesario {#convert-when-necessary}

En la estación de trabajo Allegro con licencia, coloque la placa y el Altium. `System/Allegro2Altium.bat` en una carpeta de trabajo. Antes de AD 26.1, incluya también la coincidencia `AllegroExportViews.txt` y `AllegroPackageExportViews.txt`. En el símbolo del sistema ejecute:

```bat
Allegro2Altium.bat "board.brd"
```

Copia el resultado `board.brd.alg` a la estación de trabajo Altium. comprobar `extract.log` sobre el fracaso. Extracta debe admitir la versión del archivo fuente; la documentación oficial del importador actualmente incluye soporte a través de Allegro 17.4. Ver [requisitos previos de conversión y solución de problemas](https://www.altium.com/documentation/knowledge-base/altium-designer/import-allegro-files-to-altium).

## Importar y revisar {#import-and-review}

1. Habilite el importador Allegro de Altium.
2. Seleccionar **Archivo → Asistente de importación → Archivos de diseño Allegro**.
3. Añadir `.alg`, o `.brd` cuando Allegro con licencia esté disponible localmente.
4. incluir `.DCFX` restricciones si se suministran; revisar el mapeo de capas y la ubicación de salida.
5. Terminar e inspeccionar lo generado. `.PcbDoc` y registro de traducción.

Compare el contorno de la placa, los orificios, las capas, los números de almohadillas y las conexiones críticas con el original. Antes de fabricar, revise las restricciones y ejecute comprobaciones de las reglas de diseño; abrir con éxito no es una validación de fabricación.

Ver [Guía de importación de Altium](https://www.altium.com/documentation/altium-designer/design-tools-interfacing/allegro-import). Este flujo de trabajo no ha sido probado en conversión en cada ArmSoM diseño; La compatibilidad depende de las versiones de archivos y herramientas.
