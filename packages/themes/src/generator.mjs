const prefix = '--dreadnought-';
const limits = {
  'button-radius': 100,
  'button-padding-x': 64,
  'button-padding-y': 48,
  'button-min-height': 120,
  'button-gap': 48,
  'button-compact-min-height': 120,
  'button-compact-padding-x': 64,
  'button-compact-padding-y': 48,
};
const colors =
  /^(button-(primary|secondary|outlined|ghosted)-(bg(-hover)?|fg|border-color)|color-(action-primary(-hover)?|text-on-action-primary|focus-ring))$/;

export function parseTheme(data) {
  if (
    data?.version !== 1 ||
    !data.tokens ||
    typeof data.tokens !== 'object' ||
    Array.isArray(data.tokens)
  )
    throw Error('Нужен JSON темы Dreadnought версии 1');
  const tokens = {};
  const sources = {};
  for (const [key, value] of Object.entries(data.tokens)) {
    const valid =
      typeof value === 'string' &&
      (colors.test(key)
        ? /^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(value)
        : Object.hasOwn(limits, key) &&
          /^\d+(\.\d+)?px$/.test(value) &&
          parseFloat(value) <= limits[key]);
    if (!valid) throw Error('Проверьте токен ' + key);
    tokens[key] = value;
    const source = data.sources?.[key];
    if (source !== undefined) {
      if (typeof source !== 'string' || !source.length || source.length > 256)
        throw Error('Некорректный источник ' + key);
      sources[key] = source;
    }
  }
  if (!Object.keys(tokens).length) throw Error('Нет подходящих токенов');
  return { version: 1, tokens, sources };
}

export function generateTheme({ accent, radius, padding }) {
  if (!/^#[a-f0-9]{6}$/i.test(accent)) throw Error('Нужен цвет #RRGGBB');
  const rgb = accent
    .slice(1)
    .match(/../g)
    .map((x) => parseInt(x, 16));
  const luminance = rgb.reduce((sum, c, i) => {
    const v = c / 255;
    return (
      sum + [0.2126, 0.7152, 0.0722][i] * (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
    );
  }, 0);
  const light = luminance > 0.179;
  const hover =
    '#' +
    rgb
      .map((c) =>
        Math.round(c * 0.88 + (light ? 255 : 0) * 0.12)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('');
  return parseTheme({
    version: 1,
    tokens: {
      'color-action-primary': accent,
      'color-action-primary-hover': hover,
      'color-text-on-action-primary': light ? '#000000' : '#ffffff',
      'button-primary-bg': accent,
      'button-primary-bg-hover': hover,
      'button-primary-border-color': accent,
      'button-primary-fg': light ? '#000000' : '#ffffff',
      'button-radius': radius + 'px',
      'button-padding-x': padding + 'px',
    },
  });
}

export function themeStyle(data) {
  return Object.fromEntries(
    Object.entries(parseTheme(data).tokens)
      .sort()
      .map(([k, v]) => [prefix + k, v]),
  );
}

export function themeCss(data) {
  const lines = Object.entries(themeStyle(data)).map(
    ([key, value]) => '  ' + key + ': ' + value + ';',
  );
  return [
    ':root,',
    '[data-dreadnought-surface="dark"],',
    '[data-dreadnought-surface="light"] {',
    ...lines,
    '}',
    '',
  ].join('\n');
}
