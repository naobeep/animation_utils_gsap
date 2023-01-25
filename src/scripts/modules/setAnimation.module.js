import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

gsap.config({
  nullTargetWarn: false,
});

import { settings } from './getSettings.module';

const { effectDuration, markers, itemMarkers } = settings;

/**
 * 指定したアイテムにアニメーションのプロパティを設定します。
 * @param {nodeList} animationItems アニメーションを付与する対象をノードリストで指定します。
 * @param {HTMLElement} triggerTarget アニメーション発火のトリガーとなる要素です。
 * @param {{fromProps: GSAPTweenVars, toProps: GSAPTweenVars, staggerProps: GSAPStaggerVars, triggerProps: GSAPTweenTarget}} props GSAPに使用するプロパティです。
 * @param {boolean} isText animationItemsがテキストか否か。
 */
const setAnimation = (animationItems, triggerTarget, props, isText = true) => {
  gsap.fromTo(
    animationItems,
    {
      ...props.fromProps,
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
      ...props.toProps,
      stagger: {
        ...props.staggerProps,
      },
      scrollTrigger: {
        trigger: triggerTarget,
        ...props.triggerProps,
        markers: isText ? markers : itemMarkers,
      },
    }
  );
};

export { setAnimation };
