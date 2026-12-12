/**
 * スペース処理のユーティリティ関数モジュール
 */

/**
 * テキストの先頭にあるスペースを抽出します
 * @param {string} text 対象のテキスト
 * @return {string} 先頭のスペース文字列
 */
export function extractLeadingSpaces(text) {
  const match = text.match(/^(\s+)/);
  return match ? match[1] : '';
}

/**
 * テキストの末尾にあるスペースを抽出します
 * @param {string} text 対象のテキスト
 * @return {string} 末尾のスペース文字列
 */
export function extractTrailingSpaces(text) {
  const match = text.match(/(\s+)$/);
  return match ? match[1] : '';
}
