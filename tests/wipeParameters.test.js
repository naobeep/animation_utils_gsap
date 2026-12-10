import { describe, expect, it } from 'vitest';
import { AnimationParameters } from '../src/scripts/modules/wipes/modules/animationType/animationParameters';
import { ClassListParser } from '../src/scripts/modules/wipes/modules/animationType/classListParser';

const extract = (classList, config = {}) => {
  const merged = { duration: 0.6, delay: 0, rootMargin: 80, angle: 0, ...config };
  return new AnimationParameters(
    new ClassListParser(classList, merged),
    merged
  ).extract();
};

describe('wipe のパラメータ', () => {
  it.each([
    [[], 0.6],
    [['duration2'], 1.2],
    [['duration0.6'], 0.36], // 設定値と同じ数値でも倍率として扱う
    [['duration'], 0.6],
  ])('duration: %j → %d 秒', (classList, expected) => {
    expect(extract(classList).duration).toBeCloseTo(expected);
  });

  it.each([
    [[], {}, 0],
    [['delay1'], {}, 0.6],
    [['delay.5'], {}, 0.3],
    [[], { delay: 0.5 }, 0.5], // クラスが無ければ設定値(秒)をそのまま使う
    [['delay2'], { delay: 0.5 }, 1.2],
  ])('delay: %j %j → %d 秒', (classList, config, expected) => {
    expect(extract(classList, config).delay).toBeCloseTo(expected);
  });

  it('root-margin と角度を読む', () => {
    expect(extract(['root-margin50', '45deg'])).toMatchObject({
      rootMargin: 50,
      angle: 135,
    });
  });
});
