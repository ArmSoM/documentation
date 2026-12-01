---
description: "FAN インターフェイスの公式 ArmSoM 技術文書。製品仕様、構成手順、使用上のガイダンス、および組み込み開発リファレンスを検索します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAN Interface"]
image: /img/armsom-social-card.png
sidebar_label: "8。ファンインターフェース"
slug: /interface-usage/fan
sidebar_position: 8
---

# 8。ファンインターフェース {#8-fan-interface}

## 8.1 インターフェースのモデルと接続 {#81-interface-model-and-connection}

ファンコネクタと制御回路はボードによって異なります。以下のモデルは、PWM スイッチのローサイド速度制御を備えた 5V ファンを使用しています。スイッチリターンはスタンドアロンロジック PWM 出力ではありません。

| 製品/ハードウェアのリビジョン | コネクタ | ピンの定義 |
| --- | --- | --- |
| Sige5 V1.3, Sige7 V1.1 | CN32、0.8mm 1×3P | 1: 5V; 2: GND; 3: PWM スイッチ付きローサイドリターン |
| Sige6 V1.0 | J19, 0.8mm 1×2P | 1: 5V; 2: PWM スイッチ付きローサイドリターン |
| その他のモデル | 製品回路図/ピン表を参照してください。 | ピン数や配線の色から配線を推測しないでください |

![sige5-fan](/img/general-tutorial/interface-usage/fan.png)

<div className="armsom-image-caption">sige5-ファン</div>

**接続に関する注意事項:**
- 5V ピンはファンに電力を供給します。 GNDは固定地です。
- 基板トランジスタがローサイドリターンを切り替えます。 2 線式ファンは、PWM 速度制御にスイッチリターンを使用します。マイナスリード線を固定アースに接続すると、この回路がバイパスされます。
- 3 /four-wireファンの PWM 入力、回転数出力、電源リターンはそれぞれ異なる信号です。ファンの型番、配線、ボードのピン定義を確認してください。寸法はコネクターの仕様を参照してください。

## 8.2 ファンの使用 {#82-using-the-fan}

次の例には 6 つの状態 (0–5) があります。温度のしきい値と PWM の値は、イメージとデバイス ツリーによって異なります。

| 温度   | 州 | PWM 速度 |
| ------------- | ----- | --------- |
| 50°C以下    | 0     | 0         |
| 50°C - 55°C   | 1     | 50        |
| 55°C - 60°C   | 2     | 100       |
| 60°C - 65°C   | 3     | 150       |
| 65°C - 70°C   | 4     | 200       |
| 70°C以上    | 5     | 250       |

### 8.2.1 Verify PWM ファンデバイスが認識されました {#821-verify-pwm-fan-device-is-recognized}

再起動後、次のコマンドを実行して、ファン デバイスが認識され、正しく構成されているかどうかを確認できます。

```
root@armsom-sige5:/home/armsom# ls /sys/class/thermal/
```

pwm-fan の設定がデバイス ツリーに成功すると、次のようなディレクトリが表示されるはずです。 `thermal_zoneX`には、ファン制御に関する情報が含まれています。

### 8.2.2 温度とファン速度の調整 {#822-adjusting-temperature-and-fan-speed}

ファンの速度は温度によって制御されます。システム温度が特定のしきい値に達すると、システムはファン速度を自動的に調整します。温度変化を手動でシミュレートして、ファンが正しく機能しているかどうかをテストできます。

温度ポリシーは、熱サブシステムを通じて制御できます。たとえば、現在の温度ステータスを確認するには、次のコマンドを使用できます。

```
root@armsom-sige5:/home/armsom# cat /sys/class/thermal/thermal_zone0/temp
```

温度が特定のしきい値を超えると、システムはファンの速度を自動的に調整します。たとえば、ストレス テストを使用して、チップの温度を急速に上昇させ、ファンの動作を確認できます。

```
root@armsom-sige5:/home/armsom# stress --cpu 4
```
