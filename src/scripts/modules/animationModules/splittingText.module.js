/**
 * テキストを1文字ずつspanで囲むユーティリティクラス
 * HTML構造やクラス、スペースを保持する機能を追加
 */
export class SplittingText {
  /**
   * @param {string} selector テキストを分割する要素のセレクタ
   * @param {object} options 設定オプション
   * @param {string} options.charClass 各文字を囲むspanに付与するクラス名（デフォルト: "char"）
   * @param {boolean} options.preserveStructure 既存のHTML構造を保持するかどうか（デフォルト: true）
   * @param {boolean} options.preserveSpaces 要素間のスペースを保持するかどうか（デフォルト: true）
   * @param {boolean} options.showWarnings 警告メッセージを表示するかどうか（デフォルト: true）
   */
  constructor(selector, options = {}) {
    this.options = {
      charClass: options.charClass || 'char',
      preserveStructure:
        options.preserveStructure !== undefined
          ? options.preserveStructure
          : true,
      preserveSpaces:
        options.preserveSpaces !== undefined ? options.preserveSpaces : true,
      showWarnings:
        options.showWarnings !== undefined ? options.showWarnings : true,
    };

    this.elements = document.querySelectorAll(selector);

    if (this.elements.length === 0 && this.options.showWarnings) {
      console.warn(
        `SplittingText: No elements found for selector "${selector}"`
      );
    }

    this.process();
  }

  /**
   * 全ての対象要素に対してテキスト分割処理を実行します。
   * @return {Array<Element>} 処理された要素の配列
   */
  process() {
    const processedElements = Array.from(this.elements).map(element => {
      // アクセシビリティのためにaria-labelを設定
      this.setAriaLabel(element);

      if (this.options.preserveStructure) {
        this.processWithStructure(element);
      } else {
        this.processSimple(element);
      }

      return element;
    });

    return processedElements;
  }

  /**
   * 単純なテキスト分割処理を実行します。
   * @param {Element} element 対象の要素
   * @return {Element} 処理された要素
   */
  processSimple(element) {
    const characters = this.splitTextIntoCharacters(element.textContent, false);
    const wrappedCharacters = this.wrapCharactersWithSpan(characters);
    element.innerHTML = this.wrapWithAriaHidden(wrappedCharacters);
    return element;
  }

  /**
   * HTML構造を保持しながらテキスト分割処理を実行します。
   * 子要素のspanに付与されたクラスを保持します。
   * @param {Element} element 対象の要素
   * @return {Element} 処理された要素
   */
  processWithStructure(element) {
    // 元のHTML構造を保持するために、一時的なコンテナを作成
    const tempContainer = document.createElement('div');
    tempContainer.innerHTML = element.innerHTML;

    // aria-hiddenラッパーを作成
    const ariaHiddenWrapper = document.createElement('span');
    ariaHiddenWrapper.setAttribute('aria-hidden', 'true');

    // 子要素を処理
    this.processChildNodes(tempContainer, ariaHiddenWrapper);

    // 元の要素の内容をクリアして処理済みの内容を追加
    element.innerHTML = '';
    element.appendChild(ariaHiddenWrapper);

    return element;
  }

  /**
   * 子ノードを再帰的に処理します
   * @param {Node} node 処理対象のノード
   * @param {Element} container 処理結果を格納するコンテナ
   */
  processChildNodes(node, container) {
    // 各子ノードを処理
    Array.from(node.childNodes).forEach(childNode => {
      // テキストノードの場合
      if (childNode.nodeType === Node.TEXT_NODE) {
        const text = childNode.textContent;

        // 空のテキストノードは無視
        if (text === '') {
          return;
        }

        // 前後のスペースを検出して保持
        const leadingSpaces = this.options.preserveSpaces
          ? this.extractLeadingSpaces(text)
          : '';
        const trailingSpaces = this.options.preserveSpaces
          ? this.extractTrailingSpaces(text)
          : '';

        // 前後のスペースを除いたテキスト
        const trimmedText = text.trim();

        // リーディングスペースを追加（存在する場合）
        if (leadingSpaces) {
          container.appendChild(document.createTextNode(leadingSpaces));
        }

        // 実際のテキスト内容があれば処理
        if (trimmedText) {
          const characters = this.splitTextIntoCharacters(trimmedText, true);
          const fragment = document.createDocumentFragment();

          characters.forEach(char => {
            const span = document.createElement('span');
            span.classList.add(this.options.charClass);

            // 親がspanでクラスを持っている場合、そのクラスを追加
            if (node.nodeName === 'SPAN' && node.classList.length > 0) {
              Array.from(node.classList).forEach(className => {
                // 既にcharクラスがある場合は追加しない
                if (className !== this.options.charClass) {
                  span.classList.add(className);
                }
              });
            }

            // 空白文字はnbspに置換
            span.innerHTML = char === ' ' ? '&nbsp;' : char;
            fragment.appendChild(span);
          });

          container.appendChild(fragment);
        }

        // トレーリングスペースを追加（存在する場合）
        if (trailingSpaces) {
          container.appendChild(document.createTextNode(trailingSpaces));
        }
      }
      // 要素ノードの場合、再帰的に処理
      else if (childNode.nodeType === Node.ELEMENT_NODE) {
        const newElement = childNode.cloneNode(false); // 属性だけをコピー

        // spanタグの場合
        if (childNode.nodeName === 'SPAN') {
          // 内部のテキストも処理するために再帰呼び出し
          this.processChildNodes(childNode, newElement);
        } else {
          // span以外のタグは構造をそのまま保持
          newElement.innerHTML = childNode.innerHTML;
        }

        container.appendChild(newElement);
      }
      // その他のノードタイプはそのまま追加
      else {
        container.appendChild(childNode.cloneNode(true));
      }
    });
  }

  /**
   * テキストの先頭にあるスペースを抽出します
   * @param {string} text 対象のテキスト
   * @return {string} 先頭のスペース文字列
   */
  extractLeadingSpaces(text) {
    const match = text.match(/^(\s+)/);
    return match ? match[1] : '';
  }

  /**
   * テキストの末尾にあるスペースを抽出します
   * @param {string} text 対象のテキスト
   * @return {string} 末尾のスペース文字列
   */
  extractTrailingSpaces(text) {
    const match = text.match(/(\s+)$/);
    return match ? match[1] : '';
  }

  /**
   * 要素にaria-label属性を設定します。
   * @param {Element} element 対象の要素
   * @return {Element} 処理された要素
   */
  setAriaLabel(element) {
    element.setAttribute('aria-label', element.innerText);
    return element;
  }

  /**
   * テキストを前処理して文字の配列に分割します。
   * @param {string} text 分割対象のテキスト
   * @param {boolean} preserveInnerSpaces 単語間のスペースを保持するかどうか
   * @return {string[]} 分割された文字の配列
   */
  splitTextIntoCharacters(text, preserveInnerSpaces = false) {
    // 改行と連続スペースの処理
    let processedText = text
      .replace(/\r?\n/g, '') // 改行を削除
      .replace(/ {2,}/g, ' ') // 連続する空白を1つに
      .trim(); // 前後の空白を削除

    // if (!preserveInnerSpaces) {
    //   processedText = processedText
    //     .replace(/ {2,}/g, ' ') // 連続する空白を1つに
    //     .trim(); // 前後の空白を削除
    // }

    return processedText.split(''); // 1文字ずつ分割
  }

  /**
   * 文字の配列を<span>タグで囲んだHTML文字列に変換します。
   * @param {string[]} characters 分割された文字の配列
   * @return {string} spanで囲まれたHTML文字列
   */
  wrapCharactersWithSpan(characters) {
    return characters
      .map(char => {
        // 空白文字は&nbsp;に置換
        const content = char === ' ' ? '&nbsp;' : char;
        return `<span class="${this.options.charClass}">${content}</span>`;
      })
      .join('');
  }

  /**
   * HTML文字列をaria-hidden属性を持つspanで囲みます。
   * @param {string} html spanで囲まれた文字列
   * @return {string} aria-hiddenで囲まれたHTML
   */
  wrapWithAriaHidden(html) {
    return `<span aria-hidden="true">${html}</span>`;
  }

  /**
   * 各要素内の文字要素を取得します。
   * @return {Object} 要素ごとの文字要素のマップ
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
