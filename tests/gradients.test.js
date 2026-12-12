import { describe, expect, it } from 'vitest';
import { createGradient } from '../src/scripts/modules/animations/wipe/gradients';

const COLOR = '#123';

/** 色の区切りの位置 (数値) を並べる。最初の角度や "circle at center" は除く */
const positionsOf = value =>
  value
    .split(',')
    .map(part => part.trim())
    .filter(part => /^(transparent|#123) /.test(part))
    .map(part => parseFloat(part.split(' ')[1]));

describe('createGradient', () => {
  it.each([
    ['stripe', 'linear-gradient'],
    ['windmill', 'conic-gradient'],
    ['ripple', 'radial-gradient'],
    ['unknown', 'linear-gradient'], // 知らない種類はストライプとして扱う
  ])('%s は %s を使う', (type, cssFunction) => {
    const params = { type, lines: 1, step: 100, division: 1, rings: 1 };
    expect(createGradient(params, COLOR).cssFunction).toBe(cssFunction);
  });

  it('ストライプは角度の方向に帯を並べる', () => {
    const gradient = createGradient(
      { type: 'stripe', angle: 135, lines: 2, step: 50 },
      COLOR
    );
    expect(gradient.reveal).toBe(
      '135deg, transparent 0%, transparent 0%' +
        ', #123 0%, #123 50%, transparent 50%, transparent 50%' +
        ', #123 50%, #123 100%, transparent 100%, transparent 100%'
    );
  });

  it('風車は円を扇に分ける', () => {
    const gradient = createGradient({ type: 'windmill', division: 2 }, COLOR);
    expect(gradient.reveal).toBe(
      'transparent 0deg, transparent 0deg' +
        ', #123 0deg, #123 180deg, transparent 180deg, transparent 180deg' +
        ', #123 180deg, #123 360deg, transparent 360deg, transparent 360deg'
    );
  });

  it('波紋は消え始めと消えきった状態を持ち、hide は持たない', () => {
    const gradient = createGradient({ type: 'ripple', rings: 2 }, COLOR);
    expect(gradient.hide).toBeUndefined();
    expect(gradient.hideFrom.startsWith('circle at center')).toBe(true);
    expect(gradient.hideTo.startsWith('circle at center')).toBe(true);
  });

  describe.each([
    { type: 'stripe', angle: 90, lines: 3, step: 100 / 3 },
    { type: 'windmill', division: 3 },
    { type: 'ripple', rings: 3 },
  ])('$type', params => {
    const gradient = createGradient(params, COLOR);
    const states = Object.keys(gradient).filter(key => key !== 'cssFunction');

    it.each(states)('%s の色の区切りは順番に並ぶ', state => {
      const positions = positionsOf(gradient[state]);
      expect(positions.length).toBeGreaterThan(0);
      positions.forEach((position, i) => {
        if (i > 0) expect(position).toBeGreaterThanOrEqual(positions[i - 1]);
      });
    });

    it.each(states)('%s には数の数だけカバーの色がある', state => {
      const covers = gradient[state].match(/#123 /g) ?? [];
      // 1 つの帯・扇・輪につきカバーの色の区切りは 2 つ
      expect(covers).toHaveLength(3 * 2);
    });
  });
});
