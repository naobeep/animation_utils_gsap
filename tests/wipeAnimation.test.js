import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BUILTIN_KINDS } from '../src/scripts/modules/animations/wipe/particleKinds';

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

describe('パーティクルのワイプ', () => {
  const particleClassLists = [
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
          rotate() {},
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

    // 魚群もほかのパーティクルと同じく duration (0.6 秒) の 3 倍の時間で泳ぎ抜ける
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
  /** 1 粒だけ飛ばして、進み具合ごとの粒の変換 [a, b, c, d, e, f] を集める */
  const trackParticle = async (utility, particles) => {
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
      width: 300,
      height: 300,
    });
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    document.body.innerHTML = `<div class="wipe au-${utility}1"><img src="x.jpg"></div>`;
    const AnimationUtils = await loadAnimationUtils();
    const instance = new AnimationUtils({ useLoading: false, particles });
    instance.triggerAnimations();
    const [{ animation }] = ScrollTrigger.getAll();
    const track = [];
    for (let i = 25; i < 70; i++) {
      animation.progress(i / 100);
      track.push(calls.transforms.at(-1));
    }
    instance.destroy();
    // 最後の setTransform が画面を消すための初期化なら、粒は描かれていない
    return track.filter(([a, b, c, d, e, f]) => !(a === 1 && d === 1 && !b && !c && !e && !f));
  };

  it('どんぐりは、進んだ距離のぶんだけ回りながら転がる', async () => {
    const track = await trackParticle('donguri');
    expect(track.length).toBeGreaterThan(30);
    const { size, viewBox } = BUILTIN_KINDS.donguri;
    // 粒の倍率は乱数 0.5 で 0.9。viewBox の幅が枠の短い辺 × size になる
    const unit = ((300 * size) / viewBox[0]) * 0.9;
    const radius = ((viewBox[0] + viewBox[1]) / 4) * unit;
    for (let i = 1; i < track.length; i++) {
      const [a0, b0, , , x0] = track[i - 1];
      const [a1, b1, , , x1] = track[i];
      expect(x1).toBeGreaterThan(x0); // 右へ進む
      const turned = Math.atan2(b1, a1) - Math.atan2(b0, a0);
      const expected = (x1 - x0) / radius;
      // 右へ進むときは時計回り (正の向き)
      expect(Math.cos(turned - expected)).toBeCloseTo(1);
    }
  });

  it.each(['donguri', 'temari', 'kaeru'])('%s は、左へ進むときは回る向きも逆になる', async name => {
    const right = await trackParticle(name);
    const left = await trackParticle(name, { [name]: { direction: 'left' } });
    expect(left.length).toBeGreaterThan(30);
    left.forEach(([a, b, c, d, x, y], i) => {
      const [ra, rb, rc, rd, rx, ry] = right[i];
      // 画面全体を左右反転したのと同じ
      [[a, -ra], [b, rb], [c, -rc], [d, rd], [x, 300 - rx], [y, ry]].forEach(
        ([actual, expected]) => expect(actual).toBeCloseTo(expected)
      );
    });
  });

  it('手まりは、跳ねるたびに地面でつぶれる', async () => {
    const track = await trackParticle('temari');
    const { size, viewBox } = BUILTIN_KINDS.temari;
    const unit = ((300 * size) / viewBox[0]) * 0.9;
    // 縦の伸び縮み (変換の 2 行目の長さ)。1 なら丸いまま
    const heights = track.map(([, b, , d]) => Math.hypot(b, d) / unit);
    const ys = track.map(t => t[5]);
    const lowest = ys.indexOf(Math.max(...ys));
    const highest = ys.indexOf(Math.min(...ys));
    expect(ys[lowest] - ys[highest]).toBeGreaterThan(60); // 高く跳ねる
    expect(heights[lowest]).toBeLessThan(0.95);
    expect(heights[highest]).toBeCloseTo(1);
    // 上がって下りてを繰り返す
    const peaks = ys.filter((y, i) => i > 0 && i < ys.length - 1 && y < ys[i - 1] && y < ys[i + 1]);
    expect(peaks.length).toBeGreaterThanOrEqual(2);

    // 進む向き (時計回り) に、転がるときの半分だけ回る
    const radius = (viewBox[0] / 2) * unit;
    // つぶれの伸び縮みを除いた向き
    const angles = track.map(([a, b], i) => Math.atan2(b / heights[i], a * heights[i]));
    for (let i = 1; i < track.length; i++) {
      const expected = (track[i][4] - track[i - 1][4]) / radius / 2;
      expect(Math.cos(angles[i] - angles[i - 1] - expected)).toBeCloseTo(1);
    }
  });

  it('カエルは、頭を上にしたまま、着地で止まってから跳ねる', async () => {
    const track = await trackParticle('kaeru');
    expect(track.length).toBeGreaterThan(30);
    const ys = track.map(t => t[5]);
    const ground = Math.max(...ys);
    const steps = track.slice(1).map((t, i) => ({ dx: t[4] - track[i][4], y: t[5] }));
    for (const [a, b, , d] of track) {
      expect(a).toBeGreaterThan(0); // 右を向いたまま
      expect(d).toBeGreaterThan(0); // 逆さまにならない
      expect(Math.abs(Math.atan2(b, a))).toBeLessThan(0.35); // 傾きは少しだけ
    }
    steps.forEach(({ dx }) => expect(dx).toBeGreaterThanOrEqual(-1e-6)); // 戻らない
    // 地面でためている間は、横にも進まない
    const resting = steps.filter(({ dx }) => dx < 1e-6);
    expect(resting.length).toBeGreaterThan(2);
    resting.forEach(({ y }) => expect(ground - y).toBeLessThan(10));
    expect(ground - Math.min(...ys)).toBeGreaterThan(45); // 跳ねる
  });

  it.each(['bara', 'yuri', 'himawari', 'yuki'])('%s は、形と色ごとに 1 度だけ画像に描いておく', async name => {
    const sprites = vi.spyOn(document, 'createElement');
    await trackParticle(name);
    const { colors, extras = [] } = BUILTIN_KINDS[name];
    const designs = colors.length + extras.reduce((sum, { colors: c }) => sum + c.length, 0);
    // 画面の canvas 1 枚 + 形と色の組み合わせ
    expect(sprites.mock.calls.filter(([tag]) => tag === 'canvas')).toHaveLength(designs + 1);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('タイムライン (所要時間は duration の 3 倍)', async () => {
    expect(await run({}, particleClassLists)).toMatchSnapshot();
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
