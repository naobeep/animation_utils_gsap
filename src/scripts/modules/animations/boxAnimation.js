/**
 * ボックスアニメーション (.box-animation の要素を丸ごと動かす)
 */
import { getProps } from '../utilities/getProps';
import { createTween } from './createTween';
import { createClassNames } from '../classNames';

/** ボックスアニメーションの対象 */
const BOX_SELECTOR = '.box-animation';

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

  document.querySelectorAll(BOX_SELECTOR).forEach(item => {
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
 * ラップした .au-animation-target を発火地点の基準にする (要素自身は動いて位置が変わるため)
 * @param {Object} settings アニメーション設定
 * @returns {Array<{ element: HTMLElement, animation: gsap.core.Tween }>}
 *   .box-animation の要素ごとのアニメーション
 */
export const setBoxAnimation = settings => {
  wrapBoxAnimationTargets(settings);

  const targetSelector = createClassNames(settings).selector('animationTarget');
  return [...document.querySelectorAll(targetSelector)].flatMap(target =>
    [...target.querySelectorAll(BOX_SELECTOR)].map(item => ({
      element: item,
      animation: createTween({
        targets: item,
        trigger: target,
        props: getProps(item, settings, { text: false }),
        duration: settings.duration,
        markers: settings.boxMarkers,
      }),
    }))
  );
};
