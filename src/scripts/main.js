import { gsap, Bounce, Back, Elastic } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { SplittingText } from './modules/splittingText.module';
gsap.registerPlugin(ScrollTrigger);

const settings = await fetch('/settings.json').then(res => res.json());
console.log(settings);
const { transitionDelay, effectDuration, convergenceDuration, textRootMargin } =
  settings;

new SplittingText('.text-animation');

const bounces = document.querySelectorAll('.bounce');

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
    console.log('each:', transitionDelay);
    return { each: transitionDelay };
  }
};

bounces.forEach((el, i) => {
  const shuffleOpt = addShuffle(el);
  const eachOrAmount = addConvergence(el);
  const chars = el.querySelectorAll('.char');
  gsap.to(chars, {
    opacity: 1,
    y: 100,
    color: 'red',
    ease: Bounce.easeOut,
    stagger: {
      ...shuffleOpt,
      ...eachOrAmount,
    },
    scrollTrigger: {
      trigger: el,
      start: textRootMargin,
      markers: true,
    },
  });
});
