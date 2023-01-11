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
  amountTime: 2,
  backConfig: 4,
  delayTime: 0.03,
  elasticConfig: [1, 0.2],
  effectDuration: 0.3,
  markers: false,
  rootMargin: 'top 90%',
  slowMoConfig: [0.7, 0.7],
  itemEffectDuration: 0.6,
  itemDelayTime: 0.6,
  itemMarkers: false,
  scaleDownFrom: 5,
  itemRootMargin: 'top 90%',
  coverColor: '#6785c1',
};

const settings = { ...defaultSettings, ...settingsJson };

export { settings };
