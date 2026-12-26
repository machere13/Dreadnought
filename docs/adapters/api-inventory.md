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
| Button | name, ref, tabIndex, value, target | icon, name, ref, value, target | 1 / 1 |
| CandlestickChart | children, dangerouslySetInnerHTML, slotProps | children, dangerouslySetInnerHTML, slotProps | 10 / 10 |
| Card | cover, size, slotClassNames, variant | actions, cover, extra, footer, size, slotClassNames, variant | 0 / 0 |
| Cascader | allowClear, aria-label, aria-labelledby, autoAdjustOverflow, clearContent, clearLabel, defaultOpen, displayRender, emptyContent, form, id, indicator, invalid, name, nextIndicator, onOpenChange, open, optionRender, placement, popupClassName, renderSelectionMark | allowClear, aria-label, aria-labelledby, autoAdjustOverflow, clearContent, clearLabel, defaultOpen, displayRender, emptyContent, form, id, indicator, invalid, name, nextIndicator, onOpenChange, open, optionRender, placement, popupClassName, renderSelectionMark | 1 / 1 |
| Checkbox | slotProps | slotProps | 0 / 0 |
| CodeBlock | copyIcons, copyLabels, onCopy, onCopyError, slotClassNames | copyIcons, copyLabels, onCopy, onCopyError, slotClassNames | 0 / 0 |
| CommandPalette | children, className, closeIcon, defaultOpen, onSelect, shortcut | children, className, closeIcon, defaultOpen, onSelect, shortcut | 0 / 0 |
| CrudView | actions, controls, defaultRows, fields, getLabel, grid, headingLevel, load, onDelete, onSave, renderDialog, renderFields, renderGrid, title | actions, controls, defaultRows, fields, getLabel, grid, headingLevel, load, onDelete, onSave, renderDialog, renderFields, renderGrid, title | 1 / 1 |
| DataGrid | actions, bordered, dataSource, expandable, filterBar, loading, locale, onChange, onHeaderRow, onRow, pagination, processing, renderFilters, renderTable, rowHoverable, rowSelection, scroll, searchBy, size, slotProps, sticky, summary | actions, bordered, dataSource, expandable, filterBar, loading, locale, onChange, onHeaderRow, onRow, pagination, processing, renderFilters, renderTable, rowHoverable, rowSelection, scroll, searchBy, size, slotProps, sticky, summary | 1 / 1 |
| DatePicker | allowClear, defaultOpen, defaultValue, invalid, locale, mode, onOpenChange, open, placeholder, placement, ref, slotClassNames, weekStartsOn | allowClear, defaultOpen, defaultValue, invalid, locale, mode, onOpenChange, open, placeholder, placement, ref, slotClassNames, weekStartsOn | 1 / 1 |
| Descriptions | — | — | 0 / 0 |
| Drawer | children, content, defaultOpen, mountPolicy, placement, size | children, content, defaultOpen, mountPolicy, placement, size | 1 / 1 |
| Dropdown | arrow, autoAdjustOverflow, children, defaultOpen, initialFocus, menuProps, onAction, open, selectedValue | arrow, autoAdjustOverflow, children, defaultOpen, initialFocus, menuProps, onAction, open, selectedValue | 0 / 0 |
| Empty | — | action, icon | 0 / 0 |
| FilterBar | defaultValue, disabled, placeholder, renderAction, renderFilter, renderSearch, resetLabel, searchLabel | defaultValue, disabled, placeholder, renderAction, renderFilter, renderSearch, resetLabel, searchLabel | 1 / 1 |
| FloatingPanel | children, closeIcon, content, defaultOpen, footer, placement, rootClassName, rootStyle | children, closeIcon, content, defaultOpen, footer, placement, rootClassName, rootStyle | 1 / 1 |
| Form | form, onFinish | form, onFinish | 1 / 1 |
| FormView | onSubmit, renderResult, resetOnChange, testIds, title | onSubmit, renderResult, resetOnChange, testIds, title | 0 / 0 |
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
| MarkdownEditor | allowClear, autoSize, clearLabel, defaultPreview, defaultValue, historyLimit, invalid, labels, maxRows, minRows, onPreviewChange, preview, renderPreview, renderToolbar, showCount, toolbar, uploadImage | allowClear, autoSize, clearLabel, defaultPreview, defaultValue, historyLimit, invalid, labels, maxRows, minRows, onPreviewChange, preview, renderPreview, renderToolbar, showCount, toolbar, uploadImage | 1 / 1 |
| MarkdownPreview | value | value | 0 / 0 |
| Menu | defaultOpenKeys, mode, onAction, onOpenKeysChange, openKeys, renderIndicator, selectedValue, slotProps | defaultOpenKeys, mode, onAction, onOpenKeysChange, openKeys, renderIndicator, selectedValue, slotProps | 1 / 1 |
| Modal | children, closeIcon, content, defaultOpen, footer, mountPolicy | children, closeIcon, content, defaultOpen, footer, mountPolicy | 1 / 1 |
| Pagination | slotClassNames, slotProps | slotClassNames, slotProps | 0 / 0 |
| PieChart | children, dangerouslySetInnerHTML, slotProps | children, dangerouslySetInnerHTML, slotProps | 10 / 10 |
| Popconfirm | arrow, autoAdjustOverflow, cancelLabel, children, confirmLabel, description, errorMessage, onConfirm, pendingLabel | arrow, autoAdjustOverflow, cancelLabel, children, confirmLabel, description, errorMessage, onConfirm, pendingLabel | 0 / 0 |
| Popover | arrow, autoAdjustOverflow, children, content, defaultOpen, open | arrow, autoAdjustOverflow, children, content, defaultOpen, open | 3 / 3 |
| Progress | aria-valuemax, aria-valuemin, aria-valuenow | aria-valuemax, aria-valuemin, aria-valuenow | 0 / 0 |
| RadarChart | children, dangerouslySetInnerHTML, slotProps | children, dangerouslySetInnerHTML, slotProps | 8 / 8 |
| Radio | slotProps | slotProps | 0 / 0 |
| Sankey | children, dangerouslySetInnerHTML, slotProps | children, dangerouslySetInnerHTML, slotProps | 10 / 10 |
| ScatterChart | children, dangerouslySetInnerHTML, formatSize, sizeLabel, slotProps | children, dangerouslySetInnerHTML, formatSize, sizeLabel, slotProps | 12 / 12 |
| Select | autoAdjustOverflow, clearContent, clearLabel, defaultOpen, defaultValue, emptyContent, indicator, loadingContent, maxTagCount, open, optionRender, placement, removeContent, removeLabel, slotProps, tagRender, virtual | autoAdjustOverflow, clearContent, clearLabel, defaultOpen, defaultValue, emptyContent, indicator, loadingContent, maxTagCount, open, optionRender, placement, removeContent, removeLabel, slotProps, tagRender, virtual | 1 / 1 |
| Skeleton | — | — | 0 / 0 |
| Slider | ref, renderThumb, slotProps, tooltip | ref, renderThumb, slotProps, tooltip | 1 / 1 |
| Splitter | dir, disabled, maxSize, minSecondarySize, minSize, onResizeEnd, orientation, primary, secondary, size, slotProps, step | dir, disabled, maxSize, minSecondarySize, minSize, onResizeEnd, orientation, primary, secondary, size, slotProps, step | 1 / 1 |
| Statistic | variant | variant | 0 / 0 |
| Steps | — | — | 0 / 0 |
| Switch | name, onBlur, slotProps, value | slotProps | 0 / 0 |
| Table | bordered, dataSource, expandable, loading, locale, onChange, onHeaderRow, onRow, pagination, processing, rowHoverable, rowSelection, scroll, size, slotProps, sticky, summary | bordered, dataSource, expandable, loading, locale, onChange, onHeaderRow, onRow, pagination, processing, rowHoverable, rowSelection, scroll, size, slotProps, sticky, summary | 0 / 0 |
| Tabs | children | children | 7 / 7 |
| TextArea | clearContent, clearLabel | clearContent, clearLabel | 1 / 1 |
| TimePicker | allowClear, defaultOpen, defaultValue, disabledTime, invalid, onOpenChange, open, placement, ref, secondStep, showSeconds, slotClassNames | allowClear, defaultOpen, defaultValue, disabledTime, invalid, onOpenChange, open, placement, ref, secondStep, showSeconds, slotClassNames | 1 / 1 |
| Timeline | — | — | 0 / 0 |
| Toast | — | action, closeIcon, icon | 2 / 2 |
| Toolbar | — | — | 1 / 1 |
| Tooltip | arrow, autoAdjustOverflow, children, closeDelay, content, defaultOpen, describedBy, open, openDelay | arrow, autoAdjustOverflow, children, closeDelay, content, defaultOpen, describedBy, open, openDelay | 1 / 1 |
| Transfer | controls, labels | controls, labels | 0 / 0 |
| Tree | getCheckDisabled, getChildren, getDisabled, getKey, getLabel, getSelectable, records, renderCheckbox, renderIndicator, renderLabel, renderSelectionMark, slotClassNames | getCheckDisabled, getChildren, getDisabled, getKey, getLabel, getSelectable, records, renderCheckbox, renderIndicator, renderLabel, renderSelectionMark, slotClassNames | 1 / 1 |
| TreeSelect | allowClear, autoAdjustOverflow, checkStrictly, defaultExpandedKeys, defaultOpen, emptyContent, expandedKeys, getCheckDisabled, getChildren, getDisabled, getKey, getLabel, getSelectable, invalid, onExpandedKeysChange, onOpenChange, open, placement, records, ref, renderLabel, showSearch, slotClassNames, tagRender | allowClear, autoAdjustOverflow, checkStrictly, defaultExpandedKeys, defaultOpen, emptyContent, expandedKeys, getCheckDisabled, getChildren, getDisabled, getKey, getLabel, getSelectable, invalid, onExpandedKeysChange, onOpenChange, open, placement, records, ref, renderLabel, showSearch, slotClassNames, tagRender | 1 / 1 |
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
| Cascader | onOpenChange, onValueChange | update:modelValue | valueChange |
| Checkbox | — | update:modelValue | checkedChange |
| CodeBlock | onCopy, onCopyError | copyResult | copyResult |
| CommandPalette | onOpenChange, onQueryChange, onSelect | openChange, queryChange, selectItem | openChange, queryChange, selectItem |
| CrudView | onDelete, onSave | queryChange, rowsChange, selectionChange | queryChange, rowsChange, selectionChange |
| DataGrid | onChange, onHeaderRow, onRow | queryChange, selectionChange | queryChange, selectionChange |
| DatePicker | onChange, onOpenChange | update:modelValue | valueChange |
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
| MarkdownEditor | onPreviewChange, onValueChange | update:modelValue | valueChange |
| MarkdownPreview | — | — | — |
| Menu | onAction, onOpenKeysChange | selectItem | selectItem |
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
| Splitter | onResizeEnd, onSizeChange | sizeChange | sizeChange |
| Statistic | — | — | — |
| Steps | onChange | currentChange | currentChange |
| Switch | onBlur, onChange | update:modelValue | checkedChange, controlBlur |
| Table | onChange, onHeaderRow, onRow | queryChange, selectionChange | queryChange, selectionChange |
| Tabs | onValueChange | valueChange | valueChange |
| TextArea | — | update:modelValue | valueChange |
| TimePicker | onChange, onOpenChange | update:modelValue | valueChange |
| Timeline | — | — | — |
| Toast | onOpenChange | update:open | openChange |
| Toolbar | — | activate | activate |
| Tooltip | onOpenChange | openChange | openChange |
| Transfer | onValueChange | update:modelValue | valueChange |
| Tree | onCheckedKeysChange, onExpandedKeysChange, onSelectedKeysChange | checkedChange, expandedChange, selectedKeysChange, valueChange | checkedChange, expandedChange, selectedKeysChange, valueChange |
| TreeSelect | onExpandedKeysChange, onOpenChange, onValueChange | update:modelValue | valueChange |
| Treemap | onRootChange | rootChange | rootChange |
| Upload | — | filesChange | filesChange |
| WaterfallChart | — | — | — |
