import { afterEach, describe, expect, it } from 'vitest';
import { createClassNames } from '../src/scripts/modules/classNames';
import { getProps } from '../src/scripts/modules/utilities/getProps';
import { getSettings } from '../src/scripts/modules/settings';
import { setTextAnimation } from '../src/scripts/modules/animations/textAnimation';
import { setWipeAnimation } from '../src/scripts/modules/animations/wipe/wipeAnimation';
import { parseWipeParams } from '../src/scripts/modules/animations/wipe/wipeParams';

const initialWidth = window.innerWidth;
const setWidth = width => {
  window.innerWidth = width;
};
const SP = 390;
const PC = 1440;

const utilitiesOf = (className, userSettings) =>
  createClassNames(getSettings(userSettings)).utilities(className.split(' '));

const propsOf = (className, userSettings) => {
  const element = document.createElement('div');
  element.className = className;
  return getProps(element, getSettings(userSettings));
};

const wipeParamsOf = className => {
  const { base, screen } = utilitiesOf(className);
  return parseWipeParams(base, getSettings(), screen);
};

afterEach(() => {
  setWidth(initialWidth);
  document.body.innerHTML = '';
});

describe('画面幅ごとのユーティリティ (sp: / pc:)', () => {
  it('今の画面幅に当てはまるものだけを取り出す', () => {
    const className = 'au-move-y au-sp:delay0 au-pc:flip';
    setWidth(SP);
    expect(utilitiesOf(className)).toEqual({ base: ['move-y'], screen: ['delay0'] });
    setWidth(PC);
    expect(utilitiesOf(className)).toEqual({ base: ['move-y'], screen: ['flip'] });
  });

  it.each([
    [767, {}, 'sp'],
    [768, {}, 'pc'],
    [599, { breakpoint: 600 }, 'sp'],
    [600, { breakpoint: 600 }, 'pc'],
  ])('幅 %d px・設定 %j では %s', (width, settings, expected) => {
    setWidth(width);
    expect(utilitiesOf('au-sp:sp au-pc:pc', settings).screen).toEqual([expected]);
  });

  it('接頭辞の無い書き方と、接頭辞を変えた書き方でも使える', () => {
    setWidth(SP);
    expect(utilitiesOf('sp:delay0', { legacyClassNames: true }).screen).toEqual(['delay0']);
    expect(utilitiesOf('x-sp:delay0', { classPrefix: 'x-' }).screen).toEqual(['delay0']);
    expect(utilitiesOf('sp:delay0')).toEqual({ base: [], screen: [] });
  });

  it('名前の無いものや、知らない種類は無視される', () => {
    setWidth(SP);
    const { fromProps, toProps } = propsOf('au-sp: au-md:move-y');
    expect({ fromProps, toProps }).toEqual({ fromProps: { autoAlpha: 0 }, toProps: {} });
  });

  it.each(['au-delay1 au-sp:delay0', 'au-sp:delay0 au-delay1'])(
    '書いた順番によらず優先する: %s',
    className => {
      setWidth(SP);
      expect(propsOf(className).toProps.delay).toBe(0);
      setWidth(PC);
      expect(propsOf(className).toProps.delay).toBeCloseTo(0.6);
    }
  );

  it('動きを入れ替えられる', () => {
    const className = 'au-pc:flip au-sp:move-y';
    setWidth(SP);
    expect(propsOf(className).fromProps).toEqual({ autoAlpha: 0, y: 100 });
    setWidth(PC);
    expect(propsOf(className).fromProps).toMatchObject({ rotationY: -180 });
    expect(propsOf(className).fromProps).not.toHaveProperty('y');
  });

  it('ワイプの時間・角度・種類に使える', () => {
    // stripe は ripple より先に判定されるが、画面幅ごとの指定が優先される
    const className = 'au-stripe3 au-45deg au-delay2 au-sp:ripple2 au-sp:0deg au-sp:delay0';
    setWidth(SP);
    expect(wipeParamsOf(className)).toMatchObject({ type: 'ripple', rings: 2, angle: 90, delay: 0 });
    setWidth(PC);
    expect(wipeParamsOf(className)).toMatchObject({ type: 'stripe', lines: 3, angle: 135 });
    expect(wipeParamsOf(className).delay).toBeCloseTo(1.2);
  });

  it('ページの要素に付けたクラスから、ワイプの動きに反映される', () => {
    const durationOf = className => {
      document.body.innerHTML = `<div class="wipe ${className}"></div>`;
      return setWipeAnimation(getSettings())[0].animation.duration();
    };
    const className = 'au-stripe3 au-sp:duration3';
    setWidth(SP);
    expect(durationOf(className)).toBeCloseTo(durationOf('au-stripe3 au-duration3'));
    setWidth(PC);
    expect(durationOf(className)).toBeCloseTo(durationOf('au-stripe3'));
  });

  it('steal も画面幅で切り替えられる', () => {
    const create = () => {
      document.body.innerHTML = '<p class="text-animation au-pc:steal">文字列</p>';
      return setTextAnimation(getSettings())[0].animation;
    };
    setWidth(SP);
    expect(create().data.startsVisible).toBe(false);
    setWidth(PC);
    expect(create().data.startsVisible).toBe(true);
  });
});
