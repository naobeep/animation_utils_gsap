/**
 * setTextAnimation.module.js
 * テキストアニメーションを実行します。
 */
import { SplittingText } from './splittingText.module';
import { getProps } from './getProps.module';
import { setProps } from './setProps.module';

/**
 * テキストアニメーションを実行します。
 * @param {Object} settings アニメーションの設定
 * @param {string} selector アニメーション対象要素のセレクタ（デフォルト: '.text-animation'）
 * @return {Promise<Object>} アニメーション情報を含むオブジェクト
 */
export const setTextAnimation = async (
  settings = {},
  selector = '.text-animation'
) => {
  // テキストを分割
  const textSplitter = new SplittingText(selector);
  const elements = textSplitter.elements;

  // アニメーション情報を格納するオブジェクト
  const animationInfo = {
    elements: [],
    charElements: new Map(),
  };

  // 各要素に対してアニメーション設定を適用
  elements.forEach(element => {
    // 表示状態にする
    element.style.opacity = 1;

    // 文字要素を取得
    const chars = element.querySelectorAll(
      `.${textSplitter.options.charClass}`
    );

    // アニメーションプロパティを取得
    const props = getProps(element, settings);

    // アニメーション設定を適用
    setProps({
      animationItems: chars,
      triggerTarget: element,
      props,
      settings,
    });

    // アニメーション情報を記録
    animationInfo.elements.push(element);
    animationInfo.charElements.set(element, Array.from(chars));
  });

  return animationInfo;
};
