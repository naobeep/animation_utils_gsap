import { getProps } from './getProps.module';
import { gsapFunc } from './gsapFunc.module';

export const objectAnimationFunc = () => {
  document.querySelectorAll('.animation-target').forEach(target => {
    const items = target.querySelectorAll('.animation-item');
    items.forEach((item, i) => {
      item.classList.remove('animation-item');
      const props = getProps(item);
      gsapFunc(item, target, props, false);
    });
  });
};
