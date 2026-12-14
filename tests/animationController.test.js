import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const html = `
<div class="box-animation au-move-y" id="box">box <a href="#" id="link">link</a></div>
<div class="box-animation au-fade" id="fade">fade <a href="#" id="fade-link">link</a></div>
<div class="box-animation au-scrub" id="scrub">scrub</div>
<div class="box-animation au-repeat" id="repeat">repeat</div>
<div class="wipe" id="wipe"><img src="x.jpg"></div>
<p class="text-animation" id="text">Hi</p>
`;

let ScrollTrigger;

const createInstance = async (settings = {}) => {
  vi.resetModules();
  ({ ScrollTrigger } = await import('gsap/ScrollTrigger.js'));
  const { AnimationUtils } = await import('../src/scripts/animation.utils');
  return new AnimationUtils({ useLoading: false, ...settings });
};

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

describe('要素ごとの操作', () => {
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
  });

  it('ready を待つと、要素やセレクタでコントローラーを取得できる', async () => {
    instance = await createInstance();
    expect(instance.get('#box')).toBeUndefined(); // 設定前

    await expect(instance.ready).resolves.toBe(instance);
    const box = document.getElementById('box');
    expect(instance.get('#box')).toBe(instance.get(box));
    expect(instance.get('#box').element).toBe(box);
    for (const id of ['scrub', 'repeat', 'wipe', 'text']) {
      expect(instance.get(`#${id}`)).toBeDefined();
    }
    expect(instance.get('#missing')).toBeUndefined();
  });

  it('pause() で止め、スクロールでの発火も止める。play() で戻す', async () => {
    instance = await createInstance();
    await instance.ready;
    const controller = instance.get('#repeat');
    const scrollTrigger = ScrollTrigger.getAll().find(
      trigger => trigger.trigger.contains(controller.element)
    );

    expect(controller.pause()).toBe(controller);
    expect(controller.paused).toBe(true);
    expect(controller.playing).toBe(false);
    expect(scrollTrigger.enabled).toBe(false);

    // 止めている間は進まない
    const progress = controller.progress;
    await wait(50);
    expect(controller.progress).toBe(progress);

    controller.play();
    expect(controller.paused).toBe(false);
    expect(scrollTrigger.enabled).toBe(true);
  });

  it('再生の途中で止めたものは、play() で続きから再生する', async () => {
    instance = await createInstance();
    await instance.ready;
    const controller = instance.get('#repeat');
    controller.restart(); // 発火させて再生中にする
    await wait(30);
    controller.pause();
    const progress = controller.progress;

    controller.play();
    expect(controller.playing).toBe(true);
    await wait(50);
    expect(controller.progress).not.toBe(progress);
  });

  it('restart() で最初から再生し直す', async () => {
    instance = await createInstance();
    await instance.ready;
    const controller = instance.get('#box');
    controller.pause();

    controller.restart();
    expect(controller.paused).toBe(false);
    expect(controller.playing).toBe(true);
    expect(controller.progress).toBeLessThan(0.1);
  });

  it('scrub のアニメーションは、pause() でスクロールへの連動を止める', async () => {
    instance = await createInstance();
    await instance.ready;
    const controller = instance.get('#scrub');
    const scrollTrigger = ScrollTrigger.getAll().find(
      trigger => trigger.trigger.contains(controller.element)
    );
    expect(controller.scrub).toBe(true);
    expect(instance.get('#box').scrub).toBe(false);

    controller.pause();
    expect(scrollTrigger.enabled).toBe(false);

    // scrub は ScrollTrigger が動かすので、play() で再生はしない
    controller.play();
    expect(scrollTrigger.enabled).toBe(true);
    expect(controller.playing).toBe(false);

    // restart() は連動を戻すだけ
    controller.pause().restart();
    expect(controller.paused).toBe(false);
    expect(scrollTrigger.enabled).toBe(true);
  });

  it('destroy() でその要素だけを破棄し、終わった状態にする', async () => {
    instance = await createInstance();
    await instance.ready;
    const controller = instance.get('#box');
    const box = document.getElementById('box');
    const triggers = ScrollTrigger.getAll().length;

    controller.destroy();

    expect(controller.destroyed).toBe(true);
    expect(instance.get(box)).toBeUndefined();
    expect(ScrollTrigger.getAll()).toHaveLength(triggers - 1);
    expect(box.style.opacity).toBe('1');
    // move-y の移動 (100px) が終わって元の位置にある
    expect(box.style.transform).toMatch(/translate\(0px(, 0px)?\)/);
    // 他の要素は残る
    expect(instance.get('#text')).toBeDefined();
  });

  it('発火前の要素は opacity だけで隠し、読み上げや Tab の対象から外さない', async () => {
    instance = await createInstance();
    await instance.ready;
    const box = document.getElementById('box');
    expect(instance.get(box).progress).toBe(0);
    expect(box.style.opacity).toBe('0');
    expect(box.style.visibility).not.toBe('hidden');
  });

  it('消えるアニメーション (fade) は、消えた後に visibility: hidden で隠す', async () => {
    instance = await createInstance();
    await instance.ready;
    const fade = document.getElementById('fade');
    instance.get(fade).destroy();
    expect(fade.style.opacity).toBe('0');
    expect(fade.style.visibility).toBe('hidden');
  });

  it('発火前の要素の中にフォーカスが移ったら、終わった姿にして表示する', async () => {
    instance = await createInstance();
    await instance.ready;
    const controller = instance.get('#box');
    expect(controller.progress).toBe(0);

    document.getElementById('link').focus();

    expect(controller.progress).toBe(1);
    expect(document.getElementById('box').style.opacity).toBe('1');
  });

  it('消えるアニメーション (fade) は、発火前にフォーカスが移っても消さない', async () => {
    instance = await createInstance();
    await instance.ready;
    document.getElementById('fade-link').focus();
    expect(instance.get('#fade').progress).toBe(0);
    expect(document.getElementById('fade').style.visibility).not.toBe('hidden');
  });

  it('scrub のアニメーションは、フォーカスが移ってもスクロール位置に任せる', async () => {
    instance = await createInstance();
    await instance.ready;
    const scrub = document.getElementById('scrub');
    scrub.tabIndex = -1;
    const progress = instance.get(scrub).progress;

    scrub.focus();

    expect(instance.get(scrub).progress).toBe(progress);
  });

  it('全体の destroy() のあとは、フォーカスが移っても何もしない', async () => {
    instance = await createInstance();
    await instance.ready;
    const controller = instance.get('#box');
    instance.destroy();
    const progress = controller.progress;

    expect(() => document.getElementById('link').focus()).not.toThrow();
    expect(controller.progress).toBe(progress);
  });

  it('wipe を destroy() するとカバーが消えた状態になる', async () => {
    instance = await createInstance();
    await instance.ready;
    instance.get('#wipe').destroy();

    const wipe = document.getElementById('wipe');
    expect(wipe.querySelector('.au-cover').style.display).toBe('none');
    expect(wipe.querySelector('.au-wipe-item').style.opacity).toBe('1');
  });

  it('全体の destroy() のあとは、取得済みのコントローラーを操作しても何もしない', async () => {
    instance = await createInstance();
    await instance.ready;
    const controller = instance.get('#box');

    instance.destroy();

    expect(controller.destroyed).toBe(true);
    expect(() => controller.pause().play().restart().destroy()).not.toThrow();
    expect(controller.paused).toBe(false);
    expect(controller.playing).toBe(false);
    expect(instance.get('#box')).toBeUndefined();
  });

  it('設定前に destroy() しても ready は解決する', async () => {
    instance = await createInstance();
    instance.destroy();
    await expect(instance.ready).resolves.toBe(instance);
  });
});
