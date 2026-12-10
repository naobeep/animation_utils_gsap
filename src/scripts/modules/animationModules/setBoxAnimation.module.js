import { getProps } from './getProps.module';
import { setProps } from './setProps.module';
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
 */
export const setBoxAnimation = settings => {
  wrapBoxAnimationTargets(settings);

  // 各アニメーションターゲットに対してアニメーションを設定
  const targetSelector = createClassNames(settings).selector('animationTarget');
  document.querySelectorAll(targetSelector).forEach(target => {
    const items = target.querySelectorAll('.box-animation');

    items.forEach(item => {
      const props = getProps(item, settings);

      setProps({
        animationItems: item,
        triggerTarget: target,
        props,
        settings,
        isText: false,
      });
    });
  });
};
