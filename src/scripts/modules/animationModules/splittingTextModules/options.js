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
    srClass: options.srClass || 'text-animation-sr',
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
