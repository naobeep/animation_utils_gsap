// スタイルテキスト生成関数
import { generateKeyframes } from './keyframeGenerator';
import { generateAnimationCSS } from '../utils/animations';

/**
 * スタイルテキストを生成
 * @param {Object} options - スタイル設定オプション
 * @return {string} 生成されたスタイルテキスト
 */
export const generateStyleText = options => {
  // アニメーション関連のCSSを生成
  const animationCSS = generateAnimationsCSS(options.animations);

  // 基本的なスタイルをテンプレートリテラルで定義
  return `
.cover,.pace{top:0;left:0;right:0;bottom:0}.char,.wipe-wrapper{display:inline-block}.box-animation,.char,.pace-running .container,.pace-running footer,.pace-running header,.pace-running main,.text-animation,.wipe-item,body{opacity:0}.pace-done,.pace-done .container,.pace-running{transition:opacity 1s;opacity:1}.pace-running{background-color:${options.backgroundColor}}.pace{position:fixed;z-index:2000;margin:auto;width:200px;height:50px;pointer-events:none;user-select:none;box-sizing:border-box;border-radius:10px;background-clip:padding-box}.pace.pace-inactive{display:none}.pace .pace-progress{transform:none!important;text-align:center;font-weight:100;font-size:3em;font-family:'Helvetica Neue','Yu Gothic',Meiryo,sans-serif;color:${options.progressColor}}.pace .pace-progress:after{content:attr(data-progress-text);display:block}.pace-progress-inner{background-color:${options.progressBarColor};width:10px;height:10px;margin:0 auto;transform-origin:center 500%;translate:0 -500%;${animationCSS.loadingAnimation}}${animationCSS.loadingKeyframes}.cover{position:absolute}.wipe-wrapper{position:relative;overflow:hidden;width:fit-content;height:fit-content}.wipe-wrapper ol,.wipe-wrapper ul{padding-left:20px}.wipe-wrapper>:not(ul):not(ol){padding-left:0}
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
