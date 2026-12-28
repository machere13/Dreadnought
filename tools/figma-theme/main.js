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
figma.on('selectionchange', refresh);
figma.ui.onmessage = refresh;
