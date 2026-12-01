---
description: "PWM の使用法に関する公式の ArmSoM 技術文書。製品仕様、構成手順、使用上のガイダンス、および組み込み開発リファレンスを検索します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "PWM Usage"]
image: /img/armsom-social-card.png
sidebar_label: "6。 PWM 使用方法"
slug: /interface-usage/pwm
sidebar_position: 6
---

# 6。 PWM 使用方法 {#6-pwm-usage}

パルス幅変調 (PWM) は、パルス信号の幅を調整することで電力伝送を制御するために使用される技術です。これは、モーター速度制御、LED 輝度調整、およびデジタル信号を使用してアナログ制御をシミュレートするその他のシナリオなどのアプリケーションで一般的に使用されます。

**PWMの主な特徴**

- **調整可能なデューティサイクル**: PWM の主な機能は、信号の「オン」状態と「オフ」状態の比率であるデューティ サイクルを調整する機能です。デューティ サイクルを調整することで、負荷に供給される電力を効率的に制御できます。

- **周波数制御**: PWM 信号の周波数は、パルスが繰り返される速度を決定します。周波数は、アプリケーションのニーズに応じて、数ヘルツ (Hz) から数キロヘルツ (kHz) までの範囲になります。

- **高効率**: PWM 信号は完全に「オン」または完全に「オフ」であるため、効率が高く、電力損失が最小限に抑えられます。

- **デジタル信号を使用したアナログ制御のシミュレーション**: PWM 信号はデジタルですが、その変化するデューティ サイクルにより連続アナログ電圧を効果的にシミュレートできるため、モーターや照明などのデバイスの制御に最適です。

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">6.1 PWM 動作原理</a><a href="#doc-section-2">6.2 PWM 使用例</a><a href="#doc-section-3">6.3 詳細 PWM 使用方法</a><a href="#doc-section-4">6.4 PWM バックライト</a><a href="#doc-section-5">6.5 よくある問題</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 6.1 PWM 動作原理 {#61-pwm-working-principle}

PWM 信号は方形波で、高レベル (ON) の期間はパルス幅と呼ばれ、低レベル (オフ) の期間は期間の残りの部分です。信号のデューティ サイクルは、全期間に対するハイ レベル時間の比率です。

デューティ サイクルは通常、パーセンテージで表されます。

**デューティ サイクル = (ハイレベル時間 / 周期) × 100%**

たとえば:

- 50% デューティ サイクルは、信号が周期の半分はハイ レベルに留まり、残りの半分はロー レベルに留まるということを意味します。
- 25% デューティ サイクルは、信号が周期の 4 分の 1 の間 High に留まり、残りの 4 分の 3 の間 Low に留まるという意味です。

<span id="doc-section-2" className="armsom-section-anchor" />

## 6.2 PWM 使用例 {#62-pwm-usage-examples}

### 6.2.1 PWM ピン {#621-pwm-pins}

ArmSoM シリーズのボードには、Sige7 を例として、すべての 40 ピンに PWM ピンがあります。 [Sige7 40PIN の定義](https://docs.armsom.org/armsom-sige7#hardware-pin-definitions)

### 6.2.2 PWM 通信インターフェイスの有効化 {#622-enabling-pwm-communication-interfaces}

PWM インターフェイスはデフォルトでは無効になっており、使用するには有効にする必要があります。

Ubuntu/debit オペレーティング システムでは、/boot/uEnv/uEnv。 txt ファイルは、システム起動パラメータとデバイス ツリー プラグインを構成するために使用されます。このファイルを編集することで、PWM デバイス ツリー プラグインを有効または無効にできます。

PWM 関連のオーバーレイを確認または有効にするには、次の手順に従います。

- **デバイスツリーオーバーレイ構成の表示**

ファイルを開く:/boot/uEnv/uEnv を開きます。 txt ファイルをターミナル経由でダウンロードします。例:

```bash
root@armsom:/home/armsom# sudo /boot/uEnv/uEnvarmsom-sige7.txt
```

pwm2-m1 と pwm5-m2 を有効化する場合を例に、次のように変更します。
```
root@armsom:~# vi /boot/uEnv/uEnvarmsom-sige7.txt
...
dtoverlay=/dtb/overlay/rk3588-armsom-pwm2-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm3-m1.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-pwm5-m2.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm6-m2.dtbo
.....
```

編集後、ファイルを保存してエディタを終了します。変更を有効にするためにシステムを再起動します。

```bash
// First execute sync
root@armsom-sige5:/home/armsom# sync
root@armsom-sige5:/home/armsom# sudo reboot
```

:::tip
- Q: 電源を直接引いてシステムを再起動した場合、ファイルが更新されなかったり、オーバーレイ システムが起動に失敗したりする可能性はありますか?
- A: 突然電源を切ったり、強制的にシャットダウンしたりすると、ファイルがメモリ (RAM) からストレージ デバイス (ハード ドライブや SSD など) に適切に同期されなくなる危険性があります。これは、オペレーティング システムが通常、データをメモリにキャッシュし、定期的にディスクに書き込むために発生します。この問題を回避するには、シャットダウンする前に「sync」コマンドを実行し、電源を切るかシャットダウンする前にすべてのデータがディスクに書き込まれることを確認することをお勧めします。

:::

<span id="doc-section-3" className="armsom-section-anchor" />

## 6.3 詳細 PWM 使用方法 {#63-detailed-pwm-usage}

PWM のカーネルとユーザー空間の使用状況については、 `Documentation/pwm.txt` ファイル。以下では、ユーザー空間セクションに焦点を当てます。で説明されているように、 `pwm.txt` ドキュメント PWM は、 `/sys/class/pwm/` ディレクトリ。 PWM ドライバーが正常にロードされると、 `pwmchip0` ディレクトリは以下に作成されます `/sys/class/pwm/`。 PWM タイマー 0 を有効にするには、次のように書きます `0` に `export` ファイル。これにより、 `pwm0` ディレクトリ。逆に書くと、 `0` に `unexport` ファイルは、PWM タイマーを無効にし、 `pwm0` ディレクトリ。ディレクトリには次のファイルが含まれています。

- `enable`: 書く `1` PWM を有効にするには、次のように書き込みます `0` PWMを無効にします。
- `polarity`: オプションは `normal` または `inversed`、出力ピンのレベルが反転するかどうかを示します。
- `duty_cycle`: 通常モードでは、1 サイクル内のハイレベル期間の継続時間を表します (ナノ秒単位)。逆モードでは、これは低レベルの期間を表します。
- `period`: PWM 波の周期を表します (ナノ秒単位)。
- `oneshot_count`: ワンショットモードでのPWM波形の数を表します。値は 255 を超えることはできません。

### 6.3.1 PWM 装備を確認してください {#631-check-pwm-equipment}

PWM 通信インターフェースを有効にした後、次のコマンドを使用して、PWM がオンになっているかどうかを確認できます。

```
root@armsom:~# ls /sys/class/pwm/
pwmchip0  pwmchip1  pwmchip2
root@armsom:~# cat /sys/kernel/debug/pwm
platform/febd0010.pwm, 1 PWM device
 pwm-0   ((null)              ): period: 0 ns duty: 0 ns polarity: normal

platform/fd8b0020.pwm, 1 PWM device
 pwm-0   ((null)              ): period: 0 ns duty: 0 ns polarity: normal

platform/fd8b0010.pwm, 1 PWM device
 pwm-0   (pwm-fan             ): requested period: 50000 ns duty: 0 ns polarity: normal
```
システムはデフォルトでファン PWM を有効にします。複数の PWM デバイス ツリー プラグインが有効になっている場合、PWM コントローラーの値が小さいほど、システムによって割り当てられる PWM チップも小さくなります。たとえば、上記の例では、
pwmchip1はpwm2-m1に対応し、pwmchip2はpwm5-m2に対応し、pwm-fanに対応するノードはpwmchip0に対応するpwm1となります。

### 6.3.2 PWM 制御モード {#632-pwm-control-mode}

以下は例です `pwmchip1` 設定する `pwm2` 出力周波数を100KHz、デューティサイクル50%、通常極性、ワンショットモード:

```

echo 0 > /sys/class/pwm/pwmchip1/export


echo 1000000 > /sys/class/pwm/pwmchip1/pwm0/period


echo 500000 > /sys/class/pwm/pwmchip1/pwm0/duty_cycle


echo "normal" > /sys/class/pwm/pwmchip1/pwm0/polarity


echo 1 > /sys/class/pwm/pwmchip1/pwm0/enable


echo 0 > /sys/class/pwm/pwmchip1/unexport
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 6.4 PWM バックライト {#64-pwm-backlight}

連続モードは、PWM、特にバックライトで最も頻繁に使用されます。

### 6.4.1 バックライト DTS {#641-backlight-dts}

以下は、DTS ファイル内の一般的なバックライト構成ノードです。


<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

```
backlight: backlight {
    compatible = "pwm-backlight";
    pwms = <&pwm0 0 25000 0>;
    brightness-levels = <
        0 1 2 3 4 5 6 7
        8 9 10 11 12 13 14 15
        16 17 18 19 20 21 22 23
        24 25 26 27 28 29 30 31
        32 33 34 35 36 37 38 39
        40 41 42 43 44 45 46 47
        48 49 50 51 52 53 54 55
        56 57 58 59 60 61 62 63
        64 65 66 67 68 69 70 71
        72 73 74 75 76 77 78 79
        80 81 82 83 84 85 86 87
        88 89 90 91 92 93 94 95
        96 97 98 99 100 101 102 103
        104 105 106 107 108 109 110 111
        112 113 114 115 116 117 118 119
        120 121 122 123 124 125 126 127
        128 129 130 131 132 133 134 135
        136 137 138 139 140 141 142 143
        144 145 146 147 148 149 150 151
        152 153 154 155 156 157 158 159
        160 161 162 163 164 165 166 167
        168 169 170 171 172 173 174 175
        176 177 178 179 180 181 182 183
        184 185 186 187 188 189 190 191
        192 193 194 195 196 197 198 199
        200 201 202 203 204 205 206 207
        208 209 210 211 212 213 214 215
        216 217 218 219 220 221 222 223
        224 225 226 227 228 229 230 231
        232 233 234 235 236 237 238 239
        240 241 242 243 244 245 246 247
        248 249 250 251 252 253 254 255
    >;
    default-brightness-level = <200>;
    enable-gpios = <&gpio1 13 GPIO_ACTIVE_HIGH>;
};
```

</details>


- `pwms = <&pwm0 0 25000 0>` については、上記の PWM ノードのセクションで説明されています。
- の `brightness-levels` 配列には通常、256 要素が含まれており、255 は PWM の最大の明るさを表します。
- `default-brightness-level` デフォルトのバックライト レベルを指定します。この例では 200 に設定されています。
- `enable-gpios` はバックライトを有効にするために使用される GPIO ピンを示します。使用しない場合は削除できます。

### 6.4.2 PWM バックライトのデバッグ {#642-pwm-backlight-debugging}

バックライト オフの値を決定するには、 `brightness-level`に値を書き込むことで、コマンドライン経由でバックライトの明るさをデバッグできます。 `/sys/class/backlight/backlight/brightness`。 PWM が通常の極性に設定されている場合、値の範囲は 0 から 255 になります。調整できます `brightness-levels` それに応じて配列を変更し、観察されたバックライトの明るさに基づいて最小値と最大値を変更します。

<span id="doc-section-5" className="armsom-section-anchor" />

## 6.5 よくある問題 {#65-common-issues}

### 6.5.1 PWM PWM レギュレータのピンプル構成 {#651-pwm-pin-pull-configuration-for-pwm-regulator}

再起動中に、GRF レジスタがリセットされず、PWM レギュレータのデフォルト電圧が変化する可能性があります。これを回避するには、PWM ピンのプルアップまたはプルダウンをデフォルトの状態と一致するように設定します。これは、電圧調整に PWM を使用する場合にのみ必要です。

- ハードウェア回路図を使用して、PWM ピンのデフォルトのプルアップまたはプルダウン状態を決定します。たとえば、電圧レギュレータとしての PWM2 の場合、そのプル構成の回路図を確認します (例: プルダウンの「d」、プルアップの「u」)。

- DTS ファイルで、PWM プルダウン pinctrl を定義します。

```
pwm2_pin_pull_down: pwm2-pin-pull-down {
    rockchip,pins =
    <1 19 RK_FUNC_1 &pcfg_pull_down>;
};
```

- 次に、DTS で PWM pinctrl を適用します。

```
&pwm2 {
    status = "okay";
    pinctrl-names = "active";
    pinctrl-0 = <&pwm2_pin_pull_down>;
};
```

### 6.5.2 オシロスコープでPWM の波形を検出できません {#652-unable-to-detect-pwm-waveform-on-oscilloscope}

オシロスコープに波形が表示されない場合は、次の点を確認してください。

1. PWM カウンタ レジスタを調べて、値が変化するかどうかを確認します。レジスタが変化していない場合は、PWM 操作に問題があることを示しています。
2. 一般的な問題には、クロックの問題、誤った PWM レジスタ構成 (例: PWM の有効化、正しいデューティ サイクルの設定)、および RK3368 などのチップに必要な追加構成が含まれます。

カウンタ レジスタが変化しているにもかかわらず信号が表示されない場合は、次のようなピン構成に問題がある可能性があります。

1. IOMUX の問題。
2. IO ドメインの構成ミス。
