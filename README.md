# animation.utils.js

HTML 上でタグにユーティリティクラスを付与するだけで、GSAP によるアニメーションが実装できるライブラリです。

## install

1. ルート直下に`settings.json`を格納
2. HTML で`animation.css`,`animation.utils.js`を読み込む

```html
<link rel="stylesheet" href="./animation.css" />
<script src="./animation.utils.js"></script>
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

## utils

| utility            | 用途                   | 解説                                                                                                                         |
| ------------------ | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| root-margin10~100  | 共通                   | 発火地点を個別に設定する。末尾の数字は画面上部からの％（10%刻み）。root-margin100 ならブラウザ領域内に入ると同時に発火する。 |
| alpha30~100        | 共通                   | 初期透過度。30, 50, 70, 100 の 4 段階。alpha100 なら最初から表示された状態から始まる。                                       |
| duration2~12       | 共通                   | アニメーションに要する時間を長くする。末尾の数字は effectDuration に対する倍率。                                             |
| shuffle            | テキスト               | アニメーションの発火順をランダムにする                                                                                       |
| center             | テキスト               | 中央の文字から発火し、左右に波及する。                                                                                       |
| end                | テキスト               | 最後の文字から逆順で発火する                                                                                                 |
| edges              | テキスト               | 両端から発火し中央に波及する                                                                                                 |
| amount             | テキスト               | 最初の発火から最後の発火までの時間を規定する                                                                                 |
| delay1~12          | テキスト・オブジェクト | アニメーションの発火を遅らせる。末尾の数字は effectDuration に対する倍率。多段アニメーションの際に使用する                   |
| fall               | テキスト               | 上から下に 100px 移動する。                                                                                                  |
| rise               | テキスト               | 下から上に 100px 移動する。                                                                                                  |
| horizontal         | テキスト・オブジェクト | 画面右端から規定の位置まで水平移動                                                                                           |
| linear             | テキスト・オブジェクト | easing 設定。緩急のない直線的な変化                                                                                          |
| back               | テキスト・オブジェクト | easing 設定。一度オーバーしてから戻る変化                                                                                    |
| bounce             | テキスト・オブジェクト | easing 設定。終点を境界としてバウンドするような変化                                                                          |
| elastic            | テキスト・オブジェクト | easing 設定。終点で収束するバネのような変化                                                                                  |
| slowMo             | テキスト・オブジェクト | easing 設定。中韓でスローモーションになる変化                                                                                |
| scale-down         | テキスト・オブジェクト | 拡大された状態で開始し、既定値まで縮小                                                                                       |
| scale-up           | テキスト・オブジェクト | 縮小された状態で開始し、既定値まで拡大                                                                                       |
| rotate             | テキスト・オブジェクト | Z 軸で反時計回りに一回転                                                                                                     |
| rotate2            | テキスト・オブジェクト | Z 軸で反時計回りに 2 回転                                                                                                    |
| rotate-radius05~30 | テキスト・オブジェクト | rotate の際の回転半径を設定する（50px 刻み）                                                                                 |
| rotateX            | テキスト・オブジェクト | X 軸で一回転                                                                                                                 |
| rotateY            | テキスト・オブジェクト | Y 軸で一回転                                                                                                                 |
| whirl-wind         | テキスト・オブジェクト | 風に巻かれるように一回転。この項目のみ duration は 1 秒で固定。rotate rotate-radius15 duration3 に相当する。                 |
| whirl-wind2        | テキスト・オブジェクト | 風に巻かれるように 2 回転。この項目のみ duration は 1 秒で固定。rotate2 rotate-radius15 duration3 に相当する。               |
| item-fall          | オブジェクト           | 要素の高さ分、下に移動して所定の位置に収まる                                                                                 |
| item-rise          | オブジェクト           | 要素の高さ分、上に移動して所定の位置に収まる                                                                                 |
| item-left          | オブジェクト           | 要素の幅分、左に移動して所定の位置に収まる                                                                                   |
| item-right         | オブジェクト           | 要素の幅分、右に移動して所定の位置に収まる                                                                                   |
| cover-slide        | サムネイル             | サムネイルのカバーをスライドさせる                                                                                           |
| delay              | サムネイル             | .animation-target に指定。ラッパー内の要素を時間差で発火                                                                     |
| shuffle            | サムネイル             | .animation-target に指定。ラッパー内の要素をランダムな順番でで発火                                                           |
| marker             | 開発                   | 付与したタグのマーカーを表示（markers: false の状況で使用。特定要素の動作確認に用いる）。リリース時には削除する              |
| repeat             | テキスト・オブジェクト | （**実験段階**）アニメーションをエンドレスで繰り返す                                                                         |

## change log

- 1.0.0 20230114
  - 設定項目の調整
  - duration, delay ユーティリティ追加。それに伴いオブジェクトラッパーの delay オプションを撤廃
  - ユーティリティに rotate2, rotate-radius, whirl-wind, whirl-wind2,を追加
  - thumbnail のクラス名を変更
- 0.5.0 20230109
  - easing に linear, slowMo を追加
  - オブジェクトアニメーションのディレイユーティリティ追加
  - カバースライドアニメーション追加
- 0.4.0 20230108
  - 関数をモジュール化
  - オブジェクトアニメーションを実装
  - autoAlpha, rootMargin をユーティリティ化
  - テキストとオブジェクトで一部初期設定を振り分け

## future tasks

- thumnails にカバーアクションのバリエーション追加
- thumnails 実装の再検討
- コードのリファクタリング
- ドキュメントの整備
