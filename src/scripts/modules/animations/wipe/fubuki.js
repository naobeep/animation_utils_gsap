/**
 * 吹雪のワイプ (桜吹雪・銀杏吹雪・千鳥吹雪)
 *
 * グラデーションのカバーの代わりに、カバーの中で花びら・葉・千鳥を吹き抜けさせる。
 * - カバーに canvas を 1 枚置き、毎フレームまとめて描く。1 枚ずつ要素にして動かすより
 *   メインスレッドの負荷が大幅に小さい (要素ごとのスタイル再計算が起きないため)
 * - canvas は再生中だけ作り、再生していないときは取り除く
 * - 中身の切り替えは、canvas の後ろに敷いた薄い幕 (veil) の不透明度で隠す
 *
 * 全体の動きは 1 本のトゥイーン (進み具合 0〜1) で回し、各粒の位置は
 * その進み具合から計算する。replay で巻き戻しても同じ動きになる。
 */

/** duration に対する倍率。既定の 0.6 秒では吹雪に見えないため長くする */
export const FUBUKI_TIME_SCALE = 3;

/** 粒の数の上限 (重くなりすぎないように) */
export const MAX_PARTICLES = 200;

/**
 * 動きの種類
 * - flutter: ひらひら裏返りながら回って落ちる (花びら・葉)
 * - flap: 羽ばたきながら横に飛ぶ (鳥)
 */

/**
 * 種類ごとの定義
 * path / viewBox: 形 (粒の中心を viewBox の中心とする)
 * colors: 粒の色 (順に割り当てる)
 * veil: 中身の切り替えを隠す幕の色
 * count: 粒の数の既定値
 * size: 粒の大きさ (カバーの短い辺に対する割合)
 * motion: 動きの値の範囲 [最小, 最大]
 */
const KINDS = {
  // 先端に切れ込みのある桜の花びら
  sakura: {
    path: 'M10 24C4 18 0 12 2 5C3 2 6 0 8 2L10 4L12 2C14 0 17 2 18 5C20 12 16 18 10 24Z',
    viewBox: [20, 24],
    colors: ['#f9c9d4', '#f5b2c2', '#fbdbe3', '#f2a0b5'],
    veil: '#fbe6ec',
    count: 40,
    size: 0.07,
    motion: {
      style: 'flutter',
      drop: [0.1, 0.45],
      swayAmp: [0.02, 0.08],
      swayFreq: [2, 5],
      spin: [-1.5, 1.5],
      flipFreq: [2, 6],
    },
  },
  // 扇形で上端に切れ込みのある銀杏の葉 (葉柄つき)
  icho: {
    path: 'M11.3 24L11.3 17C7 15 2 11 1 5C5 2 9 1 11.4 3L12 6L12.6 3C15 1 19 2 23 5C22 11 17 15 12.7 17L12.7 24Z',
    viewBox: [24, 24],
    colors: ['#f6c945', '#f2b51e', '#f9d867', '#e9a90f'],
    veil: '#fbf1cf',
    count: 30,
    size: 0.09,
    motion: {
      style: 'flutter',
      drop: [0.25, 0.6],
      swayAmp: [0.03, 0.1],
      swayFreq: [1, 3],
      spin: [-1, 1],
      flipFreq: [1, 4],
    },
  },
  // 右を向いて飛ぶ千鳥 (丸い胴に、後ろへ流れる 2 枚の翼)
  chidori: {
    path: 'M2 13C5 16 12 18 17 15C19 14 21 12 22 10L24 9.5L22 9C21 7 19 6 17 7C15 4 12 1 8 1C10 3 11 5 11 7C8 4 5 3 2 3C4 5 6 7 7 9C5 10 3 11 2 13Z',
    viewBox: [24, 19],
    colors: ['#2b3f6b', '#3a5288', '#1f2f52'],
    veil: '#e6ebf3',
    count: 20,
    size: 0.11,
    motion: {
      style: 'flap',
      drop: [-0.15, 0.1],
      swayAmp: [0.02, 0.05],
      swayFreq: [1, 2.5],
      flapFreq: [6, 10],
    },
  },
};

/** 吹雪の種類か */
export const isFubukiType = type => Object.hasOwn(KINDS, type);

/**
 * wipeParams の WIPE_TYPES に加える定義 (sakura / icho / chidori、末尾の数値は粒の数)
 */
export const FUBUKI_WIPE_TYPES = Object.entries(KINDS).map(
  ([type, kind]) => ({
    pattern: new RegExp(`^${type}(\\d+)?$`),
    defaultCount: () => kind.count,
    create: count => ({ type, particles: Math.min(count, MAX_PARTICLES) }),
  })
);

/** min 以上 max 未満の乱数 */
const random = (min, max) => min + Math.random() * (max - min);

/** [最小, 最大] の範囲から乱数 */
const pick = ([min, max]) => random(min, max);

/**
 * 粒 1 つぶんの動きの値を決める (位置は幅・高さに対する割合)
 * @param {Object} motion 種類ごとの動きの値の範囲
 * @param {number} lane 出発する高さの帯 (0〜1)。粒が上下に偏らないよう均等に割り振る
 * @param {number} laneWidth 帯の幅
 * @returns {Object}
 */
const createParticleMotion = (motion, lane, laneWidth) => {
  const drop = pick(motion.drop); // 横切る間に落ちる量
  return {
    // 全体の 0〜45% の間に順に飛び立ち、それぞれ全体の 45〜55% の時間で横切る
    start: random(0, 0.45),
    life: random(0.45, 0.55),
    fromX: random(-0.35, -0.05),
    // 落ちる量の半分だけ上にずらし、横切る間に上下全体へ行き渡るようにする
    fromY: -0.05 - drop / 2 + (lane + random(0, laneWidth)) * 1.1,
    toX: random(1.05, 1.4),
    drop,
    swayAmp: pick(motion.swayAmp), // 上下の揺れ幅
    swayFreq: pick(motion.swayFreq), // 揺れる回数
    phase: random(0, Math.PI * 2),
    spin: motion.spin ? pick(motion.spin) : 0, // 横切る間に回る回数
    flipFreq: motion.flipFreq ? pick(motion.flipFreq) : 0, // 裏返る回数
    flapFreq: motion.flapFreq ? pick(motion.flapFreq) : 0, // 羽ばたく回数
    scale: random(0.6, 1.2),
  };
};

/**
 * カバーに canvas を作り、粒の動きを決める
 * @param {HTMLElement} cover
 * @param {Object} kind
 * @param {number} count
 * @returns {Object|null} 描けない環境では null
 */
const spawn = (cover, kind, count) => {
  if (typeof Path2D === 'undefined') return null;
  const { width, height } = cover.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.cssText = `position:absolute;inset:0;width:${width}px;height:${height}px;pointer-events:none`;
  cover.append(canvas);

  const [vbWidth, vbHeight] = kind.viewBox;
  return {
    canvas,
    ctx,
    path: new Path2D(kind.path),
    vbWidth,
    vbHeight,
    // viewBox を粒の大きさに合わせる倍率
    unit: Math.max(10, Math.min(width, height) * kind.size) / vbWidth,
    style: kind.motion.style,
    particles: Array.from({ length: count }, (_, i) => ({
      color: kind.colors[i % kind.colors.length],
      motion: createParticleMotion(kind.motion, i / count, 1 / count),
    })),
    width,
    height,
    dpr,
  };
};

/**
 * 粒の回転と縦横の伸び縮みを求める
 * @returns {{ rotate: number, scaleX: number, scaleY: number }}
 */
const pose = (style, m, t) => {
  const wave = freq => Math.sin(t * Math.PI * 2 * freq + m.phase);
  if (style === 'flap') {
    // 羽ばたきを縦の伸び縮みで表し、上下の揺れに合わせて少し傾ける
    return {
      rotate: wave(m.swayFreq) * 0.15,
      scaleX: 1,
      scaleY: 0.6 + 0.4 * Math.abs(wave(m.flapFreq)),
    };
  }
  // 裏返る動きを横の縮みで表す
  return {
    rotate: m.spin * Math.PI * 2 * t,
    scaleX: Math.cos(wave(m.flipFreq) * 1.3),
    scaleY: 1,
  };
};

/**
 * 進み具合 progress (0〜1) のときの粒を描く
 */
const render = (state, progress) => {
  const { ctx, path, vbWidth, vbHeight, unit, style, width, height, dpr } =
    state;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  for (const { color, motion: m } of state.particles) {
    const t = (progress - m.start) / m.life;
    if (t <= 0 || t >= 1) continue;
    const x = (m.fromX + (m.toX - m.fromX) * t) * width;
    const y =
      (m.fromY +
        m.drop * t +
        Math.sin(t * Math.PI * 2 * m.swayFreq + m.phase) * m.swayAmp) *
      height;
    const { rotate, scaleX, scaleY } = pose(style, m, t);
    const s = dpr * unit * m.scale;
    const cos = Math.cos(rotate);
    const sin = Math.sin(rotate);
    ctx.setTransform(
      s * scaleX * cos,
      s * scaleX * sin,
      -s * scaleY * sin,
      s * scaleY * cos,
      dpr * x,
      dpr * y
    );
    ctx.translate(-vbWidth / 2, -vbHeight / 2);
    ctx.fillStyle = color;
    ctx.fill(path);
  }
};

/**
 * 吹雪のワイプのタイムラインを組む
 * @param {gsap.core.Timeline} timeline
 * @param {{ item: HTMLElement, cover: HTMLElement }} elements
 * @param {Object} params parseWipeParams の結果 (type, particles, duration)
 * @param {Object} settings 設定
 */
export const addFubukiSequence = (
  timeline,
  { item, cover },
  params,
  settings
) => {
  const kind = KINDS[params.type];
  const total = params.duration * FUBUKI_TIME_SCALE;

  // 中身の切り替えを隠す幕
  const veil = document.createElement('span');
  veil.style.cssText = `position:absolute;inset:0;background:${kind.veil};opacity:0;will-change:opacity`;
  cover.append(veil);

  /** 再生中の canvas と粒 (再生していないときは null) */
  let current = null;
  const clear = () => {
    current?.canvas.remove();
    current = null;
  };
  const state = { progress: 0 };

  timeline.to(item, { scale: settings.initialScale, duration: 0 }, 0);

  // 粒が吹き抜ける
  timeline.to(
    state,
    {
      progress: 1,
      duration: total,
      ease: 'none',
      onUpdate: () => {
        const { progress } = state;
        if (progress <= 0 || progress >= 1) {
          clear();
          return;
        }
        current ??= spawn(cover, kind, params.particles);
        if (current) render(current, progress);
      },
    },
    0
  );

  // 粒が増えるにつれて幕が濃くなり、中身を隠す
  timeline.to(
    veil,
    { opacity: 1, duration: total * 0.3, ease: 'power1.in' },
    total * 0.12
  );
  // 隠れている間に中身を出す
  timeline.to(item, { opacity: 1, duration: 0 }, total * 0.42);
  // 幕が晴れるのと同時に、中身を等倍に戻す
  timeline.to(
    veil,
    { opacity: 0, duration: total * 0.3, ease: 'power1.out' },
    total * 0.45
  );
  timeline.to(
    item,
    { scale: 1, duration: total * 0.3, ease: 'power1.out' },
    '<'
  );

  timeline.to(cover, { display: 'none', duration: 0 }, total);
};
