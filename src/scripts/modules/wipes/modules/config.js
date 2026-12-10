// config.js
import { defaultSettings } from '../../initialize/getSettings.module';

/** wipe で使う設定項目 */
const WIPE_SETTING_KEYS = [
  'classPrefix',
  'legacyClassNames',
  'coverColor',
  'rootMargin',
  'duration',
  'delay',
  'initialScale',
  'angle',
  'lines',
  'division',
  'rings',
];

export class WipeConfigManager {
  /**
   * wipe で使う設定項目の既定値(AnimationUtils 全体の既定値から取り出す)
   */
  static getDefaultConfig() {
    return Object.fromEntries(
      WIPE_SETTING_KEYS.map(key => [key, defaultSettings[key]])
    );
  }

  static mergeWithDefaults(options) {
    return { ...this.getDefaultConfig(), ...options };
  }
}
