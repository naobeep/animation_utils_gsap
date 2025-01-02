// import { Bounce, Back, Elastic, Power0, SteppedEase } from 'gsap';
// import { SlowMo } from 'gsap/EasePack';

// const ONE_ROTATION = 360;
// const _getInt = (name, str) => parseInt(name.replace(str, ''));
// const _getFloat = (name, str) => parseFloat(name.replace(str, ''));

// /**
//  * クラス名に対応するプロパティを収集し、オブジェクトとして返却します。
//  * @param {string} name クラス名です。
//  * @returns { fromProps, toProps, staggerProps, triggerProps }
//  */
// export const collectThumbnailProps = (name, settings) => {
//   const fromProps = {};
//   const toProps = {};
//   const staggerProps = {};
//   const triggerProps = {};
//   const {
//     backConfig,
//     duration,
//     elasticConfig,
//     scaleDownFrom,
//     scrub,
//     scrubEnd,
//     slowMoConfig,
//     textAmountTime,
//     textDelayTime,
//     coverColor,
//     moveDistance,
//     thumbnailDelayTime,
//     thumbnailDuration,
//   } = settings;

//   switch (true) {
//     // root-margin
//     case /^root-margin.*$/.test(name): {
//       const margin = _getInt(name, 'root-margin');
//       triggerProps.start = `top ${margin}%`;
//       break;
//     }
//     // visibility
//     case /^alpha.*$/.test(name): {
//       const alpha = _getInt(name, 'alpha') / 100;
//       fromProps.autoAlpha = 1 * alpha;
//       break;
//     }

//     // duration
//     case /^duration.*$/.test(name): {
//       const durationTime = _getFloat(name, 'duration');
//       toProps.duration = duration * durationTime;
//       break;
//     }

//     // delay
//     case /^delay.*$/.test(name): {
//       const delayTime = _getFloat(name, 'delay');
//       toProps.delay = duration * delayTime;
//       break;
//     }

//     // thumbnail
//     case /^thumbnail-duration.*$/.test(name): {
//       const thumbnailDurationTime = _getFloat(name, 'thumbnail-duration') || 1;
//       toProps.duration = thumbnailDuration * thumbnailDurationTime;
//       break;
//     }
//     case /^thumbnail-delay.*$/.test(name): {
//       const thumbnailDelay = _getFloat(name, 'thumbnail-delay') || 1;
//       toProps.delay = thumbnailDelayTime * thumbnailDelay;
//       break;
//     }

//     case /.*/.test(name): {
//       switch (name) {
//         // visibility
//         case 'fade':
//           fromProps.autoAlpha = 100;
//           toProps.autoAlpha = 0;
//           break;

//         // easing
//         case 'linear':
//           toProps.ease = Power0.easeNone;
//           break;
//         case 'back':
//           toProps.ease = Back.easeOut.config(backConfig);
//           break;
//         case 'bounce':
//           toProps.ease = Bounce.easeOut;
//           break;
//         case 'elastic':
//           toProps.ease = Elastic.easeOut.config(
//             elasticConfig[0],
//             elasticConfig[1]
//           );
//           break;
//         case 'stepped':
//           toProps.ease = SteppedEase.config(2);
//           break;
//         case 'slowMo':
//           toProps.ease = SlowMo.ease.config(
//             slowMoConfig[0],
//             slowMoConfig[1],
//             false
//           );
//           break;

//         // special
//         case 'scrub':
//           triggerProps.scrub = scrub;
//           triggerProps.end = scrubEnd;
//           break;
//         case 'pin':
//           triggerProps.pin = true;
//           triggerProps.pinSpacing = false;
//           break;

//         // development
//         case 'marker':
//           triggerProps.markers = true;
//           break;

//         // repeat
//         case 'repeat':
//           toProps.repeat = -1;
//           break;

//         // thumbnail
//         case 'cover':
//           fromProps.autoAlpha = 1;
//           fromProps.backgroundColor = coverColor;
//           toProps.x = '100%';
//           toProps.autoAlpha = 1;
//           toProps.duration = thumbnailDuration;
//           toProps.ease = Power0.easeNone;
//           break;

//         default:
//           break;
//       }
//       break;
//     }

//     default:
//       break;
//   }

//   return { fromProps, toProps, staggerProps, triggerProps };
// };
