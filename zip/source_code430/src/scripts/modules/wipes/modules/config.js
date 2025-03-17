// config.js
export class WipeConfigManager {
  static getDefaultConfig() {
    return {
      coverColor: '#eaeaea', //  カバーの色
      rootMargin: 80, //  発火位置（％）。ターゲットが画面の上から80％の位置まで来たら発火する
      duration: 0.6, //  エフェクトに要する時間。0.3秒かけてカバーが展開し、0.3秒かけてカバーが除かれる
      delay: 0, //  遅延
      initialScale: 1.2, //  アイテムの初期倍率。1.2倍のサイズで出現し等倍に縮小する
      angle: 0, //  デフォルト, stripeの際の角度
      lines: 5, //  stripeを指定した際のデフォルトのストライプ本数
      division: 1, //  windmillを指定した際のデフォルトの扇の数
      rings: 1, //  rippleの際のデフォルトのリング数
    };
  }

  static mergeWithDefaults(options) {
    return { ...this.getDefaultConfig(), ...options };
  }
}
