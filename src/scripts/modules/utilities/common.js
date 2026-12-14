/**
 * 共通のユーティリティ (発火地点・時間・イージング・スクロールとの連動など)
 */
import { Bounce, Back, Elastic, Power0, SteppedEase } from 'gsap';
import { SlowMo } from 'gsap/EasePack.js';
import { exact, prefixed, VISIBLE } from './define';
import {
  REPLAY_TOGGLE_ACTIONS,
  toInteger,
  toMultiplier,
} from './parsers';
import { createTriggerStart } from './triggerStart';

/**
 * 風に巻かれるように回転する (duration は 1 秒で固定)
 * @param {number} rotation 回転の角度
 */
const whirlWind = rotation => ({
  fromProps: { transformOrigin: '150px center', rotation },
  toProps: { duration: 1 },
});

/** @type {import('./define').UtilityDefinition[]} */
export const commonUtilities = [
  // 発火地点: root-marginN は画面上部から N% (解析はワイプと共通。数値の無いものは無視)
  prefixed('root-margin', (settings, suffix) => {
    const margin = toInteger(suffix);
    return margin === null ? {} : { triggerProps: { start: createTriggerStart(margin) } };
  }),
  // 初期の不透明度: alphaN は N% (数値の無いものは無視して設定値を使う)
  prefixed('alpha', (settings, suffix) => {
    const alpha = toInteger(suffix);
    return alpha === null ? {} : { fromProps: { autoAlpha: alpha / 100 } };
  }),
  // 時間: durationN は設定の duration の N 倍 (解析はワイプと共通。数値なしは 1 倍)
  prefixed('duration', ({ duration }, suffix) => {
    const multiplier = toMultiplier(suffix);
    return multiplier === null ? {} : { toProps: { duration: duration * multiplier } };
  }),
  // 遅延: delayN は設定の duration の N 倍 (解析はワイプと共通。数値なしは 1 倍)
  prefixed('delay', ({ duration }, suffix) => {
    const multiplier = toMultiplier(suffix);
    return multiplier === null ? {} : { toProps: { delay: duration * multiplier } };
  }),

  // 表示された状態から消える
  exact('fade', { fromProps: { autoAlpha: VISIBLE }, toProps: { autoAlpha: 0 } }),

  // イージング
  exact('linear', { toProps: { ease: Power0.easeNone } }),
  exact('back', ({ backConfig }) => ({
    toProps: { ease: Back.easeOut.config(backConfig) },
  })),
  exact('bounce', { toProps: { ease: Bounce.easeOut } }),
  exact('elastic', ({ elasticConfig: [amplitude, period] }) => ({
    toProps: { ease: Elastic.easeOut.config(amplitude, period) },
  })),
  exact('stepped', { toProps: { ease: SteppedEase.config(2) } }),
  exact('slowMo', ({ slowMoConfig: [linearRatio, power] }) => ({
    toProps: { ease: SlowMo.ease.config(linearRatio, power, false) },
  })),

  // 特殊効果
  exact('whirl-wind', whirlWind(360)),
  exact('whirl-wind2', whirlWind(720)),

  // スクロールとの連動
  exact('scrub', ({ scrub, scrubEnd }) => ({
    triggerProps: {
      scrub,
      // 数値は「発火地点からのスクロール量(px)」として扱う。
      // ScrollTrigger の end に数値をそのまま渡すとページ上の絶対位置になってしまうため。
      end: typeof scrubEnd === 'number' ? `+=${scrubEnd}` : scrubEnd,
    },
  })),
  exact('pin', { triggerProps: { pin: true, pinSpacing: false } }),
  exact('marker', { triggerProps: { markers: true } }),
  exact('repeat', { toProps: { repeat: -1 } }),
  // 発火地点より上に戻ったら最初の状態に戻し、もう一度入ったら再生し直す
  // (scrub はスクロール量に連動するので効かない)
  exact('replay', { triggerProps: { toggleActions: REPLAY_TOGGLE_ACTIONS } }),
];
