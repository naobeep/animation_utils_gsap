/*!
 * animation.utils 3.5.0
 * https://github.com/naobeep/animation_utils_gsap
 *
 * @author: naobeep
*/

import { setTextAnimation } from './modules/animation.modules/setTextAnimation.module';
import { setBoxAnimation } from './modules/animation.modules/setBoxAnimation.module';
import { setThumbnailAnimation } from './modules/animation.modules/setThumbnailAnimation.module';

export class AnimationUtils {
  constructor() {
    this._text();
    this._object();
    this._thumbnail();
  }
  _text() {
    setTextAnimation();
  }
  _object() {
    setBoxAnimation();
  }
  _thumbnail() {
    setThumbnailAnimation();
  }
}

new AnimationUtils();
