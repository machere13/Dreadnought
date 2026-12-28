# Полный перенос Dreadnought на Vue и Angular

Цель — собрать любой из шести демонстрационных экранов на каждом фреймворке без React. Эталон поведения — публичная сборка React и её контракты в каталоге. Границы пакетов и примеры подключения описаны в [руководстве](vue-angular.md).

Обе сборки содержат все 70 компонентов. Ссылки на результаты приёмки приведены в таблицах ниже. Для Pagination добавлены быстрый переход и смена размера страницы. Select поддерживает поиск, очистку и множественный выбор.

[Сопоставление публичных API](api-inventory.md) показывает, какие имена и привязки требуют ручной проверки.

[Браузерный аудит всех компонентов](browser-audit.md) содержит результаты и ограничения проверки для трёх фреймворков.

## Единица поставки

Одна строка — один компонент в двух фреймворках. Зависимости обозначают порядок реализации целевой версии. Внутри этапа независимые строки можно делать параллельно. Составные части входят в строку родителя. Знак «—» в зависимостях означает, что достаточно общего ядра и инфраструктуры этапа 0.

Столбцы Vue и Angular ведутся независимо. «План» означает отсутствие поставки, «База» — доступный компонент с непроверенным или частичным API. Для статуса «Готов» нужна ссылка на проверку по правилам в конце документа. Наличие экспорта само по себе этого статуса не даёт.

## 0. Основа для обеих реализаций

1. Сформировать для каждого компонента сопоставление React API с Vue и Angular. Ключ — идентификатор привязки и путь к свойству, событию или составной части. Учитывать варианты типов, обязательность, значения по умолчанию, ограничения и сочетания свойств. Каждую разницу фиксировать с причиной и проверкой эквивалентного поведения. Поддержку конкретной версии показывать в документации из каталога.
2. Чистые расчёты и переходы состояния оставить в Core. Реактивность, события, DOM и жизненный цикл реализовать в адаптерах. Общие классы, токены и графику брать из presentation. Если поведение есть только внутри React, сначала вынести вычисление и зафиксировать его тестом с текущим React-потребителем.
3. Для Vue использовать props, v-model, типизированные emits и именованные слоты. Для Angular — standalone-компоненты, сигналы, пары input/output и TemplateRef для контекста строки. Для составных частей применять provide/inject и DI с областью родителя. Не хранить активный экземпляр в глобальной переменной. Публичным хукам сопоставить useX и createX там, где пользователь может собрать свою разметку.
4. Создать общие тестовые данные по образцу [Pagination](pagination.json). Каждый сценарий задаёт начальные данные, действие, ожидаемое состояние, события и фокус. Прогонять на трёх реализациях. Для управляемого состояния проверить отказ родителя, для локального — сброс. В Angular Forms проверить writeValue без обратной эмиссии, touched, disabled, reset и очистку подписок. Реализовать Forms отдельно от базового входа.
5. Расширить извлечение API для составных частей, контекстных слотов, директив и обобщённых параметров. Для FormView проверить реальную потребность в отдельном адаптере. Сейчас в React у него только UI. Если компонент собирается из публичных частей, не добавлять пустой слой ради подсчёта.

## 1. Базовые действия, поля и обратная связь

| Компонент | Зависит от | Vue | Angular | Проверка перед приёмкой |
| --- | --- | --- | --- | --- |
| Icon | — | [Готов](reports/display.md#icon) | [Готов](reports/display.md#icon) | Сравнить набор имён, размеры, currentColor и доступное имя. Декоративная иконка скрыта от скринридера |
| Loader | — | [Готов](reports/display.md#loader) | [Готов](reports/display.md#loader) | Проверить контраст на кнопке и отдельно, подпись, сокращённую анимацию и отсутствие сдвига |
| Button | Icon, Loader | [Готов](reports/display.md#button) | [Готов](reports/display.md#button) | Проверить кнопку и ссылку, submit, loading, disabled, иконки и единственное событие активации |
| Switch | Loader | [Готов](reports/display.md#switch) | [Готов](reports/display.md#switch) | Проверить Space, блокировку при загрузке, отправку формы и отклонённое изменение |
| Input | Button, Icon | [Готов](reports/display.md#input) | [Готов](reports/display.md#input) | Добавить числовой режим, шаг, пароль и обрамление. Проверить IME, очистку, счётчик и сохранение каретки |
| TextArea | Icon | [Готов](reports/display.md#textarea) | [Готов](reports/display.md#textarea) | Проверить изменение ширины, пределы высоты, вставку, очистку и резервный расчёт высоты без field-sizing |
| Checkbox | Icon | [Готов](reports/display.md#checkbox) | [Готов](reports/display.md#checkbox) | Проверить Group и смешанное состояние. Проверить выбор всех с отключёнными вариантами |
| Radio | — | [Готов](reports/display.md#radio) | [Готов](reports/display.md#radio) | Проверить в Group стрелки, единственную точку Tab, разные формы и общий name |
| Empty | — | [Готов](reports/display.md#empty) | [Готов](reports/display.md#empty) | Проверить отсутствие данных и результатов поиска, пользовательское действие и длинный текст |
| Skeleton | — | [Готов](reports/display.md#skeleton) | [Готов](reports/display.md#skeleton) | Сверить размеры с готовым блоком. Исключить фокус на заглушке и мерцание при reduced motion |
| Progress | — | [Готов](reports/display.md#progress) | [Готов](reports/display.md#progress) | Проверить границы диапазона, подпись и доступное значение при обновлениях |
| Alert | Icon | [Готов](reports/display.md#alert) | [Готов](reports/display.md#alert) | Проверить варианты сообщений, действие, закрытие с клавиатуры и однократное объявление ошибки |
| Toast | Icon | [Готов](reports/display.md#toast) | [Готов](reports/display.md#toast) | Проверить очередь в ToastViewport, паузу при фокусе, закрытие и очистку таймеров |

## 2. Слои поверх страницы и выбор значений

Позицию относительно якоря вычисляет Core. Пакет `@dreadnought/dom` использует верхний слой браузера через popover и dialog, отслеживает изменение размеров и прокрутку. Перед приёмкой проверить работу в целевых браузерах и резервное позиционирование без поддержки Popover API. Вложенное окно закрывается первым, Escape не закрывает родителя повторно. При удалении триггера вернуть фокус ближайшему доступному элементу. Блокировку прокрутки снимать после закрытия последнего модального окна.

| Компонент | Зависит от | Vue | Angular | Проверка перед приёмкой |
| --- | --- | --- | --- | --- |
| Tooltip | — | [Готов](reports/display.md#tooltip) | [Готов](reports/display.md#tooltip) | Наведение, фокус, задержка, Escape и связь с описанием. Проверить края окна |
| Popover | — | [Готов](reports/display.md#popover) | [Готов](reports/display.md#popover) | Открыть по клику, переместить якорь, нажать внутри и снаружи, проверить возврат фокуса |
| Select | Popover, Input, Checkbox | [Готов](reports/display.md#select) | [Готов](reports/display.md#select) | Перенести combobox, поиск, группы, множественный выбор, лимит, очистку и виртуализацию. Проверить IME, aria-activedescendant и пропуск недоступных вариантов |
| Pagination | Select, Input | [Готов](reports/display.md#pagination) | [Готов](reports/display.md#pagination) | Добавить выбор размера и быстрый переход. Сверить пустую, последнюю страницу и уменьшение total |
| Menu | Icon | [Готов](reports/display.md#menu) | [Готов](reports/display.md#menu) | Проверить вложенные группы, поиск по буквам, выбранный пункт и пропуск disabled |
| Dropdown | Popover, Menu | [Готов](reports/display.md#dropdown) | [Готов](reports/display.md#dropdown) | Проверить открытие мышью и клавиатурой, выбор пункта, закрытие вложенного меню и фокус |
| Modal | Button, Icon | [Готов](reports/display.md#modal) | [Готов](reports/display.md#modal) | Проверить цикл Tab, два окна, отмену, ожидание сохранения и ошибку без закрытия |
| Drawer | Modal | [Готов](reports/display.md#drawer) | [Готов](reports/display.md#drawer) | Переиспользовать управление фокусом. Проверить направления, прокрутку содержимого и возврат на исходную строку |
| Popconfirm | Popover, Button | [Готов](reports/display.md#popconfirm) | [Готов](reports/display.md#popconfirm) | Проверить отмену и повтор после ошибки. Удаление выполняется один раз, фокус остаётся в таблице |
| FloatingPanel | Button, Icon | [Готов](reports/display.md#floatingpanel) | [Готов](reports/display.md#floatingpanel) | Проверить перенос и изменение размеров у границ, клавиатуру и снятие pointer capture |
| CommandPalette | Modal, Input | [Готов](reports/display.md#commandpalette) | [Готов](reports/display.md#commandpalette) | Проверить горячую клавишу, группы результатов, пустую выдачу, Enter, Escape и возврат фокуса |
| Slider | Tooltip | [Готов](reports/display.md#slider) | [Готов](reports/display.md#slider) | Проверить шаг, границы, указатель, клавиатуру и обновление подсказки |

## 3. Навигация, компоновка и содержимое

| Компонент | Зависит от | Vue | Angular | Проверка перед приёмкой |
| --- | --- | --- | --- | --- |
| Layout | Icon | [Готов](reports/display.md#layout) | [Готов](reports/display.md#layout) | Собрать Header, Sidebar, Content и Footer. Проверить сворачивание и узкую ширину |
| Splitter | — | [Готов](reports/display.md#splitter) | [Готов](reports/display.md#splitter) | Изменить размер мышью и клавиатурой, проверить минимумы панелей и повторный расчёт после resize |
| Toolbar | Button | [Готов](reports/display.md#toolbar) | [Готов](reports/display.md#toolbar) | Проверить порядок фокуса, недоступные действия и узкий контейнер |
| Card | — | [Готов](reports/display.md#card) | [Готов](reports/display.md#card) | Проверить шапку, действия, тело и нижнюю область по отдельности и вместе |
| Breadcrumb | — | [Готов](reports/display.md#breadcrumb) | [Готов](reports/display.md#breadcrumb) | Проверить ссылки, текущую страницу, длинный путь и пользовательский рендер |
| Accordion | Icon | [Готов](reports/display.md#accordion) | [Готов](reports/display.md#accordion) | Собрать Item, Trigger и Panel. Проверить независимые экземпляры и связь с панелью |
| Tabs | Icon | [Готов](reports/display.md#tabs) | [Готов](reports/display.md#tabs) | Собрать List, Tab и Panel. Проверить стрелки, удаление активной вкладки и восстановление фокуса |
| Steps | Icon | [Готов](reports/display.md#steps) | [Готов](reports/display.md#steps) | Проверить переход на доступный шаг, ошибку, завершение и перенос подписи |
| Tree | Checkbox, Icon | [Готов](reports/display.md#tree) | [Готов](reports/display.md#tree) | Проверить раскрытие, выбор ветки, частичное состояние, Home, End и стрелки |
| Avatar | Button | [Готов](reports/display.md#avatar) | [Готов](reports/display.md#avatar) | Проверить Group, ошибку загрузки изображения, инициалы и переполнение группы |
| Badge | — | [Готов](reports/display.md#badge) | [Готов](reports/display.md#badge) | Проверить ноль, предел счётчика, статус и наложение на дочерний элемент |
| Mark | — | [Готов](reports/display.md#mark) | [Готов](reports/display.md#mark) | Проверить повторные совпадения, пустой запрос, спецсимволы и сохранение исходного текста |
| CodeBlock | Icon | [Готов](reports/display.md#codeblock) | [Готов](reports/display.md#codeblock) | Проверить длинные строки, копирование и отказ буфера обмена |
| List | Empty, Skeleton | [Готов](reports/display.md#list) | [Готов](reports/display.md#list) | Проверить шаблон элемента, стабильность ключей, действия, загрузку и пустой список |
| Descriptions | — | [Готов](reports/display.md#descriptions) | [Готов](reports/display.md#descriptions) | Проверить раскладку пар, длинные значения, объединение ячеек и смену ширины |
| Timeline | — | [Готов](reports/display.md#timeline) | [Готов](reports/display.md#timeline) | Проверить порядок событий, пользовательские маркеры и длинное содержимое |
| Statistic | — | [Готов](reports/display.md#statistic) | [Готов](reports/display.md#statistic) | Проверить формат чисел, отрицательные значения, единицы и обновление данных |

## 4. Составные поля, формы и данные

| Компонент | Зависит от | Vue | Angular | Проверка перед приёмкой |
| --- | --- | --- | --- | --- |
| TreeSelect | Tree, Select | [Готов](reports/display.md#treeselect) | [Готов](reports/display.md#treeselect) | Проверить поиск в дереве, выбор нескольких узлов и сохранение раскрытых веток |
| Cascader | Popover, Icon | [Готов](reports/display.md#cascader) | [Готов](reports/display.md#cascader) | Проверить путь по уровням, смену родителя, заблокированную ветку и отмену |
| Transfer | Button, Checkbox, Input | [Готов](reports/display.md#transfer) | [Готов](reports/display.md#transfer) | Перенести выбранные элементы в обе стороны. Проверить фильтр и сохранение недоступных элементов |
| DatePicker | Select, Input, Button | [Готов](reports/display.md#datepicker) | [Готов](reports/display.md#datepicker) | Проверить одиночную дату и диапазон, високосный февраль, запрещённые дни, ввод и переходы по сетке |
| TimePicker | Input, Button, Popover | [Готов](reports/display.md#timepicker) | [Готов](reports/display.md#timepicker) | Проверить интервалы, запрещённое время, ручной ввод, полночь и очистку |
| Upload | Button, Loader, Progress | [Готов](reports/display.md#upload) | [Готов](reports/display.md#upload) | Проверить выбор и перетаскивание файлов, отмену, ошибку, повтор и освобождение ресурсов |
| MarkdownPreview | CodeBlock | [Готов](reports/display.md#markdownpreview) | [Готов](reports/display.md#markdownpreview) | Сравнить заголовки, ссылки, списки и код. Проверить экранирование разметки |
| MarkdownEditor | MarkdownPreview, Toolbar, Alert, Tooltip, TextArea | [Готов](reports/display.md#markdowneditor) | [Готов](reports/display.md#markdowneditor) | Проверить выделение, вставку, отмену, горячие клавиши и переход к предпросмотру |
| Form | Input, Checkbox, Select | [Готов](reports/display.md#form) | [Готов](reports/display.md#form) | Реализовать FormField и контекст формы. Проверить регистрацию и удаление полей, ошибки, reset, submit и фокус первой ошибки |
| FormView | Form, Button | [Готов](reports/display.md#formview) | [Готов](reports/display.md#formview) | Собрать форму по описанию, сменить зависимое поле, проверить сброс скрытого значения и повторную отправку |
| FilterBar | Input, Select, Button | [Готов](reports/display.md#filterbar) | [Готов](reports/display.md#filterbar) | Проверить поиск, снятие одного фильтра, общий сброс и перенос активных условий |
| Table | Checkbox, Radio, Input, Button, Pagination | [Готов](reports/display.md#table) | [Готов](reports/display.md#table) | Собрать Head, Body, Row, HeaderCell и Cell. Проверить сортировку, выбор, ширины при пустой выдаче и горизонтальную прокрутку |
| DataGrid | Table, FilterBar | [Готов](reports/display.md#datagrid) | [Готов](reports/display.md#datagrid) | Проверить единое состояние фильтров, сортировки и страниц. При смене запроса не показывать устаревший ответ |
| CrudView | DataGrid, Dropdown, Card, Modal, Form | [Готов](reports/display.md#crudview) | [Готов](reports/display.md#crudview) | Создать, изменить и удалить запись. Проверить ошибку сохранения, отмену и удаление последней строки страницы |

## 5. Визуализация данных

Сначала реализовать вертикальный срез BarChart. В Core оставить шкалы и геометрию, в адаптерах — размер контейнера, активную точку и контекст составных частей, в UI — тему, подписи и представление. Не копировать расчёты в шаблоны. Для всех графиков проверять пустые и вырожденные данные, смену ширины, контраст обеих тем и доступное текстовое представление. Состав частей сверять для каждого графика отдельно по его привязкам. Например, у Gauge нет табличной части, у Treemap есть собственная навигация.

| Компонент | Зависит от | Vue | Angular | Проверка перед приёмкой |
| --- | --- | --- | --- | --- |
| BarChart | Table, Pagination, Empty, Tooltip | [Готов](reports/display.md#barchart) | [Готов](reports/display.md#barchart) | Проверить столбцы по обе стороны нуля, легенду, таблицу и страницы |
| Histogram | BarChart | [Готов](reports/display.md#histogram) | [Готов](reports/display.md#histogram) | Проверить границы интервалов, одинаковые значения и крайние подписи на 320 px |
| LineChart | BarChart | [Готов](reports/display.md#linechart) | [Готов](reports/display.md#linechart) | Согласовать RangeControls, легенду, таблицу и выбранный диапазон |
| ScatterChart | BarChart | [Готов](reports/display.md#scatterchart) | [Готов](reports/display.md#scatterchart) | Проверить совпадающие точки, масштабы осей и выбор серии |
| PieChart | BarChart | [Готов](reports/display.md#piechart) | [Готов](reports/display.md#piechart) | Проверить нулевую сумму, маленькие секторы и исключение серии |
| RadarChart | BarChart | [Готов](reports/display.md#radarchart) | [Готов](reports/display.md#radarchart) | Проверить подписи по периметру, пересечения и скрытие серий |
| Heatmap | BarChart | [Готов](reports/display.md#heatmap) | [Готов](reports/display.md#heatmap) | Отличить нулевое значение от пропуска, проверить шкалу и подписи ячеек |
| BoxPlot | BarChart | [Готов](reports/display.md#boxplot) | [Готов](reports/display.md#boxplot) | Сверить ось, квартили, медиану, выбросы и таблицу |
| CandlestickChart | BarChart | [Готов](reports/display.md#candlestickchart) | [Готов](reports/display.md#candlestickchart) | Проверить одинаковые открытие и закрытие, экстремумы и порядок данных |
| WaterfallChart | BarChart | [Готов](reports/display.md#waterfallchart) | [Готов](reports/display.md#waterfallchart) | Сверить накопленные значения, уменьшения и промежуточный итог |
| FunnelChart | BarChart | [Готов](reports/display.md#funnelchart) | [Готов](reports/display.md#funnelchart) | Проверить нулевую ступень, подписи и порядок этапов |
| Gauge | BarChart | [Готов](reports/display.md#gauge) | [Готов](reports/display.md#gauge) | Проверить пределы, положение индикатора и легенду |
| Sankey | BarChart | [Готов](reports/display.md#sankey) | [Готов](reports/display.md#sankey) | Проверить связи, размеры узлов и соответствие табличным данным |
| Treemap | BarChart, Breadcrumb | [Готов](reports/display.md#treemap) | [Готов](reports/display.md#treemap) | Проверить переход в узел, путь, Location, возврат и обновление таблицы |

Зависимость от BarChart здесь означает готовность общих механизмов. Только Histogram использует сам BarChart в текущем UI. Импорт остальных графиков не должен подтягивать BarChart и все соседние визуализации.

## Приёмка и выпуск

1. Для каждой строки сделать отдельные коммиты с контрактом и тестами, реализациями Vue и Angular, фасадами, каталогом и примерами. Изменения в Core прогонять на React до подключения новых адаптеров. Сначала закрыть общие зависимости, затем переносить экраны по мере готовности строк.
2. Сравнить значения и события с эталоном при вводе мышью, клавиатурой и касанием. Проверить поддерживаемые состояния, доступные имена, фокус, два экземпляра, повторное монтирование, SSR и гидратацию. Снять одинаковые кадры обеих тем при ширине 320, 768 и 1440 px, включая открытое состояние и ошибки. Проверить обычную анимацию и reduced motion. Сохранить отчёт с версией сборки и объяснениями допустимых различий.
3. Прогнать типизацию и примеры из каталога, включая составные части. В MCP проверить list, search, get, context, check и запрос неизвестной привязки. Пример, ограничения и версия должны относиться к выбранному фреймворку. Проверить, что переключатель документации не показывает React-код для Vue или Angular.
4. Собрать чистые приложения из локальных архивов пакетов. Проверить, что Vue работает без Angular и React, Angular без Vue и React. Измерить размер импорта одной кнопки, одного графика и полного экрана, время до первого действия и задержки при прокрутке. Сравнить с предыдущей сборкой в одинаковых условиях.
5. Перенести файловый менеджер, канбан, аналитику, зависимую форму, CRUD и чат. Использовать одинаковые данные, действия и проверки результата. На каждом экране проверить узкую ширину, клавиатуру и смену темы. Приёмка библиотеки требует всех шести экранов на обоих фреймворках.

## Проверка охвата

[Итоговая проверка 70 компонентов](reports/parity-70.md) включает сравнение снимков, гидратацию, экраны и ограничения стенда.

После сборки UI и генерации каталога выполнить из корня проекта.

```sh
pnpm --filter @dreadnought/ui... build
pnpm catalog
node tools/catalog/src/checkAdapterPlan.mjs
pnpm catalog:examples
```

Первая проверка сверяет план, публичные экспорты и привязки. Режим `node tools/catalog/src/checkAdapterPlan.mjs --complete` дополнительно требует статус «Готов» со ссылкой на результаты для каждой строки в обоих фреймворках. Он проверяет наличие ссылок, содержание отчётов проверяет ревьюер. Пример ячейки после приёмки — `[Готов](reports/vue/button.md)`.
