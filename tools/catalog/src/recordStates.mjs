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
const projects = [
  { id: 'one', name: 'Пермь', kind: 'A' },
  { id: 'two', name: 'Москва', kind: 'B' },
  { id: 'three', name: 'Казань', kind: 'A' },
];
const projectFields = [
  { key: 'name', label: 'Город', required: true },
  { key: 'kind', label: 'Тип' },
];
export const tables = {
  DataGrid: [projects, []].map((rows) => ({
    rows: rows.map((r, i) => ({ ...r, count: i + 1 })),
    columns,
    filters: [kind],
    label: 'Города',
    searchBy: ['name'],
    pageSize: 2,
    scroll: { x: 380 },
  })),
  CrudView: [projects.slice(0, 2), []].map((defaultRows) => ({
    title: 'Города',
    label: 'Города',
    fields: projectFields,
    columns: projectFields,
    defaultRows,
    grid: { scroll: { x: 640 }, pagination: { pageSize: 2 } },
  })),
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
