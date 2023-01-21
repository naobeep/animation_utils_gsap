import { getProps } from './getProps.module';
import { settings } from './getSettings.module';
import { setAnimation } from './setAnimation.module';
import { createCovers } from './createCovers.module';

const { thumbnailDelayTime, rootMargin } = settings;
const thumbnails = document.querySelectorAll('.animation-thumbnail');
createCovers(thumbnails);

export const thumbnailAnimationFunc = () => {
  document.querySelectorAll('.thumbnail-target').forEach(target => {
    let delayNums = [];
    const thumbnails = target.querySelectorAll('.animation-thumbnail');
    const covers = target.querySelectorAll('.cover');
    const images = target.querySelectorAll('.animation-thumbnail img');
    if (
      target.classList.contains('delay') ||
      target.classList.contains('shuffle')
    ) {
      for (let i = 0; i < covers.length; i++) {
        delayNums[i] = thumbnailDelayTime * i;
      }
    }
    if (target.classList.contains('shuffle')) {
      delayNums = delayNums.sort(() => Math.random() - 0.5);
    }

    for (let i = 0; i < thumbnails.length; i++) {
      const coverProps = getProps(thumbnails[i]);
      if (delayNums) {
        coverProps.toProps.delay = delayNums[i];
        // coveredImgProps.toProps.delay = delayNums[i];
      }
      setAnimation(covers[i], target, coverProps, false);
      if (images[i]) {
        images[i].classList.add('scale-down');
        const coveredImgProps = getProps(images[i]);
        setAnimation(images[i], target, coveredImgProps, false);
      }
    }
  });
};
