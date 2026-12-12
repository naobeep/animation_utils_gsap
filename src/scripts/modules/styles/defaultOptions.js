// デフォルト設定を定義
import { defaultStyles } from './defaultStyles';
import { loadingKeyframe } from './loadingKeyframe';

export const defaultOptions = {
  backgroundColor: '#070f26',
  progressColor: '#fff',
  progressBarColor: '#0072bc',

  // スタイル設定を取り込む
  styles: defaultStyles,

  // ローディング画面のアニメーション (形は styles/keyframes.js を参照)
  animations: {
    loading: loadingKeyframe,
  },
};
