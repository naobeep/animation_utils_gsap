/*!
 * animation.utils 3.6.0
 * https://github.com/naobeep/animation_utils_gsap
 *
 * @author: naobeep
 */

import { setTextAnimation } from './modules/animationModules/setTextAnimation.module';
import { setBoxAnimation } from './modules/animationModules/setBoxAnimation.module';
import { setThumbnailAnimation } from './modules/animationModules/setThumbnailAnimation.module';
import { getSettings } from './modules/animationModules/getSettings.module';
import { setStyle } from './modules/initialize/setStyle.module';

export class AnimationUtils {
  constructor(userSettings) {
    this.userSettings = getSettings(userSettings);
    this._init();
  }
  async _init() {
    setStyle();
    await this._delay(0);
    this._applyAnimations();
  }
  _applyAnimations() {
    setTextAnimation(this.userSettings);
    setBoxAnimation(this.userSettings);
    setThumbnailAnimation(this.userSettings);
  }
  _delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
