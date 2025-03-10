export class AnimationType {
  constructor(type, params) {
    this.type = type;
    this.params = params;
  }

  static stripe(num, params) {
    return new AnimationType({
      type: 'stripe',
      lines: num,
      step: 100 / num,
      ...params,
    });
  }

  static windmill(num, params) {
    return new AnimationType({
      type: 'windmill',
      division: num,
      ...params,
    });
  }

  static ripple(params) {
    return new AnimationType({
      type: 'ripple',
      rings: params.rings || 1,
      ...params,
    });
  }

  static default(params) {
    return new AnimationType({
      type: 'stripe',
      lines: 1,
      step: 100,
      ...params,
    });
  }

  getConfig() {
    return this.type;
  }
}
