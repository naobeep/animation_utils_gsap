// utils.js - ユーティリティ関数
export const utils = {
  getInt: (name, str) => parseInt(name.replace(str, '')),
  getFloat: (name, str) => parseFloat(name.replace(str, '')),
};
