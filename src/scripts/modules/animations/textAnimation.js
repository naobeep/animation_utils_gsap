/**
 * テキストアニメーション (.text-animation の文字を 1 文字ずつ動かす)
 */
import { SplittingText } from '../textSplit/splittingText.js';
import { getProps } from '../utilities/getProps';
import { createTween } from './createTween';
import { createStealTimeline, parseSteal } from './stealAnimation';
import { createClassNames } from '../classNames';

/**
 * テキストアニメーションを設定する
 * @param {Object} settings アニメーション設定
 * @param {string} [selector='.text-animation'] ターゲットセレクタ
 * @returns {Array<{ element: HTMLElement, animation: gsap.core.Animation }>}
 *   .text-animation の要素ごとのアニメーション (1 文字ずつの動きは stagger で 1 つにまとまる)
 */
export const setTextAnimation = (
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
    // テキストアニメーションを使わないページもあるので、要素が無くても警告しない
    showWarnings: false,
  });

  // 各要素にアニメーションを適用
  return [...textSplitter.elements].map(element => {
    // 表示を有効化
    element.style.opacity = 1;

    // 入れ子になった .text-animation の文字は、その要素のアニメーションで動かす
    const chars = [
      ...element.querySelectorAll(`.${textSplitter.options.charClass}`),
    ].filter(char => char.closest(selector) === element);

    const options = {
      trigger: element,
      props: getProps(element, settings),
      duration: settings.duration,
      markers: settings.markers,
    };
    // 最初に見つかったものが使われるので、優先する画面幅ごとのもの (sp: / pc:) を前に置く
    const { base, screen } = classNames.utilities(element.classList);
    const steal = parseSteal([...screen, ...base]);
    return {
      element,
      animation: steal
        ? createStealTimeline({ chars, ...steal, ...options })
        : createTween({ targets: chars, ...options }),
    };
  });
};
