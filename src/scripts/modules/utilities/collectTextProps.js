// collectTextProps.js
import { SteppedEase } from 'gsap';
import { utils } from './utils';

/**
 * テキスト要素のアニメーションプロパティを収集します
 * @param {string} name クラス名
 * @param {Object} settings 設定オブジェクト
 * @returns {Object} 収集したプロパティ
 */
export const collectTextProps = (name, settings) => {
  const fromProps = {};
  const toProps = {};
  const staggerProps = {};
  const triggerProps = {};

  const { textAmountTime, textDelayTime } = settings;

  // テキスト遅延時間(クラスではミリ秒で指定する。設定の textDelayTime は秒)
  // 数値の無いものは無視して設定値を使う
  if (/^textDelayTime.*$/.test(name)) {
    const customTextDelayTime = utils.getFloat(name, 'textDelayTime');
    if (!Number.isNaN(customTextDelayTime)) {
      staggerProps.each = customTextDelayTime / 1000;
    }
  }
  // その他の設定
  else {
    switch (name) {
      // 開始位置
      case 'shuffle':
        staggerProps.from = 'random';
        break;
      case 'center':
        staggerProps.from = 'center';
        break;
      case 'end':
        staggerProps.from = 'end';
        break;
      case 'edges':
        staggerProps.from = 'edges';
        break;

      // 遅延スタイル
      case 'amount':
        staggerProps.amount = textAmountTime;
        break;

      // 特殊効果
      case 'typewriter':
        fromProps.scale = 5;
        toProps.ease = SteppedEase.config(2);
        staggerProps.each = textDelayTime * 7;
        break;
    }
  }

  return { fromProps, toProps, staggerProps, triggerProps };
};
