/**
 * ライブラリが head に追加する CSS を作る
 */
import { generateKeyframes, toAnimationDeclarations } from './keyframes';
import { objectToCss } from './cssUtils';
import { groupChildrenSelector } from '../animations/boxGroupAnimation';

/** ローディング画面のアニメーション名 */
const LOADING_ANIMATION = 'loading';

/**
 * セレクタと宣言から CSS のルールを作る
 * @param {string} selector
 * @param {Object} declarations
 * @returns {string}
 */
const rule = (selector, declarations) =>
  `${selector}{${objectToCss(declarations)}}`;

/**
 * スタイルテキストを生成
 * @param {Object} options スタイル設定 (defaultOptions とマージしたもの)
 * @param {Object} classNames 自動生成クラス名 (createClassNames の戻り値)
 * @return {string} 生成されたスタイルテキスト
 */
export const generateStyleText = (options, classNames) => {
  const { styles, animations } = options;
  return [
    generateCommonStyles(styles.common, classNames),
    generateAnimationStyles(styles.animationTypes, classNames),
    generatePaceStyles(styles.pace, options, classNames),
    generateKeyframes(LOADING_ANIMATION, animations.loading.keyframes),
  ].join('');
};

/**
 * 共通スタイル (単語のまとまり・読み上げ用テキスト・ワイプの部品)
 * @param {Object} common styles.common
 * @param {Object} names 自動生成クラス名
 * @return {string}
 */
const generateCommonStyles = (common, names) => `
${rule(`.${names.word}`, common.word)}
${rule(`.${names.srText}`, common.screenReaderText)}
${rule(`.${names.cover}`, common.cover)}
${rule(`.${names.wipeWrapper}`, common.wipeWrapper)}
${rule(`.${names.wipeWrapper} ol,.${names.wipeWrapper} ul`, common.wipeWrapperLists)}
${rule(`.${names.wipeWrapper}>:not(ul):not(ol)`, common.wipeWrapperNonLists)}
`;

/**
 * アニメーションする要素の初期状態 (アニメーションが始まるまで隠す)
 * styles.animationTypes を上書きしても隠れるよう、先にまとめて opacity: 0 にする
 * @param {Object} types styles.animationTypes
 * @param {Object} names 自動生成クラス名
 * @return {string}
 */
const generateAnimationStyles = (types, names) => `
${rule(`.box-animation,${groupChildrenSelector(names)},.${names.char},.pace-running>:not(.pace),.text-animation,.${names.wipeItem},body`, { opacity: 0 })}
${rule(`.${names.char}`, types.char)}
${rule('.box-animation', types.boxAnimation)}
${rule('.text-animation', types.textAnimation)}
${rule(`.${names.wipeItem}`, types.wipeItem)}
`;

/**
 * styles.pace のキーと、そのスタイルを当てるセレクタ (書いた順に出力する)
 * Pace が作る要素: .pace > .pace-progress > .pace-progress-inner と .pace > .pace-activity
 * @type {Array<[string, string]>}
 */
const PACE_SELECTORS = [
  ['base', '.pace'],
  ['inactive', '.pace.pace-inactive'],
  ['progress', '.pace .pace-progress'],
  ['progressBefore', '.pace .pace-progress:before'],
  ['progressAfter', '.pace .pace-progress:after'],
  ['progressInner', '.pace-progress-inner'],
  ['activity', '.pace .pace-activity'],
  ['activityBefore', '.pace .pace-activity:before'],
  ['activityAfter', '.pace .pace-activity:after'],
];

/**
 * URL を CSS の url() にする (引用符とバックスラッシュ・改行をエスケープする)
 * @param {string} url
 * @returns {string}
 */
const toCssUrl = url =>
  `url("${String(url).replace(/["\\\n\r]/g, char => `\\${char.charCodeAt(0).toString(16)} `)}")`;

/**
 * ローディング画面の色の CSS 変数を定義する
 * :where() で詳細度を 0 にし、利用者の CSS (:root や body) で上書きできるようにする
 * @param {Object} options スタイル設定
 * @param {Object} names 自動生成クラス名
 * @return {string}
 */
const generateLoadingColorVars = (options, names) => {
  const vars = names.loadingColorVars;
  const values = {
    [vars.bg]: options.backgroundColor,
    [vars.text]: options.progressColor,
    [vars.item]: options.progressBarColor,
    [vars.accent]: options.progressAccentColor,
  };
  // 画像は指定されたときだけ定義する (利用者の CSS で指定することもできる)
  if (options.loadingImage) {
    values[names.loadingImageVar] = toCssUrl(options.loadingImage);
  }
  const declarations = Object.entries(values)
    .map(([name, value]) => `${name}:${value}`)
    .join(';');
  return `:where(:root){${declarations}}`;
};

/**
 * ローダーの要素のスタイル (アニメーションを付ける要素には animation も加える)
 * @param {Object} pace styles.pace
 * @param {Object} options スタイル設定
 * @return {string}
 */
const generateLoaderStyles = (pace, options) => {
  const { animationTargets = {} } = options.loadingPattern ?? {};
  return PACE_SELECTORS.map(([key, selector]) => {
    const hasAnimation = key in animationTargets;
    if (!pace[key] && !hasAnimation) return '';
    const delay = animationTargets[key];
    return rule(selector, {
      ...pace[key],
      ...(hasAnimation &&
        toAnimationDeclarations(LOADING_ANIMATION, options.animations.loading)),
      ...(delay ? { animationDelay: `${delay}s` } : {}),
    });
  }).join('\n');
};

/**
 * ローディング画面 (Pace) のスタイル
 * @param {Object} pace styles.pace
 * @param {Object} options スタイル設定 (色とアニメーション)
 * @param {Object} names 自動生成クラス名
 * @return {string}
 */
const generatePaceStyles = (pace, options, names) => `
${generateLoadingColorVars(options, names)}
${generateLoaderStyles(pace, options)}
${options.loadingPattern?.extraCss?.() ?? ''}
${rule('.pace-running', { ...pace.running, backgroundColor: `var(${names.loadingColorVars.bg})` })}
${rule('.pace-running>:not(.pace)', pace.runningContainer)}
${rule('.pace-done', pace.done)}
${rule(`.pace-done:not(.${names.loaded})>:not(.pace)`, pace.doneContainer)}
@media (prefers-reduced-motion: reduce){.pace *,.pace :before,.pace :after{animation:none!important}}
`;
