import { progressWidthCss } from './bar';

/**
 * ローディング画面: logo
 * loadingImage に指定した画像 (ロゴなど) の上を光沢が走り、その下に細い線を引いて
 * 読み込みの進み具合に合わせて伸ばす。進捗 (%) の数字は出さない (progressColor は使わない)。
 *
 * 光沢は画像と同じ形で切り抜く (mask) ので、ロゴの絵柄の上だけを光が通る。
 * 画像は CSS 変数 (vars.image) で受け取るので、利用者の CSS で差し替えることもできる。
 * @param {import('./index').LoadingColors} colors
 * @param {import('./index').LoadingVars} vars
 * @returns {import('./index').LoadingPattern}
 */
export const logoPattern = ({ item, accent }, { image }) => ({
  pace: {
    base: {
      width: 'min(240px, 70vw)',
      height: '150px',
    },
    // 画像
    activity: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: '28px',
      background: `var(${image}) center/contain no-repeat`,
    },
    // 画像の上を走る光沢 (画像の形で切り抜く)
    activityBefore: {
      content: '',
      position: 'absolute',
      inset: 0,
      backgroundImage: `linear-gradient(105deg,transparent 42%,${accent} 50%,transparent 58%)`,
      backgroundSize: '300% 100%',
      backgroundRepeat: 'no-repeat',
      opacity: 0.85,
      mask: `var(${image}) center/contain no-repeat`,
    },
    // 線の置き場所 (幅は線の下地と同じ)
    progress: {
      transform: 'none!important',
      position: 'absolute',
      left: '20%',
      right: '20%',
      bottom: 0,
      height: '2px',
    },
    // 線の下地
    progressBefore: {
      content: '',
      position: 'absolute',
      inset: 0,
      backgroundColor: accent,
      opacity: 0.2,
    },
    // 伸びる線 (幅は extraCss で進み具合ごとに決める)
    progressInner: {
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      width: 0,
      backgroundColor: item,
      transition: 'width 0.3s ease-out',
    },
  },
  animation: {
    duration: 2.4,
    timing: 'ease-in-out',
    iterations: 'infinite',
    // 左から右へ光が走り抜けたら、少し間を置いてもう一度走らせる
    keyframes: {
      0: { backgroundPosition: '100% 0' },
      60: { backgroundPosition: '0% 0' },
      100: { backgroundPosition: '0% 0' },
    },
  },
  animationTargets: { activityBefore: 0 },
  extraCss: progressWidthCss,
});
