---
description: "了解如何在 ArmSoM 社区提问、反馈文档错误、参与编写，以及排查 Sige7 无法启动或反复重启的问题。"
keywords: [ArmSoM, Rockchip, 嵌入式Linux, 开发板, "FAQ"]
image: /img/armsom-social-card.png
sidebar_label: "FAQs"
slug: /armsom-faqs
sidebar_position: 19
---

import '@site/src/components/CategoryDocCards/overview.css';

# 常见问题

按问题类型查看解答和反馈渠道。

## 文档使用与反馈

<details className="armsom-directory-faq" open>
<summary>使用文档时遇到问题，在哪里提问？</summary>

前往 [ArmSoM 社区论坛](http://forum.armsom.org/) 搜索相关讨论。发帖时请写明板卡型号、系统版本、操作步骤和报错信息。技术支持工程师每天都会在论坛上解答问题。

</details>

<details className="armsom-directory-faq">
<summary>发现文档错误，如何反馈？</summary>

请在文档仓库的 [GitHub Issues](https://github.com/ArmSoM/documentation/issues) 中提交问题，附上页面链接、出错位置和建议改法。

</details>

<details className="armsom-directory-faq">
<summary>如何建议补充内容或参与编写？</summary>

请联系 [fae@armsom.org](mailto:fae@armsom.org)，说明希望补充的主题或建议修改的章节。如果想参与编写，也可以通过这个邮箱申请成为文档贡献者。

</details>

## Sige7 启动问题 {#sige7-faq}

<details className="armsom-directory-faq">
<summary>Sige7 无法启动或反复重启怎么办？</summary>

ArmSoM-Sige7 支持通过 USB PD 协商 9 V、12 V、15 V 或 20 V 电压，以满足整个系统的供电需求。算上 Wi-Fi、SSD 和 USB 外设等，系统功率约为 30 W。

当 PD 协商由内核驱动处理时，系统需要启动到内核阶段才能开始协商。部分电源会在此之前因等待超时而切断供电，导致开发板反复重启。

遇到这种情况，可以尝试以下方法。

- 使用不带 PD 协议的 12 V USB-C 电源。
- 使用已将 PD 协商移至引导加载程序 U-Boot 的 Armbian 固件，详见 [U-Boot 补丁](https://github.com/armbian/build/blob/31e88922ad2b7a387c30ca9fbda618306dbd638b/patch/u-boot/legacy/u-boot-radxa-rk35xx/board_armsom-sige7/add-u-boot-pd-negotiation-support.patch#L4)。
- 从 eMMC 启动，或使用速度更快的 SD 卡。

</details>

