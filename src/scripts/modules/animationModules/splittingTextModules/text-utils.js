/**
 * テキスト操作のユーティリティ関数モジュール
 */

/**
 * テキストを前処理して文字の配列に分割します
 * @param {string} text 分割対象のテキスト
 * @return {string[]} 分割された文字の配列
 */
export function splitTextIntoCharacters(text) {
  // 改行と連続スペースの処理
  const processedText = text
    .replace(/\r?\n/g, ' ') // 改行を空白に置換
    .replace(/\s+/g, ' ') // 連続する空白を1つに
    .trim(); // 前後の空白を削除

  return processedText.split(''); // 1文字ずつ分割
}

/**
 * 文字の配列を<span>タグで囲んだHTML文字列に変換します
 * @param {string[]} characters 分割された文字の配列
 * @param {string} charClass 適用するクラス名
 * @return {string} spanで囲まれたHTML文字列
 */
export function wrapCharactersWithSpan(characters, charClass) {
  return characters
    .map(char => {
      const content = char === ' ' ? '&nbsp;' : escapeHtml(char);
      return `<span class="${charClass}">${content}</span>`;
    })
    .join('');
}

/**
 * HTML の特殊文字をエスケープします
 * @param {string} text 対象の文字列
 * @return {string} エスケープ済みの文字列
 */
function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * HTML文字列をaria-hidden属性を持つspanで囲みます
 * @param {string} html spanで囲まれた文字列
 * @return {string} aria-hiddenで囲まれたHTML
 */
export function wrapWithAriaHidden(html) {
  return `<span aria-hidden="true">${html}</span>`;
}
