// utils.js
export class StringParser {
  static extractInt(input, prefix) {
    const numericPart = input.slice(prefix.length);
    const parsedValue = parseInt(numericPart, 10);
    return isNaN(parsedValue) ? null : parsedValue;
  }
  static extractFloat(input, prefix) {
    const numericPart = input.slice(prefix.length);
    const parsedValue = parseFloat(numericPart);
    return isNaN(parsedValue) ? null : parsedValue;
  }

  static getInt(item, word) {
    return item === word ? 1 : parseInt(item.replace(word, ''));
  }

  static getFloat(item, word) {
    return item === word ? 1 : parseFloat(item.replace(word, ''));
  }
}
