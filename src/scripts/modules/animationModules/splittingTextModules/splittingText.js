/**
 * テキストを1文字ずつspanで囲むユーティリティの中核モジュール
 */
import { initializeOptions } from './options.js';
import { processElement } from './processor.js';
import { setAriaLabel } from './accessibility.js';

export class SplittingText {
  /**
   * @param {string} selector テキストを分割する要素のセレクタ
   * @param {object} options 設定オプション
   */
  constructor(selector, options = {}) {
    this.options = initializeOptions(options);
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
      setAriaLabel(element);
      processElement(element, this.options);
      return element;
    });

    return processedElements;
  }

  /**
   * 各要素内の文字要素を取得します
   * @return {Map} 要素ごとの文字要素のマップ
   */
  getCharElements() {
    const charMap = new Map();

    this.elements.forEach(element => {
      const chars = element.querySelectorAll(`.${this.options.charClass}`);
      charMap.set(element, Array.from(chars));
    });

    return charMap;
  }

  /**
   * 静的ファクトリメソッド - より簡潔な使用方法を提供
   * @param {string} selector テキストを分割する要素のセレクタ
   * @param {object} options 設定オプション
   * @return {SplittingText} SplittingTextのインスタンス
   */
  static create(selector, options) {
    return new SplittingText(selector, options);
  }
}
