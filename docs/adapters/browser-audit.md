# Браузерная проверка компонентов

Проверены первые UI-примеры 70 компонентов из локального каталога в React, Vue и Angular. Версия исходников после исправлений — c3de518d. Одна строка соответствует трём отдельным страницам. Для каждой страницы проверяется горизонтальное переполнение документа в светлой и тёмной темах на ширинах 320, 768 и 1440 px. Внутреннюю прокрутку таблиц эта проверка не запрещает.

## Как читать результаты

В столбцах фреймворков указана клавиша для первого доступного элемента. Если исходного фокуса нет, проверка начинается с Tab. Затем отправляется Escape. Знак «—» означает, что дополнительной клавиши не было. Для Upload и CodeBlock выбор файла и работу с буфером обмена пропускаем. Проверка клавиатуры идёт на ширине 320 px при reduced motion.

Для Accordion проверяется раскрытие, для Checkbox и Switch смена состояния, для Tabs выбор другой вкладки, для TextArea ширина до и после ввода. Для Dropdown, Popover, Popconfirm, Cascader, TreeSelect, Modal, Drawer и CommandPalette проверяется отсутствие открытой панели после Escape. Начальные состояния отличаются. Например, в React модальное окно открывается кнопкой, в двух других примерах окно уже открыто и Enter нажимает кнопку закрытия. Для остальных действий записываются роль, фокус и состояние DOM без автоматического вывода о корректности поведения.

Последний столбец описывает основной интерфейс Vue и Angular по [карте API](api-inventory.md) и наблюдениям в браузере. Отсутствие параметра означает, что он не объявлен в основной UI-привязке. Аналог может быть доступен через нативную разметку, слот или адаптер. Разные данные в примерах не позволяют сравнивать скриншоты попиксельно.

## Итог

В отдельных наборах прошли 1675 тестов React и общего UI, 22 теста Vue, 21 тест Angular и 4 проверки API и MCP. Типизацию прошли 160 примеров Vue и 160 примеров Angular. В браузере дополнительная клавиша после фокусировки отправлена в 54 примерах React, 53 Vue и 53 Angular.

В Chrome прошли 210 примеров и 1260 проверок ширины документа. Горизонтального переполнения страницы и ошибок выполнения не обнаружено. При автоподборе высоты пустое поле React TextArea занимало 19 px. После исправления оно занимает 182 px и сохраняет ширину после ввода. В примерах UI для Vue и Angular поле Form заменено на DnInput, а кнопки Radio объединены в подписанную группу с отступами.

Сопоставление имён оставило вопросы по 62 компонентам Vue и 64 Angular. Это кандидаты на проверку, а не количество дефектов. Из существенных различий видны нативный Select, отсутствие быстрого перехода в Pagination, сокращённые настройки Table и DataGrid, отсутствие диапазона Slider.

| Компонент | React | Vue | Angular | Наблюдение |
| --- | --- | --- | --- | --- |
| Accordion | Enter | Enter | Enter | Вместо составных частей передаётся массив items. Для нескольких открытых панелей есть multiple и expanded |
| Alert | Enter | Enter | Enter | Событие закрытия называется close в Vue и closed в Angular |
| Avatar | — | — | — | Есть имя и изображение, нет отдельного fallback для произвольного содержимого |
| Badge | — | — | — | Есть счётчик и статус, нет пары icon и iconPosition |
| BarChart | Enter | Enter | Enter | Нет выбора orientation и управляемого visibleSeries |
| BoxPlot | Enter | Enter | Enter | Для выборки есть domain, нет formatValue |
| Breadcrumb | Enter | Enter | Enter | Путь задаётся через items, у React дополнительно есть slotClassNames |
| Button | Enter | Enter | Enter | Иконка через слот Vue или вложенный dn-icon Angular. Проверен обработчик во время loading |
| CandlestickChart | Enter | Enter | Enter | Есть постраничный вывод, нет formatValue |
| Card | Enter | — | — | Вместо size доступен compact. Нет настройки cover |
| Cascader | Enter | Enter | Enter | Выбранная ветка передаётся через modelValue или value. Нет управления autoAdjustOverflow |
| Checkbox | Space | Space | Space | Нет отдельного indeterminate для промежуточного состояния |
| CodeBlock | — | — | — | Результат копирования передаётся через copyResult. Нет отдельных copyIcons |
| CommandPalette | Enter | Enter | Enter | Есть open и selectItem, нет defaultQuery |
| CrudView | x | x | x | Есть rowsChange и save. Нет отдельной настройки grid и слота controls из React |
| DataGrid | x | x | x | Выбор строк включается через selectable, нет expandable |
| DatePicker | Enter | Enter | Enter | Есть range и disabledDate. Нет настройки локали и управляемого open |
| Descriptions | — | — | — | Есть columns, layout и bordered. Произвольные значения требуют отдельной проверки |
| Drawer | Enter | Enter | Enter | Есть side и open. Нет независимых closeOnBackdrop и closeOnEscape |
| Dropdown | Enter | Enter | Enter | Есть placement и selectItem, нет initialFocus |
| Empty | — | — | — | Есть reason и announce. Объявление скринридером не проверено |
| FilterBar | x | x | x | Фильтры задаются моделью данных. Нет renderAction |
| FloatingPanel | Enter | Enter | Enter | Есть open и title. Нет настройки closeIcon |
| Form | x | x | x | Сохранение через save и submitted. В UI-примере подключён DnInput |
| FormView | x | x | x | Поля передаются через fields. Нет resetOnChange |
| FunnelChart | Enter | Enter | Enter | Нет formatPercent для долей воронки |
| Gauge | Enter | — | — | Есть thresholds, min и max. Нет formatValue |
| Heatmap | Enter | Enter | Enter | Нет внешней colorScale |
| Histogram | Enter | Enter | Enter | Есть bins. Нет formatBoundary |
| Icon | — | — | — | Доступное имя задаётся через label |
| Input | x | x | x | Есть passwordToggle, нет настройки значков видимости |
| Layout | Enter | Enter | Enter | Есть breakpoint и defaultCollapsed. Нет direction |
| LineChart | Enter | Enter | Enter | Диапазон управляется через rangeControls. Нет начального defaultVisibleSeries |
| List | — | — | — | Есть items, loading и emptyText. Нет группировки через getGroup |
| Loader | — | — | — | В Angular доступны overlay и indicator. В Vue проверять через содержимое и слоты |
| Mark | — | — | — | Есть text и query. Источник данных в примерах различается |
| MarkdownEditor | Enter | Enter | Enter | Нет historyLimit и defaultPreview |
| MarkdownPreview | — | — | — | Markdown передаётся через source вместо value |
| Menu | Enter | Enter | Enter | Нет openKeys для управления вложенными меню |
| Modal | Enter | Enter | Enter | Есть open и openChange. Нет независимых настроек закрытия по фону и Escape |
| Pagination | Enter | Enter | Enter | Нет showQuickJumper и выбора размера страницы. simple объявлен только в Angular |
| PieChart | Enter | Enter | Enter | Есть innerRadius и visibilityChange, нет defaultVisibleItems |
| Popconfirm | Enter | Enter | Enter | Подписи действий задаются confirmText и cancelText |
| Popover | Enter | Enter | Enter | Есть placement и openChange. Нет управляемого open |
| Progress | — | — | — | Есть value и max. Нужно проверять фактические атрибуты доступности |
| RadarChart | Enter | Enter | Enter | Есть metrics и visibilityChange. Нет defaultVisibleSeries |
| Radio | Space | Space | Space | Пример теперь объединяет два варианта с явной подписью группы и отступом |
| Sankey | Enter | Enter | Enter | Узлы и связи передаются через nodes и links. Нет formatValue |
| ScatterChart | Enter | Enter | Enter | Задаются xDomain и yDomain. Нет formatValue |
| Select | Enter | Enter | Enter | Нативный select. Нет набора возможностей React для поиска и множественного выбора |
| Skeleton | — | — | — | Есть count и variant. Примеры используют разное число строк |
| Slider | ArrowRight | ArrowRight | ArrowRight | Одиночное значение. Нет range, marks и orientation |
| Splitter | ArrowRight | ArrowRight | ArrowRight | Минимальные размеры через minFirst и minSecond. Нет события onResizeEnd |
| Statistic | — | — | — | Оформление переключается через outlined вместо variant |
| Steps | ArrowRight | ArrowRight | ArrowRight | Вертикальный режим задаётся vertical вместо orientation |
| Switch | Space | Space | Space | Пробел меняет состояние, выключенный переключатель исключается из FormData |
| Table | — | Enter | Enter | Строки через rows. Нет expandable и отдельной конфигурации rowSelection |
| Tabs | ArrowRight | ArrowRight | ArrowRight | Нет orientation. Стрелка вправо выбирает следующую вкладку |
| TextArea | x | x | x | Исправлена ширина пустого поля с autoSize. Нет clearContent |
| TimePicker | Enter | Enter | Enter | Есть disabledHours. Нет полного аналога disabledTime |
| Timeline | — | — | — | Есть items и reverse. Примеры различаются числом событий |
| Toast | Enter | Enter | Enter | Закрытие через update:open или openChange |
| Toolbar | ArrowRight | ArrowRight | ArrowRight | Есть vertical. Нет loop и navigation |
| Tooltip | Enter | Enter | Enter | Есть общая delay. Нет независимой closeDelay |
| Transfer | Enter | Enter | Enter | Подписи списков через sourceTitle и targetTitle. Нет controls |
| Tree | ArrowRight | ArrowRight | ArrowRight | Проверка узлов через checked и checkedChange. Нет checkStrictly |
| TreeSelect | Enter | Enter | Enter | Есть multiple. Нет defaultExpandedKeys |
| Treemap | Enter | Enter | Enter | Переход по иерархии через rootId и rootChange. Нет formatPercent |
| Upload | — | — | — | Запрос через request. Нет настройки dropzone |
| WaterfallChart | Enter | Enter | Enter | Есть domain и pageSize. Нет formatValue |

## Повторный запуск

Соберите UI, обновите каталог и запустите из корня проекта следующие команды. Для последней команды нужен пакет Playwright с установленным Chromium. Переменная PLAYWRIGHT_PATH позволяет указать абсолютный путь к локальному пакету playwright, CHROME_PATH — к исполняемому файлу Chrome.

```sh
node tools/catalog/src/compareFrameworks.mjs
node tools/catalog/src/checkFrameworkExamples.mjs
node tools/catalog/src/browserParity.mjs
```

В каталоге tools/catalog/dist/parity сохраняются JSON по каждому фреймворку и снимки страниц на 320 и 1440 px. Браузерный сценарий выполняется в локальном доверенном проекте и запускает код примеров из каталога.

Статусы [плана](parity.md) остаются «База». Проверка не покрывает все варианты данных, события и состояния, SSR, гидратацию, экранные дикторы и шесть прикладных экранов в каждом фреймворке.
