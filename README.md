# animation.utils.js

## install

1. ルート直下に`settings.json`を格納
2. HTMLで`animation.css`,`animation.utils.js`を読み込む

```html
    <link rel="stylesheet" href="./animation.css">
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
      <div class="animation-item item-rise elastic">

      </div>
    </div>
    <!-- ユーティリティは.animation-item側に記述する -->
  ```

- サムネイルアニメーション
  - `.animation-target`のラッパー内にサムネイルを格納し、`.cover-slide`のクラスを付与する

  ```html
    <div class="animation-target">
      <div class="cover-slide">
        <img src="xxx.jpg" alt="" />
      </div>
      <div class="cover-slide">
        <img src="xxx.jpg" alt="" />
      </div>
    </div>
    <!-- 画像をcover-slideで囲み、animation-target内に配置する -->

    <div class="animation-target delay">
      <div class="cover-slide">
        <img src="xxx.jpg" alt="" />
      </div>
      <div class="cover-slide">
        <img src="xxx.jpg" alt="" />
      </div>
    </div>
    <!-- ユーティリティはanimation-target側に記述する -->
  ```

## utils

|utility|用途|解説|
|---|---|---|
|root-margin10~100|共通|発火地点を個別に設定する。末尾の数字は画面上部からの％（10%刻み）。root-margin100ならブラウザ領域内に入ると同時に発火する。|
|alpha30~100|共通|初期透過度。30, 50, 70, 100の4段階。alpha100なら最初から表示された状態から始まる。|
|shuffle|テキスト|アニメーションの発火順をランダムにする|
|center|テキスト|中央の文字から発火し、左右に波及する。|
|end|テキスト|最後の文字から逆順で発火する|
|edges|テキスト|両端から発火し中央に波及する|
|amount|テキスト|最初の発火から最後の発火までの時間を規定する|
|fall|テキスト|上から下に100px移動する。|
|rise|テキスト|下から上に100px移動する。|
|horizontal|テキスト・オブジェクト|画面右端から規定の位置まで水平移動|
|linear|テキスト・オブジェクト|easing設定。緩急のない直線的な変化|
|back|テキスト・オブジェクト|easing設定。一度オーバーしてから戻る変化|
|bounce|テキスト・オブジェクト|easing設定。終点を境界としてバウンドするような変化|
|elastic|テキスト・オブジェクト|easing設定。終点で収束するバネのような変化|
|slowMo|テキスト・オブジェクト|easing設定。中韓でスローモーションになる変化|
|scale-down|テキスト・オブジェクト|拡大された状態で開始し、既定値まで縮小|
|scale-up|テキスト・オブジェクト|縮小された状態で開始し、既定値まで拡大|
|rotate|テキスト・オブジェクト|Z軸で反時計回りに一回転|
|rotateX|テキスト・オブジェクト|X軸で一回転|
|rotateY|テキスト・オブジェクト|Y軸で一回転|
|whirl-wind|テキスト・オブジェクト|風に巻かれるように一回転|
|whirl-wind2|テキスト・オブジェクト|風に巻かれるように2回転|
|item-fall|オブジェクト|要素の高さ分、下に移動して所定の位置に収まる|
|item-rise|オブジェクト|要素の高さ分、上に移動して所定の位置に収まる|
|item-left|オブジェクト|要素の幅分、左に移動して所定の位置に収まる|
|item-right|オブジェクト|要素の幅分、右に移動して所定の位置に収まる|
|delay|オブジェクト・サムネイル|.animation-targetに指定。ラッパー内の要素を時間差で発火|
|shuffle|オブジェクト・サムネイル|.animation-targetに指定。ラッパー内の要素をランダムな順番でで発火|
|marker|開発|付与したタグのマーカーを表示（markers: falseの状況で使用。特定要素の動作確認に用いる）|
|repeat|テキスト・オブジェクト|[**実験段階**]アニメーションをエンドレスで繰り返す|
|delay1~3|テキスト・オブジェクト|[**実験段階**]多段アニメーションに使用。付与した要素の発火を遅らせる。時間は末尾の数字とitemEffectDurationの乗算となる|

## change log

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

- thumnailsにバリエーション追加
- thumnails実装の再検討
- coverの擬似要素化
- 多段アニメーション
- コードのリファクタリング
- ドキュメントの整備
