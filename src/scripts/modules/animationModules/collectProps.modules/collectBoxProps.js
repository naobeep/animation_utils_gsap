// collectBoxProps.js
import { utils } from './utils';
import { CONSTANTS } from './constants';
import { parseInteger } from '../../utilityParsers';

/**
 * ボックス要素のアニメーションプロパティを収集します
 * @param {string} name クラス名
 * @param {Object} settings 設定オブジェクト
 * @returns {Object} 収集したプロパティ
 */
export const collectBoxProps = (name, settings) => {
  const fromProps = {};
  const toProps = {};
  const staggerProps = {};
  const triggerProps = {};
  const { moveDistance, scaleDownFrom } = settings;

  // 回転系のプロパティ処理
  if (/^rotate-radius.*$/.test(name)) {
    // 数値の無いものは無視する (回転の中心を変えない)
    const radius = parseInteger(name, 'rotate-radius');
    if (radius !== null) fromProps.transformOrigin = `${radius}px center`;
  } else if (/^rotateX.*$/.test(name)) {
    const rotateX = utils.getInt(name, 'rotateX') || CONSTANTS.ONE_ROTATION;
    fromProps.rotationX = rotateX;
  } else if (/^rotateY.*$/.test(name)) {
    const rotateY = utils.getInt(name, 'rotateY') || CONSTANTS.ONE_ROTATION;
    fromProps.rotationY = rotateY;
  } else if (/^rotate.*$/.test(name)) {
    const rotate = utils.getInt(name, 'rotate') || CONSTANTS.ONE_ROTATION;
    fromProps.rotation = rotate;
  }
  // 移動系のプロパティ処理
  else if (/^move-y.*$/.test(name)) {
    const moveY = utils.getInt(name, 'move-y') || moveDistance;
    fromProps.y = moveY;
  } else if (/^move-x.*$/.test(name)) {
    const moveX = utils.getInt(name, 'move-x') || moveDistance;
    fromProps.x = moveX;
  } else if (/^box-move-y.*$/.test(name)) {
    const boxMoveY = utils.getFloat(name, 'box-move-y') || 1;
    fromProps.y = `${boxMoveY * 100}%`;
  } else if (/^box-move-x.*$/.test(name)) {
    const boxMoveX = utils.getFloat(name, 'box-move-x') || 1;
    fromProps.x = `${boxMoveX * 100}%`;
  }
  // 退場アニメーションのプロパティ処理
  else if (/^leave-.*$/.test(name)) {
    fromProps.autoAlpha = CONSTANTS.DEFAULT_ALPHA;
    triggerProps.scrub = settings.scrub;

    const suffix = name.replace('leave-', '');

    // 移動方向を処理
    if (/^y.*$/.test(suffix)) {
      const moveY = utils.getInt(suffix, 'y') || moveDistance;
      toProps.y = moveY;
    } else if (/^x.*$/.test(suffix)) {
      const moveX = utils.getInt(suffix, 'x') || moveDistance;
      toProps.x = moveX;
    } else if (/^box-y.*$/.test(suffix)) {
      const boxMoveY = utils.getFloat(suffix, 'box-y') || 1;
      toProps.y = `${boxMoveY * 100}%`;
    } else if (/^box-x.*$/.test(suffix)) {
      const boxMoveX = utils.getFloat(suffix, 'box-x') || 1;
      toProps.x = `${boxMoveX * 100}%`;
    } else if (/^horizontal-left.*$/.test(suffix)) {
      toProps.x = '-100vw';
    } else if (/^horizontal.*$/.test(suffix)) {
      toProps.x = '100vw';
    } else if (/^vertical-down.*$/.test(suffix)) {
      toProps.y = '100vh';
    } else if (/^vertical.*$/.test(suffix)) {
      toProps.y = '-100vh';
    }
  }
  // スケール関連のプロパティ処理
  else if (/^scale.*$/.test(name)) {
    fromProps.scale = utils.getFloat(name, 'scale') || scaleDownFrom;
  }
  // 方向と特殊効果の処理
  else {
    switch (name) {
      // 方向指定
      case 'vertical':
      case 'vertical-down':
        fromProps.y = '-100vh';
        break;
      case 'vertical-up':
        fromProps.y = '100vh';
        break;
      case 'horizontal':
      case 'horizontal-left':
        fromProps.x = '100vw';
        break;
      case 'horizontal-right':
        fromProps.x = '-100vw';
        break;

      // 特殊効果
      case 'standup':
        fromProps.rotationX = 90;
        fromProps.transformOrigin = 'bottom';
        toProps.rotationX = 0;
        break;
      case 'hang-down':
        fromProps.rotationX = 90;
        fromProps.transformOrigin = 'top';
        toProps.rotationX = 0;
        break;
      case 'blur':
        fromProps.autoAlpha = CONSTANTS.DEFAULT_ALPHA;
        fromProps.filter = 'blur(4px)';
        toProps.filter = 'blur(0)';
        break;
    }
  }

  return { fromProps, toProps, staggerProps, triggerProps };
};
