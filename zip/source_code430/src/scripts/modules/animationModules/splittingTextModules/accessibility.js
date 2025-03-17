/**
 * アクセシビリティ対応のためのユーティリティ関数モジュール
 */

/**
 * 要素にaria-label属性を設定します
 * @param {Element} element 対象の要素
 * @return {Element} 処理された要素
 */
export function setAriaLabel(element) {
  element.setAttribute('aria-label', element.innerText);
  return element;
}
