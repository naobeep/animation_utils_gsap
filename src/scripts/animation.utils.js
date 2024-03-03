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
// import { setStyle } from './modules/initialize/setStyle.module';
import '../styles/animationUtilsStyle.css'
import * as pace from 'pace-js';
import 'pace-js/themes/blue/pace-theme-material.css';
pace.start();

export class AnimationUtils {
  constructor(userSettings) {
    this.userSettings = getSettings(userSettings);
    this._init();
  }
  _init() {
    console.log(this.userSettings);
    // setStyle();
    this._observe();
  }
  _applyAnimations() {
    setTextAnimation(this.userSettings);
    setBoxAnimation(this.userSettings);
    setThumbnailAnimation(this.userSettings);
  }
  _delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  async _done(ms) {
    await this._delay(ms);
    this._applyAnimations();
  }
  _observe() {
    const body = document.body;
    const observer = new MutationObserver(records => {
      const targetClass = records[0].target.classList[0];
      targetClass === 'pace-done' && this._done(100);
    });
    observer.observe(body, {
      attributes: true,
    });
  }
}
