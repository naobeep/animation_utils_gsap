/**
 * leave- のユーティリティ (表示された状態から、スクロールに合わせて離れていく)
 * 自動で scrub がかかる。leave- の後ろで動く向きと距離を決める。
 */
import { applyUtility, prefixed, VISIBLE } from './define';
import { toIntegerOr } from './parsers';
import { percentOfSize } from './motion';

/**
 * 離れていく向きと距離 (終了時の値)。leave- より後ろの部分に当てはめる
 * @type {import('./define').UtilityDefinition[]}
 */
const LEAVE_DIRECTIONS = [
  // px (数値なしは設定の moveDistance)
  prefixed('y', ({ moveDistance }, suffix) => ({ y: toIntegerOr(suffix, moveDistance) })),
  prefixed('x', ({ moveDistance }, suffix) => ({ x: toIntegerOr(suffix, moveDistance) })),
  // 要素の大きさに対する倍率
  prefixed('box-y', (settings, suffix) => ({ y: percentOfSize(suffix) })),
  prefixed('box-x', (settings, suffix) => ({ x: percentOfSize(suffix) })),
  // 画面の外へ (horizontal-left などを horizontal より前に置く)
  prefixed('horizontal-left', { x: '-100vw' }),
  prefixed('horizontal', { x: '100vw' }),
  prefixed('vertical-down', { y: '100vh' }),
  prefixed('vertical', { y: '-100vh' }),
];

/** @type {import('./define').UtilityDefinition[]} */
export const leaveUtilities = [
  prefixed('leave-', (settings, direction) => ({
    fromProps: { autoAlpha: VISIBLE },
    toProps: applyUtility(LEAVE_DIRECTIONS, direction, settings) ?? {},
    triggerProps: { scrub: settings.scrub },
  })),
];
