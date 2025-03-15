// スタイル適用関数
import { defaultOptions } from './defaultOptions';
import { generateStyleText } from './generators/styleGenerator';
import { mergeOptions } from './utils/cssUtils';

export const setStyle = (userOptions = {}) => {
  // ユーザーオプションをデフォルト設定とマージ
  const options = mergeOptions(defaultOptions, userOptions);
  console.log(options);

  // スタイルテキストを生成
  const styleText = generateStyleText(options);

  // スタイルをDOMに適用
  const head = document.querySelector('head');
  const style = document.createElement('style');
  style.innerHTML = styleText;
  head.append(style);
};
