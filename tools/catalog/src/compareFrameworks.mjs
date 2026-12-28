import { readFileSync, writeFileSync } from 'node:fs';
import { controls, charts } from './adapterContracts.mjs';
const catalog = JSON.parse(readFileSync(new URL('../dist/catalog.json', import.meta.url), 'utf8'));
const native = {
  Mark: ['color'],
  Button: ['onClick', 'type', 'name', 'value', 'href', 'target', 'tabIndex'],
  Switch: [
    'checked',
    'defaultChecked',
    'disabled',
    'required',
    'name',
    'value',
    'onChange',
    'onBlur',
  ],
  Icon: ['aria-label'],
};
const both = (name) => [name, name];
const model = {
  value: ['modelValue', 'value'],
  onValueChange: ['update:modelValue', 'valueChange'],
};
const tableEvents = {
  onChange: both('tableChange'),
  onRow: both('rowProps'),
  onHeaderRow: both('headerRowProps'),
};
const names = {
  Alert: { action: ['action', 'default'], icon: ['icon', '[dnNoticeIcon]'] },
  Empty: { action: ['action', 'default'], icon: ['icon', '[dnEmptyIcon]'] },
  Badge: { children: both('default') },
  Card: {
    actions: ['actions', '[dnActions]'],
    footer: ['footer', '[dnFooter]'],
    cover: ['cover', '[dnCover]'],
    extra: ['extra', '[dnExtra]'],
  },
  Table: tableEvents,
  DataGrid: tableEvents,
  CrudView: { onSave: both('saveRecord'), onDelete: both('deleteRecord') },
  Form: { onFinish: both('save') },
  FormView: { onSubmit: both('submitAction') },
  Cascader: {
    id: both('triggerId'),
    'aria-label': both('label'),
    'aria-labelledby': both('labelledBy'),
    ...model,
    onOpenChange: both('openChange'),
  },
  TreeSelect: {
    ...model,
    onOpenChange: both('openChange'),
    onExpandedKeysChange: both('expandedKeysChange'),
  },
  Transfer: model,
  List: {
    renderDescription: ['description', 'descriptionTemplate'],
    renderItem: ['item', 'itemTemplate'],
    renderActions: ['actions', 'actionsTemplate'],
    loadingContent: ['loading', 'loadingTemplate'],
    emptyContent: ['empty', 'emptyTemplate'],
  },
  MarkdownPreview: { value: both('source') },
  FilterBar: model,
  MarkdownEditor: { ...model, onPreviewChange: both('previewChange') },
  DatePicker: {
    value: model.value,
    onChange: model.onValueChange,
    onOpenChange: both('openChange'),
  },
  TimePicker: {
    value: model.value,
    onChange: model.onValueChange,
    onOpenChange: both('openChange'),
  },
  Menu: {
    onOpenKeysChange: both('openKeysChange'),
    selectedValue: both('value'),
    onAction: both('selectItem'),
  },
  Dropdown: {
    children: ['trigger', '[dnTrigger]'],
    selectedValue: both('value'),
    onAction: both('selectItem'),
    onOpenChange: both('openChange'),
  },
  Popconfirm: {
    children: ['trigger', '[dnTrigger]'],
    onConfirm: both('confirmAction'),
    confirmLabel: both('confirmText'),
    cancelLabel: both('cancelText'),
  },
  Popover: {
    children: ['trigger', '[dnTrigger]'],
    content: both('default'),
    onOpenChange: both('openChange'),
  },
  Tooltip: {
    children: ['trigger', '[dnTrigger]'],
    content: both('description'),
    onOpenChange: both('openChange'),
  },
  Toast: {
    action: ['action', 'default'],
    icon: ['icon', '[dnNoticeIcon]'],
    closeIcon: ['closeIcon', '[dnNoticeClose]'],
    onOpenChange: ['update:open', 'openChange'],
  },
  Splitter: {
    primary: ['first', '[dnFirst]'],
    secondary: both('default'),
    onResizeEnd: both('resizeEnd'),
    onSizeChange: both('sizeChange'),
  },
  Pagination: { onChange: ['change', 'pageChange'] },
  CodeBlock: { onCopy: both('copied'), onCopyError: both('copyError') },
  Tabs: { children: both('panel'), onValueChange: both('valueChange') },
  Steps: { onChange: both('currentChange') },
  Slider: { onValueChange: both('valueChange') },
  Accordion: {
    children: both('panel'),
    value: both('expanded'),
    defaultValue: both('defaultExpanded'),
    onValueChange: both('expandedChange'),
  },
  Tree: {
    expandedKeys: both('expanded'),
    checkedKeys: both('checked'),
    onExpandedKeysChange: both('expandedChange'),
    onCheckedKeysChange: both('checkedChange'),
    onSelectedKeysChange: both('selectedKeysChange'),
  },
  CommandPalette: {
    children: both('trigger'),
    onSelect: both('commandSelected'),
    onOpenChange: both('openChange'),
    onQueryChange: both('queryChange'),
  },
  Modal: { children: both('trigger'), onOpenChange: both('openChange') },
  Drawer: { children: both('trigger'), onOpenChange: both('openChange') },
  FloatingPanel: { children: both('trigger'), onOpenChange: both('openChange') },
  Select: { ...model, onOpenChange: both('openChange') },
  BarChart: { onVisibleSeriesChange: both('visibilityChange') },
  RadarChart: { onVisibleSeriesChange: both('visibilityChange') },
  LineChart: { onVisibleSeriesChange: both('visibilityChange') },
  ScatterChart: { onVisibleSeriesChange: both('visibilityChange') },
  PieChart: { onVisibleItemsChange: both('visibilityChange') },
  Treemap: { onRootChange: both('rootChange') },
  Button: { onClick: ['click', 'dnActivate'], tabIndex: ['tabindex', 'tabindex'] },
  Switch: {
    checked: ['modelValue', 'checked'],
    onChange: ['update:modelValue', 'checkedChange'],
    onBlur: ['blur', 'controlBlur'],
  },
  Icon: { 'aria-label': ['label', 'label'] },
};
function describe(binding, component) {
  if (!binding) return null;
  const fields = {};
  for (const [i, contract] of binding.contracts.entries()) {
    for (const [j, variant] of (contract.variants ?? []).entries()) {
      for (const p of variant.properties) {
        if (p.type === 'undefined' || p.type === 'never') continue;
        if (p.origin === 'dependency' && !native[component]?.includes(p.name)) continue;
        (fields[p.name] ??= []).push({
          contract: i,
          variant: j,
          type: p.type,
          required: !p.optional,
          kind: p.kind,
          origin: p.origin,
        });
      }
    }
  }
  return {
    id: binding.id,
    fields,
    defaults: binding.defaults,
    slots: binding.slots ?? [],
    constraints: binding.constraints,
  };
}
function differs(a, b, key) {
  const values = (fields) => [...new Set(fields.map((p) => p[key]))].sort();
  return JSON.stringify(values(a)) !== JSON.stringify(values(b));
}
const frameworks = ['vue', 'angular'];
const entries = catalog.entries
  .filter((e) => e.id.startsWith('component:'))
  .map((e) => {
    const byId = new Map(e.bindings.map((b) => [b.id, b]));
    const bindings = e.bindings
      .filter((b) => b.framework === 'react')
      .map((b) => {
        const source = describe(b, e.name);
        const targets = frameworks.map((fw, index) => {
          const target = describe(byId.get(b.id.replace(/^react-/, fw + '-')), e.name);
          const mapping = Object.keys(source.fields).map((key) => {
            const ui = b.id === 'react-ui';
            const composition = ui && key === 'children' && charts.includes(e.name);
            const name = composition ? 'renderParts' : (names[e.name]?.[key]?.[index] ?? key);
            const path = b.id + '.' + key;
            if (!target) return { path, status: 'missing-binding' };
            if (ui && key === 'ref' && controls.includes(e.name))
              return {
                path,
                target: target.id + '.getControl()',
                status: 'instance-method',
                flags: e.name === 'TreeSelect' ? ['trigger-button'] : [],
              };
            if (ui && fw === 'angular' && e.name === 'Button') {
              if (['name', 'value', 'target'].includes(key))
                return { path, target: 'host.' + key, status: 'native-attribute' };
              if (key === 'icon') return { path, target: 'dn-icon', status: 'projection' };
            }
            if (target.slots.includes(name))
              return { path, target: target.id + '.slots.' + name, status: 'slot' };
            if (!Object.hasOwn(target.fields, name)) return { path, status: 'unmatched' };
            const a = source.fields[key],
              z = target.fields[name];
            const flags = [];
            if (a.length !== z.length) flags.push('variants');
            if (differs(a, z, 'required')) flags.push('required');
            if (differs(a, z, 'type')) flags.push('type');
            if (JSON.stringify(source.defaults?.[key]) !== JSON.stringify(target.defaults?.[name]))
              flags.push('default');
            return {
              path,
              target: target.id + '.' + name,
              status: composition ? 'dom-composition' : name === key ? 'same-name' : 'alias',
              flags,
            };
          });
          return { fw, target, mapping };
        });
        return { source, targets };
      });
    return { name: e.name, bindings };
  });
const lines = [
  '# Сопоставление API по каталогу',
  '',
  'После генерации каталога запустите `node tools/catalog/src/compareFrameworks.mjs`. Файл `tools/catalog/dist/framework-comparison.json` содержит пути свойств, варианты типов, обязательность, значения по умолчанию, ограничения привязок и слоты.',
  '',
  'В таблице перечислены имена из основного React UI, для которых в соответствующем UI не найдено одноимённого свойства, слота или известного аналога. Последняя колонка считает привязки React без прямой пары по идентификатору, включая хуки и составные части. Числа приведены в порядке Vue / Angular.',
  '',
  'Это список для ручной проверки. Свойства с единственным типом undefined или never исключены. Нативные атрибуты HTML, проекция содержимого и события могут передаваться напрямую. Из унаследованных свойств отдельно проверяются основные атрибуты Button, Switch и Icon. Совпадение имени не подтверждает поведение.',
  '',
  'Отдельные механизмы проверяет режим PARITY_CONTRACTS=1 у hydrateExamples.mjs. На пяти компонентах getControl() даёт доступ к элементу после монтирования. TreeSelect возвращает кнопку открытия, тогда как React типизирует ref как input. У Slider фокус получает вложенный ползунок. В Angular атрибуты name, value и target принадлежат самому элементу Button, иконку передают через dn-icon.',
  '',
  'Для 14 графиков renderParts получает готовые DOM-узлы. Проверена возможность оставить область графика и обернуть её своим элементом. В React children поддерживает составные компоненты. Проверка не доказывает эквивалентность произвольных композиций.',
  '',
  '| Компонент | Vue | Angular | Привязки без пары |',
  '| --- | --- | --- | --- |',
];
for (const { name, bindings } of entries) {
  const main = bindings.find((b) => b.source.id === 'react-ui');
  if (!main) throw Error('Missing react-ui for ' + name);
  const missing = main.targets.map(
    (t) =>
      t.mapping
        .filter((m) => m.status.startsWith('missing') || m.status === 'unmatched')
        .map((m) => m.path.slice(9))
        .join(', ') || '—',
  );
  lines.push(
    '| ' +
      [
        name,
        ...missing,
        frameworks.map((_, i) => bindings.filter((b) => !b.targets[i].target).length).join(' / '),
      ].join(' | ') +
      ' |',
  );
}
lines.push(
  '',
  '## События основного UI',
  '',
  'В первом столбце событий указаны параметры React с префиксом on. Среди них могут быть функции настройки разметки. Для Vue и Angular перечислены события, объявленные в исходниках. Порядок имён не означает соответствия. Типы аргументов и порядок вызовов требуют проверки.',
  '',
  '| Компонент | React | Vue | Angular |',
  '| --- | --- | --- | --- |',
);
for (const { name, bindings } of entries) {
  const { source, targets } = bindings.find((b) => b.source.id === 'react-ui');
  const handlers = Object.keys(source.fields).filter((k) => /^on[A-Z]/.test(k));
  const events = targets.map(({ target }) =>
    Object.entries(target?.fields ?? {})
      .filter(([, props]) => props.some((p) => p.kind === 'event'))
      .map(([key]) => key),
  );
  lines.push(
    '| ' +
      name +
      ' | ' +
      [handlers, ...events].map((keys) => keys.sort().join(', ') || '—').join(' | ') +
      ' |',
  );
}
writeFileSync(
  new URL('../dist/framework-comparison.json', import.meta.url),
  JSON.stringify(entries, null, 2) + '\n',
);
writeFileSync(
  new URL('../../../docs/adapters/api-inventory.md', import.meta.url),
  lines.join('\n') + '\n',
);
console.log('Compared', entries.length, 'components');
