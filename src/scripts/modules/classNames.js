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
import { splitByScreen } from './utilities/screen';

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

/**
 * ローディング画面の色の CSS 変数名(接頭辞と `--` を除いた部分)
 * 利用者が CSS で上書きすることもできる(例: :root { --au-loading-bg: #000; })
 */
const LOADING_COLOR_VARS = {
  bg: 'loading-bg',
  text: 'loading-text',
  item: 'loading-item',
  accent: 'loading-accent',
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
 * @param {{ classPrefix: string, legacyClassNames: boolean, breakpoint: number }} settings
 */
export const createClassNames = ({
  classPrefix,
  legacyClassNames,
  breakpoint,
}) => {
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

  /** ローディング画面の色の CSS 変数名 (例: { bg: '--au-loading-bg', ... }) */
  const loadingColorVars = Object.fromEntries(
    Object.entries(LOADING_COLOR_VARS).map(([key, name]) => [
      key,
      `--${classPrefix}${name}`,
    ])
  );

  return {
    ...names,
    list,
    loadingColorVars,

    /** ローディング画面の進み具合 (0%〜99%) の CSS 変数名。ring などのパターンが使う */
    loadingProgressVar: `--${classPrefix}loading-progress`,

    /** ローディング画面に出す画像 (url(...)) の CSS 変数名。logo パターンが使う */
    loadingImageVar: `--${classPrefix}loading-image`,

    /** ローディング画面の色の参照 (例: { bg: 'var(--au-loading-bg)', ... }) */
    loadingColorRefs: Object.fromEntries(
      Object.entries(loadingColorVars).map(([key, name]) => [
        key,
        `var(${name})`,
      ])
    ),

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
     *
     * 画面幅ごとのもの (au-sp:delay0 など) は、今の画面幅で効くものだけを screen に分けて返す。
     * 同じ項目では、書いた順番によらず screen を base より優先する。
     * @param {DOMTokenList|string[]} classList
     * @returns {{ base: string[], screen: string[] }}
     */
    utilities: classList =>
      splitByScreen(
        Array.from(classList).flatMap(className => {
          if (classPrefix && className.startsWith(classPrefix)) {
            return [className.slice(classPrefix.length)];
          }
          return !classPrefix || legacyClassNames ? [className] : [];
        }),
        breakpoint
      ),
  };
};
