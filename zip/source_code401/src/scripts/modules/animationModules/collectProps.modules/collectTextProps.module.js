/**
 * クラス名に対応するプロパティを収集し、オブジェクトとして返却します。
 * @param {string} name クラス名です。
 * @returns { fromProps, toProps, staggerProps, triggerProps }
 */
import { SteppedEase } from 'gsap';

export const collectTextProps = (name, settings) => {
  const fromProps = {};
  const toProps = {};
  const staggerProps = {};
  const triggerProps = {};

  switch (name) {
    // textDelayTime
    case /^textDelayTime.*$/.test(name): {
      const textDelayTime = _getFloat(name, 'textDelayTime');
      staggerProps.each = textDelayTime / 1000;
      break;
    }

    // start-point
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

    // delay-style
    case 'amount':
      staggerProps.amount = settings.textAmountTime;
      break;

    // special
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
    // case 'standup':
    //   fromProps.rotationX = 90;
    //   fromProps.transformOrigin = 'bottom';
    //   toProps.rotationX = 0;
    //   break;
    case 'typewriter':
      fromProps.scale = 5;
      toProps.ease = SteppedEase.config(2);
      staggerProps.each = settings.textDelayTime * 7;
      break;

    default:
      break;
  }

  return { fromProps, toProps, staggerProps, triggerProps };
};
