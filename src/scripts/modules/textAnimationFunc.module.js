import { SplittingText } from './splittingText.module';
import { getProps } from './getProps.module';
import { gsapFunc } from './gsapFunc.module';

export const textAnimationFunc = async () => {
  await new SplittingText('.text-animation');
  document.querySelectorAll('.text-animation').forEach(item => {
    item.style.opacity = 1
    const chars = item.querySelectorAll('.char');
    const props = getProps(item);
    gsapFunc(chars, item, props);
  });
};
