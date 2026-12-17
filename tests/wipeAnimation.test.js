import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

/**
 * wipe が作る GSAP タイムラインの中身を記録し、書き換えで動きが変わらないことを確かめる
 */

let ScrollTrigger;

const loadAnimationUtils = async () => {
  vi.resetModules();
  ({ ScrollTrigger } = await import('gsap/ScrollTrigger.js'));
  return (await import('../src/scripts/animation.utils')).AnimationUtils;
};

const describeTimeline = trigger => {
  const timeline = trigger.animation;
  return {
    wipe: trigger.trigger.className,
    start: trigger.vars.start,
    delay: timeline.delay(),
    tweens: timeline.getChildren().map(tween => ({
      target: tween.targets()[0].className,
      startTime: tween.startTime(),
      duration: tween.duration(),
      vars: Object.fromEntries(
        Object.entries(tween.vars).filter(([key]) =>
          ['background', 'scale', 'opacity', 'display', 'ease'].includes(key)
        )
      ),
    })),
  };
};

const wipeClassLists = [
  'wipe',
  'wipe au-stripe',
  'wipe au-stripe3',
  'wipe au-stripe au-45deg',
  'wipe au-180deg',
  'wipe au-windmill',
  'wipe au-windmill4 au-90deg',
  'wipe au-ripple',
  'wipe au-ripple3',
  'wipe au-delay1 au-duration2',
  'wipe au-delay.5 au-duration',
  'wipe au-root-margin50',
  'wipe au-stripe2 au-windmill3',
];

const run = async (settings, classLists = wipeClassLists) => {
  document.body.innerHTML = classLists
    .map(classes => `<div class="${classes}"><img src="x.jpg"></div>`)
    .join('');
  const AnimationUtils = await loadAnimationUtils();
  const instance = new AnimationUtils({ useLoading: false, rootMargin: 80, ...settings });
  instance.triggerAnimations();
  const result = ScrollTrigger.getAll().map(describeTimeline);
  instance.destroy();
  return result;
};

describe('wipe のタイムライン', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
    document.body.className = '';
    globalThis.__reducedMotion = false;
  });

  it('既定の設定', async () => {
    expect(await run({})).toMatchSnapshot();
  });

  it('設定を変えた場合', async () => {
    expect(
      await run({
        coverColor: '#123456',
        duration: 1,
        delay: 0.2,
        initialScale: 1.5,
        angle: 30,
        lines: 4,
        division: 2,
        rings: 2,
        rootMargin: 60,
      })
    ).toMatchSnapshot();
  });

  it('replay を付けたワイプだけ、戻ったら最初の状態に戻して再生し直す', async () => {
    document.body.innerHTML =
      '<div class="wipe au-replay"><img src="x.jpg"></div><div class="wipe"><img src="x.jpg"></div>';
    const AnimationUtils = await loadAnimationUtils();
    const instance = new AnimationUtils({ useLoading: false });
    instance.triggerAnimations();

    const [replay, normal] = ScrollTrigger.getAll();
    expect(replay.vars.toggleActions).toBe('play none none reset');
    expect(normal.vars.toggleActions).not.toBe('play none none reset');
    instance.destroy();
  });

  it('動きを減らす設定', async () => {
    globalThis.__reducedMotion = true;
    expect(await run({})).toMatchSnapshot();
  });
});

describe('吹雪のワイプ', () => {
  const fubukiClassLists = [
    'wipe au-sakura',
    'wipe au-icho au-duration2',
    'wipe au-chidori au-delay1',
  ];

  /** canvas の描画を記録する偽物 */
  let fills;
  let calls;
  beforeEach(() => {
    document.head.innerHTML = '';
    document.body.className = '';
    globalThis.__reducedMotion = false;
    fills = 0;
    calls = {
      transforms: [],
      stroke: 0,
      clip: 0,
      save: 0,
      restore: 0,
      drawImage: 0,
    };
    vi.stubGlobal('Path2D', class {});
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
      function () {
        return {
          canvas: this,
          setTransform: (...args) => calls.transforms.push(args),
          clearRect() {},
          translate() {},
          fill: () => fills++,
          stroke: () => calls.stroke++,
          clip: () => calls.clip++,
          save: () => calls.save++,
          restore: () => calls.restore++,
          drawImage: () => calls.drawImage++,
        };
      }
    );
  });

  it('魚群は右から入ってきて、左を向いて泳ぐ。クマノミを色を重ねて描く', async () => {
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
      width: 300,
      height: 200,
    });
    document.body.innerHTML =
      '<div class="wipe au-gyogun"><img src="x.jpg"></div>';
    const AnimationUtils = await loadAnimationUtils();
    const instance = new AnimationUtils({ useLoading: false });
    instance.triggerAnimations();
    const [trigger] = ScrollTrigger.getAll();

    // 魚群もほかの吹雪と同じく duration (0.6 秒) の 3 倍の時間で泳ぎ抜ける
    expect(trigger.animation.duration()).toBeCloseTo(1.8);

    trigger.animation.progress(0.1);
    // クマノミは最初に 1 度だけ画像に描いておく
    // (体・ひれ・目の塗り、縁取り、帯を体の形で切り抜く)
    expect(fills).toBeGreaterThan(0);
    expect(calls.stroke).toBeGreaterThan(0);
    expect(calls.clip).toBeGreaterThan(0);
    expect(calls.save).toBe(calls.restore);
    // 最初の setTransform は画像に描くとき、次は画面を消すための初期化なので除く
    const fish = calls.transforms.slice(2);
    expect(fish.length).toBeGreaterThan(0);
    expect(calls.drawImage).toBe(fish.length); // 1 匹ずつ画像を貼る
    for (const [a, b, c, , e] of fish) {
      expect(a).toBeLessThan(0); // 左右反転 (左向き)
      expect(Math.abs(b)).toBe(0); // 傾けない
      expect(Math.abs(c)).toBe(0);
      expect(e).toBeGreaterThan(150); // 始まってすぐは右半分にいる
    }

    // 次のフレームでは形を描き直さず、画像を貼るだけ
    const before = { fills, stroke: calls.stroke };
    calls.transforms = [];
    trigger.animation.progress(0.2);
    expect({ fills, stroke: calls.stroke }).toEqual(before);

    // 上下には動かない (さっき泳いでいた魚は、同じ高さのまま泳いでいる)
    const heightsNow = new Set(calls.transforms.slice(1).map(t => t[5]));
    for (const [, , , , , f] of fish) expect(heightsNow).toContain(f);
    instance.destroy();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('タイムライン (所要時間は duration の 3 倍)', async () => {
    expect(await run({}, fubukiClassLists)).toMatchSnapshot();
  });

  it('動きを減らす設定では、canvas も幕も使わずフェードで表示する', async () => {
    globalThis.__reducedMotion = true;
    const [result] = await run({}, ['wipe au-sakura']);
    expect(result.tweens).toEqual([
      expect.objectContaining({
        vars: expect.objectContaining({ opacity: 1 }),
        duration: 0.6,
      }),
    ]);
    expect(document.querySelector('.au-cover').children).toHaveLength(0);
  });

  it('canvas は再生中だけあり、終わったら・巻き戻したら取り除く', async () => {
    document.body.innerHTML =
      '<div class="wipe au-sakura10 au-replay"><img src="x.jpg"></div>';
    const AnimationUtils = await loadAnimationUtils();
    const instance = new AnimationUtils({ useLoading: false });
    instance.triggerAnimations();
    const [trigger] = ScrollTrigger.getAll();
    const timeline = trigger.animation;
    const cover = document.querySelector('.au-cover');
    const canvases = () => cover.querySelectorAll('canvas').length;

    expect(canvases()).toBe(0);
    timeline.progress(0.4);
    expect(canvases()).toBe(1);
    expect(fills).toBeGreaterThan(0); // 粒を描いている
    timeline.progress(0.6);
    expect(canvases()).toBe(1); // 同じ canvas を使い続ける
    timeline.progress(1);
    expect(canvases()).toBe(0);
    timeline.progress(0.5);
    expect(canvases()).toBe(1);
    timeline.progress(0); // replay で巻き戻したとき
    expect(canvases()).toBe(0);
    instance.destroy();
  });

  it('canvas が使えない環境では粒を描かずに、幕だけで切り替える', async () => {
    vi.unstubAllGlobals(); // Path2D が無い状態に戻す
    document.body.innerHTML =
      '<div class="wipe au-icho"><img src="x.jpg"></div>';
    const AnimationUtils = await loadAnimationUtils();
    const instance = new AnimationUtils({ useLoading: false });
    instance.triggerAnimations();
    const [trigger] = ScrollTrigger.getAll();
    trigger.animation.progress(0.5);
    expect(document.querySelectorAll('canvas').length).toBe(0);
    trigger.animation.progress(1);
    expect(getComputedStyle(document.querySelector('.au-wipe-item')).opacity).toBe('1');
    instance.destroy();
  });
});
