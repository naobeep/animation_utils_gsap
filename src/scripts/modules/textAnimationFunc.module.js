import '/styles/text-animation.css';
import { SplittingText } from './splittingText.module';
import { getProps } from './getProps.module';
import { setAnimation } from './setAnimation.module';

/**
 * テキストアニメーションを実行します。
 */
export const textAnimationFunc = async () => {
  await new SplittingText('.text-animation');
  document.querySelectorAll('.text-animation').forEach(item => {
    item.style.opacity = 1;
    const chars = item.querySelectorAll('.char');
    const props = getProps(item);
    setAnimation(chars, item, props);
  });
};
