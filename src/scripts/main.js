import { gsap, Bounce, Back, Elastic } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { SplittingText } from './modules/splittingText.module';
gsap.registerPlugin(ScrollTrigger);

const settings = await fetch('/settings.json').then(res => res.json());
console.log(settings);
const { transitionDelay, effectDuration, convergenceDuration, textRootMargin } =
  settings;

new SplittingText('.text-animation');

const actions = ['.back', '.bounce', '.elastic'];
const selectors = [];

const easeSelector = {
  back: {
    ease: Back.easeOut,
  },
  bounce: {
    ease: Bounce.easeOut,
  },
  elastic: {
    ease: Elastic.easeOut,
  },
};

const addShuffle = el => {
  if (el.classList.contains('shuffle')) {
    console.log('shuffle');
    return { from: 'random' };
  }
};

const addDirection = el => {
  if (el.classList.contains('horizontal')) {
    console.log('horizontal');
    return { x: 0 };
  } else {
    return { y: 100 };
  }
};

const addConvergence = el => {
  if (el.classList.contains('convergence')) {
    console.log('convergence: ', convergenceDuration);
    return { amount: convergenceDuration };
  } else {
    console.log('each:', transitionDelay);
    return { each: transitionDelay };
  }
};

actions.forEach(act => {
  selectors.push(document.querySelectorAll(act));
});
selectors.forEach((act, i) => {
  act.forEach(el => {
    const chars = el.querySelectorAll('.char');
    gsap.to(chars, {
      opacity: 1,
      ...addDirection(el),
      color: 'red',
      ...easeSelector[actions[i].slice(1)],
      stagger: {
        ...addShuffle(el),
        ...addConvergence(el),
      },
      scrollTrigger: {
        trigger: el,
        start: textRootMargin,
        markers: true,
      },
    });
  });
});
