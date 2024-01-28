/*!
 * animation.utils 3.5.1
 * https://github.com/naobeep/animation_utils_gsap
 *
 * @author: naobeep
 */

import { setTextAnimation } from './modules/animation.modules/setTextAnimation.module';
import { setBoxAnimation } from './modules/animation.modules/setBoxAnimation.module';
import { setThumbnailAnimation } from './modules/animation.modules/setThumbnailAnimation.module';
import { setStyle } from './modules/initialize/setStyle.module';

export class AnimationUtils {
  constructor() {
    this._init();
  }
  async _init() {
    setStyle();
    await this._delay(0);
    this._applyAnimations();
  }
  _applyAnimations() {
    setTextAnimation();
    setBoxAnimation();
    setThumbnailAnimation();
  }
  _delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

new AnimationUtils();
