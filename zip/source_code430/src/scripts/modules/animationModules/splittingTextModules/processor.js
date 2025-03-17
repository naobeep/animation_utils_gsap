/**
 * 要素の処理を行うモジュール
 */
import { processWithStructure, processSimple } from './text-processor.js';

/**
 * 要素に対してテキスト分割処理を適用します
 * @param {Element} element 処理対象の要素
 * @param {object} options 設定オプション
 * @return {Element} 処理された要素
 */
export function processElement(element, options) {
  if (options.preserveStructure) {
    processWithStructure(element, options);
  } else {
    processSimple(element, options);
  }
  return element;
}
