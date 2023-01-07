import { gsap, Bounce, Back, Elastic } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { SplittingText } from './modules/splittingText.module';
import '/styles/text-animation.css';
import '/styles/object-animation.css';
gsap.registerPlugin(ScrollTrigger);

new SplittingText('.text-animation');

const getSettingsJson = async () => {
  try {
    const jsonSettings = await fetch('/settings.json').then(res => res.json());
    return jsonSettings;
  } catch {
    console.log('settings.jsonをルート直下に格納してください');
  }
};
const settingsJson = await getSettingsJson();

const defaultSettings = {
  amountTime: 2,
  backConfig: 4,
  delayTime: 0.03,
  elasticConfig: [1, 0.2],
  effectDuration: 0.3,
  markers: false,
  rootMargin: 'top 90%',
};

const settings = { ...defaultSettings, ...settingsJson };
const {
  amountTime,
  backConfig,
  delayTime,
  elasticConfig,
  effectDuration,
  markers,
  rootMargin,
} = settings;

const getProps = name => {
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
      fromProps.y = 0;
      fromProps.x = '100vh';
      break;
    case 'fall':
      fromProps.y = -100;
      break;
    case 'rise':
      fromProps.y = 100;
      break;
    case 'item-left':
      fromProps.y = 0;
      fromProps.x = '100%';
      break;
    case 'item-right':
      fromProps.y = 0;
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

    // case 'repeat':
    // toProps.repeat = -1;
    // break;

    default:
      break;
  }

  return { fromProps, toProps, staggerProps };
};

const setProps = item => {
  // ユーティリティに対応するプロパティの取得
  const props = Array.from(item.classList).map(name => {
    const props = getProps(name);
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

const gsapFunc = (
  { fromProps, toProps, staggerProps },
  animationItems,
  triggerTarget
) => {
  gsap.fromTo(
    animationItems,
    {
      ...fromProps,
    },
    {
      autoAlpha: 1,
      x: 0,
      y: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      rotation: 0,
      rotationX: 0,
      rotationY: 0,
      duration: effectDuration,
      ...toProps,
      stagger: {
        ...staggerProps,
      },
      scrollTrigger: {
        trigger: triggerTarget,
        start: rootMargin,
        markers: markers,
      },
    }
  );
};

const textAnimationItems = document.querySelectorAll('.text-animation');
textAnimationItems.forEach(item => {
  const chars = item.querySelectorAll('.char');
  item.classList.remove('text-animation');

  const props = setProps(item);

  gsapFunc(props, chars, item);
});

const animationTargets = document.querySelectorAll('.animation-target');

animationTargets.forEach(target => {
  const items = target.querySelectorAll('.animation-item');
  console.log(items);

  items.forEach(item => {
    const props = setProps(item);

    console.log(props);
    gsapFunc(props, item, target);
  });

});
