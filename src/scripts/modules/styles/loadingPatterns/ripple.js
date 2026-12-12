/** 輪 1 つのスタイル */
const ring = item => ({
  position: 'absolute',
  inset: 0,
  borderRadius: '50%',
  border: `3px solid ${item}`,
  boxSizing: 'border-box',
  opacity: 0,
});

/**
 * ローディング画面: ripple
 * 中心の点から輪が次々に広がっては消える (ワイプの ripple と同じ形)。
 * 進捗 (%) の数字は出さない (progressColor は使わない)。
 *
 * 輪は .pace-progress の ::before / .pace-progress-inner / ::after の3つ。
 * 親の .pace-progress は動かさないので、輪どうしの動きが干渉しない。
 * @param {import('./index').LoadingColors} colors
 * @returns {import('./index').LoadingPattern}
 */
export const ripplePattern = ({ item, accent }) => ({
  pace: {
    base: {
      width: '160px',
      height: '160px',
    },
    progress: {
      transform: 'none!important',
      position: 'absolute',
      inset: 0,
    },
    progressBefore: { content: '', ...ring(item) },
    progressInner: ring(item),
    progressAfter: { content: '', ...ring(item) },
    // 中心の点
    activity: {
      position: 'absolute',
      inset: 0,
      margin: 'auto',
      width: '10px',
      height: '10px',
      borderRadius: '50%',
      backgroundColor: item,
    },
  },
  animation: {
    duration: 1.8,
    timing: 'cubic-bezier(0.2,0.6,0.4,1)',
    iterations: 'infinite',
    keyframes: {
      0: { scale: 0.08, opacity: 1, borderColor: item },
      // 広がりきる手前まではっきり見せてから消す
      60: { opacity: 0.8 },
      100: { scale: 1, opacity: 0, borderColor: accent },
    },
  },
  // 3つの輪を等間隔にずらして広げる (負の値で最初から広がっている状態にする)
  animationTargets: { progressBefore: -1.2, progressInner: -0.6, progressAfter: 0 },
});
