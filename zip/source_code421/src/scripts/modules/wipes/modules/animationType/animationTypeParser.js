import { ClassListParser } from './classListParser';
import { AnimationParameters } from './animationParameters';
import { AnimationType } from './animationTypeConfig';
import { AnimationTypeRegistry } from './animationTypeRegistry';

// animationTypeParser.js
export class AnimationTypeParser {
  constructor(config) {
    this.config = config;
    this.registry = new AnimationTypeRegistry(config);
  }

  determineAnimationType(classList) {
    const parser = new ClassListParser(classList, this.config);
    const parameters = new AnimationParameters(parser, this.config);
    const commonParams = parameters.extract();

    const animationType = this.registry.findMatchingType(
      classList,
      commonParams
    );
    return (
      animationType?.getConfig() ??
      AnimationType.default(commonParams).getConfig()
    );
  }
}
