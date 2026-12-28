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
  return {
    ...Object.fromEntries(Object.entries(charts).map(([name, props]) => [name, [props]])),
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
    Checkbox: [...toggle, { indeterminate: true }],
    Radio: toggle.map((p) => ({ ...p, name: 'choice', value: 'a' })),
    Input: [...input, ...each('type', ['number', 'password', 'search', 'email', 'url', 'tel'])].map(
      (p) => ({ ...p, placeholder: 'Название', label: 'Название' }),
    ),
    TextArea: [...input, { autoSize: true, minRows: 2, maxRows: 4 }].map((p) => ({
      ...p,
      placeholder: 'Заметка',
      label: 'Заметка',
    })),
    Card: pairs(
      each('variant', ['outlined', 'borderless']),
      each('size', ['default', 'compact'], { title: 'Проект' }),
    ),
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
    Avatar: pairs(
      each('shape', ['circle', 'square']),
      each('size', ['default', 'compact', 'large'], { name: 'Анна Орлова' }),
    ),
    Badge: each('appearance', ['outline', 'ghosted', 'solid']),
    Empty: each('reason', ['empty', 'no-results'], { description: 'Нет записей' }),
    Alert: pairs(
      each('variant', ['filled', 'outlined']),
      each('type', ['success', 'error', 'warning', 'info'], { title: 'Проверка', showIcon: true }),
    ),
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
  const symbol = (react ? '' : 'Dn') + name;
  const tag = name.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
  const markup = states
    .map((props, i) => {
      const button = name === 'Button',
        anchor = button && props.href;
      const component = react || vue ? symbol : button ? (anchor ? 'a' : 'button') : 'dn' + tag;
      const attr = [];
      if (button && !react && !vue) attr.push('dnButton');
      for (const [key, value] of Object.entries(props)) {
        let prop = key;
        if (
          key === 'label' &&
          ((react && ['Progress', 'Input', 'TextArea', 'Icon'].includes(name)) ||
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
      const element =
        '<' + component + ' ' + attr.join(' ') + '>' + (slot[name] ?? '') + '</' + component + '>';
      const content = name === 'Switch' ? '<form>' + element + '</form>' : element;
      return '<section data-case="' + i + '">' + content + '</section>';
    })
    .join('');
  const start = 'import {' + symbol + "} from '@dreadnought/ui/" + fw + "';";
  if (react) return start + 'export default function Sample(){return <>' + markup + '</>}';
  if (vue)
    return (
      '<script setup lang="ts">' +
      start +
      'const cases=' +
      JSON.stringify(states) +
      ';</script><template>' +
      markup +
      '</template>'
    );
  return (
    start +
    "import { Component } from '@angular/core'; @Component({selector:'app-example',standalone:true,imports:[" +
    symbol +
    '],template:' +
    JSON.stringify(markup) +
    '})export class ExampleComponent {readonly cases=' +
    JSON.stringify(states) +
    ';}'
  );
}
