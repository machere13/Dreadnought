export const windows = {
  CommandPalette: [
    {
      title: 'Команды',
      placeholder: 'Поиск',
      defaultOpen: true,
      shortcut: true,
      items: [
        { value: 'new', label: 'Создать', group: 'Файлы', description: 'Новый документ' },
        { value: 'delete', label: 'Удалить', disabled: true, group: 'Файлы' },
        { value: 'team', label: 'Команда', group: 'Настройки', keywords: ['люди'] },
      ],
    },
  ],
  Modal: [true, false].map((defaultOpen) => ({
    title: 'Настройки',
    defaultOpen,
    closeLabel: 'Закрыть',
    ...(defaultOpen ? {} : { closeIcon: '×' }),
  })),
  Drawer: ['right', 'left', 'top', 'bottom'].map((placement) => ({
    title: 'Проект',
    placement,
    defaultOpen: placement === 'right',
    size: 260,
    closeLabel: 'Закрыть',
    closeIcon: '×',
  })),
};
export function renderWindow(name, fw, props, i, component, attrs) {
  const opener = 'Открыть ' + (i + 1);
  if (name === 'CommandPalette' && fw === 'react')
    return (
      '<CommandPalette {...' +
      JSON.stringify(props) +
      '} onSelect={item=>document.body.dataset.command=item.value}>{trigger=><button {...trigger}>' +
      opener +
      '</button>}</CommandPalette>'
    );
  if (name === 'CommandPalette')
    attrs.push(
      fw === 'vue' ? '@select-item="recordCommand"' : '(selectItem)="recordCommand($event)"',
    );
  const fields =
    name === 'CommandPalette'
      ? ''
      : '<input aria-label="Название"/><button type="button">Сохранить</button>';
  if (fw === 'react') {
    const modal = name === 'Modal';
    const options = modal
      ? props
      : {
          placement: props.placement,
          size: props.size,
          defaultOpen: props.defaultOpen,
          'aria-label': props.title,
        };
    const content = modal
      ? '<>' + fields + '</>'
      : '<><header data-slot="drawer-header"><h2>Проект</h2><Button variant="ghosted" size="compact" aria-label="Закрыть" onClick={close}>×</Button></header><div data-slot="drawer-body">' +
        fields +
        '</div></>';
    return (
      '<' +
      name +
      ' {...' +
      JSON.stringify(options) +
      '} content={({close})=>(' +
      content +
      ')}>{trigger=><button {...trigger}>' +
      opener +
      '</button>}</' +
      name +
      '>'
    );
  }
  if (fw === 'vue')
    return (
      '<' +
      component +
      ' ' +
      attrs.join(' ') +
      '><template #trigger="{open}"><button @click="open">' +
      opener +
      '</button></template>' +
      fields +
      '</' +
      component +
      '>'
    );
  return (
    '<ng-template #trigger' +
    i +
    ' let-open="open"><button (click)="open()">' +
    opener +
    '</button></ng-template><' +
    component +
    ' ' +
    attrs.join(' ') +
    ' [trigger]="trigger' +
    i +
    '">' +
    fields +
    '</' +
    component +
    '>'
  );
}
