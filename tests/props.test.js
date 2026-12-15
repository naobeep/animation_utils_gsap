import { describe, expect, it } from 'vitest';
import { getProps } from '../src/scripts/modules/utilities/getProps';
import { getSettings } from '../src/scripts/modules/settings';
import { toReducedMotionProps } from '../src/scripts/modules/reducedMotion';

const propsOf = (className, userSettings = {}) => {
  const element = document.createElement('p');
  element.className = className;
  return getProps(element, getSettings(userSettings));
};

describe('getProps', () => {
  it('接頭辞付きのユーティリティを解釈する', () => {
    const props = propsOf('text-animation au-move-y au-delay2 au-shuffle');
    expect(props.fromProps).toMatchObject({ autoAlpha: 0, y: 100 });
    expect(props.toProps.delay).toBeCloseTo(1.2);
    expect(props.staggerProps.from).toBe('random');
  });

  it('Tailwind などの接頭辞の無いクラスは無視する', () => {
    const props = propsOf('text-animation delay-100 duration-300 move-y');
    expect(props.toProps).toEqual({});
    expect(props.fromProps).toEqual({ autoAlpha: 0 });
  });

  it('数値の無い delay / duration は 1 倍として扱う (ワイプと同じ解釈)', () => {
    const props = propsOf('au-delay au-duration');
    expect(props.toProps.delay).toBeCloseTo(0.6);
    expect(props.toProps.duration).toBeCloseTo(0.6);
  });

  it('読めない root-margin は無視して設定値を使う', () => {
    expect(
      propsOf('au-root-margin', { rootMargin: 70 }).triggerProps.start
    ).toBe('top 70%');
    expect(propsOf('au-root-margin50').triggerProps.start).toBe('top 50%');
  });

  it('scrubEnd の数値は発火地点からの相対値として渡す', () => {
    expect(propsOf('au-scrub').triggerProps.end).toBe('+=300');
    expect(propsOf('au-scrub', { scrubEnd: '+=100%' }).triggerProps.end).toBe(
      '+=100%'
    );
  });

  it('marker ユーティリティを解釈する', () => {
    expect(propsOf('au-marker').triggerProps.markers).toBe(true);
  });

  it('whirl-wind はボックスでも使える共通のユーティリティ', () => {
    const props = propsOf('box-animation au-whirl-wind');
    expect(props.fromProps).toMatchObject({ rotation: 360 });
  });

  it('fade は不透明度 1 から 0 へ変化する', () => {
    const props = propsOf('au-fade');
    expect(props.fromProps.autoAlpha).toBe(1);
    expect(props.toProps.autoAlpha).toBe(0);
  });

  it('textDelayTime ユーティリティはミリ秒で指定する', () => {
    expect(propsOf('au-textDelayTime50').staggerProps.each).toBeCloseTo(0.05);
  });
});

describe('共通のユーティリティ', () => {
  it('alpha は初期の不透明度を % で指定する', () => {
    expect(propsOf('au-alpha50').fromProps.autoAlpha).toBe(0.5);
    expect(propsOf('au-alpha0').fromProps.autoAlpha).toBe(0);
    expect(propsOf('au-alpha100').fromProps.autoAlpha).toBe(1);
  });

  it('duration / delay の倍率は設定の duration に掛ける', () => {
    const props = propsOf('au-duration2 au-delay.5', { duration: 1 });
    expect(props.toProps.duration).toBe(2);
    expect(props.toProps.delay).toBe(0.5);
  });

  it('linear は直線的な変化にする', () => {
    const { ease } = propsOf('au-linear').toProps;
    expect(ease(0.25)).toBeCloseTo(0.25);
    expect(ease(0.75)).toBeCloseTo(0.75);
  });

  it('back は終点を一度越えてから戻る (揺り戻しは backConfig)', () => {
    const peak = ease => Math.max(...[0.5, 0.6, 0.7, 0.8].map(ease));
    const small = peak(propsOf('au-back', { backConfig: 1 }).toProps.ease);
    const large = peak(propsOf('au-back', { backConfig: 4 }).toProps.ease);
    expect(small).toBeGreaterThan(1);
    expect(large).toBeGreaterThan(small);
  });

  it.each(['bounce', 'elastic', 'stepped', 'slowMo'])(
    '%s は 0 から 1 へ変化する easing を設定する',
    name => {
      const { ease } = propsOf(`au-${name}`).toProps;
      expect(ease(0)).toBeCloseTo(0);
      expect(ease(1)).toBeCloseTo(1);
    }
  );

  it('stepped は途中を省略して段階的に変化する', () => {
    const { ease } = propsOf('au-stepped').toProps;
    const values = new Set(
      Array.from({ length: 99 }, (_, i) => ease((i + 1) / 100))
    );
    // 2 段階 (0 → 0.5 → 1) の値しかとらない
    expect(values.size).toBeLessThanOrEqual(3);
  });

  it('whirl-wind2 は 2 回転し、時間は 1 秒で固定', () => {
    const props = propsOf('au-whirl-wind2 au-duration3');
    expect(props.fromProps).toMatchObject({
      transformOrigin: '150px center',
      rotation: 720,
    });
    // duration3 より後に書かれていなくても 1 秒になる
    expect(propsOf('au-duration3 au-whirl-wind').toProps.duration).toBe(1);
  });

  it('scrub は設定の scrub を使う', () => {
    expect(propsOf('au-scrub', { scrub: 2 }).triggerProps.scrub).toBe(2);
  });

  it('pin は要素を固定し、後ろの要素を押し下げない', () => {
    expect(propsOf('au-pin').triggerProps).toMatchObject({
      pin: true,
      pinSpacing: false,
    });
  });

  it('repeat はアニメーションを無限に繰り返す', () => {
    expect(propsOf('au-repeat').toProps.repeat).toBe(-1);
  });

  it('replay は発火地点より上に戻ったら最初の状態に戻し、もう一度入ったら再生する', () => {
    expect(propsOf('au-replay').triggerProps.toggleActions).toBe(
      'play none none reset'
    );
    expect(propsOf('').triggerProps.toggleActions).toBeUndefined();
  });

  it('設定の rootMargin が発火地点の既定値になる', () => {
    expect(propsOf('', { rootMargin: 60 }).triggerProps.start).toBe('top 60%');
  });

  it('設定の initialTransparency が初期の不透明度の既定値になる', () => {
    expect(propsOf('', { initialTransparency: 0.3 }).fromProps.autoAlpha).toBe(
      0.3
    );
  });
});

describe('テキストのユーティリティ', () => {
  it.each([
    ['shuffle', 'random'],
    ['center', 'center'],
    ['end', 'end'],
    ['edges', 'edges'],
  ])('%s は発火順を from: %s にする', (name, from) => {
    expect(propsOf(`au-${name}`).staggerProps.from).toBe(from);
  });

  it('amount は設定の textAmountTime の間にすべて発火させる', () => {
    expect(propsOf('au-amount', { textAmountTime: 3 }).staggerProps.amount).toBe(
      3
    );
  });

  it.each([
    'au-typewriter au-textDelayTime120',
    'au-textDelayTime120 au-typewriter',
    'au-sp:typewriter au-textDelayTime120',
  ])('typewriter の打鍵間隔は、書いた順番によらず textDelayTime で変えられる: %s', className => {
    window.innerWidth = 390;
    const props = propsOf(className);
    window.innerWidth = 1024;
    expect(props.staggerProps.each).toBeCloseTo(0.12);
    expect(props.fromProps.scale).toBe(5);
  });

  it('typewriter の大きさや時間も、ほかのユーティリティで上書きできる', () => {
    const props = propsOf('au-scale3 au-duration2 au-typewriter');
    expect(props.fromProps.scale).toBe(3);
    expect(props.toProps.duration).toBeCloseTo(1.2);
  });

  it('typewriter は大きい文字から段階的に縮め、間隔を textDelayTime の 7 倍にする', () => {
    const props = propsOf('au-typewriter', { textDelayTime: 0.02 });
    expect(props.fromProps.scale).toBe(5);
    expect(typeof props.toProps.ease).toBe('function');
    expect(props.staggerProps.each).toBeCloseTo(0.14);
  });

  it('文字の間隔の既定値は設定の textDelayTime', () => {
    expect(propsOf('', { textDelayTime: 0.1 }).staggerProps.each).toBe(0.1);
  });
});

describe('テキスト・ボックスの動きのユーティリティ', () => {
  it.each([
    ['move-y', { y: 100 }],
    ['move-y50', { y: 50 }],
    ['move-y-100', { y: -100 }],
    ['move-x', { x: 100 }],
    ['move-x-30', { x: -30 }],
    ['box-move-y', { y: '100%' }],
    ['box-move-y.5', { y: '50%' }],
    ['box-move-x', { x: '100%' }],
    ['box-move-x2', { x: '200%' }],
    ['vertical', { y: '-100vh' }],
    ['vertical-down', { y: '-100vh' }],
    ['vertical-up', { y: '100vh' }],
    ['horizontal', { x: '100vw' }],
    ['horizontal-left', { x: '100vw' }],
    ['horizontal-right', { x: '-100vw' }],
    ['scale', { scale: 5 }],
    ['scale0.1', { scale: 0.1 }],
    ['scale-0.1', { scale: -0.1 }],
    ['rotate', { rotation: 360 }],
    ['rotate45', { rotation: 45 }],
    ['rotate-90', { rotation: -90 }],
    ['rotate-radius150', { transformOrigin: '150px center' }],
    ['rotateX', { rotationX: 360 }],
    ['rotateX90', { rotationX: 90 }],
    ['rotateY', { rotationY: 360 }],
    ['rotateY360', { rotationY: 360 }],
    ['skew', { skewX: 20 }],
    ['skew-30', { skewX: -30 }],
    ['skew-y', { skewY: 20 }],
    ['skew-y45', { skewY: 45 }],
    ['flip', { rotationY: -180, transformPerspective: 600 }],
    ['flip-x', { rotationX: -180, transformPerspective: 600 }],
  ])('%s の開始時の値', (name, expected) => {
    expect(propsOf(`au-${name}`).fromProps).toEqual({
      autoAlpha: 0,
      ...expected,
    });
  });

  it('move の距離の既定値は設定の moveDistance', () => {
    expect(propsOf('au-move-y', { moveDistance: 40 }).fromProps.y).toBe(40);
    expect(propsOf('au-move-x', { moveDistance: 40 }).fromProps.x).toBe(40);
  });

  it('scale の倍率の既定値は設定の scaleDownFrom', () => {
    expect(propsOf('au-scale', { scaleDownFrom: 3 }).fromProps.scale).toBe(3);
  });

  it('rotate と rotate-radius を組み合わせられる', () => {
    expect(propsOf('au-rotate90 au-rotate-radius50').fromProps).toMatchObject({
      rotation: 90,
      transformOrigin: '50px center',
    });
  });

  it.each([
    ['standup', 'bottom'],
    ['hang-down', 'top'],
  ])('%s は X 軸に 90 度倒した状態から起こす (軸は %s)', (name, origin) => {
    const props = propsOf(`au-${name}`);
    expect(props.fromProps).toMatchObject({
      rotationX: 90,
      transformOrigin: origin,
    });
    expect(props.toProps.rotationX).toBe(0);
  });

  it.each([
    ['clip-up', 'inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'],
    ['clip-down', 'inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 0%)'],
    ['clip-left', 'inset(0% 0% 0% 100%)', 'inset(0% 0% 0% 0%)'],
    ['clip-right', 'inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)'],
    ['clip-circle', 'circle(0% at 50% 50%)', 'circle(75% at 50% 50%)'],
  ])('%s はフェードせず、切り抜きを広げて現れる', (name, from, to) => {
    const props = propsOf(`au-${name}`);
    expect(props.fromProps).toEqual({ autoAlpha: 1, clipPath: from });
    expect(props.toProps).toEqual({ clipPath: to });
  });

  it('動きを減らす設定では、skew / flip / clip の動きを外す', () => {
    const reduced = toReducedMotionProps(propsOf('au-skew au-flip au-clip-up'));
    expect(reduced.fromProps).toEqual({ autoAlpha: 1 });
    expect(reduced.toProps).toEqual({});
  });

  it('blur は表示された状態のまま、ぼかしを外す', () => {
    const props = propsOf('au-blur');
    expect(props.fromProps).toMatchObject({
      autoAlpha: 1,
      filter: 'blur(4px)',
    });
    expect(props.toProps.filter).toBe('blur(0)');
  });
});

describe('leave- のユーティリティ', () => {
  it.each([
    ['leave-y', { y: 100 }],
    ['leave-y30', { y: 30 }],
    ['leave-x', { x: 100 }],
    ['leave-x-30', { x: -30 }],
    ['leave-box-y', { y: '100%' }],
    ['leave-box-y.5', { y: '50%' }],
    ['leave-box-x', { x: '100%' }],
    ['leave-vertical', { y: '-100vh' }],
    ['leave-vertical-down', { y: '100vh' }],
    ['leave-horizontal', { x: '100vw' }],
    ['leave-horizontal-left', { x: '-100vw' }],
  ])('%s の終了時の値', (name, expected) => {
    expect(propsOf(`au-${name}`).toProps).toEqual(expected);
  });

  it('表示された状態から始まり、自動で scrub がかかる', () => {
    const props = propsOf('au-leave-y', { scrub: 1 });
    expect(props.fromProps.autoAlpha).toBe(1);
    expect(props.triggerProps.scrub).toBe(1);
  });

  it('距離の既定値は設定の moveDistance', () => {
    expect(propsOf('au-leave-y', { moveDistance: 40 }).toProps.y).toBe(40);
  });

  it('向きの分からないものは、表示された状態と scrub だけを付ける', () => {
    const props = propsOf('au-leave-foo');
    expect(props.toProps).toEqual({});
    expect(props.fromProps.autoAlpha).toBe(1);
    expect(props.triggerProps.scrub).toBe(0.3);
  });
});

describe('数値が必要なユーティリティを数値なしで書いた場合', () => {
  it('alpha は無視して設定の initialTransparency を使う', () => {
    expect(propsOf('au-alpha').fromProps.autoAlpha).toBe(0);
    expect(
      propsOf('au-alpha', { initialTransparency: 0.3 }).fromProps.autoAlpha
    ).toBe(0.3);
  });

  it('rotate-radius は無視して回転の中心を変えない', () => {
    expect(propsOf('au-rotate au-rotate-radius').fromProps).toEqual({
      autoAlpha: 0,
      rotation: 360,
    });
  });

  it('数値として読めない duration / delay は無視する', () => {
    expect(propsOf('au-durationx au-delayx').toProps).toEqual({});
  });

  it('textDelayTime は無視して設定の textDelayTime を使う', () => {
    expect(propsOf('au-textDelayTime').staggerProps.each).toBe(0.03);
  });
});

describe('toReducedMotionProps', () => {
  it('透明度と時間関連だけを残し、動きと pin を無効にする', () => {
    const props = propsOf(
      'au-move-y au-rotate45 au-back au-delay1 au-shuffle au-pin au-scrub au-repeat',
      { rootMargin: 80 }
    );
    const reduced = toReducedMotionProps(props);

    expect(reduced.fromProps).toEqual({ autoAlpha: 0 });
    expect(reduced.toProps).toEqual({ delay: props.toProps.delay });
    expect(reduced.staggerProps).toEqual(props.staggerProps);
    expect(reduced.triggerProps).toEqual({
      start: 'top 80%',
      scrub: 0.3,
      end: '+=300',
    });
  });

  it('replay の再生し直しは残す', () => {
    const reduced = toReducedMotionProps(propsOf('au-move-y au-replay'));
    expect(reduced.triggerProps.toggleActions).toBe('play none none reset');
  });
});
