/**
 * 吹雪のワイプの種類 (組み込みの 5 種と、設定 blizzards で登録・上書きしたもの)
 */

/** 粒の数の上限 (重くなりすぎないように) */
export const MAX_PARTICLES = 400;

/**
 * 画像の粒の viewBox の長い辺。画像の縦横比に合わせて、短い辺はこれより小さくなる
 * (size は画像の長い辺に効く)
 */
export const IMAGE_VIEWBOX = 100;

/**
 * 動きの種類ごとの値の範囲 (blizzards の motion で選ぶ)
 * - flutter: ひらひら裏返りながら回って落ちる (花びら・葉)
 * - flap: 羽ばたきながら横に飛ぶ (鳥)
 * - swim: 傾かずに一直線に横へ泳ぐ (魚)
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

/**
 * 組み込みの種類
 * viewBox: 形の大きさ (粒の中心を viewBox の中心とする)
 * path / colors: 1 色の形と、粒ごとの色 (順に割り当てる)
 * layers: 複数の色で描く形 (下から順に重ねる。path / colors の代わりに使う)
 *   fill: 塗りの色、stroke: 縁取りするか、clip: この形で切り抜いて描く
 * outline: layers の縁取りの色
 * images: 画像の粒 (blizzards で指定したもの。path / layers の代わりに使う)
 * direction: 進む向き ('right' または 'left'。形は右向きに描いておく)
 * veil: 中身の切り替えを隠す幕の色 (省略時は設定の coverColor)
 * count: 粒の数の既定値
 * size: 粒の大きさ (カバーの短い辺に対する割合)
 * timeScale: 所要時間の duration に対する倍率 (省略時は FUBUKI_TIME_SCALE)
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
};

/** blizzards で新しく登録する種類の既定値 (veil の既定値は coverColor) */
const CUSTOM_DEFAULTS = {
  count: 120,
  size: 0.2,
  motion: MOTIONS.flutter,
};

/** blizzards の名前 (英小文字。ハイフンで区切れる。末尾の数字は粒の数として読むため使えない) */
const NAME_PATTERN = /^[a-z]+(?:-[a-z]+)*$/;

/** ほかのワイプのユーティリティと重なるため、blizzards に使えない名前 */
const RESERVED_NAMES = [
  'stripe',
  'windmill',
  'ripple',
  'delay',
  'duration',
  'root-margin',
  'replay',
];

/** blizzards の 1 種類に指定できる項目 */
const OPTION_KEYS = ['images', 'motion', 'veil', 'count', 'size', 'direction'];

const warn = (name, message) =>
  console.warn(`AnimationUtils: blizzards.${name}: ${message}`);

/**
 * 名前が blizzards に使えるか (組み込みの名前は上書きとして使える)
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
 * 画像を読み込み始める。読み込めたかは loaded で分かる
 * (読み込みが終わっていない・失敗した画像の粒は描かない)
 * @param {string} src
 * @returns {{ image: HTMLImageElement, loaded: boolean }|null}
 */
const loadImage = src => {
  if (typeof Image === 'undefined') return null;
  const entry = { image: new Image(), loaded: false };
  entry.image.addEventListener('load', () => {
    entry.loaded = true;
  });
  entry.image.decoding = 'async';
  entry.image.src = src;
  return entry;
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
 * blizzards の 1 種類から、種類の定義を作る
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
      delete kind.viewBox;
      kind.images = list.map(loadImage).filter(Boolean);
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

/** 設定ごとの種類の一覧 (画像の読み込みを 1 度だけにするため) */
const cache = new WeakMap();

/**
 * 設定で使える吹雪の種類 (組み込みに blizzards を重ねたもの)
 * @param {Object} [settings]
 * @returns {Object<string, Object>}
 */
export const blizzardKinds = settings => {
  const blizzards = settings?.blizzards;
  if (!blizzards || typeof blizzards !== 'object') return BUILTIN_KINDS;
  let kinds = cache.get(blizzards);
  if (kinds) return kinds;

  kinds = { ...BUILTIN_KINDS };
  for (const [name, options] of Object.entries(blizzards)) {
    const kind = createKind(name, options, BUILTIN_KINDS[name]);
    if (kind) kinds[name] = kind;
  }
  cache.set(blizzards, kinds);
  return kinds;
};
