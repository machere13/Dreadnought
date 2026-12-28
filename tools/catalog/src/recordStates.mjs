const rows = [
  { id: 'one', name: 'Пермь', count: 3 },
  { id: 'two', name: 'Москва', count: 8 },
];
const columns = [
  { key: 'name', label: 'Город', width: 200 },
  { key: 'count', label: 'Количество', width: 180, sortable: false },
];
export const tables = {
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
