import { tables } from './recordStates.mjs';
import { fields } from './fieldStates.mjs';
import { windows, renderWindow } from './windowStates.mjs';
import { navigation, reactNavigation } from './navigationStates.mjs';
import { charts } from './chartStates.mjs';
const each = (key, values, common = {}) => values.map((v) => ({ ...common, [key]: v }));
const pairs = (left, right) => left.flatMap((a) => right.map((b) => ({ ...a, ...b })));
const input = [
  {},
  { invalid: true },
  { disabled: true },
  { readOnly: true },
  { required: true },
  { allowClear: true, defaultValue: 'Текст', maxLength: 12, showCount: true },
  ...each('variant', ['outlined', 'filled', 'borderless'], { controlSize: 'compact' }),
];
const groupFields = {
  label: 'Каналы',
  name: 'channels',
  options: [
    { label: 'Почта', value: 'mail' },
    { label: 'Чат', value: 'chat', disabled: true },
    { label: 'Звонок', value: 'call' },
  ],
};
const toggle = [{}, { disabled: true }, { invalid: true }, { required: true }];
const slot = {
  Button: 'Сохранить',
  Checkbox: 'Выбрать',
  Switch: 'Включить',
  Radio: 'Вариант',
  Badge: 'Статус',
  Card: 'Содержимое',
};
export function matrix(entries) {
  const icons = entries
    .find((x) => x.name === 'Icon')
    .bindings.find((x) => x.id === 'react-ui')
    .contracts[0].variants[0].properties.find((p) => p.name === 'name').values;
  const records = [
    { id: 'a', label: 'Проверить сборку', description: 'До пятницы' },
    { id: 'b', label: 'Сверить изменения', description: 'Сегодня' },
  ];
  return {
    Dropdown: [false, true].map((defaultOpen) => ({
      label: 'Действия',
      placement: 'bottomLeft',
      defaultOpen,
      items: [
        { value: 'edit', label: 'Изменить' },
        { value: 'delete', label: 'Удалить', disabled: true },
        { value: 'copy', label: 'Копировать' },
      ],
    })),
    Popconfirm: [
      {
        label: 'Удалить',
        title: 'Удалить запись?',
        description: 'Запись будет удалена',
        errorMessage: 'Попробуйте ещё раз',
        arrow: true,
      },
    ],
    Tooltip: [
      {
        label: 'Срок',
        description: 'До пятницы',
        placement: 'top',
        openDelay: 100,
        closeDelay: 60,
        arrow: true,
      },
      {
        label: 'Подсказка',
        description: 'Текст',
        placement: 'right',
        defaultOpen: true,
        arrow: true,
      },
      { label: 'Недоступно', description: 'Текст', disabled: true },
    ],
    Popover: [
      { label: 'Детали', placement: 'bottom', arrow: true },
      { label: 'Открыто', placement: 'right', arrow: true, defaultOpen: true },
      { label: 'Недоступно', disabled: true },
    ],
    List: [
      { items: records },
      { items: records, bordered: true, size: 'compact' },
      { items: [] },
      { items: [], loading: true },
      { items: records, loading: true },
      { items: records, label: 'Задачи' },
    ],
    ...Object.fromEntries(Object.entries(charts).map(([name, props]) => [name, [props]])),
    Heatmap: [
      charts.Heatmap,
      {
        ...charts.Heatmap,
        rows: [...charts.Heatmap.rows, { id: 'db', label: 'БД' }],
        colorScale: 'diverging',
        data: [...charts.Heatmap.data, { column: 'tue', row: 'db', value: -8 }],
        labels: { missing: 'Пропуск' },
      },
      { ...charts.Heatmap, data: [] },
      {
        ...charts.Heatmap,
        showValues: false,
        data: charts.Heatmap.data.map((cell) => ({ ...cell, value: 1 })),
      },
    ],
    ...fields,
    ...tables,
    Treemap: [
      charts.Treemap,
      {
        ...charts.Treemap,
        data: { id: 'root', label: 'Архив', children: [{ id: 'one', label: 'Пусто', value: 0 }] },
      },
    ],
    Sankey: [
      charts.Sankey,
      {
        ...charts.Sankey,
        nodes: [...charts.Sankey.nodes, { id: 'c', label: 'Заказ' }],
        links: [...charts.Sankey.links, { id: 'bc', source: 'b', target: 'c', value: 21 }],
      },
      { ...charts.Sankey, nodes: [], links: [] },
    ],
    RadarChart: [
      charts.RadarChart,
      {
        ...charts.RadarChart,
        series: [
          ...charts.RadarChart.series,
          { id: 'db', label: 'БД', values: { a: 45, b: 10, c: 90 } },
        ],
        metrics: charts.RadarChart.metrics.map((m, i) => ({ ...m, reverse: i === 1 })),
      },
    ],
    BoxPlot: [
      charts.BoxPlot,
      {
        ...charts.BoxPlot,
        data: [
          ...charts.BoxPlot.data,
          { id: 'db', label: 'БД', values: [3, 3, 3] },
          { id: 'empty', label: 'Очередь', values: [] },
        ],
      },
      { ...charts.BoxPlot, data: [] },
    ],
    CandlestickChart: [
      charts.CandlestickChart,
      {
        ...charts.CandlestickChart,
        pageSize: 2,
        data: [
          ...charts.CandlestickChart.data,
          { id: 'b', label: 'Вт', open: 99, high: 140, low: 80, close: 99 },
          { id: 'c', label: 'Ср', open: 120, high: 125, low: 92, close: 100 },
        ],
      },
      { ...charts.CandlestickChart, data: [] },
    ],
    WaterfallChart: [
      charts.WaterfallChart,
      { ...charts.WaterfallChart, pageSize: 2 },
      { ...charts.WaterfallChart, data: [] },
    ],
    PieChart: [
      charts.PieChart,
      ...[0, 0.001].map((value) => ({
        ...charts.PieChart,
        data: [
          { id: 'a', label: 'Поиск', value },
          { id: 'b', label: 'Сеть', value: value ? 100 : 0 },
        ],
      })),
    ],
    FunnelChart: [
      charts.FunnelChart,
      {
        label: 'Этапы',
        data: [
          { id: 'a', label: 'Просмотры', value: 8 },
          { id: 'b', label: 'Заявки', value: 0 },
          { id: 'c', label: 'Оплаты', value: 0 },
        ],
      },
    ],
    BarChart: [charts.BarChart, { ...charts.BarChart, orientation: 'horizontal', pageSize: 1 }],
    Gauge: [
      charts.Gauge,
      ...[0, 100, null].map((value) => ({ ...charts.Gauge, value })),
      { label: 'Квота', value: 25, variant: 'circle' },
    ],
    Icon: [...each('name', icons), { name: 'check', label: 'Готово' }],
    Mark: pairs(each('shape', ['circle', 'square']), [{}, { color: '#d04736' }]),
    Button: [
      ...pairs(
        each('variant', ['primary', 'secondary', 'outlined', 'ghosted']),
        each('size', ['default', 'compact']),
      ),
      { loading: true },
      { disabled: true },
      { type: 'submit' },
      { href: '#test' },
    ],
    Switch: [...toggle, { loading: true }, { defaultChecked: true }].map((p) => ({
      ...p,
      name: 'alerts',
      value: 'enabled',
    })),
    CheckboxGroup: [
      groupFields,
      { ...groupFields, defaultValue: ['mail', 'call'] },
      { ...groupFields, disabled: true },
    ],
    RadioGroup: [
      { ...groupFields, defaultValue: 'mail' },
      { ...groupFields, defaultValue: 'call' },
      { ...groupFields, disabled: true },
    ],
    Checkbox: [...toggle, { indeterminate: true }],
    Radio: toggle.map((p) => ({ ...p, name: 'choice', value: 'a' })),
    Input: [
      ...input,
      { prefix: '₽', suffix: 'в месяц', defaultValue: '300' },
      ...each('type', ['number', 'password', 'search', 'email', 'url', 'tel']),
    ].map((p) => ({ ...p, placeholder: 'Название', label: 'Название' })),
    TextArea: [...input, { autoSize: true, minRows: 2, maxRows: 4 }].map((p) => ({
      ...p,
      placeholder: 'Заметка',
      label: 'Заметка',
    })),
    MarkdownPreview: [
      {
        source:
          '# План\n\n1. **Аналитика**\n2. [Сайт](https://example.org)\n\n> Пояснение\n\n~~~js\nconst n = 1;\n~~~',
      },
      {
        source:
          '## Задачи\n\n- [x] Сверстать\n- [ ] ~~Убрать~~\n\n| Поле | Размер |\n| --- | ---: |\n| Код | 12 |',
      },
      {
        source:
          '[Ссылка](javascript:alert(1))\n\n<script>alert(1)</script>\n\nТекст <b>примера</b>',
      },
      { source: '' },
    ],
    Transfer: [
      {
        label: 'Доступ',
        items: [
          { id: 'one', label: 'Анна', description: 'Дизайн' },
          { id: 'two', label: 'Марк', disabled: true },
          { id: 'three', label: 'Саша', disabled: true },
        ],
        defaultValue: ['three'],
      },
      { label: 'Пусто', items: [], defaultValue: [] },
    ],
    ...windows,
    ...navigation,
    Card: [
      {},
      { extra: 'Черновик' },
      { footer: 'Сегодня' },
      { actions: ['Изменить', 'Удалить'] },
      {
        cover: 'Обложка',
        title: 'Проект',
        extra: 'Черновик',
        footer: 'Сегодня',
        actions: ['Изменить', 'Удалить'],
      },
      ...pairs(
        each('variant', ['outlined', 'borderless']),
        each('size', ['default', 'compact'], { title: 'Проект' }),
      ),
    ],
    CodeBlock: [
      { code: 'const n = 1', language: 'ts' },
      { code: 'x'.repeat(140), copyable: false },
    ],
    Descriptions: pairs(
      each('layout', ['horizontal', 'vertical']),
      each('bordered', [true, false], {
        columns: 2,
        items: [
          { id: 'a', label: 'Номер', value: 0 },
          { id: 'b', label: 'Дата', value: null },
          {
            id: 'c',
            label: 'Комментарий',
            value: 'Подробное описание проекта '.repeat(5),
            span: 'full',
          },
        ],
      }),
    ),
    Timeline: each('reverse', [true, false], {
      items: [
        {
          id: 'a',
          title: 'Создано',
          marker: '1',
          timestamp: { dateTime: '2026-01-01', label: 'Январь' },
        },
        { id: 'b', title: 'Принято', description: 'Проверка выполнена '.repeat(6) },
      ],
    }),
    AvatarGroup: [
      {
        items: [
          { id: 'a', name: 'Анна Орлова' },
          { id: 'b', name: 'Борис Петров' },
          { id: 'c', name: 'Дарья Васина' },
        ],
        label: 'Участники',
        maxCount: 2,
      },
    ],
    Avatar: [
      { name: 'Анна Орлова', src: 'data:image/png;base64,AA==' },
      ...pairs(
        each('shape', ['circle', 'square']),
        each('size', ['default', 'compact', 'large'], { name: 'Анна Орлова' }),
      ),
    ],
    Badge: [
      ...each('appearance', ['outline', 'ghosted', 'solid']),
      { overlay: true, count: 0 },
      { overlay: true, count: 0, showZero: true },
      { overlay: true, count: 100 },
      { overlay: true, count: 9, max: 5 },
      { icon: '!', iconPosition: 'end' },
    ],
    Empty: [
      ...each('reason', ['empty', 'no-results'], { description: 'Нет записей' }),
      {
        reason: 'no-results',
        description: 'Очистите фильтры, чтобы увидеть все доступные проекты и документы',
        announce: true,
      },
    ],
    Toast: [
      ...each('type', ['success', 'error', 'warning', 'info'], {
        title: 'Проверка',
        description: 'Изменения сохранены',
        duration: 0,
        closable: true,
      }),
      { title: 'Закреплено', duration: 0, closable: false },
      { title: 'Скрыто', defaultOpen: false, duration: 0 },
    ],
    Alert: [
      { type: 'error', title: 'Ошибка', closable: true },
      ...pairs(
        each('variant', ['filled', 'outlined']),
        each('type', ['success', 'error', 'warning', 'info'], {
          title: 'Проверка',
          showIcon: true,
        }),
      ),
    ],
    Skeleton: [
      ...each('variant', ['text', 'block', 'circle'], { label: 'Загрузка', count: 2 }),
      { variant: 'block', width: 180, height: 44 },
      { variant: 'text', count: 0, width: '75%', height: '1rem' },
      { variant: 'circle', width: 40, height: 40 },
    ],
    Progress: [
      ...each('value', [-1, 0, 45, 100, 120]),
      { value: 1, max: 1000 },
      { value: 999, max: 1000 },
      { value: 2, max: 3, showPercent: false },
      ...each('status', ['success', 'error', 'normal'], { showPercent: true, value: 45 }),
    ].map((p) => ({ ...p, label: 'Импорт' })),
    Loader: each('size', ['small', 'default', 'large'], {
      label: 'Ожидание',
      showLabel: true,
      loading: true,
      delay: 0,
    }),
    Statistic: pairs(
      each('variant', ['plain', 'outlined'], { label: 'Задачи', unit: 'шт.', locale: 'ru-RU' }),
      [
        ...each('value', [-45, 0, 1000]),
        { value: null, emptyText: 'Пусто' },
        { value: 0.25, formatOptions: { style: 'percent' } },
        ...each(
          'change',
          [-2, 0, 2].map((value) => ({ value, label: 'за месяц' })),
          { value: 12 },
        ),
        { value: 12, change: { value: -2, tone: 'positive' } },
      ],
    ),
  };
}
export function renderStates({ name, states }, fw) {
  const react = fw === 'react',
    vue = fw === 'vue';
  const group = name === 'AvatarGroup' || name === 'CheckboxGroup' || name === 'RadioGroup';
  const symbol = react && group ? name.slice(0, -5) : (react ? '' : 'Dn') + name;
  const tag = name.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
  const markup = states
    .map((props, i) => {
      if (name === 'Form') {
        const body = react
          ? '<Form noValidate onSubmit={e=>{e.preventDefault();if(e.currentTarget.reportValidity())recordValues(Object.fromEntries(new FormData(e.currentTarget)))}}><FormField required label="Имя">{props=><Input {...props} required name="name"/>}</FormField><div style={{display:"flex",gap:8}}><Button type="submit">Сохранить</Button><Button type="reset" variant="ghosted" size="compact">Сбросить</Button></div></Form>'
          : vue
            ? '<DnForm @submitted="recordValues"><DnFormField :field="cases[0].field"/></DnForm>'
            : '<dn-form (submitted)="recordValues($event)"><dn-form-field [field]="cases[0].field"/></dn-form>';
        return '<section data-case="0">' + body + '</section>';
      }
      if (name === 'FormView') {
        const body = react
          ? '<FormView {...' +
            JSON.stringify(props) +
            '} fields={' +
            JSON.stringify(props.fields) +
            '.map(({when,...field})=>({...field,type:field.options?"select":field.type,visible:when?(values)=>values[when.key]===when.value:undefined}))} onSubmit={recordValues}/>'
          : vue
            ? '<DnFormView v-bind="cases[' + i + ']" :submit-action="recordValues"/>'
            : '<dn-form-view [fields]="cases[' +
              i +
              '].fields" [title]="cases[' +
              i +
              '].title" [resetOnChange]="cases[' +
              i +
              '].resetOnChange" [submitAction]="recordValues"/>';
        return '<section data-case="' + i + '">' + body + '</section>';
      }
      if (react && name === 'DataGrid') {
        const { label, rows, columns, filters, pageSize, ...rest } = props;
        const config = {
          ...rest,
          pagination: { pageSize },
          dataSource: rows,
          filters: filters.map((f) => ({
            ...f,
            options: f.options.map((value) => ({ value, label: value })),
          })),
          columns: columns.map(({ key, label, width, sortable }) => ({
            key,
            dataIndex: key,
            title: label,
            width,
            sorter: sortable !== false,
          })),
        };
        return (
          '<section data-case="' +
          i +
          '"><DataGrid aria-label="Города" rowKey="id" {...' +
          JSON.stringify(config) +
          '} columns={' +
          JSON.stringify(config.columns) +
          '.map(c=>({...c,sorter:c.sorter?(a,b)=>a.name.localeCompare(b.name,"ru"):undefined}))}/></section>'
        );
      }
      if (name === 'CrudView') {
        const { title, fields, columns, grid, defaultRows } = props;
        const body = react
          ? '<CrudView {...' +
            JSON.stringify({ title, fields, grid, defaultRows }) +
            '} columns={' +
            JSON.stringify(columns) +
            '.map(c=>({key:c.key,title:c.label,dataIndex:c.key,sorter:(a,b)=>a[c.key].localeCompare(b[c.key],"ru")}))} rowKey={r=>r.id} onSave={saveRow}/>'
          : vue
            ? '<DnCrudView v-bind="cases[' + i + ']" :save-record="saveRow"/>'
            : '<dn-crud-view title="Города" label="Города" [fields]="cases[' +
              i +
              '].fields" [columns]="cases[' +
              i +
              '].columns" [defaultRows]="cases[' +
              i +
              '].defaultRows" [grid]="cases[' +
              i +
              '].grid" [saveRecord]="saveRow"/>';
        return '<section data-case="' + i + '">' + body + '</section>';
      }
      if (react && name === 'FilterBar')
        return (
          '<section data-case="' +
          i +
          '"><FilterBar {...' +
          JSON.stringify({
            ...props,
            filters: props.filters.map((f) => ({
              ...f,
              options: f.options.map((value) => ({ value, label: value })),
            })),
          }) +
          '}/></section>'
        );
      if (name === 'FloatingPanel') {
        const trigger = react
          ? '<FloatingPanel {...' +
            JSON.stringify(props) +
            '}>{button=><button {...button}>Открыть</button>}</FloatingPanel>'
          : vue
            ? '<DnFloatingPanel v-bind="cases[0]"><template #trigger="{open,expanded}"><button type="button" :aria-expanded="expanded" @click="open">Открыть</button></template></DnFloatingPanel>'
            : '<ng-template #opener let-open="open" let-expanded="expanded"><button type="button" [attr.aria-expanded]="expanded" (click)="open()">Открыть</button></ng-template><dn-floating-panel [trigger]="opener" [defaultOpen]="true" title="План" closeLabel="Закрыть" footer="Сегодня" placement="bottom-right" content="Уточнить сроки"/>';
        return '<section data-case="0">' + trigger + '</section>';
      }
      if (react && name === 'Upload')
        return (
          '<section data-case="' +
          i +
          '"><UploadSample {...' +
          JSON.stringify(props) +
          '}/></section>'
        );
      if (react && name === 'Transfer')
        return (
          '<section data-case="' +
          i +
          '"><TransferSample {...' +
          JSON.stringify(props) +
          '}/></section>'
        );
      const button = name === 'Button',
        anchor = button && props.href;
      const component =
        react && group
          ? symbol + '.Group'
          : react || vue
            ? symbol
            : button
              ? anchor
                ? 'a'
                : 'button'
              : 'dn' + tag;
      const attr = [];
      let contentSlots = '';
      if (name === 'Badge' && props.overlay && react) {
        const { count, max = 99, showZero } = props;
        const value = count > max ? max + '+' : String(count);
        if (!count && !showZero)
          return '<section data-case="' + i + '"><span>Статус</span></section>';
        return (
          '<section data-case="' +
          i +
          '"><Badge target={<span>Статус</span>}>' +
          value +
          '</Badge></section>'
        );
      }
      if (name === 'Breadcrumb' && props.label === 'Путь с шаблоном') {
        if (react)
          return (
            '<section data-case="' +
            i +
            '"><Breadcrumb aria-label="Путь с шаблоном" items={' +
            JSON.stringify(props.items) +
            '.map(item=>({...item,label:<strong>{item.label}</strong>}))}/></section>'
          );
        if (vue)
          contentSlots = '<template #item="{item}"><strong>{{item.label}}</strong></template>';
        else {
          attr.push('[itemTemplate]="caption"');
          contentSlots =
            '<ng-template #caption let-item><strong>{{item.label}}</strong></ng-template>';
        }
      }
      if (name === 'Popover' && !react) contentSlots = '<button type="button">Сохранить</button>';
      if (name === 'Upload' && !react)
        attr.push(vue ? ':request="request"' : '[request]="request"');
      if (name === 'Popconfirm' && !react)
        attr.push(vue ? ':confirmAction="confirmAction"' : '[confirmAction]="confirmAction"');
      if (react && name === 'TreeSelect') {
        const { items, label, defaultValue, ...rest } = props;
        return (
          '<section data-case="' +
          i +
          '"><TreeSelect aria-label="' +
          label +
          '" records={' +
          JSON.stringify(items) +
          '} getLabel={x=>x.label} getKey={x=>x.value} getChildren={x=>x.children} getDisabled={x=>!!x.disabled} {...' +
          JSON.stringify({
            ...rest,
            defaultValue: rest.multiple ? defaultValue : defaultValue?.[0],
          }) +
          '}/></section>'
        );
      }
      if (react && name === 'Table') {
        const { label, rows, columns, ...rest } = props;
        const definition = columns.map(({ key, label, sortable, width }) => ({
          key,
          dataIndex: key,
          title: label,
          width,
          sorter: sortable !== false,
        }));
        return (
          '<section data-case="' +
          i +
          '"><Table aria-label="' +
          label +
          '" rowKey="id" dataSource={' +
          JSON.stringify(rows) +
          '} columns={' +
          JSON.stringify(definition) +
          '.map(c=>({...c,sorter:c.sorter?(a,b)=>a.name.localeCompare(b.name,"ru"):undefined}))} {...' +
          JSON.stringify(rest) +
          '}/></section>'
        );
      }
      if (name === 'List') {
        if (react) {
          const actions = props.label
            ? 'renderActions={item=><button type="button">{item.label}</button>}'
            : '';
          return (
            '<section data-case="' +
            i +
            '"><List aria-label="Задачи" items={' +
            JSON.stringify(props.items) +
            '} size="' +
            (props.size ?? 'default') +
            '" bordered={' +
            !!props.bordered +
            '} loading={' +
            !!props.loading +
            '} getKey={item=>item.id} renderItem={item=>item.label} renderDescription={item=>item.description} ' +
            actions +
            ' /></section>'
          );
        }
        if (!props.label) attr.push('label="Задачи"');
        else if (vue)
          contentSlots =
            '<template #actions="{item}"><button type="button">{{item.label}}</button></template>';
        else {
          attr.push('[actionsTemplate]="listActions"');
          contentSlots =
            '<ng-template #listActions let-item><button type="button">{{item.label}}</button></ng-template>';
        }
      }
      if (name === 'Splitter' && !react)
        contentSlots = vue
          ? '<template #first><div>Список</div></template>Детали'
          : '<div dnFirst>Список</div>Детали';
      if (name === 'Layout' && !react)
        contentSlots = vue
          ? '<template #header>Проект</template><template #sidebar><div>Разделы</div></template>Материалы<template #footer>Помощь</template>'
          : '<div dnHeader>Проект</div><div dnSidebar>Разделы</div>Материалы<div dnFooter>Помощь</div>';
      if (name === 'Steps' && !react)
        attr.push(vue ? '@current-change="recordStep"' : '(currentChange)="recordStep($event)"');
      if (button && !react && !vue) attr.push('dnButton');
      for (const [key, value] of Object.entries(props)) {
        if (name === 'MarkdownPreview') {
          attr.push(
            react
              ? 'value={' + JSON.stringify(value) + '}'
              : (vue ? ':source' : '[source]') + '="cases[' + i + '].source"',
          );
          continue;
        }
        if (name === 'Card' && !react && ['cover', 'footer', 'extra', 'actions'].includes(key)) {
          const html = [value]
            .flat()
            .map(
              (x) =>
                '<span' +
                (vue ? '' : ' dn' + key[0].toUpperCase() + key.slice(1)) +
                '>' +
                x +
                '</span>',
            )
            .join('');
          contentSlots += vue ? '<template #' + key + '>' + html + '</template>' : html;
          continue;
        }
        if (react && name === 'DatePicker' && props.mode === 'range' && key === 'defaultValue') {
          attr.push('defaultValue={' + JSON.stringify(value.split('/')) + '}');
          continue;
        }
        let prop = key;
        if (
          key === 'label' &&
          ((react &&
            [
              'Progress',
              'Input',
              'TextArea',
              'Icon',
              'Breadcrumb',
              'Menu',
              'Slider',
              'MarkdownEditor',
              'DatePicker',
              'TimePicker',
              'Cascader',
              'Select',
            ].includes(name)) ||
            (vue && ['Input', 'TextArea'].includes(name)))
        )
          prop = 'aria-label';
        if (react) attr.push(prop + '={' + JSON.stringify(value) + '}');
        else if (typeof value === 'string') attr.push(prop + '="' + value + '"');
        else
          attr.push(
            (vue ? ':' + prop : '[' + prop + ']') +
              '="' +
              (typeof value === 'object' ? 'cases[' + i + '].' + key : value) +
              '"',
          );
      }
      const action =
        (name === 'Empty' && props.announce) ||
        (['Alert', 'Toast'].includes(name) && props.closable);
      const buttonMarkup = '<button type="button">Повторить</button>';
      if (action && react) attr.push('action={' + buttonMarkup + '}');
      const children =
        action && !react
          ? vue
            ? '<template #action>' + buttonMarkup + '</template>'
            : buttonMarkup
          : (slot[name] ?? '') + contentSlots;
      const element =
        (Object.hasOwn(windows, name) && renderWindow(name, fw, props, i, component, attr)) ||
        (react && reactNavigation(name, props)) ||
        '<' + component + ' ' + attr.join(' ') + '>' + children + '</' + component + '>';
      if (name === 'Popconfirm') {
        return (
          '<section data-case="' +
          i +
          '"><table><thead><tr><th>Проект</th><th>' +
          element +
          '</th></tr></thead><tbody><tr data-record="draft"><td>Черновик</td><td>Выбран</td></tr><tr><td>Макеты</td><td></td></tr></tbody></table></section>'
        );
      }
      const content = name === 'Switch' || group ? '<form>' + element + '</form>' : element;
      return '<section data-case="' + i + '">' + content + '</section>';
    })
    .join('');
  const helper =
    react && name === 'Upload'
      ? "import {useUpload} from '@dreadnought/react/logic';function UploadSample({label,dropzone,...props}){const upload=useUpload({...props,autoUpload:true,upload:(file,{signal,onProgress})=>request(file,signal,onProgress)});return <Upload label={label} dropzone={dropzone} upload={upload}/>;}"
      : react && name === 'Transfer'
        ? "import {useState} from 'react';function TransferSample({items,defaultValue,label}){const [value,setValue]=useState(defaultValue);return <Transfer aria-label={label} items={items} value={value} onValueChange={setValue}/>;}"
        : react && name === 'Toolbar'
          ? "import {useToolbarItem} from '@dreadnought/react/logic';import {Button} from '@dreadnought/ui/react';function Command({value,label,disabled=false}){const {itemProps}=useToolbarItem({value,disabled});return <Button {...itemProps} disabled={disabled} variant='ghosted' size='compact'>{label}</Button>}"
          : '';
  const popupImport =
    react && ['Drawer', 'Tooltip', 'Popover', 'Popconfirm', 'Dropdown'].includes(name)
      ? "import {Button} from '@dreadnought/ui/react';"
      : '';
  const extra = name === 'Form' ? (react ? ',FormField,Input,Button' : ',DnFormField') : '';
  const start =
    popupImport + helper + 'import {' + symbol + extra + "} from '@dreadnought/ui/" + fw + "';";
  const record =
    name === 'CrudView'
      ? "function saveRow(draft:any,row:any){if(draft.name==='Ошибка')throw Error('Не удалось сохранить');return {...draft,id:row?.id??'new'}}"
      : name === 'FormView' || name === 'Form'
        ? 'function recordValues(values:unknown){document.body.dataset.values=JSON.stringify(values);return Promise.resolve(values)}'
        : name === 'Upload'
          ? "function request(file:File,signal:AbortSignal,progress:(value:number)=>void){const d=document.body.dataset;const run=Number(d.attempt||0)+1;d.attempt=String(run);progress(25);if(run===2)return Promise.reject(new Error('Offline'));if(run===3)return Promise.resolve();return new Promise<void>((_,reject)=>signal.addEventListener('abort',()=>{d.aborted=String(run);reject(new Error('aborted'))},{once:true}));}"
          : name === 'CommandPalette'
            ? 'function recordCommand(value:string){document.body.dataset.command=value}'
            : name === 'Popconfirm'
              ? "function confirmAction(){const count=Number(document.body.dataset.calls||0)+1;document.body.dataset.calls=String(count);if(count===1)return Promise.reject(new Error('retry'));document.querySelector('[data-record=draft]')?.remove();return Promise.resolve()}"
              : name === 'Steps'
                ? 'function recordStep(n:number){document.body.dataset.step=String(n)}'
                : '';
  if (react) return start + record + 'export default function Sample(){return <>' + markup + '</>}';
  if (vue)
    return (
      '<script setup lang="ts">' +
      start +
      record +
      'const cases=' +
      JSON.stringify(states).replaceAll('<', '\\u003c') +
      ';</script><template>' +
      markup +
      '</template>'
    );
  return (
    start +
    "import { Component } from '@angular/core'; @Component({selector:'app-example',standalone:true,imports:[" +
    symbol +
    extra +
    '],template:' +
    JSON.stringify(markup) +
    '})export class ExampleComponent {' +
    record.replace('function ', '') +
    'readonly cases=' +
    JSON.stringify(states) +
    ';}'
  );
}
