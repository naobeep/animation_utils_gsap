/**
 * 設定の既定値です。
 * @type {
 * backConfig: number,
 * duration: number,
 * elasticConfig: [number, number],
 * initialTransparency: number,
 * rootMargin: string,
 * scaleDownFrom: number,
 * scrub: boolean|number
 * slowMoConfig: [number, number],
 * textAmountTime: number,
 * textDelayTime: number,
 * markers: boolean,
 * moveDistance: number,
 * coverColor: string,
 * boxMarkers: boolean,
 * }
 */
const defaultSettings = {
  backConfig: 4,
  duration: 0.6,
  elasticConfig: [1, 0.2],
  initialTransparency: 0,
  // rootMargin: 'top 80%',
  scaleDownFrom: 5,
  scrub: 0.3,
  scrubEnd: 300,
  slowMoConfig: [0.7, 0.7],
  textAmountTime: 2,
  textDelayTime: 0.03,
  markers: false,
  moveDistance: 100,
  // coverColor: '#0072bc',
  boxMarkers: false,
  // thumbnailDelayTime: 0.2,
  // thumbnailDuration: 0.3,
  coverColor: '#eaeaea', //  カバーの色
  angle: 0, //  デフォルト, stripeの際の角度
  lines: 5, //  stripeを指定した際のデフォルトのライン本数
  division: 1, //  windmillを指定した際のデフォルトの羽の数
  initialScale: 1.2, //  アイテムの初期倍率。1.2倍のサイズで出現し等倍に縮小する
  rootMargin: 80, //  発火位置（％）。ターゲットが画面の上から80％の位置まで来たら発火する
  delay: 0, //  遅延
};

export const getSettings = props => {
  const userSettings =
    typeof uniqueSettings !== 'undefined'
      ? { ...props, ...uniqueSettings }
      : props;
  // 設定のマージ
  return { ...defaultSettings, ...userSettings };
};
