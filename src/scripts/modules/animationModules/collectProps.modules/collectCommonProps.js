// collectCommonProps.js
import { Bounce, Back, Elastic, Power0, SteppedEase } from 'gsap';
import { SlowMo } from 'gsap/EasePack.js';
import { CONSTANTS } from './constants';
import {
  parseDelayMultiplier,
  parseDurationMultiplier,
  parseInteger,
  parseRootMargin,
  REPLAY_TOGGLE_ACTIONS,
} from '../../utilityParsers';

/**
 * 共通のアニメーションプロパティを収集します
 * @param {string} name クラス名
 * @param {Object} settings 設定オブジェクト
 * @returns {Object} 収集したプロパティ
 */
export const collectCommonProps = (name, settings) => {
  const fromProps = {};
  const toProps = {};
  const staggerProps = {};
  const triggerProps = {};

  const { backConfig, duration, elasticConfig, scrub, scrubEnd, slowMoConfig } =
    settings;

  // ルートマージン関連 (解析はワイプと共通)
  if (/^root-margin.*$/.test(name)) {
    const margin = parseRootMargin(name);
    if (margin !== null) triggerProps.start = `top ${margin}%`;
  }
  // 透明度関連 (数値の無いものは無視して設定値を使う)
  else if (/^alpha.*$/.test(name)) {
    const alpha = parseInteger(name, 'alpha');
    if (alpha !== null) fromProps.autoAlpha = alpha / 100;
  }
  // アニメーション時間関連 (解析はワイプと共通。数値なしは 1 倍)
  else if (/^duration.*$/.test(name)) {
    const multiplier = parseDurationMultiplier(name);
    if (multiplier !== null) toProps.duration = duration * multiplier;
  }
  // 遅延時間関連 (解析はワイプと共通。数値なしは 1 倍)
  else if (/^delay.*$/.test(name)) {
    const multiplier = parseDelayMultiplier(name);
    if (multiplier !== null) toProps.delay = duration * multiplier;
  }
  // その他の設定
  else {
    switch (name) {
      // 表示・非表示
      case 'fade':
        fromProps.autoAlpha = CONSTANTS.DEFAULT_ALPHA;
        toProps.autoAlpha = 0;
        break;

      // イージング
      case 'linear':
        toProps.ease = Power0.easeNone;
        break;
      case 'back':
        toProps.ease = Back.easeOut.config(backConfig);
        break;
      case 'bounce':
        toProps.ease = Bounce.easeOut;
        break;
      case 'elastic':
        toProps.ease = Elastic.easeOut.config(
          elasticConfig[0],
          elasticConfig[1]
        );
        break;
      case 'stepped':
        toProps.ease = SteppedEase.config(2);
        break;
      case 'slowMo':
        toProps.ease = SlowMo.ease.config(
          slowMoConfig[0],
          slowMoConfig[1],
          false
        );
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
      case 'scrub':
        triggerProps.scrub = scrub;
        // 数値は「発火地点からのスクロール量(px)」として扱う。
        // ScrollTrigger の end に数値をそのまま渡すとページ上の絶対位置になってしまうため。
        triggerProps.end =
          typeof scrubEnd === 'number' ? `+=${scrubEnd}` : scrubEnd;
        break;
      case 'pin':
        triggerProps.pin = true;
        triggerProps.pinSpacing = false;
        break;
      case 'marker':
        triggerProps.markers = true;
        break;
      case 'repeat':
        toProps.repeat = -1;
        break;
      // 発火地点より上に戻ったら最初の状態に戻し、もう一度入ったら再生し直す
      // (scrub はスクロール量に連動するので効かない)
      case 'replay':
        triggerProps.toggleActions = REPLAY_TOGGLE_ACTIONS;
        break;
    }
  }

  return { fromProps, toProps, staggerProps, triggerProps };
};
