/**
 * anim.config.jsonのjsonデータを取得し、ボックスに変換して返却します。
 * @returns jsonSettings
 */
const getSettingsJson = async () => {
  try {
    const jsonSettings = await fetch('/anim.config.json').then(res =>
      res.json()
    );
    return jsonSettings;
  } catch {
    console.log('anim.config.jsonをルート直下に格納してください');
  }
};
const settingsJson = await getSettingsJson();

const userSettings =
  typeof uniqueSettings !== 'undefined'
    ? { ...settingsJson, ...uniqueSettings }
    : settingsJson;

/**
 * 設定の既定値です。anim.config.jsonが見当たらない場合、こちらの値が適用されます。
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
  coverColor: '#070f26',
  boxMarkers: false,
  thumbnailDelayTime: 0.2,
  thumbnailDuration: 0.3,
};

// 設定のマージ
const settings = { ...defaultSettings, ...userSettings };

export { settings };
