
import { getProps } from './getProps.module';
import { gsapFunc } from './gsapFunc.module';

export const coverSlideAnimationFunc = () => {
  document.querySelectorAll('.animation-target').forEach(target => {
    const items = target.querySelectorAll('.animation-item');
    items.forEach(item => {
      const props = getProps(item);
      gsapFunc(props, item, target, false);
    });
  });
};


const coverSlides = document.querySelectorAll('.cover-slide');
console.log(coverSlides);

coverSlides.forEach(thumbnail => {
  const cover = document.createElement('div');
  cover.classList.add('cover');
  const { width, height } = thumbnail.getBoundingClientRect();
  console.log(width, height);
  cover.setAttribute('style', `width: ${width}px; height: ${height}px`);
  thumbnail.append(cover);
  console.log(cover);
});
