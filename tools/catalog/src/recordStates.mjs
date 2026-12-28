const rows = [
  { id: 'one', name: 'Пермь', count: 3 },
  { id: 'two', name: 'Москва', count: 8 },
];
const columns = [
  { key: 'name', label: 'Город', width: 200 },
  { key: 'count', label: 'Количество', width: 180, sortable: false },
];
const person = { key: 'name', label: 'Имя', required: true };
const kind = { key: 'kind', label: 'Тип', options: ['A', 'B'] };
export const tables = {
  Form: [{ field: person }],
  FormView: [
    {
      title: 'Заявка',
      fields: [
        person,
        kind,
        { key: 'note', label: 'Комментарий', when: { key: 'kind', value: 'A' } },
      ],
      resetOnChange: { kind: ['note'] },
    },
    {
      fields: [
        { key: 'text', label: 'Описание', type: 'textarea' },
        { key: 'accept', label: 'Согласен', type: 'checkbox' },
      ],
    },
  ],
  FilterBar: [
    {},
    { defaultValue: { query: 'Иван', filters: { kind: 'B' } } },
    { disabled: true },
  ].map((props) => ({ filters: [kind], ...props })),
  Table: [
    {},
    { rows: [] },
    { rowSelection: { defaultSelectedRowKeys: ['two'] }, size: 'small', bordered: true },
    { rowSelection: { type: 'radio' } },
  ].map((props) => ({
    label: 'Проекты',
    rows,
    columns,
    scroll: { x: 380 + (props.rowSelection ? 48 : 0) },
    pagination: false,
    ...props,
  })),
};
