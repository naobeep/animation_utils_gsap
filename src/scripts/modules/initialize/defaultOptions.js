// デフォルト設定を定義
export const defaultOptions = {
  backgroundColor: '#070f26',
  progressColor: '#fff',
  progressBarColor: '#0072bc',
  animations: {
    loading: {
      duration: 1.5,
      timing: 'linear',
      iterations: 'infinite',
      keyframes: {
        0: {
          scale: 0,
          backgroundColor: '#0072bc',
          borderRadius: '0',
          rotate: '0deg',
        },
        50: {
          scale: 5,
          translate: '0 -100px',
          backgroundColor: '#fff',
          rotate: '180deg',
          borderRadius: '100%',
        },
        100: {
          scale: 0,
          backgroundColor: '#0072bc',
          rotate: '360deg',
          borderRadius: '0',
        },
      },
    },
    // 他のアニメーションの設定をここに追加できます
  },
};
