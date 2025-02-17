import { StringParser } from '../utils';
import { AnimationType } from './animationTypeConfig';

export class AnimationTypeRegistry {
  constructor(config) {
    this.config = config;
    this.types = this.initializeTypes();
  }

  initializeTypes() {
    return {
      stripe: {
        prefix: 'stripe',
        defaultConfig: this.config.lines,
        creator: (num, params) => AnimationType.stripe(num, params),
      },
      windmill: {
        prefix: 'windmill',
        defaultConfig: this.config.division,
        creator: (num, params) => AnimationType.windmill(num, params),
      },
      ripple: {
        prefix: 'ripple',
        defaultConfig: this.config.rings,
        creator: (num, params) =>
          AnimationType.ripple({ ...params, rings: num }),
      },
    };
  }

  findMatchingType(classList, params) {
    for (const type of Object.values(this.types)) {
      const match = classList.find(item =>
        new RegExp(`^${type.prefix}(\\d+)?$`).test(item)
      );

      if (match) {
        const num =
          StringParser.extractInt(match, type.prefix) ?? type.defaultConfig;
        return type.creator(num, params);
      }
    }
    return null;
  }
}
