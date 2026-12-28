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
figma.showUI(__html__, { width: 360, height: 320 });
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
  if (source === 'button') return refresh();
  try {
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
