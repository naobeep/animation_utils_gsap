import { getProps } from './getProps.module';
import { settings } from './getSettings.module';
import { gsapFunc } from './gsapFunc.module';

const { itemDelayTime, itemRootMargin, itemEffectDuration } = settings;

export const thumbnailAnimationFunc = () => {
  document.querySelectorAll('.thumbnail-target').forEach(target => {
    const coverSlides = target.querySelectorAll('.animation-thumbnail');
    const covers = target.querySelectorAll('.cover');
    const thumbnailImgs = target.querySelectorAll('.animation-thumbnail img');

    let delayNums = [];
    if (
      target.classList.contains('delay') ||
      target.classList.contains('shuffle')
    ) {
      for (let i = 0; i < coverSlides.length; i++) {
        delayNums[i] = itemDelayTime * i;
      }
    }
    if (target.classList.contains('shuffle')) {
      delayNums = delayNums.sort(() => Math.random() - 0.5);
    }

    for (let i = 0; i < coverSlides.length; i++) {
      const coveredImgProps = {
        fromProps: {
          autoAlpha: 0,
          scale: 5,
        },
        toProps: {
          autoAlpha: 1,
          scale: 1,
          duration: itemEffectDuration,
        },
        staggerProps: {},
        triggerProps: {
          start: itemRootMargin,
        },
      };
      const coverProps = getProps(coverSlides[i]);
      if (delayNums) {
        coverProps.toProps.delay = delayNums[i];
        coveredImgProps.toProps.delay = delayNums[i];
      }
      gsapFunc(coverProps, ':root', target, false);
      gsapFunc(coveredImgProps, thumbnailImgs[i], target, false);
    }
  });
};
