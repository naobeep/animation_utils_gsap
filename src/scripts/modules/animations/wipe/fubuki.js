/**
 * 吹雪のワイプ (桜吹雪・銀杏吹雪・紅葉吹雪・千鳥吹雪・魚群と、設定 blizzards で登録したもの)
 *
 * グラデーションのカバーの代わりに、カバーの中で花びら・葉・千鳥・魚などを吹き抜けさせる。
 * - カバーに canvas を 1 枚置き、毎フレームまとめて描く。1 枚ずつ要素にして動かすより
 *   メインスレッドの負荷が大幅に小さい (要素ごとのスタイル再計算が起きないため)
 * - canvas は再生中だけ作り、再生していないときは取り除く
 * - 中身の切り替えは、canvas の後ろに敷いた薄い幕 (veil) の不透明度で隠す
 *
 * 全体の動きは 1 本のトゥイーン (進み具合 0〜1) で回し、各粒の位置は
 * その進み具合から計算する。replay で巻き戻しても同じ動きになる。
 */
import {
  IMAGE_VIEWBOX,
  MAX_PARTICLES,
  blizzardKinds,
} from './fubukiKinds';

export { MAX_PARTICLES } from './fubukiKinds';

/**
 * duration に対する倍率の既定値。既定の 0.6 秒では吹雪に見えないため長くする
 * (種類ごとの timeScale で変えられる)
 */
export const FUBUKI_TIME_SCALE = 3;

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
 * 吹雪の種類か
 * @param {string} type
 * @param {Object} [settings] 設定 (blizzards で登録した種類も含める)
 */
export const isFubukiType = (type, settings) =>
  Object.hasOwn(blizzardKinds(settings), type);

/**
 * wipeParams の WIPE_TYPES に加える定義 (種類の名前、末尾の数値は粒の数)
 * @param {Object} [settings]
 * @returns {Array<{ pattern: RegExp, defaultCount: () => number, create: (count: number) => Object }>}
 */
export const fubukiWipeTypes = settings =>
  Object.entries(blizzardKinds(settings)).map(([type, kind]) => ({
    pattern: new RegExp(`^${type}(\\d+)?$`),
    defaultCount: () => kind.count,
    create: count => ({ type, particles: Math.min(count, MAX_PARTICLES) }),
  }));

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
 * viewBox の大きさの絵を、あらかじめ 1 枚の画像 (canvas) に描いておく。
 * 毎フレーム形を重ねたり SVG を描いたりするより、画像を貼るほうが大幅に軽い
 * @param {number} vbWidth
 * @param {number} vbHeight
 * @param {number} scale viewBox の 1 に対する画素数 (いちばん大きく描くときに合わせる)
 * @param {(ctx: CanvasRenderingContext2D) => void} draw viewBox の座標で描く
 * @returns {HTMLCanvasElement|null} 描けなければ null
 */
const createSprite = (vbWidth, vbHeight, scale, draw) => {
  const sprite = document.createElement('canvas');
  sprite.width = Math.max(1, Math.ceil(vbWidth * scale));
  sprite.height = Math.max(1, Math.ceil(vbHeight * scale));
  const ctx = sprite.getContext('2d');
  if (!ctx) return null;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  try {
    draw(ctx);
  } catch {
    // 壊れた画像などは描かない
    return null;
  }
  return sprite;
};

/**
 * 画像の縦横比に合わせた viewBox (長い辺を IMAGE_VIEWBOX にする)
 * 大きさの分からない画像 (width / height の無い SVG など) は正方形にする
 * @param {HTMLImageElement} image
 * @returns {[number, number]}
 */
const imageViewBox = ({ naturalWidth: w, naturalHeight: h }) => {
  if (!(w > 0 && h > 0)) return [IMAGE_VIEWBOX, IMAGE_VIEWBOX];
  const ratio = IMAGE_VIEWBOX / Math.max(w, h);
  return [w * ratio, h * ratio];
};

/**
 * 粒の見た目の一覧を作る。粒には順に割り当てる
 * - sprite: 貼る画像、path / color: 1 色で塗る形
 * - vbWidth / vbHeight: 形の大きさ
 * @param {Object} kind
 * @param {number} spriteScale 画像にする場合の、viewBox の 1 に対する画素数
 * @returns {Object[]} 描けるものが無ければ空
 */
const createShapes = (kind, spriteScale) => {
  if (kind.images) {
    // 読み込みが終わっていない・失敗した画像は使わない
    return kind.images
      .filter(entry => entry.loaded)
      .map(({ image }) => {
        const [vbWidth, vbHeight] = imageViewBox(image);
        const sprite = createSprite(vbWidth, vbHeight, spriteScale, ctx =>
          ctx.drawImage(image, 0, 0, vbWidth, vbHeight)
        );
        return sprite && { sprite, vbWidth, vbHeight };
      })
      .filter(Boolean);
  }
  const [vbWidth, vbHeight] = kind.viewBox;
  if (kind.layers) {
    const sprite = createSprite(vbWidth, vbHeight, spriteScale, ctx =>
      drawLayers(ctx, kind.layers, kind.outline)
    );
    return sprite ? [{ sprite, vbWidth, vbHeight }] : [];
  }
  const path = new Path2D(kind.path);
  return kind.colors.map(color => ({ path, color, vbWidth, vbHeight }));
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

  // viewBox を粒の大きさに合わせる倍率 (画像は長い辺、組み込みの形は幅が size になる)
  const baseWidth = kind.images ? IMAGE_VIEWBOX : kind.viewBox[0];
  const unit = Math.max(10, Math.min(width, height) * kind.size) / baseWidth;
  const shapes = createShapes(kind, unit * MAX_SCALE * dpr);
  const total = shapes.length ? particleCountFor(count, width, height) : 0;
  return {
    canvas,
    ctx,
    mirror: kind.direction === 'left',
    unit,
    style: kind.motion.style,
    particles: Array.from({ length: total }, (_, i) => ({
      shape: shapes[i % shapes.length],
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
  const { ctx, mirror, unit, style, width, height, dpr } = state;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  for (const { shape, motion: m } of state.particles) {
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
    const { sprite, path, color, vbWidth, vbHeight } = shape;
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
  const kind = blizzardKinds(settings)[params.type];
  const total = params.duration * (kind.timeScale ?? FUBUKI_TIME_SCALE);

  // 中身の切り替えを隠す幕
  const veil = document.createElement('span');
  veil.style.cssText = `position:absolute;inset:0;opacity:0;will-change:opacity`;
  veil.style.background = kind.veil ?? settings.coverColor;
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
