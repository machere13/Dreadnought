const items = [
  { value: 'a', label: 'Обзор', description: 'Данные проекта' },
  { value: 'b', label: 'Архив', disabled: true, description: 'Закрытые проекты' },
  { value: 'c', label: 'Файлы', description: 'Материалы проекта' },
];
export const navigation = {
  Tabs: [
    { items, label: 'Разделы', defaultValue: 'a' },
    { items, label: 'Разделы', orientation: 'vertical', defaultValue: 'c' },
  ],
  Accordion: [{ items }, { items, multiple: true, defaultExpanded: ['a', 'c'] }],
  Pagination: [
    { total: 0 },
    { total: 37, defaultCurrent: 4 },
    { total: 37, disabled: true },
    { total: 37, simple: true },
    { total: 37, showQuickJumper: true },
    { total: 37, showSizeChanger: true },
  ],
  Breadcrumb: [
    { label: 'Пустой путь', items: [] },
    {
      label: 'Длинный путь',
      items: [
        { value: 'home', label: 'Главная', href: '#home' },
        { value: 'all', label: 'Все проекты команды разработки', href: '#projects' },
        { value: 'current', label: 'Документация дизайн-системы', href: '#current' },
      ],
    },
    {
      label: 'Путь с шаблоном',
      items: [
        { value: 'root', label: 'Каталог', href: '/catalog' },
        { value: 'end', label: 'Компоненты' },
      ],
    },
    {
      label: 'Путь',
      items: [
        { value: 'home', label: 'Главная', href: '/' },
        { value: 'files', label: 'Файлы' },
      ],
    },
  ],
  Menu: [{ items: items.map(({ description, ...item }) => item), label: 'Разделы' }],
  Tree: [
    {
      label: 'Проект',
      items: [{ value: 'root', label: 'Папка', children: items }],
      selectable: true,
      checkable: true,
      defaultExpandedKeys: ['root'],
      defaultCheckedKeys: ['a'],
    },
    { label: 'Разделы', items: [{ value: 'root', label: 'Папка', children: items }] },
  ],
  Steps: [
    { items, label: 'Этапы', current: 1 },
    {
      items: items.map((item, index) =>
        index === 1
          ? {
              ...item,
              label: 'Проверка данных перед отправкой',
              description: 'Ошибка. Исправьте адрес электронной почты',
            }
          : item,
      ),
      label: 'Этапы',
      current: 2,
    },
    { items, label: 'Этапы', current: 2, orientation: 'vertical' },
  ],
  Slider: [
    { defaultValue: 25, label: 'Цена', step: 5 },
    { defaultValue: 100, disabled: true, label: 'Цена' },
  ],
};
export function reactNavigation(name, props) {
  const { items, label, ...other } = props;
  const attrs = Object.entries(other)
    .map(([k, v]) => k + '={' + JSON.stringify(v) + '}')
    .join(' ');
  const json = JSON.stringify(items);
  if (name === 'Tabs')
    return (
      '<Tabs ' +
      attrs +
      '><Tabs.List aria-label="' +
      label +
      '">' +
      items
        .map(
          (i) =>
            '<Tabs.Tab value="' +
            i.value +
            '" ' +
            (i.disabled ? 'disabled' : '') +
            '>' +
            i.label +
            '</Tabs.Tab>',
        )
        .join('') +
      '</Tabs.List>' +
      items
        .map((i) => '<Tabs.Panel value="' + i.value + '">' + i.description + '</Tabs.Panel>')
        .join('') +
      '</Tabs>'
    );
  if (name === 'Accordion')
    return (
      '<Accordion ' +
      (props.multiple
        ? 'multiple defaultValue={' + JSON.stringify(props.defaultExpanded) + '}'
        : '') +
      '>' +
      items
        .map(
          (i) =>
            '<Accordion.Item value="' +
            i.value +
            '"><Accordion.Trigger ' +
            (i.disabled ? 'disabled' : '') +
            '>' +
            i.label +
            '</Accordion.Trigger><Accordion.Panel>' +
            i.description +
            '</Accordion.Panel></Accordion.Item>',
        )
        .join('') +
      '</Accordion>'
    );
  if (name === 'Tree')
    return (
      '<Tree aria-label="' +
      label +
      '" records={' +
      json +
      '} getKey={n=>n.value} getChildren={n=>n.children} getLabel={n=>n.label} getDisabled={n=>n.disabled} ' +
      attrs +
      '/>'
    );
  if (name === 'Steps')
    return (
      '<Steps aria-label="Этапы" items={' +
      JSON.stringify(items.map(({ label: title, value: id, ...i }) => ({ id, title, ...i }))) +
      '} onChange={recordStep} ' +
      attrs +
      '/>'
    );
}
