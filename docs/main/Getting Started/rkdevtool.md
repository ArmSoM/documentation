---
description: "Flash firmware or update one partition from Windows"
keywords: [ArmSoM, Rockchip, RKDevTool, Maskrom, Loader, eMMC, update.img, partition flashing]
image: /img/armsom-social-card.png
sidebar_label: "RKDevTool User Guide"
sidebar_position: 18.5
slug: /getting-start/rkdevtool
---

# RKDevTool User Guide

RKDevTool is Rockchip’s flashing tool for Windows. If you have the `update.img` firmware package for your ArmSoM board, [connect the board](#connect) and [flash the firmware to eMMC](#upgrade). The 12 procedures below are independent. Follow only the ones you need.

<nav className="armsom-doc-shortcuts" aria-label="On this page"><a href="#connect">Connect the board</a><a href="#upgrade">Flash firmware</a><a href="#partition">Update one partition</a><a href="#advanced">All 12 procedures</a><a href="#troubleshooting">Troubleshooting</a></nav>

Several image formats use the `.img` extension. Check the instructions that came with the download before choosing a tab.

| File | How to use it |
| --- | --- |
| Rockchip firmware package, such as `update.img` | Open **Upgrade Firmware** to [flash the full package](#upgrade) |
| Partition image, such as `boot.img` or `uboot.img` | Open **Download Image** to [update a partition](#partition) using the matching partition table |
| Raw disk image, such as some Armbian or OpenWrt images | Follow the raw image instructions in [Flash Image](./2.flash-img.md). Renaming the file to `update.img` will not convert it. |

:::caution Back up your data
Flashing overwrites data on the selected storage device. Check the board model, hardware revision and target storage. Back up important files and keep both power and USB connected until writing and verification finish.
:::

## Connect the board {#connect}

1. Find your board in the [ArmSoM downloads](./1.cloud-disk.md). Download RKDevTool, the Rockchip USB driver package (DriverAssistant) and your system image. Extract each archive.
2. On first use, run `DriverInstall.exe` in the driver package and select **Install Driver**. Open `RKDevTool.exe` when installation finishes.
3. Power off the board. Locate the **USB OTG** port and the recovery button in the [Sige guide](./sige-family-started.md), [AIM guide](./aim-family-started.md) or your board’s instructions. Use a USB cable that supports data transfer.
4. Follow the connection and power sequence for your board. On boards with a separate power input, you typically connect the OTG port directly to the PC, hold **Recovery** or **Maskrom** and apply power. Release the button when RKDevTool detects the board.

| Status at the bottom of the window | Next step |
| --- | --- |
| Found One LOADER Device | The bootloader is running. You can flash the firmware or update a partition. |
| Found One MASKROM Device | Common with blank storage or a damaged bootloader. Flash a complete package directly. For a partition update, [load the boot code into RAM](#load-boot) first. |
| No Devices Found | [Check the driver, cable and power sequence](#troubleshooting) before proceeding. |

For your first installation, connect just one board. If several are attached, [select the target board](#devices) before starting.

## 1. Common operations {#advanced}

### 1.1 Create a flashing configuration {#import-config}

A configuration associates each partition with its image and destination. Start with the `parameter.txt` that matches the partition layout on your board.

1. Open **Download Image** (also called **DL Image**). Right-click the table and select **Load Config**.
2. Set the file type to `ParameterFile (*.txt)`, select the matching parameter file and click **Open**. RKDevTool uses the partition table to create the rows automatically.
3. Check the names and addresses. To remove an unwanted row from the configuration, select it, right-click and choose **Del Item**.
4. Click **…** at the end of each row you plan to use and select its image. For example, choose `boot.img` for **Boot**.
5. If the board has multiple storage devices, choose the destination for each row under **Storage**. With a single storage device, skip this step.
6. Right-click and select **Export Config**. Save the configuration as a `.cfg` file, for example `board.cfg`. To reuse it, choose **Load Config**, set the file type to `ConfigFile (*.cfg)` and open the file.
7. To load it automatically at startup, put `board.cfg` in the tool directory. Close RKDevTool, then open `config.ini` there. In `[System]`, set `DEFAULT_IMAGE_CONFIG=board.cfg`. Reopen RKDevTool and check the paths and selected rows.

### 1.2 Download Boot to RAM {#load-boot}

Boot here means the code that handles an upgrade on the board. In MASKROM mode, load it before writing a partition, erasing storage or switching storage devices. This operation only loads RAM.

1. In **Download Image**, clear all checkboxes. Double-click `Loader` in the **Name** column of the first row and select `LoaderToDDR`.
2. Click **…** at the end of the row and choose the Loader for your board and memory configuration, such as `MiniLoaderAll.bin`.
3. Select only `LoaderToDDR` and click **Run**. Wait for **Download Boot Success**, then clear the checkbox.

After power loss, load the code again if needed. If the download fails, check the board’s DDR configuration, processor and USB connection, then restart the board before retrying.

### 1.3 Write the Loader to storage {#write-loader}

:::caution This changes the bootloader
In either MASKROM or LOADER mode, the **Loader** entry generates an IDBlock and writes it to storage. If you only need the temporary boot code, use [LoaderToDDR](#load-boot).
:::

1. Confirm the selected board and mode at the bottom of the window.
2. Open **Download Image** and double-click the **Name** cell in the first row. Select `Loader`, even if you previously used `LoaderToDDR`.
3. Click **…** and choose the correct Loader file. Check only the **Loader** row.
4. Click **Run**. Wait for the log to confirm that the IDBlock was written successfully, then clear the checkbox.

### 1.4 Flash partition images {#partition}

1. [Load the matching partition table](#import-config) if you have not done so. It defines the starting address and size of each partition. In MASKROM mode, [download Boot](#load-boot) first.
2. Click **…** in the target row. For example, select `uboot.img` for **Uboot** to update U-Boot, or `boot.img` for **Boot** to update the system boot partition.
3. Confirm that each image fits its partition. For boards with multiple storage devices, set the target in the **Storage** column.
4. Select only the partitions you intend to write. Leave **Write by Address** unchecked and click **Run**.
5. Wait for the log to confirm success. Reboot and verify the change. For example, check the U-Boot version in the serial console after updating U-Boot.

### 1.5 Switch device modes {#switch}

**From ADB, MSC, MTP or UVC to Rockusb**

1. Connect a device that supports software switching. Check the current mode at the bottom of the window.
2. In **Download Image**, click **Switch**.
3. Wait for **LOADER** or **MASKROM** to appear. If software switching is unavailable, follow the board’s [hardware recovery sequence](#connect).

**From LOADER to MASKROM**

1. Verify that RKDevTool shows a LOADER device.
2. Open **Advanced Function** (also called **Pro Features**) and click **Go Maskrom**.
3. Wait for **MASKROM** to appear. Before erasing or switching storage, [load the boot code into RAM](#load-boot).

### 1.6 Upgrade the firmware {#upgrade}

This example installs `update.img` on the onboard eMMC. A normal upgrade requires no separate erase or manual boot code download.

1. Open **Upgrade FW** (also called **Upgrade Firmware**). Check that ④ shows **MASKROM** or **LOADER**.
2. Click ① **Firmware** and select the extracted `update.img`. Verify the file path and check that the chip information matches your board.
3. Click ② **Update** or **Upgrade**. Follow the progress in the log on the right. Button ③ **Switch** changes the device mode. Skip it for a normal upgrade.

<figure className="armsom-doc-figure">

![Upgrade FW tab showing the Firmware, Update and Switch buttons and the detected device](/img/general-tutorial/armsom-sige7s-rkdevtool_en.png)

<figcaption>Check the device at ④, select the file at ① and start the upgrade at ②.</figcaption>
</figure>

Wait for **Download Firmware Success** in the log. The board may disappear from the device list as it restarts.

<figure className="armsom-doc-figure">

![The final line in the log reads Download Firmware Success](/img/tools/rkdevtool-success.png)

<figcaption>After a successful write, the status can change to No Devices Found while the board reboots.</figcaption>
</figure>

If you changed a boot switch, power off and restore its normal position as instructed for your board. Follow [Start the system and log in](./4.board-startup.md) to check the desktop or serial console and sign in.

### 1.7 Write a file at a specific address {#write-address}

Use this option only when your board’s instructions specify the target device, starting address and permitted range.

1. In **Download Image**, clear all rows and enable **Write by Address**.
2. Click **…** on the target row, choose the file and select the destination storage.
3. Enter the specified start address in **Address**. Verify the units, file size and end of the write range.
4. Check only the required row and click **Run**. Wait for the write to complete.
5. Clear **Write by Address** and the row checkbox before your next operation.

### 1.8 Erase storage {#erase}

:::danger Back up the selected device
Choose either a sector range or the entire storage device. Erasing the boot medium can leave the board unable to boot until you flash it again.
:::

1. [Enter MASKROM mode](#switch) and [load the boot code into RAM](#load-boot). Wait for the download to succeed.
2. Open **Advanced Function**. If the board has multiple storage devices, [verify the selected device](#storage).
3. Choose one of the following erase operations.

**Erase a range of sectors on eMMC only**

1. Enter the first sector number in **Start**.
2. Enter the number of consecutive sectors in **Count**. The last affected sector is `Start + Count - 1`.
3. Check the range, click **EraseLBA** and wait for the success message.

**Erase all data on eMMC, NOR or NAND**

1. Verify that the entire selected device can be cleared.
2. Click **EraseAll** and wait for the log to confirm completion.

### 1.9 Read the chip identifier for firmware packaging {#chip-flag}

1. Connect the target board in flashing mode and open **Advanced Function**.
2. Click **ReadChipInfo** and wait for the log to show a successful read.
3. Find `Image Chip Flag` and record its value. The separate `Chip Tag` line serves a different purpose.
4. Use the recorded value when building the firmware package. If the original flag was incorrect, rebuild the package before [upgrading](#upgrade).

### 1.10 Select a storage device {#storage}

1. Enter MASKROM mode and [download Boot](#load-boot) if you have not already done so in this session.
2. Select **Advanced Function → Get Selected Storage**. Check the current storage and available alternatives.
3. If the list uses symbols, a check mark (✓) indicates the current device, a circle (O) an available device and a cross (X) an unsupported device. If your target is already selected, stop here.
4. Select the supported target marked with a circle and click **Switch Storage**.
5. Read the list again to verify the selected device before writing or erasing.

### 1.11 Unpack firmware {#unpack}

1. Open **Advanced Function** and click **…** on the **Firmware** row. Select the `update.img` package. The **Boot** row is for the Loader.
2. Click **Unpack** and wait for the log to confirm success.
3. Open the `output` folder in the RKDevTool directory on the PC.

| Result | Contents |
| --- | --- |
| `output/boot.bin` | The Loader used to build the package. The boot partition image is a separate file named `boot.img`. |
| `output/firmware.img` | The inner firmware archive created by `afptool` |
| `output/Android/` | The files extracted from `firmware.img`, including the packaged partition images |

### 1.12 Select one of several connected boards {#devices}

1. Before starting an operation, expand the device list in the lower-right corner.
2. Select the board by USB connection and mode. If you cannot distinguish the boards, wait until all operations are idle and disconnect the other boards.
3. Recheck the displayed board and mode. On a board with multiple storage devices, also [check the destination](#storage).
4. Verify the selection again after reconnecting or changing modes.

## Troubleshooting {#troubleshooting}

Look for the first failure in the log. Restart the board before retrying a failed boot download or USB transfer.

| Symptom | What to check |
| --- | --- |
| No Devices Found | Check the Rockchip USB driver and OTG port. Try another data cable or PC port. Power off and repeat the recovery sequence. |
| Boot download or DDR initialization fails | Check the Loader against the board’s processor and DDR configuration. If the correct file still fails, check DDR, the processor and power. |
| Flash not detected when writing the Loader | Check that the flash part is supported. If the issue is specific to one board, inspect the flash solder joints. |
| Communication errors | For intermittent failures, check the USB cable and connectors. For repeatable failures, check the device hardware, power and serial log. |
| Image missing or in use | Extract the archive, recheck file paths in saved configurations and close other programs using the file. |
| Invalid firmware signature or format | Verify that the input is a Rockchip firmware package. Check the packaging procedure if you built it. |
| Firmware digest check fails | Check for changes to the file. Compare the supplied checksum and download or rebuild a clean package. |
| Firmware read fails | For a custom build, update the firmware packing tool and regenerate the package. Otherwise, obtain a fresh copy for your board. |
| Image exceeds partition size | Match the partition table to the image. Resize the image or revise the layout and rebuild the package. Keep **Write by Address** disabled. |
| Chip identifier mismatch | [Read the chip flag](#chip-flag) and select the correct package or rebuild it with the correct identifier. |
