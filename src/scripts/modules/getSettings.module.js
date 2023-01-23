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

const defaultSettings = {
  backConfig: 4,
  effectDuration: 0.3,
  elasticConfig: [1, 0.2],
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

const settings = { ...defaultSettings, ...settingsJson };

export { settings };
