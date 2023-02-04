# animation.utils.js

スクロールに合わせてテキスト、オブジェクト、サムネイルをアニメーションさせるユーティリティです。
アニメーションさせたいタグにクラスを付与するだけでアニメーションを実装できます。
アニメーションライブラリには GSAP を使用しています。

## install

1. ルート直下に`anim.config.json`を格納
2. HTML で`animation.css`,`animation.utils.js`を読み込む

```html
<link rel="stylesheet" href="./animation.css" />
<script type="module" src="./animation.utils.js"></script>
<!-- top-level-awaitを使用しているので type="module"が必須になります -->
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

- オブジェクトアニメーション

  - アニメーションしたい要素を`.animation-target`のラッパーで囲み、`.animation-item`のクラスを付与する

  ```html
  <div class="animation-target">
    <div class="animation-item">
      <!-- コンテンツ -->
    </div>
  </div>
  <!--
      .animation-itemをanimation-targetで囲む
      animation-targetが所定の位置に到達すると発火する
     -->

  <div class="animation-target flex">
    <div class="animation-item item-rise elastic"></div>
  </div>
  <!-- ユーティリティは.animation-item側に記述する -->
  ```

- サムネイルアニメーション

  - `.thumbnail-target`のラッパー内にサムネイルを格納し、`.animation-thumbnail`のクラスを付与する

  ```html
  <div class="thumbnail-target">
    <div class="animation-thumbnail">
      <img src="xxx.jpg" alt="" />
    </div>
    <div class="animation-thumbnail">
      <img src="xxx.jpg" alt="" />
    </div>
  </div>
  <!-- 画像をanimation-thumbnailで囲み、thumbnail-target内に配置する -->

  <div class="thumbnail-target delay">
    <div class="animation-thumbnail">
      <img src="xxx.jpg" alt="" />
    </div>
    <div class="animation-thumbnail">
      <img src="xxx.jpg" alt="" />
    </div>
  </div>
  <!-- delayオプションはthumbnail-target側に記述する -->
  ```

## configuration

ルート直下に格納された`anim.config.json`で設定をカスタマイズできます。

| param                          | description                                                                                                                                                                                                                               | default    |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| **共通**                       |
| backConfig                     | easing に .back を指定した際の揺り戻しの大きさ。                                                                                                                                                                                          | 4          |
| effectDuration                 | アニメーションの始動から終了までにかかる時間(単位：秒) <br>delay ユーティリティ、duration ユーティリティはこの値が基準となる。                                                                                                            | 0.3        |
| elasticConfig                  | easing に .elastic を指定した際の振幅と周波数。                                                                                                                                                                                           | [1, 0.2]   |
| initialTransparency            | デフォルトの透過度。                                                                                                                                                                                                                      | 0          |
| rootMargin                     | 発火地点。                                                                                                                                                                                                                                | "top 80%"  |
| scaleDownFrom                  | .scale-down を指定した際の初期拡大値。                                                                                                                                                                                                    | 5          |
| slowMoConfig                   | easing に slowMo を指定した際の減速度と変化の大きさ。<ul><li>第 1 引数：大きいほど減速度が急角度になります。1 で直角。</li><li>第 2 引数：大きいほど減速時の動きが緩やかになります。1 で水平、1 より大きいと戻りが発生します。</li> </ul> | [0.7, 0.7] |
| **テキストアニメーション**     |                                                                                                                                                                                                                                           |            |
| textAmountTime                 | amount が指定された際に最後の文字が動き出すまでにかかる時間。(単位：秒)<br>個々の文字同士のラグは amount÷ 文字数になります。                                                                                                              | 2          |
| textDelayTime                  | 通常時、次の文字が動き出すまでのラグ(単位：秒)                                                                                                                                                                                            | 0.03       |
| markers                        | 開発用。true にするとすべてのアニメーション発火地点のマーカーが画面上に表示される。                                                                                                                                                       | false      |
| **オブジェクトアニメーショ**ン |                                                                                                                                                                                                                                           |            |
| itemMarkers                    | 開発用。true にするとすべてのアニメーション発火地点のマーカーが画面上に表示される。                                                                                                                                                       | false      |
| **サムネイルアニメーション**   |
| coverColor                     | サムネイルにかけるカバーの色                                                                                                                                                                                                              | "#6785c1"  |
| thumbnailDelayTime             | .thumbnail-target に .delay を付与したときの遅延時間                                                                                                                                                                                      | 0.2        |
| thumbnailAmountTime            | .thumbnail-target に .t-amount を付与した際、最後のサムネイルが発火するまでの時間                                                                                                                                                         | 1          |

## utils

| utility            | 用途                   | 解説                                                                                                                         |
| ------------------ | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| root-margin10~100  | 共通                   | 発火地点を個別に設定する。末尾の数字は画面上部からの％（10%刻み）。root-margin100 ならブラウザ領域内に入ると同時に発火する。 |
| alpha0~100         | 共通                   | 初期透過度。0, 30, 50, 70, 100 の 4 段階。alpha100 なら最初から表示された状態から始まる。                                    |
| duration2~12       | 共通                   | アニメーションに要する時間を長くする。末尾の数字は effectDuration に対する倍率。                                             |
| shuffle            | テキスト               | アニメーションの発火順をランダムにする                                                                                       |
| center             | テキスト               | 中央の文字から発火し、左右に波及する。                                                                                       |
| end                | テキスト               | 最後の文字から逆順で発火する                                                                                                 |
| edges              | テキスト               | 両端から発火し中央に波及する                                                                                                 |
| amount             | テキスト               | 時間内にすべてのアニメーションを発火させる                                                                                   |
| fall               | テキスト               | 上から下に 100px 移動する。                                                                                                  |
| rise               | テキスト               | 下から上に 100px 移動する。                                                                                                  |
| blur               | テキスト               | 初期状態にぼかしを入れる。                                                                                               |
| typewriter         | テキスト               | タイプライターで文字を打つようなエフェクト。                                                                                 |
| delay1~12          | テキスト・オブジェクト | アニメーションの発火を遅らせる。末尾の数字は effectDuration に対する倍率。多段アニメーションの際に使用する                   |
| vertical           | テキスト・オブジェクト | 画面上端から規定の位置まで垂直移動                                                                                           |
| vertical-up        | テキスト・オブジェクト | 画面下端から規定の位置まで垂直移動                                                                                           |
| horizontal         | テキスト・オブジェクト | 画面右端から規定の位置まで水平移動                                                                                           |
| linear             | テキスト・オブジェクト | easing 設定。緩急のない直線的な変化                                                                                          |
| back               | テキスト・オブジェクト | easing 設定。一度オーバーしてから戻る変化                                                                                    |
| bounce             | テキスト・オブジェクト | easing 設定。終点を境界としてバウンドするような変化                                                                          |
| elastic            | テキスト・オブジェクト | easing 設定。終点で収束するバネのような変化                                                                                  |
| slowMo             | テキスト・オブジェクト | easing 設定。中間でスローモーションになる変化                                                                                |
| stepped            | テキスト・オブジェクト | easing 設定。中間で一度だけ表示し、前後を省略する変化                                                                        |
| scale-down         | テキスト・オブジェクト | 拡大された状態で開始し、既定値まで縮小                                                                                       |
| scale-up           | テキスト・オブジェクト | 縮小された状態で開始し、既定値まで拡大                                                                                       |
| rotate             | テキスト・オブジェクト | Z 軸で反時計回りに一回転                                                                                                     |
| rotate2            | テキスト・オブジェクト | Z 軸で反時計回りに 2 回転                                                                                                    |
| rotate-radius05~30 | テキスト・オブジェクト | rotate の際の回転半径を設定する（50px 刻み）                                                                                 |
| rotateX            | テキスト・オブジェクト | X 軸で一回転                                                                                                                 |
| rotateY            | テキスト・オブジェクト | Y 軸で一回転                                                                                                                 |
| standup            | テキスト・オブジェクト | 画面奥側に倒れた状態から立上る。                                                                                             |
| hang-down          | テキスト・オブジェクト | 水平状態から垂れ下がる。                                                                                                     |
| whirl-wind         | テキスト・オブジェクト | 風に巻かれるように一回転。この項目のみ duration は 1 秒で固定。rotate rotate-radius15 duration3 に相当する。                 |
| whirl-wind2        | テキスト・オブジェクト | 風に巻かれるように 2 回転。この項目のみ duration は 1 秒で固定。rotate2 rotate-radius15 duration3 に相当する。               |
| item-fall          | オブジェクト           | 要素の高さ分、下に移動して所定の位置に収まる                                                                                 |
| item-rise          | オブジェクト           | 要素の高さ分、上に移動して所定の位置に収まる                                                                                 |
| item-left          | オブジェクト           | 要素の幅分、左に移動して所定の位置に収まる                                                                                   |
| item-right         | オブジェクト           | 要素の幅分、右に移動して所定の位置に収まる                                                                                   |
| delay              | サムネイル             | .thumbnail-target に指定。サムネイルの表示に時間差をつける                                                                   |
| shuffle            | サムネイル             | .thumbnail-target に指定。サムネイルをランダムな順番で表示する                                                               |
| marker             | 開発                   | 付与したアイテムのマーカーを表示（settings.markers: false の状況で使用。特定要素の動作確認に用いる）。リリース時には削除する |
| repeat             | テキスト・オブジェクト | （**試験運用**）アニメーションをエンドレスで繰り返す                                                                         |

## change log

- 3.0.0 20230204
  - **破壊的変更**
    - animation-target, thumbnail-target廃止
      - 上記のラッパーはJavaScriptによる自動生成に変更
    - サムネイルアニメーションの`delay`, `t-amount`廃止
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

- thumbnail にカバーアクションのバリエーション追加
- リファクタリング
- ドキュメントの整備
- 湯婆婆に名前を奪われるエフェクト
- object, thumbnail における target ラッパーの自動生成
