/**
 * setTextAnimation.module.js
 * テキストアニメーションを実行します。
 */
// import { SplittingText } from './splittingText.module';
import { SplittingText } from './splittingTextModules/splittingText.js';
import { getProps } from './getProps.module';
import { setProps } from './setProps.module';
import { createClassNames } from '../classNames';

/**
 * テキストアニメーションを設定する
 * @param {Object} settings アニメーション設定
 * @param {string} [selector='.text-animation'] ターゲットセレクタ
 * @returns {Promise<Object>} アニメーション情報
 */
export const setTextAnimation = async (
  settings = {},
  selector = '.text-animation'
) => {
  // テキスト分割処理
  const classNames = createClassNames(settings);
  const [charClass, ...additionalCharClasses] = classNames.list('char');
  const textSplitter = new SplittingText(selector, {
    charClass,
    additionalCharClasses,
    srClass: classNames.srText,
    wordClass: classNames.word,
  });
  const elements = textSplitter.elements;

  // 結果格納用オブジェクト
  const animationInfo = {
    elements: [],
    charElements: new Map(),
  };

  // 各要素にアニメーションを適用
  elements.forEach(element => {
    // 表示を有効化
    element.style.opacity = 1;

    // 文字要素を取得
    const chars = element.querySelectorAll(
      `.${textSplitter.options.charClass}`
    );

    // プロパティを取得してアニメーションを設定
    const props = getProps(element, settings);
    setProps({
      animationItems: chars,
      triggerTarget: element,
      props,
      settings,
    });

    // 結果を記録
    animationInfo.elements.push(element);
    animationInfo.charElements.set(element, Array.from(chars));
  });

  return animationInfo;
};
