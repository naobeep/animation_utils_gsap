// デフォルト設定を定義
import { defaultStyles } from './defaultStyles';
import { loadingKeyframe } from './loadingKeyframe';

export const defaultOptions = {
  backgroundColor: '#070f26',
  progressColor: '#fff',
  progressBarColor: '#0072bc',

  // スタイル設定を取り込む
  styles: defaultStyles,

  animations: {
    loading: loadingKeyframe,
    // 他のアニメーションの設定をここに追加できます
  },
};
