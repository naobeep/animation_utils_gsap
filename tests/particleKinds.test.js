import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  BUILTIN_KINDS,
  MOTIONS,
  loadKindImages,
  particleKinds,
  seasonKind,
} from '../src/scripts/modules/animations/wipe/particleKinds';

const kindsOf = particles => particleKinds({ particles });

describe('particles (パーティクルの種類の登録と上書き)', () => {
  let warn;
  beforeEach(() => {
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('指定が無ければ組み込みの種類', () => {
    expect(Object.keys(BUILTIN_KINDS)).toEqual([
      'sakura',
      'icho',
      'momiji',
      'chidori',
      'gyogun',
      'bara',
      'yuri',
      'himawari',
      'yuki',
      'donguri',
      'temari',
      'kaeru',
    ]);
    expect(particleKinds({ particles: {} })).toEqual(BUILTIN_KINDS);
    expect(particleKinds({})).toBe(BUILTIN_KINDS);
  });

  it('新しい種類は画像で描き、指定の無い項目は既定値にする', () => {
    const { butterfly } = kindsOf({ butterfly: { images: ['./a.svg', './b.svg'] } });
    expect(butterfly.images.map(entry => entry.src)).toEqual([
      './a.svg',
      './b.svg',
    ]);
    expect(butterfly).toMatchObject({ count: 120, size: 0.2, motion: MOTIONS.flutter });
    // 幕の色は描くときに coverColor を使う
    expect(butterfly.veil).toBeUndefined();
    expect(warn).not.toHaveBeenCalled();
  });

  it('画像は 1 つなら文字列でも指定できる', () => {
    expect(kindsOf({ butterfly: { images: './a.svg' } }).butterfly.images).toHaveLength(1);
  });

  it('動き・幕の色・数・大きさ・向きを指定できる', () => {
    const { kamome } = kindsOf({
      kamome: {
        images: './a.svg',
        motion: 'flap',
        veil: '#cde',
        count: 50.4,
        size: 0.3,
        direction: 'left',
      },
    });
    expect(kamome).toMatchObject({
      motion: MOTIONS.flap,
      veil: '#cde',
      count: 50,
      size: 0.3,
      direction: 'left',
    });
  });

  it('粒の数は 400 までにする', () => {
    expect(kindsOf({ butterfly: { images: './a.svg', count: 1000 } }).butterfly.count).toBe(400);
  });

  it('組み込みの種類は、指定した項目だけを上書きする', () => {
    const { sakura, icho } = kindsOf({ sakura: { veil: '#fff', count: 30 } });
    expect(sakura).toEqual({ ...BUILTIN_KINDS.sakura, veil: '#fff', count: 30 });
    expect(icho).toBe(BUILTIN_KINDS.icho);
  });

  it('組み込みの種類に画像を指定すると、形の代わりに画像で描く', () => {
    const { gyogun } = kindsOf({ gyogun: { images: './fish.png' } });
    expect(gyogun.images).toHaveLength(1);
    expect(gyogun).not.toHaveProperty('layers');
    expect(gyogun).not.toHaveProperty('viewBox');
    // 向きや動きは組み込みのまま
    expect(gyogun).toMatchObject({ direction: 'left', motion: MOTIONS.swim });
  });

  it('形が 2 つある組み込みの種類も、画像を指定すると画像だけで描く', () => {
    const { bara } = kindsOf({ bara: { images: './rose.png' } });
    expect(bara.images).toHaveLength(1);
    expect(bara).not.toHaveProperty('layers');
    expect(bara).not.toHaveProperty('extras');
  });

  it.each(['roll', 'bounce', 'hop'])('動きに %s を選べる', motion => {
    const { ball } = kindsOf({ ball: { images: './a.svg', motion } });
    expect(ball.motion).toBe(MOTIONS[motion]);
    expect(warn).not.toHaveBeenCalled();
  });

  it('組み込みと同じ動きを選んだときは、その種類の値の範囲を保つ', () => {
    expect(kindsOf({ icho: { motion: 'flutter' } }).icho.motion).toBe(
      BUILTIN_KINDS.icho.motion
    );
    expect(kindsOf({ icho: { motion: 'swim' } }).icho.motion).toBe(MOTIONS.swim);
  });

  it('新しい種類に画像が無ければ警告して登録しない', () => {
    expect(kindsOf({ butterfly: { count: 10 } })).not.toHaveProperty('butterfly');
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('particles.butterfly'));
  });

  it.each([
    ['butterfly2'], // 数字は粒の数として読むため使えない
    ['Momiji'],
    ['-butterfly'],
    ['stripe'],
    ['ripple'],
    ['delay'],
    ['duration'],
    ['root-margin'],
    ['replay'],
    ['season'],
    ['xdeg'],
  ])('使えない名前 "%s" は警告して登録しない', name => {
    expect(kindsOf({ [name]: { images: './a.svg' } })).not.toHaveProperty(name);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining(`particles.${name}`));
  });

  it('ハイフンで区切った名前は使える', () => {
    expect(kindsOf({ 'yuki-hana': { images: './a.svg' } })).toHaveProperty('yuki-hana');
  });

  it.each([
    [{ motion: 'spin' }, 'motion'],
    [{ veil: '' }, 'veil'],
    [{ count: 0 }, 'count'],
    [{ count: '10' }, 'count'],
    [{ size: -1 }, 'size'],
    [{ direction: 'up' }, 'direction'],
    [{ images: [] }, 'images'],
    [{ images: ['./a.svg', 3] }, 'images'],
  ])('読めない値 %j は警告して無視する', (options, key) => {
    const { sakura } = kindsOf({ sakura: options });
    expect(sakura).toEqual(BUILTIN_KINDS.sakura);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining(`"${key}"`));
  });

  it('知らない項目は警告する', () => {
    kindsOf({ sakura: { colour: 'red' } });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('"colour"'));
  });

  it('種類の値がオブジェクトでなければ警告して無視する', () => {
    expect(kindsOf({ sakura: './a.svg' }).sakura).toBe(BUILTIN_KINDS.sakura);
    expect(warn).toHaveBeenCalled();
  });

  it('画像は登録しただけでは読み込まず、使うときに 1 度だけ読み込む', () => {
    const { butterfly } = kindsOf({ butterfly: { images: ['./a.svg', './b.svg'] } });
    expect(butterfly.images.map(entry => entry.image)).toEqual([null, null]);

    loadKindImages(butterfly);
    const images = butterfly.images.map(entry => entry.image);
    expect(images.map(image => image.getAttribute('src'))).toEqual(['./a.svg', './b.svg']);
    images[0].dispatchEvent(new Event('load'));
    expect(butterfly.images.map(entry => entry.loaded)).toEqual([true, false]);

    loadKindImages(butterfly); // 同じ種類のワイプが 2 つあるとき
    expect(butterfly.images.map(entry => entry.image)).toEqual(images);
    expect(() => loadKindImages(BUILTIN_KINDS.sakura)).not.toThrow(); // 画像の無い種類
  });

  it('同じ設定では種類の一覧を作り直さない', () => {
    const particles = { butterfly: { images: './a.svg' } };
    expect(particleKinds({ particles })).toBe(particleKinds({ particles }));
  });
});

describe('seasonKind (今の季節の種類)', () => {
  it.each([
    [1, 'yuki'],
    [2, 'yuki'],
    [3, 'sakura'],
    [4, 'sakura'],
    [5, 'sakura'],
    [6, 'himawari'],
    [7, 'himawari'],
    [8, 'himawari'],
    [9, 'momiji'],
    [10, 'momiji'],
    [11, 'momiji'],
    [12, 'yuki'],
  ])('%d 月は %s', (month, expected) => {
    expect(seasonKind(new Date(2026, month - 1, 1))).toBe(expected);
    // 月末も同じ (翌月の 0 日)
    expect(seasonKind(new Date(2026, month, 0, 23, 59))).toBe(expected);
  });
});
