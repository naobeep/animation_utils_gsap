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
    console.log('ルート直下にsettings.jsonを格納してください');
  }
};
const settingsJson = await getSettingsJson();

const defaultSettings = {
  amountTime: 2,
  backConfig: 4,
  delayTime: 0.2,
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

const getCollapseDelay = chars => {
  const subtractedTime = amountTime - effectDuration;
  let collapseDelayTimes = Array.from(chars).map(() => {
    const actualDuration = Math.random() * Math.random() * amountTime;
    return actualDuration > subtractedTime
      ? subtractedTime
      : subtractedTime - actualDuration;
  });
  collapseDelayTimes = collapseDelayTimes.sort(() => Math.random() - 0.5);
  return collapseDelayTimes;
};
const setCollapseDelay = (collapseDelayTimes, chars) => {
  chars.forEach((char, i) => {
    char.setAttribute(
      'style',
      `transition-delay: ${collapseDelayTimes[i]}s; transition-property: all;`
    );
  });
};

const textAnimationItems = document.querySelectorAll('.text-animation');

textAnimationItems.forEach(item => {
  const chars = item.querySelectorAll('.char');
  const fromProps = {
    opacity: 0,
    y: -100,
  };
  const toProps = {};
  const staggerProps = {
    each: delayTime,
  };

  const itemClassList = Array.from(item.classList).filter(
    name => name !== 'text-animation'
  );
  itemClassList.forEach(name => {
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
      case 'collapse':
        delete staggerProps.each;
        const collapseDelayTimes = getCollapseDelay(chars);
        setCollapseDelay(collapseDelayTimes, chars);
        break;

      // direction
      case 'horizontal':
        fromProps.y = 0;
        fromProps.x = '100vh';
        break;
      case 'moveless':
        fromProps.y = 0;
        fromProps.x = 0;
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
        toProps.ease = Elastic.easeOut.config(
          elasticConfig[0],
          elasticConfig[1]
        );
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
  });

  gsap.fromTo(
    chars,
    {
      ...fromProps,
    },
    {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      rotation: 0,
      rotationX: 0,
      rotationY: 0,
      color: 'red',
      duration: effectDuration,
      ...toProps,
      stagger: {
        ...staggerProps,
      },
      scrollTrigger: {
        trigger: item,
        start: rootMargin,
        markers: markers,
      },
    }
  );
});
