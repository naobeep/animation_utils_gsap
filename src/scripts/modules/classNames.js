/**
 * クラス名の管理
 *
 * - ユーティリティ(delay1, move-y など)は接頭辞付きで書く(既定: au-delay1)
 * - 自動生成する要素のクラス(.au-char, .au-cover など)にも接頭辞を付ける
 * - 基本クラス(text-animation / box-animation / wipe)には接頭辞を付けない
 *
 * legacyClassNames: true のときは 4.x までの接頭辞なしの書き方も受け付け、
 * 自動生成する要素には旧クラス名も併せて付ける(既存サイトの CSS を壊さないため)。
 */

/** 自動生成する要素のクラス名(接頭辞を除いた部分) */
const GENERATED_CLASS_NAMES = {
  char: 'char',
  word: 'word',
  srText: 'sr-text',
  animationTarget: 'animation-target',
  wipeWrapper: 'wipe-wrapper',
  wipeItem: 'wipe-item',
  cover: 'cover',
  // ローディング後のフェードインが終わったら body に付ける
  loaded: 'loaded',
};

/** 4.x までの自動生成クラス名(legacyClassNames 用) */
const LEGACY_CLASS_NAMES = {
  char: 'char',
  animationTarget: 'animation-target',
  wipeWrapper: 'wipe-wrapper',
  wipeItem: 'wipe-item',
  cover: 'cover',
};

/**
 * 設定からクラス名の一式を作る
 * @param {{ classPrefix: string, legacyClassNames: boolean }} settings
 */
export const createClassNames = ({ classPrefix, legacyClassNames }) => {
  const names = Object.fromEntries(
    Object.entries(GENERATED_CLASS_NAMES).map(([key, name]) => [
      key,
      `${classPrefix}${name}`,
    ])
  );

  /**
   * 要素に付けるクラス名の配列(旧書式が有効なら旧クラス名も含む)
   * @param {keyof GENERATED_CLASS_NAMES} key
   * @returns {string[]}
   */
  const list = key => {
    const legacy = LEGACY_CLASS_NAMES[key];
    return legacyClassNames && legacy && legacy !== names[key]
      ? [names[key], legacy]
      : [names[key]];
  };

  return {
    ...names,
    list,

    /**
     * 要素を探すためのセレクタ(旧書式が有効なら旧クラス名にも一致する)
     * @param {keyof GENERATED_CLASS_NAMES} key
     * @returns {string}
     */
    selector: key =>
      list(key)
        .map(name => `.${name}`)
        .join(','),

    /**
     * 要素のクラスからユーティリティ名(接頭辞を除いたもの)を取り出す
     * 旧書式が有効なら、接頭辞の無いクラスもそのままユーティリティ名として扱う
     * @param {DOMTokenList|string[]} classList
     * @returns {string[]}
     */
    utilities: classList =>
      Array.from(classList).flatMap(className => {
        if (classPrefix && className.startsWith(classPrefix)) {
          return [className.slice(classPrefix.length)];
        }
        return !classPrefix || legacyClassNames ? [className] : [];
      }),
  };
};
