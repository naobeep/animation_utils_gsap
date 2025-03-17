// collectTextProps.js
import { SteppedEase } from 'gsap';
import { utils } from './utils';

/**
 * テキスト要素のアニメーションプロパティを収集します
 * @param {string} name クラス名
 * @param {Object} settings 設定オブジェクト
 * @returns {Object} 収集したプロパティ
 */
export const collectTextProps = (name, settings = {}) => {
  const fromProps = {};
  const toProps = {};
  const staggerProps = {};
  const triggerProps = {};

  const { textAmountTime = 0.5, textDelayTime = 0.05 } = settings;

  // テキスト遅延時間
  if (/^textDelayTime.*$/.test(name)) {
    const customTextDelayTime = utils.getFloat(name, 'textDelayTime');
    staggerProps.each = customTextDelayTime / 1000;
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
      case 'whirl-wind':
        fromProps.transformOrigin = '150px center';
        fromProps.rotation = 360;
        toProps.duration = 1;
        break;
      case 'whirl-wind2':
        fromProps.transformOrigin = '150px center';
        fromProps.rotation = 720;
        toProps.duration = 1;
        break;
      case 'typewriter':
        fromProps.scale = 5;
        toProps.ease = SteppedEase.config(2);
        staggerProps.each = textDelayTime * 7;
        break;
    }
  }

  return { fromProps, toProps, staggerProps, triggerProps };
};
