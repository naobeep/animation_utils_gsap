/**
 * パーティクルのワイプ (桜吹雪・紅葉吹雪・魚群など組み込みのものと、設定 particles で登録したもの)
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
  PARTICLE_COLOR,
  loadKindImages,
  particleKinds,
  seasonKind,
} from './particleKinds';

export { MAX_PARTICLES } from './particleKinds';

/**
 * duration に対する倍率の既定値。既定の 0.6 秒では短く、粒の動きが見えないため長くする
 * (種類ごとの timeScale で変えられる)
 */
export const PARTICLE_TIME_SCALE = 3;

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
 * パーティクルの種類か
 * @param {string} type
 * @param {Object} [settings] 設定 (particles で登録した種類も含める)
 */
export const isParticleType = (type, settings) =>
  Object.hasOwn(particleKinds(settings), type);

/**
 * wipeParams の WIPE_TYPES に加える定義 (種類の名前、末尾の数値は粒の数)
 * season は、今の季節の種類に読み替える
 * @param {Object} [settings]
 * @returns {Array<{ pattern: RegExp, defaultCount: () => number, create: (count: number) => Object }>}
 */
export const particleWipeTypes = settings => {
  const kinds = particleKinds(settings);
  const wipeType = (name, type) => ({
    pattern: new RegExp(`^${name}(\\d+)?$`),
    defaultCount: () => kinds[type].count,
    create: count => ({ type, particles: Math.min(count, MAX_PARTICLES) }),
  });
  return [
    ...Object.keys(kinds).map(type => wipeType(type, type)),
    wipeType('season', seasonKind()),
  ];
};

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
    hopHeight: motion.hopHeight ? pick(motion.hopHeight) : 0, // 跳ね上がる高さ
    hopFreq: motion.hopFreq ? pick(motion.hopFreq) : 0, // 跳ねる回数
    scale: random(MIN_SCALE, MAX_SCALE),
  };
};

/**
 * 複数の色の形を重ねて描く (変換は設定済み)
 * @param {CanvasRenderingContext2D} ctx
 * @param {{ layers: Object[], outline?: string, viewBox: [number, number] }} design
 * @param {string} [color] 粒の色 (fill / stroke が PARTICLE_COLOR のところに使う)
 */
const drawLayers = (ctx, { layers, outline, viewBox }, color) => {
  const toColor = value => (value === PARTICLE_COLOR ? color : value);
  const [centerX, centerY] = viewBox.map(length => length / 2);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  for (const layer of layers) {
    const repeat = layer.repeat ?? 1;
    ctx.strokeStyle = layer.stroke === true ? outline : toColor(layer.stroke);
    ctx.lineWidth = layer.width ?? 0.6;
    const path = new Path2D(layer.path);
    if (layer.clip) {
      ctx.save();
      ctx.clip(new Path2D(layer.clip));
    }
    if (layer.fill) ctx.fillStyle = toColor(layer.fill);
    for (let i = 0; i < repeat; i++) {
      if (layer.fill) ctx.fill(path);
      if (layer.stroke) ctx.stroke(path);
      if (repeat > 1) {
        // 中心のまわりに回して次を描く (1 周して元の向きに戻る)
        ctx.translate(centerX, centerY);
        ctx.rotate((Math.PI * 2) / repeat);
        ctx.translate(-centerX, -centerY);
      }
    }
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
  if (kind.layers) {
    // 形 × 色ごとに 1 枚ずつ描いておく
    return [kind, ...(kind.extras ?? [])].flatMap(design => {
      const [vbWidth, vbHeight] = design.viewBox;
      return (design.colors ?? [undefined]).flatMap(color => {
        const sprite = createSprite(vbWidth, vbHeight, spriteScale, ctx =>
          drawLayers(ctx, design, color)
        );
        return sprite ? [{ sprite, vbWidth, vbHeight }] : [];
      });
    });
  }
  const [vbWidth, vbHeight] = kind.viewBox;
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
 * 転がる粒の姿勢。滑って見えないよう、進んだ距離 ÷ 半径だけ回す。
 * 細長い形は、立ったときに中心が高くなるぶん持ち上げて、地面に沿わせる
 * @param {Object} m 粒の動きの値
 * @param {number} distance 進んだ距離 (px)
 * @param {number} halfWidth 粒の幅の半分 (px)
 * @param {number} halfHeight 粒の高さの半分 (px)
 * @returns {{ rotate: number, scaleX: number, scaleY: number, lift: number }}
 */
const rollPose = (m, distance, halfWidth, halfHeight) => {
  const rotate = m.phase + (distance * 2) / (halfWidth + halfHeight);
  const extent = Math.hypot(
    halfWidth * Math.sin(rotate),
    halfHeight * Math.cos(rotate)
  );
  return {
    rotate,
    scaleX: 1,
    scaleY: 1,
    lift: extent - Math.min(halfWidth, halfHeight),
  };
};

/** 弾む粒がつぶれ始める高さ (跳ね上がる高さに対する割合) と、いちばんつぶれたときの縮み */
const SQUASH_RANGE = 0.2;
const SQUASH = 0.18;

/** 弾む粒の回る量 (滑らずに転がるときに対する割合)。同じだけ回すと速すぎて模様が見えない */
const BOUNCE_TURN = 0.5;

/**
 * 弾む粒の姿勢。進む向きに回りながら 1 回ごとに放物線を描き、
 * 地面の近くでは縦につぶれて横に広がる
 * (つぶれは地面に対する向きなので、粒の回転とは別に stretch で返す)
 * @param {Object} m 粒の動きの値
 * @param {number} t 粒の進み具合 (0〜1)
 * @param {number} height カバーの高さ (px)
 * @param {number} distance 進んだ距離 (px)
 * @param {number} halfWidth 粒の幅の半分 (px)
 * @param {number} halfHeight 粒の高さの半分 (px)
 * @returns {{ rotate: number, scaleX: number, scaleY: number, lift: number, stretch: number }}
 */
const bouncePose = (m, t, height, distance, halfWidth, halfHeight) => {
  const hop = (t * m.hopFreq + m.phase / (Math.PI * 2)) % 1;
  const rise = 4 * hop * (1 - hop);
  const squash = SQUASH * Math.max(0, 1 - rise / SQUASH_RANGE);
  return {
    rotate: m.phase + (BOUNCE_TURN * distance * 2) / (halfWidth + halfHeight),
    scaleX: 1,
    scaleY: 1,
    // 縮んだぶん中心を下げて、下端を地面に付けたままにする。
    // 高さの平均 (2/3) を引いて、粒が上に偏らないようにする
    lift: (rise - 2 / 3) * m.hopHeight * height - squash * halfHeight,
    stretch: 1 - squash,
  };
};

/** 跳ねる粒が 1 回のうち地面でためている割合、ためたときの縮み、跳んでいるときの傾き (ラジアン) */
const HOP_REST = 0.25;
const HOP_SQUASH = 0.16;
const HOP_TILT = 0.3;

/**
 * 跳ねる粒の、今の 1 回の中での進み具合
 * @param {Object} m 粒の動きの値
 * @param {number} t 粒の進み具合 (0〜1)
 * @returns {{ rest: number, air: number, travel: number }}
 *   rest: 地面でためている間の 0〜1、air: 跳んでいる間の 0〜1、
 *   travel: 横に進んだ割合 (0〜1)。ためている間は止まり、跳んでいる間だけ進む
 */
const hopStep = (m, t) => {
  const step = progress => {
    const hops = progress * m.hopFreq + m.phase / (Math.PI * 2);
    const count = Math.floor(hops);
    const rest = Math.min((hops - count) / HOP_REST, 1);
    const air = Math.max((hops - count - HOP_REST) / (1 - HOP_REST), 0);
    return { rest, air, total: count + air };
  };
  const start = step(0).total;
  const { rest, air, total } = step(t);
  return { rest, air, travel: (total - start) / (step(1).total - start) };
};

/**
 * 跳ねる粒の姿勢。頭を上にしたまま、上がるときは上向き、下りるときは下向きに少し傾ける
 * @param {Object} m 粒の動きの値
 * @param {{ rest: number, air: number }} step hopStep の結果
 * @param {number} height カバーの高さ (px)
 * @param {number} halfHeight 粒の高さの半分 (px)
 * @returns {{ rotate: number, scaleX: number, scaleY: number, lift: number, stretch: number }}
 */
const hopPose = (m, { rest, air }, height, halfHeight) => {
  const squash = HOP_SQUASH * Math.sin(Math.PI * rest);
  const average = (2 / 3) * (1 - HOP_REST);
  return {
    rotate: -HOP_TILT * Math.sin(Math.PI * 2 * air),
    scaleX: 1,
    scaleY: 1,
    lift: (4 * air * (1 - air) - average) * m.hopHeight * height - squash * halfHeight,
    stretch: 1 - squash,
  };
};

/** 左へ進むときに、回る向きも左右反転する動き */
const MIRRORED_TURNS = ['roll', 'bounce', 'hop'];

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
    const hop = style === 'hop' ? hopStep(m, t) : null;
    const travel = hop ? hop.travel : t;
    const ratioX = m.fromX + (m.toX - m.fromX) * travel;
    // 左へ進む種類は、左右を反転した位置に、左向きにして描く
    const x = (mirror ? 1 - ratioX : ratioX) * width;
    const y =
      (m.fromY +
        m.drop * travel +
        Math.sin(t * Math.PI * 2 * m.swayFreq + m.phase) * m.swayAmp) *
      height;
    const { sprite, path, color, vbWidth, vbHeight } = shape;
    const halfWidth = (vbWidth / 2) * unit * m.scale;
    const halfHeight = (vbHeight / 2) * unit * m.scale;
    const distance = (ratioX - m.fromX) * width;
    const {
      rotate,
      scaleX,
      scaleY,
      lift = 0, // 地面から持ち上げる量 (px)
      stretch = 1, // 回した後の縦の伸び縮み (横はその逆数)
    } =
      style === 'roll'
        ? rollPose(m, distance, halfWidth, halfHeight)
        : style === 'bounce'
          ? bouncePose(m, t, height, distance, halfWidth, halfHeight)
          : hop
            ? hopPose(m, hop, height, halfHeight)
            : pose(style, m, t);
    const s = dpr * unit * m.scale;
    const cos = Math.cos(rotate);
    const sin = Math.sin(rotate);
    const turn = mirror && MIRRORED_TURNS.includes(style) ? -1 : 1;
    const sx = s * (mirror ? -scaleX : scaleX);
    ctx.setTransform(
      (sx * cos) / stretch,
      sx * sin * turn * stretch,
      (-s * scaleY * sin * turn) / stretch,
      s * scaleY * cos * stretch,
      dpr * x,
      dpr * (y - lift)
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
 * パーティクルのワイプのタイムラインを組む
 * @param {gsap.core.Timeline} timeline
 * @param {{ item: HTMLElement, cover: HTMLElement }} elements
 * @param {Object} params parseWipeParams の結果 (type, particles, duration)
 * @param {Object} settings 設定
 */
export const addParticleSequence = (
  timeline,
  { item, cover },
  params,
  settings
) => {
  const kind = particleKinds(settings)[params.type];
  loadKindImages(kind);
  const total = params.duration * (kind.timeScale ?? PARTICLE_TIME_SCALE);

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
