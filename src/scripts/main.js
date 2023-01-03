import { gsap, Bounce, Back, Elastic } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { SplittingText } from './modules/splittingText.module';
gsap.registerPlugin(ScrollTrigger);

const settings = await fetch('/settings.json').then(res => res.json());
console.log(settings);
const { delayTime, effectDuration, convergenceDuration, rootMargin, markers } =
  settings;

new SplittingText('.text-animation');

const eases = ['.back', '.bounce', '.elastic'];
const selectors = eases.map(ease => document.querySelectorAll(ease));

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
  shuffle: {
    from: 'random',
  },
  convergence: {
    amount: convergenceDuration,
  },
};

const addShuffle = el => {
  if (el.classList.contains('shuffle')) {
    console.log('shuffle');
    return { from: 'random' };
  }
};

const addConvergence = el => {
  if (el.classList.contains('convergence')) {
    console.log('convergence: ', convergenceDuration);
    return { amount: convergenceDuration };
  } else {
    console.log('each:', delayTime);
    return { each: delayTime };
  }
};

selectors.forEach((ease, i) => {
  ease.forEach(el => {
    const chars = el.querySelectorAll('.char');
    gsap.to(chars, {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      color: 'red',
      ...easeSelector[eases[i].slice(1)],
      stagger: {
        ...addShuffle(el),
        ...addConvergence(el),
      },
      scrollTrigger: {
        trigger: el,
        start: rootMargin,
        markers: markers,
      },
    });
  });
});
