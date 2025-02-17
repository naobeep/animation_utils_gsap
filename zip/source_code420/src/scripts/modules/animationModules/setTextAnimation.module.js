import { SplittingText } from './splittingText.module';
import { getProps } from './getProps.module';
import { setProps } from './setProps.module';

/**
 * テキストアニメーションを実行します。
 */
export const setTextAnimation = async settings => {
  await new SplittingText('.text-animation');
  document.querySelectorAll('.text-animation').forEach(item => {
    item.style.opacity = 1;
    const chars = item.querySelectorAll('.char');
    const props = getProps(item, settings);
    const arg = {
      animationItems: chars,
      triggerTarget: item,
      props,
      settings,
    };
    setProps(arg);
  });
};
