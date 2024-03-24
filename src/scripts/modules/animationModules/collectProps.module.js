import { Bounce, Back, Elastic, Power0, SteppedEase } from 'gsap';
import { SlowMo } from 'gsap/EasePack';

/**
 * クラス名に対応するプロパティを収集し、オブジェクトとして返却します。
 * @param {string} name クラス名です。
 * @returns { fromProps, toProps, staggerProps, triggerProps }
 */
export const collectProps = (name, settings) => {
  const fromProps = {};
  const toProps = {};
  const staggerProps = {};
  const triggerProps = {};
  const {
    backConfig,
    effectDuration,
    elasticConfig,
    scaleDownFrom,
    scrub,
    scrubEnd,
    slowMoConfig,
    textAmountTime,
    textDelayTime,
    coverColor,
    moveDistance,
    thumbnailDelayTime,
    thumbnailDuration,
  } = settings;

  switch (true) {
    // root-margin
    case /^root-margin.*$/.test(name):
      const margin = parseInt(name.replace('root-margin', ''));
      triggerProps.start = `top ${margin}%`;
      break;

    // visibility
    case /^alpha.*$/.test(name):
      const alpha = parseInt(name.replace('alpha', '')) / 100;
      fromProps.autoAlpha = 1 * alpha;
      break;

    // duration
    case /^duration.*$/.test(name):
      const durationTime = parseInt(name.replace('duration', ''));
      toProps.duration = effectDuration * durationTime;
      break;

    // delay
    case /^delay.*$/.test(name):
      const delayTime = parseInt(name.replace('delay', ''));
      toProps.delay = effectDuration * delayTime;
      break;

    // rotate-radius
    case /^rotate-radius.*$/.test(name):
      const radius = parseInt(name.replace('rotate-radius', ''));
      fromProps.transformOrigin = `${radius}px center`;
      break;

    // rotate
    case /^rotateX.*$/.test(name):
      const rotateX = parseInt(name.replace('rotateX', ''));
      fromProps.rotationX = rotateX;
      break;
    case /^rotateY.*$/.test(name):
      const rotateY = parseInt(name.replace('rotateY', ''));
      fromProps.rotationY = rotateY;
      break;
    case /^rotate.*$/.test(name):
      const rotate =
        name.replace('rotate', '') === ''
          ? 360
          : parseInt(name.replace('rotate', ''));
      fromProps.rotation = rotate;
      break;

    // direction
    case /^fall.*$/.test(name):
      const fall =
        name.replace('fall', '') === ''
          ? -moveDistance
          : -parseInt(name.replace('fall', ''));
      fromProps.y = fall;
      break;
    case /^rise.*$/.test(name):
      const rise =
        name.replace('rise', '') === ''
          ? moveDistance
          : parseInt(name.replace('rise', ''));
      fromProps.y = rise;
      break;
    case /^left.*$/.test(name):
      const left =
        name.replace('left', '') === ''
          ? moveDistance
          : parseInt(name.replace('left', ''));
      fromProps.x = left;
      break;
    case /^right.*$/.test(name):
      const right =
        name.replace('right', '') === ''
          ? -moveDistance
          : -parseInt(name.replace('right', ''));
      fromProps.x = right;
      break;

    // leave
    case /^leave-.*$/.test(name):
      fromProps.autoAlpha = 100;
      triggerProps.scrub = scrub;
      switch (name.replace('leave-', '')) {
        case 'left':
          toProps.x = -moveDistance;
          break;
        case 'right':
          toProps.x = moveDistance;
          break;
        case 'fall':
          toProps.y = moveDistance;
          break;
        case 'rise':
          toProps.y = -moveDistance;
          break;
        case 'box-left':
          toProps.x = '-100%';
          break;
        case 'box-right':
          toProps.x = '100%';
          break;
        case 'box-fall':
          toProps.y = '100%';
          break;
        case 'box-rise':
          toProps.y = '-100%';
          break;
        case 'horizontal':
          toProps.x = '100vw';
          break;
        case 'horizontal-right':
          toProps.x = '100vw';
          break;
        case 'horizontal-left':
          toProps.x = '-100vw';
          break;
        case 'vertical':
          toProps.y = '-100vh';
          break;
        case 'vertical-up':
          toProps.y = '-100vh';
          break;
        case 'vertical-down':
          toProps.y = '100vh';
          break;

        default:
          break;
      }
      break;

    case /^thumbnail-duration.*$/.test(name):
      const thumbnailDurationTime = parseInt(
        name.replace('thumbnail-duration', '')
      );
      toProps.duration = thumbnailDuration * thumbnailDurationTime;
      break;
    case /^thumbnail-delay.*$/.test(name):
      const thumbnailDelay = parseInt(name.replace('thumbnail-delay', ''));
      toProps.delay = thumbnailDelayTime * thumbnailDelay;
      break;

    case /.*/.test(name):
      switch (name) {
        // visibility
        case 'fade':
          fromProps.autoAlpha = 100;
          toProps.autoAlpha = 0;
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

        // scale
        case 'scale-down':
          fromProps.scale = scaleDownFrom;
          break;
        case 'scale-up':
          fromProps.scale = 0;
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
          triggerProps.end = scrubEnd;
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

        // thumbnail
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

        default:
          break;
      }
      break;

    default:
      break;
  }

  return { fromProps, toProps, staggerProps, triggerProps };
};
