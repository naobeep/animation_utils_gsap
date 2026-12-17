/**
 * 吹雪のワイプ (桜吹雪・銀杏吹雪・千鳥吹雪・魚群)
 *
 * グラデーションのカバーの代わりに、カバーの中で花びら・葉・千鳥・魚を吹き抜けさせる。
 * - カバーに canvas を 1 枚置き、毎フレームまとめて描く。1 枚ずつ要素にして動かすより
 *   メインスレッドの負荷が大幅に小さい (要素ごとのスタイル再計算が起きないため)
 * - canvas は再生中だけ作り、再生していないときは取り除く
 * - 中身の切り替えは、canvas の後ろに敷いた薄い幕 (veil) の不透明度で隠す
 *
 * 全体の動きは 1 本のトゥイーン (進み具合 0〜1) で回し、各粒の位置は
 * その進み具合から計算する。replay で巻き戻しても同じ動きになる。
 */

/**
 * duration に対する倍率の既定値。既定の 0.6 秒では吹雪に見えないため長くする
 * (種類ごとの timeScale で変えられる)
 */
export const FUBUKI_TIME_SCALE = 3;

/** 粒の数の上限 (重くなりすぎないように) */
export const MAX_PARTICLES = 400;

/**
 * 枠の縦横比に合わせた粒の数
 * 粒の大きさは短い辺に合わせて決まるので、細長い枠ほど粒が覆う割合が下がり、隙間が目立つ。
 * 長い辺 ÷ 短い辺を掛けて、正方形の枠と同じ密度にする (上限は MAX_PARTICLES)
 * @param {number} count 指定された粒の数 (正方形の枠のときの数)
 * @param {number} width
 * @param {number} height
 * @returns {number}
 */
export const particleCountFor = (count, width, height) => {
  const short = Math.min(width, height);
  if (short <= 0) return count;
  const ratio = Math.max(width, height) / short;
  return Math.min(Math.round(count * ratio), MAX_PARTICLES);
};

/** 粒ごとの大きさの倍率の範囲 */
const MIN_SCALE = 0.6;
const MAX_SCALE = 1.2;

/**
 * 動きの種類
 * - flutter: ひらひら裏返りながら回って落ちる (花びら・葉)
 * - flap: 羽ばたきながら横に飛ぶ (鳥)
 * - swim: 傾かずに一直線に横へ泳ぐ (魚)
 */

/** クマノミの形 (右向き、viewBox 32×18) */
const CLOWNFISH = {
  body: 'M8 9C10 4 16 2.5 22 3C27 3.5 30 6.5 31 9C30 11.5 27 14.5 22 15C16 15.5 10 14 8 9Z',
  // 尾びれ・背びれ・腹びれ
  fins: 'M9.5 9C6 5 3 3 1.5 4C0.5 7 0.5 11 1.5 14C3 15 6 13 9.5 9ZM13 4C15 0.5 21 0 24 3.2ZM15 14.5C16 17.5 19.5 17.8 21 15Z',
  // 体の丸みに沿って曲がった 3 本の白い帯 (体の形で切り抜いて描く)
  bands:
    'M21.3 0C23.8 5 23.8 13 21.3 18H24.6C27.1 13 27.1 5 24.6 0ZM15.3 0C16.8 5 16.8 13 15.3 18H18.4C19.9 13 19.9 5 18.4 0ZM9.2 0C10 5 10 13 9.2 18H11C11.8 13 11.8 5 11 0Z',
  eye: 'M29.4 7.5A1.1 1.1 0 1 1 27.2 7.5A1.1 1.1 0 1 1 29.4 7.5Z',
};

/**
 * 種類ごとの定義
 * viewBox: 形の大きさ (粒の中心を viewBox の中心とする)
 * path / colors: 1 色の形と、粒ごとの色 (順に割り当てる)
 * layers: 複数の色で描く形 (下から順に重ねる。path / colors の代わりに使う)
 *   fill: 塗りの色、stroke: 縁取りするか、clip: この形で切り抜いて描く
 * outline: layers の縁取りの色
 * direction: 進む向き ('right' または 'left'。形は右向きに描いておく)
 * veil: 中身の切り替えを隠す幕の色
 * count: 粒の数の既定値
 * size: 粒の大きさ (カバーの短い辺に対する割合)
 * timeScale: 所要時間の duration に対する倍率 (省略時は FUBUKI_TIME_SCALE)
 * motion: 動きの値の範囲 [最小, 最大]
 */
const KINDS = {
  // 先端に切れ込みのある桜の花びら
  sakura: {
    path: 'M10 24C4 18 0 12 2 5C3 2 6 0 8 2L10 4L12 2C14 0 17 2 18 5C20 12 16 18 10 24Z',
    viewBox: [20, 24],
    colors: ['#f9c9d4', '#f5b2c2', '#fbdbe3', '#f2a0b5'],
    veil: '#fbe6ec',
    count: 120,
    size: 0.1575,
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
    count: 90,
    size: 0.2025,
    motion: {
      style: 'flutter',
      drop: [0.25, 0.6],
      swayAmp: [0.03, 0.1],
      swayFreq: [1, 3],
      spin: [-1, 1],
      flipFreq: [1, 4],
    },
  },
  // 右を向いて飛ぶ白い千鳥 (丸い胴に、後ろへ流れる 2 枚の翼)。幕は空の水色
  chidori: {
    path: 'M2 13C5 16 12 18 17 15C19 14 21 12 22 10L24 9.5L22 9C21 7 19 6 17 7C15 4 12 1 8 1C10 3 11 5 11 7C8 4 5 3 2 3C4 5 6 7 7 9C5 10 3 11 2 13Z',
    viewBox: [24, 19],
    colors: ['#ffffff', '#f3f8fc', '#e6f0f8'],
    veil: '#93cdef',
    count: 60,
    size: 0.2475,
    motion: {
      style: 'flap',
      drop: [-0.15, 0.1],
      swayAmp: [0.02, 0.05],
      swayFreq: [1, 2.5],
      flapFreq: [6, 10],
    },
  },
  // 右から左へ泳ぐクマノミの群れ
  gyogun: {
    layers: [
      { path: CLOWNFISH.fins, fill: '#f47a20', stroke: true },
      { path: CLOWNFISH.body, fill: '#f47a20' },
      { path: CLOWNFISH.bands, fill: '#ffffff', stroke: true, clip: CLOWNFISH.body },
      { path: CLOWNFISH.body, stroke: true },
      { path: CLOWNFISH.eye, fill: '#1a1a1a' },
    ],
    outline: '#1a1a1a',
    viewBox: [32, 18],
    direction: 'left',
    veil: '#dcf0f6',
    count: 120,
    size: 0.3,
    // 上下には動かず、一直線に横へ泳ぐ
    motion: {
      style: 'swim',
      drop: [0, 0],
      swayAmp: [0, 0],
      swayFreq: [0, 0],
    },
  },
};

/** 吹雪の種類か */
export const isFubukiType = type => Object.hasOwn(KINDS, type);

/**
 * wipeParams の WIPE_TYPES に加える定義 (sakura / icho / chidori / gyogun、末尾の数値は粒の数)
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
    scale: random(MIN_SCALE, MAX_SCALE),
  };
};

/**
 * 複数の色の形を重ねて描く (変換は設定済み)
 * @param {CanvasRenderingContext2D} ctx
 * @param {Object[]} layers
 * @param {string} outline 縁取りの色
 */
const drawLayers = (ctx, layers, outline) => {
  ctx.strokeStyle = outline;
  ctx.lineWidth = 0.6;
  ctx.lineJoin = 'round';
  for (const layer of layers) {
    const path = new Path2D(layer.path);
    if (layer.clip) {
      ctx.save();
      ctx.clip(new Path2D(layer.clip));
    }
    if (layer.fill) {
      ctx.fillStyle = layer.fill;
      ctx.fill(path);
    }
    if (layer.stroke) ctx.stroke(path);
    if (layer.clip) ctx.restore();
  }
};

/**
 * 複数の色で描く形を、あらかじめ 1 枚の画像 (canvas) に描いておく。
 * 毎フレーム形を重ねて描くより、画像を貼るほうが大幅に軽い
 * @param {Object} kind
 * @param {number} scale viewBox の 1 に対する画素数 (いちばん大きく描くときに合わせる)
 * @returns {HTMLCanvasElement}
 */
const createSprite = (kind, scale) => {
  const [vbWidth, vbHeight] = kind.viewBox;
  const sprite = document.createElement('canvas');
  sprite.width = Math.ceil(vbWidth * scale);
  sprite.height = Math.ceil(vbHeight * scale);
  const ctx = sprite.getContext('2d');
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  drawLayers(ctx, kind.layers, kind.outline);
  return sprite;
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
  // viewBox を粒の大きさに合わせる倍率
  const unit = Math.max(10, Math.min(width, height) * kind.size) / vbWidth;
  const total = particleCountFor(count, width, height);
  return {
    canvas,
    ctx,
    path: kind.path && new Path2D(kind.path),
    sprite: kind.layers && createSprite(kind, unit * MAX_SCALE * dpr),
    mirror: kind.direction === 'left',
    vbWidth,
    vbHeight,
    unit,
    style: kind.motion.style,
    particles: Array.from({ length: total }, (_, i) => ({
      color: kind.colors?.[i % kind.colors.length],
      motion: createParticleMotion(kind.motion, i / total, 1 / total),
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
  if (style === 'swim') {
    // 傾けずに、まっすぐ横へ進む
    return { rotate: 0, scaleX: 1, scaleY: 1 };
  }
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
  const { ctx, path, sprite, mirror, vbWidth, vbHeight, unit } = state;
  const { style, width, height, dpr } = state;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  for (const { color, motion: m } of state.particles) {
    const t = (progress - m.start) / m.life;
    if (t <= 0 || t >= 1) continue;
    const ratioX = m.fromX + (m.toX - m.fromX) * t;
    // 左へ進む種類は、左右を反転した位置に、左向きにして描く
    const x = (mirror ? 1 - ratioX : ratioX) * width;
    const y =
      (m.fromY +
        m.drop * t +
        Math.sin(t * Math.PI * 2 * m.swayFreq + m.phase) * m.swayAmp) *
      height;
    const { rotate, scaleY, ...rest } = pose(style, m, t);
    const scaleX = mirror ? -rest.scaleX : rest.scaleX;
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
    if (sprite) {
      ctx.drawImage(sprite, 0, 0, vbWidth, vbHeight);
    } else {
      ctx.fillStyle = color;
      ctx.fill(path);
    }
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
  const total = params.duration * (kind.timeScale ?? FUBUKI_TIME_SCALE);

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
