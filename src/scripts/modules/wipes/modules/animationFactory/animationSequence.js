import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger.js';
import { GradientGenerator } from './gradientGenerator';
import { prefersReducedMotion } from '../../../reducedMotion';

// animationSequence.js
export class AnimationSequence {
  constructor(config) {
    this.config = config;
    gsap.registerPlugin(ScrollTrigger);
    this.gradientGenerator = new GradientGenerator(config);
  }

  create(elements, props) {
    const timeline = this.createTimeline(elements, props);

    // 動きを減らす設定の利用者には、カバーを出さずにフェードで表示する
    if (prefersReducedMotion()) {
      return () => {
        gsap.set(elements.cover, { display: 'none' });
        timeline.fromTo(
          elements.item,
          { opacity: 0 },
          { opacity: 1, duration: props.duration }
        );
      };
    }

    const gradientProps = this.gradientGenerator.generateGradient(props);
    const gradientType = this.gradientGenerator.getGradientType(props.type);

    return () => {
      this.addInitialScale(timeline, elements.item)
        .addInitialGradient(
          timeline,
          elements.cover,
          gradientType,
          gradientProps
        )
        .addRevealAnimation(
          timeline,
          elements.cover,
          gradientType,
          gradientProps,
          props.duration
        )
        .addItemReveal(timeline, elements.item)
        .addHideAnimation(
          timeline,
          elements.cover,
          gradientType,
          gradientProps,
          props.duration
        )
        .addScaleAnimation(timeline, elements.item, props.duration)
        .addFinalHide(timeline, elements.cover);
    };
  }

  createTimeline(elements, props) {
    return gsap.timeline({
      delay: props.delay,
      scrollTrigger: {
        trigger: elements.wipe,
        start: `top ${props.rootMargin}%`,
      },
    });
  }

  addInitialScale(timeline, item) {
    timeline.to(item, {
      scale: this.config.initialScale,
      duration: 0,
    });
    return this;
  }

  addInitialGradient(timeline, cover, type, props) {
    timeline.to(cover, {
      background: `${type}(${props.initial})`,
      duration: 0,
    });
    return this;
  }

  addRevealAnimation(timeline, cover, type, props, duration) {
    timeline.to(cover, {
      background: `${type}(${props.reveal})`,
      duration: duration / 2,
      ease: 'linear',
    });
    return this;
  }

  addItemReveal(timeline, item) {
    timeline.to(item, {
      opacity: 1,
      duration: 0,
    });
    return this;
  }

  addHideAnimation(timeline, cover, type, props, duration) {
    if (type === 'radial-gradient' && props.hideFrom && props.hideTo) {
      // Ripple specific animation
      timeline.to(cover, {
        background: `${type}(${props.hideFrom})`,
        duration: 0,
      });
      timeline.to(cover, {
        background: `${type}(${props.hideTo})`,
        duration: duration / 2,
        ease: 'linear',
      });
    } else {
      // Original animation for stripe and windmill
      timeline.to(cover, {
        background: `${type}(${props.hide} transparent 100%, transparent 100%)`,
        duration: duration / 2,
        ease: 'linear',
      });
    }
    return this;
  }

  addScaleAnimation(timeline, item, duration) {
    timeline.to(
      item,
      {
        scale: 1,
        duration: duration / 2,
        ease: 'power1.out',
      },
      '<'
    );
    return this;
  }

  addFinalHide(timeline, cover) {
    timeline.to(cover, {
      display: 'none',
    });
    return this;
  }
}
