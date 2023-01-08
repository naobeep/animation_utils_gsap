import { Bounce, Back, Elastic } from 'gsap';
import { settings } from './getSettings.module';
const { amountTime, backConfig, delayTime, elasticConfig } = settings;

const collectProps = name => {
  const fromProps = {
    autoAlpha: 0,
  };
  const toProps = {};
  const staggerProps = {
    each: delayTime,
  };

  switch (name) {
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
      delete staggerProps.each;
      staggerProps.amount = amountTime;
      break;

    // direction
    case 'horizontal':
      fromProps.x = '100vh';
      break;
    case 'fall':
      fromProps.y = -100;
      break;
    case 'rise':
      fromProps.y = 100;
      break;
    case 'item-left':
      fromProps.x = '100%';
      break;
    case 'item-right':
      fromProps.x = '-100%';
      break;
    case 'item-fall':
      fromProps.y = '-100%';
      break;
    case 'item-rise':
      fromProps.y = '100%';
      break;

    // easing
    case 'back':
      toProps.ease = Back.easeOut.config(backConfig);
      break;
    case 'bounce':
      toProps.ease = Bounce.easeOut;
      break;
    case 'elastic':
      toProps.ease = Elastic.easeOut.config(elasticConfig[0], elasticConfig[1]);
      break;

    // scale
    case 'scale-down':
      fromProps.scale = 5;
      break;
    case 'scale-up':
      fromProps.scale = 0;
      break;

    // rotate
    case 'rotate':
      fromProps.rotation = 360;
      break;
    case 'rotateX':
      fromProps.rotationX = 360;
      break;
    case 'rotateY':
      fromProps.rotationY = 360;
      break;

    // case 'cover-slide':
    //   fromProps.autoAlpha = 1;
    //   break;

    // case 'repeat':
    // toProps.repeat = -1;
    // break;

    default:
      break;
  }

  return { fromProps, toProps, staggerProps };
};

const getProps = item => {
  // ユーティリティに対応するプロパティの取得
  const props = Array.from(item.classList).map(name => {
    const props = collectProps(name);
    return props;
  });

  let fromProps = { autoAlpha: 0 },
    toProps,
    staggerProps = { each: delayTime };

  // プロパティのマージ
  for (const prop of props) {
    fromProps = { ...fromProps, ...prop.fromProps };
    toProps = { ...toProps, ...prop.toProps };
    staggerProps = { ...staggerProps, ...prop.staggerProps };
  }

  return { fromProps, toProps, staggerProps };
};

export { getProps, settings };
