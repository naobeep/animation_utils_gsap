import { getProps } from './getProps.module';
import { gsapFunc } from './gsapFunc.module';

export const textAnimationFunc = () => {
  document.querySelectorAll('.text-animation').forEach(item => {
    const chars = item.querySelectorAll('.char');
    const props = getProps(item);
    gsapFunc(chars, item, props);
  });
};
