import { getProps } from './getProps.module';
import { setProps } from './setProps.module';

/**
 * .box-animation を .animation-target でラップする(ラップ済みのものはスキップ)
 *
 * レイアウトが変わりうるため、ローディング中(ページが非表示のうち)に済ませておけるよう
 * AnimationUtils の初期化時にも呼ばれる。
 * 要素を作り直さずに移動するので、イベントリスナーや要素への参照は保たれる。
 */
export const wrapBoxAnimationTargets = () => {
  document.querySelectorAll('.box-animation').forEach(item => {
    // すでにアニメーションターゲット内にある場合はスキップ
    if (item.closest('.animation-target')) return;

    const wrapper = document.createElement('div');
    wrapper.classList.add('animation-target');
    item.before(wrapper);
    wrapper.append(item);
  });
};

/**
 * ボックスアニメーションを設定する
 * @param {Object} settings アニメーション設定
 */
export const setBoxAnimation = settings => {
  wrapBoxAnimationTargets();

  // 各アニメーションターゲットに対してアニメーションを設定
  document.querySelectorAll('.animation-target').forEach(target => {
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
