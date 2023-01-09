
import { getProps } from './getProps.module';
import { gsapFunc } from './gsapFunc.module';

export const coverSlideAnimationFunc = () => {
  document.querySelectorAll('.animation-target').forEach(target => {
    const items = target.querySelectorAll('.animation-item');
    items.forEach(item => {
      const props = getProps(item);
      gsapFunc(props, item, target, false);
    });
  });
};
