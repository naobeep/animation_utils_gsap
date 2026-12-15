/**
 * テキストアニメーションのユーティリティ (文字ごとの発火の順番や間隔)
 */
import { SteppedEase } from 'gsap';
import { exact, prefixed } from './define';

/** @type {import('./define').UtilityDefinition[]} */
export const textUtilities = [
  // 文字の間隔: textDelayTimeN は N ミリ秒 (設定の textDelayTime は秒)
  // 数値の無いものは無視して設定値を使う
  prefixed('textDelayTime', (settings, suffix) => {
    const ms = parseFloat(suffix);
    return Number.isNaN(ms) ? {} : { staggerProps: { each: ms / 1000 } };
  }),

  // 発火の順番
  exact('shuffle', { staggerProps: { from: 'random' } }),
  exact('center', { staggerProps: { from: 'center' } }),
  exact('end', { staggerProps: { from: 'end' } }),
  exact('edges', { staggerProps: { from: 'edges' } }),

  // 設定の textAmountTime の間にすべての文字を発火させる
  exact('amount', ({ textAmountTime }) => ({
    staggerProps: { amount: textAmountTime },
  })),

  // 大きい文字から段階的に縮め、間隔を textDelayTime の 7 倍にする
  // 既定値のまとまりなので、textDelayTimeN (打鍵間隔) などで書いた順番によらず上書きできる
  exact(
    'typewriter',
    ({ textDelayTime }) => ({
      fromProps: { scale: 5 },
      toProps: { ease: SteppedEase.config(2) },
      staggerProps: { each: textDelayTime * 7 },
    }),
    { preset: true }
  ),
];
