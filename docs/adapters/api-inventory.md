# Сопоставление API по каталогу

После генерации каталога запустите `node tools/catalog/src/compareFrameworks.mjs`. Файл `tools/catalog/dist/framework-comparison.json` содержит пути свойств, варианты типов, обязательность, значения по умолчанию, ограничения привязок и слоты.

В таблице перечислены имена из основного React UI, для которых в соответствующем UI не найдено одноимённого свойства, слота или известного аналога. Последняя колонка считает привязки React без прямой пары по идентификатору, включая хуки и составные части. Числа приведены в порядке Vue / Angular.

Это список для ручной проверки. Нативные атрибуты HTML, проекция содержимого и события могут передаваться напрямую. Из унаследованных свойств отдельно проверяются основные атрибуты Button, Switch и Icon. Совпадение имени не подтверждает поведение.

| Компонент | Vue | Angular | Привязки без пары |
| --- | --- | --- | --- |
| Accordion | children | children | 7 / 7 |
| Alert | — | action, icon | 0 / 0 |
| Avatar | fallback | fallback | 0 / 0 |
| Badge | children, icon, iconPosition, target | children, icon, iconPosition, target | 0 / 0 |
| BarChart | children, dangerouslySetInnerHTML, orientation, slotProps | children, dangerouslySetInnerHTML, orientation, slotProps | 12 / 12 |
| BoxPlot | children, dangerouslySetInnerHTML, slotProps, valueLabel | children, dangerouslySetInnerHTML, slotProps, valueLabel | 12 / 12 |
| Breadcrumb | slotClassNames | slotClassNames | 0 / 0 |
| Button | ref | icon, name, ref, value, target | 1 / 1 |
| CandlestickChart | children, dangerouslySetInnerHTML, slotProps | children, dangerouslySetInnerHTML, slotProps | 10 / 10 |
| Card | cover, size, slotClassNames, variant | actions, cover, extra, footer, size, slotClassNames, variant | 0 / 0 |
| Cascader | aria-label, aria-labelledby, autoAdjustOverflow, clearContent, displayRender, emptyContent, form, id, indicator, name, nextIndicator, optionRender, placement, popupClassName, renderSelectionMark | aria-label, aria-labelledby, autoAdjustOverflow, clearContent, displayRender, emptyContent, form, id, indicator, name, nextIndicator, optionRender, placement, popupClassName, renderSelectionMark | 1 / 1 |
| Checkbox | slotProps | slotProps | 0 / 0 |
| CodeBlock | copyIcons, slotClassNames | copyIcons, slotClassNames | 0 / 0 |
| CommandPalette | children, className, closeIcon | children, className, closeIcon | 0 / 0 |
| CrudView | actions, controls, fields, grid, headingLevel, renderDialog, renderFields, renderGrid, title | actions, controls, fields, grid, headingLevel, renderDialog, renderFields, renderGrid, title | 1 / 1 |
| DataGrid | actions, filterBar, renderFilters, renderTable, searchBy, slotProps | actions, filterBar, renderFilters, renderTable, searchBy, slotProps | 1 / 1 |
| DatePicker | ref, slotClassNames | ref, slotClassNames | 1 / 1 |
| Descriptions | — | — | 0 / 0 |
| Drawer | children, content, placement, size | children, content, placement, size | 1 / 1 |
| Dropdown | arrow, autoAdjustOverflow, children, initialFocus, menuProps | arrow, autoAdjustOverflow, children, initialFocus, menuProps | 0 / 0 |
| Empty | — | action, icon | 0 / 0 |
| FilterBar | renderAction, renderFilter, renderSearch | renderAction, renderFilter, renderSearch | 1 / 1 |
| FloatingPanel | children, closeIcon, content, footer, placement, rootClassName, rootStyle | children, closeIcon, content, footer, placement, rootClassName, rootStyle | 1 / 1 |
| Form | form | form | 1 / 1 |
| FormView | — | — | 0 / 0 |
| FunnelChart | children, dangerouslySetInnerHTML, slotProps | children, dangerouslySetInnerHTML, slotProps | 10 / 10 |
| Gauge | children, dangerouslySetInnerHTML, slotProps | children, dangerouslySetInnerHTML, slotProps | 6 / 6 |
| Heatmap | children, colorScale, dangerouslySetInnerHTML, slotProps | children, colorScale, dangerouslySetInnerHTML, slotProps | 12 / 12 |
| Histogram | children, dangerouslySetInnerHTML, slotProps | children, dangerouslySetInnerHTML, slotProps | 10 / 10 |
| Icon | — | — | 0 / 0 |
| Input | clearContent, clearLabel, passwordVisibilityContent, passwordVisibilityLabels, renderStepButton, stepButtonLabels | clearContent, clearLabel, passwordVisibilityContent, passwordVisibilityLabels, renderStepButton, stepButtonLabels | 1 / 1 |
| Layout | direction | direction | 8 / 8 |
| LineChart | children, dangerouslySetInnerHTML, slotProps, zoom | children, dangerouslySetInnerHTML, slotProps, zoom | 14 / 14 |
| List | emptyContent, getGroup, getKey, loadingContent, renderActions, renderDescription, renderItem, size | emptyContent, getGroup, getKey, loadingContent, renderActions, renderDescription, renderItem, size | 0 / 0 |
| Loader | — | — | 0 / 0 |
| Mark | — | — | 0 / 0 |
| MarkdownEditor | allowClear, autoSize, clearLabel, labels, maxRows, minRows, renderPreview, renderToolbar, showCount, toolbar, uploadImage | allowClear, autoSize, clearLabel, labels, maxRows, minRows, renderPreview, renderToolbar, showCount, toolbar, uploadImage | 1 / 1 |
| MarkdownPreview | value | value | 0 / 0 |
| Menu | renderIndicator, slotProps | renderIndicator, slotProps | 1 / 1 |
| Modal | children, closeIcon, content, footer | children, closeIcon, content, footer | 1 / 1 |
| Pagination | slotClassNames, slotProps | slotClassNames, slotProps | 0 / 0 |
| PieChart | children, dangerouslySetInnerHTML, slotProps | children, dangerouslySetInnerHTML, slotProps | 10 / 10 |
| Popconfirm | arrow, autoAdjustOverflow, children | arrow, autoAdjustOverflow, children | 0 / 0 |
| Popover | arrow, autoAdjustOverflow, children, content | arrow, autoAdjustOverflow, children, content | 3 / 3 |
| Progress | aria-valuemax, aria-valuemin, aria-valuenow | aria-valuemax, aria-valuemin, aria-valuenow | 0 / 0 |
| RadarChart | children, dangerouslySetInnerHTML, slotProps | children, dangerouslySetInnerHTML, slotProps | 8 / 8 |
| Radio | slotProps | slotProps | 0 / 0 |
| Sankey | children, dangerouslySetInnerHTML, slotProps | children, dangerouslySetInnerHTML, slotProps | 10 / 10 |
| ScatterChart | children, dangerouslySetInnerHTML, formatSize, sizeLabel, slotProps | children, dangerouslySetInnerHTML, formatSize, sizeLabel, slotProps | 12 / 12 |
| Select | clearContent, indicator, optionRender, removeContent, slotProps, tagRender | clearContent, indicator, optionRender, removeContent, slotProps, tagRender | 1 / 1 |
| Skeleton | — | — | 0 / 0 |
| Slider | ref, renderThumb, slotProps, tooltip | ref, renderThumb, slotProps, tooltip | 1 / 1 |
| Splitter | primary, secondary, slotProps | primary, secondary, slotProps | 1 / 1 |
| Statistic | variant | variant | 0 / 0 |
| Steps | — | — | 0 / 0 |
| Switch | slotProps | slotProps | 0 / 0 |
| Table | slotProps | slotProps | 0 / 0 |
| Tabs | children | children | 7 / 7 |
| TextArea | clearContent, clearLabel | clearContent, clearLabel | 1 / 1 |
| TimePicker | ref, slotClassNames | ref, slotClassNames | 1 / 1 |
| Timeline | — | — | 0 / 0 |
| Toast | — | action, closeIcon, icon | 2 / 2 |
| Toolbar | — | — | 1 / 1 |
| Tooltip | arrow, autoAdjustOverflow, children, content, describedBy | arrow, autoAdjustOverflow, children, content, describedBy | 1 / 1 |
| Transfer | controls, labels | controls, labels | 0 / 0 |
| Tree | getCheckDisabled, getChildren, getDisabled, getKey, getLabel, getSelectable, records, renderCheckbox, renderIndicator, renderLabel, renderSelectionMark, slotClassNames | getCheckDisabled, getChildren, getDisabled, getKey, getLabel, getSelectable, records, renderCheckbox, renderIndicator, renderLabel, renderSelectionMark, slotClassNames | 1 / 1 |
| TreeSelect | autoAdjustOverflow, checkStrictly, getCheckDisabled, getChildren, getDisabled, getKey, getLabel, getSelectable, placement, records, ref, renderLabel, slotClassNames, tagRender | autoAdjustOverflow, checkStrictly, getCheckDisabled, getChildren, getDisabled, getKey, getLabel, getSelectable, placement, records, ref, renderLabel, slotClassNames, tagRender | 1 / 1 |
| Treemap | children, dangerouslySetInnerHTML, slotProps | children, dangerouslySetInnerHTML, slotProps | 14 / 14 |
| Upload | dropzone, slotClassNames, upload | dropzone, slotClassNames, upload | 1 / 1 |
| WaterfallChart | children, dangerouslySetInnerHTML, slotProps | children, dangerouslySetInnerHTML, slotProps | 10 / 10 |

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
