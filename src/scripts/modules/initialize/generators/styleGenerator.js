// スタイルテキスト生成関数
import { generateKeyframes } from './keyframeGenerator';
import { generateAnimationCSS } from '../utils/animations';
import { objectToCss } from '../utils/cssUtils';

/**
 * スタイルテキストを生成
 * @param {Object} options - スタイル設定オプション
 * @param {Object} classNames - 自動生成クラス名(createClassNames の戻り値)
 * @return {string} 生成されたスタイルテキスト
 */
export const generateStyleText = (options, classNames) => {
  // アニメーション関連のCSSを生成
  const keyframeAnimationCss = generateAnimationsCSS(options.animations);

  // 各スタイルブロックをCSSに変換
  const styles = options.styles;

  // 共通スタイル
  const commonCss = generateCommonStyles(styles.common, classNames);

  // アニメーションスタイル
  const animationTypeCss = generateAnimationStyles(
    styles.animationTypes,
    classNames
  );

  // Paceローダースタイル
  const paceCss = generatePaceStyles(styles.pace, options);

  // 全てのCSSを結合
  return `${commonCss}${animationTypeCss}${paceCss}${keyframeAnimationCss.loadingKeyframes}`;
};

/**
 * 共通スタイルの生成
 * @param {Object} commonStyles - 共通スタイル設定
 * @param {Object} classNames - 自動生成クラス名
 * @return {string} 生成されたCSS
 */
const generateCommonStyles = (commonStyles, classNames) => {
  const {
    cover,
    wipeWrapper,
    wipeWrapperLists,
    wipeWrapperNonLists,
    screenReaderText,
    word,
  } = commonStyles;
  const names = classNames;

  return `
.${names.word}{${objectToCss(word)}}
.${names.srText}{${objectToCss(screenReaderText)}}
.${names.cover}{${objectToCss(cover)}}
.${names.wipeWrapper}{${objectToCss(wipeWrapper)}}
.${names.wipeWrapper} ol,.${names.wipeWrapper} ul{${objectToCss(wipeWrapperLists)}}
.${names.wipeWrapper}>:not(ul):not(ol){${objectToCss(wipeWrapperNonLists)}}
`;
};

/**
 * アニメーションスタイルの生成
 * @param {Object} animStyles - アニメーションスタイル設定
 * @param {Object} classNames - 自動生成クラス名
 * @return {string} 生成されたCSS
 */
const generateAnimationStyles = (animStyles, classNames) => {
  const { boxAnimation, char, textAnimation, wipeItem } = animStyles;
  const names = classNames;

  return `
.box-animation,.${names.char},.pace-running .container,.pace-running footer,.pace-running header,.pace-running main,.text-animation,.${names.wipeItem},body{${objectToCss(
    { opacity: 0 }
  )}}
.${names.char}{${objectToCss(char)}}
.box-animation{${objectToCss(boxAnimation)}}
.text-animation{${objectToCss(textAnimation)}}
.${names.wipeItem}{${objectToCss(wipeItem)}}
`;
};

/**
 * Paceローダーのスタイル生成
 * @param {Object} paceStyles - Paceスタイル設定
 * @param {Object} options - 全体オプション
 * @return {string} 生成されたCSS
 */
const generatePaceStyles = (paceStyles, options) => {
  const {
    base,
    inactive,
    progress,
    progressAfter,
    progressInner,
    running,
    runningContainer,
    done,
    doneContainer,
  } = paceStyles;

  // 動的なスタイル値を設定
  const paceProgressStyle = {
    ...progress,
    color: options.progressColor,
  };

  const paceProgressInnerStyle = {
    ...progressInner,
    backgroundColor: options.progressBarColor,
  };

  const paceRunningStyle = {
    ...running,
    backgroundColor: options.backgroundColor,
  };

  // loadingアニメーションのCSSを取得
  const loadingAnimation = generateAnimationCSS(
    'loading',
    options.animations.loading
  );
  paceProgressInnerStyle.animation = loadingAnimation
    .split('animation:')[1]
    .trim();

  return `
.pace{${objectToCss(base)}}
.pace.pace-inactive{${objectToCss(inactive)}}
.pace .pace-progress{${objectToCss(paceProgressStyle)}}
.pace .pace-progress:after{${objectToCss(progressAfter)}}
.pace-progress-inner{${objectToCss(paceProgressInnerStyle)}}
.pace-running{${objectToCss(paceRunningStyle)}}
.pace-running .container,.pace-running footer,.pace-running header,.pace-running main{${objectToCss(
    runningContainer
  )}}
.pace-done{${objectToCss(done)}}
.pace-done .container{${objectToCss(doneContainer)}}
`;
};

/**
 * 全てのアニメーションCSSを生成
 * @param {Object} animations - アニメーション設定オブジェクト
 * @return {Object} 生成されたアニメーションCSS
 */
const generateAnimationsCSS = animations => {
  const result = {};

  // 各アニメーションに対してCSSとキーフレームを生成
  for (const animName in animations) {
    const animSettings = animations[animName];
    result[`${animName}Animation`] = generateAnimationCSS(
      animName,
      animSettings
    );
    result[`${animName}Keyframes`] = generateKeyframes(
      animName,
      animSettings.keyframes
    );
  }

  return result;
};
