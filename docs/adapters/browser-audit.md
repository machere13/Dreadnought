# Браузерная проверка компонентов

Проверены первые UI-примеры 70 компонентов из локального каталога в React, Vue и Angular. Одна строка соответствует трём отдельным страницам. Для каждой страницы проверяется горизонтальное переполнение документа в светлой и тёмной темах на ширинах 320, 768 и 1440 px. Внутреннюю прокрутку таблиц эта проверка не запрещает.

## Как читать результаты

В столбцах фреймворков указана клавиша для первого доступного элемента. Если исходного фокуса нет, проверка начинается с Tab. Затем отправляется Escape. Знак «—» означает, что дополнительной клавиши не было. Для Upload выбор файла пропускаем. У CodeBlock в Vue и Angular проверяем успешное копирование и отказ на имитации буфера обмена. Основной проход клавиатурой идёт при ширине 320 px с уменьшенной анимацией. Размер первой панели Splitter дополнительно меняется при ширине 768 px.

Для Accordion проверяется раскрытие, для Checkbox и Switch смена состояния, для Tabs выбор другой вкладки, для TextArea ширина до и после ввода. Для Dropdown, Popover, Popconfirm, Cascader, TreeSelect, Modal, Drawer и CommandPalette проверяется отсутствие открытой панели после Escape. Начальные состояния отличаются. Например, в React модальное окно открывается кнопкой, в двух других примерах окно уже открыто и Enter нажимает кнопку закрытия. В Vue и Angular дополнительно проверяются выбор и очистка Select, смена страницы и размера Pagination, видимость серии и фокус BarChart, перемещение и границы Slider. В Table проверяются выбор и раскрытие строки, в DataGrid одиночный выбор, в DatePicker переход с 29 февраля на 1 марта, в TimePicker выбор секунд. У Splitter проверяются шаг и отмена перетаскивания, у TreeSelect и Cascader возврат фокуса, у MarkdownEditor редактирование в режиме live и смена режима. В Menu проверяются раскрытие, фокус первого доступного дочернего элемента, возврат к родителю и сворачивание. Для остальных действий записываются роль, фокус и состояние DOM без автоматического вывода о корректности поведения.

Последний столбец описывает основной интерфейс Vue и Angular по [карте API](api-inventory.md) и наблюдениям в браузере. Отсутствие параметра означает, что он не объявлен в основной UI-привязке. Аналог может быть доступен через нативную разметку, слот или адаптер. Разные данные в примерах не позволяют сравнивать скриншоты попиксельно.

## Итог

В тестах адаптеров прошли 62 сценария Vue и 61 Angular. Проверено 160 шаблонов каждого фреймворка. В браузере дополнительная клавиша после фокусировки отправлена в 54 примерах React, 53 Vue и 53 Angular.

В последнем проходе Chrome проверены 140 примеров Vue и Angular в 840 сочетаниях ширины и темы. Ошибок выполнения и горизонтального переполнения страницы не обнаружено. Данные React в таблице относятся к предыдущему проходу по 70 примерам.

В полном проходе побайтно совпали 136 из 140 пар PNG для Vue и Angular. Сравнивались первые примеры на 320 px в тёмной теме и на 1440 px в светлой. После декодирования у Select и TextArea на 320 px отличались по два пикселя на один уровень яркости, у RadarChart на 1440 px — 20 пикселей с максимальной разницей 11 из 255. У Pagination на 320 px отличались 1737 пикселей, кнопки смещались на 4 px. После исправления разметки номера страницы повторная проверка Angular Pagination прошла на трёх ширинах в обеих темах. Оба новых снимка совпали с Vue, так что с учётом повторной проверки совпадают 137 из 140 пар. Сравнение этих кадров не охватывает все состояния или соответствие React.

При автоподборе высоты пустое поле React TextArea занимало 19 px. После исправления оно занимает 182 px и сохраняет ширину после ввода. В примерах UI для Vue и Angular поле Form заменено на DnInput, а кнопки Radio объединены в подписанную группу с отступами.

Для каждого обработчика с префиксом on в проверяемой части React UI найден кандидат в Vue и Angular. Сравнение не проверяет совпадение сигнатур и порядок событий.

Сопоставление имён оставило вопросы по 58 компонентам Vue и 61 Angular. Каждый случай требует ручной проверки. В частности, ещё отличаются настройки Table и DataGrid, шаблоны Select и настройка бегунков Slider.

| Компонент | React | Vue | Angular | Наблюдение |
| --- | --- | --- | --- | --- |
| Accordion | Enter | Enter | Enter | Вместо составных частей передаётся массив items. Для нескольких открытых панелей есть multiple и expanded |
| Alert | Enter | Enter | Enter | Событие закрытия называется close в Vue и closed в Angular |
| Avatar | — | — | — | Есть имя и изображение, нет отдельного fallback для произвольного содержимого |
| Badge | — | — | — | Есть счётчик и статус, нет пары icon и iconPosition |
| BarChart | Enter | Enter | Enter | Добавлены visibleSeries, defaultVisibleSeries и форматирование. Ориентация пока только вертикальная |
| BoxPlot | Enter | Enter | Enter | Значения в таблице и подсказках используют formatValue |
| Breadcrumb | Enter | Enter | Enter | Путь задаётся через items, у React дополнительно есть slotClassNames |
| Button | Enter | Enter | Enter | Иконка через слот Vue или вложенный dn-icon Angular. Проверен обработчик во время loading |
| CandlestickChart | Enter | Enter | Enter | Есть pageSize и formatValue |
| Card | Enter | — | — | Вместо size доступен compact. Нет настройки cover |
| Cascader | Enter | Enter | Enter | Проверен возврат фокуса после Escape. Открытие регулируют open и openChange. Нет autoAdjustOverflow |
| Checkbox | Space | Space | Space | Есть indeterminate. Проверен возврат к состоянию модели при отклонении изменения |
| CodeBlock | — | — | — | События copied и copyError передают код и ошибку. В тестах адаптеров проверены copyResult, copyLabels и отмена устаревшего результата. Нет copyIcons |
| CommandPalette | Enter | Enter | Enter | Проверены управляемый поиск, загрузка, пустая выдача, shortcut и выбор команды с полным объектом |
| CrudView | x | x | x | Проверены load, saveRecord, deleteRecord и rowsChange. Нет отдельной настройки grid и слота controls из React |
| DataGrid | x | x | x | Проверен одиночный выбор. Смена выделения не повторяет загрузку. Нет renderFilters и renderTable |
| DatePicker | Enter | Enter | Enter | Есть mode, open, locale и weekStartsOn. Интервал передаётся строкой через /, в React используется пара дат |
| Descriptions | — | — | — | Есть columns, layout и bordered. Произвольные значения требуют отдельной проверки |
| Drawer | Enter | Enter | Enter | Есть side, closeOnBackdrop и closeOnEscape. Проверены режимы монтирования, остаётся настройка размера |
| Dropdown | Enter | Enter | Enter | Проверены управляемое открытие и выбор пункта через selectItem. Нет initialFocus |
| Empty | — | — | — | Есть reason и announce. Объявление скринридером не проверено |
| FilterBar | x | x | x | Проверены начальные значения, подписи, блокировка и сброс. Нет renderAction |
| FloatingPanel | Enter | Enter | Enter | Есть open и title. Нет настройки closeIcon |
| Form | x | x | x | Сохранение через save и submitted. Проверено, что DnInput в примере занимает всю ширину подписи на 320 px |
| FormView | x | x | x | Проверены resetOnChange, отмена отправки и вывод последнего результата |
| FunnelChart | Enter | Enter | Enter | Есть formatPercent и formatValue |
| Gauge | Enter | — | — | Добавлен formatValue для значения и границ |
| Heatmap | Enter | Enter | Enter | Нет внешней colorScale |
| Histogram | Enter | Enter | Enter | Есть форматирование границ formatBoundary |
| Icon | — | — | — | Доступное имя задаётся через label |
| Input | x | x | x | Есть passwordToggle, нет настройки значков видимости |
| Layout | Enter | Enter | Enter | Есть breakpoint и defaultCollapsed. Нет direction |
| LineChart | Enter | Enter | Enter | Диапазон управляется через rangeControls. Есть visibleSeries, defaultVisibleSeries и visibilityChange |
| List | — | — | — | Есть items, loading и emptyText. Нет группировки через getGroup |
| Loader | — | — | — | В Angular доступны overlay и indicator. В Vue проверять через содержимое и слоты |
| Mark | — | — | — | Проверено, что выделение части слова не добавляет пробелов в текст |
| MarkdownEditor | Enter | Enter | Enter | Проверены ввод в live и возврат из preview. Есть historyLimit, defaultPreview и previewChange |
| MarkdownPreview | — | — | — | Markdown передаётся через source вместо value |
| Menu | Enter | Enter | Enter | Для выбранного пункта value задаёт aria-current. Проверены openKeys, клавиатура и переход к родителю |
| Modal | Enter | Enter | Enter | Закрытие по фону и Escape настраивается раздельно. Проверен жест с началом внутри окна |
| Pagination | Enter | Enter | Enter | В примере проверяется переход за последнюю страницу и смена размера. Есть simple и showTotal |
| PieChart | Enter | Enter | Enter | Есть innerRadius, visibleItems, defaultVisibleItems и visibilityChange |
| Popconfirm | Enter | Enter | Enter | Есть описание, pendingLabel и errorMessage. После отказа confirmAction можно повторить действие |
| Popover | Enter | Enter | Enter | Проверены open, openChange и блокировка при disabled |
| Progress | — | — | — | Есть value и max. Нужно проверять фактические атрибуты доступности |
| RadarChart | Enter | Enter | Enter | Поддерживаются visibleSeries и defaultVisibleSeries |
| Radio | Space | Space | Space | Пример теперь объединяет два варианта с явной подписью группы и отступом |
| Sankey | Enter | Enter | Enter | Есть formatValue и nodeGap |
| ScatterChart | Enter | Enter | Enter | Есть formatX, formatY, pointRadius и maxBubbleRadius. Оформление размера пузырьков требует проверки |
| Select | Enter | Enter | Enter | Есть virtual, maxTagCount, контролируемый open и сброс формы. Произвольные шаблоны тегов и пунктов пока недоступны |
| Skeleton | — | — | — | Есть count и variant. Примеры используют разное число строк |
| Slider | ArrowRight | ArrowRight | ArrowRight | Поддерживаются диапазон values, шаг, отметки и обе ориентации |
| Splitter | ArrowRight | ArrowRight | ArrowRight | Проверены Home, шаг стрелкой и отмена перетаскивания по Escape. resizeEnd передаёт размер и причину завершения |
| Statistic | — | — | — | Оформление переключается через outlined вместо variant |
| Steps | ArrowRight | ArrowRight | ArrowRight | Поддерживаются orientation и текст completeIndicator |
| Switch | Space | Space | Space | Пробел меняет состояние, выключенный переключатель исключается из FormData |
| Table | — | Enter | Enter | Проверены выбор и раскрытие с клавиатуры. Детали и итоги принимают текст или число, без произвольной разметки |
| Tabs | ArrowRight | ArrowRight | ArrowRight | Вертикальные вкладки используют стрелки вверх и вниз, горизонтальные — влево и вправо |
| TextArea | x | x | x | Исправлена ширина пустого поля с autoSize. Нет clearContent |
| TimePicker | Enter | Enter | Enter | Проверены showSeconds, secondStep, disabledTime и управление открытием. Пустое значение передаётся пустой строкой |
| Timeline | — | — | — | Есть items и reverse. Примеры различаются числом событий |
| Toast | Enter | Enter | Enter | Закрытие через update:open или openChange |
| Toolbar | ArrowRight | ArrowRight | ArrowRight | Есть orientation, loop и navigation. Проверены режимы native и roving |
| Tooltip | Enter | Enter | Enter | Отдельные openDelay и closeDelay. При открытии кнопка получает aria-describedby |
| Transfer | Enter | Enter | Enter | Подписи списков через sourceTitle и targetTitle. Нет controls |
| Tree | ArrowRight | ArrowRight | ArrowRight | Есть checkStrictly и множественный выбор через selectedKeys |
| TreeSelect | Enter | Enter | Enter | Проверен возврат фокуса после Escape. Есть expandedKeys, defaultExpandedKeys и showSearch |
| Treemap | Enter | Enter | Enter | Есть rootId, rootChange, formatPercent и formatValue |
| Upload | — | — | — | Запрос через request. Нет настройки dropzone |
| WaterfallChart | Enter | Enter | Enter | Есть domain, pageSize и formatValue |

## Повторный запуск

Соберите UI, обновите каталог и запустите из корня проекта следующие команды. Для последней команды нужен пакет Playwright с установленным Chromium. Переменная PLAYWRIGHT_PATH позволяет указать абсолютный путь к локальному пакету playwright, CHROME_PATH — к исполняемому файлу Chrome.

```sh
node tools/catalog/src/compareFrameworks.mjs
node tools/catalog/src/checkFrameworkExamples.mjs
node tools/catalog/src/browserParity.mjs
```

В каталоге tools/catalog/dist/parity сохраняются JSON по каждому фреймворку и снимки страниц на 320 и 1440 px. Браузерный сценарий выполняется в локальном доверенном проекте и запускает код примеров из каталога.

Статусы [плана](parity.md) остаются «База». Проверка не покрывает все варианты данных, события и состояния, SSR, гидратацию, экранные дикторы и шесть прикладных экранов в каждом фреймворке.
