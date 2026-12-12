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

  return splitIntoGraphemes(processedText);
}

/**
 * 見た目上の1文字(書記素)ごとに分割します
 * 絵文字(👨‍👩‍👧 など)や結合文字(か + ゛ など)、サロゲートペア(𠮷 など)を分断しない。
 * Intl.Segmenter が使えない環境では、少なくともサロゲートペアを保つ Array.from で分割する。
 * @param {string} text 分割対象のテキスト
 * @return {string[]} 分割された文字の配列
 */
export function splitIntoGraphemes(text) {
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    const segmenter = new Intl.Segmenter(undefined, {
      granularity: 'grapheme',
    });
    return Array.from(segmenter.segment(text), ({ segment }) => segment);
  }
  return Array.from(text);
}

/**
 * 前後どちらでも改行してよい文字(空白、漢字・かな・ハングル、全角の記号や句読点)
 * これ以外の文字(英数字や半角記号など)が連続する部分は1つの単語として扱う
 */
const BREAKABLE_CHAR =
  /^(\s|[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}　-〿！-｠￠-￯ー])/u;

/**
 * 1文字ごとに改行してよい文字か
 * @param {string} char 文字(書記素)
 * @return {boolean}
 */
export function isBreakableChar(char) {
  return BREAKABLE_CHAR.test(char);
}
