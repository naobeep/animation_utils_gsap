import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const html = `
<div class="box-animation au-move-y" id="box"><button id="btn">b</button></div>
<div class="wipe au-stripe"><p class="cover">user</p><img id="img" src="x.jpg"></div>
<p class="text-animation au-shuffle" id="p">Hi <a id="link" href="#">link</a></p>
`;

let ScrollTrigger;

/**
 * 各テストで新しい状態のモジュールを読み込む
 * (ScrollTrigger もライブラリと同じインスタンスを参照するよう読み込み直す)
 */
const loadAnimationUtils = async () => {
  vi.resetModules();
  ({ ScrollTrigger } = await import('gsap/ScrollTrigger.js'));
  return (await import('../src/scripts/animation.utils')).AnimationUtils;
};

describe('AnimationUtils', () => {
  let instance;

  beforeEach(() => {
    document.head.innerHTML = '';
    document.body.className = '';
    document.body.innerHTML = html;
    globalThis.__reducedMotion = false;
  });

  afterEach(() => {
    instance?.destroy();
    instance = null;
    vi.restoreAllMocks();
  });

  it('import しただけでは DOM を書き換えない', async () => {
    const before = document.body.innerHTML;
    await loadAnimationUtils();
    expect(document.body.innerHTML).toBe(before);
  });

  it('生成時にボックスをラップし、ローディング完了後にアニメーションを適用する', async () => {
    const AnimationUtils = await loadAnimationUtils();
    instance = new AnimationUtils({ useLoading: false });
    expect(document.getElementById('box').parentElement.className).toBe(
      'au-animation-target'
    );

    await vi.waitFor(() =>
      expect(document.querySelectorAll('.au-char').length).toBeGreaterThan(0)
    );
    expect(document.querySelectorAll('.au-wipe-wrapper')).toHaveLength(1);
    expect(ScrollTrigger.getAll().length).toBe(3);
  });

  it('要素ごとのアニメーションを保持し、destroy() で手放す', async () => {
    const AnimationUtils = await loadAnimationUtils();
    instance = new AnimationUtils({ useLoading: false });
    instance.triggerAnimations();

    const box = document.getElementById('box');
    const wipe = document.querySelector('.wipe');
    const text = document.getElementById('p');
    expect([...instance.animations.keys()]).toEqual([wipe, box, text]);
    for (const element of [wipe, box, text]) {
      expect(instance.get(element).element).toBe(element);
    }

    instance.destroy();
    expect(instance.animations.size).toBe(0);
  });

  it('要素を作り直さないので、イベントリスナーが残る', async () => {
    const AnimationUtils = await loadAnimationUtils();
    const clicked = [];
    for (const id of ['btn', 'img', 'link']) {
      document.getElementById(id).addEventListener('click', () => clicked.push(id));
    }

    instance = new AnimationUtils({ useLoading: false });
    instance.triggerAnimations();
    for (const id of ['btn', 'img', 'link']) document.getElementById(id).click();

    expect(clicked).toEqual(['btn', 'img', 'link']);
  });

  it('wipe 内のユーザーの要素に .cover があっても取り違えない', async () => {
    const AnimationUtils = await loadAnimationUtils();
    instance = new AnimationUtils({ useLoading: false });
    instance.triggerAnimations();

    const userCover = document.querySelector('p.cover');
    expect(userCover.closest('.au-wipe-item')).not.toBeNull();
    expect(userCover.getAttribute('style')).toBeNull();
  });

  it('アニメーションを二重に適用しない', async () => {
    const AnimationUtils = await loadAnimationUtils();
    instance = new AnimationUtils({ useLoading: false });
    instance.triggerAnimations();
    const chars = document.querySelectorAll('.au-char').length;

    instance.triggerAnimations();
    document.body.classList.remove('pace-done');
    document.body.classList.add('pace-done');
    await new Promise(resolve => setTimeout(resolve, 30));

    expect(document.querySelectorAll('.au-wipe-wrapper')).toHaveLength(1);
    expect(document.querySelectorAll('.au-char')).toHaveLength(chars);
  });

  it('1種類の設定に失敗しても他の種類は設定し、失敗した要素は表示する', async () => {
    const AnimationUtils = await loadAnimationUtils();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const original = Element.prototype.querySelector;
    vi.spyOn(Element.prototype, 'querySelector').mockImplementation(function (
      selector
    ) {
      if (selector.includes(':scope')) throw new Error('wipe の初期化に失敗');
      return original.call(this, selector);
    });

    instance = new AnimationUtils({ useLoading: false });
    instance.triggerAnimations();

    const css = [...document.head.querySelectorAll('style')]
      .map(style => style.textContent)
      .join('');
    expect(css).toContain('.au-wipe-item{opacity:1!important');
    expect(css).toContain('.au-cover{display:none!important}');
    // ボックスとテキストは設定されている
    expect(document.querySelectorAll('.au-char').length).toBeGreaterThan(0);
    expect(ScrollTrigger.getAll().length).toBe(2);
  });

  it('destroy() で ScrollTrigger と GSAP のインラインスタイルを破棄する', async () => {
    const AnimationUtils = await loadAnimationUtils();
    instance = new AnimationUtils({ useLoading: false });
    instance.triggerAnimations();
    const animated = () =>
      [...document.querySelectorAll('.au-char, .box-animation')].filter(el =>
        el.getAttribute('style')
      ).length;
    expect(ScrollTrigger.getAll().length).toBe(3);
    expect(animated()).toBeGreaterThan(0);

    instance.destroy();

    expect(ScrollTrigger.getAll()).toHaveLength(0);
    expect(animated()).toBe(0);
  });

  it('動きを減らす設定では wipe のカバーを出さない', async () => {
    globalThis.__reducedMotion = true;
    const AnimationUtils = await loadAnimationUtils();
    instance = new AnimationUtils({ useLoading: false });
    instance.triggerAnimations();

    const cover = document.querySelector('.au-cover');
    expect(cover.style.display).toBe('none');
  });

  it('ローディング完了後、フェードインの時間が過ぎたら body に loaded クラスを付ける', async () => {
    document.body.innerHTML =
      '<div class="pace"></div><main style="transition: opacity 0.1s 50ms, color 20ms">m</main>';
    const AnimationUtils = await loadAnimationUtils();
    instance = new AnimationUtils({ useLoading: false });

    await new Promise(resolve => setTimeout(resolve, 100));
    expect(document.body.classList.contains('au-loaded')).toBe(false);
    await vi.waitFor(() =>
      expect(document.body.classList.contains('au-loaded')).toBe(true)
    );
  });

  it('フェードインの途中で destroy() しても loaded クラスを付ける', async () => {
    document.body.innerHTML = '<main style="transition: opacity 10s">m</main>';
    const AnimationUtils = await loadAnimationUtils();
    instance = new AnimationUtils({ useLoading: false });
    // ローディングが終わってアニメーションが設定された時点では、まだフェードイン中
    await instance.ready;
    expect(document.body.classList.contains('au-loaded')).toBe(false);

    instance.destroy();
    expect(document.body.classList.contains('au-loaded')).toBe(true);
  });

  it('入れ子の .text-animation は、それぞれのユーティリティで別々に動かす', async () => {
    document.body.innerHTML =
      '<p class="text-animation" id="outer">AB <span class="text-animation au-delay2" id="inner">CD</span></p>';
    const AnimationUtils = await loadAnimationUtils();
    instance = new AnimationUtils({ useLoading: false });
    instance.triggerAnimations();

    const outer = document.getElementById('outer');
    const inner = document.getElementById('inner');
    const animationOf = element =>
      ScrollTrigger.getAll().find(trigger => trigger.trigger === element)
        .animation;

    expect(ScrollTrigger.getAll()).toHaveLength(2);
    expect(animationOf(outer).targets().map(char => char.textContent)).toEqual([
      'A',
      'B',
    ]);
    expect(animationOf(inner).targets().map(char => char.textContent)).toEqual([
      'C',
      'D',
    ]);
    expect(animationOf(inner).delay()).toBeCloseTo(1.2);
    expect(instance.get(inner).element).toBe(inner);
  });

  it('テキストアニメーションの無いページでも警告を出さない', async () => {
    document.body.innerHTML = '<div class="box-animation">box</div>';
    const warn = vi.spyOn(console, 'warn');
    const AnimationUtils = await loadAnimationUtils();
    instance = new AnimationUtils({ useLoading: false });
    instance.triggerAnimations();

    expect(warn).not.toHaveBeenCalled();
  });

  describe('useLoading: true', () => {
    afterEach(() => {
      vi.doUnmock('pace-js');
    });

    it('ローディングを始め、完了したらアニメーションを適用する', async () => {
      const start = vi.fn();
      vi.doMock('pace-js', () => ({ start }));
      const AnimationUtils = await loadAnimationUtils();
      instance = new AnimationUtils({ useLoading: true });

      expect(start).toHaveBeenCalledTimes(1);
      expect(document.querySelectorAll('.au-char')).toHaveLength(0);

      // Pace がローディングを終えると body に pace-done を付ける
      document.body.classList.add('pace-done');
      await instance.ready;
      expect(document.querySelectorAll('.au-char').length).toBeGreaterThan(0);
    });

    it('ローディング中はスクリーンリーダーにプログレスバーとして伝え、終わったら外す', async () => {
      document.documentElement.lang = 'ja';
      // Pace と同じように、開始時にローダーを作る
      const start = vi.fn(() => {
        document.body.insertAdjacentHTML(
          'afterbegin',
          '<div class="pace pace-active"><div class="pace-progress" data-progress-text="0%"><div class="pace-progress-inner"></div></div><div class="pace-activity"></div></div>'
        );
      });
      vi.doMock('pace-js', () => ({ start }));
      const AnimationUtils = await loadAnimationUtils();
      instance = new AnimationUtils({ useLoading: true });

      const progress = document.querySelector('.pace-progress');
      expect(document.body.getAttribute('aria-busy')).toBe('true');
      await vi.waitFor(() => expect(progress.getAttribute('role')).toBe('progressbar'));
      expect(progress.getAttribute('aria-label')).toBe('読み込み中');
      expect(progress.getAttribute('aria-valuemin')).toBe('0');
      expect(progress.getAttribute('aria-valuemax')).toBe('100');

      // 進み具合が変わったら写す
      progress.setAttribute('data-progress-text', '42%');
      await vi.waitFor(() => expect(progress.getAttribute('aria-valuenow')).toBe('42'));

      // 読み込みが終わったら、ローディング中の印を外す
      document.body.classList.add('pace-done');
      await instance.ready;
      expect(document.body.hasAttribute('aria-busy')).toBe(false);
      document.documentElement.lang = '';
    });

    it('ページの言語が日本語でなければ、読み上げ用の名前は英語にする', async () => {
      document.documentElement.lang = 'en';
      vi.doMock('pace-js', () => ({
        start: () =>
          document.body.insertAdjacentHTML(
            'afterbegin',
            '<div class="pace"><div class="pace-progress" data-progress-text="0%"></div></div>'
          ),
      }));
      const AnimationUtils = await loadAnimationUtils();
      instance = new AnimationUtils({ useLoading: true });

      await vi.waitFor(() =>
        expect(document.querySelector('.pace-progress').getAttribute('aria-label')).toBe('Loading')
      );
      document.documentElement.lang = '';
    });

    it('ローディングを始められなければ、飛ばしてアニメーションを適用する', async () => {
      vi.doMock('pace-js', () => ({
        start: () => {
          throw new Error('pace の起動に失敗');
        },
      }));
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const AnimationUtils = await loadAnimationUtils();
      instance = new AnimationUtils({ useLoading: true });

      expect(warn).toHaveBeenCalledWith(
        'Loading animation failed to start:',
        expect.any(Error)
      );
      expect(document.body.classList.contains('pace-done')).toBe(true);
      // 始められなかったら、ローディング中の印も残さない
      expect(document.body.hasAttribute('aria-busy')).toBe(false);
      await instance.ready;
      expect(ScrollTrigger.getAll().length).toBe(3);
    });
  });

  it('初期化に失敗したら、隠れたままにならないようすべて表示する', async () => {
    const AnimationUtils = await loadAnimationUtils();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    // 最初の head への追加 (生成した CSS) で失敗させる
    vi.spyOn(document.head, 'append').mockImplementationOnce(() => {
      throw new Error('スタイルの追加に失敗');
    });
    instance = new AnimationUtils({ useLoading: false });

    const css = [...document.head.querySelectorAll('style')]
      .map(style => style.textContent)
      .join('');
    expect(css).toContain('.box-animation{opacity:1!important');
    expect(css).toContain('.text-animation,.au-char{opacity:1!important');
    expect(document.body.classList.contains('pace-done')).toBe(true);
    expect(document.body.classList.contains('au-loaded')).toBe(true);
    await expect(instance.ready).resolves.toBe(instance);
  });

  it('legacyClassNames では接頭辞なしのユーティリティを解釈し、旧クラス名も付ける', async () => {
    document.body.innerHTML =
      '<div class="box-animation move-y" id="box">box</div>';
    const AnimationUtils = await loadAnimationUtils();
    instance = new AnimationUtils({ useLoading: false, legacyClassNames: true });
    instance.triggerAnimations();

    const wrapper = document.getElementById('box').parentElement;
    expect([...wrapper.classList]).toEqual([
      'au-animation-target',
      'animation-target',
    ]);
    expect(ScrollTrigger.getAll().length).toBe(1);
  });
});
