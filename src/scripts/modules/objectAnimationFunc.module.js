import '/styles/object-animation.css';
import { getProps } from './getProps.module';
import { setProps } from './setProps.module';

/**
 * ブロック要素のアニメーションを実行します。
 */
export const objectAnimationFunc = () => {
  document.querySelectorAll('.animation-target').forEach(target => {
    const items = target.querySelectorAll('.animation-item');
    items.forEach((item, i) => {
      const props = getProps(item);
      setProps(item, target, props, false);
    });
  });
};
