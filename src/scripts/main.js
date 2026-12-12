// 見本のクラス表示を先に差し込む (AnimationUtils が要素を書き換える前に読むため)
import './demo.js';
import { AnimationUtils } from './animation.utils';

new AnimationUtils({ useLoading: true });
