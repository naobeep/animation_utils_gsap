import { gsap, Bounce, Back, Elastic } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { SplittingText } from './modules/splittingText.module';
gsap.registerPlugin(ScrollTrigger);

const settings = await fetch('/settings.json').then(res => res.json());
console.log(settings);
const { transitionDelay, effectDuration } = settings;

new SplittingText('.text-animation');

const bounces = document.querySelectorAll('.bounce');

const addShuffle = ()=>{
    if (el.classList.contains('shuffle')) {
      console.log('shuffle');
      shuffleOpt = { from: 'random' };
    }
}

bounces.forEach((el, i) => {
  let shuffleOpt;
  if (el.classList.contains('shuffle')) {
    console.log('shuffle');
    shuffleOpt = { from: 'random' };
  }
  const chars = el.querySelectorAll('.char');
  gsap.to(chars, {
    opacity: 1,
    y: 100,
    color: 'red',
    ease: Bounce.easeOut,
    stagger: {
      ...shuffleOpt,
      each: transitionDelay,
    },
    scrollTrigger: {
      trigger: el,
      start: 'top 80%',
      markers: true,
    },
  });
});
