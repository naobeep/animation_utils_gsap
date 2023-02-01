import { setTextAnimation } from './modules/setTextAnimation.module';
import { setObjectAnimation } from './modules/setObjectAnimation.module';
import { setThumbnailAnimation } from './modules/setThumbnailAnimation.module';

export class AnimUtils {
  constructor() {
    this._runAll();
  }
  _text() {
    setTextAnimation();
  }
  _object() {
    setObjectAnimation();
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
