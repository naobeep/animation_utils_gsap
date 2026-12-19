/**
 * 設定の既定値です。既定値はここだけで定義し、各モジュールでは重複して持たないこと。
 * @type {{
 * classPrefix: string,
 * legacyClassNames: boolean,
 * breakpoint: number,
 * useLoading: boolean,
 * loadingType: 'default'|'bar'|'dots'|'ring'|'ripple'|'logo',
 * loadingImage: string,
 * backConfig: number,
 * duration: number,
 * elasticConfig: [number, number],
 * initialTransparency: number,
 * rootMargin: number|'auto',
 * scaleDownFrom: number,
 * scrub: boolean|number,
 * scrubEnd: number|string,
 * slowMoConfig: [number, number],
 * markers: boolean,
 * textAmountTime: number,
 * textDelayTime: number,
 * boxDelayTime: number,
 * moveDistance: number,
 * boxMarkers: boolean,
 * coverColor: string,
 * delay: number,
 * initialScale: number,
 * angle: number,
 * lines: number,
 * division: number,
 * rings: number,
 * particles: Object<string, {
 *   images?: string|string[], motion?: 'flutter'|'flap'|'swim'|'roll'|'bounce'|'hop', veil?: string,
 *   count?: number, size?: number, direction?: 'right'|'left'
 * }>
 * }}
 */
export const defaultSettings = {
  classPrefix: 'au-', //  ユーティリティと自動生成クラスの接頭辞
  legacyClassNames: false, //  true にすると 4.x までの接頭辞なしの書き方も受け付ける
  breakpoint: 768, //  画面幅ごとのユーティリティ (au-sp: / au-pc:) の境目(px)。この幅からが pc
  useLoading: false,
  loadingType: 'default', //  ローディング画面の種類 (styles/loadingPatterns/ を参照)
  loadingImage: '', //  loadingType: 'logo' で出す画像の URL
  backConfig: 4,
  duration: 0.6,
  elasticConfig: [1, 0.2],
  initialTransparency: 0,
  // 発火位置。'auto' は要素の高さに合わせて、画面によく入ってから発火する (utilities/triggerStart.js)
  // 数値（％）にすると、ターゲットの上端が画面の上からその位置まで来たら発火する
  rootMargin: 'auto',
  scaleDownFrom: 5,
  scrub: 0.3,
  scrubEnd: 300,
  slowMoConfig: [0.7, 0.7],
  markers: false,
  textAmountTime: 2,
  textDelayTime: 0.03,
  boxDelayTime: 0.15, //  ボックスグループ (.box-group) で、次の子要素が動き出すまでの間隔(秒)
  moveDistance: 100,
  boxMarkers: false,
  coverColor: '#eaeaea', //  カバーの色
  delay: 0, //  遅延
  initialScale: 1.2, //  アイテムの初期倍率。1.2倍のサイズで出現し等倍に縮小する
  angle: 0, //  デフォルト, stripeの際の角度
  lines: 5, //  stripeを指定した際のデフォルトのストライプ本数
  division: 1, //  windmillを指定した際のデフォルトの扇の数
  rings: 1, //  rippleの際のデフォルトのリング数
  // パーティクルのワイプの種類を名前で登録する (組み込みの sakura などの名前なら上書き)。
  // 中身は animations/wipe/particleKinds.js を参照
  particles: {},
};

/**
 * 値が undefined の項目を取り除く(明示的に undefined を渡された項目は既定値を使う)
 * @param {Object} obj
 * @returns {Object}
 */
const omitUndefined = (obj = {}) =>
  Object.fromEntries(
    Object.entries(obj).filter(([, value]) => value !== undefined)
  );

/**
 * パーティクルの登録 (particles)。7.5.0 での名前 blizzards も受け付ける
 * (両方に同じ種類の名前があれば particles を使う)
 * @param {Object} settings
 * @returns {Object}
 */
const particlesOf = ({ particles, blizzards }) => ({ ...blizzards, ...particles });

/**
 * 既定値・インスタンス生成時の設定・ページ固有の設定をマージする
 *
 * ページ固有の設定(uniqueSettings)は、HTML の通常の script で
 * `const uniqueSettings = { ... }` と宣言されたグローバル変数を参照する。
 * そのページだけ設定を変えたい場合に使い、インスタンス生成時の設定より優先される。
 * @param {Object} props インスタンス生成時の設定
 * @returns {Object} マージした設定
 */
export const getSettings = props => {
  const instance = omitUndefined(props);
  const page =
    typeof uniqueSettings !== 'undefined' ? omitUndefined(uniqueSettings) : {};
  // 設定のマージ
  const settings = { ...defaultSettings, ...instance, ...page };
  // particles は種類の名前ごとに重ねる (ページ固有の設定で 1 種類だけ足せるように)
  settings.particles = { ...particlesOf(instance), ...particlesOf(page) };
  delete settings.blizzards;
  return settings;
};
