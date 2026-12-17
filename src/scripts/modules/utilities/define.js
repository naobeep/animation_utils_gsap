/**
 * ユーティリティの定義の書き方
 *
 * ユーティリティは「名前」と「付けるプロパティ」の組で定義する。
 * プロパティは GSAP に渡す 4 種類に分けて返す。
 * - fromProps: 開始時の値 (gsap.fromTo の from)
 * - toProps: 終了時の値や時間・イージング (gsap.fromTo の to)
 * - staggerProps: 文字ごとにずらす設定 (to の stagger)
 * - triggerProps: スクロールでの発火の設定 (to の scrollTrigger)
 *
 * @example
 * // 名前が一致するもの。値が決まっていれば、オブジェクトをそのまま書ける
 * exact('shuffle', { staggerProps: { from: 'random' } })
 * // 設定を使うものは関数にする
 * exact('amount', ({ textAmountTime }) => ({ staggerProps: { amount: textAmountTime } }))
 * // 名前で始まるもの。関数の 2 番目の引数は名前より後ろの部分 (move-y50 なら '50')
 * prefixed('move-y', ({ moveDistance }, suffix) => ({ fromProps: { y: toIntegerOr(suffix, moveDistance) } }))
 */

/**
 * @typedef {Object} UtilityProps
 * @property {Object} [fromProps]
 * @property {Object} [toProps]
 * @property {Object} [staggerProps]
 * @property {Object} [triggerProps]
 */

/**
 * @typedef {(settings: Object, suffix: string) => Object} UtilityHandler
 *   設定と名前の後ろの部分から値を作る。何も付けない場合は空のオブジェクトを返す
 */

/**
 * @typedef {Object} UtilityDefinition
 * @property {string} name 名前 (prefix のときは名前の始まり)
 * @property {boolean} prefix 名前で始まるものに当てはめるか
 * @property {Object|UtilityHandler} value 付ける値、または値を作る関数
 * @property {boolean} [preset] 動きをひとまとめにした既定値か。
 *   クラスに書いた順番によらず先に当てはめ、ほかのユーティリティで上書きできるようにする
 * @property {boolean} [textOnly] テキストアニメーションだけで効かせるか (ボックスでは無視する)
 */

/** 不透明度 1 (最初から表示した状態で始めるユーティリティで使う) */
export const VISIBLE = 1;

/** 1 回転の角度 */
export const FULL_ROTATION = 360;

/**
 * 名前が一致するユーティリティを定義する
 * @param {string} name
 * @param {Object|UtilityHandler} value
 * @param {{ preset?: boolean, textOnly?: boolean }} [options]
 *   preset: ほかのユーティリティで上書きできる既定値にする
 *   textOnly: テキストアニメーションだけで効かせる
 * @returns {UtilityDefinition}
 */
export const exact = (name, value, { preset = false, textOnly = false } = {}) => ({
  name,
  prefix: false,
  value,
  preset,
  textOnly,
});

/**
 * 名前で始まるユーティリティ (数値などが後ろに続くもの) を定義する
 * @param {string} name
 * @param {Object|UtilityHandler} value
 * @returns {UtilityDefinition}
 */
export const prefixed = (name, value) => ({ name, prefix: true, value });

/**
 * 定義の一覧から、名前に当てはまる最初の定義を探す
 * 一覧は上から順に調べるので、長い名前 (rotate-radius) は短い名前 (rotate) より前に置く。
 * @param {UtilityDefinition[]} definitions
 * @param {string} name ユーティリティ名
 * @returns {UtilityDefinition|undefined}
 */
export const findUtility = (definitions, name) =>
  definitions.find(({ name: defined, prefix }) =>
    prefix ? name.startsWith(defined) : name === defined
  );

/**
 * 定義の一覧から、名前に当てはまる最初の定義の値を作る
 * @param {UtilityDefinition[]} definitions
 * @param {string} name ユーティリティ名
 * @param {Object} settings 設定
 * @returns {Object|null} 当てはまる定義が無ければ null
 */
export const applyUtility = (definitions, name, settings) => {
  const definition = findUtility(definitions, name);
  if (!definition) return null;

  const { value } = definition;
  return typeof value === 'function'
    ? value(settings, name.slice(definition.name.length))
    : value;
};
