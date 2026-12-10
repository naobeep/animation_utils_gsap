/*!
 * Wipes 1.1.0
 * https://github.com/naobeep/Wipes
 *
 * @author: naobeep
 */

import { WipeConfigManager } from './modules/config';
import { AnimationTypeParser } from './modules/animationType/animationTypeParser';
import { AnimationSequence } from './modules/animationFactory/animationSequence';
import { createClassNames } from '../classNames';

export class Wipes {
  constructor(options = {}) {
    this.config = WipeConfigManager.mergeWithDefaults(options);
    this.classNames = createClassNames(this.config);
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
   * .wipe の中身を .au-wipe-wrapper > .au-wipe-item に移し、.au-cover を追加する
   * 要素を作り直さずに移動するので、イベントリスナーや要素への参照は保たれる。
   */
  _initializedElements(wipes) {
    const { list } = this.classNames;

    wipes.forEach(target => {
      const wrapper = document.createElement('div');
      wrapper.classList.add(...list('wipeWrapper'));

      const item = document.createElement('div');
      item.classList.add(...list('wipeItem'));
      item.append(...target.childNodes);

      const cover = document.createElement('div');
      cover.classList.add(...list('cover'));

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
    const { wipeWrapper, wipeItem, cover: coverClass } = this.classNames;

    this.wipes.forEach(wipe => {
      // 中身に同名のクラスがあっても取り違えないよう、直下の構造で探す
      const cover = wipe.querySelector(`:scope > .${wipeWrapper} > .${coverClass}`);
      const item = wipe.querySelector(`:scope > .${wipeWrapper} > .${wipeItem}`);
      const classList = this.classNames.utilities(wipe.classList);
      const props = this._determineAnimationType(classList);
      const elements = { wipe, cover, item };

      const animationCreator = this._createAnimation(elements, props);

      animationCreator();
    });
  }
}
