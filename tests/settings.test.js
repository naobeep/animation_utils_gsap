import { afterEach, describe, expect, it } from 'vitest';
import {
  defaultSettings,
  getSettings,
} from '../src/scripts/modules/settings';
import { resolveStyleOptions } from '../src/scripts/modules/styles/setStyle';
import { defaultOptions } from '../src/scripts/modules/styles/defaultOptions';
import { mergeOptions } from '../src/scripts/modules/styles/cssUtils';
import { generateStyleText } from '../src/scripts/modules/styles/styleGenerator';
import { createClassNames } from '../src/scripts/modules/classNames';

describe('getSettings', () => {
  afterEach(() => {
    delete globalThis.uniqueSettings;
  });

  it('指定した項目だけを既定値に上書きする', () => {
    const settings = getSettings({ rootMargin: 50 });
    expect(settings.rootMargin).toBe(50);
    expect(settings.duration).toBe(defaultSettings.duration);
  });

  it('undefined を渡された項目は既定値を使う', () => {
    expect(getSettings({ duration: undefined }).duration).toBe(0.6);
  });

  it('ページ固有の設定(uniqueSettings)はインスタンス生成時の設定より優先される', () => {
    globalThis.uniqueSettings = { rootMargin: 30 };
    expect(getSettings({ rootMargin: 50 }).rootMargin).toBe(30);
  });
});

describe('ローディング画面のスタイル設定', () => {
  const cssOf = userSettings => {
    const settings = getSettings(userSettings);
    const options = mergeOptions(defaultOptions, resolveStyleOptions(settings));
    return generateStyleText(options, createClassNames(settings));
  };
  const custom = {
    backgroundColor: '#000',
    progressBarColor: 'tomato',
    styles: { pace: { progress: { fontSize: '2em' } } },
    animations: { loading: { duration: 3 } },
  };

  it('他の設定と同じ階層に書ける', () => {
    const css = cssOf(custom);
    expect(css).toContain('background-color:#000');
    expect(css).toContain('background-color:tomato');
    expect(css).toContain('font-size:2em');
    expect(css).toContain('animation:3s linear infinite loading');
  });

  it('ローディングのアニメーションに足した項目は、ローダーの宣言に加える', () => {
    const css = cssOf({ animations: { loading: { animationDelay: '1s' } } });
    expect(css).toContain('animation:1.5s linear infinite loading;animation-delay:1s}');
  });

  it('従来の styles の中に書く形式でも同じ CSS になる', () => {
    expect(cssOf({ styles: custom })).toBe(cssOf(custom));
  });

  it('自動生成クラスのセレクタには接頭辞が付く', () => {
    const css = cssOf({});
    expect(css).toContain('.au-char{');
    expect(css).toContain('.au-cover{');
    expect(css).toContain('.au-sr-text{');
    expect(css).not.toMatch(/(^|[,\s])\.char[{,]/);
  });

  it('ローディング中はローダー以外の body 直下の要素をすべて隠す', () => {
    const css = cssOf({});
    expect(css).toContain('.pace-running>:not(.pace){opacity:0}');
    expect(css).not.toContain('.pace-running .container');
  });

  it('フェードインの transition は loaded クラスが付くまでだけ効く', () => {
    expect(cssOf({})).toContain(
      '.pace-done:not(.au-loaded)>:not(.pace){transition:opacity 1s}'
    );
    expect(cssOf({ classPrefix: 'x-' })).toContain(
      '.pace-done:not(.x-loaded)>:not(.pace){'
    );
  });
});
