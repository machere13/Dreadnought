# Браузерная проверка компонентов

Проверены первые UI-примеры 70 компонентов из локального каталога в React, Vue и Angular. Одна строка соответствует трём отдельным страницам. Для каждой страницы проверяется горизонтальное переполнение документа в светлой и тёмной темах на ширинах 320, 768 и 1440 px. Внутреннюю прокрутку таблиц эта проверка не запрещает.

## Как читать результаты


В последнем прогоне все 210 страниц прошли проверку на трёх ширинах в двух темах. Это 1 260 сочетаний. Клавиша совпала у 52 компонентов. Совпадение клавиши само по себе не доказывает одинаковый результат.

Отдельно проверяются 16 общих сценариев. В Tree проверяется сворачивание и раскрытие ветки со стрелок, затем переход к первому потомку. В Select и TreeSelect проверяется раскрытие по ArrowDown и закрытие по Escape с возвратом фокуса. Checkbox и Switch должны переключиться и вернуться в исходное состояние после второго Space. Input и TextArea принимают символ. В Tabs меняется вкладка, в Accordion раскрывается раздел. Drawer, Modal, Dropdown, Popover, Popconfirm, Cascader и CommandPalette открываются по Enter, закрываются по Escape и возвращают фокус к исходному элементу.

В столбцах фреймворков указана клавиша для первого доступного элемента. Если исходного фокуса нет, проверка начинается с Tab. Затем отправляется Escape. Знак «—» означает, что дополнительной клавиши не было. Для Upload выбор файла пропускаем. У CodeBlock в Vue и Angular проверяем успешное копирование и отказ на имитации буфера обмена. Основной проход клавиатурой идёт при ширине 320 px с уменьшенной анимацией. Размер первой панели Splitter дополнительно меняется при ширине 768 px.

Для Accordion проверяется раскрытие, для Checkbox и Switch смена состояния, для Tabs выбор другой вкладки, для TextArea ширина до и после ввода. Для Dropdown, Popover, Popconfirm, Cascader, TreeSelect, Modal, Drawer и CommandPalette проверяется отсутствие открытой панели после Escape. Для Modal, Drawer и CommandPalette во всех примерах Enter открывает диалог с кнопки. После Escape проверяется возврат фокуса к той же кнопке. В Vue и Angular дополнительно проверяются выбор и очистка Select, смена страницы и размера Pagination, видимость серии и фокус BarChart, перемещение и границы Slider. В Table проверяются выбор и раскрытие строки, в DataGrid одиночный выбор, в DatePicker переход с 29 февраля на 1 марта, в TimePicker выбор секунд. У Splitter проверяются шаг и отмена перетаскивания, у TreeSelect и Cascader возврат фокуса, у MarkdownEditor редактирование в режиме live и смена режима. В Menu проверяются раскрытие, фокус первого доступного дочернего элемента, возврат к родителю и сворачивание. Для остальных действий записываются роль, фокус и состояние DOM без автоматического вывода о корректности поведения.

Последний столбец описывает основной интерфейс Vue и Angular по [карте API](api-inventory.md) и наблюдениям в браузере. Отсутствие параметра означает, что он не объявлен в основной UI-привязке. Аналог может быть доступен через нативную разметку, слот или адаптер. Разные данные в примерах не позволяют сравнивать скриншоты попиксельно.

## Итог

В тестах адаптеров прошли 66 сценариев Vue и 65 Angular. Ещё 13 тестов в `packages/ui/tests/vueSlots.test.ts` проверяют рендер Vue и объединение классов. Проверка серверной разметки не охватывает гидратацию. Проверено 160 шаблонов каждого фреймворка. В браузере дополнительная клавиша после фокусировки отправлена в 54 примерах React, 53 Vue и 53 Angular.

В Chrome проверены все три фреймворка. Для Vue и Angular использована сборка с изменениями до fa43af03 включительно. Для Tooltip, Popover, Dropdown и Popconfirm проверено, что кнопка открытия имеет видимую подпись и совпадающее с ней доступное имя. При первом прогоне Angular навигация к Checkbox превысила 30 секунд. В повторном полном прогоне с тем же лимитом все страницы открылись без ошибок и горизонтального переполнения. Причина тайм-аута не установлена. Снимки не сохранялись.

В предыдущем сравнении снимков побайтно совпали 136 из 140 пар PNG для Vue и Angular. Сравнивались первые примеры на 320 px в тёмной теме и на 1440 px в светлой. После декодирования у Select и TextArea на 320 px отличались по два пикселя на один уровень яркости, у RadarChart на 1440 px — 20 пикселей с максимальной разницей 11 из 255. У Pagination на 320 px отличались 1737 пикселей, кнопки смещались на 4 px. После исправления разметки номера страницы повторная проверка Angular Pagination прошла на трёх ширинах в обеих темах. Оба новых снимка совпали с Vue, так что с учётом повторной проверки совпадают 137 из 140 пар. Сравнение этих кадров не охватывает все состояния или соответствие React.

При автоподборе высоты пустое поле React TextArea занимало 19 px. После исправления оно занимает 182 px и сохраняет ширину после ввода. В примерах UI для Vue и Angular поле Form заменено на DnInput, а кнопки Radio объединены в подписанную группу с отступами.

Для каждого обработчика с префиксом on в проверяемой части React UI найден кандидат в Vue и Angular. Сравнение не проверяет совпадение сигнатур и порядок событий.

В основной UI-привязке остались несопоставленные имена у 19 компонентов каждого фреймворка. У 14 графиков renderParts получает готовые DOM-узлы. Параметр children в React передаёт другой контекст, поэтому в отчёте он остаётся отдельной строкой. Ещё пять компонентов передают ссылку через ref в React. В Angular у директивы Button дополнительно не объявлены icon, name, value и target. Содержимое и нативные атрибуты задаются на самом элементе button или a.

| Каталог | Метод сопоставления | Vue | Angular |
| --- | --- | ---: | ---: |
| 2f8c6c59 | Исходный | 154 | 169 |
| 2f8c6c59 | С учётом проекции и недоступных свойств | 130 | 134 |
| 67402f65 | С учётом проекции и недоступных свойств | 60 | 64 |
| fa43af03 | Добавлены соответствия trigger и panel | 19 | 23 |

Это число несопоставленных имён, а не количество дефектов. Изменение методики объясняет разницу в первых двух строках. Для последней строки заново извлечены API из исходников. Из 41 нового соответствия на каждом фреймворке 31 найдено по имени и 10 через trigger и panel. Совпадение имени не гарантирует равнозначность типов, событий или доступных настроек.

| Компонент | React | Vue | Angular | Наблюдение |
| --- | --- | --- | --- | --- |
| Accordion | Enter | Enter | Enter | Вместо составных частей передаётся массив items. Для нескольких открытых панелей есть multiple и expanded |
| Alert | Enter | Enter | Enter | Событие закрытия называется close в Vue и closed в Angular |
| Avatar | — | — | — | fallback задаёт текст вместо инициалов |
| Badge | — | — | — | Есть icon, iconPosition и target. Вложенное содержимое передаётся через слот |
| BarChart | Enter | Enter | Enter | Добавлены visibleSeries, defaultVisibleSeries и форматирование. Есть orientation, parts и slotProps |
| BoxPlot | Enter | Enter | Enter | Значения в таблице и подсказках используют formatValue |
| Breadcrumb | Enter | Enter | Enter | Путь задаётся через items, у React дополнительно есть slotClassNames |
| Button | Enter | Enter | Enter | Иконка через слот Vue или вложенный dn-icon Angular. Проверен обработчик во время loading |
| CandlestickChart | Enter | Enter | Enter | Есть pageSize и formatValue |
| Card | Enter | — | — | Плотность задаёт size. Обложка передаётся через слот cover или атрибут dnCover |
| Cascader | Enter | Enter | Enter | Проверен возврат фокуса после Escape. Открытие регулируют open и openChange. Положение панели можно менять через placement и autoAdjustOverflow |
| Checkbox | Space | Space | Space | Есть indeterminate. Проверен возврат к состоянию модели при отклонении изменения |
| CodeBlock | — | — | — | События copied и copyError передают код и ошибку. В тестах адаптеров проверены copyResult, copyLabels и отмена устаревшего результата. Символы кнопки задаёт copyIcons |
| CommandPalette | Enter | Enter | Enter | Проверены управляемый поиск, загрузка, пустая выдача, shortcut и выбор команды с полным объектом |
| CrudView | x | x | x | Проверены load, saveRecord, deleteRecord и rowsChange. grid задаёт настройки таблицы, controls меняет готовые кнопки |
| DataGrid | x | x | x | Проверен одиночный выбор. Смена выделения не повторяет загрузку. renderFilters и renderTable получают готовые элементы |
| DatePicker | Enter | Enter | Enter | Есть mode, open, locale и weekStartsOn. Интервал передаётся строкой через /, в React используется пара дат |
| Descriptions | — | — | — | Есть columns, layout и bordered. Произвольные значения требуют отдельной проверки |
| Drawer | Enter | Enter | Enter | Есть side, closeOnBackdrop и closeOnEscape. Проверены режимы монтирования, размер задаёт size, сторону открытия — placement |
| Dropdown | Enter | Enter | Enter | Проверены управляемое открытие и выбор пункта через selectItem. initialFocus выбирает первый доступный или текущий пункт |
| Empty | — | — | — | Есть reason и announce. Объявление скринридером не проверено |
| FilterBar | x | x | x | Проверены начальные значения, подписи, блокировка и сброс. renderAction позволяет обернуть кнопку сброса |
| FloatingPanel | Enter | Enter | Enter | Есть closeIcon, footer, placement, rootStyle и rootClassName |
| Form | x | x | x | Сохранение через save и submitted. Проверено, что DnInput в примере занимает всю ширину подписи на 320 px |
| FormView | x | x | x | Проверены resetOnChange, отмена отправки и вывод последнего результата |
| FunnelChart | Enter | Enter | Enter | Есть formatPercent и formatValue |
| Gauge | Enter | — | — | Добавлен formatValue для значения и границ |
| Heatmap | Enter | Enter | Enter | Палитру ячеек можно задать через colorScale |
| Histogram | Enter | Enter | Enter | Есть форматирование границ formatBoundary |
| Icon | — | — | — | Доступное имя задаётся через label |
| Input | x | x | x | Текст и доступное имя кнопки видимости настраиваются отдельно. Есть renderStepButton |
| Layout | Enter | Enter | Enter | Есть breakpoint и defaultCollapsed. Направление задаёт direction |
| LineChart | Enter | Enter | Enter | Диапазон управляется через rangeControls. Есть visibleSeries, defaultVisibleSeries и visibilityChange |
| List | — | — | — | Есть items, loading и emptyText. getGroup группирует строки, getKey сохраняет их при обновлении |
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
| Select | Enter | Enter | Enter | Есть virtual, maxTagCount, контролируемый open и сброс формы. tagRender и optionRender меняют текст, произвольная разметка не поддерживается |
| Skeleton | — | — | — | Есть count и variant. Примеры используют разное число строк |
| Slider | ArrowRight | ArrowRight | ArrowRight | Поддерживаются values, шаг, отметки, обе ориентации и форматирование нативной подсказки |
| Splitter | ArrowRight | ArrowRight | ArrowRight | Проверены Home, шаг стрелкой и отмена перетаскивания по Escape. resizeEnd передаёт размер и причину завершения |
| Statistic | — | — | — | variant переключает outlined и plain |
| Steps | ArrowRight | ArrowRight | ArrowRight | Поддерживаются orientation и текст completeIndicator |
| Switch | Space | Space | Space | Пробел меняет состояние, выключенный переключатель исключается из FormData |
| Table | — | Enter | Enter | Проверены выбор и раскрытие с клавиатуры. Детали и итоги принимают текст или число, без произвольной разметки |
| Tabs | ArrowRight | ArrowRight | ArrowRight | Вертикальные вкладки используют стрелки вверх и вниз, горизонтальные — влево и вправо |
| TextArea | x | x | x | Исправлена ширина пустого поля с autoSize. Подпись кнопки очистки меняется через clearContent |
| TimePicker | Enter | Enter | Enter | Проверены showSeconds, secondStep, disabledTime и управление открытием. Пустое значение передаётся пустой строкой |
| Timeline | — | — | — | Есть items и reverse. Примеры различаются числом событий |
| Toast | Enter | Enter | Enter | Закрытие через update:open или openChange |
| Toolbar | ArrowRight | ArrowRight | ArrowRight | Есть orientation, loop и navigation. Проверены режимы native и roving |
| Tooltip | Enter | Enter | Enter | Отдельные openDelay и closeDelay. Идентификаторы describedBy сохраняются при закрытии |
| Transfer | Enter | Enter | Enter | У labels есть formatCount для счётчиков. controls задаёт классы и подсказки отдельных элементов |
| Tree | ArrowRight | ArrowRight | ArrowRight | Проверены records, запрет выбора строки и независимая блокировка флажка |
| TreeSelect | Enter | Enter | Enter | Проверен возврат фокуса после Escape. Для records проверена каскадная отметка с исключением заблокированного потомка |
| Treemap | Enter | Enter | Enter | Есть rootId, rootChange, formatPercent и formatValue |
| Upload | — | — | — | Встроенный запрос через request или внешняя очередь upload. Проверены повтор и удаление |
| WaterfallChart | Enter | Enter | Enter | Есть domain, pageSize и formatValue |

## Повторный запуск

Соберите UI, обновите каталог и запустите из корня проекта следующие команды. Для последней команды нужен пакет Playwright с установленным Chromium. Переменная PLAYWRIGHT_PATH позволяет указать абсолютный путь к локальному пакету playwright, CHROME_PATH — к исполняемому файлу Chrome.

```sh
node tools/catalog/src/compareFrameworks.mjs
node tools/catalog/src/checkFrameworkExamples.mjs
node tools/catalog/src/browserParity.mjs
node tools/catalog/src/compareBrowserParity.mjs
```

В каталоге tools/catalog/dist/parity сохраняются JSON по каждому фреймворку и снимки страниц на 320 и 1440 px. Чтобы сохранить только JSON, задайте PARITY_SCREENSHOTS=0. Сравнение завершается ошибкой, если отсутствует компонент, пропущена комбинация темы и ширины или нарушен общий сценарий. Браузерный сценарий выполняется в локальном доверенном проекте и запускает код примеров из каталога.

Статусы [плана](parity.md) остаются «База». Проверка не покрывает все варианты данных, события и состояния, полный серверный рендер, гидратацию, экранные дикторы и шесть прикладных экранов в каждом фреймворке.
