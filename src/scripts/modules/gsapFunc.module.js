import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

import { settings } from './getSettings.module';

const {
  effectDuration,
  markers,
  rootMargin,
  itemEffectDuration,
  itemMarkers,
  itemRootMargin,
} = settings;

const gsapFunc = (
  { fromProps, toProps, staggerProps, triggerProps },
  animationItems,
  triggerTarget,
  isText = true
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
      duration: isText ? effectDuration : itemEffectDuration,
      ...toProps,
      stagger: {
        ...staggerProps,
      },
      scrollTrigger: {
        trigger: triggerTarget,
        ...triggerProps,
        markers: isText ? markers : itemMarkers,
      },
    }
  );
};

export { gsapFunc };
