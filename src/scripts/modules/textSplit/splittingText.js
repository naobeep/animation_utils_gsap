/**
 * テキストを1文字ずつspanで囲むユーティリティの中核モジュール
 */
import { initializeOptions } from './options.js';
import { processElement } from './textProcessor.js';

export class SplittingText {
  /**
   * @param {string} selector テキストを分割する要素のセレクタ
   * @param {object} options 設定オプション
   */
  constructor(selector, options = {}) {
    this.options = {
      ...initializeOptions(options),
      // 対象の要素の中にある対象の要素は、それ自身の処理で分割するので飛ばす
      // (外側の処理で分割すると、内側の処理で二重に分割されてしまう)
      skipSelector: selector,
    };
    this.elements = document.querySelectorAll(selector);

    if (this._shouldShowWarning()) {
      console.warn(
        `SplittingText: No elements found for selector "${selector}"`
      );
    }

    this.process();
  }

  /**
   * 警告を表示すべきかどうかを判断します
   * @return {boolean} 警告を表示すべきかどうか
   * @private
   */
  _shouldShowWarning() {
    return this.elements.length === 0 && this.options.showWarnings;
  }

  /**
   * 全ての対象要素に対してテキスト分割処理を実行します
   * @return {Array<Element>} 処理された要素の配列
   */
  process() {
    const processedElements = Array.from(this.elements).map(element => {
      processElement(element, this.options);
      return element;
    });

    return processedElements;
  }
}
