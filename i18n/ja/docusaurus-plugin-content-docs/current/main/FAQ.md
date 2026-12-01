---
description: "FAQ に関する公式 ArmSoM 技術文書。製品仕様、構成手順、使用上のガイダンス、および組み込み開発リファレンスを検索します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAQ"]
image: /img/armsom-social-card.png
sidebar_label: "よくある質問"
slug: /armsom-faqs
sidebar_position: 19
---

# FAQ {#faq}

Q1: ドキュメントの使用中に質問がある場合はどうすればよいですか?

> A1: 質問を共有できます。 [ArmSoM コミュニティ](http://forum.armsom.org/)テクニカル サポート エンジニアが毎日フォーラムで回答します。

Q2: 文書に誤りを見つけた場合はどうすればよいですか?

> A2: Github を使用して問題を送信できます。

Q3: ドキュメントに提案を提供したい場合、またはドキュメントに新しいコンテンツを追加したい場合はどうすればよいですか?

> A3: メールアドレスを使用して連絡できます。 fae@armsom.org 文書の寄稿者になるために申請します。あなたの熱意が私たちの絶え間ないモチベーションになります


## Sige7-よくある質問 {#sige7-faq}

Q1: ArmSoM-Sige7 が起動できない / 無限ブート ループに入ってしまいます。

ArmSoM-Sige7 は USB PD 電力ネゴシエーションに対応し、9V、12V、15V、20V などの高い電圧を要求できます。これにより、WiFi、SSD、USB 周辺機器などを含むシステム全体の電力負荷（約 30W）を満たします。現在、PD ネゴシエーションはカーネルドライバーで実装されているため、カーネルが起動してから開始されます。ただし、一部の電源は ArmSoM-Sige7 のネゴシエーションを待つ間にタイムアウトして電力供給を停止し、無限の再起動ループが発生する場合があります。以下の対策を推奨します：

- PD プロトコルなしの 12V USB-C 電源を使用してください。
- PD ネゴシエーションをブートローダー (u-boot) に移植した Armbian ファームウェアを使用します。 [パッチ](https://github.com/armbian/build/blob/31e88922ad2b7a387c30ca9fbda618306dbd638b/patch/u-boot/legacy/u-boot-radxa-rk35xx/board_armsom-sige7/add-u-boot-pd-negotiation-support.patch#L4).
- eMMC から起動するか、より高速な SD カードを使用してください。
