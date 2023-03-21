import { Bounce, Back, Elastic, Power0, SteppedEase } from 'gsap';
import { SlowMo } from 'gsap/EasePack';
import { settings } from './getSettings.module';
const {
  backConfig,
  effectDuration,
  elasticConfig,
  scaleDownFrom,
  scrub,
  slowMoConfig,
  textAmountTime,
  textDelayTime,
  coverColor,
  moveDistance,
  thumbnailDelayTime,
  thumbnailDuration,
} = settings;

/**
 * クラス名に対応するプロパティを収集し、オブジェクトとして返却します。
 * @param {string} name クラス名です。
 * @returns { fromProps, toProps, staggerProps, triggerProps }
 */
export const collectProps = name => {
  const fromProps = {};
  const toProps = {};
  const staggerProps = {};
  const triggerProps = {};

  switch (name) {
    // root-margin
    case 'root-margin100':
      triggerProps.start = 'top 100%';
      break;
    case 'root-margin90':
      triggerProps.start = 'top 90%';
      break;
    case 'root-margin80':
      triggerProps.start = 'top 80%';
      break;
    case 'root-margin70':
      triggerProps.start = 'top 70%';
      break;
    case 'root-margin60':
      triggerProps.start = 'top 60%';
      break;
    case 'root-margin50':
      triggerProps.start = 'top 50%';
      break;
    case 'root-margin40':
      triggerProps.start = 'top 40%';
      break;
    case 'root-margin30':
      triggerProps.start = 'top 30%';
      break;
    case 'root-margin20':
      triggerProps.start = 'top 20%';
      break;
    case 'root-margin10':
      triggerProps.start = 'top 10%';
      break;

    // visibility
    case 'alpha100':
      fromProps.autoAlpha = 1;
      break;
    case 'alpha50':
      fromProps.autoAlpha = 0.5;
      break;
    case 'alpha70':
      fromProps.autoAlpha = 0.7;
      break;
    case 'alpha30':
      fromProps.autoAlpha = 0.3;
      break;
    case 'alpha0':
      fromProps.autoAlpha = 0;
      break;
    case 'fade':
      fromProps.autoAlpha = 100;
      toProps.autoAlpha = 0;
      break;

    // duration
    case 'duration05':
      toProps.duration = effectDuration * 0.5;
      break;
    case 'duration2':
      toProps.duration = effectDuration * 2;
      break;
    case 'duration3':
      toProps.duration = effectDuration * 3;
      break;
    case 'duration4':
      toProps.duration = effectDuration * 4;
      break;
    case 'duration5':
      toProps.duration = effectDuration * 5;
      break;
    case 'duration6':
      toProps.duration = effectDuration * 6;
      break;
    case 'duration7':
      toProps.duration = effectDuration * 7;
      break;
    case 'duration8':
      toProps.duration = effectDuration * 8;
      break;
    case 'duration9':
      toProps.duration = effectDuration * 9;
      break;
    case 'duration10':
      toProps.duration = effectDuration * 10;
      break;
    case 'duration11':
      toProps.duration = effectDuration * 11;
      break;
    case 'duration12':
      toProps.duration = effectDuration * 12;
      break;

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
      staggerProps.amount = textAmountTime;
      break;
    case 'delay05':
      toProps.delay = effectDuration * 0.5;
      break;
    case 'delay1':
      toProps.delay = effectDuration;
      break;
    case 'delay2':
      toProps.delay = effectDuration * 2;
      break;
    case 'delay3':
      toProps.delay = effectDuration * 3;
      break;
    case 'delay4':
      toProps.delay = effectDuration * 4;
      break;
    case 'delay5':
      toProps.delay = effectDuration * 5;
      break;
    case 'delay6':
      toProps.delay = effectDuration * 6;
      break;
    case 'delay7':
      toProps.delay = effectDuration * 7;
      break;
    case 'delay8':
      toProps.delay = effectDuration * 8;
      break;
    case 'delay9':
      toProps.delay = effectDuration * 9;
      break;
    case 'delay10':
      toProps.delay = effectDuration * 10;
      break;
    case 'delay11':
      toProps.delay = effectDuration * 11;
      break;
    case 'delay12':
      toProps.delay = effectDuration * 12;
      break;

    // direction
    case 'vertical':
      fromProps.y = '-100vh';
      break;
    case 'vertical-down':
      fromProps.y = '-100vh';
      break;
    case 'vertical-up':
      fromProps.y = '100vh';
      break;
    case 'horizontal':
      fromProps.x = '100vw';
      break;
    case 'horizontal-left':
      fromProps.x = '100vw';
      break;
    case 'horizontal-right':
      fromProps.x = '-100vw';
      break;
    case 'fall':
      fromProps.y = -moveDistance;
      break;
    case 'rise':
      fromProps.y = moveDistance;
      break;
    case 'left':
      fromProps.x = moveDistance;
      break;
    case 'right':
      fromProps.x = -moveDistance;
      break;
    case 'box-left':
      fromProps.x = '100%';
      break;
    case 'box-right':
      fromProps.x = '-100%';
      break;
    case 'box-fall':
      fromProps.y = '-100%';
      break;
    case 'box-rise':
      fromProps.y = '100%';
      break;
    case 'leave-left':
      fromProps.autoAlpha = 100;
      toProps.x = -moveDistance;
      triggerProps.scrub = scrub;
      break;
    case 'leave-right':
      fromProps.autoAlpha = 100;
      toProps.x = moveDistance;
      triggerProps.scrub = scrub;
      break;
    case 'leave-fall':
      fromProps.autoAlpha = 100;
      toProps.y = moveDistance;
      triggerProps.scrub = scrub;
      break;
    case 'leave-rise':
      fromProps.autoAlpha = 100;
      toProps.y = -moveDistance;
      triggerProps.scrub = scrub;
      break;
    case 'leave-box-left':
      fromProps.autoAlpha = 100;
      toProps.x = '-100%';
      triggerProps.scrub = scrub;
      break;
    case 'leave-box-right':
      fromProps.autoAlpha = 100;
      toProps.x = '100%';
      triggerProps.scrub = scrub;
      break;
    case 'leave-box-fall':
      fromProps.autoAlpha = 100;
      toProps.y = '100%';
      triggerProps.scrub = scrub;
      break;
    case 'leave-box-rise':
      fromProps.autoAlpha = 100;
      toProps.y = '-100%';
      triggerProps.scrub = scrub;
      break;
    case 'leave-horizontal':
      fromProps.autoAlpha = 100;
      toProps.x = '100vw';
      triggerProps.scrub = scrub;
      break;
    case 'leave-horizontal-right':
      fromProps.autoAlpha = 100;
      toProps.x = '100vw';
      triggerProps.scrub = scrub;
      break;
    case 'leave-horizontal-left':
      fromProps.autoAlpha = 100;
      toProps.x = '-100vw';
      triggerProps.scrub = scrub;
      break;
    case 'leave-vertical':
      fromProps.autoAlpha = 100;
      toProps.y = '-100vh';
      triggerProps.scrub = scrub;
      break;
    case 'leave-vertical-up':
      fromProps.autoAlpha = 100;
      toProps.y = '-100vh';
      triggerProps.scrub = scrub;
      break;
    case 'leave-vertical-down':
      fromProps.autoAlpha = 100;
      toProps.y = '100vh';
      triggerProps.scrub = scrub;
      break;

    // easing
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
      toProps.ease = Elastic.easeOut.config(elasticConfig[0], elasticConfig[1]);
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

    // scale
    case 'scale-down':
      fromProps.scale = scaleDownFrom;
      break;
    case 'scale-up':
      fromProps.scale = 0;
      break;

    // rotate
    case 'rotate':
      fromProps.rotation = 360;
      break;
    case 'rotate2':
      fromProps.rotation = 720;
      break;
    case 'rotateX':
      fromProps.rotationX = 360;
      break;
    case 'rotateY':
      fromProps.rotationY = 360;
      break;
    case 'rotate-radius05':
      fromProps.transformOrigin = '50px center';
      break;
    case 'rotate-radius10':
      fromProps.transformOrigin = '100px center';
      break;
    case 'rotate-radius15':
      fromProps.transformOrigin = '150px center';
      break;
    case 'rotate-radius20':
      fromProps.transformOrigin = '200px center';
      break;
    case 'rotate-radius25':
      fromProps.transformOrigin = '250px center';
      break;
    case 'rotate-radius30':
      fromProps.transformOrigin = '300px center';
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
    case 'typewriter':
      fromProps.scale = 5;
      toProps.ease = SteppedEase.config(2);
      staggerProps.each = textDelayTime * 7;
      break;
    case 'blur':
      fromProps.autoAlpha = 100;
      fromProps.filter = 'blur(4px)';
      toProps.filter = 'blur(0)';
      break;
    case 'scrub':
      triggerProps.scrub = scrub;
      break;
    case 'pin':
      triggerProps.pin = true;
      triggerProps.pinSpacing = false;
      break;

    // development
    case 'marker':
      triggerProps.markers = true;
      break;

    // repeat
    case 'repeat':
      toProps.repeat = -1;
      break;

    case 'cover':
      fromProps.autoAlpha = 1;
      fromProps.backgroundColor = coverColor;
      toProps.x = '100%';
      toProps.autoAlpha = 1;
      toProps.duration = thumbnailDuration;
      toProps.ease = Power0.easeNone;
      break;
    case 'thumbnail-animation':
      fromProps.scale = scaleDownFrom;
      fromProps.autoAlpha = 1;
      break;
    case 'thumbnail-duration2':
      toProps.duration = effectDuration * 2;
      break;
    case 'thumbnail-duration3':
      toProps.duration = effectDuration * 3;
      break;
    case 'thumbnail-duration4':
      toProps.duration = effectDuration * 4;
      break;
    case 'thumbnail-duration5':
      toProps.duration = effectDuration * 5;
      break;
    case 'thumbnail-duration6':
      toProps.duration = effectDuration * 6;
      break;
    case 'thumbnail-duration7':
      toProps.duration = effectDuration * 7;
      break;
    case 'thumbnail-duration8':
      toProps.duration = effectDuration * 8;
      break;
    case 'thumbnail-duration9':
      toProps.duration = effectDuration * 9;
      break;
    case 'thumbnail-duration10':
      toProps.duration = effectDuration * 10;
      break;
    case 'thumbnail-duration11':
      toProps.duration = effectDuration * 11;
      break;
    case 'thumbnail-duration12':
      toProps.duration = effectDuration * 12;
      break;
    case 'thumbnail-delay1':
      toProps.delay = thumbnailDelayTime;
      break;
    case 'thumbnail-delay2':
      toProps.delay = thumbnailDelayTime * 2;
      break;
    case 'thumbnail-delay3':
      toProps.delay = thumbnailDelayTime * 3;
      break;
    case 'thumbnail-delay4':
      toProps.delay = thumbnailDelayTime * 4;
      break;
    case 'thumbnail-delay5':
      toProps.delay = thumbnailDelayTime * 5;
      break;
    case 'thumbnail-delay6':
      toProps.delay = thumbnailDelayTime * 6;
      break;
    case 'thumbnail-delay7':
      toProps.delay = thumbnailDelayTime * 7;
      break;
    case 'thumbnail-delay8':
      toProps.delay = thumbnailDelayTime * 8;
      break;
    case 'thumbnail-delay9':
      toProps.delay = thumbnailDelayTime * 9;
      break;
    case 'thumbnail-delay10':
      toProps.delay = thumbnailDelayTime * 10;
      break;
    case 'thumbnail-delay11':
      toProps.delay = thumbnailDelayTime * 11;
      break;
    case 'thumbnail-delay12':
      toProps.delay = thumbnailDuration * 12;
      break;

    default:
      break;
  }

  return { fromProps, toProps, staggerProps, triggerProps };
};
