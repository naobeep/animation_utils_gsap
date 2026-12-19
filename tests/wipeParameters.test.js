import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { parseWipeParams } from '../src/scripts/modules/animations/wipe/wipeParams';
import { defaultSettings } from '../src/scripts/modules/settings';
import { particleCountFor } from '../src/scripts/modules/animations/wipe/particles';

const extract = (utilities, settings = {}) =>
  parseWipeParams(utilities, { ...defaultSettings, ...settings });

describe('wipe のパラメータ', () => {
  it.each([
    [[], 0.6],
    [['duration2'], 1.2],
    [['duration0.6'], 0.36], // 設定値と同じ数値でも倍率として扱う
    [['duration'], 0.6],
  ])('duration: %j → %d 秒', (utilities, expected) => {
    expect(extract(utilities).duration).toBeCloseTo(expected);
  });

  it.each([
    [[], {}, 0],
    [['delay1'], {}, 0.6],
    [['delay.5'], {}, 0.3],
    [[], { delay: 0.5 }, 0.5], // クラスが無ければ設定値(秒)をそのまま使う
    [['delay2'], { delay: 0.5 }, 1.2],
  ])('delay: %j %j → %d 秒', (utilities, settings, expected) => {
    expect(extract(utilities, settings).delay).toBeCloseTo(expected);
  });

  it('root-margin と角度を読む', () => {
    expect(extract(['root-margin50', '45deg'])).toMatchObject({
      rootMargin: 50,
      angle: 135,
    });
  });

  it('角度が 90 度足して 180 度になる場合は -180 度にする', () => {
    expect(extract(['90deg']).angle).toBe(-180);
  });

  it.each([
    [[], { type: 'stripe', lines: 1, step: 100 }],
    [['stripe'], { type: 'stripe', lines: 5, step: 20 }],
    [['stripe4'], { type: 'stripe', lines: 4, step: 25 }],
    [['windmill'], { type: 'windmill', division: 1 }],
    [['windmill3'], { type: 'windmill', division: 3 }],
    [['ripple'], { type: 'ripple', rings: 1 }],
    [['ripple2'], { type: 'ripple', rings: 2 }],
    // 複数指定した場合は stripe → windmill → ripple の順で優先する
    [['ripple2', 'windmill3'], { type: 'windmill', division: 3 }],
  ])('種類: %j', (utilities, expected) => {
    expect(extract(utilities)).toMatchObject(expected);
  });

  it.each([
    [['sakura'], { type: 'sakura', particles: 120 }],
    [['sakura80'], { type: 'sakura', particles: 80 }],
    [['icho'], { type: 'icho', particles: 90 }],
    [['icho12'], { type: 'icho', particles: 12 }],
    [['momiji'], { type: 'momiji', particles: 90 }],
    [['momiji30'], { type: 'momiji', particles: 30 }],
    [['chidori'], { type: 'chidori', particles: 60 }],
    [['chidori5'], { type: 'chidori', particles: 5 }],
    [['gyogun'], { type: 'gyogun', particles: 120 }],
    [['gyogun100'], { type: 'gyogun', particles: 100 }],
    [['bara'], { type: 'bara', particles: 100 }],
    [['yuri'], { type: 'yuri', particles: 70 }],
    [['himawari'], { type: 'himawari', particles: 80 }],
    [['yuki'], { type: 'yuki', particles: 130 }],
    [['donguri'], { type: 'donguri', particles: 90 }],
    [['kaeru'], { type: 'kaeru', particles: 60 }],
    [['temari12'], { type: 'temari', particles: 12 }],
    [['sakura500'], { type: 'sakura', particles: 400 }], // 上限は 400
    [['sakura0'], { type: 'sakura', particles: 1 }], // 0 以下は 1
    // stripe などと併用した場合は stripe → windmill → ripple → パーティクル の順で優先する
    [['sakura', 'ripple2'], { type: 'ripple', rings: 2 }],
    [['chidori', 'sakura'], { type: 'sakura', particles: 120 }],
  ])('パーティクル: %j', (utilities, expected) => {
    expect(extract(utilities)).toMatchObject(expected);
  });

  it.each([
    [40, 300, 300, 40], // 正方形はそのまま
    [40, 960, 540, 71], // 16:9 は長い辺 ÷ 短い辺 倍
    [40, 540, 960, 71], // 縦長も同じ
    [300, 960, 540, 400], // 上限は 400
    [40, 0, 0, 40], // 大きさが無いときはそのまま
  ])('パーティクルの粒の数は縦横比に合わせて増える: %d 個、%d×%d → %d 個', (count, width, height, expected) => {
    expect(particleCountFor(count, width, height)).toBe(expected);
  });

  describe('season (季節で切り替わるパーティクル)', () => {
    beforeEach(() => {
      vi.useFakeTimers({ toFake: ['Date'] });
    });
    afterEach(() => {
      vi.useRealTimers();
    });

    it.each([
      ['2027-04-10', ['season'], {}, { type: 'sakura', particles: 120 }],
      ['2027-07-10', ['season'], {}, { type: 'himawari', particles: 80 }],
      ['2027-10-10', ['season40'], {}, { type: 'momiji', particles: 40 }],
      ['2027-01-10', ['season500'], {}, { type: 'yuki', particles: 400 }],
      // particles で上書きした種類は、上書きした値になる
      ['2027-04-10', ['season'], { sakura: { count: 30 } }, { type: 'sakura', particles: 30 }],
      ['2027-04-10', ['season', 'ripple2'], {}, { type: 'ripple', rings: 2 }],
    ])('%s の %j', (date, utilities, particles, expected) => {
      vi.setSystemTime(new Date(`${date}T12:00:00`));
      expect(extract(utilities, { particles })).toMatchObject(expected);
    });
  });

  describe('particles で登録したパーティクル', () => {
    const particles = {
      butterfly: { images: ['./a.svg', './b.svg'], count: 80 },
      'yuki-hana': { images: './c.svg' },
      sakura: { count: 30 },
    };

    it.each([
      [['butterfly'], { type: 'butterfly', particles: 80 }],
      [['butterfly25'], { type: 'butterfly', particles: 25 }],
      [['yuki-hana'], { type: 'yuki-hana', particles: 120 }], // 数の既定値は 120
      [['yuki-hana500'], { type: 'yuki-hana', particles: 400 }], // 上限は 400
      [['sakura'], { type: 'sakura', particles: 30 }], // 組み込みの上書き
      [['icho'], { type: 'icho', particles: 90 }], // 上書きしていないものはそのまま
      [['butterfly', 'ripple2'], { type: 'ripple', rings: 2 }], // カバーの形が優先
    ])('%j', (utilities, expected) => {
      expect(extract(utilities, { particles })).toMatchObject(expected);
    });

    it('sp: / pc: でも使える', () => {
      const settings = { ...defaultSettings, particles };
      expect(parseWipeParams(['sakura'], settings, ['butterfly40'])).toMatchObject({
        type: 'butterfly',
        particles: 40,
      });
    });

    it('登録していない名前は読まない', () => {
      expect(extract(['butterfly'])).toMatchObject({ type: 'stripe', lines: 1 });
    });
  });

  it('パーティクルとして読めないユーティリティは無視する', () => {
    expect(extract(['sakuras', 'icho-2', 'chidori1.5'])).toMatchObject({
      type: 'stripe',
      lines: 1,
    });
  });

  it.each([
    [['stripe0'], {}, { type: 'stripe', lines: 1, step: 100 }],
    [['windmill0'], {}, { type: 'windmill', division: 1 }],
    [['ripple0'], {}, { type: 'ripple', rings: 1 }],
    [['stripe'], { lines: 0 }, { type: 'stripe', lines: 1, step: 100 }],
    [['windmill'], { division: 0 }, { type: 'windmill', division: 1 }],
    [['ripple'], { rings: 0 }, { type: 'ripple', rings: 1 }],
  ])('数が 0 の場合は 1 にする: %j %j', (utilities, settings, expected) => {
    expect(extract(utilities, settings)).toMatchObject(expected);
  });

  it('種類として読めないユーティリティは無視する', () => {
    expect(extract(['stripes', 'windmill-2', 'ripple1.5'])).toMatchObject({
      type: 'stripe',
      lines: 1,
    });
  });

  it.each([
    [['-45deg'], 45],
    [['30.5deg'], 120], // 整数として読む
    [['deg'], 90], // 数値が無ければ設定の angle を使う
    [[], 90],
  ])('角度: %j → %d', (utilities, expected) => {
    expect(extract(utilities).angle).toBe(expected);
  });

  it('角度の既定値は設定の angle', () => {
    expect(extract([], { angle: 30 }).angle).toBe(120);
  });

  it('root-margin の数値が無ければ設定の rootMargin を使う', () => {
    expect(extract(['root-margin']).rootMargin).toBe('auto');
    expect(extract([], { rootMargin: 60 }).rootMargin).toBe(60);
  });

  it('replay を読む', () => {
    expect(extract(['replay']).replay).toBe(true);
    expect(extract(['stripe']).replay).toBe(false);
  });

  it('同じ種類のユーティリティが複数あれば最初のものを使う', () => {
    expect(extract(['delay2', 'delay1']).delay).toBeCloseTo(1.2);
    expect(extract(['stripe2', 'stripe4'])).toMatchObject({ lines: 2 });
  });
});
