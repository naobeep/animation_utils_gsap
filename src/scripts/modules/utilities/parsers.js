/**
 * ユーティリティ名(接頭辞を除いたクラス名)から数値を読み取る共通処理
 * テキスト・ボックス・ワイプで同じ書き方のユーティリティが同じ意味になるよう、ここだけで定義する。
 *
 * - toXxx(suffix): 名前の後ろの部分 (delay2 の '2' など) を読む
 * - parseXxx(name): ユーティリティ名全体から読む (ワイプで使う)
 */

/**
 * replay ユーティリティで ScrollTrigger に渡す toggleActions
 * (入ったら再生し、発火地点より上に戻ったら最初の状態に戻す。もう一度入ると再生し直す)
 */
export const REPLAY_TOGGLE_ACTIONS = 'play none none reset';

/**
 * name が prefix で始まれば、prefix より後ろの文字列を返す
 * @param {string} name ユーティリティ名
 * @param {string} prefix 接頭部分 (例: 'delay')
 * @returns {string|null} 後ろの文字列。prefix で始まらなければ null
 */
const suffixOf = (name, prefix) =>
  name.startsWith(prefix) ? name.slice(prefix.length) : null;

/**
 * 倍率を読む ('2' → 2、'.5' → 0.5)。数値の無いもの ('') は 1 倍とする
 * @param {string} suffix
 * @returns {number|null} 数値として読めない場合は null
 */
export const toMultiplier = suffix => {
  if (suffix === '') return 1;
  const value = parseFloat(suffix);
  return Number.isNaN(value) ? null : value;
};

/**
 * 整数を読む ('50' → 50)
 * @param {string} suffix
 * @returns {number|null} 数値が無い、または読めない場合は null
 */
export const toInteger = suffix => {
  if (!suffix) return null;
  const value = parseInt(suffix, 10);
  return Number.isNaN(value) ? null : value;
};

/**
 * 整数を読む。数値が無い・読めない・0 の場合は fallback を使う
 * (move-y0 や rotate0 も既定値になる。従来の解釈のまま)
 * @param {string} suffix
 * @param {number} fallback
 * @returns {number}
 */
export const toIntegerOr = (suffix, fallback) =>
  parseInt(suffix, 10) || fallback;

/**
 * 小数を読む。数値が無い・読めない・0 の場合は fallback を使う
 * @param {string} suffix
 * @param {number} fallback
 * @returns {number}
 */
export const toNumberOr = (suffix, fallback) => parseFloat(suffix) || fallback;

/**
 * 倍率を読む (例: delay2 → 2、delay.5 → 0.5、duration → 1)
 * @param {string} name ユーティリティ名
 * @param {string} prefix 接頭部分
 * @returns {number|null} prefix で始まらない、または数値として読めない場合は null
 */
export const parseMultiplier = (name, prefix) => {
  const suffix = suffixOf(name, prefix);
  return suffix === null ? null : toMultiplier(suffix);
};

/**
 * 整数を読む (例: root-margin50 → 50)
 * @param {string} name ユーティリティ名
 * @param {string} prefix 接頭部分
 * @returns {number|null} prefix で始まらない、数値が無い、または読めない場合は null
 */
export const parseInteger = (name, prefix) => {
  const suffix = suffixOf(name, prefix);
  return suffix === null ? null : toInteger(suffix);
};

/**
 * 発火地点 (root-marginN: 画面上部から N%) を読む
 * @param {string} name ユーティリティ名
 * @returns {number|null}
 */
export const parseRootMargin = name => parseInteger(name, 'root-margin');

/**
 * delay ユーティリティ (delayN: duration の N 倍だけ遅らせる) の倍率を読む
 * @param {string} name ユーティリティ名
 * @returns {number|null}
 */
export const parseDelayMultiplier = name => parseMultiplier(name, 'delay');

/**
 * duration ユーティリティ (durationN: duration の N 倍の長さにする) の倍率を読む
 * @param {string} name ユーティリティ名
 * @returns {number|null}
 */
export const parseDurationMultiplier = name =>
  parseMultiplier(name, 'duration');
