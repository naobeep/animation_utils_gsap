import { gsap, Bounce, Back, Elastic } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { SplittingText } from './modules/splittingText.module';
import '/styles/text-animation.css';
gsap.registerPlugin(ScrollTrigger);

new SplittingText('.text-animation');
const settings = await fetch('/settings.json').then(res => res.json());
const { delayTime, effectDuration, amountTime, rootMargin, markers } = settings;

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
  //  charにtransition-delayをsetする
  chars.forEach((char, i) => {
    char.setAttribute('style', `transition-delay: ${collapseDelayTimes[i]}s`);
  });
};

const textAnimationItems = document.querySelectorAll('.text-animation');

textAnimationItems.forEach(item => {
  const chars = item.querySelectorAll('.char');
  const fromProps = {
    opacity: 0.3,
    y: -100,
  };
  const easeProp = {};
  const staggerProps = {
    each: delayTime,
  };

  const itemClassList = Array.from(item.classList).filter(
    name => name !== 'text-animation'
  );
  itemClassList.forEach(name => {
    switch (name) {
      // easing
      case 'back':
        easeProp.ease = Back.easeOut.config(4);
        break;
      case 'bounce':
        easeProp.ease = Bounce.easeOut;
        break;
      case 'elastic':
        easeProp.ease = Elastic.easeOut.config(1, 0.2);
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
      // case 'repeat':
      // easeProp.repeat = -1;
      // break;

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

      default:
        break;
    }
  });

  console.log(fromProps, easeProp, staggerProps);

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
      ...easeProp,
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
