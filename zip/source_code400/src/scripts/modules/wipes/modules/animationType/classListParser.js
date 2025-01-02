import { StringParser } from '../utils';

// classListParser.js
export class ClassListParser {
  constructor(classList, defaultConfig) {
    this.classList = classList;
    this.defaultConfig = defaultConfig;
  }

  extractPattern(pattern, defaultValue, modifier = '') {
    const item = this.classList.find(item => pattern.test(item));
    return item ? item + modifier : defaultValue;
  }

  extractIntNumberFromSuffix(item, suffix, defaultValue) {
    return item ? StringParser.getInt(item, suffix) : defaultValue;
  }

  extractFloatNumberFromSuffix(item, suffix, defaultValue) {
    return item ? StringParser.getFloat(item, suffix) : defaultValue;
  }

  extractIntNumberFromPrefix(item, prefix, defaultValue) {
    return StringParser.extractInt(item, prefix) ?? defaultValue;
  }

  extractFloatNumberFromPrefix(item, prefix, defaultValue) {
    return StringParser.extractFloat(item, prefix) ?? defaultValue;
  }
}
