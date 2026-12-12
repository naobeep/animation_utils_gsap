/** 点1つのスタイル */
const dot = item => ({
  width: '14px',
  height: '14px',
  borderRadius: '50%',
  backgroundColor: item,
});

/**
 * ローディング画面: dots
 * 3つの点が順に跳ねる。進捗 (%) の数字は出さない (progressColor は使わない)。
 *
 * 点は .pace-progress の ::before / .pace-progress-inner / ::after の3つ。
 * 親の .pace-progress は動かさないので、点どうしの動きが干渉しない。
 * @param {import('./index').LoadingColors} colors
 * @returns {import('./index').LoadingPattern}
 */
export const dotsPattern = ({ item, accent }) => ({
  pace: {
    progress: {
      transform: 'none!important',
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '14px',
    },
    progressBefore: { content: '', ...dot(item) },
    progressInner: dot(item),
    progressAfter: { content: '', ...dot(item) },
  },
  animation: {
    duration: 1.2,
    timing: 'ease-in-out',
    iterations: 'infinite',
    keyframes: {
      0: { translate: '0 0', scale: 0.6, backgroundColor: item },
      40: { translate: '0 -16px', scale: 1, backgroundColor: accent },
      80: { translate: '0 0', scale: 0.6, backgroundColor: item },
      100: { translate: '0 0', scale: 0.6, backgroundColor: item },
    },
  },
  // 左の点から順に跳ねるよう、ずらして始める (負の値で最初から動いている状態にする)
  animationTargets: { progressBefore: -0.3, progressInner: -0.15, progressAfter: 0 },
});
