// 見本のクラス表示を先に差し込む (AnimationUtils が要素を書き換える前に読むため)
import './demo.js';
import { AnimationUtils } from './animation.utils';

// ?loading=bar のように、ローディング画面の種類をクエリで切り替えて確認できる
const loadingType =
  new URLSearchParams(location.search).get('loading') ?? undefined;

new AnimationUtils({
  useLoading: true,
  loadingType,
  // ?loading=logo で出す画像
  loadingImage: './assets/images/loading-logo.svg',
  // wipe.html の au-momiji で使う、画像で描く吹雪
  blizzards: {
    momiji: {
      images: [
        './assets/images/momiji-red.svg',
        './assets/images/momiji-orange.svg',
      ],
      veil: '#f6dcc8',
      count: 90,
    },
  },
});
