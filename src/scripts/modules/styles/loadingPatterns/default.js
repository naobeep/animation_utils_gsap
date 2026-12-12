/**
 * ローディング画面: default (4.x からの形)
 * 進捗 (%) の数字の上で、四角が回転しながら丸に変わり、伸び縮みする。
 * @param {import('./index').LoadingColors} colors
 * @returns {import('./index').LoadingPattern}
 */
export const defaultPattern = ({ text, item, accent }) => ({
  pace: {
    progress: {
      transform: 'none!important',
      textAlign: 'center',
      fontWeight: 100,
      fontSize: '3em',
      fontFamily: "'Helvetica Neue','Yu Gothic',Meiryo,sans-serif",
      color: text,
    },
    progressAfter: {
      content: 'attr(data-progress-text)',
      display: 'block',
    },
    progressInner: {
      width: '10px',
      height: '10px',
      margin: '0 auto',
      transformOrigin: 'center 500%',
      translate: '0 -500%',
      backgroundColor: item,
    },
  },
  animation: {
    duration: 1.5,
    timing: 'linear',
    iterations: 'infinite',
    keyframes: {
      0: {
        scale: 0,
        backgroundColor: item,
        borderRadius: '0',
        rotate: '0deg',
      },
      50: {
        scale: 5,
        translate: '0 -100px',
        backgroundColor: accent,
        rotate: '180deg',
        borderRadius: '100%',
      },
      100: {
        scale: 0,
        backgroundColor: item,
        rotate: '360deg',
        borderRadius: '0',
      },
    },
  },
  animationTargets: { progressInner: 0 },
});
