/*!
 * animation.utils 4.2.0
 * https://github.com/naobeep/animation_utils_gsap
 *
 * @author: naobeep
 */

import { setTextAnimation } from './modules/animationModules/setTextAnimation.module';
import { setBoxAnimation } from './modules/animationModules/setBoxAnimation.module';
// import { setThumbnailAnimation } from './modules/animationModules/setThumbnailAnimation.module';
import { Wipes } from './modules/wipes/wipes';
import { getSettings } from './modules/animationModules/getSettings.module';
import { setStyle } from './modules/initialize/setStyle.module';
// import '../styles/animationUtilsStyle.css'
import { start } from 'pace-js';
// import '../styles/pace/custom.css';

export class AnimationUtils {
  constructor(userSettings) {
    this.userSettings = getSettings(userSettings);
    this._init();
  }
  _init() {
    setStyle();
    this._observe();
    // // start();
    // this._noLoading();
    this._shouldUseLoading(this.userSettings);
  }
  _shouldUseLoading(props) {
    if (props.useLoading) {
      start();
    } else {
      this._noLoading();
    }
  }
  _noLoading() {
    document.body.classList.add('pace-done');
  }
  _applyAnimations(props) {
    setTextAnimation(props);
    setBoxAnimation(props);
    // setThumbnailAnimation(props);
    new Wipes(props);
  }
  _delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  async _done(ms, observer, props) {
    await this._delay(ms);
    this._applyAnimations(props);
    observer.disconnect();
  }
  _observe() {
    const body = document.body;
    const observer = new MutationObserver(records => {
      const targetClass = records[0].target.classList;
      targetClass.contains('pace-done') &&
        this._done(10, observer, this.userSettings);
    });
    observer.observe(body, {
      attributes: true,
    });
  }
}
