/**
 * テキスト処理の実装モジュール
 */
import {
  splitTextIntoCharacters,
  wrapCharactersWithSpan,
  wrapWithAriaHidden,
} from './text-utils.js';
import { extractLeadingSpaces, extractTrailingSpaces } from './space-utils.js';

/**
 * 単純なテキスト分割処理を実行します
 * @param {Element} element 対象の要素
 * @param {object} options 設定オプション
 * @return {Element} 処理された要素
 */
export function processSimple(element, options) {
  const characters = splitTextIntoCharacters(element.textContent);
  const wrappedCharacters = wrapCharactersWithSpan(
    characters,
    options.charClass
  );
  element.innerHTML = wrapWithAriaHidden(wrappedCharacters);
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

  const ariaHiddenWrapper = document.createElement('span');
  ariaHiddenWrapper.setAttribute('aria-hidden', 'true');

  processChildNodes(tempContainer, ariaHiddenWrapper, options);

  element.innerHTML = '';
  element.appendChild(ariaHiddenWrapper);

  return element;
}

/**
 * 子ノードを再帰的に処理します
 * @param {Node} node 処理対象のノード
 * @param {Element} container 処理結果を格納するコンテナ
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
 * @param {Element} container 処理結果を格納するコンテナ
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
  const trimmedText = text.trim();

  if (leadingSpaces) {
    container.appendChild(document.createTextNode(leadingSpaces));
  }

  if (trimmedText) {
    appendCharactersToContainer(trimmedText, container, options.charClass);
  }

  if (trailingSpaces) {
    container.appendChild(document.createTextNode(trailingSpaces));
  }
}

/**
 * 文字をコンテナに追加します
 * @param {string} text テキスト
 * @param {Element} container 格納先コンテナ
 * @param {string} charClass 文字要素に適用するクラス名
 */
function appendCharactersToContainer(text, container, charClass) {
  const characters = splitTextIntoCharacters(text);
  const fragment = document.createDocumentFragment();

  characters.forEach(char => {
    const span = document.createElement('span');
    span.classList.add(charClass);
    // textContent 由来の文字はエスケープが解除されているため、innerHTML ではなく textContent で入れる
    span.textContent = char === ' ' ? ' ' : char;
    fragment.appendChild(span);
  });

  container.appendChild(fragment);
}

/**
 * 要素ノードを処理します
 * @param {Element} elementNode 処理対象の要素ノード
 * @param {Element} container 処理結果を格納するコンテナ
 * @param {object} options 設定オプション
 */
function processElementNode(elementNode, container, options) {
  const newElement = elementNode.cloneNode(false); // 属性だけをコピー
  processChildNodes(elementNode, newElement, options);
  container.appendChild(newElement);
}
