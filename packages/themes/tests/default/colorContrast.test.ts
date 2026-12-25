import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const themeRoot = 'packages/themes/src/default/tokens';

function declarations(path: string): Map<string, string> {
  const css = readFileSync(resolve(themeRoot, path), 'utf8');
  return new Map(
    [...css.matchAll(/(--dreadnought-[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [
      name,
      value.trim(),
    ]),
  );
}

const tokens = new Map([
  ...declarations('global/sizing.tokens.css'),
  ...declarations('global/colors.tokens.css'),
  ...declarations('components/Controls/Button/sizing.tokens.css'),
  ...declarations('components/Controls/Button/colors.tokens.css'),
  ...declarations('components/Fields/Input/colors.tokens.css'),
  ...declarations('components/Fields/TextArea/colors.tokens.css'),
  ...declarations('components/Navigation/Tabs/colors.tokens.css'),
  ...declarations('components/DataDisplay/Badge/colors.tokens.css'),
  ...declarations('components/Surfaces/Card/colors.tokens.css'),
  ...declarations('components/DataDisplay/CodeBlock/colors.tokens.css'),
  ...declarations('components/Visualization/RadarChart/colors.tokens.css'),
  ...declarations('components/Overlays/Tooltip/colors.tokens.css'),
  ...declarations('components/Overlays/Popover/colors.tokens.css'),
  ...declarations('components/Fields/Select/colors.tokens.css'),
  ...declarations('components/Fields/TreeSelect/colors.tokens.css'),
  ...declarations('components/Fields/DatePicker/colors.tokens.css'),
  ...declarations('components/Fields/TimePicker/colors.tokens.css'),
]);

function color(name: string): number[] {
  const value = tokens.get(`--dreadnought-${name}`);
  if (!value) {
    throw new Error(`Missing color token: ${name}`);
  }
  const reference = value.match(/^var\((--dreadnought-[\w-]+)\)$/);
  if (reference) {
    return color(reference[1].replace('--dreadnought-', ''));
  }
  const channels = value.match(/^rgb\((\d+) (\d+) (\d+) \/ 100%\)$/);
  if (!channels) {
    throw new Error(`Unsupported color: ${name} = ${value}`);
  }
  return channels.slice(1).map(Number);
}

function luminance(channels: number[]): number {
  const linear = channels.map((channel) => {
    const normalized = channel / 255;
    return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
  });
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
}

function contrast(first: string, second: string): number {
  return ratio(color(first), color(second));
}

function ratio(first: number[], second: number[]) {
  const values = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

function borderWidth(name: string): number {
  const value = tokens.get(`--dreadnought-${name}`);
  if (!value) {
    throw new Error(`Missing size token: ${name}`);
  }
  const reference = value.match(/^var\((--dreadnought-[\w-]+)\)$/);
  if (reference) {
    return borderWidth(reference[1].replace('--dreadnought-', ''));
  }
  const pixels = value.match(/^(\d+(?:\.\d+)?)px$/);
  if (!pixels) {
    throw new Error(`Unsupported border width: ${name} = ${value}`);
  }
  return Number(pixels[1]);
}

describe('default dark theme contrast', () => {
  it('keeps translucent popup text readable even over a white page without blur', () => {
    for (const name of [
      'tooltip-bg',
      'popover-bg',
      'select-popup-bg',
      'treeselect-popup-bg',
      'datepicker-bg',
      'timepicker-bg',
    ]) {
      let value = tokens.get(`--dreadnought-${name}`)!;
      while (value?.startsWith('var(')) {
        value = tokens.get(value.slice(4, -1))!;
      }
      const channels = value?.match(/^rgb\((\d+) (\d+) (\d+) \/ (\d+(?:\.\d+)?)%\)$/);
      expect(channels, name).not.toBeNull();
      const alpha = Number(channels![4]) / 100;
      expect(alpha, name).toBeGreaterThan(0);
      if (name === 'tooltip-bg') expect(alpha).toBe(1);
      else expect(alpha, name).toBeLessThan(1);
      for (const backdrop of [0, 255]) {
        const surface = channels!
          .slice(1, 4)
          .map(Number)
          .map((channel) => channel * alpha + backdrop * (1 - alpha));
        for (const text of ['color-text-primary', 'color-text-placeholder']) {
          const ratio = (luminance(color(text)) + 0.05) / (luminance(surface) + 0.05);
          expect(ratio, `${name} / ${text} over ${backdrop}`).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  });

  it('keeps card and code surfaces darker than controls while preserving readable text', () => {
    for (const name of ['card-bg', 'code-block-bg']) {
      expect(luminance(color(name)), name).toBeLessThan(luminance(color('color-surface-default')));
      expect(luminance(color(name)), name).toBeGreaterThan(
        luminance(color('color-surface-canvas')),
      );
      expect(contrast('color-text-primary', name), name).toBeGreaterThanOrEqual(4.5);
      expect(contrast('color-text-placeholder', name), name).toBeGreaterThanOrEqual(4.5);
    }
  });
  it('keeps every Radar series visible on dark and scoped light surfaces', () => {
    expect(contrast('radar-chart-text', 'color-surface-canvas')).toBeGreaterThanOrEqual(4.5);
    for (let index = 1; index <= 6; index++) {
      expect(
        contrast(`radar-chart-series-${index}-color`, 'color-surface-canvas'),
      ).toBeGreaterThanOrEqual(3);
      expect(
        contrast(`radar-chart-series-${index}-color`, 'color-surface-default'),
      ).toBeGreaterThanOrEqual(3);
      expect(
        contrast(`color-chart-series-${index}-on-light`, 'color-surface-inverse'),
      ).toBeGreaterThanOrEqual(3);
    }
  });
  it('separates the canvas from the primary action and keeps its label readable', () => {
    expect(color('button-primary-bg')).toEqual([236, 236, 241]);
    expect(color('button-secondary-bg')).toEqual([53, 55, 62]);
    expect(contrast('color-surface-canvas', 'button-primary-focus-ring')).toBeGreaterThanOrEqual(3);
    expect(
      contrast('color-surface-inverse', 'button-primary-focus-halo-color'),
    ).toBeGreaterThanOrEqual(3);
    expect(contrast('color-surface-canvas', 'button-primary-bg')).toBeGreaterThanOrEqual(3);
    expect(contrast('button-primary-bg', 'button-primary-fg')).toBeGreaterThanOrEqual(4.5);
    expect(borderWidth('button-border-width')).toBeGreaterThan(0);
    expect(
      contrast('color-surface-canvas', 'button-secondary-border-color'),
    ).toBeGreaterThanOrEqual(3);
    expect(contrast('color-surface-canvas', 'button-outlined-border-color')).toBeGreaterThanOrEqual(
      3,
    );
    expect(contrast('button-secondary-bg', 'button-secondary-fg')).toBeGreaterThanOrEqual(4.5);
  });

  it('uses dark, distinguishable surfaces for fields, tabs and cards', () => {
    for (const name of ['input-bg', 'text-area-bg', 'tabs-list-bg']) {
      expect(Math.max(...color(name)), name).toBeLessThan(128);
      expect(contrast('color-surface-canvas', name), name).toBeGreaterThanOrEqual(1.2);
    }
    expect(contrast('card-bg', 'card-border')).toBeGreaterThanOrEqual(1.4);
    expect(contrast('tabs-list-bg', 'tabs-tab-bg-selected')).toBeGreaterThanOrEqual(1.5);
    expect(contrast('tabs-tab-bg-selected', 'tabs-tab-fg-selected')).toBeGreaterThanOrEqual(4.5);
    expect(contrast('input-bg', 'input-text')).toBeGreaterThanOrEqual(4.5);
    expect(contrast('text-area-bg', 'text-area-text')).toBeGreaterThanOrEqual(4.5);
    expect(contrast('input-bg', 'input-placeholder-text')).toBeGreaterThanOrEqual(4.5);
    expect(contrast('text-area-bg', 'text-area-placeholder-text')).toBeGreaterThanOrEqual(4.5);
  });
});

function lightColor(palette: Map<string, string>, name: string, depth = 0): number[] {
  const value = palette.get('--dreadnought-' + name);
  if (!value || depth > palette.size) throw Error('Invalid override ' + name);
  const reference = value.match(/^var\(--dreadnought-([\w-]+)\)$/);
  if (reference) return lightColor(palette, reference[1], depth + 1);
  if (!/^#([\da-f]{3}|[\da-f]{6})$/i.test(value)) throw Error('Invalid hex ' + name);
  const hex = value.length === 4 ? value.slice(1).replace(/./g, '$&$&') : value.slice(1);
  return [0, 2, 4].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
}

describe('light surfaces', () => {
  const palette = declarations('../light-surface.css');
  it('keeps heatmap labels readable at both ends of each gradient', () => {
    const heatmap = new Map([
      ...declarations('components/Visualization/Heatmap/heatmap.tokens.css'),
      ...palette,
    ]);
    for (const stop of ['low', 'high', 'negative', 'middle', 'positive']) {
      const text = stop === 'low' ? 'heatmap-low-text' : 'heatmap-text-on-light';
      expect(ratio(lightColor(heatmap, text), lightColor(heatmap, 'heatmap-' + stop)), stop)
        .toBeGreaterThanOrEqual(4.5);
    }
  });

  it('keeps translucent scatter points visible on a light panel', () => {
    const opacity = Number(palette.get('--dreadnought-scatter-chart-point-opacity'));
    const panel = lightColor(palette, 'color-surface-canvas');
    for (let index = 1; index <= 6; index++) {
      const point = color(`color-chart-series-${index}-on-light`).map(
        (channel, i) => channel * opacity + panel[i] * (1 - opacity),
      );
      expect(ratio(point, panel)).toBeGreaterThanOrEqual(3);
    }
  });

  it.each([
    ['color-text-primary', 'color-surface-canvas'],
    ['color-text-placeholder', 'color-surface-panel'],
    ['color-text-placeholder', 'color-surface-selected'],
    ['color-text-on-action-primary', 'color-action-primary'],
    ['color-text-on-action-secondary', 'color-action-secondary-hover'],
    ['color-status-error', 'color-surface-default'],
    ['color-status-success', 'color-surface-canvas'],
    ['color-status-info', 'color-surface-canvas'],
    ['color-status-warning', 'color-surface-canvas'],
    ['color-focus-ring', 'color-surface-canvas'],
    ['input-text', 'input-bg'],
    ['checkbox-checked-text', 'checkbox-checked-bg'],
    ['input-text', 'control-filled-bg'],
    ['select-text', 'control-filled-bg'],
    ['input-placeholder-text', 'input-bg'],
    ['select-placeholder', 'select-bg'],
    ['select-text', 'select-selected'],
    ['table-text', 'table-row-bg-selected'],
    ['table-header-text', 'table-header-bg'],
    ['modal-text', 'modal-bg'],
    ['form-error-color', 'card-bg'],
  ])('keeps %s readable on %s', (text, background) => {
    expect(
      ratio(lightColor(palette, text), lightColor(palette, background)),
    ).toBeGreaterThanOrEqual(4.5);
  });
  it('distinguishes the field boundary and focus ring', () => {
    for (const token of ['input-border-default', 'input-border-focus']) {
      expect(
        ratio(lightColor(palette, token), lightColor(palette, 'input-bg')),
      ).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('buttons on light surfaces', () => {
  const palette = declarations('../buttons-on-light.css');
  const white = [255, 255, 255];
  function rgb(key: string) {
    expect(tokens.has('--dreadnought-button-' + key)).toBe(true);
    return lightColor(palette, 'button-' + key);
  }
  it.each(['primary', 'secondary', 'outlined', 'ghosted'])(
    'keeps %s labels readable',
    (variant) => {
      const fg = rgb(variant + '-fg');
      const bg = variant === 'outlined' || variant === 'ghosted' ? white : rgb(variant + '-bg');
      expect(ratio(fg, bg)).toBeGreaterThanOrEqual(4.5);
      expect(ratio(fg, rgb(variant + '-bg-hover'))).toBeGreaterThanOrEqual(4.5);
    },
  );
  it('distinguishes submit, borders and focus from white', () => {
    for (const key of [
      'primary-bg',
      'outlined-border-color',
      'secondary-border-color',
      'focus-ring',
      'primary-focus-ring',
    ]) {
      expect(ratio(rgb(key), white), key).toBeGreaterThanOrEqual(3);
    }
  });
});
