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
