import { getProps } from './getProps.module';
import { settings } from './getSettings.module';
import { gsapFunc } from './gsapFunc.module';

const { itemDelayTime, itemRootMargin, itemEffectDuration } = settings;

const coveredImgs = document.querySelectorAll('.cover-slide');

coveredImgs.forEach(thumbnail => {
  const { width, height } = thumbnail.getBoundingClientRect();
  const cover = document.createElement('div');
  cover.classList.add('cover');
  cover.setAttribute('style', `width: ${width}px; height: ${height}px`);
  thumbnail.append(cover);
});

export const coverSlideAnimationFunc = () => {
  document.querySelectorAll('.thumbnail-target').forEach(target => {
    let delayNums = [];
    const coverSlides = target.querySelectorAll('.cover-slide');
    const covers = target.querySelectorAll('.cover');
    const coveredImgs = target.querySelectorAll('.cover-slide img');
    if (
      target.classList.contains('delay') ||
      target.classList.contains('shuffle')
    ) {
      for (let i = 0; i < covers.length; i++) {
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
      gsapFunc(coverProps, covers[i], target, false);
      gsapFunc(coveredImgProps, coveredImgs[i], target, false);
    }
  });
};
