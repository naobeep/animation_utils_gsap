import { SplittingText } from './modules/splittingText.module';
import '/styles/style.css'
import '/styles/text-animation.css';
import '/styles/object-animation.css';
import '/styles/thumbnail-animation.css';
new SplittingText('.text-animation');

import { textAnimationFunc } from './modules/textAnimationFunc.module';
import { objectAnimationFunc } from './modules/objectAnimationFunc.module';
import { coverSlideAnimationFunc } from './modules/coverSlide.module';

textAnimationFunc();
objectAnimationFunc();
coverSlideAnimationFunc();
