/**
 * ライブラリが head に追加する CSS を作る
 */
import { generateKeyframes, toAnimationDeclarations } from './keyframes';
import { objectToCss } from './cssUtils';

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
${rule(`.box-animation,.${names.char},.pace-running>:not(.pace),.text-animation,.${names.wipeItem},body`, { opacity: 0 })}
${rule(`.${names.char}`, types.char)}
${rule('.box-animation', types.boxAnimation)}
${rule('.text-animation', types.textAnimation)}
${rule(`.${names.wipeItem}`, types.wipeItem)}
`;

/**
 * ローディング画面 (Pace) のスタイル
 * @param {Object} pace styles.pace
 * @param {Object} options スタイル設定 (色とアニメーション)
 * @param {Object} names 自動生成クラス名
 * @return {string}
 */
const generatePaceStyles = (pace, options, names) => `
${rule('.pace', pace.base)}
${rule('.pace.pace-inactive', pace.inactive)}
${rule('.pace .pace-progress', { ...pace.progress, color: options.progressColor })}
${rule('.pace .pace-progress:after', pace.progressAfter)}
${rule('.pace-progress-inner', {
  ...pace.progressInner,
  backgroundColor: options.progressBarColor,
  ...toAnimationDeclarations(LOADING_ANIMATION, options.animations.loading),
})}
${rule('.pace-running', { ...pace.running, backgroundColor: options.backgroundColor })}
${rule('.pace-running>:not(.pace)', pace.runningContainer)}
${rule('.pace-done', pace.done)}
${rule(`.pace-done:not(.${names.loaded})>:not(.pace)`, pace.doneContainer)}
`;
