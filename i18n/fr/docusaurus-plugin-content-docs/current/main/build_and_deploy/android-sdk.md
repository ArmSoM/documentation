---
title: "Manuel d’utilisation de android-sdk"
description: "Obtenez le SDK ArmSoM RK3576 Android 14 SDK de GitHub Releases, extrait les archives fractionnées, configure le tableau et construit un firmware."
keywords: [ArmSoM, Rockchip, RK3576, Android 14, Android SDK, CM5IO, Sige5]
image: /img/armsom-social-card.png
sidebar_label: "Manuel d’utilisation de android-sdk"
slug: /advanced-manual/sdk-build
sidebar_position: 2
---

# Manuel d’utilisation de android-sdk {#2-android-sdk-usage}

ArmSoM fournit des SDK pour Linux et Android pour tous ses produits. Ces SDK sont habituellement hébergés sur GitHub. Ce guide prend ArmSoM-CM5-IO comme exemple pour montrer comment obtenir et compiler le firmware SDK. Voir [SDK dépôt README](https://github.com/ArmSoM/rk3576-andriod-sdk/blob/main/README.md)- Oui. Le SDK est libéré sous forme de paquets compressés par division via GitHub Releases, et toutes les commandes suivantes sont exécutées sur un serveur de développement Linux.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 Télécharger le SDK</a><a href="#doc-section-2">2.2 Extraire le SDK</a><a href="#doc-section-3">2.3 Configurer le tableau cible</a><a href="#doc-section-4">2.4 Construisez le SDK</a><a href="#doc-section-5">Dépannage de 2.5</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 Télécharger le SDK {#21-download-the-sdk}

Ouvrir la [rk3576_Android14RKR6 version](https://github.com/ArmSoM/rk3576-andriod-sdk/releases/tag/rk3576_Android14RKR6) et élargir **Actifs**- Oui. Télécharger toutes les pièces SDK 56, à partir `rk3576_Android14RKR6.tar.bz2.aa` par `rk3576_Android14RKR6.tar.bz2.cd`, dans le même répertoire. Gardez les noms de fichiers originaux.

:::tip

Téléchargez les archives fractionnées. Le automatiquement généré **Code source (zip)** et **Code source (tar.gz)** les archives ne remplacent pas le SDK.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 2.2 Extraire le SDK {#22-extract-the-sdk}

Dans le répertoire contenant toutes les pièces téléchargées, concaténez et extraitz-les:

```bash
cat rk3576_Android14RKR6.tar.bz2.* | tar xj
```

Utiliser `.*` pour inclure le `.a*`, `.b*`, et `.c*` pièces détachées. Utilisation seulement `.a*` omettre les pièces plus tard et faire échouer l'extraction.

Saisissez la racine SDK extraite. Le README utilise le nom de répertoire suivant; le remplacer si le répertoire extrait a un nom différent:

```bash
cd rk3576_android14
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 Configurer le tableau cible {#23-configure-the-target-board}

Le SDK contient le code commun RK3576. Sélectionnez la cible correspondante du tableau pendant la configuration de construction.

Le README décrit également l'application des correctifs CM5IO. Si votre version SDK nécessite un jeu de patchs CM5IO séparé, obtenir des patchs correspondants et les appliquer à partir de la racine SDK:

```bash
git am /path/to/your/patches/*.patch
```

Remplacer `/path/to/your/patches/` avec le répertoire correctif réel. La version liée ci-dessus ne contient actuellement que des pièces d'archive SDK, sans pièces jointes de patch séparées. Si vous avez besoin de ces correctifs, contactez ArmSoM par l'intermédiaire de [Forum SDK](https://forum.armsom.org/tag/sdk).

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 Construisez le SDK {#24-build-the-sdk}

Depuis la racine SDK, initialisez l'environnement de construction et ouvrez le menu de sélection de la cible :

```bash
source build/envsetup.sh
lunch
```

Pour CM5IO, sélectionnez sa **userdebug** cible. Pour une autre carte, sélectionnez la cible correspondante. Ensuite lancez la commande build fournie dans le README:

```bash
./build.sh -AUKup
```

<span id="doc-section-5" className="armsom-section-anchor" />

## Dépannage de 2.5 {#25-troubleshooting}

- Si l'extraction échoue, vérifiez que toutes les pièces 56 de la même version ont été téléchargées et que la commande inclut chaque partie.
- Si l'application des correctifs échoue, vérifiez que les correctifs correspondent à la version et au tableau SDK.
- Si la compilation échoue, conservez la sortie d'erreur et sélectionnez `lunch` cible, puis rechercher des problèmes connus ou demander de l'aide sur le [Forum SDK](https://forum.armsom.org/tag/sdk).

Pour les mises à jour des versions et des instructions de SDK, voir le [README du dépôt](https://github.com/ArmSoM/rk3576-andriod-sdk/blob/main/README.md) et [Publication de la page](https://github.com/ArmSoM/rk3576-andriod-sdk/releases).
