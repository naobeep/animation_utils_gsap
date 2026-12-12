import { getProps } from '../utilities/getProps';
import { setProps } from './createTween';
import { createClassNames } from '../classNames';

/**
 * .box-animation を .au-animation-target でラップする(ラップ済みのものはスキップ)
 *
 * レイアウトが変わりうるため、ローディング中(ページが非表示のうち)に済ませておけるよう
 * AnimationUtils の初期化時にも呼ばれる。
 * 要素を作り直さずに移動するので、イベントリスナーや要素への参照は保たれる。
 * @param {Object} settings アニメーション設定
 */
export const wrapBoxAnimationTargets = settings => {
  const classNames = createClassNames(settings);

  document.querySelectorAll('.box-animation').forEach(item => {
    // すでにアニメーションターゲット内にある場合はスキップ
    if (item.closest(classNames.selector('animationTarget'))) return;

    const wrapper = document.createElement('div');
    wrapper.classList.add(...classNames.list('animationTarget'));
    item.before(wrapper);
    wrapper.append(item);
  });
};

/**
 * ボックスアニメーションを設定する
 * @param {Object} settings アニメーション設定
 * @returns {Array<{ element: HTMLElement, animation: gsap.core.Tween }>}
 *   .box-animation の要素ごとのアニメーション
 */
export const setBoxAnimation = settings => {
  wrapBoxAnimationTargets(settings);

  // 各アニメーションターゲットに対してアニメーションを設定
  const targetSelector = createClassNames(settings).selector('animationTarget');
  return [...document.querySelectorAll(targetSelector)].flatMap(target =>
    [...target.querySelectorAll('.box-animation')].map(item => ({
      element: item,
      animation: setProps({
        animationItems: item,
        triggerTarget: target,
        props: getProps(item, settings),
        settings,
        isText: false,
      }),
    }))
  );
};
