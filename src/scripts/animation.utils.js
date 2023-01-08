import { gsap, Bounce, Back, Elastic } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { SplittingText } from './modules/splittingText.module';
import '/styles/text-animation.css';
import '/styles/object-animation.css';
gsap.registerPlugin(ScrollTrigger);
new SplittingText('.text-animation');

import { getProps, settings } from './modules/getProps.module';
import { gsapFunc } from "./modules/gsapFunc.module";

const {
  amountTime,
  backConfig,
  delayTime,
  elasticConfig,
  effectDuration,
  markers,
  rootMargin,
} = settings;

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

    console.log(props);
    gsapFunc(props, item, target);
  });
});

const coverSlide = document.querySelector('.cover-slide');

gsap.fromTo(
  ':root',
  {
    '--cover-translate': '-100% 0',
  },
  {
    '--cover-translate': '100% 0',
    duration:effectDuration
  }
);
