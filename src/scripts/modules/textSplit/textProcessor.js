/**
 * テキスト処理の実装モジュール
 */
import { splitTextIntoCharacters, isBreakableChar } from './textUtils.js';
import { joinWordsAcrossElements } from './wordJoiner.js';
import { extractLeadingSpaces, extractTrailingSpaces } from './spaceUtils.js';
import {
  createScreenReaderText,
  createAriaHiddenWrapper,
} from './accessibility.js';

/**
 * 要素に対してテキスト分割処理を適用します
 * @param {Element} element 処理対象の要素
 * @param {object} options 設定オプション
 * @return {Element} 処理された要素
 */
export function processElement(element, options) {
  return options.preserveStructure
    ? processWithStructure(element, options)
    : processSimple(element, options);
}

/**
 * 単純なテキスト分割処理を実行します
 * @param {Element} element 対象の要素
 * @param {object} options 設定オプション
 * @return {Element} 処理された要素
 */
export function processSimple(element, options) {
  const fragment = document.createDocumentFragment();
  appendSplitText(element.textContent, fragment, options);
  element.replaceChildren(fragment);
  return element;
}

/**
 * HTML構造を保持しながらテキスト分割処理を実行します
 * @param {Element} element 対象の要素
 * @param {object} options 設定オプション
 * @return {Element} 処理された要素
 */
export function processWithStructure(element, options) {
  // 要素をまたいで続く単語 (Anima<span>tion</span> など) を先にまとめておく
  joinWordsAcrossElements(element, options);
  processChildNodes(element, options);
  return element;
}

/**
 * 子ノードを再帰的に処理します
 * テキストノードだけを分割したものに置き換え、要素はそのまま残す
 * (作り直さないので、イベントリスナーや要素への参照は保たれる)
 * @param {Node} node 処理対象のノード
 * @param {object} options 設定オプション
 */
export function processChildNodes(node, options) {
  Array.from(node.childNodes).forEach(childNode => {
    if (childNode.nodeType === Node.TEXT_NODE) {
      const fragment = document.createDocumentFragment();
      processTextNode(childNode, fragment, options);
      childNode.replaceWith(fragment);
    } else if (childNode.nodeType === Node.ELEMENT_NODE) {
      // 入れ子になった対象の要素は、その要素自身の処理に任せる
      if (options.skipSelector && childNode.matches(options.skipSelector)) {
        return;
      }
      processChildNodes(childNode, options);
    }
  });
}

/**
 * テキストノードを処理します
 * @param {Node} textNode 処理対象のテキストノード
 * @param {Node} container 処理結果を格納するコンテナ
 * @param {object} options 設定オプション
 */
function processTextNode(textNode, container, options) {
  const text = textNode.textContent;

  // 空白だけのテキスト (要素の間の空白など) は分割せずにそのまま残す
  // (前後の空白の両方として二重に追加しないため)
  if (text.trim() === '') {
    if (text && options.preserveSpaces) {
      container.appendChild(document.createTextNode(text));
    }
    return;
  }

  const leadingSpaces = options.preserveSpaces
    ? extractLeadingSpaces(text)
    : '';
  const trailingSpaces = options.preserveSpaces
    ? extractTrailingSpaces(text)
    : '';

  if (leadingSpaces) {
    container.appendChild(document.createTextNode(leadingSpaces));
  }

  appendSplitText(text, container, options);

  if (trailingSpaces) {
    container.appendChild(document.createTextNode(trailingSpaces));
  }
}

/**
 * テキストを、読み上げ用の非表示テキストと、1文字ずつ span で囲んだ表示用テキスト(aria-hidden)にしてコンテナに追加します
 * @param {string} text テキスト
 * @param {Node} container 格納先コンテナ
 * @param {object} options 設定オプション
 */
function appendSplitText(text, container, options) {
  const characters = splitTextIntoCharacters(text);
  if (characters.length === 0) {
    return;
  }

  const visual = createAriaHiddenWrapper();
  // 英単語などは、途中で改行されないよう単語ごとのまとまりで囲む
  let word = null;
  characters.forEach(char => {
    const span = document.createElement('span');
    span.classList.add(options.charClass, ...options.additionalCharClasses);
    span.textContent = char === ' ' ? ' ' : char;

    if (isBreakableChar(char)) {
      word = null;
      visual.appendChild(span);
      return;
    }
    if (!word) {
      word = document.createElement('span');
      word.classList.add(options.wordClass);
      visual.appendChild(word);
    }
    word.appendChild(span);
  });

  container.appendChild(
    createScreenReaderText(characters.join(''), options.srClass)
  );
  container.appendChild(visual);
}
