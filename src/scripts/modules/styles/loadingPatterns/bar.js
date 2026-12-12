/**
 * 進み具合 (data-progress) ごとに、伸びる線 (.pace-progress-inner) の幅を決める CSS
 * @returns {string}
 */
export const progressWidthCss = () =>
  Array.from({ length: 100 }, (_, percent) => {
    const value = String(percent).padStart(2, '0');
    return `.pace .pace-progress[data-progress="${value}"] .pace-progress-inner{width:${percent}%}`;
  }).join('');

/**
 * ローディング画面: bar
 * 進捗 (%) の数字の下で、細い線が実際の読み込みの進み具合に合わせて伸びる。
 * 伸びた部分には光が流れる。
 *
 * Pace は進み具合を .pace-progress の transform と data-progress ("00"〜"99") で知らせる。
 * transform で動かすと数字まで一緒に動くため、data-progress ごとに線の幅を決める。
 * @param {import('./index').LoadingColors} colors
 * @returns {import('./index').LoadingPattern}
 */
export const barPattern = ({ text, item, accent }) => ({
  pace: {
    base: {
      width: 'min(320px, 80vw)',
      height: '72px',
    },
    progress: {
      transform: 'none!important',
      position: 'absolute',
      inset: 0,
      zIndex: 1,
      textAlign: 'center',
      fontWeight: 100,
      fontSize: '2em',
      letterSpacing: '0.1em',
      fontFamily: "'Helvetica Neue','Yu Gothic',Meiryo,sans-serif",
      color: text,
    },
    progressAfter: {
      content: 'attr(data-progress-text)',
      display: 'block',
    },
    // 伸びる線 (幅は extraCss で進み具合ごとに決める)
    progressInner: {
      position: 'absolute',
      left: 0,
      bottom: 0,
      width: 0,
      height: '2px',
      backgroundColor: item,
      backgroundImage: `linear-gradient(90deg,transparent,${accent},transparent)`,
      backgroundSize: '40% 100%',
      backgroundRepeat: 'no-repeat',
      transition: 'width 0.3s ease-out',
    },
    // 線の下地
    activity: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: '2px',
      backgroundColor: accent,
      opacity: 0.2,
    },
  },
  animation: {
    duration: 1.6,
    timing: 'ease-in-out',
    iterations: 'infinite',
    keyframes: {
      0: { backgroundPosition: '-100% 0' },
      100: { backgroundPosition: '200% 0' },
    },
  },
  animationTargets: { progressInner: 0 },
  extraCss: progressWidthCss,
});
