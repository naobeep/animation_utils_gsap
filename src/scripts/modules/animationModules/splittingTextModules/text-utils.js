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
