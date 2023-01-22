const getSettingsJson = async () => {
  try {
    const jsonSettings = await fetch('/settings.json').then(res => res.json());
    return jsonSettings;
  } catch {
    console.log('settings.jsonをルート直下に格納してください');
  }
};
const settingsJson = await getSettingsJson();

const defaultSettings = {
  textAmountTime: 2,
  backConfig: 4,
  coverColor: '#6785c1',
  textDelayTime: 0.03,
  elasticConfig: [1, 0.2],
  effectDuration: 0.3,
  itemMarkers: false,
  markers: false,
  rootMargin: 'top 90%',
  slowMoConfig: [0.7, 0.7],
  scaleDownFrom: 5,
  thumbnailDelayTime: 0.3,
};

const settings = { ...defaultSettings, ...settingsJson };

export { settings };
