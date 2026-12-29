function extract(selection, file) {
  const tokens = {},
    sources = {},
    warnings = [];
  function put(node, key, value) {
    if (value === undefined) return;
    if (key in tokens && tokens[key] !== value)
      throw Error('Разные значения ' + key + '. Выберите один набор Button');
    tokens[key] = value;
    sources[key] = (file || 'local') + '/' + node.id;
  }
  function paint(node, paints) {
    if (!Array.isArray(paints)) {
      warnings.push(node.name + ': смешанная заливка');
      return;
    }
    const visible = paints.filter((p) => p.visible !== false);
    if (!visible.length) return '#00000000';
    if (visible.length !== 1 || visible[0].type !== 'SOLID') {
      warnings.push(node.name + ': нужна однотонная заливка');
      return;
    }
    const p = visible[0],
      c = p.color;
    const channels = [c.r, c.g, c.b];
    if (p.opacity < 1) channels.push(p.opacity);
    return (
      '#' +
      channels
        .map((x) =>
          Math.round(x * 255)
            .toString(16)
            .padStart(2, '0'),
        )
        .join('')
    );
  }
  for (const root of selection) {
    const nodes = root.type === 'COMPONENT_SET' ? root.children : [root];
    for (const node of nodes) {
      if (!['COMPONENT', 'INSTANCE'].includes(node.type)) {
        warnings.push(node.name + ': выберите компонент');
        continue;
      }
      const props = {};
      for (const [key, value] of Object.entries(node.variantProperties || {}))
        props[key.toLowerCase()] = String(value).toLowerCase();
      const family =
        root.type === 'COMPONENT_SET'
          ? root.name
          : node.parent && node.parent.type === 'COMPONENT_SET'
            ? node.parent.name
            : node.name;
      const variant = props.variant || props.type || family.toLowerCase().split('/').pop();
      if (!['primary', 'secondary', 'outlined', 'ghosted'].includes(variant)) {
        warnings.push(node.name + ': неизвестный вариант');
        continue;
      }
      const base = 'button-' + variant + '-';
      const state = props.state || 'default';
      if (!['default', 'normal', 'hover'].includes(state)) {
        warnings.push(node.name + ': состояние пропущено');
        continue;
      }
      const compact = props.size === 'compact';
      if (!['default', 'compact', 'medium'].includes(props.size || 'default')) {
        warnings.push(node.name + ': размер пропущен');
        continue;
      }
      if (!compact) {
        put(node, base + (state === 'hover' ? 'bg-hover' : 'bg'), paint(node, node.fills));
        if (state !== 'hover') {
          const labels = node.findAll((n) => n.type === 'TEXT' && n.visible);
          if (labels.length === 1) put(labels[0], base + 'fg', paint(labels[0], labels[0].fills));
          else warnings.push(node.name + ': проверьте структуру подписи вручную');
          put(node, base + 'border-color', paint(node, node.strokes));
          if (typeof node.cornerRadius === 'number')
            put(node, 'button-radius', node.cornerRadius + 'px');
          else warnings.push(node.name + ': разные радиусы углов');
        }
      }
      if (state === 'hover') continue;
      const size = compact ? 'button-compact-' : 'button-';
      if (node.layoutMode === 'HORIZONTAL') {
        if (node.paddingLeft === node.paddingRight)
          put(node, size + 'padding-x', node.paddingLeft + 'px');
        else warnings.push(node.name + ': разные горизонтальные отступы');
        if (node.paddingTop === node.paddingBottom)
          put(node, size + 'padding-y', node.paddingTop + 'px');
        else warnings.push(node.name + ': разные вертикальные отступы');
        if (!compact && node.itemSpacing >= 0) put(node, 'button-gap', node.itemSpacing + 'px');
      }
      if (typeof node.minHeight === 'number') put(node, size + 'min-height', node.minHeight + 'px');
    }
  }
  if (!Object.keys(tokens).length)
    throw Error('Выберите Button/primary или набор с Variant и State');
  return { version: 1, tokens, sources, warnings };
}
function figmaValue(key, value) {
  if (typeof value !== 'string') return;
  if (/^#[\da-f]{6}([\da-f]{2})?$/i.test(value)) {
    const [r, g, b, a = 1] = value
      .slice(1)
      .match(/../g)
      .map((x) => parseInt(x, 16) / 255);
    return { type: 'COLOR', value: { r, g, b, a } };
  }
  if (/^-?\d+(\.\d+)?(px|rem)?$/.test(value)) {
    const n = parseFloat(value) * (value.endsWith('rem') ? 16 : 1);
    if (Number.isFinite(n))
      return {
        type: 'FLOAT',
        value: /^(button|pagination)-focus-offset$/.test(key) ? Math.abs(n) : n,
      };
  }
  if (value.length && value.length <= 512 && !/[;{}]/.test(value) && !value.startsWith('var('))
    return { type: 'STRING', value };
}
function orderedTokens(tokens) {
  const sorted = new Map();
  const visiting = new Set();
  function visit(key) {
    if (sorted.has(key)) return;
    if (visiting.has(key)) throw Error('Циклическая ссылка в теме');
    visiting.add(key);
    const ref = /^var\(--dreadnought-([\w-]+)\)$/.exec(tokens[key]);
    if (ref && Object.prototype.hasOwnProperty.call(tokens, ref[1])) visit(ref[1]);
    sorted.set(key, ref && ref[1]);
    visiting.delete(key);
  }
  for (const key of Object.keys(tokens).sort()) visit(key);
  return sorted;
}
function displayValue(value) {
  if (value && typeof value === 'object')
    return (
      '#' +
      [value.r, value.g, value.b, value.a === undefined ? 1 : value.a]
        .map((n) => ('0' + Math.round(n * 255).toString(16)).slice(-2))
        .join('')
    );
  return String(value);
}
async function buildPlan({ data, mode, target }) {
  if (
    !data ||
    data.format !== 'dreadnought-themes-v1' ||
    !['dark', 'light'].includes(mode) ||
    !['copy', 'linked'].includes(target)
  )
    throw Error('Выберите JSON из генератора тем');
  const theme = data[mode];
  if (
    !theme ||
    theme.version !== 1 ||
    !theme.tokens ||
    typeof theme.tokens !== 'object' ||
    Array.isArray(theme.tokens)
  )
    throw Error('Не найдены токены темы');
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  const variables = await figma.variables.getLocalVariablesAsync();
  const byId = new Map(variables.map((v) => [v.id, v]));
  const groups = new Map(collections.map((c) => [c.id, c]));
  const name = 'Dreadnought Theme / ' + (mode === 'dark' ? 'Dark' : 'Light');
  const copies = collections.filter((c) => c.name === name);
  const copy = copies[0];
  if (
    target === 'copy' &&
    copy &&
    (copies.length !== 1 || copy.getPluginData('themeMode') !== mode)
  )
    throw Error('Имя «' + name + '» уже занято другой коллекцией');
  const existing = new Map(
    variables.filter((v) => copy && v.variableCollectionId === copy.id).map((v) => [v.name, v]),
  );
  const rows = [],
    used = new Set();
  const types = new Map();
  for (const [key, ref] of orderedTokens(theme.tokens)) {
    if (!/^[a-z][a-z0-9-]{0,150}$/.test(key)) throw Error('Некорректное имя токена');
    let variable,
      collection = copy,
      modeId = copy && copy.defaultModeId;
    const skip = (reason) => rows.push({ key, reason });
    if (target === 'linked') {
      const source = theme.sources && theme.sources[key];
      const parts = typeof source === 'string' ? source.split('/') : [];
      if (parts.length !== 3) {
        skip('Нет привязки');
        continue;
      }
      if (parts[0] !== (fileKey || 'local')) {
        skip('Другой файл');
        continue;
      }
      variable = byId.get(parts[1]);
      collection = variable && groups.get(variable.variableCollectionId);
      modeId = parts[2];
      if (!collection || !collection.modes.some((m) => m.modeId === modeId)) {
        skip('Источник недоступен');
        continue;
      }
      if (used.has(source)) throw Error('Несколько токенов привязаны к одной переменной');
      used.add(source);
    } else {
      variable = existing.get(key);
      if (variable && variable.getPluginData('themeToken') !== key) {
        skip('Имя занято');
        continue;
      }
    }
    const before = variable && variable.valuesByMode[modeId];
    if (before && before.type === 'VARIABLE_ALIAS') {
      if (
        target === 'copy' &&
        ref &&
        types.has(ref) &&
        existing.has(ref) &&
        existing.get(ref).id === before.id
      ) {
        types.set(key, variable.resolvedType);
        continue;
      }
      skip('Ссылка сохранена');
      continue;
    }
    const next =
      ref && target === 'copy' && types.has(ref)
        ? { type: types.get(ref), ref, value: '→ ' + ref }
        : figmaValue(key, theme.tokens[key]);
    if (!next) {
      skip(ref ? 'Нет доступной переменной для ссылки' : 'Нет прямого значения');
      continue;
    }
    if (variable && (variable.resolvedType !== next.type || before === undefined)) {
      skip('Несовместимый тип или режим');
      continue;
    }
    types.set(key, next.type);
    if (variable && !next.ref && displayValue(before) === displayValue(next.value)) continue;
    const destination = collection
      ? collection.name + ' / ' + collection.modes.find((m) => m.modeId === modeId).name
      : name;
    rows.push({
      key,
      destination,
      variableName: variable ? variable.name : key,
      id: variable && variable.id,
      modeId,
      before,
      next,
    });
  }
  return { rows, byId, copy, name, mode, existing };
}
function writePlan(plan) {
  const rollback = [];
  let collection = plan.copy;
  try {
    for (const row of plan.rows) {
      if (row.reason) continue;
      let variable = plan.byId.get(row.id);
      if (!variable) {
        if (!collection) {
          collection = figma.variables.createVariableCollection(plan.name);
          rollback.push(() => collection.remove());
          collection.setPluginData('themeMode', plan.mode);
        }
        variable = figma.variables.createVariable(row.key, collection, row.next.type);
        rollback.push(() => variable.remove());
        variable.setPluginData('themeToken', row.key);
        variable.setVariableCodeSyntax('WEB', 'var(--dreadnought-' + row.key + ')');
      } else rollback.push(() => variable.setValueForMode(row.modeId, row.before));
      const value = row.next.ref
        ? figma.variables.createVariableAlias(plan.existing.get(row.next.ref))
        : row.next.value;
      variable.setValueForMode(row.modeId || collection.defaultModeId, value);
      plan.existing.set(row.key, variable);
    }
    figma.commitUndo();
  } catch (error) {
    let incomplete = false;
    for (const undo of rollback.reverse()) {
      try {
        undo();
      } catch {
        incomplete = true;
      }
    }
    if (incomplete) throw Error('Не удалось отменить все изменения. Проверьте переменные в Figma.');
    throw error;
  }
}
let pending;
async function syncTheme(message, revision) {
  const apply = message.action === 'apply';
  const input = apply ? pending : message;
  pending = undefined;
  if (!input || (apply && message.ticket !== input.ticket))
    throw Error('Сначала проверьте изменения');
  const plan = await buildPlan(input);
  if (request !== revision) return;
  const signature = JSON.stringify(plan.rows);
  const changes = plan.rows.filter((row) => !row.reason);
  if (apply) {
    if (signature !== input.signature)
      throw Error('Переменные изменились. Обновите список изменений.');
    writePlan(plan);
    figma.ui.postMessage({ applied: changes.length });
    return;
  }
  if (changes.length)
    pending = {
      data: input.data,
      mode: input.mode,
      target: input.target,
      signature,
      ticket: revision,
    };
  const lines = changes.map(
    (row) =>
      row.destination +
      ' / ' +
      row.variableName +
      '\n' +
      row.key +
      '   ' +
      (row.id ? displayValue(row.before) : 'Создать') +
      ' → ' +
      displayValue(row.next.value),
  );
  const skipped = plan.rows.filter((row) => row.reason).map((row) => row.key + ' — ' + row.reason);
  figma.ui.postMessage({
    ticket: revision,
    lines,
    skipped,
    local: !fileKey && input.target === 'linked',
  });
}
figma.showUI(__html__, { width: 440, height: 530 });
let fileKey;
try {
  fileKey = figma.fileKey;
} catch {
  fileKey = undefined;
}
function refresh() {
  try {
    figma.ui.postMessage(extract(figma.currentPage.selection, fileKey));
  } catch (error) {
    figma.ui.postMessage({ error: error.message });
  }
}
let request = 0;
let source = 'button';
figma.on('selectionchange', () => {
  if (source === 'button') refresh();
});
figma.ui.onmessage = async (message = {}) => {
  const revision = ++request;
  source = message.source || 'button';
  if (source === 'sync' && message.action === 'reset') {
    pending = undefined;
    return;
  }
  if (source !== 'sync') pending = undefined;
  if (source === 'button') return refresh();
  try {
    if (source === 'sync') return await syncTheme(message, revision);
    const collections = await figma.variables.getLocalVariableCollectionsAsync();
    const choices = collections.flatMap((c) =>
      c.modes.map((m) => ({ collection: c.id, mode: m.modeId, label: c.name + ' / ' + m.name })),
    );
    if (!choices.length) throw Error('В файле нет локальных коллекций');
    const library = collections.filter((c) =>
      /^Dreadnought \/ (Global$|Components \/ )/.test(c.name),
    );
    if (library.length > 1)
      choices.push({ label: 'Dreadnought / Все основные коллекции (по умолчанию)', library: true });
    const choice = choices[message.index || 0];
    const all = await figma.variables.getLocalVariablesAsync();
    const byId = new Map(all.map((v) => [v.id, v]));
    const active = choice.library
      ? null
      : collections
          .find((c) => c.id === choice.collection)
          .modes.find((m) => m.modeId === choice.mode);
    function resolve(v, seen) {
      if (!v || seen.has(v.id)) return;
      seen.add(v.id);
      const collection = collections.find((c) => c.id === v.variableCollectionId);
      if (!collection) return;
      const mode =
        (active && collection.modes.find((m) => m.name === active.name)) ||
        collection.modes.find((m) => m.modeId === collection.defaultModeId);
      const value = v.valuesByMode[mode.modeId];
      if (value && value.type === 'VARIABLE_ALIAS') return resolve(byId.get(value.id), seen);
      return value;
    }
    function alias(v) {
      const collection = collections.find((c) => c.id === v.variableCollectionId);
      const raw = v.valuesByMode[choice.mode || collection.defaultModeId];
      if (!raw || raw.type !== 'VARIABLE_ALIAS') return;
      const target = byId.get(raw.id);
      if (target && target.codeSyntax) return target.codeSyntax.WEB;
    }
    const variables = all
      .filter((v) =>
        choice.library
          ? library.some((c) => c.id === v.variableCollectionId)
          : v.variableCollectionId === choice.collection,
      )
      .map((v) => ({
        id: [
          fileKey || 'local',
          v.id,
          choice.mode || library.find((c) => c.id === v.variableCollectionId).defaultModeId,
        ].join('/'),
        name: v.name,
        web: v.codeSyntax && v.codeSyntax.WEB,
        alias: alias(v),
        type: v.resolvedType,
        value: resolve(v, new Set()),
      }));
    if (request === revision)
      figma.ui.postMessage({
        format: 'dreadnought-variables-v1',
        variables,
        choices,
        index: message.index || 0,
      });
  } catch (error) {
    if (request === revision) figma.ui.postMessage({ error: error.message });
  }
};
