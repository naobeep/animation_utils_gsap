/**
 * wipe のカバーに使うグラデーションの値を作る
 *
 * 各値は CSS のグラデーション関数の引数部分 (例: linear-gradient(<ここ>))。
 * - initial: カバーが無い状態
 * - reveal: カバーが全体を覆った状態
 * - hide: カバーが消えきった状態 (ストライプ・風車)
 * - hideFrom / hideTo: カバーが消え始める状態と消えきった状態 (波紋)
 */

/**
 * ストライプ: 角度 angle の方向に lines 本の帯が伸びて縮む
 */
const stripe = ({ angle, lines, step }, coverColor) => {
  const gradient = {
    initial: `${angle}deg, transparent 0%, transparent 0%`,
    reveal: `${angle}deg, transparent 0%, transparent 0%`,
    hide: `${angle}deg,`,
  };

  for (let i = 0; i < lines; i++) {
    const start = step * i;
    const end = step * (i + 1);
    gradient.initial += `, ${coverColor} ${start}%, ${coverColor} ${start}%, transparent ${start}%, transparent ${end}%`;
    gradient.reveal += `, ${coverColor} ${start}%, ${coverColor} ${end}%, transparent ${end}%, transparent ${end}%`;
    gradient.hide += ` transparent ${start}%, transparent ${end}%, ${coverColor} ${end}%, ${coverColor} ${end}%,`;
  }

  return gradient;
};

/**
 * 風車: 円を division 個の扇に分け、扇が広がって閉じる
 */
const windmill = ({ division }, coverColor) => {
  const sectorAngle = 360 / division;
  const gradient = {
    initial: 'transparent 0deg, transparent 0deg',
    reveal: 'transparent 0deg, transparent 0deg',
    hide: '',
  };

  for (let i = 0; i < division; i++) {
    const start = sectorAngle * i;
    const end = sectorAngle * (i + 1);
    gradient.initial += `, ${coverColor} ${start}deg, ${coverColor} ${start}deg, transparent ${start}deg, transparent ${end}deg`;
    gradient.reveal += `, ${coverColor} ${start}deg, ${coverColor} ${end}deg, transparent ${end}deg, transparent ${end}deg`;
    gradient.hide += ` transparent ${start}deg, transparent ${end}deg, ${coverColor} ${end}deg, ${coverColor} ${end}deg,`;
  }

  return gradient;
};

/**
 * 波紋: 中心から rings 個の輪が広がって消える
 */
const ripple = ({ rings }, coverColor) => {
  const count = rings || 1;
  const step = 100 / count;

  /** 各輪の色の区切り (4 つ) を並べる */
  const build = stopsOfRing => {
    let gradient = 'circle at center';
    for (let i = 0; i < count; i++) {
      const start = step * i;
      gradient += stopsOfRing(start, start + step)
        .map(stop => `,\n      ${stop}`)
        .join('');
    }
    return gradient.trim();
  };

  return {
    initial: build((start, end) => [
      `${coverColor} ${start}%`,
      `${coverColor} ${start}%`,
      `transparent ${start}%`,
      `transparent ${end}%`,
    ]),
    reveal: build((start, end) => [
      `${coverColor} ${start}%`,
      `${coverColor} ${end}%`,
      `transparent ${end}%`,
      `transparent ${end}%`,
    ]),
    hideFrom: build((start, end) => [
      `transparent ${start}%`,
      `transparent ${start}%`,
      `${coverColor} ${start}%`,
      `${coverColor} ${end}%`,
    ]),
    hideTo: build((start, end) => [
      `transparent ${start}%`,
      `transparent ${end}%`,
      `${coverColor} ${end}%`,
      `${coverColor} ${end}%`,
    ]),
  };
};

/** 種類ごとの CSS のグラデーション関数と、値の作り方 */
const GRADIENTS = {
  stripe: { cssFunction: 'linear-gradient', create: stripe },
  windmill: { cssFunction: 'conic-gradient', create: windmill },
  ripple: { cssFunction: 'radial-gradient', create: ripple },
};

/**
 * wipe のパラメータからグラデーションを作る
 * @param {Object} params parseWipeParams の結果
 * @param {string} coverColor カバーの色
 * @returns {{ cssFunction: string, initial: string, reveal: string,
 *   hide?: string, hideFrom?: string, hideTo?: string }}
 */
export const createGradient = (params, coverColor) => {
  const { cssFunction, create } = GRADIENTS[params.type] ?? GRADIENTS.stripe;
  return { cssFunction, ...create(params, coverColor) };
};
