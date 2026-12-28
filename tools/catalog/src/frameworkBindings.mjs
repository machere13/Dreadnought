import { createFrameworkReader } from './frameworkApi.mjs';

const descriptions = {
  panel: 'Шаблон содержимого панели для текущего элемента',
  renderParts: 'Функция получает готовые части графика и возвращает DOM-узлы в порядке отображения',
  arrow: 'Показывать указатель в сторону кнопки открытия',
  trigger: 'Шаблон кнопки открытия',
  parts: 'Порядок видимых частей графика — plot, legend, controls, table',
  slotProps: 'Классы, title, aria-label и атрибуты data-* для частей графика',
  closeIcon: 'Текст или символ кнопки закрытия',
  content: 'Текст основной области окна',
  footer: 'Текст под содержимым окна',
  rootClassName: 'Дополнительный класс панели',
  rootStyle: 'Стили корневого элемента панели',
  initialFocus: 'При открытии фокусировать первый доступный пункт (first) или выбранный (selected)',
  describedBy:
    'Идентификаторы дополнительных описаний через пробел. Сохраняются после закрытия подсказки',
  labelledBy: 'Идентификаторы элементов с доступным именем поля',
  displayRender: 'Текст выбранного пути от корня до конечного пункта',
  optionRender: 'Текст пункта в раскрытом списке',
  tagRender: 'Текст выбранного элемента',
  renderSelectionMark: 'Текстовая отметка выбранного пункта',
  renderLabel: 'Текст узла дерева',
  renderCheckbox: 'Символ флажка в зависимости от состояния узла',
  renderIndicator: 'Символ раскрытия ветки',
  passwordVisibilityContent: 'Текст кнопки для показа и скрытия пароля',
  renderStepButton: 'Текст кнопки для направления increase или decrease',
  fallback: 'Текст вместо инициалов при отсутствии изображения',
  target: 'Текст под значком в режиме наложения',
  copyIcons: 'Символы кнопки копирования для состояний copy, copied и error',
  dropzone: 'Принимать перетаскиваемые файлы. При false остаётся кнопка выбора',
  renderThumb: 'Текст бегунка по значению и индексу',
  tooltip:
    'Формат значения в нативной подсказке и aria-valuetext. Значение false отключает подсказку',
  mountPolicy:
    'eager сохраняет панель в DOM с начала работы, lazy — с первого открытия, unmount удаляет при закрытии',
  visibleSeries: 'Идентификаторы видимых серий в управляемом режиме',
  defaultVisibleSeries: 'Серии, видимые при первом отображении',
  visibleItems: 'Идентификаторы видимых секторов',
  defaultVisibleItems: 'Секторы, видимые при первом отображении',
  formatX: 'Формат значения по оси X',
  formatY: 'Формат значения по оси Y',
  formatValue: 'Формат отображения чисел',
  formatBoundary: 'Формат границ интервалов',
  formatTick: 'Формат подписей делений',
  formatPercent: 'Формат доли от 0 до 1',
  minCategorySize: 'Минимальная ширина категории в пикселях',
  nodeGap: 'Расстояние между узлами в пикселях',
  showValues: 'Показывать значения в ячейках',
  gapRatio: 'Доля свободного пространства между столбцами',
  showQuickJumper: 'Показать поле перехода к странице',
  showSizeChanger: 'Показать выбор числа строк на странице',
  pageSizeOptions: 'Варианты размера страницы',
  indeterminate: 'Промежуточное состояние флажка',
  showSearch: 'Разрешить поиск по вариантам',
  maxCount: 'Ограничение числа выбранных вариантов',
  closeOnBackdrop: 'Закрыть окно, если нажатие и отпускание произошли на фоне',
  closeOnEscape: 'Разрешить закрытие клавишей Escape',
  queryChange: 'Запрос на изменение строки поиска',
  defaultQuery: 'Начальный текст поиска',
  inputLabel: 'Доступное имя поля ввода',
  resultsLabel: 'Доступное имя списка результатов',
  emptyContent: 'Сообщение при отсутствии результатов',
  loadingContent: 'Сообщение во время загрузки',
  selectedKeys: 'Ключи выбранных узлов',
  selectedKeysChange: 'Новый набор выбранных узлов',
  defaultSelectedKeys: 'Изначально выбранные узлы',
  defaultCheckedKeys: 'Изначально отмеченные узлы',
  defaultExpandedKeys: 'Изначально раскрытые ветки',
  checkStrictly: 'Отмечать каждый узел независимо от родителей и потомков',
  orientation: 'Горизонтальное или вертикальное размещение',
  loop: 'Переходить с последнего действия на первое и обратно',
  navigation:
    'В режиме native все доступные кнопки входят в порядок Tab, в roving между ними перемещаются стрелками',
  completeIndicator: 'Текст после названия завершённого шага',
  series: 'Серии с уникальными id и подписями',
  categories: 'Категории в порядке вывода столбцов',
  domain: 'Границы числовой шкалы',
  xDomain: 'Границы оси X',
  yDomain: 'Границы оси Y',
  xLabel: 'Название столбца X',
  yLabel: 'Название столбца Y',
  bins: 'Число интервалов',
  categoryLabel: 'Заголовок категорий',
  valueLabel: 'Подпись значений',
  rangeControls: 'Выбор диапазона по оси X',
  zoom: 'Включает выбор диапазона по оси X и имеет приоритет над rangeControls',
  sizeLabel: 'Название размера точки в подсказке и таблице',
  formatSize: 'Форматирование размера точки',
  colorScale: 'Последовательная шкала или два цвета по сторонам от середины диапазона',
  passwordVisibilityLabels: 'Подписи кнопки показа и скрытия пароля',
  stepButtonLabels: 'Подписи кнопок увеличения и уменьшения числа',
  clearContent: 'Текст кнопки очистки',
  clearLabel: 'Доступное имя кнопки очистки',
  innerRadius: 'Доля радиуса от 0 до 1, исключая 1',
  visibilityChange: 'Идентификаторы видимых серий или секторов',
  rangeChange: 'Новые границы оси X',
  field: 'Поле с key, label и необязательными required, initial, options и when',
  fields: 'Поля формы с ключами key и подписями label. Условие when содержит key и value',
  columns: 'Колонки с key, label и необязательными width в пикселях, sortable, options и required',
  filters: 'Фильтры с key, label и списком строк options',

  rowKey: 'Ключ идентификатора строки, по умолчанию id',
  selectable: 'Разрешить выбор строк',
  submitLabel: 'Текст кнопки отправки',
  validate: 'Вернуть ошибки по именам полей',
  save: 'Асинхронное сохранение с поддержкой отмены через AbortSignal',
  load: 'Вернуть rows и total для запроса с фильтрами, сортировкой и страницей',
  sidebar: 'Показать боковую панель',
  defaultCollapsed: 'Свернуть панель при первом отображении',
  breakpoint: 'Ширина контейнера для перехода в мобильный режим, px',
  defaultSize: 'Начальная ширина первой панели, px',
  minFirst: 'Минимальная ширина первой панели, px',
  minSecond: 'Минимальная ширина второй панели, px',
  vertical: 'Расположить элементы вертикально',
  compact: 'Сократить отступы',
  multiple: 'Разрешить открывать несколько разделов',
  expanded: 'Ключи раскрытых элементов',
  checkable: 'Показывать флажки для выбора веток',
  items: 'Пункты с уникальным value, подписью label и необязательными полями group и disabled',
  confirmText: 'Подпись кнопки подтверждения',
  cancelText: 'Подпись кнопки отмены',
  confirmAction: 'Действие при подтверждении. При отклонении промиса можно повторить попытку',
  side: 'Сторона открытия панели',
  classes: 'CSS-классы частей компонента',
  title: 'Заголовок',
  description: 'Пояснение',
  announce: 'Объявить текст при обновлении',
  reason: 'Причина отсутствия данных',
  count: 'Число заглушек от 1 до 100',
  width: 'Ширина',
  height: 'Высота',
  status: 'Состояние операции',
  showPercent: 'Показать проценты',
  showIcon: 'Показать значок',
  closable: 'Разрешить закрытие',
  closeLabel: 'Доступное имя кнопки закрытия',
  duration: 'Время в миллисекундах, 0 отключает таймер',
  open: 'Видимость элемента',
  defaultOpen: 'Начальная видимость',
  placement: 'Положение элемента',
  autoAdjustOverflow: 'Менять положение панели, если для неё не хватает места',
  triggerId: 'Идентификатор кнопки, которая открывает список',
  form: 'Идентификатор связанной формы',
  popupClassName: 'CSS-класс раскрытой панели',
  delay: 'Задержка появления в миллисекундах',
  overlay: 'Показывает индикатор поверх содержимого',
  showLabel: 'Показывает подпись индикатора',
  indicator: 'Шаблон индикатора',
  passwordToggle: 'Позволяет показать пароль',
  prefix: 'Текст перед значением',
  suffix: 'Текст после значения',
  min: 'Минимальное значение',
  max: 'Максимальное значение',
  step: 'Шаг изменения числа',
  allowClear: 'Кнопка очистки поля',
  showCount: 'Счётчик символов',
  minRows: 'Минимальное число строк',
  maxRows: 'Максимальное число строк',
  autoSize: 'Подстраивает высоту под текст',
  options: 'Варианты одиночного выбора с уникальными непустыми значениями',
  selected: 'Значение выбранной радиокнопки',
  placeholder: 'Подсказка пустого поля',
  maxLength: 'Максимальная длина текста',
  readOnly: 'Запрещает редактирование',
  rows: 'Число видимых строк',
  controlSize: 'Размер поля',
  defaultValue: 'Начальный текст',
  disabled: 'Отключает управление',
  loading: 'Блокирует действие во время загрузки',
  href: 'Адрес ссылки',
  type: 'Тип элемента',
  variant: 'Вариант оформления',
  size: 'Размер кнопки',
  iconPosition: 'Положение иконки',
  tabindex: 'Порядок фокусировки',
  checked: 'Текущее значение',
  modelValue: 'Текущее значение для v-model',
  defaultChecked: 'Начальное значение',
  required: 'Обязательное поле',
  invalid: 'Состояние ошибки',
  inputId: 'Идентификатор поля',
  value: 'Значение при отправке формы',
  name: 'Имя поля в форме',
  label: 'Доступное имя',
  total: 'Общее количество записей. Обязательное свойство',
  current: 'Номер страницы',
  pageSize: 'Количество записей на странице',
  defaultCurrent: 'Начальная страница',
  defaultPageSize: 'Начальный размер страницы',
  showTotal: 'Показывает диапазон записей',
  simple: 'Компактный режим',
  summary: 'Шаблон подписи диапазона',
  slotClassNames: 'Классы элементов',
};

const parts = {
  Form: ['Field'],
  Table: ['Head', 'Body', 'Row', 'HeaderCell', 'Cell'],
  Avatar: 'Group',
  Checkbox: 'Group',
  Radio: 'Group',
  Toast: 'Viewport',
};
function overlay(template, state, initial) {
  const sample = (vue) => ({
    template: template
      .replaceAll('ITEMS', vue ? ':items' : '[items]')
      .replaceAll(
        'VISIBLE',
        vue ? ':open="shown" @open-change="shown = $event"' : '[(open)]="shown"',
      )
      .replaceAll(
        'RANGE',
        vue ? ':value="volume" @value-change="volume = $event"' : '[(value)]="volume"',
      ),
  });
  return { vue: sample(true), angular: sample(false), state, initial };
}
function dialog(label, template) {
  const example = overlay(template, 'shown', 'false');
  example.vue.template =
    '<button type="button" @click="shown = true">' + label + '</button>' + example.vue.template;
  example.angular.template =
    '<button type="button" (click)="shown = true">' +
    label +
    '</button>' +
    example.angular.template;
  return example;
}
const menuItems = "ITEMS=\"[{value:'edit',label:'Изменить'},{value:'copy',label:'Копировать'}]\"";
const navItems =
  "ITEMS=\"[{value:'intro',label:'Обзор',description:'Данные проекта'},{value:'files',label:'Файлы',description:'Материалы проекта'}]\"";
function selection(label, field, items, extra = '') {
  const sample = (binding, value) => ({
    template: `<TAG label="${label}" ${binding}="${items}" ${value}="selection"${extra} />`,
  });
  return {
    vue: sample(':' + field, 'v-model'),
    angular: sample('[' + field + ']', '[(value)]'),
    state: 'selection',
    initial: '[] as string[]',
  };
}
function composed(label, initial) {
  return {
    state: 'value',
    initial,
    vue: { template: '<TAG label="' + label + '" v-model="value" />' },
    angular: { template: '<TAG label="' + label + '" [(value)]="value" />' },
  };
}
function recordsExample(template) {
  return {
    vue: { template: template.replace(/@(\w+)/g, ':$1') },
    angular: { template: template.replace(/@(\w+)/g, '[$1]') },
  };
}
const projectFields =
  "[{key:'name',label:'Проект',required:true},{key:'stage',label:'Статус',options:['План','Готово']}]";
const projects = `label="Проекты" @columns="${projectFields}" @rows="[{id:1,name:'Каталог',stage:'План'}]"`;
const stages = `@filters="[{key:'stage',label:'Статус',options:['План','Готово']}]"`;
const controls = {
  FunnelChart: recordsExample(
    `<TAG label="Регистрация" @data="[{id:'a',label:'Открыли',value:100},{id:'b',label:'Завершили',value:65}]" />`,
  ),
  Gauge: recordsExample(
    `<TAG label="Загрузка" @value="72" @thresholds="[{id:'ok',label:'Норма',to:80},{id:'hot',label:'Пик',to:100}]" />`,
  ),
  Sankey: recordsExample(
    `<TAG label="Переходы" @nodes="[{id:'a',label:'Поиск'},{id:'b',label:'Сайт'}]" @links="[{id:'ab',source:'a',target:'b',value:42}]" />`,
  ),
  Treemap: recordsExample(
    `<TAG label="Файлы" @data="{id:'root',label:'Все файлы',children:[{id:'a',label:'Медиа',children:[{id:'b',label:'Музыка',value:24}]},{id:'c',label:'Тексты',value:4}]}" />`,
  ),
  RadarChart: recordsExample(
    `<TAG label="Сервисы" @metrics="[{id:'a',label:'Скорость',domain:[0,100]},{id:'b',label:'Объём',domain:[0,100]},{id:'c',label:'Резерв',domain:[0,100]}]" @series="[{id:'api',label:'API',values:{a:60,b:80,c:45}}]" />`,
  ),
  Heatmap: recordsExample(
    `<TAG label="Запросы" @columns="[{id:'mon',label:'Пн'},{id:'tue',label:'Вт'}]" @rows="[{id:'api',label:'API'}]" @data="[{column:'mon',row:'api',value:0},{column:'tue',row:'api',value:8}]" />`,
  ),
  BoxPlot: recordsExample(
    `<TAG label="Отклик" @data="[{id:'api',label:'API',values:[1,2,3,4,5,6,7,30]}]" />`,
  ),
  CandlestickChart: recordsExample(
    `<TAG label="Цена" @data="[{id:'a',label:'Пн',open:100,high:120,low:90,close:110}]" />`,
  ),
  WaterfallChart: recordsExample(
    `<TAG label="Бюджет" @data="[{id:'a',label:'Старт',kind:'start',value:100},{id:'b',label:'Связь',kind:'change',value:-25},{id:'c',label:'Итог',kind:'total'}]" />`,
  ),
  BarChart: recordsExample(
    `<TAG label="Баланс" @categories="[{id:'a',label:'Май'},{id:'b',label:'Июнь'}]" @series="[{id:'net',label:'Итого',values:{a:20,b:-10}}]" @domain="[-20,40]" />`,
  ),
  Histogram: recordsExample(
    `<TAG label="Время ответа" @data="[42,65,110,125,180,210]" @bins="3" @domain="[0,300]" />`,
  ),
  LineChart: recordsExample(
    `<TAG label="Запросы" @series="[{id:'api',label:'API',data:[{x:0,y:20},{x:1,y:45},{x:2,y:30}]}]" @xDomain="[0,2]" @yDomain="[0,50]" rangeControls />`,
  ),
  ScatterChart: recordsExample(
    `<TAG label="Кампании" @series="[{id:'a',label:'Реклама',data:[{id:'one',label:'Поиск',x:20,y:40},{id:'two',label:'Сеть',x:40,y:60}]}]" @xDomain="[0,50]" @yDomain="[0,80]" />`,
  ),
  PieChart: recordsExample(
    `<TAG label="Источники" @data="[{id:'a',label:'Поиск',value:60},{id:'b',label:'Сеть',value:40}]" @innerRadius="0.6" />`,
  ),
  Form: {
    vue: {
      template: '<TAG><label>Проект <input name="name" required /></label></TAG>',
      ui: '<TAG><label style="display:grid;gap:6px">Проект<DnInput name="name" required /></label></TAG>',
    },
    angular: {
      template: '<TAG><label>Проект <input name="name" required /></label></TAG>',
      ui: '<TAG><label style="display:grid;gap:6px">Проект<dn-input name="name" label="Проект" required /></label></TAG>',
    },
  },
  FormField: recordsExample(`<TAG @field="{key:'name',label:'Проект',required:true}" />`),
  FormView: recordsExample(`<TAG @fields="${projectFields}" />`),
  FilterBar: recordsExample(`<TAG ${stages} />`),
  Table: {
    ...recordsExample(
      `<TAG ${projects} @rowSelection="{defaultSelectedRowKeys:[1]}" @expandable="details" bordered />`,
    ),
    state: 'details',
    initial:
      "{expandedRowRender:(row:Record<string,string | number>)=>'Статус проекта — '+row['stage']}",
  },
  DataGrid: recordsExample(
    `<TAG ${projects} ${stages} @rowSelection="{type:'radio'}" size="small" />`,
  ),
  CrudView: recordsExample(`<TAG ${projects} ${stages} />`),
  TableHead: {
    vue: { template: '<table><TAG><tr><th>Проект</th></tr></TAG></table>' },
    angular: { template: '<table><thead TAG><tr><th>Проект</th></tr></thead></table>' },
  },
  TableBody: {
    vue: { template: '<table><TAG><tr><td>Каталог</td></tr></TAG></table>' },
    angular: { template: '<table><tbody TAG><tr><td>Каталог</td></tr></tbody></table>' },
  },
  TableRow: {
    vue: { template: '<table><TAG><td>Каталог</td></TAG></table>' },
    angular: { template: '<table><tr TAG><td>Каталог</td></tr></table>' },
  },
  TableHeaderCell: {
    vue: { template: '<table><tr><TAG>Проект</TAG></tr></table>' },
    angular: { template: '<table><tr><th TAG>Проект</th></tr></table>' },
  },
  TableCell: {
    vue: { template: '<table><tr><TAG>Каталог</TAG></tr></table>' },
    angular: { template: '<table><tr><td TAG>Каталог</td></tr></table>' },
  },
  DatePicker: composed('Дата', "'2028-02-29'"),
  TimePicker: {
    state: 'value',
    initial: "'09:30:15'",
    vue: { template: '<TAG label="Начало" v-model="value" showSeconds :secondStep="15" />' },
    angular: { template: '<TAG label="Начало" [(value)]="value" showSeconds [secondStep]="15" />' },
  },
  Upload: overlay('<TAG label="Выбрать файл" accept=".pdf" />'),
  MarkdownPreview: overlay('<TAG source="## Описание" />'),
  MarkdownEditor: composed('Описание', "'Текст **заметки**'"),
  TreeSelect: selection(
    'Разделы',
    'items',
    "[{value:'docs',label:'Документы',children:[{value:'api',label:'API'}]}]",
    ' multiple',
  ),
  Cascader: selection(
    'Город',
    'options',
    "[{value:'ru',label:'Россия',children:[{value:'perm',label:'Пермь'}]}]",
  ),
  Transfer: selection(
    'Участники',
    'items',
    "[{id:'a',label:'Анна'},{id:'m',label:'Марк',disabled:true}]",
  ),
  Avatar: overlay('<TAG name="Анна Орлова" />'),
  AvatarGroup: overlay(
    `<TAG ITEMS="[{id:'av',name:'Анна Волкова'},{id:'io',name:'Иван Орлов'}]" />`,
  ),
  Badge: overlay('<TAG label="Готово" appearance="outline" />'),
  Mark: overlay('<TAG text="Задачи проекта" query="проект" />'),
  CodeBlock: overlay('<TAG language="ts" code="const count = 42" />'),
  List: overlay(
    `<TAG size="compact" label="Задачи" ITEMS="[{id:'test',label:'Проверить сборку',description:'До пятницы'}]" />`,
  ),
  Descriptions: overlay(`<TAG ITEMS="[{id:'owner',label:'Владелец',value:'Олег Петров'}]" />`),
  Timeline: overlay(`<TAG ITEMS="[{id:'build',title:'Сборка готова'}]" />`),
  Statistic: {
    vue: { template: '<TAG variant="plain" label="Задачи" :value="42" />' },
    angular: { template: '<TAG variant="plain" label="Задачи" [value]="42" />' },
  },
  Layout: {
    vue: {
      template:
        '<TAG direction="vertical" sidebar><template #header>Проект</template><template #sidebar>Разделы</template>Материалы<template #footer>Помощь</template></TAG>',
    },
    angular: {
      template:
        '<TAG direction="vertical" sidebar><div dnHeader>Проект</div><div dnSidebar>Разделы</div>Материалы<div dnFooter>Помощь</div></TAG>',
    },
  },
  Splitter: {
    vue: {
      template:
        '<TAG label="Ширина списка" :minSecondarySize="120"><template #first>Список</template>Детали</TAG>',
    },
    angular: {
      template:
        '<TAG label="Ширина списка" [minSecondarySize]="120"><div dnFirst>Список</div>Детали</TAG>',
    },
  },
  Card: {
    vue: {
      template:
        '<TAG title="Проект" size="compact">Описание<template #footer>В работе</template></TAG>',
    },
    angular: {
      template: '<TAG title="Проект" size="compact">Описание<div dnFooter>В работе</div></TAG>',
    },
  },
  Toolbar: overlay('<TAG label="Инструменты" ' + menuItems + ' />'),
  Breadcrumb: overlay(
    `<TAG label="Путь" ITEMS="[{value:'home',label:'Главная',href:'/'},{value:'files',label:'Файлы'}]" />`,
  ),
  Accordion: overlay('<TAG ' + navItems + ' />'),
  Tabs: overlay('<TAG label="Проект" ' + navItems + ' />'),
  Steps: {
    state: 'step',
    initial: '1',
    vue: {
      template:
        '<TAG label="Этапы" :current="step" @current-change="step=$event" ' +
        navItems.replace('ITEMS', ':items') +
        ' />',
    },
    angular: {
      template:
        '<TAG label="Этапы" [(current)]="step" ' + navItems.replace('ITEMS', '[items]') + ' />',
    },
  },
  Tree: overlay(
    `<TAG label="Папки" checkable ITEMS="[{value:'docs',label:'Документы',children:[{value:'file',label:'План'}]}]" />`,
  ),
  Tooltip: overlay('<TAG label="Срок" description="До конца недели" />'),
  Popover: overlay('<TAG label="Детали">Срок сдачи в пятницу</TAG>'),
  Popconfirm: overlay('<TAG label="Удалить" title="Удалить запись?" />'),
  Menu: overlay(
    `<TAG label="Команды" ITEMS="[{value:'files',label:'Файлы',children:[{value:'edit',label:'Изменить'},{value:'copy',label:'Копировать'}]},{value:'archive',label:'Архив'}]" />`,
  ),
  Dropdown: overlay('<TAG label="Действия" ' + menuItems + ' />'),
  Modal: dialog('Проверить заявку', '<TAG title="Проверка" VISIBLE>Проверьте данные заявки</TAG>'),
  Drawer: dialog('Открыть заказ', '<TAG title="Заказ" VISIBLE>Заказ оплачен</TAG>'),
  FloatingPanel: overlay(
    '<TAG title="Помощь" VISIBLE>Переместите панель за заголовок</TAG>',
    'shown',
    'true',
  ),
  CommandPalette: dialog('Открыть команды', '<TAG title="Команды" VISIBLE ' + menuItems + ' />'),
  Slider: overlay('<TAG label="Громкость" RANGE />', 'volume', '25'),
  Empty: {
    vue: { template: '<TAG reason="no-results" description="Измените запрос" announce />' },
    angular: { template: '<TAG reason="no-results" description="Измените запрос" announce />' },
  },
  Skeleton: {
    vue: { template: '<TAG variant="text" label="Загрузка" :count="3" />' },
    angular: { template: '<TAG variant="text" label="Загрузка" [count]="3" />' },
  },
  Progress: {
    vue: { template: '<TAG label="Импорт" :value="65" />' },
    angular: { template: '<TAG label="Импорт" [value]="65" />' },
  },
  Alert: {
    vue: { template: '<TAG type="warning" title="Нет соединения" show-icon closable />' },
    angular: { template: '<TAG type="warning" title="Нет соединения" showIcon closable />' },
  },
  Toast: {
    vue: { template: '<TAG title="Изменения сохранены" type="success" :duration="5000" />' },
    angular: { template: '<TAG title="Изменения сохранены" type="success" [duration]="5000" />' },
  },
  ToastViewport: {
    vue: { template: '<TAG placement="bottom-end" />' },
    angular: { template: '<TAG placement="bottom-end" />' },
  },
  CheckboxGroup: {
    vue: {
      template:
        '<TAG v-model="channel" name="channel" label="Канал связи" :options="[{value:\'email\',label:\'Почта\'},{value:\'chat\',label:\'Чат\'}]" />',
    },
    angular: {
      template:
        '<TAG [(value)]="channel" name="channel" label="Канал связи" [options]="[{value:\'email\',label:\'Почта\'},{value:\'chat\',label:\'Чат\'}]" />',
    },
    state: 'channel',
    initial: '[] as string[]',
  },
  RadioGroup: {
    vue: {
      template:
        '<TAG v-model="channel" name="channel" label="Канал связи" :options="[{value:\'email\',label:\'Почта\'},{value:\'chat\',label:\'Чат\'}]" />',
    },
    angular: {
      template:
        '<TAG [(value)]="channel" name="channel" label="Канал связи" [options]="[{value:\'email\',label:\'Почта\'},{value:\'chat\',label:\'Чат\'}]" />',
    },
    state: 'channel',
    initial: "'email'",
  },
  Icon: {
    vue: { template: '<TAG label="Поиск">⌕</TAG>', ui: '<TAG name="search" label="Поиск" />' },
    angular: { template: '<TAG label="Поиск">⌕</TAG>', ui: '<TAG name="search" label="Поиск" />' },
  },
  Loader: {
    vue: { template: '<TAG :loading="pending" label="Загрузка" show-label />' },
    angular: { template: '<TAG [loading]="pending" label="Загрузка" showLabel />' },
    state: 'pending',
    initial: true,
  },
  Checkbox: {
    vue: { template: '<TAG v-model="accepted">Принимаю условия</TAG>' },
    angular: { template: '<TAG [(checked)]="accepted">Принимаю условия</TAG>' },
    state: 'accepted',
    initial: false,
  },
  Radio: {
    vue: {
      template:
        '<div role="radiogroup" aria-label="Приоритет" style="display:flex;flex-wrap:wrap;gap:12px"><TAG v-model="priority" name="priority" value="normal">Обычный</TAG><TAG v-model="priority" name="priority" value="high">Высокий</TAG></div>',
    },
    angular: {
      template:
        '<div role="radiogroup" aria-label="Приоритет" style="display:flex;flex-wrap:wrap;gap:12px"><TAG [(selected)]="priority" name="priority" value="normal">Обычный</TAG><TAG [(selected)]="priority" name="priority" value="high">Высокий</TAG></div>',
    },
    state: 'priority',
    initial: "'normal'",
  },
  Select: {
    vue: {
      template:
        "<TAG multiple virtual show-search allow-clear v-model:values=\"team\" label=\"Команда\" :options=\"[{value:'design',label:'Дизайн'},{value:'dev',label:'Разработка'}]\" />",
    },
    angular: {
      template:
        '<TAG multiple [virtual]="true" showSearch allowClear [(values)]="team" label="Команда" [options]="[{value:\'design\',label:\'Дизайн\'},{value:\'dev\',label:\'Разработка\'}]" />',
    },
    state: 'team',
    initial: "['design']",
  },
  Input: {
    vue: { template: '<TAG v-model="query" aria-label="Поиск" placeholder="Найти заявку" />' },
    angular: { template: '<TAG [(value)]="query" label="Поиск" placeholder="Найти заявку" />' },
    state: 'query',
    initial: "''",
  },
  TextArea: {
    vue: {
      template: '<TAG v-model="note" aria-label="Комментарий" :rows="3" :max-length="240" />',
    },
    angular: {
      template: '<TAG [(value)]="note" label="Комментарий" [rows]="3" [maxLength]="240" />',
    },
    state: 'note',
    initial: "''",
  },
  Button: {
    vue: {
      template: '<TAG @click="saved = true">{{ saved ? "Сохранено" : "Сохранить" }}</TAG>',
    },
    angular: {
      template:
        '<button TAG (dnActivate)="saved = true">{{ saved ? "Сохранено" : "Сохранить" }}</button>',
    },
    state: 'saved',
    initial: false,
  },
  Switch: {
    vue: {
      template: '<TAG v-model="enabled">Уведомления</TAG>',
    },
    angular: {
      template: '<TAG [(checked)]="enabled">Уведомления</TAG>',
    },
    state: 'enabled',
    initial: true,
  },
  Pagination: {
    vue: {
      template:
        '<TAG v-model:current="page" :total="37" show-quick-jumper show-size-changer show-total />',
    },
    angular: {
      template: '<TAG [(current)]="page" [total]="37" showQuickJumper showSizeChanger showTotal />',
    },
    state: 'page',
    initial: 1,
  },
};

const pathDescription = 'Массив ключей от первого уровня до конечного пункта';
const treeDescription = 'Массив ключей узлов. В одиночном режиме содержит не более одного ключа';
const transferDescription = 'Идентификаторы элементов в правой колонке';
const recordDescriptions = {
  slotProps: 'Классы и подсказки для root, toolbar, scroll, table, header, body, pages и status',
  dataSource: 'Строки для отображения. Если заданы rows, используются они',
  rowProps: 'Функция получает запись и индекс строки, возвращает атрибуты и обработчики для tr',
  headerRowProps:
    'Функция получает столбцы и индекс строки заголовка, возвращает атрибуты и обработчики для tr',
  tableChange:
    'При сортировке, фильтрации и смене страницы получает параметры страницы, фильтры, сортировку и сведения о действии',
  sticky: 'Закрепить заголовок. Для отступа сверху укажите offsetHeader в пикселях',
  processing: 'В режиме manual приложение само сортирует строки и выбирает страницу',
  scroll: 'Ширина таблицы x и максимальная высота области прокрутки y',
  pagination:
    'Номер страницы current, размер pageSize и обработчик onChange. Значение false отключает разбиение на страницы',

  rowSelection:
    'Выбор строк. Задайте type (checkbox или radio), selectedRowKeys или defaultSelectedRowKeys, getCheckboxProps и onChange(keys, rows)',
  expandable:
    'Детали строки. expandedRowRender возвращает текст или число. Доступны rowExpandable, expandedRowKeys, defaultExpandedRowKeys, onExpand и onExpandedRowsChange',
  bordered: 'Показать границы ячеек',
  rowHoverable: 'Подсвечивать строку под указателем',
  size: 'Плотность таблицы — default, middle или small',
  loading: 'Показать состояние загрузки вместо сообщения о пустой таблице',
  summary:
    'Функция получает строки текущей страницы и возвращает текст или число для итоговой строки',
  locale: 'Текст пустой таблицы в поле emptyText',
  rowKey: 'Имя поля или функция для вычисления ключа строки. По умолчанию id, затем key',
};
const treeSourceDescriptions = {
  records: 'Исходные записи вместо items. Укажите getKey и getLabel',
  getKey: 'Уникальный строковый ключ записи во всём дереве',
  getLabel: 'Подпись узла для отображения и поиска',
  getChildren: 'Дочерние записи узла или undefined для листа',
  getDisabled: 'Запретить раскрытие, выбор и отметку узла',
  getSelectable: 'Разрешить выбор строки независимо от раскрытия и отметки',
  getCheckDisabled: 'Запретить отметку флажком и исключить узел из каскадного выбора',
};
const choiceSlots = { slotProps: 'Класс, id и title для подписи label и индикатора indicator' };
const componentDescriptions = {
  Form: {
    form: 'Внешние значения и ошибки формы, обработчики изменения, сброса, проверки и сохранения',
  },
  Pagination: { slotProps: 'Классы и подсказки для root, button, summary и ellipsis' },
  Dropdown: { menuProps: 'Класс, доступное имя и подсказка меню' },
  Checkbox: choiceSlots,
  Radio: choiceSlots,
  Switch: choiceSlots,
  Drawer: {
    size: 'Ширина боковой панели или высота верхней и нижней. Число задаёт пиксели',
    placement: 'Сторона открытия панели, имеет приоритет над side',
  },
  Layout: { direction: 'Направление раскладки, vertical или horizontal' },
  Card: {
    variant: 'С рамкой (outlined) или без неё (borderless)',
    size: 'Плотность отступов, default или compact',
  },
  CommandPalette: {
    shortcut: 'Открывать палитру по Ctrl+K или Cmd+K, если нет открытого диалога',
    commandSelected: 'Выбранная команда вместе с подписью и ключевыми словами',
    selectItem: 'Ключ выбранной команды',
  },
  Menu: {
    renderIndicator: 'Символ раскрытия по состоянию и ключу раздела',
    slotProps: 'Класс и подсказка пункта item, функция renderSelectionMark для отметки выбора',
    mode: 'Режим действий actions или навигации navigation',
    openKeys: 'Ключи раскрытых разделов',
    defaultOpenKeys: 'Разделы, раскрытые при первом показе',
    openKeysChange: 'Новый набор ключей после раскрытия или сворачивания раздела',
  },
  FilterBar: {
    renderAction: 'Оформление кнопки сброса с сохранением обработчика',
    renderFilter: 'Возвращает узел для поля фильтра по элементу и описанию поля',
    renderSearch: 'Возвращает узел для поля поиска',
    searchLabel: 'Доступное имя поля поиска',
    resetLabel: 'Текст кнопки сброса',
    defaultValue: 'Начальный запрос и фильтры',
  },
  FormView: {
    submitAction:
      'Принимает значения полей и AbortSignal. Возвращает результат сразу или через Promise. Имеет приоритет над save',
    resetOnChange: 'Какие поля очистить при изменении указанного поля',
    renderResult: 'Преобразует результат отправки в текст или число',
    testIds: 'Записать ключ поля в data-testid',
  },

  Tooltip: {
    openDelay: 'Задержка открытия в миллисекундах, имеет приоритет над delay',
    closeDelay: 'Задержка закрытия после ухода указателя в миллисекундах',
  },
  Popconfirm: {
    errorMessage: 'Сообщение при ошибке confirmAction',
    pendingLabel: 'Подпись кнопки во время подтверждения',
    description: 'Пояснение к действию',
  },

  MarkdownEditor: {
    renderPreview: 'Преобразует Markdown в DOM-узел или простой текст без разбора HTML',
    renderToolbar: 'Собирает панель из готовых кнопок команд редактора',
    defaultValue: 'Начальный текст редактора',
    preview: 'Управляемый режим edit, live или preview',
    defaultPreview: 'Режим при первом отображении',
    previewChange: 'Запрос на смену режима просмотра',
    historyLimit: 'Число последних изменений для отмены и повтора',
  },
  Splitter: {
    slotProps: 'Классы и подсказки для root, first, separator и second',
    size: 'Размер первой панели в пикселях под управлением приложения',
    defaultSize: 'Начальный размер первой панели в пикселях',
    minSize: 'Минимум для первой панели, имеет приоритет над minFirst',
    minSecondarySize: 'Минимум для второй панели, имеет приоритет над minSecond',
    maxSize: 'Максимум для первой панели в пикселях',
    orientation: 'Расположение панелей по горизонтали или по вертикали',
    dir: 'Направление горизонтального изменения размера',
    step: 'Шаг изменения размера стрелками в пикселях',
    sizeChange: 'Новый размер первой панели в пикселях',
    resizeEnd: 'Размер и причина завершения операции (commit или cancel)',
  },
  Table: recordDescriptions,
  DataGrid: {
    actions: 'Дополнительный узел панели с доступом к обновлению и выбранным ключам',
    filterBar: 'Фильтры, подписи и доступность панели поиска',
    renderFilters: 'Возвращает узел с панелью фильтров',
    renderTable: 'Возвращает узел с таблицей после обновления строк',
    ...recordDescriptions,
    searchBy: 'Ключи полей или функция получения текста для локального поиска',
  },
  CrudView: {
    actions: 'Дополнительный узел панели с доступом к созданию, обновлению и выбранным ключам',
    controls: 'Настройка готовых кнопок создания, изменения, удаления и отмены',
    grid: 'Настройки фильтров, поиска, прокрутки и страниц таблицы',
    renderDialog: 'Получает диалог и функцию закрытия',
    renderGrid: 'Возвращает узел с готовой таблицей',
    renderFields: 'Возвращает узел с формой создания или изменения',
    ...recordDescriptions,
    fields: 'Поля формы создания и редактирования. По умолчанию берутся из columns',
    headingLevel: 'Уровень заголовка над таблицей, 2 или 3',
    defaultRows: 'Начальные записи до загрузки',
    getLabel: 'Подпись записи при подтверждении удаления',
    load: 'Загрузка записей с AbortSignal',
    saveRecord:
      'Получает черновик, исходную запись или undefined и AbortSignal. Возвращает сохранённую запись с уникальным ключом',
    deleteRecord: 'Получает удаляемую запись и AbortSignal. При ошибке диалог остаётся открытым',
    rowKey: 'Имя поля идентификатора. По умолчанию id',
  },
  Slider: {
    slotProps: 'Классы и подсказки для root, rail, track, thumb, mark и field',
    range: 'Два бегунка с нижней и верхней границами',
    values: 'Пара чисел для управляемого диапазона',
    defaultValues: 'Начальные границы диапазона',
    valuesChange: 'Запрос на изменение границ диапазона',
    marks: 'Подписи для числовых значений',
    step: 'Шаг изменения. При null доступны только значения из marks',
  },
  Select: {
    slotProps: 'Классы и подсказки для root, popup, control, selection, indicator, clear и option',
    values: 'Ключи для множественного выбора',
    virtual:
      'Выводить только видимые строки и активный пункт. Принимает true или объект с height, itemHeight и overscan',
    maxTagCount: 'Сколько меток показывать до счётчика остальных значений',
    loadingContent: 'Текст при загрузке вариантов',
    emptyContent: 'Текст при пустом списке',
    autoAdjustOverflow: 'Перенести список на противоположную сторону при нехватке места',
    removeLabel: 'Функция возвращает доступное имя кнопки удаления выбранного варианта',
    clearContent: 'Текст кнопки очистки вместо иконки. Доступное имя задаёт clearLabel',
    removeContent: 'Текст кнопки удаления метки вместо иконки. Доступное имя задаёт removeLabel',
    indicator: 'Текст индикатора раскрытия вместо стандартной стрелки',
    clearLabel: 'Доступное имя кнопки очистки выбора',
    defaultValue: 'Начальный ключ или массив ключей для множественного выбора',
    valuesChange: 'Новый набор выбранных ключей',
    search: 'Изменение поискового запроса',
  },
  FunnelChart: { data: 'Этапы с id, label и неотрицательным value в порядке невозрастания' },
  Gauge: {
    value: 'Число от min до max или null при отсутствии данных',
    variant: 'Форма шкалы semicircle или circle',
    thresholds: 'Диапазоны с id, label и растущей верхней границей to. Последняя граница равна max',
    min: 'Минимум шкалы',
    max: 'Максимум шкалы',
  },
  Sankey: {
    nodes: 'Узлы с уникальными id и подписями label',
    links: 'Связи с id, source, target и положительным value без циклов',
  },
  Treemap: {
    data: 'Корневая группа с id, label и children. Листья содержат value',
    rootId: 'Идентификатор отображаемой группы',
  },
  RadarChart: {
    metrics: 'Оси с id, label, domain и необязательным reverse',
    series: 'Серии с id, label и значениями values по ключам осей',
  },
  Heatmap: {
    columns: 'Столбцы с id и label',
    rows: 'Строки с id и label',
    data: 'Ячейки с column, row и числом или null в value',
  },
  BoxPlot: { data: 'Группы с id, label и числовой выборкой values' },
  CandlestickChart: { data: 'Периоды с id, label, open, high, low и close в порядке отображения' },
  WaterfallChart: {
    data: 'Шаги с id, label и kind. Для start и change укажите value, для total опустите его',
  },
  Histogram: { data: 'Числовая выборка' },
  PieChart: { data: 'Секторы с id, label и неотрицательным value' },
  DatePicker: {
    mode: 'Одна дата (single) или интервал (range). Имеет приоритет над range',
    locale: 'Язык названия месяца и дней недели',
    weekStartsOn: 'Первый день недели, от 0 (воскресенье) до 6 (суббота)',
    placeholder: 'Подсказка поля или пара подсказок для начала и конца интервала',
    range: 'Выбрать интервал YYYY-MM-DD/YYYY-MM-DD',
    value: 'Дата YYYY-MM-DD или интервал через /',
    modelValue: 'Дата YYYY-MM-DD или интервал через /',
    minDate: 'Первая доступная дата',
    maxDate: 'Последняя доступная дата',
    disabledDate: 'Запретить дату с учётом начала интервала',
  },
  TimePicker: {
    secondStep: 'Шаг секунд',
    showSeconds: 'Показывать и выбирать секунды',
    disabledTime: 'Недоступные часы, минуты по часу и секунды по часу и минуте',
    hourStep: 'Шаг часов',
    minuteStep: 'Шаг минут',
    minTime: 'Начало доступного времени',
    maxTime: 'Конец доступного времени',
    disabledHours: 'Недоступные часы от 0 до 23',
    value: 'Время HH:mm:ss. Без showSeconds секунды равны нулю',
    modelValue: 'Время HH:mm:ss. Без showSeconds секунды равны нулю',
  },
  Upload: {
    upload: 'Внешняя очередь файлов и обработчики добавления, запуска, отмены, повтора и удаления',
    accept: 'Расширения или MIME-типы через запятую',
    multiple: 'Выбор нескольких файлов',
    maxSize: 'Максимальный размер файла в байтах',
    maxCount: 'Лимит файлов',
    request: 'Загрузить файл с AbortSignal и функцией обновления прогресса от 0 до 100',
  },
  MarkdownPreview: { source: 'Исходный текст Markdown' },
  TreeSelect: {
    ...treeSourceDescriptions,
    checkStrictly: 'Выбирать родителя и дочерние узлы независимо друг от друга',
    expandedKeys: 'Раскрытые ветки под управлением приложения',
    defaultExpandedKeys: 'Ветки, раскрытые при первом показе',
    expandedKeysChange: 'Новый набор раскрытых веток',
    emptyContent: 'Текст при отсутствии результатов',
    clearLabel: 'Доступное имя кнопки очистки',
    openChange: 'Запрос на открытие или закрытие списка',
    items: 'Дерево с уникальными value, label и необязательными children и disabled',
    multiple: 'Выбирать несколько узлов с помощью флажков',
    value: treeDescription,
    modelValue: treeDescription,
    defaultValue: 'Начальный выбор узлов',
  },
  Cascader: {
    nextIndicator: 'Метка пункта с дочерними вариантами',
    emptyContent: 'Текст пустого списка',
    clearLabel: 'Доступное имя кнопки очистки',
    openChange: 'Запрос на открытие или закрытие списка',
    options: 'Уровни из пунктов с value, label, children и disabled. Ключи уникальны внутри уровня',
    value: pathDescription,
    modelValue: pathDescription,
    defaultValue: 'Начальный путь',
  },
  Transfer: {
    controls: 'Классы и подсказки для поиска Search, отметки Checkbox и кнопки Action',
    labels: 'Подписи списков, поиска, действий и функция formatCount для счётчика',
    items: 'Строки с уникальным id, label и необязательными description и disabled',
    value: transferDescription,
    modelValue: transferDescription,
    defaultValue: 'Начальный состав правой колонки',
    sourceTitle: 'Заголовок левой колонки',
    targetTitle: 'Заголовок правой колонки',
  },
  Avatar: {
    name: 'Имя для инициалов и доступной подписи',
    src: 'Адрес фотографии',
    tone: 'Цвет фона инициалов',
  },
  AvatarGroup: {
    items: 'Участники с уникальным id, именем name и необязательной фотографией src',
    maxCount: 'Сколько участников показывать до раскрытия',
  },
  Badge: {
    count: 'Число вместо подписи',
    max: 'Верхняя граница счётчика',
    showZero: 'Показывать нулевой счётчик',
    overlay: 'Расположить счётчик поверх вложенного элемента',
    status: 'Состояние active, review или done',
  },
  Mark: {
    text: 'Исходный текст. Без текста отображается маркер',
    query: 'Строка для подсветки без учёта регистра',
  },
  CodeBlock: {
    code: 'Исходный код',
    language: 'Подпись языка',
    copyable: 'Показать кнопку копирования',
    copyLabels: 'Подписи кнопки до копирования, при успехе и при ошибке',
  },
  List: {
    getKey: 'Стабильный ключ строки при обновлении данных',
    getGroup: 'Название группы для строки',
    size: 'Плотность списка, default или compact',
    descriptionTemplate: 'Шаблон описания строки',
    loadingTemplate: 'Шаблон при загрузке пустого списка',
    emptyTemplate: 'Шаблон пустого списка',
    items: 'Строки с id и label, необязательными description и group',
    itemTemplate: 'Шаблон подписи строки',
    actionsTemplate: 'Шаблон действий строки',
    loadingText: 'Сообщение при загрузке',
  },
  Descriptions: {
    items: 'Пары с id, label, value и шириной span',
    columns: 'От одной до четырёх колонок',
    layout: 'Расположение подписи относительно значения',
  },
  Timeline: {
    items: 'События с id, title, необязательными description, marker и timestamp (dateTime, label)',
    reverse: 'Показать события в обратном порядке',
  },
  Statistic: {
    variant: 'Оформление с рамкой (outlined) или без рамки (plain)',
    value: 'Число или null при отсутствии данных',
    unit: 'Единица измерения',
    locale: 'Локаль форматирования',
    formatOptions: 'Параметры Intl.NumberFormat',
    change: 'Изменение с числом value и необязательными label, tone, formatOptions',
    outlined: 'Показать рамку',
  },
  Toolbar: { items: 'Действия с ключом value, подписью label и необязательным disabled' },
  Breadcrumb: {
    items:
      'Путь из элементов с value, label и необязательным href. Последний элемент обозначает текущую страницу',
  },
  Accordion: {
    items:
      'Разделы с ключом value, заголовком label и содержимым description. Для недоступного раздела укажите disabled',
  },
  Tabs: {
    items: 'Вкладки с value, label и необязательными description и disabled',
    value: 'Ключ активной вкладки',
  },
  Steps: {
    items: 'Этапы с value, label и необязательными description, disabled и error',
    current: 'Номер текущего шага, начиная с 1',
  },
  Tree: {
    ...treeSourceDescriptions,
    selectable: 'Разрешить выбор узлов независимо от отметок флажками',
    items: 'Узлы с уникальным value, подписью label и необязательными children и disabled',
    checked: 'Ключи отмеченных узлов',
    value: 'Ключ выбранного узла',
  },
  Icon: { name: 'Имя иконки' },
  Loader: { loading: 'Включает индикатор загрузки' },
};

function describeProperty(name, prop, vue) {
  if (prop.kind === 'event' && ['visibilityChange', 'rangeChange'].includes(prop.name))
    return descriptions[prop.name];
  if (prop.kind === 'event') return 'Событие ' + (vue ? '@' + prop.name : '(' + prop.name + ')');
  if (prop.name === 'rows' && ['Table', 'DataGrid', 'CrudView'].includes(name))
    return 'Строки с уникальным идентификатором';
  const description = componentDescriptions[name]?.[prop.name];
  if (description) return description;
  if (prop.name === 'value' && !['Switch', 'Radio', 'Checkbox'].includes(name))
    return 'Текущее значение поля';
  return descriptions[prop.name] ?? prop.name;
}

function createBinding(name, control, framework, layer, read) {
  const ui = layer === 3;
  const vue = framework === 'vue';
  const exportName = ui ? 'Dn' + name : (vue ? '' : 'Dn') + name + 'Adapter';
  const importPath = ui
    ? '@dreadnought/ui/' + framework
    : '@dreadnought/' + framework + '/unstyled';
  const { properties, defaults, slots, selector, returnType } = read(importPath, exportName);
  const tag = vue ? exportName : (selector.match(/\[([^\]]+)\]/)?.[1] ?? selector);
  const template = (ui && control[framework].ui) || control[framework].template;
  const markup = template.replaceAll('TAG', tag);
  const imports = ui && name === 'Form' ? exportName + ', DnInput' : exportName;
  const statement = 'import { ' + imports + " } from '" + importPath + "'";
  const inputs = properties.filter((p) => p.kind === 'input').map((p) => p.name);
  const { state, initial } = control;
  const code = vue
    ? `<script setup lang="ts">
${state ? "import { ref } from 'vue'" : ''}
${statement}

${state ? 'const ' + state + ' = ref(' + initial + ')' : ''}
</script>

<template>
  ${markup}
</template>`
    : `import { Component } from '@angular/core'
${statement}

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [${imports}],
  template: ${JSON.stringify(markup)},
})
export class ExampleComponent {
  ${state ? state + ' = ' + initial : ''}
}`;
  return {
    id: framework + (ui ? '-ui' : '-adapter'),
    framework,
    layer,
    exportName,
    importPath,
    description: markup,
    constraints: [markup],
    slots,
    propertyDescriptions: Object.fromEntries(
      properties.map((prop) => [prop.name, describeProperty(name, prop, vue)]),
    ),
    defaults,
    ...(selector ? { selector } : {}),
    contracts: [
      {
        returnType,
        parameters: [],
        variants: [{ properties }],
      },
    ],
    ...(inputs.length ? { brief: { props: inputs, note: markup } } : {}),
    examples: [{ id: 'usage', code }],
  };
}

export function addFrameworkBindings(entries, versions, root) {
  let read;
  for (const entry of entries) {
    if (entry.kind !== 'component' || !Object.hasOwn(controls, entry.name)) continue;
    for (const framework of ['vue', 'angular']) {
      if (!versions['@dreadnought/' + framework]) continue;
      read ??= createFrameworkReader(root);
      for (const layer of [2, 3]) {
        entry.bindings.push(
          createBinding(entry.name, controls[entry.name], framework, layer, read),
        );
        for (const partName of [parts[entry.name] ?? []].flat()) {
          const name = entry.name + partName;
          const part = createBinding(name, controls[name], framework, layer, read);
          entry.bindings.push({ ...part, id: part.id + '-' + partName.toLowerCase(), partName });
        }
      }
    }
  }
}
