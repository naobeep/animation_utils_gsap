// デフォルト設定を定義
import { defaultStyles } from './defaultStyles';

export const defaultOptions = {
  // ローディング画面の色 (どのパターンもこの4つの役割で色を使う)
  backgroundColor: '#070f26', // 背景
  progressColor: '#fff', // 進捗 (%) の文字
  progressBarColor: '#0072bc', // ローダーの図形
  progressAccentColor: '#fff', // ローダーの2色目 (図形の変化先・線の下地と光など)

  // スタイル設定を取り込む
  styles: defaultStyles,

  // ローディング画面のアニメーション (形は styles/keyframes.js を参照)
  // 既定値は loadingType で選んだパターンが持つ。ここに書いたものはその上に重なる
  animations: {},
};
