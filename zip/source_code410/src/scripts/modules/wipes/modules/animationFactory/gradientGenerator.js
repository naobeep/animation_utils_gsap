// gradientGenerator.js
export class GradientGenerator {
  constructor(config) {
    this.config = config;
  }

  generateGradient(props) {
    switch (props.type) {
      case 'stripe':
        return new StripeGradient(this.config).generate(props);
      case 'windmill':
        return new WindmillGradient(this.config).generate(props);
      case 'ripple':
        return new RippleGradient(this.config).generate(props);
      default:
        return new StripeGradient(this.config).generate(props);
    }
  }

  getGradientType(type) {
    if (type === 'stripe') return 'linear-gradient';
    if (type === 'ripple') return 'radial-gradient';
    if (type === 'windmill') return 'conic-gradient';
    return 'linear-gradient';
  }
}

class BaseGradient {
  constructor(config) {
    this.config = config;
  }

  createInitialProps() {
    return {
      initial: '',
      reveal: '',
      hide: '',
    };
  }

  generate() {
    throw new Error('Method must be implemented');
  }

  formatGradient(value) {
    return value.trim();
  }
}

class StripeGradient extends BaseGradient {
  generate(props) {
    const gradientProps = this.createInitialProps();
    gradientProps.initial = `${props.angle}deg, transparent 0%, transparent 0%`;
    gradientProps.reveal = `${props.angle}deg, transparent 0%, transparent 0%`;
    gradientProps.hide = `${props.angle}deg,`;

    for (let j = 0; j < props.lines; j++) {
      const segments = this.generateSegments(props.step, j);
      gradientProps.initial += segments.initial;
      gradientProps.reveal += segments.reveal;
      gradientProps.hide += segments.hide;
    }

    return gradientProps;
  }

  generateSegments(step, index) {
    const start = step * index;
    const end = step * (index + 1);
    const { coverColor } = this.config;

    return {
      initial: `, ${coverColor} ${start}%, ${coverColor} ${start}%, transparent ${start}%, transparent ${end}%`,
      reveal: `, ${coverColor} ${start}%, ${coverColor} ${end}%, transparent ${end}%, transparent ${end}%`,
      hide: ` transparent ${start}%, transparent ${end}%, ${coverColor} ${end}%, ${coverColor} ${end}%,`,
    };
  }
}

class WindmillGradient extends BaseGradient {
  generate(props) {
    const SECTOR_ANGLE = 360 / props.division;
    const gradientProps = this.createInitialProps();
    gradientProps.initial = 'transparent 0deg, transparent 0deg';
    gradientProps.reveal = 'transparent 0deg, transparent 0deg';
    gradientProps.hide = '';

    for (let j = 0; j < props.division; j++) {
      const segments = this.generateSegments(SECTOR_ANGLE, j);
      gradientProps.initial += segments.initial;
      gradientProps.reveal += segments.reveal;
      gradientProps.hide += segments.hide;
    }

    return gradientProps;
  }

  generateSegments(sectorAngle, index) {
    const start = sectorAngle * index;
    const end = sectorAngle * (index + 1);
    const { coverColor } = this.config;

    return {
      initial: `, ${coverColor} ${start}deg, ${coverColor} ${start}deg, transparent ${start}deg, transparent ${end}deg`,
      reveal: `, ${coverColor} ${start}deg, ${coverColor} ${end}deg, transparent ${end}deg, transparent ${end}deg`,
      hide: ` transparent ${start}deg, transparent ${end}deg, ${coverColor} ${end}deg, ${coverColor} ${end}deg,`,
    };
  }
}

class RippleGradient extends BaseGradient {
  generate(props) {
    const gradientProps = this.createInitialProps();
    const { coverColor } = this.config;
    const rings = props.rings || 1; // Get rings from props or default to 1

    // Calculate percentage steps for each ring
    const step = 100 / rings;

    // Initial state - all rings are collapsed to 0%
    let initialGradient = 'circle at center';
    for (let i = 0; i < rings; i++) {
      const start = step * i;
      initialGradient += `,
      ${coverColor} ${start}%,
      ${coverColor} ${start}%,
      transparent ${start}%,
      transparent ${start + step}%`;
    }

    // Revealed state - all rings are expanded
    let revealGradient = 'circle at center';
    for (let i = 0; i < rings; i++) {
      const start = step * i;
      revealGradient += `,
      ${coverColor} ${start}%,
      ${coverColor} ${start + step}%,
      transparent ${start + step}%,
      transparent ${start + step}%`;
    }

    // Hide animation start state
    let hideFromGradient = 'circle at center';
    for (let i = 0; i < rings; i++) {
      const start = step * i;
      hideFromGradient += `,
      transparent ${start}%,
      transparent ${start}%,
      ${coverColor} ${start}%,
      ${coverColor} ${start + step}%`;
    }

    // Hide animation end state
    let hideToGradient = 'circle at center';
    for (let i = 0; i < rings; i++) {
      const start = step * i;
      hideToGradient += `,
      transparent ${start}%,
      transparent ${start + step}%,
      ${coverColor} ${start + step}%,
      ${coverColor} ${start + step}%`;
    }

    return {
      initial: this.formatGradient(initialGradient),
      reveal: this.formatGradient(revealGradient),
      hideFrom: this.formatGradient(hideFromGradient),
      hideTo: this.formatGradient(hideToGradient),
    };
  }
}
