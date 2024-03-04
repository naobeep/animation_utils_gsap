/**
 * 設定の既定値です。
 * @type {
 * backConfig: number,
 * effectDuration: number,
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
  effectDuration: 0.6,
  elasticConfig: [1, 0.2],
  initialTransparency: 0,
  rootMargin: 'top 80%',
  scaleDownFrom: 5,
  scrub: true,
  slowMoConfig: [0.7, 0.7],
  textAmountTime: 2,
  textDelayTime: 0.03,
  markers: false,
  moveDistance: 100,
  coverColor: '#0072bc',
  boxMarkers: false,
  thumbnailDelayTime: 0.2,
  thumbnailDuration: 0.3,
};

export const getSettings = props => {
  const userSettings =
    typeof uniqueSettings !== 'undefined'
      ? { ...props, ...uniqueSettings }
      : props;
  // 設定のマージ
  const settings = { ...defaultSettings, ...userSettings };
  return settings;
};
