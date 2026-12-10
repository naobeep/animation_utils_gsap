// animationParameters.js
export class AnimationParameters {
  constructor(parser, config) {
    this.parser = parser;
    this.config = config;
  }

  extract() {
    return {
      angle: this.extractAngle(),
      rootMargin: this.extractRootMargin(),
      delay: this.extractDelay(),
      duration: this.extractDuration(),
    };
  }

  extractAngle() {
    const angleDeg = this.parser.extractPattern(
      /deg$/,
      `${this.config.angle}deg`
    );
    const nakedValue =
      this.parser.extractIntNumberFromSuffix(
        angleDeg,
        'deg',
        this.config.angle
      ) + 90;
    return nakedValue === 180 ? -180 : nakedValue;
  }

  extractRootMargin() {
    const margin = this.parser.extractPattern(
      /root-margin/,
      `${this.config.rootMargin}root-margin`
    );
    return this.parser.extractIntNumberFromSuffix(
      margin,
      'root-margin',
      this.config.rootMargin
    );
  }

  /**
   * delay ユーティリティ(delayN)があれば duration の N 倍、なければ設定値(秒)をそのまま使う
   */
  extractDelay() {
    const multiplier = this.extractMultiplier(/^delay/, 'delay');
    return multiplier === null
      ? this.config.delay
      : multiplier * this.config.duration;
  }

  /**
   * duration ユーティリティ(durationN)があれば duration の N 倍、なければ設定値をそのまま使う
   */
  extractDuration() {
    const multiplier = this.extractMultiplier(/^duration/, 'duration');
    return multiplier === null
      ? this.config.duration
      : multiplier * this.config.duration;
  }

  /**
   * クラス名の末尾の倍率を取り出す。数値が無いクラス(例: duration)は 1 倍とする
   * @param {RegExp} pattern 対象クラスの判定
   * @param {string} prefix 接頭辞
   * @returns {number|null} 倍率。該当クラスが無い、または数値として読めない場合は null
   */
  extractMultiplier(pattern, prefix) {
    const className = this.parser.extractPattern(pattern, null);
    if (className === null) return null;
    const value = this.parser.extractFloatNumberFromSuffix(
      className,
      prefix,
      null
    );
    return Number.isNaN(value) ? null : value;
  }
}
