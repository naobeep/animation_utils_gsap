/*!
 * animation.utils 3.1.0
 * https://github.com/naobeep/animation_utils_gsap
 *
 * @author: naobeep
*/

import { setTextAnimation } from './modules/setTextAnimation.module';
import { setBoxAnimation } from './modules/setBoxAnimation.module';
import { setThumbnailAnimation } from './modules/setThumbnailAnimation.module';

export class AnimUtils {
  constructor() {
    this._runAll();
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
  _runAll() {
    this._text();
    this._object();
    this._thumbnail();
  }
}

new AnimUtils();
