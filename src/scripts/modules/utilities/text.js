/**
 * テキストアニメーションのユーティリティ (文字ごとの発火の順番や間隔)
 */
import { SteppedEase } from 'gsap';
import { exact, prefixed } from './define';

/**
 * 動き出しの間隔 (ミリ秒) を読む。数値の無いものは無視して設定値を使う
 * @param {string} suffix
 * @returns {import('./define').UtilityProps}
 */
const intervalOf = suffix => {
  const ms = parseFloat(suffix);
  return Number.isNaN(ms) ? {} : { staggerProps: { each: ms / 1000 } };
};

/**
 * 発火の順番や間隔のユーティリティ
 * テキストでは文字の順番、ボックスグループ (.box-group) では子要素の順番に効く
 * @type {import('./define').UtilityDefinition[]}
 */
export const textUtilities = [
  // 文字の間隔: textDelayTimeN は N ミリ秒 (設定の textDelayTime は秒)
  prefixed('textDelayTime', (settings, suffix) => intervalOf(suffix)),
  // ボックスグループの子要素の間隔: boxDelayTimeN は N ミリ秒 (設定の boxDelayTime は秒)
  prefixed('boxDelayTime', (settings, suffix) => intervalOf(suffix)),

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
  // 文字を打つ見た目なので、ボックスでは効かない
  exact(
    'typewriter',
    ({ textDelayTime }) => ({
      fromProps: { scale: 5 },
      toProps: { ease: SteppedEase.config(2) },
      staggerProps: { each: textDelayTime * 7 },
    }),
    { preset: true, textOnly: true }
  ),
];
