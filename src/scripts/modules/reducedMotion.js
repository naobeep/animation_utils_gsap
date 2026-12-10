/**
 * 「視差効果を減らす(prefers-reduced-motion: reduce)」への対応
 *
 * 動きを減らす設定の利用者には、移動・回転・拡大縮小などを無効にし、フェードだけを残す。
 */

/**
 * 利用者が動きを減らす設定をしているか
 * @returns {boolean}
 */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * オブジェクトから指定したキーだけを取り出す
 * @param {Object} obj
 * @param {string[]} keys
 * @returns {Object}
 */
const pick = (obj = {}, keys) =>
  Object.fromEntries(keys.filter(key => key in obj).map(key => [key, obj[key]]));

/**
 * アニメーションプロパティを、フェードだけのものに絞り込む
 * - fromProps / toProps: 透明度と時間関連のみ残す(移動・回転・拡大縮小・ぼかし・イージング・repeat は無効)
 * - staggerProps: 動きを伴わないのでそのまま残す
 * - triggerProps: 要素を固定する pin は無効にする (replay の再生し直しは残す)
 * @param {Object} props getProps の戻り値
 * @returns {Object} 絞り込んだプロパティ
 */
export const toReducedMotionProps = props => ({
  fromProps: pick(props.fromProps, ['autoAlpha']),
  toProps: pick(props.toProps, ['autoAlpha', 'duration', 'delay']),
  staggerProps: { ...props.staggerProps },
  triggerProps: pick(props.triggerProps, [
    'start',
    'end',
    'scrub',
    'markers',
    'toggleActions',
  ]),
});
