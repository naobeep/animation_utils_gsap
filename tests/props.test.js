import { describe, expect, it } from 'vitest';
import { getProps } from '../src/scripts/modules/animationModules/getProps.module';
import { getSettings } from '../src/scripts/modules/initialize/getSettings.module';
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
    expect(propsOf('au-root-margin').triggerProps.start).toBe('top 80%');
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

describe('toReducedMotionProps', () => {
  it('透明度と時間関連だけを残し、動きと pin を無効にする', () => {
    const props = propsOf(
      'au-move-y au-rotate45 au-back au-delay1 au-shuffle au-pin au-scrub au-repeat'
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
});
