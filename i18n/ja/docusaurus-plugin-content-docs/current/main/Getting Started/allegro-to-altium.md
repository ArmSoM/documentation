---
description: "ArmSoM Allegro PCB ファイルを Altium Designer にインポートします: BRD 前提条件、ALG 変換、インポート手順とチェック。"
keywords: [ArmSoM, Allegro, Altium Designer, PCB, BRD, ALG]
image: /img/armsom-social-card.png
sidebar_label: "アレグロからアルティウムへ"
sidebar_position: 19
slug: /getting-start/allegro-to-altium
---

# Allegro PCB ファイルを Altium Designer にインポートする {#import-allegro-pcb-files-into-altium-designer}

ArmSoM は Allegro ハードウェア デザインを提供します。一致する製品と PCB リビジョンを次からダウンロードします。 [ハードウェアリソース](./1.cloud-disk.md)。コピーを作成します。オリジナルは参照用として保持してください。

## ワークフローを選択する {#choose-a-workflow}

| 利用可能なファイル/ツール | ワークフロー |
| --- | --- |
| `.brd` + ライセンス取得済みの Allegro/Extracta | ローカルまたは別の Allegro ワークステーションで変換します |
| `.alg` + アルティウム | ASCII ファイルを直接インポートする |
| `.brd` + アルティウムのみ | を取得します。 `.alg` 最初に変換 |

PCB インポートでは、PDF から回路図が再作成されません。

## 必要に応じて変換する {#convert-when-necessary}

ライセンスを取得した Allegro ワークステーションに、ボードと Altium の `System/Allegro2Altium.bat` 作業フォルダー内。 AD 26.1 より前の一致も含めます `AllegroExportViews.txt` そして `AllegroPackageExportViews.txt`。コマンド プロンプトで次を実行します。

```bat
Allegro2Altium.bat "board.brd"
```

結果をコピーします `board.brd.alg` Altium ワークステーションに。チェックする `extract.log` 失敗について。 Extracta はソース ファイルのバージョンをサポートする必要があります。現在、公式輸入業者のドキュメントには、Allegro 17.4 によるサポートが記載されています。参照 [変換の前提条件とトラブルシューティング](https://www.altium.com/documentation/knowledge-base/altium-designer/import-allegro-files-to-altium).

## インポートとレビュー {#import-and-review}

1. Altium の Allegro インポーターを有効にします。
2. 選択 **ファイル → インポート ウィザード → Allegro デザイン ファイル**.
3. 追加 `.alg`、または `.brd` ライセンスを取得した Allegro がローカルで利用できる場合。
4. 含める `.DCFX` 制約が指定されている場合は制約。レイヤーマッピングと出力場所を確認します。
5. 生成されたものを完成させて検査する `.PcbDoc` そして翻訳ログ。

基板の外形、穴、層、パッド番号、重要な接続をオリジナルと比較します。製造前に制約を確認し、設計ルールのチェックを実行します。正常に開くことは製造検証ではありません。

参照 [Altium のインポート ガイド](https://www.altium.com/documentation/altium-designer/design-tools-interfacing/allegro-import)。このワークフローは、すべての ArmSoM デザインで変換テストが行​​われたわけではありません。互換性はファイルとツールのバージョンによって異なります。
