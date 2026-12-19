# animation.utils.js

スクロールに合わせてテキスト、ボックス、サムネイルをアニメーションさせるユーティリティです。
アニメーションさせたい要素にクラスを付与するだけでアニメーションを実装できます。
アニメーションライブラリには GSAP を使用しています（権利の帰属は [GSAP の権利とライセンス](#gsap-の権利とライセンス) を参照）。

## サンプル

実際の動きと各ユーティリティの使い方は、サンプルサイトで確認できます。

**[https://animation-utils-gsap.vercel.app/](https://animation-utils-gsap.vercel.app/)**

- [Showcase](https://animation-utils-gsap.vercel.app/showcase.html)：ユーティリティを組み合わせて作ったページの例
- [Text](https://animation-utils-gsap.vercel.app/text.html) / [Box](https://animation-utils-gsap.vercel.app/box.html) / [Wipe](https://animation-utils-gsap.vercel.app/wipe.html)：アニメーションごとのリファレンス
- [Control](https://animation-utils-gsap.vercel.app/control.html)：JavaScript からの操作
- [Settings](https://animation-utils-gsap.vercel.app/settings.html)：設定項目の一覧

## install

`animation.utils.js` に GSAP は含まれていません。GSAP 3 を別に読み込んで使います。

### バンドラーを使わない場合

1. `animation.utils.js` を任意の場所に格納する
2. HTML の `<head>` に、GSAP の読み込み先を指定する import map を書く
3. 任意のJSファイルで`animation.utils.js`から`AnimationUtils`をインポートしてインスタンス
4. `AnimationUtils`をインスタンスしたJSファイルをHTMLで読み込む

```html
<!-- import map は、ほかの <script type="module"> より前に書く -->
<script type="importmap">
  {
    "imports": {
      "gsap": "https://cdn.jsdelivr.net/npm/gsap@3.13.0/index.js",
      "gsap/": "https://cdn.jsdelivr.net/npm/gsap@3.13.0/"
    }
  }
</script>
<script type="module" src="./path/index.js"></script>
<!-- モジュールを使用しているので type="module"が必須になります -->
```

```JavaScript
//  index.js
import { AnimationUtils } from "./path/animation.utils.js";
new AnimationUtils()
```

### バンドラーを使う場合

Vite などのバンドラーを使う場合、import map は不要です。npm で GSAP をインストールすれば、そのまま使われます。

```sh
npm install gsap
```

### 自分のアニメーションにも GSAP を使う場合

同じ `gsap` をインポートすれば、二重に読み込まずに使えます。

```JavaScript
//  index.js
import { gsap } from "gsap";
import { AnimationUtils } from "./path/animation.utils.js";
new AnimationUtils();
```

### 読み込み直後のチラ見えを防ぐ

ページを隠す CSS はスクリプトの実行後に追加されるため、それまでの一瞬だけページが見えてしまうことがあります。`<head>` に次の記述を加えると、最初からページを隠しておけます。

```html
<style>
  body { opacity: 0; animation: au-reveal-fallback 0s 5s forwards; }
  @keyframes au-reveal-fallback { to { opacity: 1; } }
</style>
<noscript><style>body { opacity: 1; animation: none; }</style></noscript>
```

- スクリプトが動き始めると、ローディング画面またはページが表示されます。
- スクリプトを読み込めなかった場合でも、5 秒たつとページが表示されます（秒数は `5s` を変えて調整できます）。
- JavaScript が無効な環境では、`<noscript>` の記述によりそのまま表示されます。

## usage

ユーティリティには接頭辞 `au-` を付けて記述します（例：`au-delay1`）。接頭辞は設定 `classPrefix` で変更できます。

- テキストアニメーション

  - テキストアニメーションを行いたいタグに`.text-animation`のクラスを付与する

  ```html
  <p class="text-animation">Lorem ipsum dolor sit amet.</p>
  <!-- テキストを含んでいればタグは何でも良い -->

  <p class="text-animation au-move-y au-scale">Lorem ipsum dolor sit amet.</p>
  <!-- ユーティリティは text-animation に続けて記述する -->
  ```

  - `.text-animation`の中に`.text-animation`を入れ子にすると、内側の要素は外側とは別に、内側のユーティリティでアニメーションする

  ```html
  <p class="text-animation">
    Lorem ipsum <span class="text-animation au-delay2 au-scale">dolor</span> sit amet.
  </p>
  <!-- dolor だけが遅れて、拡大しながら表示される -->
  ```

  - 英単語は途中で改行されないように `.au-word` でまとめられる。`Anima<span>tion</span>` のように単語の途中に要素がある場合は、要素ごと `.au-word` で囲まれる（子セレクタ `>` で要素を指定している CSS は効かなくなるので注意）。空白や和文を含む要素は囲まれない

- ボックスアニメーション

  - `.box-animation`のクラスを付与すると自動的に`.au-animation-target`でラップされる。

  ```html
  <div class="box-animation">
    <!-- コンテンツ -->
  </div>

  <!-- ↓↓↓ラッパーが自動生成される↓↓↓ -->

  <div class="au-animation-target">
    <div class="box-animation">
      <!-- コンテンツ -->
    </div>
  </div>
  <!-- au-animation-target が所定の位置に到達すると発火する -->

  <div class="au-animation-target flex">
    <div class="box-animation au-box-move-y au-elastic"></div>
  </div>
  <!-- ユーティリティは .box-animation 側に記述する -->
  ```

- ボックスグループ（子要素を順番に動かす）

  - 親の要素に`.box-group`を付けると、直下の子要素が 1 つずつ時間差で現れる。ユーティリティは親に書き、すべての子要素に効く。
  - 子要素はそれぞれ自分の位置で発火する。同じときに発火した子要素（横に並んだもの、最初の画面に見えているものなど）だけが、`boxDelayTime`（初期値 0.15 秒）の間隔で順番に動く。縦 1 列に並ぶスマートフォンでは、画面に入った子要素から順に現れる。
  - `center` / `end` / `edges` / `shuffle` / `amount` は、同じときに発火した子要素の並びに効く。間隔は `au-boxDelayTime300`（ミリ秒）で個別に変えられる。
  - `scrub`（`leave-` を含む）では順番にずらさず、子要素ごとにスクロールに合わせて動く。
  - `.box-animation` / `.text-animation` / `.wipe` / `.box-group` の付いた子要素は、それぞれのアニメーションで動き、順番には加わらない。
  - 子要素は包まない（`ul > li` やグリッドのレイアウトはそのまま）。

  ```html
  <ul class="box-group au-move-y au-back">
    <li>カード1</li>
    <li>カード2</li>
    <li>カード3</li>
  </ul>
  ```

- ワイプアニメーション

  - `.wipe`のクラスを付与すると自動的にアイテムが`.au-wipe-item`でラップされる

  ```html
  <div class="wipe">
    <img src="xxx.jpg" alt="" />
  </div>

  <!-- ↓↓↓ラッパーとカバーが自動生成される↓↓↓ -->

  <div class="wipe">
    <div class="au-wipe-wrapper">
      <div class="au-wipe-item">
        <img src="xxx.jpg" alt="" />
      </div>
      <div class="au-cover"></div>
    </div>
  </div>

  <div>
    <div class="wipe">
      <img src="xxx.jpg" alt="" />
    </div>
    <div class="wipe au-delay1">
      <img src="xxx.jpg" alt="" />
    </div>
    <div class="wipe au-delay2">
      <img src="xxx.jpg" alt="" />
    </div>
  </div>
  <!-- 時間差をつけたいときはwipeに個別にdelayユーティリティを付与する -->
  ```

## 発火地点

要素が画面によく入ったところで発火します（設定 `rootMargin: 'auto'`）。

- 要素の**中心**が、画面の上から 75% の位置に来たら発火します。画面の半分までの高さの要素なら、全体が見えてから動きます。
- それより背の高い要素は、**上端**が 50% の位置に来た時点で発火します。
- 最初の画面に入っている要素（上端が 80% の位置より上にあるもの）は、スクロールを待たずに発火します。
- ページの末尾にあって上の位置まで来られない要素は、ページの終わりの少し手前で発火します。

位置を自分で決めたいときは、要素ごとに `au-root-margin60` を付けるか、設定の `rootMargin` を数値にします。どちらも要素の**上端**が基準です。横に並べた高さの違う要素を同時に動かしたいときも、同じ `au-root-margin` を付けてください。

## 画面幅ごとのユーティリティ

ユーティリティの前に `sp:` か `pc:` を付けると、狭い画面だけ、または広い画面だけで効かせられます。すべてのユーティリティに付けられ、テキスト・ボックス・ワイプのどれでも使えます。

| 書き方 | 効く画面幅（初期設定） |
| --- | --- |
| `au-sp:delay0` | 768px 未満 |
| `au-pc:flip` | 768px 以上 |

```HTML
<!-- 横に並ぶときだけ時間差をつける (縦に並ぶ画面では、ただの遅れになるため) -->
<div class="box-animation au-move-y au-delay1 au-sp:delay0">...</div>

<!-- 画面幅で動きを入れ替える -->
<div class="box-animation au-pc:flip au-sp:move-y">...</div>
```

- 境目の幅は、設定の `breakpoint` で変えられます。サイトの CSS のメディアクエリに合わせてください。
- `sp:` / `pc:` の付いたものは、書いた順番によらず、付いていないものより優先されます。
- `au-flip au-sp:move-y` のように違う項目を足すと、両方の動きが重なります。動きを入れ替えるときは、上の例のように両方に付けてください。
- 画面幅はアニメーションを設定するときに 1 度だけ調べます。途中で画面幅が変わっても、読み込み直すまでは切り替わりません。

## 要素ごとの操作

`get()` で要素ごとのコントローラーを取得すると、アニメーションを一時停止・再開などできます。対象は `.text-animation`、`.box-animation`、`.wipe` の要素と、`.box-group` の要素・その子要素です。`.box-group` の要素を指定すると、子要素をまとめて操作できます（子要素ごとのコントローラーは `members` で取得できます）。

アニメーションはローディングが終わってから設定されるので、`ready` を待ってから `get()` を呼んでください。

```JavaScript
const au = new AnimationUtils();
await au.ready;

const hero = au.get("#hero"); // 要素かセレクタ。見つからなければ undefined
hero?.pause();
```

| メソッド・プロパティ | 内容 |
| --- | --- |
| `pause()` | その場で止める。`play()` するまでスクロールしても動かない（発火前なら発火地点を通っても発火しない） |
| `play()` | 止めたところから再開する。止めている間に発火地点を通り過ぎていれば、そこから再生する |
| `restart()` | 最初から再生し直す |
| `destroy()` | その要素のアニメーションを破棄し、アニメーションが終わった状態にする |
| `paused` | `pause()` で止めているか |
| `playing` | 今まさに動いているか |
| `progress` | 進み具合（0〜1）。`repeat` の場合は今の 1 回分 |
| `scrub` | scrub（スクロール量に連動）のアニメーションか |
| `destroyed` | 破棄済みか |
| `element` | 対象の要素 |

- メソッドはコントローラー自身を返すので、`hero.pause().restart()` のようにつなげて書けます。
- scrub のアニメーションは、`pause()` でスクロールへの連動を止めて今の姿で固定します。`play()` と `restart()` は連動を戻し、今のスクロール位置の姿に移ります。
- `repeat` で繰り返すアニメーションも `pause()` で止められます。
- `AnimationUtils` の `destroy()` のあとは、取得済みのコントローラーを操作しても何も起きません。

## 6.x からの移行

7.0.0 から、発火地点の既定値が「上端が画面の 80% の位置」から、要素の高さに合わせて決まる `'auto'` に変わりました。多くの要素は、今までより少し遅く発火します。以前のタイミングに戻すには、`rootMargin` を指定します。

```JavaScript
new AnimationUtils({ rootMargin: 80 });
```

設定の `rootMargin` や `au-root-margin` ですでに数値を指定しているところは、今までどおり動きます。

## 4.x からの移行

5.0.0 から、ユーティリティと自動生成されるクラスに接頭辞（既定値 `au-`）が付くようになりました。Tailwind CSS などの `delay-100` や `duration-300` といったクラスが、誤ってユーティリティとして解釈されないようにするためです。

| | 4.x | 5.0.0 |
| --- | --- | --- |
| ユーティリティ | `delay1` `move-y` | `au-delay1` `au-move-y` |
| 自動生成クラス | `.char` `.cover` `.wipe-item` `.wipe-wrapper` `.animation-target` | `.au-char` `.au-cover` `.au-wipe-item` `.au-wipe-wrapper` `.au-animation-target` |
| 基本クラス | `text-animation` `box-animation` `wipe` | 変更なし |

テキストアニメーションでは、新たに次のクラスが自動生成されます。

- `.au-word`：英数字の単語のまとまり。単語の途中で改行されないようにする
- `.au-sr-text`：スクリーンリーダー用の、視覚的に隠したテキスト

HTML をすぐに書き換えられない場合は、`legacyClassNames: true` を指定すると 4.x の書き方もそのまま動きます。このとき自動生成される要素には旧クラス名も付くため、旧クラス名に当てた CSS も引き続き効きます。

```JavaScript
new AnimationUtils({ legacyClassNames: true });
```

## configuration

`AnimationUtils`をインスタンスする際にプロパティを指定することで設定をカスタマイズできます。

| param | description | default |
| ------ | ----------- | ------- |
| **共通** | すべてのアニメーションに関わる設定 | - |
| classPrefix | ユーティリティと自動生成クラスの接頭辞。 | "au-" |
| legacyClassNames | true にすると 4.x までの接頭辞なしの書き方も受け付ける（移行用）。 | false |
| breakpoint | 画面幅ごとのユーティリティの境目（px）。画面幅がこの値未満なら `au-sp:`、以上なら `au-pc:` が効く（[画面幅ごとのユーティリティ](#画面幅ごとのユーティリティ) を参照）。 | 768 |
| useLoading | ローディング画面を表示する。 | false |
| backConfig | easing に .back を指定した際の揺り戻しの大きさ。 | 4 |
| duration | アニメーションの始動から終了までにかかる時間(単位：秒)。delay ユーティリティ、duration ユーティリティはこの値が基準となる。 | 0.6 |
| elasticConfig | easing に .elastic を指定した際の振幅と周期。振幅が大きいほど大きく揺れ、周期が小さいほど細かく揺れる。 | [1, 0.2] |
| initialTransparency | 動き始めの不透明度。0 で透明な状態から、1 で最初から表示された状態から始まる。 | 0 |
| rootMargin | 発火地点。`'auto'` は要素の高さに合わせて、画面によく入ってから発火する（[発火地点](#発火地点) を参照）。数値にすると、オブジェクトの上端が画面上部から n% の位置まで来たら発火する。 | 'auto' |
| scaleDownFrom | scale ユーティリティで数値を指定しなかった際の初期倍率。 | 5 |
| scrub | scrub を指定した際の遅延時間。false にすると scrub が解除される。 | 0.3 |
| scrubEnd | scrub を指定した際にアニメーションが終了するまでに要するスクロール量(単位：px)。文字列を指定した場合は ScrollTrigger の end としてそのまま使われる(例：`"+=100%"`)。 | 300 |
| slowMoConfig | easing に slowMo を指定した際の減速度と変化の大きさ。第 1 引数は大きいほど減速度が急角度になります（1 で直角）。第 2 引数は大きいほど減速時の動きが緩やかになります（1 で水平、1 より大きいと戻りが発生）。 | [0.7, 0.7] |
| **テキストアニメーション** | テキストアニメーションの設定 | - |
| markers | 開発用。true にするとすべてのアニメーション発火地点のマーカーが画面上に表示される。 | false |
| moveDistance | move-x, move-y で数値を設定しなかった際のデフォルトの移動距離(単位：px) | 100 |
| textAmountTime | amount が指定された際に最後の文字が動き出すまでにかかる時間。(単位：秒)。個々の文字同士のラグは amount÷ 文字数になります。 | 2 |
| textDelayTime | 通常時、次の文字が動き出すまでのラグ(単位：秒) | 0.03 |
| **ボックスアニメーション** | ボックスアニメーションの設定 | - |
| boxDelayTime | ボックスグループ（`.box-group`）で、次の子要素が動き出すまでの間隔(単位：秒) | 0.15 |
| boxMarkers | 開発用。true にするとすべてのアニメーション発火地点のマーカーが画面上に表示される。 | false |
| **ワイプアニメーション** | ワイプアニメーションの設定 | - |
| coverColor | ワイプにかけるカバーの色 | "#eaeaea" |
| delay | ワイプの発火を遅らせる時間(単位：秒)。delay ユーティリティを指定した場合はそちらが優先される。 | 0 |
| initialScale | アイテムの初期倍率。この倍率で出現し、等倍に縮小する。 | 1.2 |
| lines | stripeユーティリティ使用時のデフォルトの本数 | 5 |
| angle | 通常時、stripeの際にカバーが走る角度 | 0 |
| division | windmillユーティリティ使用時のデフォルトの羽の数 | 1 |
| rings | rippleユーティリティ使用時のデフォルトの輪の数 | 1 |
| particles | 画像で描くパーティクルを名前で登録する。組み込みのパーティクル（sakura など）の名前で書くと、そのパーティクルを上書きする（[画像で描くパーティクル](#画像で描くパーティクル) を参照） | {} |
| **ローディング画面** | ローディング画面の設定 | - |
| loadingType | ローディング画面の種類。`"default"`（数字の上で図形が伸び縮みする）/ `"bar"`（読み込みの進み具合に合わせて線が伸びる）/ `"dots"`（3つの点が順に跳ねる。数字は出さない）/ `"ring"`（読み込みの進み具合に合わせて円が塗られる）/ `"ripple"`（中心から輪が広がる。数字は出さない）/ `"logo"`（`loadingImage` の画像の上を光沢が走り、その下に線を伸ばす） | "default" |
| loadingImage | `loadingType: "logo"` のときに中央に出す画像（ロゴなど）の URL。指定しないと `"logo"` は使えず、`"default"` になる | "" |
| backgroundColor | ローディング画面の背景色 | "#070f26" |
| progressColor | 進捗(%)の文字色 | "#fff" |
| progressBarColor | ローダーの図形・線・点の色 | "#0072bc" |
| progressAccentColor | ローダーの2色目（default：図形の変化先の色、bar・ring：下地と流れる光の色、dots：跳ねた点の色、ripple：広がった輪の色、logo：光沢と線の下地の色） | "#fff" |
| styles | 生成する CSS の上書き。`common` / `animationTypes` / `pace` ごとに、プロパティをキャメルケースで指定する。指定したプロパティだけが既定値に上書きされる。 | - |
| animations | ローディングアニメーションの上書き。`loading` に `duration`(秒) / `timing` / `iterations` / `keyframes`(キーは %)を指定する。 | - |

```JavaScript
new AnimationUtils({
  useLoading: true,
  loadingType: 'bar',
  backgroundColor: '#000',
  progressBarColor: 'tomato',
  styles: {
    pace: { progress: { fontSize: '2em' } },
  },
  animations: {
    loading: { duration: 3 },
  },
});
```

ローディング画面の色は CSS 変数（`--au-loading-bg` / `--au-loading-text` / `--au-loading-item` / `--au-loading-accent`、接頭辞は `classPrefix`）で渡しているので、CSS から上書きすることもできます。`logo` の画像も `--au-loading-image`（例：`url("./logo.svg")`）で指定できます。

`logo` の画像は、読み込まれるまで表示されません（その間は線だけが出ます）。SVG などの軽い画像を使い、`<head>` で先に読み込んでおくと、すぐに表示されます。

```HTML
<link rel="preload" as="image" href="./logo.svg" />
```

```CSS
:root {
  --au-loading-bg: #000;
}
```

`styles.pace` と `animations.loading` は、選んだ `loadingType` のスタイルの上に重なります。`styles.pace` のキーは `base` / `progress` / `progressBefore` / `progressAfter` / `progressInner` / `activity` などです（`src/scripts/modules/styles/styleGenerator.js` の `PACE_SELECTORS` を参照）。

### 画像で描くパーティクル

設定の `particles` に名前と画像を登録すると、その名前のユーティリティで、画像の粒が吹き抜けるワイプを使えます。書き方は `sakura` などと同じで、末尾の数字で粒の数を変えられます。

```JavaScript
new AnimationUtils({
  particles: {
    // 青と黄色の蝶が羽ばたきながら横切る
    butterfly: {
      images: ['./images/butterfly-blue.svg', './images/butterfly-yellow.svg'],
      motion: 'flap',
      veil: '#e3f1dc',
      count: 60,
      size: 0.25,
    },
  },
});
```

```HTML
<div class="wipe au-butterfly">...</div>
<div class="wipe au-butterfly40">...</div>
```

| 項目 | 内容 | 初期値 |
| --- | --- | --- |
| images | 粒に使う画像の URL。配列で複数指定すると、粒ごとに順に割り当てる。1 つなら文字列でもよい。新しく登録するときは必須 | - |
| motion | 動き。`"flutter"`（ひらひら裏返りながら回って落ちる。sakura の動き）/ `"flap"`（羽ばたきながら横に飛ぶ。chidori の動き）/ `"swim"`（傾かずに一直線に横へ進む。gyogun の動き）/ `"roll"`（進んだ距離のぶんだけ回りながら、緩い坂を転がる。donguri の動き）/ `"bounce"`（進む向きに回りながら、地面でつぶれて弾む。ボール向き。temari の動き）/ `"hop"`（頭を上にしたまま、着地でためてから跳ねる。カエルやうさぎなどの生き物向き。kaeru の動き） | "flutter" |
| veil | 中身の切り替えを隠す幕の色 | coverColor の値 |
| count | 粒の数（正方形の枠のときの数。上限 400）。sakura などと同じく、横長・縦長の枠では長い辺 ÷ 短い辺の倍率で増える | 120 |
| size | 粒の大きさ。枠の短い辺に対する割合で、画像の長い辺がこの大きさになる（粒ごとに 0.6〜1.2 倍のばらつきが付く） | 0.2 |
| direction | 進む向き。`"right"`（左から右へ）/ `"left"`（右から左へ。画像を左右反転して描く）。画像は右向きに描いておく | "right" |

- 名前は英小文字で、ハイフンで区切れます（`yuki-hana` など）。末尾の数字は粒の数として読むので、名前に数字は使えません。`stripe` / `windmill` / `ripple` / `delay` / `duration` / `root-margin` / `replay` / `season` と、`deg` で終わる名前は、ほかのユーティリティと重なるので使えません。使えない名前や読めない値はコンソールに警告を出して無視します。
- `sakura` / `icho` / `momiji` / `chidori` / `gyogun` / `bara` / `yuri` / `himawari` / `yuki` / `donguri` / `temari` / `kaeru` の名前で書くと、組み込みのパーティクルの指定した項目だけを上書きします（`particles: { sakura: { veil: '#fff' } }` など）。`images` を指定すると、組み込みの形の代わりにその画像で描きます。
- 画像は、ページの読み込み（ローディング画面）が終わってから読み込み始めるので、ローディングの時間は延びません。読み込むのは、そのページの `wipe` で使っている種類の画像だけです（`au-sp:` / `au-pc:` で分けた場合は、今の画面幅で使う種類だけ）。サイト共通の設定に多くの種類を登録しても、使わないページでは通信しません。ワイプが始まるまでに読み込めなかった画像の粒は描かず、幕だけで中身を切り替えます（`replay` で再生し直すときには描かれます）。SVG などの軽い画像を使い、`<head>` で先に読み込んでおくと確実です（`<link rel="preload" as="image" href="./images/butterfly-blue.svg" />`）。
- 画像の縦横比はそのまま保ちます。`width` / `height` 属性の無い SVG は大きさが分からないことがあり、その場合は正方形として描きます。SVG には `width` と `height` を書いておいてください。
- 画像は始めに 1 度だけ粒の大きさで描き直してから使うので、大きな画像を指定しても、飛んでいる間の重さは変わりません。
- 7.5.0 での設定名 `blizzards` も、`particles` と同じ意味で使えます。新しく書くときは `particles` を使ってください。
- `uniqueSettings` の `particles` は、インスタンス生成時の `particles` に名前ごとに重なります（ページ固有の設定で 1 種類だけ足せます）。

## utils

下の表では接頭辞を省略しています。実際には `au-root-margin50` のように接頭辞を付けて記述してください。

| utility | 用途 | 解説 |
| ------- | --- | ---- |
| sp:～ / pc:～ | 共通 | 他のユーティリティの前に付けて、画面幅が狭いとき / 広いときだけ効かせる（例：`au-sp:delay0`）。[画面幅ごとのユーティリティ](#画面幅ごとのユーティリティ) を参照 |
| root-margin0~100 | 共通 | 発火地点を個別に設定する。要素の上端が、画面上部から末尾の数字（％、1%刻み）の位置に来たら発火する。root-margin100 ならブラウザ領域内に入ると同時に発火する。 |
| alpha0~100 | 共通 | 初期不透明度（1%刻み）。alpha100 なら最初から表示された状態から始まる。 |
| duration2~ | 共通 | アニメーションに要する時間を長くする。末尾の数字は duration に対する倍率 |
| shuffle | テキスト・ボックスグループ | アニメーションの発火順をランダムにする |
| center | テキスト・ボックスグループ | 中央の文字（子要素）から発火し、左右に波及する。 |
| end | テキスト・ボックスグループ | 最後の文字（子要素）から逆順で発火する |
| edges | テキスト・ボックスグループ | 両端から発火し中央に波及する |
| amount | テキスト・ボックスグループ | 時間内にすべてのアニメーションを発火させる |
| textDelayTime1~ | テキスト | 次の文字が動き出すまでのラグを個別に設定する。**単位はミリ秒**（textDelayTime50 で 0.05 秒）。設定の textDelayTime（単位：秒）より優先される。 |
| typewriter | テキスト | タイプライターで文字を打つようなエフェクト。打鍵間隔は textDelayTime の 7 倍（初期値 0.21 秒）で、`textDelayTime120` のように個別に変えられる。duration を変えると、1 文字ずつ縮む速さが変わる。ほかのユーティリティは、書いた順番によらず typewriter より優先される。ボックス（`.box-animation` / `.box-group`）では効かない |
| boxDelayTime1~ | ボックスグループ | 次の子要素が動き出すまでの間隔を個別に設定する。**単位はミリ秒**（boxDelayTime300 で 0.3 秒）。設定の boxDelayTime（単位：秒）より優先される。 |
| steal1~ | テキスト | 表示された文字が 1 文字ずつ剥がれて宙に舞い、見えない一点に吸い込まれる。1 文字だけが残り、最後に中央へ移動する。末尾の数字は残す文字の番号（空白は数えない。数字なしはランダムに選んだ文字。ページを開くたびに変わる）。1 文字の所要時間は duration の 5 倍、次の文字までの間隔は textDelayTime の 5 倍。剥がれる順番はランダムで、center・end・edges でも変えられる。文字サイズの約 3 倍の高さまで舞い上がるので、上に余白をとる。移動やイージングなど、ほかの動きのユーティリティとは併用できない |
| blur | テキスト・ボックス | 初期状態にぼかしを入れる。 |
| delay1~ | テキスト・ボックス | アニメーションの発火を遅らせる。末尾の数字は duration に対する倍率。多段アニメーションの際に使用する |
| move-y / move-y-1~ | テキスト・ボックス | moveDistance で指定した距離(初期値：100px) 下から上がってきて、所定の位置に収まる。末尾の数字は距離（px）。マイナスの値（move-y-100 など）にすると上から下りてくる。 |
| move-x / move-x-1~ | テキスト・ボックス | moveDistance で指定した距離(初期値：100px) 右から入ってきて、所定の位置に収まる。末尾の数字は距離（px）。マイナスの値（move-x-100 など）にすると左から入ってくる。 |
| vertical | テキスト・ボックス | 画面上端から規定の位置まで垂直移動 |
| vertical-up | テキスト・ボックス | 画面下端から規定の位置まで垂直移動 |
| horizontal | テキスト・ボックス | 画面右端から規定の位置まで水平移動 |
| horizontal-right | テキスト・ボックス | 画面左端から規定の位置まで水平移動 |
| leave-y / leave-y-1~ | テキスト・ボックス | 上から下に moveDistance で指定した距離(初期値：100px) 移動して初期位置からずれる。末尾の数字は距離（px）。マイナスの値にすると上に移動する。自動で scrub がかかる。 |
| leave-x / leave-x-1~ | テキスト・ボックス | 左から右に moveDistance で指定した距離(初期値：100px) 移動して初期位置からずれる。末尾の数字は距離（px）。マイナスの値にすると左に移動する。自動で scrub がかかる。 |
| leave-vertical | テキスト・ボックス | ブラウザの表示サイズの高さ分、上に移動して初期位置からずれる。自動で scrub がかかる。 |
| leave-vertical-down | テキスト・ボックス | ブラウザの表示サイズの高さ分、下に移動して初期位置からずれる。自動で scrub がかかる。 |
| leave-horizontal | テキスト・ボックス | ブラウザの表示サイズの横幅分、右に移動して初期位置からずれる。自動で scrub がかかる。 |
| leave-horizontal-left | テキスト・ボックス | ブラウザの表示サイズの横幅分、左に移動して初期位置からずれる。自動で scrub がかかる。 |
| linear | テキスト・ボックス | easing 設定。緩急のない直線的な変化 |
| back | テキスト・ボックス | easing 設定。一度オーバーしてから戻る変化 |
| bounce | テキスト・ボックス | easing 設定。終点を境界としてバウンドするような変化 |
| elastic | テキスト・ボックス | easing 設定。終点で収束するバネのような変化 |
| slowMo | テキスト・ボックス | easing 設定。中間でスローモーションになる変化 |
| stepped | テキスト・ボックス | easing 設定。中間で一度だけ表示し、前後を省略する変化 |
| scale0.1~ | テキスト・ボックス | 指定された倍率から開始し、既定値まで戻る |
| scale-0.1 | テキスト・ボックス | 指定された倍率から開始し、一度0まで縮小した後、既定値まで戻る |
| rotate1~ | テキスト・ボックス | Z 軸で反時計回りに回転を加える（1度刻み） |
| rotate-1~ | テキスト・ボックス | Z 軸で時計回りに回転を加える（1度刻み） |
| rotate-radius1~ | テキスト・ボックス | rotate の際の回転半径を設定する（1px 刻み） |
| rotateX1~ | テキスト・ボックス | X 軸で回転（1度刻み） |
| rotateY1~ | テキスト・ボックス | Y 軸で回転（1度刻み） |
| skew / skew-1~ | テキスト・ボックス | 横方向に斜めにゆがんだ状態から元に戻る（1度刻み。数値なしは 20 度）。移動と組み合わせると勢いのある動きになる |
| skew-y / skew-y-1~ | テキスト・ボックス | 縦方向に斜めにゆがんだ状態から元に戻る（1度刻み。数値なしは 20 度） |
| flip | テキスト・ボックス | 縦の軸（Y 軸）で裏返った状態から表に戻る。遠近感が付くので rotateY より立体的に見える |
| flip-x | テキスト・ボックス | 横の軸（X 軸）で裏返った状態から表に戻る |
| clip-up / clip-down | テキスト・ボックス | 見える範囲が下から上へ（clip-down は上から下へ）広がって現れる。フェードはしない |
| clip-left / clip-right | テキスト・ボックス | 見える範囲が右から左へ（clip-right は左から右へ）広がって現れる。フェードはしない |
| clip-circle | テキスト・ボックス | 見える範囲が中心から円形に広がって現れる。フェードはしない。切り抜きは終了後も残るため、はみ出す影などは表示されない |
| standup | テキスト・ボックス | 画面奥側に倒れた状態から立上る。 |
| hang-down | テキスト・ボックス | 水平状態から垂れ下がる。 |
| whirl-wind | テキスト・ボックス | 風に巻かれるように一回転。この項目のみ duration は 1 秒で固定。rotate rotate-radius150 duration3 に相当する。 |
| whirl-wind2 | テキスト・ボックス | 風に巻かれるように 2 回転。この項目のみ duration は 1 秒で固定。rotate720 rotate-radius150 duration3 に相当する。 |
| scrub | テキスト・ボックス | スクロール量とアニメーションの変化量を比例させる。 |
| pin | テキスト・ボックス | 発火地点で要素を固定する(position: fixed;)。 |
| box-move-y / box-move-y-0.1~ | ボックス | 要素の高さ分、下から上がってきて所定の位置に収まる。末尾の数字は高さに対する倍率（box-move-y.5 で半分）。マイナスの値（box-move-y-1 など）にすると上から下りてくる。 |
| box-move-x / box-move-x-0.1~ | ボックス | 要素の幅分、右から入ってきて所定の位置に収まる。末尾の数字は幅に対する倍率。マイナスの値（box-move-x-1 など）にすると左から入ってくる。 |
| leave-box-y / leave-box-y-0.1~ | ボックス | 要素の高さ分、下に移動して初期位置からずれる。末尾の数字は高さに対する倍率。マイナスの値にすると上に移動する。自動で scrub がかかる。 |
| leave-box-x / leave-box-x-0.1~ | ボックス | 要素の幅分、右に移動して初期位置からずれる。末尾の数字は幅に対する倍率。マイナスの値にすると左に移動する。自動で scrub がかかる。 |
| marker | 開発 | 付与したアイテムのマーカーを表示（settings.markers: false の状況で使用。特定要素の動作確認に用いる）。リリース時には削除する |
| stripe | ワイプ | ワイプの際にカバーを末尾の数字で指定した本数に分割して動作させる。数値がない場合は初期値(=5)が適用される |
| [number]deg | ワイプ | ワイプの際にカバーが走る角度を変更する。windmillでは無効 |
| windmill | ワイプ | ワイプの際に扇が広がるようにカバーが展開する。末尾に数字を入れると円を分割する扇の数を変更できる |
| ripple | ワイプ | ワイプの際に波紋が広がるようにカバーが展開する。末尾に数字を入れると輪の数を変更できる |
| sakura | ワイプ | 桜吹雪。桜の花びらが吹き抜ける間にアイテムが現れる。末尾に数字を入れると花びらの数を変更できる（初期値 120、上限 400）。この数は正方形の枠のときの数で、横長・縦長の枠では長い辺 ÷ 短い辺の倍率で自動で増える（16:9 なら約 1.8 倍。上限 400）。花びらの大きさは枠の短い辺に合わせて決まる。所要時間は duration の 3 倍。色は固定で coverColor の影響を受けない |
| icho | ワイプ | 銀杏吹雪。銀杏の葉が吹き抜ける間にアイテムが現れる。末尾の数字は葉の数（初期値 90、上限 400）。そのほかは sakura と同じ |
| momiji | ワイプ | 紅葉吹雪。紅と橙の紅葉が舞い散る間にアイテムが現れる。末尾の数字は葉の数（初期値 90、上限 400）。そのほかは sakura と同じ |
| chidori | ワイプ | 千鳥吹雪。千鳥の群れが飛び抜ける間にアイテムが現れる。末尾の数字は千鳥の数（初期値 60、上限 400）。そのほかは sakura と同じ |
| gyogun | ワイプ | 魚群。クマノミの群れが右から左へ泳ぎ抜ける間にアイテムが現れる。末尾の数字は魚の数（初期値 120、上限 400）。そのほかは sakura と同じ |
| bara | ワイプ | 薔薇吹雪。薔薇の花びらに開いた花が混ざって舞う間にアイテムが現れる。末尾の数字は花びらの数（初期値 100、上限 400）。そのほかは sakura と同じ |
| yuri | ワイプ | 百合吹雪。百合の花が舞う間にアイテムが現れる。末尾の数字は花の数（初期値 70、上限 400）。そのほかは sakura と同じ |
| himawari | ワイプ | 向日葵吹雪。向日葵の花が舞う間にアイテムが現れる。末尾の数字は花の数（初期値 80、上限 400）。そのほかは sakura と同じ |
| yuki | ワイプ | 雪。結晶と丸い雪が降り抜ける間にアイテムが現れる。末尾の数字は雪の数（初期値 130、上限 400）。そのほかは sakura と同じ |
| donguri | ワイプ | どんぐり。どんぐりが転がり抜ける間にアイテムが現れる。末尾の数字はどんぐりの数（初期値 90、上限 400）。そのほかは sakura と同じ |
| temari | ワイプ | 手まり。手まりが弾みながら横切る間にアイテムが現れる。末尾の数字は手まりの数（初期値 60、上限 400）。そのほかは sakura と同じ |
| kaeru | ワイプ | カエル。カエルの群れが跳ねながら横切る間にアイテムが現れる。末尾の数字はカエルの数（初期値 60、上限 400）。そのほかは sakura と同じ |
| season | ワイプ | 季節で切り替わる。春（3〜5月）は sakura、夏（6〜8月）は himawari、秋（9〜11月）は momiji、冬（12〜2月）は yuki になる。季節は、閲覧している端末の日付で、ページを開いたときに決まる。末尾の数字は粒の数で、省略するとその季節の種類の初期値になる。`particles` で上書きした種類は、上書きした内容で使う |
| （particles の名前） | ワイプ | 設定の `particles` で登録した、画像で描くパーティクル。末尾の数字は粒の数。[画像で描くパーティクル](#画像で描くパーティクル) を参照 |
| repeat | テキスト・ボックス | （**実験的機能**）アニメーションをエンドレスで繰り返す。5 秒以上動き続けるものには止める手段が求められる（WCAG 2.2.2）ので、`get()` で取得したコントローラーの `pause()` を呼ぶボタンなどをページに用意する（「視差効果を減らす」設定の利用者には繰り返さない） |
| replay | テキスト・ボックス・ワイプ | 発火地点より上にスクロールして戻ると最初の状態に戻り、もう一度入ってくると再生し直す。scrub（leave- を含む）とは併用できない |

## GSAP の権利とライセンス

- GSAP の名称、および著作権・商標権などの知的財産権は、[Webflow, Inc.](https://webflow.com/) に帰属します。
- GSAP は同社の [Standard License](https://gsap.com/standard-license) に基づいて提供されています。このライブラリと一緒に使う GSAP にも、同じライセンスが適用されます。
- 配布している `animation.utils.js` と見本（`sample/`）に GSAP は含まれていません。利用する際は、CDN や npm などから GSAP を別に読み込んでください。

## change log

- 7.7.0 20261219
  - パーティクルの動きに `hop`（跳ねる）を追加。頭を上にしたまま、着地でためてから跳ぶので、カエルなどの生き物に向く
  - ワイプに `kaeru`（跳ねるカエル）を追加。`particles` に `kaeru` の名前で登録していた場合は、組み込みの上書きになる（指定していない幕の色・数・大きさ・動きは、組み込みの値になる）
  - `bounce`（`temari` の動き）を、進んだ距離に合わせて進む向きに回るように変更（これまではほとんど回らなかった）

- 7.6.0 20261219
  - 設定 `blizzards` の名前を `particles` に変更。魚群やどんぐりなど、吹雪とは呼びにくいものが増えたため。`blizzards` もこれまでどおり使える（両方に同じ種類の名前があれば `particles` を優先する）
  - ワイプに `bara`（薔薇吹雪）/ `yuri`（百合吹雪）/ `himawari`（向日葵吹雪）/ `yuki`（雪）/ `donguri`（転がるどんぐり）/ `temari`（弾む手まり）を追加
  - ワイプに `season` を追加。閲覧した日付の季節で、春は `sakura`、夏は `himawari`、秋は `momiji`、冬は `yuki` に切り替わる
  - 設定 `particles` の `motion` に `roll`（転がる）と `bounce`（弾む）を追加
  - 登録した画像のうち、そのページの `wipe` で使っている種類の画像だけを読み込むように変更（これまでは、使っていない種類の画像もすべて読み込んでいた）
  - 上の 7 つの名前が組み込みになった。`particles` に `season` は登録できなくなり、ほかの 6 つの名前で登録していた場合は組み込みの上書きになる（指定していない幕の色・数・大きさ・動きは、組み込みの値になる）

- 7.5.0 20261217
  - ワイプに `momiji`（紅葉吹雪。紅と橙の紅葉が舞い散る間にアイテムが現れる。初期値 90 枚）を追加
  - 設定 `blizzards` を追加。名前と画像を登録すると、その名前のユーティリティ（`au-butterfly` など）で画像の粒が吹き抜けるワイプを使える。動き（`flutter` / `flap` / `swim`）・幕の色・粒の数・大きさ・向きを指定できる
  - `blizzards` に `sakura` / `icho` / `momiji` / `chidori` / `gyogun` の名前で書くと、組み込みの吹雪の指定した項目（画像を含む）を上書きできる
  - wipe のデモの Blizzard に、`momiji` と、蝶の画像で描く見本（`au-butterfly`）を追加

- 7.4.0 20261217
  - ボックスグループ（`.box-group`）を追加。直下の子要素を順番に動かす。子要素はそれぞれ自分の位置で発火し、同じときに発火したものだけを時間差で動かすので、縦 1 列に並ぶスマートフォンでも画面の外で動き終わらない
  - 設定 `boxDelayTime`（初期値 0.15 秒）と、ユーティリティ `boxDelayTime1~`（ミリ秒）を追加
  - `typewriter` をボックスに付けても効かないように変更（テキスト専用。これまでは 5 倍の大きさから 2 段階で縮む動きになっていた）

- 7.3.0 20261217
  - `sakura` / `icho` / `chidori` / `gyogun` の粒を、横長・縦長の枠では長い辺 ÷ 短い辺の倍率で自動で増やすようにした（16:9 なら約 1.8 倍。細長い枠で粒の隙間が目立っていたため）
  - 粒の数の既定値と大きさを引き上げた（数：sakura 40→120、icho 30→90、chidori 20→60、gyogun 60→120。大きさは 1.5 倍）。粒の数の上限を 200 から 400 に変更
  - `gyogun` の所要時間を、ほかの吹雪と同じ duration の 3 倍に変更（これまでは duration と同じ）
  - wipe のデモの吹雪の見本を、大きめの 16:9 の写真に変更し、見出しを「Blizzard」にした
  - README の `move-y` / `move-x` / `box-move-y` / `leave-box-x` の向きの説明を実際の動きに合わせ、マイナスの値で逆向きに動くことを明記

- 7.2.1 20261215
  - `typewriter` の打鍵間隔を `textDelayTime` ユーティリティで変えるとき、`typewriter` より前に書くと効かない不具合を修正（ほかのユーティリティも、書いた順番によらず `typewriter` より優先される）

- 7.2.0 20261215
  - `steal` で数字を付けないときに残す文字を、中央の文字からランダムに選んだ文字に変更（ページを開くたびに変わる。`steal3` のような指定は今までどおり）
  - showcase をスマートフォン向けに調整した見本を、配布 zip に反映

- 7.1.0 20261214
  - 画面幅ごとのユーティリティを追加。`au-sp:delay0` は狭い画面だけ、`au-pc:flip` は広い画面だけで効く（境目の幅は、新しい設定 `breakpoint` で変えられる。初期値は 768）

- 7.0.0 20261214
  - **（互換性のない変更）** 発火地点の既定値を、要素の高さに合わせて決まる `rootMargin: 'auto'` に変更。背の高い要素が、ほとんど画面の外にあるまま動き終わってしまう問題を解消（以前の動作に戻すには `rootMargin: 80` を指定する。[6.x からの移行](#6x-からの移行) を参照）
  - ページの末尾にあって発火地点に届かない要素が、隠れたままになる問題を解消（`rootMargin: 'auto'` のとき）

- 6.1.0 20261214
  - `steal` ユーティリティを追加（文字が 1 文字ずつ剥がれて宙に舞い、見えない一点に吸い込まれる。1 文字だけが残る）
  - `fade` の要素が、発火前に中のリンクなどへフォーカスが移ると消えてしまう不具合を修正

- 6.0.0 20261213
  - **（互換性のない変更）** GSAP を含む版の配布をやめ、`animation.utils.js` を GSAP を含まないファイルに変更。GSAP のライセンスに再配布の許可が明記されていないため
    - これまでの `animation.utils.js` から更新する場合は、GSAP を読み込む import map を追加する（[install](#install) を参照）
    - これまでの `animation.utils.no-gsap.js` から更新する場合は、ファイル名を `animation.utils.js` に変更する（import map はそのまま使える）
  - 配布用 zip の見本（`sample/`）も、GSAP を CDN から読み込むように変更

- 5.9.3 20261213
  - GSAP の名称・知的財産権が Webflow, Inc. に帰属することと、GSAP のライセンスを、出力したライブラリの先頭・README・デモサイトに明記

- 5.9.2 20261212
  - 発火前のテキスト・ボックスを `visibility: hidden` にせず、透明にするだけにした（スクリーンリーダーで読めて、中のリンクなどに Tab で移れる。fade と leave- で消えた後は今までどおり隠す）
  - 発火前の要素の中にフォーカスが移ったら、その要素のアニメーションを終わった姿にして表示するようにした（scrub の要素はスクロール位置に任せる）

- 5.9.1 20261212
  - ローディング中はページ（body）に `aria-busy="true"` を付け、進み具合をスクリーンリーダーにプログレスバー（`role="progressbar"`、`aria-valuenow`）として伝えるようにした。読み上げ用の名前はページの言語が日本語なら「読み込み中」、それ以外は「Loading」

- 5.9.0 20261212
  - ローディング画面に `logo`（指定した画像の上を光沢が走り、その下に読み込みの進み具合に合わせて線を伸ばす）を追加
  - ロゴなどの画像を指定する `loadingImage` を追加

- 5.8.0 20261212
  - ローディング画面に `ring`（読み込みの進み具合に合わせて円が塗られる）と `ripple`（中心から輪が広がる）を追加

- 5.7.0 20261212
  - ローディング画面の種類を選ぶ `loadingType` を追加（`"default"` / `"bar"` / `"dots"`）
  - ローダーの2色目を指定する `progressAccentColor` を追加
  - `progressBarColor` がローディングのアニメーション中に効かない不具合を修正（色を CSS 変数で渡すように変更）
  - 「視差効果を減らす（prefers-reduced-motion）」設定の利用者にはローダーのアニメーションを止めるように変更

- 5.6.0 20261212
  - ワイプに `gyogun`（魚群）ユーティリティを追加（クマノミの群れが右から左へ泳ぎ抜ける間にアイテムが現れる）

- 5.5.0 20261212
  - ワイプに `sakura`（桜吹雪）/ `icho`（銀杏吹雪）/ `chidori`（千鳥吹雪）ユーティリティを追加（花びら・葉・千鳥が吹き抜ける間にアイテムが現れる。canvas 1 枚にまとめて描き、再生中だけ canvas を置く）
- 5.4.0 20261212
  - `skew` / `skew-y` ユーティリティを追加（斜めにゆがんだ状態から元に戻る）
  - `flip` / `flip-x` ユーティリティを追加（遠近感を付けて、裏返った状態から表に戻る）
  - `clip-up` / `clip-down` / `clip-left` / `clip-right` / `clip-circle` ユーティリティを追加（見える範囲が広がって現れる）
  - 内部構成の整理（ユーティリティを定義の一覧で管理し、新しいユーティリティを追加しやすくした）
- 5.3.1 20261212
  - テキストアニメーションで、`Anima<span>tion</span>` のように単語の途中に要素があると、その境目で改行される不具合を修正（続いている部分を `.au-word` でまとめる。空白や和文を含む要素はまとめない）
- 5.3.0 20261211
  - `replay` ユーティリティを追加（発火地点より上に戻ると最初の状態に戻り、もう一度入ってくると再生し直す。テキスト・ボックス・ワイプで使用可能）
  - デモページの修正（中央寄せ、目次のリンク、`lang` 属性など）
- 5.2.5 20261211
  - `.text-animation`を入れ子にすると、内側の文字が二重に分割され、読み上げ用テキストも重複する不具合を修正（内側の要素は内側のユーティリティで別々にアニメーションする）
- 5.2.4 20261211
  - テキストアニメーションの無いページで、コンソールに `SplittingText: No elements found` の警告が出る不具合を修正
  - テキストアニメーションで、要素の間の空白だけのテキストが二重になる不具合を修正
  - テキスト分割とローディングのテストを追加
- 5.2.3 20261211
  - `stripe0`、`windmill0`（設定の `lines: 0`、`division: 0` も同様）でカバーが出なくなる不具合を修正（`ripple0` と同じく 1 として扱う）
  - ワイプのテストを追加
- 5.2.2 20261211
  - 数値の無い `alpha`、`rotate-radius`、`textDelayTime` ユーティリティで値が壊れる（`NaN` になる）不具合を修正（無視して設定値を使う）
  - README の `whirl-wind2` の説明を修正（`rotate2` → `rotate720`）
  - ユーティリティの解釈のテストを追加
- 5.2.1 20261211
  - ローディング中に `.container`、`header`、`main`、`footer` 以外の body 直下の要素がローディング画面の後ろに見える不具合を修正（ローダー以外の body 直下の要素をすべて隠す）
  - ローディング後のフェードインを body 直下の要素すべてに適用（従来は `.container` のみ）
  - フェードインが終わると body に `au-loaded` クラスを付け、フェードイン用の `transition` を外すように変更（要素に指定した `transition` を上書きし続けないため）
  - 読み込み直後のチラ見えを防ぐ `<head>` の記述を install に追加
- 5.2.0 20261211
  - 要素ごとの操作を追加（`get()` で取得したコントローラーの `pause()`、`play()`、`restart()`、`destroy()` と状態の取得）
  - アニメーションの設定が終わると解決する `ready` を追加
  - 数値の無い `delay`、`duration` ユーティリティがテキスト・ボックスアニメーションで効かない不具合を修正（1 倍として扱う）
  - 数値の無い `root-margin` ユーティリティで発火地点が壊れる不具合を修正（設定値を使う）
- 5.1.0 20261211
  - GSAP を含まない `animation.utils.no-gsap.js` を追加（GSAP は import map やバンドラーで別に読み込む）
  - 従来どおり GSAP を組み込んだ `animation.utils.js` も配布
- 5.0.0 20261210
  - **破壊的変更** ユーティリティに接頭辞を付けて記述するように変更（例：`delay1` → `au-delay1`）
    - Tailwind CSS などの `delay-100` や `duration-300` がユーティリティとして誤って解釈されないようにするため
    - 接頭辞は`classPrefix`で変更可能
    - `legacyClassNames: true`で4.xの接頭辞なしの書き方も利用可能（移行用）
  - **破壊的変更** 自動生成クラスに接頭辞を付与（`.char` → `.au-char`、`.cover` → `.au-cover`、`.wipe-item` → `.au-wipe-item`、`.wipe-wrapper` → `.au-wipe-wrapper`、`.animation-target` → `.au-animation-target`）
  - 「視差効果を減らす（prefers-reduced-motion）」設定の利用者にはフェードだけを適用するように変更
  - テキストアニメーションをスクリーンリーダーで読み上げられるように修正（要素への`aria-label`付与を廃止し、読み上げ用テキスト`.au-sr-text`を追加）
  - テキストアニメーションで英単語の途中で改行されないように修正（`.au-word`を追加）
  - 絵文字やサロゲートペアの文字（𠮷 など）が分割で崩れる不具合を修正
  - ローディング画面のスタイル設定（`backgroundColor`、`styles`、`animations` など）を他の設定と同じ階層に書けるように変更（従来の書き方も利用可能）
  - `marker`ユーティリティが効かない不具合を修正
  - `scrubEnd`がページ上の絶対位置として扱われる不具合を修正
  - `fade`ユーティリティがフェードせず、終わり際に急に消える不具合を修正
  - `whirl-wind`、`whirl-wind2`がボックスアニメーションで効かない不具合を修正
  - `wipe`の`duration`、`delay`ユーティリティの解析を修正
  - ローディング完了後にアニメーションが二重に適用されうる不具合を修正
  - アニメーションの設定に失敗した要素が非表示のまま残る不具合を修正
  - `destroy()`でGSAPのアニメーションとScrollTriggerを破棄するように修正
  - 読み込んだだけでDOMを書き換えないように変更し、ラップや文字分割で要素を作り直さないように修正（要素に付けたイベントリスナーが保持される）
  - 設定の既定値を一本化し、READMEの記載を実際の既定値に修正
  - デバッグ用の`console.log`を削除
  - テストを追加（`npm test`）
  - 依存パッケージの脆弱性に対応
- 4.3.0 20250317
  - `useLoading`の初期値をfalseに変更
  - `text-animation`において、子要素を保持したまますべてのテキストにアニメーションを加えるように変更
  - ローディング画面のスタイル、キーフレームアニメーションを変更可能に修正
  - `wipe`配下でも`text-animation`、`box-animation`が機能するように修正
  - `wipe`配下のリスト要素でデシマルが消える不具合に対応
  - ローディングを使わない設定にした際、コードが止まるバグを修正
  - リファクタリング
- 4.2.1 20250310
  - 一部環境でローディング時にfooterが表示される不具合を修正
  - WordPress用プラグインのDownloadリンクを追加
  - package update
  - リファクタリング
- 4.2.0 20250217
  - ローディングのオンオフを切り替え可能に
  - スタイル修正
  - `defaultSettings`に`useLoading`と`rings`を追加
- 4.1.0 20250217
  - `wipe`に`ripple`ユーティリティを追加
  - Settings等の説明テキストを修正
  - package update
- 4.0.3 20250205
  - wipeを付与した要素にあてられたtext-alignが無効になる不具合を修正
- 4.0.2 20250123
  - MutationObserverの挙動を微修正
- 4.0.1 20250119
  - MutationObserverの挙動を修正
    - アニメーションの実装を行ったら監視を終了
- 4.0.0 20250105
  - **破壊的変更**`vite.config.js`を`vite.app.config.js`と`vite.lib.config.js`に分割
    - `vite.app.config.js`：vercel展開用コンフィグ
    - `vite.lib.config.js`：ライブラリ抽出用コンフィグ
  - **破壊的変更**`thumbnail-animation`を廃止
  - `wipe`を追加
    - `stripe`ユーティリティを追加
    - `deg`ユーティリティを追加
    - `windmill`ユーティリティを追加
  - ローディング画面のスタイルを修正
  - package update
- 3.11.2 20241204
  - モジュールの整理統合
  - ビルドの際に`AnimationUtilsの`Class名が維持されるように修正
  - package update
- 3.11.0 20241124
  - `textDelayTime`ユーティリティを追加
- 3.10.0 20240713
  - collectPropsをcommon, text, box, thumbnailに分割
- 3.9.1 20240412
  - **破壊的変更**move-y, box-move-y, leave-y, leave-box-yユーティリティの移動方向を逆転。
- 3.9.0 20240329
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
      - animation-target, thumbnail-item 廃止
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
