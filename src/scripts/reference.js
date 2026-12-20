// リファレンスページ (text / box / wipe)
import { au } from './main.js';
import { createFinder } from './finder.js';

createFinder({
  au,
  placeholder: document.querySelector('#wipe') ? '例：sakura、桜' : '例：rotate、回転',
});
