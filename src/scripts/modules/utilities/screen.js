/**
 * 画面幅ごとのユーティリティ (sp:delay0 / pc:flip)
 *
 * 名前の前に sp: を付けると画面幅が設定の breakpoint 未満のとき、pc: を付けると breakpoint 以上のときだけ効く。
 * 画面幅は CSS のメディアクエリと同じ基準で、アニメーションを設定するときに 1 度だけ調べる
 * (途中で画面幅が変わっても、再生済みのものを動かし直したりはしない)。
 */

/** @typedef {'sp'|'pc'} Screen */

/**
 * 今の画面幅がどちらに当たるか
 * @param {number} breakpoint 境目の幅 (px)。この幅からが pc
 * @returns {Screen}
 */
const currentScreen = breakpoint =>
  window.matchMedia(`(min-width: ${breakpoint}px)`).matches ? 'pc' : 'sp';

/**
 * ユーティリティ名を、常に効くものと、今の画面幅でだけ効くものに分ける
 * 今の画面幅に当てはまらないものは取り除く。
 * @param {string[]} names ユーティリティ名 (クラスの接頭辞を除いたもの)
 * @param {number} breakpoint
 * @returns {{ base: string[], screen: string[] }} screen は sp: / pc: を除いた名前
 */
export const splitByScreen = (names, breakpoint) => {
  const base = [];
  const screen = [];
  names.forEach(name => {
    const [, target, utility] = name.match(/^(sp|pc):(.+)$/) ?? [];
    if (!target) base.push(name);
    else if (target === currentScreen(breakpoint)) screen.push(utility);
  });
  return { base, screen };
};
