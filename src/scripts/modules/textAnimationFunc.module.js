import { getProps } from './getProps.module';
import { gsapFunc } from './gsapFunc.module';

export const textAnimationFunc = () => {
  document.querySelectorAll('.text-animation').forEach(item => {
    const chars = item.querySelectorAll('.char');
    item.classList.remove('text-animation');
    const props = getProps(item);
    gsapFunc(props, chars, item);
  });
};
