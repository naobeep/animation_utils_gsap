import { getProps } from './getProps.module';
import { gsapFunc } from './gsapFunc.module';
import { settings } from './getSettings.module';
const { itemDelayTime } = settings;

export const objectAnimationFunc = () => {
  document.querySelectorAll('.animation-target').forEach(target => {
    let delayNums = [];
    const items = target.querySelectorAll('.animation-item');
    if (
      target.classList.contains('delay') ||
      target.classList.contains('shuffle')
    ) {
      for (let i = 0; i < items.length; i++) {
        delayNums[i] = itemDelayTime * i;
      }
    }
    if (target.classList.contains('shuffle')) {
      delayNums = delayNums.sort(() => Math.random() - 0.5);
    }
    items.forEach((item, i) => {
      const props = getProps(item);
      props.toProps.delay = delayNums[i];
      gsapFunc(props, item, target, false);
    });
  });
};
