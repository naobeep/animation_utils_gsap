import '/styles/box-animation.css';
import { getProps } from './getProps.module';
import { setProps } from './setProps.module';

document.querySelectorAll('.animation-item').forEach(item => {
  item.outerHTML = `<div class="animation-target">${item.outerHTML}</div>`;
});
/**
 * ブロック要素のアニメーションを実行します。
 */
export const setBoxAnimation = () => {
  document.querySelectorAll('.animation-target').forEach(target => {
    const items = target.querySelectorAll('.animation-item');
    items.forEach(item => {
      const props = getProps(item);
      setProps(item, target, props, false);
    });
  });
};
