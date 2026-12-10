/**
 * オプションの初期化と管理を行うモジュール
 */

/**
 * オプションを初期化し、デフォルト値を設定します
 * @param {object} options ユーザー指定のオプション
 * @return {object} 初期化されたオプション
 */
export function initializeOptions(options) {
  return {
    charClass: options.charClass || 'char',
    // 文字要素に併せて付けるクラス(旧クラス名の互換用など)
    additionalCharClasses: options.additionalCharClasses || [],
    srClass: options.srClass || 'sr-text',
    // 途中で改行させない単語のまとまりに付けるクラス
    wordClass: options.wordClass || 'word',
    preserveStructure:
      options.preserveStructure !== undefined
        ? options.preserveStructure
        : true,
    preserveSpaces:
      options.preserveSpaces !== undefined ? options.preserveSpaces : true,
    showWarnings:
      options.showWarnings !== undefined ? options.showWarnings : true,
  };
}
