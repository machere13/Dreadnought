# Сопоставление API по каталогу

После генерации каталога запустите `node tools/catalog/src/compareFrameworks.mjs`. Файл `tools/catalog/dist/framework-comparison.json` содержит пути свойств, варианты типов, обязательность, значения по умолчанию, ограничения привязок и слоты.

В таблице перечислены имена из основного React UI, для которых в соответствующем UI не найдено одноимённого свойства, слота или известного аналога. Последняя колонка считает привязки React без прямой пары по идентификатору, включая хуки и составные части. Числа приведены в порядке Vue / Angular.

Это список для ручной проверки. Нативные атрибуты HTML, проекция содержимого и события могут передаваться напрямую. Из унаследованных свойств отдельно проверяются основные атрибуты Button, Switch и Icon. Совпадение имени не подтверждает поведение.

| Компонент | Vue | Angular | Привязки без пары |
| --- | --- | --- | --- |
| Accordion | children, defaultValue, onValueChange, value | children, defaultValue, onValueChange, value | 7 / 7 |
| Alert | — | action, icon | 0 / 0 |
| Avatar | fallback | fallback | 0 / 0 |
| Badge | children, icon, iconPosition, target | children, icon, iconPosition, target | 0 / 0 |
| BarChart | children, dangerouslySetInnerHTML, defaultVisibleSeries, description, formatTick, formatValue, gapRatio, labels, minCategorySize, onVisibleSeriesChange, orientation, slotProps, visibleSeries, width | children, dangerouslySetInnerHTML, defaultVisibleSeries, description, formatTick, formatValue, gapRatio, labels, minCategorySize, onVisibleSeriesChange, orientation, slotProps, visibleSeries, width | 12 / 12 |
| BoxPlot | children, dangerouslySetInnerHTML, description, formatValue, labels, slotProps, valueLabel | children, dangerouslySetInnerHTML, description, formatValue, labels, slotProps, valueLabel | 12 / 12 |
| Breadcrumb | slotClassNames | slotClassNames | 0 / 0 |
| Button | name, ref, tabIndex, value, target | icon, iconPosition, name, ref, value, target | 1 / 1 |
| CandlestickChart | children, dangerouslySetInnerHTML, description, formatValue, labels, slotProps | children, dangerouslySetInnerHTML, description, formatValue, labels, slotProps | 10 / 10 |
| Card | cover, size, slotClassNames, variant | actions, cover, extra, footer, size, slotClassNames, variant | 0 / 0 |
| Cascader | allowClear, aria-label, aria-labelledby, autoAdjustOverflow, clearContent, clearLabel, defaultOpen, displayRender, emptyContent, form, id, indicator, invalid, name, nextIndicator, onOpenChange, onValueChange, open, optionRender, placement, popupClassName, renderSelectionMark, value | allowClear, aria-label, aria-labelledby, autoAdjustOverflow, clearContent, clearLabel, defaultOpen, displayRender, emptyContent, form, id, indicator, invalid, name, nextIndicator, onOpenChange, onValueChange, open, optionRender, placement, popupClassName, renderSelectionMark | 1 / 1 |
| Checkbox | indeterminate, slotProps | indeterminate, slotProps | 0 / 0 |
| CodeBlock | copyIcons, copyLabels, onCopy, onCopyError, slotClassNames | copyIcons, copyLabels, onCopy, onCopyError, slotClassNames | 0 / 0 |
| CommandPalette | children, className, closeIcon, closeLabel, defaultOpen, defaultQuery, emptyContent, filter, inputLabel, loading, loadingContent, onOpenChange, onQueryChange, onSelect, query, resultsLabel, shortcut | children, className, closeIcon, closeLabel, defaultOpen, defaultQuery, emptyContent, filter, inputLabel, loading, loadingContent, onOpenChange, onQueryChange, onSelect, query, resultsLabel, shortcut | 0 / 0 |
| CrudView | actions, controls, defaultRows, fields, getLabel, grid, headingLevel, load, onDelete, onSave, renderDialog, renderFields, renderGrid, title | actions, controls, defaultRows, fields, getLabel, grid, headingLevel, load, onDelete, onSave, renderDialog, renderFields, renderGrid, title | 1 / 1 |
| DataGrid | actions, bordered, dataSource, expandable, filterBar, loading, locale, onChange, onHeaderRow, onRow, pagination, processing, renderFilters, renderTable, rowHoverable, rowSelection, scroll, searchBy, size, slotProps, sticky, summary | actions, bordered, dataSource, expandable, filterBar, loading, locale, onChange, onHeaderRow, onRow, pagination, processing, renderFilters, renderTable, rowHoverable, rowSelection, scroll, searchBy, size, slotProps, sticky, summary | 1 / 1 |
| DatePicker | allowClear, defaultOpen, defaultValue, invalid, locale, mode, onChange, onOpenChange, open, placeholder, placement, ref, slotClassNames, value, weekStartsOn | allowClear, defaultOpen, defaultValue, invalid, locale, mode, onChange, onOpenChange, open, placeholder, placement, ref, slotClassNames, weekStartsOn | 1 / 1 |
| Descriptions | — | — | 0 / 0 |
| Drawer | children, closeOnBackdrop, closeOnEscape, content, defaultOpen, disabled, mountPolicy, onOpenChange, placement, size | children, closeOnBackdrop, closeOnEscape, content, defaultOpen, disabled, mountPolicy, onOpenChange, placement, size | 1 / 1 |
| Dropdown | arrow, autoAdjustOverflow, children, defaultOpen, initialFocus, menuProps, onAction, onOpenChange, open, selectedValue | arrow, autoAdjustOverflow, children, defaultOpen, initialFocus, menuProps, onAction, onOpenChange, open, selectedValue | 0 / 0 |
| Empty | — | action, icon | 0 / 0 |
| FilterBar | defaultValue, disabled, onValueChange, placeholder, renderAction, renderFilter, renderSearch, resetLabel, searchLabel, value | defaultValue, disabled, onValueChange, placeholder, renderAction, renderFilter, renderSearch, resetLabel, searchLabel | 1 / 1 |
| FloatingPanel | children, closable, closeIcon, closeLabel, content, defaultOpen, disabled, footer, onOpenChange, placement, rootClassName, rootStyle | children, closable, closeIcon, closeLabel, content, defaultOpen, disabled, footer, onOpenChange, placement, rootClassName, rootStyle | 1 / 1 |
| Form | form, onFinish | form, onFinish | 1 / 1 |
| FormView | onSubmit, renderResult, resetOnChange, testIds, title | onSubmit, renderResult, resetOnChange, testIds, title | 0 / 0 |
| FunnelChart | children, dangerouslySetInnerHTML, description, formatPercent, formatValue, labels, slotProps | children, dangerouslySetInnerHTML, description, formatPercent, formatValue, labels, slotProps | 10 / 10 |
| Gauge | children, dangerouslySetInnerHTML, description, formatValue, labels, slotProps | children, dangerouslySetInnerHTML, description, formatValue, labels, slotProps | 6 / 6 |
| Heatmap | children, colorScale, dangerouslySetInnerHTML, description, formatValue, labels, showValues, slotProps | children, colorScale, dangerouslySetInnerHTML, description, formatValue, labels, showValues, slotProps | 12 / 12 |
| Histogram | children, dangerouslySetInnerHTML, description, formatBoundary, labels, minCategorySize, slotProps, width | children, dangerouslySetInnerHTML, description, formatBoundary, labels, minCategorySize, slotProps, width | 10 / 10 |
| Icon | — | — | 0 / 0 |
| Input | clearContent, clearLabel, passwordVisibilityContent, passwordVisibilityLabels, renderStepButton, stepButtonLabels | clearContent, clearLabel, passwordVisibilityContent, passwordVisibilityLabels, renderStepButton, stepButtonLabels | 1 / 1 |
| Layout | direction | direction | 8 / 8 |
| LineChart | children, dangerouslySetInnerHTML, defaultVisibleSeries, description, formatX, formatY, labels, onVisibleSeriesChange, slotProps, visibleSeries, width, zoom | children, dangerouslySetInnerHTML, defaultVisibleSeries, description, formatX, formatY, labels, onVisibleSeriesChange, slotProps, visibleSeries, width, zoom | 14 / 14 |
| List | emptyContent, getGroup, getKey, loadingContent, renderActions, renderDescription, renderItem, size | emptyContent, getGroup, getKey, loadingContent, renderActions, renderDescription, renderItem, size | 0 / 0 |
| Loader | — | — | 0 / 0 |
| Mark | — | — | 0 / 0 |
| MarkdownEditor | allowClear, autoSize, clearLabel, defaultPreview, defaultValue, historyLimit, invalid, labels, maxRows, minRows, onPreviewChange, onValueChange, preview, renderPreview, renderToolbar, showCount, toolbar, uploadImage, value | allowClear, autoSize, clearLabel, defaultPreview, defaultValue, historyLimit, invalid, labels, maxRows, minRows, onPreviewChange, onValueChange, preview, renderPreview, renderToolbar, showCount, toolbar, uploadImage | 1 / 1 |
| MarkdownPreview | value | value | 0 / 0 |
| Menu | defaultOpenKeys, mode, onAction, onOpenKeysChange, openKeys, renderIndicator, selectedValue, slotProps | defaultOpenKeys, mode, onAction, onOpenKeysChange, openKeys, renderIndicator, selectedValue, slotProps | 1 / 1 |
| Modal | children, closable, closeIcon, closeLabel, closeOnBackdrop, closeOnEscape, content, defaultOpen, disabled, footer, mountPolicy, onOpenChange | children, closable, closeIcon, closeLabel, closeOnBackdrop, closeOnEscape, content, defaultOpen, disabled, footer, mountPolicy, onOpenChange | 1 / 1 |
| Pagination | onChange, pageSizeOptions, showQuickJumper, showSizeChanger, simple, slotClassNames, slotProps | onChange, pageSizeOptions, showQuickJumper, showSizeChanger, slotClassNames, slotProps | 0 / 0 |
| PieChart | children, dangerouslySetInnerHTML, defaultVisibleItems, description, labels, onVisibleItemsChange, slotProps, visibleItems, width | children, dangerouslySetInnerHTML, defaultVisibleItems, description, labels, onVisibleItemsChange, slotProps, visibleItems, width | 10 / 10 |
| Popconfirm | arrow, autoAdjustOverflow, cancelLabel, children, confirmLabel, description, errorMessage, onConfirm, pendingLabel | arrow, autoAdjustOverflow, cancelLabel, children, confirmLabel, description, errorMessage, onConfirm, pendingLabel | 0 / 0 |
| Popover | arrow, autoAdjustOverflow, children, content, defaultOpen, onOpenChange, open | arrow, autoAdjustOverflow, children, content, defaultOpen, onOpenChange, open | 3 / 3 |
| Progress | aria-valuemax, aria-valuemin, aria-valuenow | aria-valuemax, aria-valuemin, aria-valuenow | 0 / 0 |
| RadarChart | children, dangerouslySetInnerHTML, defaultVisibleSeries, description, labels, onVisibleSeriesChange, slotProps, visibleSeries, width | children, dangerouslySetInnerHTML, defaultVisibleSeries, description, labels, onVisibleSeriesChange, slotProps, visibleSeries, width | 8 / 8 |
| Radio | slotProps | slotProps | 0 / 0 |
| Sankey | children, dangerouslySetInnerHTML, description, formatValue, labels, nodeGap, slotProps | children, dangerouslySetInnerHTML, description, formatValue, labels, nodeGap, slotProps | 10 / 10 |
| ScatterChart | children, dangerouslySetInnerHTML, defaultVisibleSeries, description, formatSize, formatX, formatY, labels, maxBubbleRadius, onVisibleSeriesChange, pointRadius, sizeLabel, slotProps, visibleSeries, width | children, dangerouslySetInnerHTML, defaultVisibleSeries, description, formatSize, formatX, formatY, labels, maxBubbleRadius, onVisibleSeriesChange, pointRadius, sizeLabel, slotProps, visibleSeries, width | 12 / 12 |
| Select | allowClear, autoAdjustOverflow, clearContent, clearLabel, controlSize, defaultOpen, defaultValue, emptyContent, indicator, loading, loadingContent, maxCount, maxTagCount, multiple, onOpenChange, onValueChange, open, optionRender, placement, removeContent, removeLabel, showSearch, slotProps, tagRender, value, variant, virtual | allowClear, autoAdjustOverflow, clearContent, clearLabel, controlSize, defaultOpen, defaultValue, emptyContent, indicator, loading, loadingContent, maxCount, maxTagCount, multiple, onOpenChange, onValueChange, open, optionRender, placement, removeContent, removeLabel, showSearch, slotProps, tagRender, variant, virtual | 1 / 1 |
| Skeleton | — | — | 0 / 0 |
| Slider | defaultValue, form, marks, name, onValueChange, orientation, range, ref, renderThumb, slotProps, tooltip | defaultValue, form, marks, name, onValueChange, orientation, range, ref, renderThumb, slotProps, tooltip | 1 / 1 |
| Splitter | dir, disabled, maxSize, minSecondarySize, minSize, onResizeEnd, onSizeChange, orientation, primary, secondary, size, slotProps, step | dir, disabled, maxSize, minSecondarySize, minSize, onResizeEnd, onSizeChange, orientation, primary, secondary, size, slotProps, step | 1 / 1 |
| Statistic | variant | variant | 0 / 0 |
| Steps | completeIndicator, onChange, orientation | completeIndicator, onChange, orientation | 0 / 0 |
| Switch | name, onBlur, slotProps, value | slotProps | 0 / 0 |
| Table | bordered, dataSource, expandable, loading, locale, onChange, onHeaderRow, onRow, pagination, processing, rowHoverable, rowSelection, scroll, size, slotProps, sticky, summary | bordered, dataSource, expandable, loading, locale, onChange, onHeaderRow, onRow, pagination, processing, rowHoverable, rowSelection, scroll, size, slotProps, sticky, summary | 0 / 0 |
| Tabs | children, defaultValue, onValueChange, orientation | children, defaultValue, onValueChange, orientation | 7 / 7 |
| TextArea | clearContent, clearLabel | clearContent, clearLabel | 1 / 1 |
| TimePicker | allowClear, defaultOpen, defaultValue, disabledTime, invalid, onChange, onOpenChange, open, placement, ref, secondStep, showSeconds, slotClassNames, value | allowClear, defaultOpen, defaultValue, disabledTime, invalid, onChange, onOpenChange, open, placement, ref, secondStep, showSeconds, slotClassNames | 1 / 1 |
| Timeline | — | — | 0 / 0 |
| Toast | onOpenChange | action, closeIcon, icon, onOpenChange | 2 / 2 |
| Toolbar | loop, navigation, orientation | loop, navigation, orientation | 1 / 1 |
| Tooltip | arrow, autoAdjustOverflow, children, closeDelay, content, defaultOpen, describedBy, onOpenChange, open, openDelay | arrow, autoAdjustOverflow, children, closeDelay, content, defaultOpen, describedBy, onOpenChange, open, openDelay | 1 / 1 |
| Transfer | controls, labels, onValueChange, value | controls, labels, onValueChange | 0 / 0 |
| Tree | checkStrictly, checkedKeys, defaultCheckedKeys, defaultExpandedKeys, defaultSelectedKeys, disabled, expandedKeys, getCheckDisabled, getChildren, getDisabled, getKey, getLabel, getSelectable, multiple, onCheckedKeysChange, onExpandedKeysChange, onSelectedKeysChange, records, renderCheckbox, renderIndicator, renderLabel, renderSelectionMark, selectable, selectedKeys, slotClassNames | checkStrictly, checkedKeys, defaultCheckedKeys, defaultExpandedKeys, defaultSelectedKeys, disabled, expandedKeys, getCheckDisabled, getChildren, getDisabled, getKey, getLabel, getSelectable, multiple, onCheckedKeysChange, onExpandedKeysChange, onSelectedKeysChange, records, renderCheckbox, renderIndicator, renderLabel, renderSelectionMark, selectable, selectedKeys, slotClassNames | 1 / 1 |
| TreeSelect | allowClear, autoAdjustOverflow, checkStrictly, defaultExpandedKeys, defaultOpen, emptyContent, expandedKeys, getCheckDisabled, getChildren, getDisabled, getKey, getLabel, getSelectable, invalid, onExpandedKeysChange, onOpenChange, onValueChange, open, placement, records, ref, renderLabel, showSearch, slotClassNames, tagRender, value | allowClear, autoAdjustOverflow, checkStrictly, defaultExpandedKeys, defaultOpen, emptyContent, expandedKeys, getCheckDisabled, getChildren, getDisabled, getKey, getLabel, getSelectable, invalid, onExpandedKeysChange, onOpenChange, onValueChange, open, placement, records, ref, renderLabel, showSearch, slotClassNames, tagRender | 1 / 1 |
| Treemap | children, dangerouslySetInnerHTML, description, formatPercent, formatValue, labels, onRootChange, slotProps | children, dangerouslySetInnerHTML, description, formatPercent, formatValue, labels, onRootChange, slotProps | 14 / 14 |
| Upload | dropzone, slotClassNames, upload | dropzone, slotClassNames, upload | 1 / 1 |
| WaterfallChart | children, dangerouslySetInnerHTML, description, formatValue, labels, slotProps | children, dangerouslySetInnerHTML, description, formatValue, labels, slotProps | 10 / 10 |
