/**
 * ユーティリティ名(接頭辞を除いたクラス名)から数値を読み取る共通処理
 * テキスト・ボックス・ワイプで同じ書き方のユーティリティが同じ意味になるよう、ここだけで定義する。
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
 * 倍率を読む (例: delay2 → 2、delay.5 → 0.5)。数値の無いもの (例: duration) は 1 倍とする
 * @param {string} name ユーティリティ名
 * @param {string} prefix 接頭部分
 * @returns {number|null} 倍率。prefix で始まらない、または数値として読めない場合は null
 */
export const parseMultiplier = (name, prefix) => {
  const suffix = suffixOf(name, prefix);
  if (suffix === null) return null;
  if (suffix === '') return 1;
  const value = parseFloat(suffix);
  return Number.isNaN(value) ? null : value;
};

/**
 * 整数を読む (例: root-margin50 → 50)
 * @param {string} name ユーティリティ名
 * @param {string} prefix 接頭部分
 * @returns {number|null} 整数。prefix で始まらない、数値が無い、または読めない場合は null
 */
export const parseInteger = (name, prefix) => {
  const suffix = suffixOf(name, prefix);
  if (!suffix) return null;
  const value = parseInt(suffix, 10);
  return Number.isNaN(value) ? null : value;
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
