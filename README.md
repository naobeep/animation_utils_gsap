# animation.utils.js

スクロールに合わせてテキスト、ボックス、サムネイルをアニメーションさせるユーティリティです。
アニメーションさせたい要素にクラスを付与するだけでアニメーションを実装できます。
アニメーションライブラリには GSAP を使用しています。

## install

1. 任意のJSファイルで`animation.utils.js`から`AnimationUtils`をインポートしてインスタンス
2. `AnimationUtils`をインスタンスしたJSファイルをHTMLで読み込む

```JavaScript
//  index.js
import { AnimationUtils } from "./path/animation.utils";
new AnimationUtils()
```

```html
<script type="module" src="./path/index.js"></script>
<!-- モジュールを使用しているので type="module"が必須になります -->
```

## usage

- テキストアニメーション

  - テキストアニメーションを行いたいタグに`.text-animation`のクラスを付与する

  ```html
  <p class="text-animation">Lorem ipsum dolor sit amet.</p>
  <!-- テキストを含んでいればタグは何でも良い -->

  <p class="text-animation fall scale-down">Lorem ipsum dolor sit amet.</p>
  <!-- ユーティリティはtext-animation に続けて記述する-->
  ```

- ボックスアニメーション

  - `.box-animation`のクラスを付与すると自動的に`.animation-target`でラップされる。

  ```html
  <div class="box-animation">
    <!-- コンテンツ -->
  </div>

  <!-- -- ↓↓↓ラッパーが自動生成される↓↓↓ -->

  <div class="animation-target">
    <div class="box-animation">
      <!-- コンテンツ -->
    </div>
  </div>
  <!-- animation-targetが所定の位置に到達すると発火する -->

  <div class="animation-target flex">
    <div class="box-animation box-rise elastic"></div>
  </div>
  <!-- ユーティリティは.box-animation側に記述する -->
  ```

- サムネイルアニメーション

  - `.thumbnail-animation`のクラスを付与すると自動的に`.thumbnail-target`でラップされる

  ```html
  <div class="thumbnail-animation">
    <img src="xxx.jpg" alt="" />
  </div>

  <!-- ↓↓↓ラッパーが自動生成される↓↓↓ -->

  <div class="thumbnail-target">
    <div class="thumbnail-animation">
      <img src="xxx.jpg" alt="" />
    </div>
  </div>

  <div>
    <div class="thumbnail-animation">
      <img src="xxx.jpg" alt="" />
    </div>
    <div class="thumbnail-animation delay1">
      <img src="xxx.jpg" alt="" />
    </div>
    <div class="thumbnail-animation delay2">
      <img src="xxx.jpg" alt="" />
    </div>
  </div>
  <!-- 時間差をつけたいときはthumbnail-animationに個別にdelayユーティリティを付与する -->
  ```

## configuration

`AnimationUtils`をインスタンスする際にプロパティを指定することで設定をカスタマイズできます。

| param                          | description                                                                                                                                                                                                                               | default    |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| **共通**                       |  | |
| backConfig                     | easing に .back を指定した際の揺り戻しの大きさ。                                                                                                                                                                                          | 4          |
| effectDuration                 | アニメーションの始動から終了までにかかる時間(単位：秒) <br>delay ユーティリティ、duration ユーティリティはこの値が基準となる。                                                                                                            | 0.3        |
| elasticConfig                  | easing に .elastic を指定した際の振幅と周波数。                                                                                                                                                                                           | [1, 0.2]   |
| initialTransparency            | デフォルトの透過度。                                                                                                                                                                                                                      | 0          |
| rootMargin                     | 発火地点。                                                                                                                                                                                                                                | "top 80%"  |
| scaleDownFrom                  | .scale-down を指定した際の初期拡大値。                                                                                                                                                                                                    | 5          |
| scrub                          | scrub を指定した際の遅延時間。false にすると scrub が解除される。                                                                                                                                                                         | 0.3        |
| scrubEnd                          | scrub を指定した際にアニメーションが終了するまでに要するスクロール量(単位：px)                                                                                                                                                                         | 300        |
| slowMoConfig                   | easing に slowMo を指定した際の減速度と変化の大きさ。<ul><li>第 1 引数：大きいほど減速度が急角度になります。1 で直角。</li><li>第 2 引数：大きいほど減速時の動きが緩やかになります。1 で水平、1 より大きいと戻りが発生します。</li> </ul> | [0.7, 0.7] |
| **テキストアニメーション**     |                                                                                                                                                                                                                                           |            |
| markers                        | 開発用。true にするとすべてのアニメーション発火地点のマーカーが画面上に表示される。                                                                                                                                                       | false      |
| moveDistance                   | fall, rise, left, right を指定した際の移動距離(単位：px)                                                                                                                                                                                  | false      |
| textAmountTime                 | amount が指定された際に最後の文字が動き出すまでにかかる時間。(単位：秒)<br>個々の文字同士のラグは amount÷ 文字数になります。                                                                                                              | 2          |
| textDelayTime                  | 通常時、次の文字が動き出すまでのラグ(単位：秒)                                                                                                                                                                                            | 0.03       |
| **オブジェクトアニメーショ**ン |                                                                                                                                                                                                                                           |            |
| boxMarkers                     | 開発用。true にするとすべてのアニメーション発火地点のマーカーが画面上に表示される。                                                                                                                                                       | false      |
| **サムネイルアニメーション**      | | |
| coverColor                     | サムネイルにかけるカバーの色                                                                                                                                                                                                              | "#0072bc"  |
| thumbnailDelayTime             | サムネイルのカバーアニメーションを遅延させる際の基準値                                                                                                                                                                                    | 0.2        |
| thumbnailDuration              | サムネイルのカバーアニメーションに要する時間                                                                                                                                                                                              | 0.3        |

## utils

| utility               | 用途               | 解説                                                                                                                         |
| --------------------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| root-margin0~100      | 共通               | 発火地点を個別に設定する。末尾の数字は画面上部からの％（1%刻み）。root-margin100 ならブラウザ領域内に入ると同時に発火する。 |
| alpha0~100            | 共通               | 初期透過度（1%刻み）。alpha100 なら最初から表示された状態から始まる。                                    |
| duration2~            | 共通               | アニメーションに要する時間を長くする。末尾の数字は effectDuration に対する倍率                                             |
| shuffle               | テキスト           | アニメーションの発火順をランダムにする                                                                                       |
| center                | テキスト           | 中央の文字から発火し、左右に波及する。                                                                                       |
| end                   | テキスト           | 最後の文字から逆順で発火する                                                                                                 |
| edges                 | テキスト           | 両端から発火し中央に波及する                                                                                                 |
| amount                | テキスト           | 時間内にすべてのアニメーションを発火させる                                                                                   |
| move-y                | テキスト           | 上から下に moveDistance で指定した距離(初期値：100px) 移動する。                                                             |
| move-x                | テキスト           | 左から右に moveDistance で指定した距離(初期値：100px) 移動する。                                                             |
| leave-fall            | テキスト           | 上から下に moveDistance で指定した距離(初期値：100px) 移動して初期位置からずれる。自動で scrub がかかる。                    |
| leave-rise            | テキスト           | 下から上に moveDistance で指定した距離(初期値：100px) 移動して初期位置からずれる。自動で scrub がかかる。                    |
| leave-left            | テキスト           | 左から右に moveDistance で指定した距離(初期値：100px) 移動して初期位置からずれる。自動で scrub がかかる。                    |
| leave-right           | テキスト           | 右から左に moveDistance で指定した距離(初期値：100px) 移動して初期位置からずれる。自動で scrub がかかる。                    |
| blur                  | テキスト           | 初期状態にぼかしを入れる。                                                                                                   |
| typewriter            | テキスト           | タイプライターで文字を打つようなエフェクト。                                                                                 |
| delay1~               | テキスト・ボックス | アニメーションの発火を遅らせる。末尾の数字は effectDuration に対する倍率。多段アニメーションの際に使用する                   |
| vertical              | テキスト・ボックス | 画面上端から規定の位置まで垂直移動                                                                                           |
| vertical-up           | テキスト・ボックス | 画面下端から規定の位置まで垂直移動                                                                                           |
| horizontal            | テキスト・ボックス | 画面右端から規定の位置まで水平移動                                                                                           |
| horizontal-right      | テキスト・ボックス | 画面左端から規定の位置まで水平移動                                                                                           |
| leave-vertical        | テキスト・ボックス | ブラウザの表示サイズの高さ分、上に移動して初期位置からずれる。自動で scrub がかかる。                                        |
| leave-vertical-down   | テキスト・ボックス | ブラウザの表示サイズの高さ分、下に移動して初期位置からずれる。自動で scrub がかかる。                                        |
| leave-horizontal      | テキスト・ボックス | ブラウザの表示サイズの横幅分、右に移動して初期位置からずれる。自動で scrub がかかる。                                        |
| leave-horizontal-left | テキスト・ボックス | ブラウザの表示サイズの横幅分、左に移動して初期位置からずれる。自動で scrub がかかる。                                        |
| linear                | テキスト・ボックス | easing 設定。緩急のない直線的な変化                                                                                          |
| back                  | テキスト・ボックス | easing 設定。一度オーバーしてから戻る変化                                                                                    |
| bounce                | テキスト・ボックス | easing 設定。終点を境界としてバウンドするような変化                                                                          |
| elastic               | テキスト・ボックス | easing 設定。終点で収束するバネのような変化                                                                                  |
| slowMo                | テキスト・ボックス | easing 設定。中間でスローモーションになる変化                                                                                |
| stepped               | テキスト・ボックス | easing 設定。中間で一度だけ表示し、前後を省略する変化                                                                        |
| scale0.1~             | テキスト・ボックス | 指定された倍率から開始し、既定値まで戻る                                                                                       |
| scale-0.1             | テキスト・ボックス | 指定された倍率から開始し、一度0まで縮小した後、既定値まで戻る                                                                                       |
| rotate1~              | テキスト・ボックス | Z 軸で反時計回りに回転を加える（1度刻み）                                                                                                     |
| rotate-1~             | テキスト・ボックス | Z 軸で時計回りに回転を加える（1度刻み）                                                                                                    |
| rotate-radius1~       | テキスト・ボックス | rotate の際の回転半径を設定する（1px 刻み）                                                                                 |
| rotateX1~               | テキスト・ボックス | X 軸で回転（1度刻み）                                                                                                                 |
| rotateY1~               | テキスト・ボックス | Y 軸で回転（1度刻み）                                                                                                                 |
| standup               | テキスト・ボックス | 画面奥側に倒れた状態から立上る。                                                                                             |
| hang-down             | テキスト・ボックス | 水平状態から垂れ下がる。                                                                                                     |
| whirl-wind            | テキスト・ボックス | 風に巻かれるように一回転。この項目のみ duration は 1 秒で固定。rotate rotate-radius150 duration3 に相当する。                 |
| whirl-wind2           | テキスト・ボックス | 風に巻かれるように 2 回転。この項目のみ duration は 1 秒で固定。rotate2 rotate-radius150 duration3 に相当する。               |
| scrub                 | テキスト・ボックス | スクロール量とアニメーションの変化量を比例させる。                                                                           |
| pin                   | テキスト・ボックス | 発火地点で要素を固定する(position: fixed;)。                                                                                 |
| box-move-y            | ボックス           | 要素の高さ分、下に移動して所定の位置に収まる                                                                                 |
| box-move-x            | ボックス           | 要素の幅分、左に移動して所定の位置に収まる                                                                                   |
| leave-box-fall        | ボックス           | 要素の高さ分、下に移動して初期位置からずれる。自動で scrub がかかる。                                                        |
| leave-box-rise        | ボックス           | 要素の高さ分、下に移動して初期位置からずれる。自動で scrub がかかる。                                                        |
| leave-box-left        | ボックス           | 要素の幅分、左に移動して初期位置からずれる。自動で scrub がかかる。                                                          |
| leave-box-right       | ボックス           | 要素の幅分、右に移動して初期位置からずれる。自動で scrub がかかる。                                                          |
| marker                | 開発               | 付与したアイテムのマーカーを表示（settings.markers: false の状況で使用。特定要素の動作確認に用いる）。リリース時には削除する |
| thumbnail-delay1~   | サムネイル         | サムネイルのカバーアニメーション発火を遅らせる。末尾の数値は既定値に対する倍率。                                                   |
| repeat                | テキスト・ボックス | （**実験的機能**）アニメーションをエンドレスで繰り返す                                                                       |

## change log

- 3.9.0 20240328
  - **破壊的変更**fall, riseユーティリティをmove-yユーティリティに統合
  - **破壊的変更**left, rightユーティリティをmove-xユーティリティに統合
  - **破壊的変更**box-fall, box-riseユーティリティをbox-move-yユーティリティに統合
  - **破壊的変更**box-left, box-rightユーティリティをbox-move-xユーティリティに統合
  - **破壊的変更**leave-fall, leave-riseユーティリティをleave-yユーティリティに統合
  - **破壊的変更**leave-left, leave-rightユーティリティをleave-xユーティリティに統合
  - **破壊的変更**leave-box-fall, leave-box-riseユーティリティをleave-box-yユーティリティに統合
  - **破壊的変更**leave-box-left, leave-box-rightユーティリティをleave-box-xユーティリティに統合
  - **破壊的変更**scale-down, scale-upユーティリティをscaleユーティリティに統合
  - move-y, move-xユーティリティをpx指定に変更
  - box-move-y, box-move-xユーティリティを倍率指定に変更
  - leave-y, leave-xユーティリティをpx指定に変更
  - leave-box-y, leave-box-xユーティリティを倍率指定に変更
  - scaleユーティリティを倍率指定に変更
  - duration, delay, thumbnail-duration, thumbnail-delayにおいて小数点が使えるように変更
  - 関数setPropsの引数をオブジェクトに変更
  - リファクタリング
  - README修正
- 3.8.0 20240310
  - **破壊的変更**rotate, rotateX, rotateYユーティリティを角度指定に変更
- 3.7.1 20240306
  - 微修正
- 3.7.0 20240305
  - ローディングエフェクト追加
  - README修正
  - package update
- 3.6.0 20240129
  - package update
  - anim.config.json廃止
    - 設定変更はインスタンスの際にプロパティを指定する方式に変更
- 3.5.1 20240128
  - animation.cssをJSファイルに統合
- 3.5.0 20231224
  - package update
  - viteのアップデートに伴いvite.config.js修正
  - a11y
    - テキストアニメーションで分割したテキストをスクリーンリーダーで読み込めるように修正
  - リファクタリング
- 3.4.4 20230913
  - package update
  - viteのアップデートに伴いvite.config.js修正
- 3.4.3 20230728
  - package update
  - ビルドエラーを改善
  - rotate-radiusユーティリティを1px刻みに変更
  - サンプルのディレクトリ構造を若干変更
- 3.4.2 20230607
  - package update
  - viteのアップデートに伴いvite.config.js修正
  - ドキュメント修正
- 3.4.1 20230604
  - package update
  - scrubEndプロパティ追加
  - 軽微なバグを修正
  - ドキュメント修正
- 3.4.0 20230603
  - UniqueSettingsの設定を追加
    - HTMLファイル内に`uniqueSettings`というオブジェクトを作ることで、そのページのみ`anim.config.json`と違う設定を適用することが可能に
  - 正規表現により肥大化していた`collectProps`を整理
    - `root-margin`等、末尾の数値で制御するユーティリティを1%刻みで指定できるように変更
  - サムネイルアニメーションの際、カバーの側にもユーティリティで指定したプロパティが適用されるように変更
    - サムネイルアニメーションでも`root-margin`などが使用可能に
- 3.3.1 20230429
  - 軽微なバグ修正
- 3.3.0 20230425
  - ページ毎に個別に設定を変えられる機能追加
- 3.2.1 20230327
  - リファクタリング
  - package update
- 3.2.0 20230211
  - `fall`, `rise`, `left`, `right`の移動距離を`anim.config.json`で変更できるように変更。
    - `anim.config.json`に moveDistance プロパティ追加
  - スクラブアニメーション機能追加
    - `anim.config.json`に scrub プロパティ追加
    - `scrub`, `leave-`ユーティリティ追加。
  - `pin`ユーティリティ追加。
- 3.1.0 20230209
  - サムネイルの duration と delay を分離して、新たに`thumbnail-delay1~12`ユーティリティを追加。
  - 微細なリファクタリング
- 3.0.0 20230207
  - **破壊的変更**
    - クラス名変更
      - animation-item → box-animation
      - animation-thumbnail → thumbnail-animation
    - animation-target, thumbnail-target 廃止
      - 上記のラッパーは JavaScript による自動生成に変更
    - サムネイルアニメーションの`delay`, `t-amount`廃止
    - `anim.config.json`から thumbnailAmountTime, thumbnailDelayTime プロパティ削除
    - オブジェクトアニメーションをボックスアニメーションに名称変更
    - ボックスアニメーション、サムネイルアニメーションの実装を簡略化
    - ボックスアニメーションに`horizontal-right`ユーティリティ追加
  - ドキュメント修正
- 2.5.0 20230203
  - `blur`ユーティリティ追加
- 2.4.0 20230202
  - クラス構文によるモジュールのカプセル化
  - `vertical`, `vertical-up`, `hang-down`ユーティリティ追加。
  - ドキュメントの修正
- 2.3.0 20230128
  - `typewriter` ユーティリティ、`stepped` ユーティリティ追加
- 2.2.0 20230127
  - `anim.config.json` に `initialTransparency` プロパティ追加
  - ユーティリティに alpha0 追加
  - ファイル名、関数名変更
- 2.1.1 20230126
  - JSDoc 追加
  - 軽微なリファクタリング
- 2.1.0 20230124
  - ページ遷移直後のパフォーマンスを若干改善
  - `standup` ユーティリティ追加
- 2.0.1 20230123
  - 軽微なバグ修正
  - 軽微なリファクタリング
- 2.0.0 20230122
  - **破壊的変更**
    - サムネイルアニメーションの shuffle ユーティリティ廃止
  - `thumbnailAnimation.module.js` のリファクタリング
  - モジュールの整備
  - サムネイルアニメーションに t-amount ユーティリティ追加
  - 関数名、ファイル名、変数名変更
- 1.1.2 20230121
  - ページ遷移直後、スクリプトが実行されるまでテキストが表示されてしまう問題を改善
  - 軽微なリファクタリング
- 1.1.1 20230117
  - ドキュメントの修正
  - package update
- 1.1.0 20230115
  - postcss の追加（css-declaration-sorter, autoprefixer, cssnano）
  - output 設定の変更（vite）
  - `getProps.module.js` のリファクタリング
  - ドキュメントの校正
- 1.0.0 20230114
  - **破壊的変更**
    - thumbnail のクラス名を変更
    - オブジェクトラッパーの delay オプションを廃止
  - 設定項目の調整
  - `duration`, `delay` ユーティリティ追加。
  - ユーティリティに `rotate2`, `rotate-radius`, `whirl-wind`, `whirl-wind2`を追加
- 0.5.0 20230109
  - easing に `linear`, `slowMo` を追加
  - オブジェクトアニメーションのディレイユーティリティ追加
  - カバースライドアニメーション追加
- 0.4.0 20230108
  - 関数をモジュール化
  - オブジェクトアニメーションを実装
  - `autoAlpha`, `rootMargin` をユーティリティ化
  - テキストとオブジェクトで一部初期設定を振り分け

## future tasks

- 肥大化した switch 文の分割&並列処理化
- thumbnail にカバーアクションのバリエーション追加
- リファクタリング
- ドキュメントの整備
- 湯婆婆に名前を奪われるエフェクト
