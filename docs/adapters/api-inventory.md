# Сопоставление API по каталогу

После генерации каталога запустите `node tools/catalog/src/compareFrameworks.mjs`. Файл `tools/catalog/dist/framework-comparison.json` содержит пути свойств, варианты типов, обязательность, значения по умолчанию, ограничения привязок и слоты.

В таблице перечислены имена из основного React UI, для которых в соответствующем UI не найдено одноимённого свойства, слота или известного аналога. Последняя колонка считает привязки React без прямой пары по идентификатору, включая хуки и составные части. Числа приведены в порядке Vue / Angular.

Это список для ручной проверки. Свойства с единственным типом undefined или never исключены. Нативные атрибуты HTML, проекция содержимого и события могут передаваться напрямую. Из унаследованных свойств отдельно проверяются основные атрибуты Button, Switch и Icon. Совпадение имени не подтверждает поведение.

Отдельные механизмы проверяет режим PARITY_CONTRACTS=1 у hydrateExamples.mjs. На пяти компонентах getControl() даёт доступ к элементу после монтирования. TreeSelect возвращает кнопку открытия, тогда как React типизирует ref как input. У Slider фокус получает вложенный ползунок. В Angular атрибуты name, value и target принадлежат самому элементу Button, иконку передают через dn-icon.

Для 14 графиков renderParts получает готовые DOM-узлы. Проверена возможность оставить область графика и обернуть её своим элементом. В React children поддерживает составные компоненты. Проверка не доказывает эквивалентность произвольных композиций.

| Компонент | Vue | Angular | Привязки без пары |
| --- | --- | --- | --- |
| Accordion | — | — | 7 / 7 |
| Alert | — | — | 0 / 0 |
| Avatar | — | — | 0 / 0 |
| Badge | — | — | 0 / 0 |
| BarChart | — | — | 12 / 12 |
| BoxPlot | — | — | 12 / 12 |
| Breadcrumb | — | — | 0 / 0 |
| Button | — | — | 1 / 1 |
| CandlestickChart | — | — | 10 / 10 |
| Card | — | — | 0 / 0 |
| Cascader | — | — | 1 / 1 |
| Checkbox | — | — | 0 / 0 |
| CodeBlock | — | — | 0 / 0 |
| CommandPalette | — | — | 0 / 0 |
| CrudView | — | — | 1 / 1 |
| DataGrid | — | — | 1 / 1 |
| DatePicker | — | — | 1 / 1 |
| Descriptions | — | — | 0 / 0 |
| Drawer | — | — | 1 / 1 |
| Dropdown | — | — | 0 / 0 |
| Empty | — | — | 0 / 0 |
| FilterBar | — | — | 1 / 1 |
| FloatingPanel | — | — | 1 / 1 |
| Form | — | — | 1 / 1 |
| FormView | — | — | 0 / 0 |
| FunnelChart | — | — | 10 / 10 |
| Gauge | — | — | 6 / 6 |
| Heatmap | — | — | 12 / 12 |
| Histogram | — | — | 10 / 10 |
| Icon | — | — | 0 / 0 |
| Input | — | — | 1 / 1 |
| Layout | — | — | 8 / 8 |
| LineChart | — | — | 14 / 14 |
| List | — | — | 0 / 0 |
| Loader | — | — | 0 / 0 |
| Mark | — | — | 0 / 0 |
| MarkdownEditor | — | — | 1 / 1 |
| MarkdownPreview | — | — | 0 / 0 |
| Menu | — | — | 1 / 1 |
| Modal | — | — | 1 / 1 |
| Pagination | — | — | 0 / 0 |
| PieChart | — | — | 10 / 10 |
| Popconfirm | — | — | 0 / 0 |
| Popover | — | — | 3 / 3 |
| Progress | — | — | 0 / 0 |
| RadarChart | — | — | 8 / 8 |
| Radio | — | — | 0 / 0 |
| Sankey | — | — | 10 / 10 |
| ScatterChart | — | — | 12 / 12 |
| Select | — | — | 1 / 1 |
| Skeleton | — | — | 0 / 0 |
| Slider | — | — | 1 / 1 |
| Splitter | — | — | 1 / 1 |
| Statistic | — | — | 0 / 0 |
| Steps | — | — | 0 / 0 |
| Switch | — | — | 0 / 0 |
| Table | — | — | 0 / 0 |
| Tabs | — | — | 7 / 7 |
| TextArea | — | — | 1 / 1 |
| TimePicker | — | — | 1 / 1 |
| Timeline | — | — | 0 / 0 |
| Toast | — | — | 2 / 2 |
| Toolbar | — | — | 1 / 1 |
| Tooltip | — | — | 1 / 1 |
| Transfer | — | — | 0 / 0 |
| Tree | — | — | 1 / 1 |
| TreeSelect | — | — | 1 / 1 |
| Treemap | — | — | 14 / 14 |
| Upload | — | — | 1 / 1 |
| WaterfallChart | — | — | 10 / 10 |

## События основного UI

В первом столбце событий указаны параметры React с префиксом on. Среди них могут быть функции настройки разметки. Для Vue и Angular перечислены события, объявленные в исходниках. Порядок имён не означает соответствия. Типы аргументов и порядок вызовов требуют проверки.

| Компонент | React | Vue | Angular |
| --- | --- | --- | --- |
| Accordion | onValueChange | expandedChange | expandedChange |
| Alert | — | close | closed |
| Avatar | — | — | — |
| Badge | — | — | — |
| BarChart | onVisibleSeriesChange | visibilityChange | visibilityChange |
| BoxPlot | — | — | — |
| Breadcrumb | — | — | — |
| Button | onClick | click | dnActivate |
| CandlestickChart | — | — | — |
| Card | — | — | — |
| Cascader | onOpenChange, onValueChange | openChange, update:modelValue | openChange, valueChange |
| Checkbox | — | update:modelValue | checkedChange |
| CodeBlock | onCopy, onCopyError | copied, copyError, copyResult | copied, copyError, copyResult |
| CommandPalette | onOpenChange, onQueryChange, onSelect | commandSelected, openChange, queryChange, selectItem | commandSelected, openChange, queryChange, selectItem |
| CrudView | onDelete, onSave | queryChange, rowsChange, selectionChange | queryChange, rowsChange, selectionChange |
| DataGrid | onChange, onHeaderRow, onRow | queryChange, selectionChange | queryChange, selectionChange |
| DatePicker | onChange, onOpenChange | openChange, update:modelValue | openChange, valueChange |
| Descriptions | — | — | — |
| Drawer | onOpenChange | openChange | openChange |
| Dropdown | onAction, onOpenChange | openChange, selectItem | openChange, selectItem |
| Empty | — | — | — |
| FilterBar | onValueChange | update:modelValue | valueChange |
| FloatingPanel | onOpenChange | openChange | openChange |
| Form | onFinish | submitted | submitted |
| FormView | onSubmit | submitted | submitted |
| FunnelChart | — | — | — |
| Gauge | — | — | — |
| Heatmap | — | — | — |
| Histogram | — | — | — |
| Icon | — | — | — |
| Input | — | update:modelValue | valueChange |
| Layout | — | collapsedChange | collapsedChange |
| LineChart | onVisibleSeriesChange | rangeChange, visibilityChange | rangeChange, visibilityChange |
| List | — | — | — |
| Loader | — | — | — |
| Mark | — | — | — |
| MarkdownEditor | onPreviewChange, onValueChange | previewChange, update:modelValue | previewChange, valueChange |
| MarkdownPreview | — | — | — |
| Menu | onAction, onOpenKeysChange | openKeysChange, selectItem | openKeysChange, selectItem |
| Modal | onOpenChange | openChange | openChange |
| Pagination | onChange | change, update:current, update:pageSize | currentChange, pageChange, pageSizeChange |
| PieChart | onVisibleItemsChange | visibilityChange | visibilityChange |
| Popconfirm | onConfirm | cancel, confirm, openChange | cancel, confirm, openChange |
| Popover | onOpenChange | openChange | openChange |
| Progress | — | — | — |
| RadarChart | onVisibleSeriesChange | visibilityChange | visibilityChange |
| Radio | — | update:modelValue | selectedChange |
| Sankey | — | — | — |
| ScatterChart | onVisibleSeriesChange | visibilityChange | visibilityChange |
| Select | onOpenChange, onValueChange | openChange, search, update:modelValue, update:values | openChange, search, valueChange, valuesChange |
| Skeleton | — | — | — |
| Slider | onValueChange | valueChange, valuesChange | valueChange, valuesChange |
| Splitter | onResizeEnd, onSizeChange | resizeEnd, sizeChange | resizeEnd, sizeChange |
| Statistic | — | — | — |
| Steps | onChange | currentChange | currentChange |
| Switch | onBlur, onChange | blur, update:modelValue | checkedChange, controlBlur |
| Table | onChange, onHeaderRow, onRow | queryChange, selectionChange | queryChange, selectionChange |
| Tabs | onValueChange | valueChange | valueChange |
| TextArea | — | update:modelValue | valueChange |
| TimePicker | onChange, onOpenChange | openChange, update:modelValue | openChange, valueChange |
| Timeline | — | — | — |
| Toast | onOpenChange | update:open | openChange |
| Toolbar | — | activate | activate |
| Tooltip | onOpenChange | openChange | openChange |
| Transfer | onValueChange | update:modelValue | valueChange |
| Tree | onCheckedKeysChange, onExpandedKeysChange, onSelectedKeysChange | checkedChange, expandedChange, selectedKeysChange, valueChange | checkedChange, expandedChange, selectedKeysChange, valueChange |
| TreeSelect | onExpandedKeysChange, onOpenChange, onValueChange | expandedKeysChange, openChange, update:modelValue | expandedKeysChange, openChange, valueChange |
| Treemap | onRootChange | rootChange | rootChange |
| Upload | — | filesChange | filesChange |
| WaterfallChart | — | — | — |
