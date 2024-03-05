import { getProps } from './getProps.module';
import { setProps } from './setProps.module';

document.querySelectorAll('.box-animation').forEach(item => {
  item.outerHTML = `<div class="animation-target">${item.outerHTML}</div>`;
});
/**
 * ブロック要素のアニメーションを実行します。
 */
export const setBoxAnimation = settings => {
  document.querySelectorAll('.animation-target').forEach(target => {
    const items = target.querySelectorAll('.box-animation');
    items.forEach(item => {
      const props = getProps(item, settings);
      setProps(item, target, props, settings, false);
    });
  });
};
