import '/styles/object-animation.css';
import { getProps } from './getProps.module';
import { setAnimation } from './setAnimation.module';

/**
 * ブロック要素のアニメーションを実行します。
 */
export const objectAnimationFunc = () => {
  document.querySelectorAll('.animation-target').forEach(target => {
    const items = target.querySelectorAll('.animation-item');
    items.forEach((item, i) => {
      const props = getProps(item);
      setAnimation(item, target, props, false);
    });
  });
};
