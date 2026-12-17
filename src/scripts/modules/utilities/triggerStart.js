/**
 * 発火地点 (ScrollTrigger の start) を決める
 *
 * - 数値: 要素の上端が、画面の上から N% の位置に来たら発火する
 * - 'auto' (既定): 要素の高さに合わせて、画面によく入ってから発火する
 *
 * 上端だけを基準にすると、背の高い要素は大半が画面の外にあるまま動き終わってしまう。
 * 1 列に並ぶスマートフォンのレイアウトで特に目立つため、'auto' では要素の中心を基準にする。
 */

/** 'auto' で、要素の中心がこの位置 (画面の上から %) に来たら発火する */
const CENTER_PERCENT = 75;

/**
 * 'auto' で、中心が来ていなくても、要素の上端がこの位置 (%) に来たら発火する
 * (背の高い要素で、何も表示されない時間が長くなりすぎないようにする)
 */
const TOP_LIMIT_PERCENT = 50;

/** 'auto' で、最初の画面のこの位置 (%) までに上端がある要素は、スクロールを待たずに発火する */
const FIRST_VIEW_PERCENT = 80;

/**
 * 'auto' で、ページの一番下より、少なくともこれだけ手前 (画面の高さに対する %) で発火する
 * (ページ末尾の要素が発火地点に届かず、隠れたままにならないようにする)
 */
const PAGE_END_PERCENT = 5;

/**
 * 'auto' の発火地点を求める
 * @param {Object} layout
 * @param {number} layout.top 要素の上端の位置 (ページの上からの px)
 * @param {number} layout.height 要素の高さ (px)
 * @param {number} layout.viewport 画面の高さ (px)
 * @param {number} layout.maxScroll ページをスクロールできる量 (px)
 * @returns {number} 発火するときの要素の上端の位置 (画面の上からの %)
 */
export const autoTopPercent = ({ top, height, viewport, maxScroll }) => {
  const toPercent = px => (px / viewport) * 100;

  const topPercent = toPercent(top);
  if (topPercent <= FIRST_VIEW_PERCENT) return FIRST_VIEW_PERCENT;

  const preferred = Math.max(
    CENTER_PERCENT - toPercent(height) / 2,
    TOP_LIMIT_PERCENT
  );
  // ページの終わり近くまでスクロールしたときの、上端の位置。これより上には (ほぼ) 来られない
  const reachable = topPercent - toPercent(maxScroll) + PAGE_END_PERCENT;
  return Math.max(preferred, reachable);
};

/**
 * 要素のページ上の位置と高さを、transform を含めずに測る
 * (動きの開始位置へずらした要素でも、本来の位置で発火させるため)
 * @param {HTMLElement} element
 * @returns {{ top: number, height: number }}
 */
const layoutOf = element => {
  let top = 0;
  for (let node = element; node; node = node.offsetParent) top += node.offsetTop;
  return { top, height: element.offsetHeight };
};

/**
 * ScrollTrigger の start に渡す値を、要素の本来の位置 (transform を含めない) から作る
 * 発火地点の基準にする要素そのものを動かすとき (ボックスグループの子要素) に使う。
 * 値はスクロール量 (px) で、ScrollTrigger が位置を測り直すたびに計算し直す
 * @param {number|'auto'} rootMargin
 * @returns {(self: { trigger: HTMLElement }) => number}
 */
export const createLayoutTriggerStart = rootMargin => ({ trigger }) => {
  const viewport = Math.max(window.innerHeight, 1);
  const { top, height } = layoutOf(trigger);
  const percent =
    rootMargin === 'auto'
      ? autoTopPercent({
          top,
          height,
          viewport,
          maxScroll: document.documentElement.scrollHeight - viewport,
        })
      : rootMargin;
  return top - (viewport * percent) / 100;
};

/**
 * ScrollTrigger の start に渡す値を作る
 * 'auto' は、画面の大きさが変わったときなど、ScrollTrigger が位置を測り直すたびに計算し直す
 * @param {number|'auto'} rootMargin
 * @returns {string|((self: { trigger: HTMLElement }) => string)}
 */
export const createTriggerStart = rootMargin => {
  if (rootMargin !== 'auto') return `top ${rootMargin}%`;

  return ({ trigger }) => {
    // 非表示の iframe の中などでは 0 になるため、割り算できる値にする
    const viewport = Math.max(window.innerHeight, 1);
    const { top, height } = trigger.getBoundingClientRect();
    const percent = autoTopPercent({
      top: top + window.scrollY,
      height,
      viewport,
      maxScroll: document.documentElement.scrollHeight - viewport,
    });
    return `top ${percent}%`;
  };
};
