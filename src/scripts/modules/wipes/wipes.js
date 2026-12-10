/*!
 * Wipes 1.1.0
 * https://github.com/naobeep/Wipes
 *
 * @author: naobeep
 */

import { WipeConfigManager } from './modules/config';
import { AnimationTypeParser } from './modules/animationType/animationTypeParser';
import { AnimationSequence } from './modules/animationFactory/animationSequence';

export class Wipes {
  constructor(options = {}) {
    this.config = WipeConfigManager.mergeWithDefaults(options);
    this.animationTypeParser = new AnimationTypeParser(this.config);
    this.animationSequence = new AnimationSequence(this.config);
    this.wipes = document.querySelectorAll('.wipe');
    // this._initializedStyles();
    this._initializedElements(this.wipes);
    this.init();
  }

//   _initializedStyles() {
//     const head = document.querySelector('head');
//     const style = document.createElement('style');
//     const styleProps = `
// .cover {
//   position: absolute;
//   top: 0;
//   left: 0;
//   bottom: 0;
//   right: 0;
// }

// .wipe-item {
//   opacity: 0;
// }

// // .wipe {
// //   }

//   .wipe-wrapper {
//     position: relative;
//     overflow: hidden;
//     width: fit-content;
//     height: fit-content;
//     display: inline-block;
// }

//     `;
//     style.innerHTML = styleProps;
//     head.append(style);
//   }

  /**
   * .wipe の中身を .wipe-wrapper > .wipe-item に移し、.cover を追加する
   * 要素を作り直さずに移動するので、イベントリスナーや要素への参照は保たれる。
   */
  _initializedElements(wipes) {
    wipes.forEach(target => {
      const wrapper = document.createElement('div');
      wrapper.classList.add('wipe-wrapper');

      const item = document.createElement('div');
      item.classList.add('wipe-item');
      item.append(...target.childNodes);

      const cover = document.createElement('div');
      cover.classList.add('cover');

      wrapper.append(item, cover);
      target.append(wrapper);
    });
  }

  _determineAnimationType(classList) {
    return this.animationTypeParser.determineAnimationType(classList);
  }

  _createAnimation(elements, props) {
    return this.animationSequence.create(elements, props);
  }

  init() {
    this.wipes.forEach((wipe, i) => {
      const cover = wipe.querySelector('.cover');
      const item = wipe.querySelector('.wipe-item');
      const classList = Array.from(wipe.classList);
      const props = this._determineAnimationType(classList);
      const elements = { wipe, cover, item };

      const animationCreator = this._createAnimation(elements, props);

      animationCreator();
    });
  }
}
