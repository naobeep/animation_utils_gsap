import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

gsap.config({
  nullTargetWarn: false,
});

import { settings } from './getSettings.module';

const { effectDuration, markers, itemMarkers } = settings;

const setAnimation = (
  animationItems,
  triggerTarget,
  { fromProps, toProps, staggerProps, triggerProps },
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
      duration: effectDuration,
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

export { setAnimation };
