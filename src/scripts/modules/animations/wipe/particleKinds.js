/**
 * パーティクルのワイプの種類 (組み込みのものと、設定 particles で登録・上書きしたもの)
 */

/** 粒の数の上限 (重くなりすぎないように) */
export const MAX_PARTICLES = 400;

/**
 * 画像の粒の viewBox の長い辺。画像の縦横比に合わせて、短い辺はこれより小さくなる
 * (size は画像の長い辺に効く)
 */
export const IMAGE_VIEWBOX = 100;

/**
 * 動きの種類ごとの値の範囲 (particles の motion で選ぶ)
 * - flutter: ひらひら裏返りながら回って落ちる (花びら・葉)
 * - flap: 羽ばたきながら横に飛ぶ (鳥)
 * - swim: 傾かずに一直線に横へ泳ぐ (魚)
 * - roll: 進んだ距離のぶんだけ回りながら、緩い坂を転がる (どんぐり)
 * - bounce: 回りながら、地面に着くたびにつぶれて跳ね返る (手まり)
 * - hop: 頭を上にしたまま、着地でためてから跳ぶ (カエル)
 */
export const MOTIONS = {
  flutter: {
    style: 'flutter',
    drop: [0.1, 0.45],
    swayAmp: [0.02, 0.08],
    swayFreq: [2, 5],
    spin: [-1.5, 1.5],
    flipFreq: [2, 6],
  },
  flap: {
    style: 'flap',
    drop: [-0.15, 0.1],
    swayAmp: [0.02, 0.05],
    swayFreq: [1, 2.5],
    flapFreq: [6, 10],
  },
  // 上下には動かず、一直線に横へ泳ぐ
  swim: {
    style: 'swim',
    drop: [0, 0],
    swayAmp: [0, 0],
    swayFreq: [0, 0],
  },
  // roll と bounce の回る量は、進んだ距離と粒の大きさから決まる
  roll: {
    style: 'roll',
    drop: [0.05, 0.15],
    swayAmp: [0, 0],
    swayFreq: [0, 0],
  },
  // hopHeight: 跳ね上がる高さ (カバーの高さに対する割合)、hopFreq: 横切る間に跳ねる回数
  bounce: {
    style: 'bounce',
    drop: [0, 0.05],
    swayAmp: [0, 0],
    swayFreq: [0, 0],
    hopHeight: [0.2, 0.4],
    hopFreq: [2, 3.5],
  },
  hop: {
    style: 'hop',
    drop: [0, 0.05],
    swayAmp: [0, 0],
    swayFreq: [0, 0],
    hopHeight: [0.15, 0.3],
    hopFreq: [2.5, 4],
  },
};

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

/** layers の fill / stroke で、粒ごとの色 (colors) に置き換えるところ */
export const PARTICLE_COLOR = 'particle';

/**
 * 組み込みの種類
 * viewBox: 形の大きさ (粒の中心を viewBox の中心とする)
 * path / colors: 1 色の形と、粒ごとの色 (順に割り当てる)
 * layers: 複数の色で描く形 (下から順に重ねる。path の代わりに使う)
 *   fill: 塗りの色、stroke: 縁取りの色 (true なら outline の色)、clip: この形で切り抜いて描く
 *   width: 縁取りの太さ、repeat: viewBox の中心のまわりに、等しい角度で並べる数 (花びらなど)
 *   fill / stroke を PARTICLE_COLOR にすると、粒ごとの色 (colors) で描く
 * outline: layers の縁取りの色
 * extras: 2 つ目からの形 ({ layers, viewBox, colors, outline } の配列。粒に順に割り当てる)
 * images: 画像の粒 (particles で指定したもの。path / layers の代わりに使う)
 * direction: 進む向き ('right' または 'left'。形は右向きに描いておく)
 * veil: 中身の切り替えを隠す幕の色 (省略時は設定の coverColor)
 * count: 粒の数の既定値
 * size: 粒の大きさ (カバーの短い辺に対する割合)
 * timeScale: 所要時間の duration に対する倍率 (省略時は PARTICLE_TIME_SCALE)
 * motion: 動きの値の範囲 [最小, 最大]
 */
export const BUILTIN_KINDS = {
  // 先端に切れ込みのある桜の花びら
  sakura: {
    path: 'M10 24C4 18 0 12 2 5C3 2 6 0 8 2L10 4L12 2C14 0 17 2 18 5C20 12 16 18 10 24Z',
    viewBox: [20, 24],
    colors: ['#f9c9d4', '#f5b2c2', '#fbdbe3', '#f2a0b5'],
    veil: '#fbe6ec',
    count: 120,
    size: 0.1575,
    motion: MOTIONS.flutter,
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
  // 5 つに裂けた紅葉 (葉柄つき)。紅と橙の 2 色
  momiji: {
    path: 'M12 1L13.6 5.2L16 4L15.3 9L19.5 6.5L18.6 9.6L23 10L19.8 13L21 15L16 15.3L16.6 18L12.8 16.2L12.6 23L11.4 23L11.2 16.2L7.4 18L8 15.3L3 15L4.2 13L1 10L5.4 9.6L4.5 6.5L8.7 9L8 4L10.4 5.2Z',
    viewBox: [24, 24],
    colors: ['#d9381e', '#f08a24'],
    veil: '#f6dcc8',
    count: 90,
    size: 0.2,
    motion: MOTIONS.flutter,
  },
  // 右を向いて飛ぶ白い千鳥 (丸い胴に、後ろへ流れる 2 枚の翼)。幕は空の水色
  chidori: {
    path: 'M2 13C5 16 12 18 17 15C19 14 21 12 22 10L24 9.5L22 9C21 7 19 6 17 7C15 4 12 1 8 1C10 3 11 5 11 7C8 4 5 3 2 3C4 5 6 7 7 9C5 10 3 11 2 13Z',
    viewBox: [24, 19],
    colors: ['#ffffff', '#f3f8fc', '#e6f0f8'],
    veil: '#93cdef',
    count: 60,
    size: 0.2475,
    motion: MOTIONS.flap,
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
    motion: MOTIONS.swim,
  },
  // 丸みのある薔薇の花びらに、開いた薔薇の花を混ぜる
  bara: {
    layers: [
      { path: 'M11 22.4C6 21.5 1.5 16.5 1.3 10.5C1.2 5 5.5 2.2 10 2.6C12.5 1.4 22.4 2 22.7 9.8C22.8 16 17.5 22 13.5 22.5C12.6 22.7 11.8 22.6 11 22.4Z', fill: PARTICLE_COLOR },
      // 外へ反った縁の照り
      { path: 'M1.4 9.4C1.8 4.6 5.8 2.2 10 2.6C12.5 1.4 22 2 22.7 9C20 5.6 17 6.2 14.2 5.4C10 4.4 5 5 1.4 9.4Z', fill: '#ffffff4d' },
    ],
    viewBox: [24, 24],
    colors: ['#c4142f', '#dd3350', '#a50f27', '#ea6a80'],
    extras: [
      {
        layers: [
          { path: 'M12 12C3 10.5 3.5 1.5 12 1C20.5 1.5 21 10.5 12 12Z', fill: PARTICLE_COLOR, stroke: true, repeat: 5 },
          { path: 'M12 12C17.5 11.5 18 5 12.5 4.5C7.5 5 7 10.5 12 12Z', fill: PARTICLE_COLOR, stroke: true, repeat: 4 },
          { path: 'M12 8A4 4 0 1 1 12 16A4 4 0 1 1 12 8Z', fill: PARTICLE_COLOR, stroke: true },
          // 花の芯の渦
          { path: 'M12 12.4C11 11.4 12.6 10.4 13.4 11.6C14.2 13.4 11.6 14.6 10.4 13C9.2 10.8 11.4 8.8 13.6 9.6', stroke: true, width: 0.8 },
        ],
        viewBox: [24, 24],
        colors: ['#c4142f', '#dd3350'],
        outline: '#7d0a1e',
      },
    ],
    veil: '#f6d5d6',
    count: 100,
    size: 0.19,
    motion: MOTIONS.flutter,
  },
  // 正面を向いて開いた、6 枚の花びらの百合
  yuri: {
    layers: [
      { path: 'M12 12C7.8 9 8.6 3.6 12 0.4C15.4 3.6 16.2 9 12 12Z', fill: PARTICLE_COLOR, stroke: true, width: 0.35, repeat: 3 },
      { path: 'M12 12C16.2 15 15.4 20.4 12 23.6C8.6 20.4 7.8 15 12 12Z', fill: PARTICLE_COLOR, stroke: true, width: 0.35, repeat: 3 },
      // 花びらの中央の筋
      { path: 'M12 11V4', stroke: '#b9cc8f', width: 0.6, repeat: 6 },
      // 雄しべ
      { path: 'M12 12L13.6 7.4', stroke: '#a3b86c', width: 0.4, repeat: 6 },
      { path: 'M12.7 6.9L14.7 7.6', stroke: '#b4571c', width: 1, repeat: 6 },
    ],
    outline: '#b7c2a6',
    viewBox: [24, 24],
    colors: ['#ffffff', '#fffaf0', '#fde6ee'],
    veil: '#cfdfbd',
    count: 70,
    size: 0.25,
    motion: {
      style: 'flutter',
      drop: [0.15, 0.45],
      swayAmp: [0.02, 0.07],
      swayFreq: [1, 3],
      spin: [-1, 1],
      flipFreq: [0.5, 2],
    },
  },
  // 夏の向日葵。幕は夏空の水色
  himawari: {
    layers: [
      { path: 'M12 12C9.6 8 10.2 3 12 0.4C13.8 3 14.4 8 12 12Z', fill: PARTICLE_COLOR, stroke: true, width: 0.35, repeat: 14 },
      { path: 'M12 7A5 5 0 1 1 12 17A5 5 0 1 1 12 7Z', fill: '#7a4a1e' },
      { path: 'M12 9.2A2.8 2.8 0 1 1 12 14.8A2.8 2.8 0 1 1 12 9.2Z', fill: '#4d2c10' },
    ],
    outline: '#d98a00',
    viewBox: [24, 24],
    colors: ['#ffc81e', '#ffd84a', '#fbb40c'],
    veil: '#b9e0f5',
    count: 80,
    size: 0.23,
    motion: {
      style: 'flutter',
      drop: [0.15, 0.45],
      swayAmp: [0.02, 0.07],
      swayFreq: [1, 3],
      spin: [-1.2, 1.2],
      flipFreq: [0.5, 2],
    },
  },
  // 冬の雪。6 本の枝の結晶に、丸い牡丹雪を混ぜる
  yuki: {
    layers: [
      { path: 'M12 12V1.2M12 4.6L9.4 2.2M12 4.6L14.6 2.2M12 8L8.8 5.2M12 8L15.2 5.2', stroke: PARTICLE_COLOR, width: 1.3, repeat: 6 },
    ],
    viewBox: [24, 24],
    colors: ['#ffffff', '#f1f8fe'],
    extras: [
      {
        layers: [{ path: 'M12 7A5 5 0 1 1 12 17A5 5 0 1 1 12 7Z', fill: PARTICLE_COLOR }],
        viewBox: [24, 24],
        colors: ['#ffffff'],
      },
    ],
    veil: '#9dbfdd',
    count: 130,
    size: 0.15,
    // ほとんど裏返らず、揺れながら降る
    motion: {
      style: 'flutter',
      drop: [0.3, 0.7],
      swayAmp: [0.02, 0.07],
      swayFreq: [1, 3],
      spin: [-0.6, 0.6],
      flipFreq: [0, 0.5],
    },
  },
  // 転がるどんぐり
  donguri: {
    layers: [
      { path: 'M3 9C2 15 5 20.5 9 22L9.5 23.6L10 22C14 20.5 17 15 16 9Z', fill: PARTICLE_COLOR },
      { path: 'M5.2 11.5C5.2 15 6.2 17.5 7.8 19.2', stroke: '#ffffff88', width: 1.1 },
      { path: 'M9 3.4L8.4 0.8H10.6L10.2 3.4Z', fill: '#5d3a1c' },
      { path: 'M1.6 9.8C1 5 5 2.8 9.5 2.8C14 2.8 18 5 17.4 9.8C13 11.4 6 11.4 1.6 9.8Z', fill: '#7b5230' },
      { path: 'M4.2 5.6L7.6 10.6M8 3.4L12.6 10.6M12.6 3.4L16 8.6M14.8 5.6L11.4 10.6M11 3.4L6.4 10.6M6.4 3.4L3 8.6', stroke: '#5d3a1c', width: 0.5 },
    ],
    viewBox: [19, 24],
    colors: ['#b8742f', '#a0602a', '#cb8c45'],
    veil: '#efe0c4',
    count: 90,
    size: 0.15,
    motion: MOTIONS.roll,
  },
  // 弾む手まり (菊の模様)
  temari: {
    layers: [
      { path: 'M12 0.8A11.2 11.2 0 1 1 12 23.2A11.2 11.2 0 1 1 12 0.8Z', fill: PARTICLE_COLOR },
      { path: 'M12 12C9 9 9.4 4.4 12 1.6C14.6 4.4 15 9 12 12Z', fill: '#fff6e0', stroke: PARTICLE_COLOR, width: 0.7, repeat: 8 },
      { path: 'M12 12C10.8 10 11 7.4 12 5.6C13 7.4 13.2 10 12 12Z', fill: '#f2b632', repeat: 8 },
      { path: 'M12 10.4A1.6 1.6 0 1 1 12 13.6A1.6 1.6 0 1 1 12 10.4Z', fill: PARTICLE_COLOR },
    ],
    viewBox: [24, 24],
    colors: ['#d3273e', '#2c62a8', '#7a4a9c', '#2f8f6b'],
    veil: '#f6e3d2',
    count: 60,
    size: 0.2,
    motion: MOTIONS.bounce,
  },
  // 跳ねるカエル (右向き)。幕は紫陽花の薄紫
  kaeru: {
    layers: [
      // 前足
      { path: 'M21 15.5L22 22.4H25.6', stroke: '#2f6b2a', width: 2.8 },
      { path: 'M21 15.5L22 22.4H25.6', stroke: PARTICLE_COLOR, width: 1.8 },
      // 体と、飛び出した目
      { path: 'M2.5 18.5C3 12.5 9 8.5 16.5 7.6C18 5.6 19.4 5 20.6 4.6C21 1.6 27 1 27.6 5C30.4 6.6 31.6 9 30.4 11.6C29.2 14.4 26 15 24 16.8C21.5 20.6 13.5 21.8 8 21.6C4.5 21.4 2.4 20.6 2.5 18.5Z', fill: PARTICLE_COLOR, stroke: true },
      // 腹
      { path: 'M30.1 11.9C29 14.3 26 15 24 16.8C22.4 19.2 18.6 20.5 14.6 21.1C18.4 18.6 20 12.8 30.1 11.9Z', fill: '#f3f6cf' },
      { path: 'M30.2 10.6C28.4 11.7 26 11.7 24.2 10.8', stroke: true },
      // 後ろ足
      { path: 'M3 19.6C2.6 14.6 9.4 12.2 12.6 14.8C15.4 17.2 13 20.6 9 21.6H15.4C16.6 21.8 16.6 23.2 15.4 23.2H5.4C3.8 23 3.1 21.4 3 19.6Z', fill: PARTICLE_COLOR, stroke: true },
      { path: 'M26.4 4.6A2.2 2.2 0 1 1 22 4.6A2.2 2.2 0 1 1 26.4 4.6Z', fill: '#ffffff' },
      { path: 'M26.2 4.7A1.2 1.2 0 1 1 23.8 4.7A1.2 1.2 0 1 1 26.2 4.7Z', fill: '#1d2b18' },
    ],
    outline: '#2f6b2a',
    viewBox: [32, 24],
    colors: ['#6dbb3c', '#8ccb4a', '#4fa64a'],
    veil: '#d9d6f0',
    count: 60,
    size: 0.22,
    motion: MOTIONS.hop,
  },
};

/** 季節ごとの種類。3 か月ごと (春: 3〜5月、夏: 6〜8月、秋: 9〜11月、冬: 12〜2月) */
const SEASON_KINDS = ['sakura', 'himawari', 'momiji', 'yuki'];

/**
 * ユーティリティ season で使う、今の季節の種類
 * @param {Date} [date] 既定は、閲覧している端末の今の日付
 * @returns {string}
 */
export const seasonKind = (date = new Date()) =>
  SEASON_KINDS[Math.floor(((date.getMonth() + 10) % 12) / 3)];

/** particles で新しく登録する種類の既定値 (veil の既定値は coverColor) */
const CUSTOM_DEFAULTS = {
  count: 120,
  size: 0.2,
  motion: MOTIONS.flutter,
};

/** particles の名前 (英小文字。ハイフンで区切れる。末尾の数字は粒の数として読むため使えない) */
const NAME_PATTERN = /^[a-z]+(?:-[a-z]+)*$/;

/** ほかのワイプのユーティリティと重なるため、particles に使えない名前 */
const RESERVED_NAMES = [
  'stripe',
  'windmill',
  'ripple',
  'delay',
  'duration',
  'root-margin',
  'replay',
  'season',
];

/** particles の 1 種類に指定できる項目 */
const OPTION_KEYS = ['images', 'motion', 'veil', 'count', 'size', 'direction'];

const warn = (name, message) =>
  console.warn(`AnimationUtils: particles.${name}: ${message}`);

/**
 * 名前が particles に使えるか (組み込みの名前は上書きとして使える)
 * @param {string} name
 * @returns {string|null} 使えない理由。使えるなら null
 */
const nameError = name => {
  if (Object.hasOwn(BUILTIN_KINDS, name)) return null;
  if (!NAME_PATTERN.test(name)) {
    return 'the name must be lowercase letters separated by hyphens (no digits).';
  }
  if (RESERVED_NAMES.includes(name) || name.endsWith('deg')) {
    return 'the name is already used by another wipe utility.';
  }
  return null;
};

/**
 * 種類の画像を読み込み始める (2 度目からは何もしない)。読み込めたかは loaded で分かる
 * (読み込みが終わっていない・失敗した画像の粒は描かない)
 * 登録しただけの種類の画像は読み込まないよう、ワイプで使うときに呼ぶ
 * @param {{ images?: Array<{ src: string, image: HTMLImageElement|null, loaded: boolean }> }} kind
 */
export const loadKindImages = ({ images = [] }) => {
  if (typeof Image === 'undefined') return;
  for (const entry of images) {
    if (entry.image) continue;
    entry.image = new Image();
    entry.image.addEventListener('load', () => {
      entry.loaded = true;
    });
    entry.image.decoding = 'async';
    entry.image.src = entry.src;
  }
};

/**
 * images の指定を URL の配列にする
 * @param {unknown} images
 * @returns {string[]|null} 読めなければ null
 */
const toImageList = images => {
  const list = typeof images === 'string' ? [images] : images;
  if (!Array.isArray(list) || list.length === 0) return null;
  return list.every(src => typeof src === 'string' && src !== '') ? list : null;
};

/** 項目ごとに値を確かめて、種類に入れる値にする (読めなければ undefined) */
const READERS = {
  motion: (value, base) => {
    if (!Object.hasOwn(MOTIONS, value)) return undefined;
    // 組み込みと同じ動きなら、その種類に合わせた値の範囲をそのまま使う
    return base?.motion.style === value ? base.motion : MOTIONS[value];
  },
  veil: value => (typeof value === 'string' && value !== '' ? value : undefined),
  count: value =>
    Number.isFinite(value) && value >= 1
      ? Math.min(Math.round(value), MAX_PARTICLES)
      : undefined,
  size: value => (Number.isFinite(value) && value > 0 ? value : undefined),
  direction: value => (value === 'left' || value === 'right' ? value : undefined),
};

/**
 * particles の 1 種類から、種類の定義を作る
 * @param {string} name
 * @param {Object} options
 * @param {Object} [base] 組み込みの種類 (上書きする場合)
 * @returns {Object|null} 作れなければ null
 */
const createKind = (name, options, base) => {
  const error = nameError(name);
  if (error) {
    warn(name, error);
    return null;
  }
  if (options === null || typeof options !== 'object') {
    warn(name, 'the value must be an object.');
    return null;
  }

  Object.keys(options)
    .filter(key => !OPTION_KEYS.includes(key))
    .forEach(key => warn(name, `unknown option "${key}" is ignored.`));

  const kind = base ? { ...base } : { ...CUSTOM_DEFAULTS };

  if (options.images !== undefined) {
    const list = toImageList(options.images);
    if (list) {
      // 画像で描くので、組み込みの形は使わない
      delete kind.path;
      delete kind.colors;
      delete kind.layers;
      delete kind.outline;
      delete kind.extras;
      delete kind.viewBox;
      kind.images = list.map(src => ({ src, image: null, loaded: false }));
    } else {
      warn(name, '"images" must be an image URL or an array of image URLs.');
    }
  }
  if (!base && !kind.images) {
    warn(name, '"images" is required for a new kind.');
    return null;
  }

  for (const [key, read] of Object.entries(READERS)) {
    if (options[key] === undefined) continue;
    const value = read(options[key], base);
    if (value === undefined) {
      warn(name, `"${key}" has an invalid value and is ignored.`);
    } else {
      kind[key] = value;
    }
  }
  return kind;
};

/** 設定ごとの種類の一覧 (確認と警告、画像の読み込みを 1 度だけにするため) */
const cache = new WeakMap();

/**
 * 設定で使えるパーティクルの種類 (組み込みに particles を重ねたもの)
 * @param {Object} [settings]
 * @returns {Object<string, Object>}
 */
export const particleKinds = settings => {
  const particles = settings?.particles;
  if (!particles || typeof particles !== 'object') return BUILTIN_KINDS;
  let kinds = cache.get(particles);
  if (kinds) return kinds;

  kinds = { ...BUILTIN_KINDS };
  for (const [name, options] of Object.entries(particles)) {
    const kind = createKind(name, options, BUILTIN_KINDS[name]);
    if (kind) kinds[name] = kind;
  }
  cache.set(particles, kinds);
  return kinds;
};
