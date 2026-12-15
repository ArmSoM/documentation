---
description: "ArmSoM のドキュメントに関する質問、誤りの報告、執筆への参加方法と、Sige7 が起動しない場合の対処方法を紹介します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAQ"]
image: /img/armsom-social-card.png
sidebar_label: "よくある質問"
slug: /armsom-faqs
sidebar_position: 19
---

import '@site/src/components/CategoryDocCards/overview.css';

# よくある質問 {#faq}

項目を選択すると、回答やお問い合わせ先を確認できます。

## ドキュメントの利用とフィードバック {#documentation-feedback}

<details className="armsom-directory-faq" open>
<summary>ドキュメントについて、どこで質問できますか？</summary>

[ArmSoM コミュニティフォーラム](http://forum.armsom.org/)で関連する投稿を検索してください。質問を投稿する際は、ボードの型番、システムのバージョン、問題の再現手順、エラーメッセージを記載してください。技術サポート担当者が毎日フォーラムで質問に回答しています。

</details>

<details className="armsom-directory-faq">
<summary>ドキュメントの誤りはどこに報告できますか？</summary>

ドキュメントのリポジトリの [GitHub Issues](https://github.com/ArmSoM/documentation/issues) に、ページの URL、誤りのある箇所、修正案を記載してください。

</details>

<details className="armsom-directory-faq">
<summary>内容の追加を提案したり、執筆に参加したりするにはどうすればよいですか？</summary>

追加を希望するトピックや修正したい箇所を [fae@armsom.org](mailto:fae@armsom.org) までお知らせください。ドキュメントの執筆への参加も同じメールアドレスで受け付けています。

</details>

## Sige7 の起動に関する問題 {#sige7-faq}

<details className="armsom-directory-faq">
<summary>Sige7 が起動しない、または再起動を繰り返す場合はどうすればよいですか？</summary>

ArmSoM-Sige7 は USB PD により、9 V、12 V、15 V、20 V の電圧を要求できます。Wi-Fi、SSD、USB 周辺機器を含むシステム全体の消費電力は約 30 W です。

カーネルドライバーが PD ネゴシエーションを行う場合、カーネルの起動段階に達するまで交渉を開始できません。一部の電源では、その前にタイムアウトして給電が停止し、再起動を繰り返すことがあります。

次の方法をお試しください。

- PD 非対応の 12 V USB-C 電源を使用します。
- ブートローダーの U-Boot で PD ネゴシエーションを行う Armbian ファームウェアを使用します。詳しくは [U-Boot パッチ](https://github.com/armbian/build/blob/31e88922ad2b7a387c30ca9fbda618306dbd638b/patch/u-boot/legacy/u-boot-radxa-rk35xx/board_armsom-sige7/add-u-boot-pd-negotiation-support.patch#L4)をご覧ください。
- eMMC から起動するか、より高速な SD カードを使用します。

</details>
