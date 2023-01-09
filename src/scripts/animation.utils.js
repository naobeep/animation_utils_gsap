import { SplittingText } from './modules/splittingText.module';
import '/styles/text-animation.css';
import '/styles/object-animation.css';
new SplittingText('.text-animation');

import { textAnimationFunc } from './modules/textAnimationFunc.module';
import { objectAnimationFunc } from './modules/objectAnimationFunc.module';

textAnimationFunc();

objectAnimationFunc();

const coverSlides = document.querySelectorAll('.cover-slide');
console.log(coverSlides);

coverSlides.forEach(thumbnail => {
  const cover = document.createElement('div');
  cover.classList.add('cover');
  const { width, height } = thumbnail.getBoundingClientRect();
  console.log(width, height);
  cover.setAttribute(
    'style',
    `width: ${width}px; height: ${height}px`
  );
  thumbnail.append(cover)
  console.log(cover);
});
