import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  defaultSettings,
  getSettings,
} from '../src/scripts/modules/settings';
import {
  createStyleOptions,
  resolveStyleOptions,
} from '../src/scripts/modules/styles/setStyle';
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

  it('particles は種類の名前ごとに重ね、同じ名前はページ固有の設定を使う', () => {
    globalThis.uniqueSettings = {
      particles: { butterfly: { images: './b.svg' }, hoshi: { images: './c.svg' } },
    };
    expect(
      getSettings({
        particles: { butterfly: { images: './a.svg' }, sakura: { veil: '#fff' } },
      }).particles
    ).toEqual({
      butterfly: { images: './b.svg' },
      hoshi: { images: './c.svg' },
      sakura: { veil: '#fff' },
    });
  });

  it('7.5.0 での名前 blizzards も particles として受け付ける', () => {
    globalThis.uniqueSettings = { blizzards: { hoshi: { images: './c.svg' } } };
    const settings = getSettings({
      blizzards: { butterfly: { images: './a.svg' }, sakura: { count: 10 } },
      particles: { sakura: { count: 20 } },
    });
    expect(settings.particles).toEqual({
      butterfly: { images: './a.svg' },
      sakura: { count: 20 }, // 両方にあれば particles
      hoshi: { images: './c.svg' },
    });
    expect(settings).not.toHaveProperty('blizzards');
  });

  it('particles の既定値は空', () => {
    expect(getSettings({}).particles).toEqual({});
  });
});

const cssOf = userSettings => {
  const settings = getSettings(userSettings);
  const classNames = createClassNames(settings);
  const options = createStyleOptions(resolveStyleOptions(settings), classNames);
  return generateStyleText(options, classNames);
};

describe('ローディング画面のスタイル設定', () => {
  const custom = {
    backgroundColor: '#000',
    progressBarColor: 'tomato',
    styles: { pace: { progress: { fontSize: '2em' } } },
    animations: { loading: { duration: 3 } },
  };

  it('他の設定と同じ階層に書ける', () => {
    const css = cssOf(custom);
    expect(css).toContain('--au-loading-bg:#000');
    expect(css).toContain('--au-loading-item:tomato');
    expect(css).toContain('.pace-running{transition:opacity 1s;opacity:1;background-color:var(--au-loading-bg)}');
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

describe('ローディング画面の種類 (loadingType)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('既定 (default) は従来の形のローダーで、色は CSS 変数で渡す', () => {
    const css = cssOf({});
    expect(css).toContain(
      ':where(:root){--au-loading-bg:#070f26;--au-loading-text:#fff;--au-loading-item:#0072bc;--au-loading-accent:#fff}'
    );
    expect(css).toContain('.pace .pace-progress{transform:none!important;');
    expect(css).toContain('color:var(--au-loading-text)');
    expect(css).toMatch(
      /\.pace-progress-inner\{[^}]*background-color:var\(--au-loading-item\);animation:1\.5s linear infinite loading\}/
    );
  });

  it('キーフレームの色も設定から変えられる (アクセント色が途中の色になる)', () => {
    const css = cssOf({});
    expect(css).toMatch(
      /50% \{[^}]*background-color: var\(--au-loading-accent\);/
    );
    expect(cssOf({ progressAccentColor: 'gold' })).toContain(
      '--au-loading-accent:gold'
    );
  });

  it('bar は進み具合 (data-progress) ごとに線の幅を決める', () => {
    const css = cssOf({ loadingType: 'bar' });
    expect(css).toContain(
      '.pace .pace-progress[data-progress="00"] .pace-progress-inner{width:0%}'
    );
    expect(css).toContain(
      '.pace .pace-progress[data-progress="07"] .pace-progress-inner{width:7%}'
    );
    expect(css).toContain(
      '.pace .pace-progress[data-progress="99"] .pace-progress-inner{width:99%}'
    );
    expect(css).toContain('.pace .pace-activity{');
    expect(css).toContain('background-position: 200% 0;');
    // default の図形用のスタイルは残らない
    expect(css).not.toContain('transform-origin:center 500%');
  });

  it('dots は3つの点を、ずらして跳ねさせる', () => {
    const css = cssOf({ loadingType: 'dots' });
    expect(css).toMatch(
      /\.pace \.pace-progress:before\{content:"";[^}]*animation:1\.2s ease-in-out infinite loading;animation-delay:-0\.3s\}/
    );
    expect(css).toMatch(
      /\.pace-progress-inner\{[^}]*animation-delay:-0\.15s\}/
    );
    expect(css).toMatch(
      /\.pace \.pace-progress:after\{content:"";[^}]*infinite loading\}/
    );
    expect(css).not.toContain('attr(data-progress-text)');
  });

  it('ring は進み具合 (data-progress) ごとに CSS 変数を決め、円を塗る', () => {
    const css = cssOf({ loadingType: 'ring' });
    expect(css).toContain(
      "@property --au-loading-progress{syntax:'<percentage>';inherits:false;initial-value:0%}"
    );
    expect(css).toContain(
      '.pace .pace-progress[data-progress="42"] .pace-progress-inner{--au-loading-progress:42%}'
    );
    expect(css).toContain(
      'conic-gradient(var(--au-loading-item) var(--au-loading-progress),transparent 0)'
    );
    expect(css).toMatch(/\.pace \.pace-activity\{[^}]*animation:1\.2s linear infinite loading\}/);
    expect(css).toContain('attr(data-progress-text)');
  });

  it('ring の CSS 変数にも接頭辞が付く', () => {
    const css = cssOf({ loadingType: 'ring', classPrefix: 'x-' });
    expect(css).toContain('@property --x-loading-progress{');
    expect(css).toContain('{--x-loading-progress:42%}');
  });

  it('ripple は3つの輪を、ずらして広げる', () => {
    const css = cssOf({ loadingType: 'ripple' });
    expect(css).toMatch(
      /\.pace \.pace-progress:before\{content:"";[^}]*infinite loading;animation-delay:-1\.2s\}/
    );
    expect(css).toMatch(/\.pace-progress-inner\{[^}]*animation-delay:-0\.6s\}/);
    expect(css).toContain('border-color: var(--au-loading-accent);');
    expect(css).not.toContain('attr(data-progress-text)');
  });

  it('logo は loadingImage の画像を CSS 変数で渡し、光沢を走らせ、線を進み具合に合わせて伸ばす', () => {
    const css = cssOf({ loadingType: 'logo', loadingImage: './logo.svg' });
    expect(css).toContain('--au-loading-image:url("./logo.svg")');
    expect(css).toContain(
      '.pace .pace-activity{position:absolute;top:0px;left:0px;right:0px;bottom:28px;background:var(--au-loading-image) center/contain no-repeat}'
    );
    // 光沢は画像の形で切り抜いて走らせる
    expect(css).toMatch(
      /\.pace \.pace-activity:before\{content:"";[^}]*mask:var\(--au-loading-image\) center\/contain no-repeat;animation:2\.4s ease-in-out infinite loading\}/
    );
    expect(css).toContain(
      '.pace .pace-progress[data-progress="42"] .pace-progress-inner{width:42%}'
    );
    expect(css).not.toContain('attr(data-progress-text)');
  });

  it('loadingImage の引用符などはエスケープする', () => {
    const css = cssOf({ loadingType: 'logo', loadingImage: 'a"b\\c.svg' });
    expect(css).toContain('--au-loading-image:url("a\\22 b\\5c c.svg")');
  });

  it('logo で loadingImage が無ければ、警告して default にする', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(cssOf({ loadingType: 'logo' })).toBe(cssOf({}));
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('loadingImage'));
  });

  it('loadingImage は logo 以外では画像の変数だけを定義する', () => {
    const css = cssOf({ loadingImage: './logo.svg' });
    expect(css).toContain('--au-loading-image:url("./logo.svg")');
    expect(css).not.toContain('var(--au-loading-image)');
    expect(cssOf({})).not.toContain('--au-loading-image');
  });

  it('旧形式でも loadingImage は効く', () => {
    const css = cssOf({
      loadingType: 'logo',
      loadingImage: './logo.svg',
      styles: { backgroundColor: '#222' },
    });
    expect(css).toContain('--au-loading-image:url("./logo.svg")');
    expect(css).toContain('var(--au-loading-image)');
  });

  it('パターンの上に styles と animations の上書きが重なる', () => {
    const css = cssOf({
      loadingType: 'bar',
      styles: { pace: { progressInner: { height: '4px' } } },
      animations: { loading: { duration: 3 } },
    });
    expect(css).toMatch(/\.pace-progress-inner\{[^}]*height:4px/);
    expect(css).toContain('animation:3s ease-in-out infinite loading');
  });

  it('ページ固有の設定 (uniqueSettings) でも種類と色を変えられる', () => {
    globalThis.uniqueSettings = { loadingType: 'dots', backgroundColor: '#111' };
    try {
      const css = cssOf({ loadingType: 'bar' });
      expect(css).toContain('--au-loading-bg:#111');
      expect(css).not.toContain('data-progress="00"');
    } finally {
      delete globalThis.uniqueSettings;
    }
  });

  it('旧形式 (styles の中に色を書く) でも loadingType は効く', () => {
    const css = cssOf({ loadingType: 'dots', styles: { backgroundColor: '#222' } });
    expect(css).toContain('--au-loading-bg:#222');
    expect(css).toContain('animation-delay:-0.3s');
  });

  it('知らない種類は警告して default にする', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(cssOf({ loadingType: 'nope' })).toBe(cssOf({}));
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('"nope"'));
  });

  it('CSS 変数にも接頭辞が付く', () => {
    const css = cssOf({ classPrefix: 'x-' });
    expect(css).toContain('--x-loading-bg:#070f26');
    expect(css).toContain('background-color:var(--x-loading-bg)');
  });

  it('動きを減らす設定ではローダーのアニメーションを止める', () => {
    expect(cssOf({})).toContain(
      '@media (prefers-reduced-motion: reduce){.pace *,.pace :before,.pace :after{animation:none!important}}'
    );
  });
});
