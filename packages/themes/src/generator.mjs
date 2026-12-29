import contract from './contract.mjs';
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
    const valid = validToken(key, value);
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
    Object.entries(expand(parseTheme(data).tokens))
      .sort()
      .map(([k, v]) => [prefix + k, v]),
  );
}

function rule(data, selectors) {
  const lines = Object.entries(themeStyle(data)).map(
    ([key, value]) => '  ' + key + ': ' + value + ';',
  );
  return [selectors.join(',\n') + ' {', ...lines, '}', ''].join('\n');
}
const dark = '[data-dreadnought-surface="dark"]';
const light = '[data-dreadnought-surface="light"]';
export function themeCss(data) {
  return rule(data, [':root', dark, light]);
}
export function parseThemePair(data) {
  if (data?.format !== 'dreadnought-themes-v1')
    throw Error('Нужны светлая и тёмная темы Dreadnought');
  return { format: data.format, dark: parseTheme(data.dark), light: parseTheme(data.light) };
}
export function themePairCss(data) {
  const pair = parseThemePair(data);
  return (
    rule(pair.dark, [':root:not([data-dreadnought-surface])', dark]) +
    '\n' +
    rule(pair.light, [light])
  );
}
const dependencies = new Map();
for (const [key, raw] of Object.entries(contract)) {
  for (const [, dep] of raw.matchAll(/var\(--dreadnought-([\w-]+)/g)) {
    if (!dependencies.has(dep)) dependencies.set(dep, []);
    dependencies.get(dep).push(key);
  }
}
function expand(tokens) {
  const result = { ...tokens };
  const queue = Object.keys(tokens);
  for (const name of queue) {
    for (const child of dependencies.get(name) ?? []) {
      if (Object.hasOwn(result, child)) continue;
      result[child] = contract[child];
      queue.push(child);
    }
  }
  return result;
}
function literal(key) {
  if (!Object.hasOwn(contract, key)) return;
  let raw = contract[key];
  const seen = new Set();
  while (raw) {
    if (seen.has(raw)) return;
    seen.add(raw);
    const ref = raw.match(/^var\(--dreadnought-([\w-]+)\)$/);
    if (!ref) break;
    raw = contract[ref[1]];
  }
  return raw;
}
function kind(key) {
  const raw = literal(key);
  if (!raw) return;
  if (/^(rgb\(|#|transparent|currentColor)/.test(raw)) return 'color';
  if (/^(calc\(|min\(|clamp\()/.test(raw) && !key.includes('z-index')) return 'length';
  if (raw.includes('sans-serif') || raw.includes('monospace')) return 'font';
  if (/^\d+(\.\d+)?(rem|px)$/.test(raw)) return 'length';
  if (key.startsWith('font-family-')) return 'font';
  if (/^\d+(\.\d+)?$/.test(raw)) return 'number';
}
function compatibleLiteral(key, value) {
  if (!Object.hasOwn(contract, key) || typeof value !== 'string') return false;
  if (value === contract[key] && /^var\(--dreadnought-[\w-]+\)$/.test(value)) return true;
  if (
    /^(button|pagination)-focus-offset$/.test(key) &&
    /^-\d+(\.\d+)?px$/.test(value) &&
    parseFloat(value) >= -100
  )
    return true;
  if (value === literal(key)) return true;
  if (key.startsWith('font-letter-spacing-')) return value === 'normal';
  if (key === 'button-icon-size') return value === '1em';
  return key === 'card-padding' && value === 'calc(var(--dreadnought-spacing-x4) * 1.5)';
}
function validToken(key, value) {
  if (typeof value !== 'string') return false;
  if (compatibleLiteral(key, value)) return true;
  if (key === 'button-radius' && value === '9999px') return true;
  switch (kind(key)) {
    case 'color':
      return /^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(value);
    case 'length':
      return /^\d+(\.\d+)?px$/.test(value) && parseFloat(value) <= (limits[key] ?? 10000);
    case 'number':
      return (
        /^\d+(\.\d+)?$/.test(value) &&
        Number(value) <= (key.includes('opacity') ? 1 : key.includes('line-height') ? 4 : 1000)
      );
    case 'font':
      return /^[\p{L}\d][\p{L}\d -]{0,62}(, (sans-serif|serif|monospace))?$/u.test(value);
    default:
      return false;
  }
}
export function palette(accent) {
  const result = generateTheme({ accent, radius: 8, padding: 12 }).tokens;
  return Object.fromEntries(Object.entries(result).filter(([key]) => key.startsWith('color-')));
}
function scaleTokens(pattern, scale) {
  const result = {};
  for (const [key, value] of Object.entries(contract)) {
    if (!pattern.test(key) || !/^\d+(\.\d+)?(rem|px)$/.test(value)) continue;
    const n = parseFloat(value) * (value.endsWith('rem') ? 16 : 1) * scale;
    result[key] = Math.round(n * 100) / 100 + 'px';
  }
  return result;
}
export function typography(size) {
  return scaleTokens(/^font-size-/, size / 14);
}
export function density(scale) {
  return scaleTokens(/^(spacing-|size-control-)/, scale);
}
export function rounding(radius) {
  return {
    'border-radius-x1': radius + 'px',
    'border-radius-panel': radius + 'px',
    'border-radius-compact': Math.round(radius * 0.75) + 'px',
    'border-radius-choice': Math.round(radius * 0.5) + 'px',
  };
}
export function editableTokens() {
  return Object.keys(contract)
    .filter((key) => kind(key))
    .sort();
}
export function importVariables(data) {
  if (data?.format !== 'dreadnought-variables-v1' || !Array.isArray(data.variables))
    throw Error('Нужен экспорт Figma Variables');
  const tokens = {},
    sources = {},
    skipped = [];
  for (const item of data.variables) {
    const mapped = String(item.web ?? '').match(/^(?:var\()?--dreadnought-([\w-]+)\)?$/);
    const key =
      mapped?.[1] ??
      String(item.name)
        .split('/')
        .pop()
        .replace(/^--dreadnought-/, '');
    const raw = item.value;
    let value;
    if (item.type === 'COLOR' && raw) {
      const channels = [raw.r, raw.g, raw.b, raw.a ?? 1];
      if (channels.every((n) => Number.isFinite(n) && n >= 0 && n <= 1)) {
        if (channels[3] === 1) channels.pop();
        value =
          '#' +
          channels
            .map((n) =>
              Math.round(n * 255)
                .toString(16)
                .padStart(2, '0'),
            )
            .join('');
      }
    } else if (item.type === 'FLOAT' && Number.isFinite(raw)) {
      const n = /^(button|pagination)-focus-offset$/.test(key) ? -Math.abs(raw) : raw;
      value = String(Math.round(n * 10000) / 10000) + (kind(key) === 'length' ? 'px' : '');
    } else if (item.type === 'STRING' && compatibleLiteral(key, raw)) {
      value = raw;
    } else if (item.type === 'STRING' && kind(key) === 'font' && typeof raw === 'string') {
      value = raw.replace(/^'([^']+)', system-ui, sans-serif$/, '$1, sans-serif');
    }
    if (!validToken(key, value)) {
      skipped.push(String(item.name));
      continue;
    }
    if (Object.hasOwn(tokens, key)) throw Error('Повторяется переменная ' + key);
    tokens[key] = value;
    sources[key] = item.id;
  }
  for (const item of data.variables) {
    if (typeof item.alias !== 'string') continue;
    const ref = item.alias.match(/^var\(--dreadnought-([\w-]+)\)$/)?.[1];
    const key = item.web?.match?.(/^var\(--dreadnought-([\w-]+)\)$/)?.[1];
    if (
      ref &&
      key &&
      Object.hasOwn(tokens, ref) &&
      Object.hasOwn(tokens, key) &&
      contract[key] === item.alias &&
      sources[key] === item.id
    )
      tokens[key] = item.alias;
  }
  return { theme: parseTheme({ version: 1, tokens, sources }), skipped };
}
