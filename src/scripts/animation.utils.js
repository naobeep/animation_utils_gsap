import { SplittingText } from './modules/splittingText.module';
import '/styles/text-animation.css';
import '/styles/object-animation.css';
new SplittingText('.text-animation');

import { textAnimationFunc } from './modules/textAnimationFunc.module';
import { objectAnimationFunc } from './modules/objectAnimationFunc.module';

textAnimationFunc();

objectAnimationFunc();
