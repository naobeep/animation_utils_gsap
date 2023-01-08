import { gsap, Bounce, Back, Elastic } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

import { settings } from './getSettings.module';

const { effectDuration, markers, rootMargin } = settings;

const gsapFunc = (
  { fromProps, toProps, staggerProps },
  animationItems,
  triggerTarget
) => {
  gsap.fromTo(
    animationItems,
    {
      ...fromProps,
    },
    {
      autoAlpha: 1,
      x: 0,
      y: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      rotation: 0,
      rotationX: 0,
      rotationY: 0,
      duration: effectDuration,
      ...toProps,
      stagger: {
        ...staggerProps,
      },
      scrollTrigger: {
        trigger: triggerTarget,
        start: rootMargin,
        markers: markers,
      },
    }
  );
};

export { gsapFunc };
