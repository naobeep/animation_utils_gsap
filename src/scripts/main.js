// 見本のクラス表示を先に差し込む (AnimationUtils が要素を書き換える前に読むため)
import './demo.js';
import { AnimationUtils } from './animation.utils';

// ?loading=bar のように、ローディング画面の種類をクエリで切り替えて確認できる
const loadingType =
  new URLSearchParams(location.search).get('loading') ?? undefined;

// index.html では、scripts/top.js が見本の操作に使う
export const au = new AnimationUtils({
  useLoading: true,
  loadingType,
  // ?loading=logo で出す画像
  loadingImage: './assets/images/loading-logo.svg',
  // wipe.html の au-butterfly で使う、画像で描くパーティクル (羽ばたく蝶)
  particles: {
    butterfly: {
      images: [
        './assets/images/butterfly-blue.svg',
        './assets/images/butterfly-yellow.svg',
      ],
      motion: 'flap',
      veil: '#e3f1dc',
      count: 60,
      size: 0.25,
    },
  },
});
