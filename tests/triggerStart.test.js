import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  autoTopPercent,
  createTriggerStart,
} from '../src/scripts/modules/utilities/triggerStart';

/** 画面の高さ 1000px、十分に長いページの途中にある要素 */
const percentOf = layout =>
  autoTopPercent({ top: 3000, height: 100, viewport: 1000, maxScroll: 9000, ...layout });

describe('autoTopPercent', () => {
  it('要素の中心が 75% に来る位置にする', () => {
    expect(percentOf({ height: 0 })).toBe(75);
    expect(percentOf({ height: 100 })).toBe(70);
  });

  it('画面の半分までの高さなら、発火するときに全体が画面に入っている', () => {
    for (const height of [50, 200, 350, 500]) {
      expect(percentOf({ height }) + height / 10).toBeLessThanOrEqual(100);
    }
  });

  it('背の高い要素は、上端が 50% に来たら発火する', () => {
    expect(percentOf({ height: 800 })).toBe(50);
    expect(percentOf({ height: 5000 })).toBe(50);
  });

  it('最初の画面に入っている要素は、スクロールを待たずに発火する', () => {
    // 上端が 80% より上なら、発火地点のスクロール量が 0 以下になる
    for (const top of [0, 400, 800]) {
      const start = top - percentOf({ top, height: 600 }) * 10;
      expect(start).toBeLessThanOrEqual(0);
    }
    // 下端に少し見えているだけの要素は待つ
    expect(percentOf({ top: 900, height: 600 })).toBe(50);
  });

  it('ページの末尾の要素は、スクロールしきる前に発火する', () => {
    for (const top of [9500, 9900, 9990]) {
      const start = top - percentOf({ top, height: 10 }) * 10;
      expect(start).toBeLessThanOrEqual(9000 - 50);
    }
    // スクロールできないページでは、すぐに発火する
    expect(900 - percentOf({ top: 900, maxScroll: 0 }) * 10).toBeLessThan(0);
  });
});

describe('createTriggerStart', () => {
  afterEach(() => vi.restoreAllMocks());

  it('数値なら、上端を基準にした位置にする', () => {
    expect(createTriggerStart(80)).toBe('top 80%');
    expect(createTriggerStart(0)).toBe('top 0%');
  });

  it('auto なら、ScrollTrigger が測り直すたびに要素の位置と高さから計算する', () => {
    const start = createTriggerStart('auto');
    const trigger = document.createElement('div');
    const rect = vi.spyOn(trigger, 'getBoundingClientRect');
    vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(10000);
    const { innerHeight } = window;

    rect.mockReturnValue({ top: innerHeight * 3, height: innerHeight * 0.2 });
    expect(start({ trigger })).toBe('top 65%');
    rect.mockReturnValue({ top: innerHeight * 3, height: innerHeight });
    expect(start({ trigger })).toBe('top 50%');
  });
});
