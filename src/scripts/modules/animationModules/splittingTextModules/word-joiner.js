/**
 * 要素をまたいで続く単語をまとめるモジュール
 *
 * Anima<span>tion</span> のように単語の途中に要素があると、テキストノードごとに
 * 単語のまとまりを作るため 2 語に分かれ、その境目で改行されてしまう。
 * 分割する前に、続いている部分(前のテキストの最後の単語・単語の一部だけの要素・
 * 後ろのテキストの最初の単語)を、途中で改行しないまとまり(wordClass)で囲む。
 *
 * 空白や和文を含む要素は囲まない(囲むと要素の中でも改行できなくなるため)。
 * その要素の境目は、これまでどおり改行されることがある。
 */
import { splitIntoGraphemes, isBreakableChar } from './text-utils.js';

/**
 * 要素の中の、要素をまたいで続く単語をまとまりで囲みます
 * @param {Element} element 対象の要素
 * @param {object} options 設定オプション
 */
export function joinWordsAcrossElements(element, options) {
  // まとまりに入れるノードの並び
  let chain = [];
  // chain の最初のテキストの、まとまりに入れる部分の始まり(テキスト全体なら 0)
  let chainStart = 0;
  const children = [];

  const flush = () => {
    if (chain.length > 1) {
      // 実際にまとめるときだけ、テキストの最後の単語を切り分ける
      if (chainStart > 0) {
        chain[0] = chain[0].splitText(chainStart);
      }
      const word = document.createElement('span');
      word.classList.add(options.wordClass);
      chain[0].before(word);
      word.append(...chain);
    } else if (chain.length === 1 && chain[0].nodeType === Node.ELEMENT_NODE) {
      // まとまりにならなかった要素は、その中で続く単語を処理する
      children.push(chain[0]);
    }
    chain = [];
    chainStart = 0;
  };

  Array.from(element.childNodes).forEach(node => {
    let unit = describe(node, options);

    if (!unit) {
      flush();
      if (node.nodeType === Node.ELEMENT_NODE && !isSkipped(node, options)) {
        children.push(node);
      }
      return;
    }

    if (chain.length && unit.starts) {
      if (unit.whole) {
        chain.push(node);
        return;
      }
      // 途中で改行できるテキストは、最初の単語だけをまとまりに入れる
      const rest = node.splitText(unit.firstBreak);
      chain.push(node);
      node = rest;
      unit = describe(node, options);
    }
    flush();

    if (!unit.ends) {
      return;
    }
    // 途中で改行できるテキストは、最後の単語だけをまとまりの始めにする
    chain = [node];
    chainStart = unit.whole ? 0 : unit.lastBreak + 1;
  });
  flush();

  children.forEach(child => joinWordsAcrossElements(child, options));
}

/**
 * ノードが単語のまとまりに入れられるかと、その前後が単語の続きかを調べます
 * @param {Node} node 対象のノード
 * @param {object} options 設定オプション
 * @return {{starts: boolean, ends: boolean, whole: boolean, firstBreak: number, lastBreak: number} | null}
 *   starts/ends: 最初/最後の文字が単語の文字か
 *   whole: 改行してよい文字を含まないか(全体が単語の一部か)
 *   firstBreak/lastBreak: 最初/最後の改行してよい文字の位置 (文字列の位置)
 *   まとまりに入れられないノードは null
 */
function describe(node, options) {
  if (node.nodeType === Node.TEXT_NODE) {
    return describeText(node.textContent);
  }
  if (
    node.nodeType !== Node.ELEMENT_NODE ||
    node.tagName === 'BR' ||
    isSkipped(node, options)
  ) {
    return null;
  }
  // 要素は、全体が単語の一部のときだけまとまりに入れる
  const unit = describeText(node.textContent);
  return unit && unit.whole ? unit : null;
}

/**
 * テキストの前後が単語の続きかを調べます
 * @param {string} text テキスト
 * @return {object | null} describe の戻り値と同じ。空のテキストは null
 */
function describeText(text) {
  const chars = splitIntoGraphemes(text);
  if (chars.length === 0) {
    return null;
  }

  let firstBreak = -1;
  let lastBreak = -1;
  let offset = 0;
  chars.forEach(char => {
    if (isBreakableChar(char)) {
      if (firstBreak === -1) {
        firstBreak = offset;
      }
      lastBreak = offset + char.length - 1;
    }
    offset += char.length;
  });

  return {
    starts: !isBreakableChar(chars[0]),
    ends: !isBreakableChar(chars.at(-1)),
    whole: firstBreak === -1,
    firstBreak,
    lastBreak,
  };
}

/**
 * 入れ子になった対象の要素(その要素自身の処理に任せるもの)か
 * @param {Element} element 対象の要素
 * @param {object} options 設定オプション
 * @return {boolean}
 */
function isSkipped(element, options) {
  return Boolean(options.skipSelector && element.matches(options.skipSelector));
}
