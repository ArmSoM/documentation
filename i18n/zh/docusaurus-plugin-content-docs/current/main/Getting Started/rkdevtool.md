---
description: "在 Windows 上烧录完整固件或更新单个分区"
keywords: [ArmSoM, Rockchip, RKDevTool, Maskrom, Loader, eMMC, update.img, 分区烧录]
image: /img/armsom-social-card.png
sidebar_label: "RKDevTool 使用手册"
sidebar_position: 18.5
slug: /getting-start/rkdevtool
---

# RKDevTool 使用手册

RKDevTool 是瑞芯微的 Windows 烧录工具。本手册介绍 12 项常用操作，按需选择即可。**第一次安装系统**，如果下载的是板卡配套的 `update.img`，请先[连接开发板](#connect)，再按 [1.6 升级固件](#upgrade)操作，无需逐项执行。

<nav className="armsom-doc-shortcuts" aria-label="常用操作"><a href="#import-config">创建烧录配置</a><a href="#load-boot">下载 Boot</a><a href="#write-loader">烧写 Loader</a><a href="#partition">烧录分区镜像</a><a href="#upgrade">升级固件</a><a href="#troubleshooting">常见问题</a></nav>

## 连接开发板 {#connect}

1. 在 [ArmSoM 资源下载页](./1.cloud-disk.md)找到对应板型，下载 RKDevTool、RK 驱动助手（DriverAssistant）和系统镜像，分别解压。
2. 首次使用时，运行驱动助手中的 `DriverInstall.exe`，点击 **驱动安装**。安装完成后，打开 `RKDevTool.exe`。
3. 断开开发板电源。对照 [Sige 系列使用手册](./sige-family-started.md)、[AIM 系列使用手册](./aim-family-started.md)或对应板型说明，找到 **USB OTG** 接口和烧录按键。
4. 按板型说明连接电脑并进入烧录模式。以使用独立电源的板卡为例，用 USB 数据线将 OTG 口直连电脑，按住 **Recovery** 或 **Maskrom** 键再上电。看到窗口底部的设备提示后松开按键。

| 窗口底部的提示 | 下一步 |
| --- | --- |
| 发现一个 LOADER 设备 | 可直接[烧录分区镜像](#partition)或[升级固件](#upgrade) |
| 发现一个 MASKROM 设备 | 可直接[升级固件](#upgrade)。单独写分区、擦除或切换存储前，先[下载 Boot](#load-boot) |
| 发现多个设备 | 先在[右下角的设备列表](#devices)中选中目标板 |
| 没有发现设备 | [检查驱动、接线和上电顺序](#troubleshooting) |

:::caution 烧录前先备份
写入或擦除会覆盖目标介质上的数据。请先备份重要文件，核对板型、硬件版本和存储介质。写入和校验期间不要断电或拔出 USB 线。截图中的地址、文件路径和芯片标识仅供识别界面。
:::

## 1. 常用功能 {#advanced}

### 1.1 创建烧录配置 {#import-config}

烧录配置把分区、镜像文件和目标存储对应起来。第一次配置时，使用与板上系统分区布局一致的 `parameter.txt`。已有配套的 `.cfg` 文件时，可直接导入复用。

**根据分区表创建配置**

1. 打开 **下载镜像** 页，在左侧表格内单击鼠标右键，选择 **导入配置**。
2. 将 **文件类型** 改为 `ParameterFile (*.txt)`，选中配套的 `parameter.txt`，点击 **打开**。
3. 工具会按分区表自动生成下载项。核对 **名字** 和 **地址** 两列。选中不需要的下载项，右键选择 **删除项**。此操作只移除表格中的配置行。
4. 点击每个待写入分区最右侧的 **…**，选择对应的镜像文件。例如，给 **Boot** 行选择 `boot.img`。
5. 如果有多种存储介质，在 **存储** 列为每行选择目标介质。板上只有一种存储时可跳过此步。

<figure className="armsom-doc-figure">

![下载镜像页的右键菜单，箭头指向导入配置](/img/getting-started/rkdevtool/import-config.png)

<figcaption>在表格内右键打开菜单。导入配置和导出配置都在菜单底部。</figcaption>
</figure>

<figure className="armsom-doc-figure">

![打开文件窗口的文件类型下拉框，箭头指向 ParameterFile](/img/getting-started/rkdevtool/parameter-file.png)

<figcaption>找不到 parameter.txt 时，先检查文件类型是否仍选着 ConfigFile。</figcaption>
</figure>

**保存、复用和自动加载**

1. 核对各行的文件路径和目标介质，右键选择 **导出配置**，保存为 `ConfigFile (*.cfg)`，例如 `board.cfg`。
2. 下次使用时，右键选择 **导入配置**，文件类型选 `ConfigFile (*.cfg)`，打开保存的配置。
3. 如需启动时自动加载，将 `board.cfg` 放在工具目录下。关闭 RKDevTool，在同一目录的 `config.ini` 中找到 `[System]` 下的 `DEFAULT_IMAGE_CONFIG`，把这一行改为 `DEFAULT_IMAGE_CONFIG=board.cfg`。
4. 重新打开工具，确认表格已载入预期配置。镜像移动过位置时，重新选择文件，再核对勾选项。

### 1.2 下载 Boot {#load-boot}

在 MASKROM 模式下，板卡需要先在内存中运行升级代码，才能单独写分区、擦除或切换存储。这里的 Boot 指升级代码，**只加载到内存，不写入存储**。请使用与板型和内存配置匹配的 Loader 文件。

1. 打开 **下载镜像** 页，取消所有行的勾选。
2. 双击第一行 **名字** 列中的 `Loader`，在下拉列表中选择 `LoaderToDDR`。
3. 点击该行最右侧的 **…**，选择配套的 Loader 文件，例如 `MiniLoaderAll.bin`。
4. 只勾选 `LoaderToDDR` 这一行，点击 **执行**。看到右侧日志提示下载 Boot 成功后，取消该行勾选，再继续目标操作。

<figure className="armsom-doc-figure">

![第一行名称设为 LoaderToDDR，只有这一行打勾，箭头指向执行](/img/getting-started/rkdevtool/loader-to-ddr.png)

<figcaption>点击执行前看清第一行的名字，应为 LoaderToDDR。断电后需要重新加载。</figcaption>
</figure>

如果提示下载 Boot 失败，检查 Loader 与主控、DDR 的匹配情况和 USB 连接。重新启动开发板，进入 MASKROM 后再试。

### 1.3 烧写 Loader {#write-loader}

只有需要更新设备上的引导程序时才执行本节。MASKROM 和 LOADER 模式都支持这项操作。工具会生成 IDBlock 并写入设备存储，选错文件可能导致系统无法启动。

1. 检查窗口底部的设备状态，确认选中目标板。
2. 打开 **下载镜像** 页，双击第一行的 **名字**，在下拉列表中选择 `Loader`。如果上一步用过 `LoaderToDDR`，此处要改回 `Loader`。
3. 点击该行右侧的 **…**，选择板型配套的 Loader 文件。取消其他行的勾选，只勾选 **Loader**。
4. 点击 **执行**，等待右侧日志确认 IDBlock 写入成功。操作结束后，取消 **Loader** 行的勾选。

<figure className="armsom-doc-figure">

![第一行选中 Loader，红圈标出 Loader 名称，箭头指向执行](/img/getting-started/rkdevtool/write-loader.png)

<figcaption>同样是第一行，选择 Loader 会写入设备存储。只需临时加载时，使用 1.2 的 LoaderToDDR。</figcaption>
</figure>

### 1.4 烧录分区镜像 {#partition}

当分区布局没有变化，只需要更新一个或几个分区时，使用 **下载镜像** 页。分区的起始地址和大小以配套的 `parameter` 文件为准。

1. 按 [1.1 创建烧录配置](#import-config)导入配套分区表。已加载正确分区表时可跳过。若处于 MASKROM 模式，先完成 [1.2 下载 Boot](#load-boot)。
2. 在目标分区行点击 **…** 选择镜像。更新 U-Boot 时，在 **Uboot** 行选择 `uboot.img`。更新启动分区时，在 **Boot** 行选择 `boot.img`。
3. 确认文件大小不超过目标分区容量。多存储板卡还需在 **存储** 列选择写入介质。
4. 只勾选要更新的分区，保持 **强制按地址写** 未勾选，点击 **执行**。
5. 等日志提示写入成功后重启，验证更新结果。例如，更新 U-Boot 后可在调试串口的启动日志中核对 U-Boot 版本。

<figure className="armsom-doc-figure">

![表格中只有 Uboot 行已勾选，箭头指向执行](/img/getting-started/rkdevtool/partition.png)

<figcaption>图中绿色高亮在 Loader 行，实际勾选的是 Uboot。请以左侧复选框为准。</figcaption>
</figure>

### 1.5 设备切换 {#switch}

**从 ADB、MSC、MTP 或 UVC 切换到 Rockusb**

1. 通过 USB 连接支持模式切换的设备，确认窗口底部显示当前设备类型。
2. 打开 **下载镜像** 页，点击表格下方的 **切换**。
3. 等待设备重新连接。底部显示 **LOADER** 或 **MASKROM** 即已进入 Rockusb 烧录模式。若设备不支持软件切换，按[板卡按键和上电顺序](#connect)进入烧录模式。

<figure className="armsom-doc-figure">

![工具底部显示发现一个 ADB 设备，箭头指向切换按钮](/img/getting-started/rkdevtool/switch-rockusb.png)

<figcaption>以 ADB 设备为例，点击切换后，等待底部状态变化。</figcaption>
</figure>

**从 LOADER 切换到 MASKROM**

1. 确认底部显示 **发现一个 LOADER 设备**，打开 **高级功能** 页。
2. 点击 **进入Maskrom**，等待底部状态变为 **发现一个 MASKROM 设备**。
3. 如果接下来要擦除或切换存储，先[下载 Boot 到内存](#load-boot)。

<figure className="armsom-doc-figure">

![高级功能页的进入 Maskrom 按钮，底部显示切换前的 LOADER 状态](/img/getting-started/rkdevtool/enter-maskrom.png)

<figcaption>这里的进入Maskrom按钮用于从 LOADER 模式切换到 MASKROM 模式。</figcaption>
</figure>

### 1.6 升级固件 {#upgrade}

本节以将完整的瑞芯微固件包 `update.img` 写入 eMMC 为例。正常升级无需手动下载 Boot 或预先擦除存储。原始磁盘镜像和单个分区镜像也可能以 `.img` 结尾，请先核对下载说明。原始磁盘镜像的写入方法见[系统镜像烧录](./2.flash-img.md)。

1. 打开 **升级固件** 页，点击 **固件**，选择解压后的 `update.img`。
2. 等待工具读取固件信息，核对文件路径、芯片信息和目标板型。若提示固件加载失败，请先[排查文件和打包格式](#troubleshooting)。
3. 按[连接开发板](#connect)中的方法，让设备进入 MASKROM 或 LOADER 模式。已连接时只需核对底部的设备状态。
4. 点击 **升级**。右侧日志会依次显示下载 Boot、检查芯片和写入固件等进度。保持供电和 USB 连接，等待日志显示 **下载固件成功**。

<figure className="armsom-doc-figure">

![升级固件页已载入 update.img，设备处于 LOADER 模式，箭头指向升级按钮](/img/getting-started/rkdevtool/upgrade.png)

<figcaption>确认固件路径和芯片信息后，点击升级。相邻的切换按钮用于切换设备模式。</figcaption>
</figure>

开发板自动重启时，工具可能重新显示“没有发现设备”。如果使用了启动拨码开关，按板型说明在断电后恢复正常启动设置。参考[启动系统与系统登录](./4.board-startup.md)，通过显示器或调试串口确认新系统可以登录。

### 1.7 按地址烧写文件 {#write-address}

只有板型说明明确给出了目标介质、起始地址和写入范围时，才使用此方式。按分区名称更新镜像时，请使用 [1.4 烧录分区镜像](#partition)。

1. 在 **下载镜像** 页取消所有行的勾选，勾选表格下方的 **强制按地址写**。
2. 点击目标行右侧的 **…**，选择待写入的文件。有多种存储时，指定目标介质。
3. 在该行的 **地址** 列填写板型说明给出的起始地址。核对地址单位、文件大小和写入范围，避免覆盖其他分区。
4. 仅勾选待写入文件所在行，点击 **执行**，等待日志确认写入成功。
5. 完成后取消 **强制按地址写** 和该行的勾选，避免下次误用。

<figure className="armsom-doc-figure">

![下载镜像页勾选强制按地址写，示例文件所在行已勾选](/img/getting-started/rkdevtool/write-address.png)

<figcaption>箭头标出了强制按地址写选项。不同板卡的分区布局可能不同，请勿套用图中数值。</figcaption>
</figure>

### 1.8 设备擦除 {#erase}

:::danger 先确认设备、存储介质和擦除范围
擦除会清除数据。操作前请备份目标介质，并确认选中了正确的开发板。**擦除扇区** 和 **擦除所有** 是两种独立操作，只选择需要的一种。
:::

1. 让目标板进入 [MASKROM 模式](#switch)，确认窗口底部显示 **MASKROM**。
2. 按 [1.2 下载 Boot](#load-boot)加载配套的升级代码，确认下载成功后打开 **高级功能** 页。
3. 板上有多种存储时，按 [1.10 多存储操作](#storage)读取并确认当前介质，再选择下面的擦除方式。

**擦除指定扇区（仅支持 eMMC）**

1. 在 **起始扇区** 中填写要擦除的第一个扇区号。
2. 在 **扇区数** 中填写连续擦除的扇区数量。工具会从起始扇区开始计数，最后一个扇区号为 `起始扇区 + 扇区数 - 1`。
3. 核对范围后点击 **擦除扇区**，等待右侧日志显示擦除成功。

**擦除整个介质（支持 eMMC、NOR、NAND）**

1. 再次核对当前存储，确认要清空该介质上的全部数据。
2. 点击 **擦除所有**，等待日志显示擦除成功。若擦除的是启动介质，需要重新写入可启动的固件才能从该介质启动。

<figure className="armsom-doc-figure">

![高级功能页的擦除扇区和擦除所有按钮，以及起始扇区和扇区数输入框](/img/getting-started/rkdevtool/erase.png)

<figcaption>图中仅示意按钮位置。底部显示的是 LOADER，实际擦除前请先进入 MASKROM 并成功下载 Boot。</figcaption>
</figure>

### 1.9 读取固件打包时使用的芯片标识 {#chip-flag}

自行打包固件或遇到芯片标识不匹配时，可以从目标板读取打包需要的标识。

1. 连接目标板，确认已识别到烧录设备，打开 **高级功能** 页。
2. 点击 **读取Chip信息**，等待右侧日志显示读取成功。
3. 在日志中找到 `Image Chip Flag`，记录这一行的值。打包时使用该值，注意与上方的 `Chip Tag` 区分。
4. 如果原固件的芯片标识有误，使用正确的标识重新打包，再按 [1.6 升级固件](#upgrade)写入。

<figure className="armsom-doc-figure">

![读取 Chip 信息后，箭头指向右侧日志中的 Image Chip Flag](/img/getting-started/rkdevtool/chip-info.png)

<figcaption>读取当前板卡的 Image Chip Flag。图中的 RK3568 只代表示例设备。</figcaption>
</figure>

### 1.10 多存储操作 {#storage}

当板上同时有 eMMC、SPI NOR 等存储介质时，先读出当前选择，再切换到目标介质。

1. 进入 MASKROM 模式并[下载 Boot](#load-boot)。已在当前连接中成功下载时，可直接继续。
2. 打开 **高级功能** 页，点击 **读取存储列表**。部分工具界面将此按钮标为 **获取当前存储**。
3. 根据存储名称后的标记确认哪些介质可用。

| 标记 | 含义 | 操作 |
| --- | --- | --- |
| 勾号（✓） | 当前已选中的存储 | 已是目标介质时无需切换 |
| 圆圈（O） | 支持切换到此存储 | 选择这一项，再点击 **切换存储** |
| 叉号（X） | 当前不支持此存储 | 请勿选作写入或擦除目标 |

<figure className="armsom-doc-figure">

![存储列表中 Flash 带勾号，SPINOR 带圆圈，其他部分介质带叉号](/img/getting-started/rkdevtool/storage.png)

<figcaption>图中当前选中 Flash，SPINOR 可供切换。请以自己板卡的读取结果为准。</figcaption>
</figure>

**切换并复核**

1. 选中带圆圈的目标存储，例如图中的 **SPINOR**，点击 **切换存储**。
2. 等待日志提示切换成功，再次读取存储列表。确认勾号已经移到目标介质后，才继续写入或擦除。

### 1.11 解包固件 {#unpack}

要查看 `update.img` 中包含的 Loader 和各分区文件，可以直接在电脑上解包。

1. 打开 **高级功能** 页，在 **固件** 一行点击 **…**，选择要解包的 `update.img`。上方的 **Boot** 一行用于加载升级代码。
2. 点击 **解包**，等待右侧日志提示解包成功。
3. 在 RKDevTool 所在目录打开 `output` 文件夹，查看生成的文件和子目录。

<figure className="armsom-doc-figure">

![高级功能页的固件行已选择 update.img，箭头指向解包](/img/getting-started/rkdevtool/unpack.png)

<figcaption>在固件一行选择文件并点击解包，结果保存在电脑上的 output 目录。</figcaption>
</figure>

| 解包结果 | 内容 |
| --- | --- |
| `output/boot.bin` | 打包时使用的 Loader，与启动分区镜像 `boot.img` 用途不同 |
| `output/firmware.img` | 打包过程中由 `afptool` 生成的固件文件 |
| `output/Android/` | 展开 `firmware.img` 后的内容，可在此处查找包内分区镜像 |

### 1.12 多设备选择 {#devices}

当多块板同时连接到电脑时，先选择要操作的开发板。每块板上的存储介质还需单独确认。

1. 在任何写入或擦除操作开始前，展开窗口右下角的设备下拉列表。
2. 对照 USB 连接位置和设备模式，选择目标板对应的条目。若无法区分，在没有任务运行时先断开其他板，只保留目标板。
3. 检查下拉框显示的设备和模式。多存储板卡还要[确认当前存储](#storage)，然后再执行目标操作。
4. 切换模式或重新插拔设备后，重新核对所选条目。

<figure className="armsom-doc-figure">

![下载镜像页右下角的设备下拉列表，箭头指向展开按钮](/img/getting-started/rkdevtool/select-device.png)

<figcaption>右下角的列表用于选开发板。高级功能中的存储列表用于选择这块板上的存储介质。</figcaption>
</figure>

## 常见问题 {#troubleshooting}

先查看右侧日志中第一条失败信息，再按对应的操作排查。涉及 USB 或 Boot 下载失败时，请先重新启动开发板，重新进入烧录模式后再试。

| 现象 | 排查方法 |
| --- | --- |
| 没有发现设备 | 确认 Rockchip USB 驱动安装成功、数据线接在 OTG 口。更换数据线或电脑 USB 接口，按板型说明重新上电。 |
| 下载 Boot 失败，或烧写 Loader 时 DDR 初始化失败 | 核对 Loader 是否适配主控和 DDR 配置。使用配套文件仍失败时，检查 DDR、主控及供电。 |
| 烧写 Loader 时无法识别 Flash | 确认 Flash 型号在支持列表中。若同型号其他板卡正常，检查故障板的存储器焊接是否可靠。 |
| 通信异常或传输中断 | 偶发时优先检查 USB 线、端口和接触情况。每次都在相同位置失败时，检查设备端供电、硬件和串口日志。 |
| 找不到镜像或固件，文件无法打开 | 检查文件是否存在、压缩包是否已解压、导入配置中的路径是否失效。关闭占用文件的程序后重新选择。 |
| 固件标识错误 | 确认选中的是瑞芯微打包的完整固件。自行打包时检查打包流程，直接给原始镜像改名无法转换格式。 |
| 固件摘要检查失败 | 检查文件是否被修改，核对下载校验值。损坏时重新下载或使用原始文件重新打包。 |
| 固件读取失败 | 对自行制作的固件，更新配套的固件打包工具后重新生成。使用预编译固件时，重新获取匹配板型的完整包。 |
| 镜像大于分区 | 核对分区表与镜像是否匹配。自行构建时，调整镜像大小或分区布局并重新打包，不要强制按地址写入。 |
| 固件中的芯片标识不正确 | 按 [1.9 读取芯片标识](#chip-flag)确认实际的 `Image Chip Flag`。使用适配目标板的固件，或修正打包参数并重新生成。 |
