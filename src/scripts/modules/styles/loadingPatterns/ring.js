/** 輪の太さ */
const THICKNESS = '4px';

/** 円を輪の形に切り抜く */
const ringMask = `radial-gradient(farthest-side,transparent calc(100% - ${THICKNESS}),#000 calc(100% - ${THICKNESS} + 1px))`;

const circle = {
  position: 'absolute',
  inset: 0,
  borderRadius: '50%',
  mask: ringMask,
};

/**
 * ローディング画面: ring
 * 円が読み込みの進み具合に合わせて時計回りに塗られ、中央に進捗 (%) の数字を出す。
 * 輪の上を、短い光が回り続ける。
 *
 * 進み具合は data-progress ("00"〜"99") ごとに CSS 変数へ入れ、conic-gradient の角度にする。
 * @property で変数を登録し、値が変わるたびに滑らかに塗り進める (未対応のブラウザでは段階的に進む)。
 * @param {import('./index').LoadingColors} colors
 * @param {import('./index').LoadingVars} vars
 * @returns {import('./index').LoadingPattern}
 */
export const ringPattern = ({ text, item, accent }, { progress }) => ({
  pace: {
    base: {
      width: '128px',
      height: '128px',
    },
    progress: {
      transform: 'none!important',
      position: 'absolute',
      inset: 0,
      zIndex: 1,
      display: 'grid',
      placeItems: 'center',
      fontWeight: 100,
      fontSize: '1.6em',
      fontFamily: "'Helvetica Neue','Yu Gothic',Meiryo,sans-serif",
      color: text,
    },
    progressAfter: {
      content: 'attr(data-progress-text)',
    },
    // 塗られていく輪 (角度は extraCss で進み具合ごとに決める)
    progressInner: {
      ...circle,
      background: `conic-gradient(${item} var(${progress}),transparent 0)`,
      transition: `${progress} 0.3s ease-out`,
    },
    // 輪の下地 (半透明にするので、回る光とは別の要素にする)
    progressBefore: {
      content: '',
      ...circle,
      backgroundColor: accent,
      opacity: 0.2,
    },
    // 輪の上を回る光
    activity: {
      ...circle,
      background: `conic-gradient(${accent} 0 12%,transparent 12%)`,
    },
  },
  animation: {
    duration: 1.2,
    timing: 'linear',
    iterations: 'infinite',
    keyframes: {
      0: { rotate: '0deg' },
      100: { rotate: '360deg' },
    },
  },
  animationTargets: { activity: 0 },
  extraCss: () =>
    [
      `@property ${progress}{syntax:'<percentage>';inherits:false;initial-value:0%}`,
      ...Array.from({ length: 100 }, (_, percent) => {
        const value = String(percent).padStart(2, '0');
        return `.pace .pace-progress[data-progress="${value}"] .pace-progress-inner{${progress}:${percent}%}`;
      }),
    ].join(''),
});
