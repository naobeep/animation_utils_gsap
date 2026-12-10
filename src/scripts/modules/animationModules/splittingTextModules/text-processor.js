/**
 * テキスト処理の実装モジュール
 */
import { splitTextIntoCharacters } from './text-utils.js';
import { extractLeadingSpaces, extractTrailingSpaces } from './space-utils.js';
import {
  createScreenReaderText,
  createAriaHiddenWrapper,
} from './accessibility.js';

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
  const tempContainer = document.createElement('div');
  tempContainer.innerHTML = element.innerHTML;

  const fragment = document.createDocumentFragment();
  processChildNodes(tempContainer, fragment, options);

  element.replaceChildren(fragment);

  return element;
}

/**
 * 子ノードを再帰的に処理します
 * @param {Node} node 処理対象のノード
 * @param {Node} container 処理結果を格納するコンテナ
 * @param {object} options 設定オプション
 */
export function processChildNodes(node, container, options) {
  Array.from(node.childNodes).forEach(childNode => {
    if (childNode.nodeType === Node.TEXT_NODE) {
      processTextNode(childNode, container, options);
    } else if (childNode.nodeType === Node.ELEMENT_NODE) {
      processElementNode(childNode, container, options);
    } else {
      container.appendChild(childNode.cloneNode(true));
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

  if (text === '') {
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
  characters.forEach(char => {
    const span = document.createElement('span');
    span.classList.add(options.charClass);
    span.textContent = char === ' ' ? ' ' : char;
    visual.appendChild(span);
  });

  container.appendChild(
    createScreenReaderText(characters.join(''), options.srClass)
  );
  container.appendChild(visual);
}

/**
 * 要素ノードを処理します
 * @param {Element} elementNode 処理対象の要素ノード
 * @param {Node} container 処理結果を格納するコンテナ
 * @param {object} options 設定オプション
 */
function processElementNode(elementNode, container, options) {
  const newElement = elementNode.cloneNode(false); // 属性だけをコピー
  processChildNodes(elementNode, newElement, options);
  container.appendChild(newElement);
}
