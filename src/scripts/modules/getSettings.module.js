/**
 * anim.config.jsonのjsonデータを取得し、オブジェクトに変換して返却します。
 * @returns jsonSettings
 */
const getSettingsJson = async () => {
  try {
    const jsonSettings = await fetch('./anim.config.json').then(res =>
      res.json()
    );
    return jsonSettings;
  } catch {
    console.log('anim.config.jsonをHTMLと同じ階層に格納してください');
  }
};
const settingsJson = await getSettingsJson();

/**
 * 設定の既定値です。anim.config.jsonが見当たらない場合、こちらの値が適用されます。
 * @type {
 * backConfig: number,
 * effectDuration: number,
 * elasticConfig: [number, number],
 * initialTransparency: number,
 * rootMargin: string,
 * scaleDownFrom: number,
 * slowMoConfig: [number, number],
 * textAmountTime: number,
 * textDelayTime: number,
 * markers: boolean,
 * coverColor: string,
 * itemMarkers: boolean,
 * thumbnailDelayTime: number,
 * thumbnailDelayTime: number,
 * }
 */
const defaultSettings = {
  backConfig: 4,
  effectDuration: 0.3,
  elasticConfig: [1, 0.2],
  initialTransparency: 0,
  rootMargin: 'top 80%',
  scaleDownFrom: 5,
  slowMoConfig: [0.7, 0.7],
  textAmountTime: 2,
  textDelayTime: 0.03,
  markers: false,
  coverColor: '#6785c1',
  itemMarkers: false,
  thumbnailDelayTime: 0.3,
  thumbnailDelayTime: 0.2,
};

// 設定のマージ
const settings = { ...defaultSettings, ...settingsJson };

export { settings };
