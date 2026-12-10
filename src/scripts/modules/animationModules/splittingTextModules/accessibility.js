/**
 * アクセシビリティ対応のためのユーティリティ関数モジュール
 *
 * 分割した文字は aria-hidden にし、代わりに元のテキストを視覚的に隠した要素として並べる。
 * 要素全体に aria-label を付ける方式は、p や div などの汎用要素では読み上げられない場合があり、
 * 内部のリンク等も aria-hidden に含まれてしまうため採用しない。
 */

/**
 * 読み上げ用の、視覚的に隠したテキスト要素を作成します
 * @param {string} text 読み上げるテキスト
 * @param {string} className 視覚的に隠すためのクラス名
 * @return {HTMLSpanElement} 作成した要素
 */
export function createScreenReaderText(text, className) {
  const span = document.createElement('span');
  span.classList.add(className);
  span.textContent = text;
  return span;
}

/**
 * 支援技術から隠す(aria-hidden)ラッパー要素を作成します
 * @return {HTMLSpanElement} 作成した要素
 */
export function createAriaHiddenWrapper() {
  const span = document.createElement('span');
  span.setAttribute('aria-hidden', 'true');
  return span;
}
