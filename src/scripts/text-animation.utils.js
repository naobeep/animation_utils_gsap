import { gsap, Bounce, Back, Elastic } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { SplittingText } from './modules/splittingText.module';
import '/styles/text-animation.css';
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

// const getCollapseDelay = chars => {
//   const subtractedTime = amountTime - effectDuration;
//   let collapseDelayTimes = Array.from(chars).map(() => {
//     const actualDuration = Math.random() * Math.random() * amountTime;
//     return actualDuration > subtractedTime
//       ? subtractedTime
//       : subtractedTime - actualDuration;
//   });
//   collapseDelayTimes = collapseDelayTimes.sort(() => Math.random() - 0.5);
//   return collapseDelayTimes;
// };
// const setCollapseDelay = (collapseDelayTimes, chars) => {
//   chars.forEach((char, i) => {
//     char.setAttribute(
//       'style',
//       `transition-delay: ${collapseDelayTimes[i]}s; transition-property: all;`
//     );
//   });
// };

const textAnimationItems = document.querySelectorAll('.text-animation');

const setProps = name => {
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
    // case 'collapse':
    //   delete staggerProps.each;
    //   const collapseDelayTimes = getCollapseDelay(chars);
    //   setCollapseDelay(collapseDelayTimes, chars);
    //   break;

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

textAnimationItems.forEach(item => {
  const chars = item.querySelectorAll('.char');
  // const fromProps = {
  //   autoAlpha: 0,
  // };
  // const toProps = {};
  // const staggerProps = {
  //   each: delayTime,
  // };

  const itemClassList = Array.from(item.classList).filter(
    name => name !== 'text-animation'
  );
  const props = itemClassList.map(name => {
    // switch (name) {
    //   // start-point
    //   case 'shuffle':
    //     staggerProps.from = 'random';
    //     break;
    //   case 'center':
    //     staggerProps.from = 'center';
    //     break;
    //   case 'end':
    //     staggerProps.from = 'end';
    //     break;
    //   case 'edges':
    //     staggerProps.from = 'edges';
    //     break;

    //   // delay-style
    //   case 'amount':
    //     delete staggerProps.each;
    //     staggerProps.amount = amountTime;
    //     break;
    //   // case 'collapse':
    //   //   delete staggerProps.each;
    //   //   const collapseDelayTimes = getCollapseDelay(chars);
    //   //   setCollapseDelay(collapseDelayTimes, chars);
    //   //   break;

    //   // direction
    //   case 'horizontal':
    //     fromProps.y = 0;
    //     fromProps.x = '100vh';
    //     break;
    //   case 'fall':
    //     fromProps.y = -100;
    //     break;
    //   case 'rise':
    //     fromProps.y = 100;
    //     break;

    //   // easing
    //   case 'back':
    //     toProps.ease = Back.easeOut.config(backConfig);
    //     break;
    //   case 'bounce':
    //     toProps.ease = Bounce.easeOut;
    //     break;
    //   case 'elastic':
    //     toProps.ease = Elastic.easeOut.config(
    //       elasticConfig[0],
    //       elasticConfig[1]
    //     );
    //     break;

    //   // scale
    //   case 'scale-down':
    //     fromProps.scale = 5;
    //     break;
    //   case 'scale-up':
    //     fromProps.scale = 0;
    //     break;

    //   // rotate
    //   case 'rotate':
    //     fromProps.rotation = 360;
    //     break;
    //   case 'rotateX':
    //     fromProps.rotationX = 360;
    //     break;
    //   case 'rotateY':
    //     fromProps.rotationY = 360;
    //     break;

    //   // case 'repeat':
    //   // toProps.repeat = -1;
    //   // break;

    //   default:
    //     break;
    // }
    const props = setProps(name);
    return props;
  });
  const fromProps = props.map(prop=>prop.fromProps)
  const toProps = props.map(prop=>prop.toProps)
  const staggerProps = props.map(prop=>prop.staggerProps)

  const mergeFromProps = fromProps.reduce((accu, curr) => {
    return { ...accu, ...curr };
  });
  const mergeToProps = toProps.reduce((accu, curr) => {
    return { ...accu, ...curr };
  });
  const mergeStaggerProps = staggerProps.reduce((accu, curr) => {
    return { ...accu, ...curr };
  });
  console.log( 'loop end',mergeFromProps);

  gsap.fromTo(
    chars,
    {
      ...mergeFromProps,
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
      ...mergeToProps,
      stagger: {
        ...mergeStaggerProps,
      },
      scrollTrigger: {
        trigger: item,
        start: rootMargin,
        markers: markers,
      },
    }
  );
});
