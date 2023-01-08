import { SplittingText } from './modules/splittingText.module';
import '/styles/text-animation.css';
import '/styles/object-animation.css';
new SplittingText('.text-animation');

import { getProps } from './modules/getProps.module';
import { gsapFunc } from './modules/gsapFunc.module';

const textAnimationItems = document.querySelectorAll('.text-animation');
textAnimationItems.forEach(item => {
  const chars = item.querySelectorAll('.char');
  item.classList.remove('text-animation');

  const props = getProps(item);

  gsapFunc(props, chars, item);
});

const animationTargets = document.querySelectorAll('.animation-target');

animationTargets.forEach(target => {
  const items = target.querySelectorAll('.animation-item');
  console.log(items);

  items.forEach(item => {
    const props = getProps(item);

    gsapFunc(props, item, target);
  });
});
