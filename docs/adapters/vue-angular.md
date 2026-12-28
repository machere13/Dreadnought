# Vue и Angular в Dreadnought

Пилот по [ADR-001](../../.architecture/decisions/adrs/ADR-001-vue-angular-adapters.md). В workspace, каталоге и MCP доступны Button, Switch, Pagination, Input, TextArea, Checkbox, Radio, Select, Icon, Loader, Empty, Skeleton, Progress, Alert, Toast, Tooltip, Popover, Menu, Dropdown, Popconfirm, Modal, Drawer, CommandPalette, FloatingPanel, Slider, Layout, Splitter, Toolbar, Card, Breadcrumb, Accordion, Tabs, Steps, Tree, Avatar, Badge, Mark, CodeBlock, List, Descriptions, Timeline, Statistic, TreeSelect, Cascader, Transfer, DatePicker, TimePicker, Upload, MarkdownPreview, MarkdownEditor, Form, FormView, FilterBar, Table, DataGrid, CrudView, BarChart, Histogram, LineChart, ScatterChart, PieChart, RadarChart, Heatmap, BoxPlot, CandlestickChart, WaterfallChart, FunnelChart, Gauge, Sankey и Treemap. [План полного переноса](parity.md) охватывает все компоненты и отдельно фиксирует готовность Vue и Angular.

## Как запустить

Из корня репозитория после установки зависимостей выполнить сборку UI вместе с зависимостями. Каждую команду запуска приложения выполнять в отдельном терминале.

```sh
pnpm --filter @dreadnought/ui... build
pnpm --filter @dreadnought/example-vue dev
pnpm --filter @dreadnought/example-angular dev
```

[Vue-пример](../../examples/vue/Queue.vue) использует v-model. [Angular-пример](../../examples/angular/main.ts) подключает Reactive Forms и компилятор Angular для JIT в Vite. Для Angular добавить в глобальные стили приложения `@dreadnought/ui/style.css` и `@dreadnought/themes/default.css`. Vue-фасад подключает их сам. Для распространения Angular-адаптера предназначен результат ng-packagr в `packages/adapters/angular/dist`.

Проверки адаптеров после сборки запускаются через `pnpm exec vitest run packages/adapters/vue/tests` и `pnpm --filter @dreadnought/angular test`. Примеры проверяют типы шаблонов при `pnpm --filter @dreadnought/example-vue --filter @dreadnought/example-angular build`.

## Что проверяем первым

Для сравнения Button, Icon, Switch и Loader откройте `/?parity` в каждом из трёх приложений. Проверьте кнопки с иконкой до и после текста, загрузку, заблокированные элементы и переключение клавишей пробела.

В Angular поместите иконку непосредственно в кнопку, например `<button dnButton iconPosition="end"><dn-icon name="search" />Поиск</button>`. При загрузке индикатор занимает место иконки. Обработчики `(click)` и `(dnActivate)` на самой кнопке в этот момент не вызываются.

Экран «Очередь заявок» содержит 37 записей. Switch оставляет только непрочитанные, Pagination меняет страницу, Button открывает заявку. Пользователь переходит на четвёртую страницу, включает фильтр, получает восемь записей и видит первую страницу. После отключения фильтра страница остаётся первой. Одни и те же данные и действия используются в React, Vue и Angular.

Так проверяются три разные задачи — нативное действие, поле формы и вычисляемое состояние.

## Пакеты и границы

| Назначение | Vue | Angular |
| --- | --- | --- |
| Реактивная логика для своей разметки | `@dreadnought/vue/logic` → `usePagination` | `@dreadnought/angular/logic` → `createPagination` |
| Компонент без оформления | `@dreadnought/vue/unstyled` → `PaginationAdapter` | `@dreadnought/angular/unstyled` → `DnPaginationAdapter` |
| Компонент с темой | `@dreadnought/ui/vue` → `DnPagination` | `@dreadnought/ui/angular` → `DnPagination` |
| Поля Angular Forms | — | `@dreadnought/angular/forms` → `DnSwitchValueAccessor` |

Исходники адаптеров живут в `packages/adapters/{vue,angular}/src/<семейство>/<компонент>`. Фасады — в `packages/ui/src/adapters/{vue,angular}`. Маска workspace уже охватывает оба пакета. Зависимости направлены от фасада к своему адаптеру и от адаптера к публичному `@dreadnought/core`. В адаптерах нет импортов UI, CSS, соседнего фреймворка и внутренних путей монорепозитория.

Потребитель готового UI устанавливает `@dreadnought/ui`, соответствующий пакет адаптера и свой фреймворк. В UI каждая пара объявлена как optional peer. В самом адаптере его фреймворк обязателен. Для Angular Forms нужен дополнительный peer `@angular/forms`, импортируемый только через `/forms`. Диапазоны поддерживаемых версий фиксируются после сборки на нижней и верхней границах. Для первого прототипа выбрать Vue 3 с Composition API и Angular со standalone-компонентами и сигналами.

## Одна пагинация в двух приложениях

### Vue

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DnPagination, DnSwitch } from '@dreadnought/ui/vue'

const page = ref(4)
const unread = ref(false)
</script>

<template>
  <DnSwitch v-model="unread" @update:model-value="page = 1">
    Только непрочитанные
  </DnSwitch>
  <DnPagination v-model:current="page" :total="unread ? 8 : 37" :page-size="10" />
</template>
```

Состояние читается через getter или ref, чтобы обновления props доходили до composable. `usePagination(() => props, onRequest)` возвращает вычисляемый `state` и методы `changePage`, `changePageSize`. В шаблоне доступен именованный слот `#summary="{ from, to, total }"`. У компонентов с несколькими узлами `inheritAttrs: false`, атрибуты передаются на целевой элемент вручную. В Switch `id`, `name`, `aria-*` и обработчики фокуса получает input, а `class` и `style` получает label.

### Angular

```ts
import { Component, signal } from '@angular/core'
import { DnPagination, DnSwitch } from '@dreadnought/ui/angular'

@Component({
  standalone: true,
  imports: [DnPagination, DnSwitch],
  template: `
    <dn-switch [checked]="unread()" (checkedChange)="filter($event)">
      Только непрочитанные
    </dn-switch>
    <dn-pagination [(current)]="page" [total]="unread() ? 8 : 37" [pageSize]="10" />
  `,
})
export class Queue {
  page = signal(4)
  unread = signal(false)

  filter(value: boolean) {
    this.unread.set(value)
    this.page.set(1)
  }
}
```

В реализации использовать `OnPush`, отдельные `input()` и `output()` для управляемых значений. Родитель вправе отклонить запрос. `createPagination(options, onRequest)` принимает функцию чтения сигналов и возвращает `state: Signal<PaginationState>` и те же две команды. Для своей сводки предусмотреть `TemplateRef` с контекстом `{ from, to, total }`. Текстовые подписи передаются через `ng-content`.

## Контракт поведения

| Компонент | Vue | Angular | Общая семантика |
| --- | --- | --- | --- |
| Button | `<DnButton @click="save">`, при `href` рендерится ссылка | `<button dnButton (dnActivate)="save()">`, `<a dnButton href="/docs">` | Действие по умолчанию имеет `type="button"`. `disabled` блокирует действие. При `loading` сохраняется фокус, выставляются `aria-busy` и `aria-disabled`. Заблокированная ссылка теряет `href` |
| Switch | `modelValue`, `update:modelValue`, `defaultChecked` | `checked`, `checkedChange`, `defaultChecked` | `input[type=checkbox][role=switch]` внутри label. Space и клик меняют значение один раз. При `loading` отменить переключение. Поддержать `name`, `required`, `invalid`, сброс и отправку формы |
| Pagination | `current`, `pageSize`, события `update:current`, `update:pageSize`, `change` | `current`, `pageSize`, события `currentChange`, `pageSizeChange`, `pageChange` | `nav` с доступным именем, кнопки страниц, ровно одна текущая с `aria-current="page"`. Нумерация с 1. Границы и доступность переходов вычисляет Core |

В Angular `dnActivate` обозначает разрешённое действие. Слушатель нативного `click` на том же элементе может сработать независимо от директивы. При блокировке отменять поведение браузера и не отправлять `dnActivate`. Обработчик приложения не должен одновременно подписываться на оба события.

### Владение состоянием

1. Значение, отличное от `undefined`, управляется родителем. Это относится и к `false`. В Vue для необязательного Boolean задать явный `default: undefined`. Иначе отсутствие значения смешивается с выключенным состоянием.
2. При отсутствии значения использовать локальное состояние из `defaultChecked`, `defaultCurrent` или `defaultPageSize`. В Pagination владение страницей и размером независимо. Начальные значения — 1 и 10.
3. Действие вычисляет следующий снимок через Core. При повторном выборе и `disabled` события отсутствуют. При смене размера сначала запросить размер, затем страницу 1, если она изменилась. В конце отправить одно сводное событие `{ current, pageSize }`. В React ему соответствует существующий `onChange(current, pageSize)`.
4. Обновление входов молчит. При сокращении `total` отобразить последнюю допустимую страницу. В локальном режиме запомнить её. В управляемом режиме сохранить вход родителя. В примерах выше родитель сам сбрасывает страницу при смене фильтра.
5. При отказе родителя Switch восстанавливает нативный `checked` после обработки события. Если это обычная HTML-форма, reset восстанавливает локальное начальное значение без события. В управляемом режиме источник истины остаётся у родителя.

В [контрольных данных](pagination.json) каждая строка задаёт независимый вызов `getPaginationState(input)`. В `expected` перечислены проверяемые поля. Для `previous` и `next` значение `null` в JSON обозначает `undefined` в Core. Поле `error` задаёт ожидаемый класс исключения. События и последовательность смены фильтра проверяются отдельно в приложениях.

### Angular Forms

`DnSwitchValueAccessor` — отдельная standalone-директива для `dn-switch` и `dn-switch-adapter` с `formControl`, `formControlName` или `ngModel`. Зарегистрировать через `NG_VALUE_ACCESSOR` с `multi: true`. Директива получает контракт поля через токен из адаптера. UI предоставляет тот же контракт без зависимости адаптера от UI.

- `writeValue` принимает boolean, при reset преобразует null в false и ничего не отправляет обратно.
- `registerOnChange` подключает только пользовательские изменения, `registerOnTouched` — уход фокуса с input.
- `setDisabledState` синхронизирует нативное поле. Отключение формы нельзя отменить локальным `disabled=false`.
- При активном контроле формы исключить параллельное управление через `checked` или `defaultChecked`. В режиме разработки сообщать о конфликте.

## Оформление и сборка

1. Сохранить `buttonPresentation`, `switchPresentation` и `paginationPresentation` из общего UI. Фасады передают классы корня и слотов в адаптер. Для Switch карта применяется к `label[data-ui=switch]`, внутри сохраняются `data-slot="control"`, `indicator` и `label`. Не ставить класс label на внешний Angular-host.
2. Устранить утечку `React.CSSProperties` в [Heatmap](../../packages/ui/src/presentation/Visualization/Heatmap/heatmapPresentation.ts). Для двух CSS-переменных достаточно типа с ключами `--heatmap-cell-bg` и `--heatmap-cell-text`. Проверить совместимость React style на границе фасада. Проверить дерево зависимостей `@ant-design/icons` и вынести React-иконки из обязательных зависимостей общего UI до публикации.
3. Vue собирать в ESM с декларациями для шаблонов. Angular собирать через `ng-packagr` в режиме partial compilation. В дистрибутив UI включать скомпилированный Angular-фасад с отдельным экспортом типов и FESM. Не пропускать его через React-плагин Vite. Внутренние ссылки фасада на карты классов должны разрешаться через общий публичный экспорт UI.
4. [Сборка UI](../../packages/ui/vite.config.ts) сейчас подключает CSS только в React-входе. Для Vue добавить аналогичное подключение. Для Angular пилот подключает `@dreadnought/ui/style.css` и `@dreadnought/themes/default.css` один раз в глобальных стилях приложения. Указать это в примере установки. Проверить production tree shaking, отсутствие повторных стилей и совпадение имён CSS Modules.
5. Собирать из упакованных архивов в отдельных проектах вне workspace с отключённой автоматической установкой peer dependencies. Проверять шаблоны через `vue-tsc` и Angular `strictTemplates`. Сборка с `skipLibCheck: false` должна проходить без React и его типов. Аналогично React-проект не требует Vue или Angular.

## Каталог, MCP и документация

У каждого компонента один идентификатор. Для Button, Switch, Pagination, Input, TextArea, Checkbox, Radio, Select, Icon, Loader, Empty, Skeleton, Progress, Alert, Toast, Tooltip, Popover, Menu, Dropdown, Popconfirm, Modal, Drawer, CommandPalette, FloatingPanel, Slider, Layout, Splitter, Toolbar, Card, Breadcrumb, Accordion, Tabs, Steps и Tree доступны готовые компоненты `vue-ui` и `angular-ui` и варианты без оформления `vue-adapter` и `angular-adapter`. Для контекста по умолчанию используется React. Запрос неподдерживаемой пары компонента и фреймворка возвращает `UNKNOWN_BINDING`.

На странице компонента выберите фреймворк рядом с хлебными крошками. Ссылку можно передать вместе с параметром, например `/components/switch/?framework=vue`. Указанный в ссылке фреймворк имеет приоритет над сохранённым выбором.

После сборки пакетов выполните из корня проекта

```sh
pnpm catalog
node tools/catalog/src/checkFrameworkExamples.mjs
node tools/catalog/src/query.mjs get Switch --framework vue --section examples --project examples/vue
node tools/catalog/src/query.mjs context --framework angular --components Button,Pagination --layer 2 --project examples/angular
```

В MCP передайте `framework` в `dreadnought_list`, `dreadnought_search`, `dreadnought_get` или `dreadnought_context`. Для `get` можно задать точный `binding`. Для `context` используйте `layer: 2` для адаптеров и `layer: 3` для UI. Проверка проекта требует установки пакета соответствующего адаптера, а для UI также пакета `@dreadnought/ui`.

[Генератор](../../tools/catalog/src/frameworkApi.mjs) читает исходники публичных точек входа через TypeScript. Для Vue он разбирает props, emits и SlotsType, для Angular — signal inputs, outputs, селекторы, наследование и hostDirectives. Описания и шаблоны примеров остаются в [frameworkBindings.mjs](../../tools/catalog/src/frameworkBindings.mjs). Скрипт проверки компилирует примеры через vue-tsc и ngc со строгими шаблонами. Отдельные точки входа logic и forms пока не представлены в каталоге.

## Текстовые поля

Input и TextArea используют общее ядро и классы темы. Для управления значением используйте `v-model` во Vue или `[(value)]` в Angular. Для начального текста без внешнего состояния задайте `defaultValue`. У Input доступны типы text, search, email, password, tel, url и number. TextArea принимает число строк через rows. Свойства `allowClear` и `showCount` включают очистку и счётчик символов. Для автоматической высоты TextArea задайте `autoSize`, `minRows` и `maxRows`. Автоматическая высота требует поддержки CSS `field-sizing: content`. Для number передайте min, max и step. Модель остаётся строкой, в том числе при очистке. Для показа пароля задайте passwordToggle. Текст до и после поля задают prefix и suffix. Поддержка Angular Forms для текстовых полей пока недоступна.

## Иконки и загрузка

DnIcon использует общий набор из 33 имён. Передайте label для смысловой иконки. Без подписи она скрыта от скринридера. В адаптер без оформления передайте собственное изображение.

DnLoader принимает loading, delay в миллисекундах, size, label и showLabel. Во Vue содержимое по умолчанию включает режим наложения, для своей графики используйте слот indicator. В Angular для наложения задайте overlay, для замены индикатора передайте TemplateRef в indicator. Пока загрузка активна, дочерние элементы недоступны даже во время задержки.

Откройте /?controls в любом из двух приложений для проверки полей, иконок и загрузки. Общие проверки доступности находятся в packages/adapters/tests/indicatorContract.mjs.

Checkbox принимает логическое значение, Radio и Select работают со строками. Во Vue используйте `v-model`. В Angular привяжите `[(checked)]` для Checkbox, `[(selected)]` для Radio и `[(value)]` для Select. В группе Radio задайте общее имя и разные значения. Нативный Select поддерживает одиночный выбор без поиска. Массив `options` содержит подписи label, уникальные непустые value и необязательный признак disabled. Примеры есть в очереди заявок при раскрытии строки.

## Настройки уведомлений

Откройте `/?feedback` в любом из двух приложений. Исходники примеров доступны для [Vue](../../examples/vue/Feedback.vue) и [Angular](../../examples/angular/feedback.ts).

DnCheckboxGroup принимает массив выбранных значений, DnRadioGroup — одно значение. Передайте варианты через options. В Angular укажите для каждой группы радиокнопок отдельное имя в name. В MCP эти компоненты можно найти по запросам Checkbox.Group и Radio.Group.

Снимите все флажки, чтобы увидеть DnEmpty с кнопкой восстановления. Выберите канал, чтобы вернуть DnSkeleton. DnProgress показывает число выбранных каналов, а DnAlert объясняет, почему один из них недоступен.

Кнопка «Сохранить» открывает DnToast внутри DnToastViewport (Toast.Viewport в MCP). Для управления уведомлением используйте v-model:open во Vue или [(open)] в Angular. Таймер останавливается при наведении и фокусе внутри сообщения. Значение duration задаётся в миллисекундах, ноль отключает автоматическое закрытие.

## Окна и команды

Откройте `/?overlays` в приложении [Vue](../../examples/vue/Overlays.vue) или [Angular](../../examples/angular/overlays.ts). В разделе «Проверка» откройте «Подробности». Первый Escape закрывает боковую панель, второй возвращает фокус на кнопку «Проверка».

Для Modal, Drawer, FloatingPanel и CommandPalette передайте open и обработайте openChange. В Angular можно использовать [(open)]. Меню принимают массив items с полями value, label и необязательными group и disabled. Событие selectItem возвращает value выбранного пункта. В этой версии группы плоские, без вложенных подменю. Для Slider передайте value и обработайте valueChange. Для диапазона включите range, передайте пару чисел через values и обработайте valuesChange. Свойства defaultValue и defaultValues нужны для локального состояния. При step=null доступны только значения из marks.

Общий пакет @dreadnought/dom связывает DOM с расчётами Core. Он следит за размерами и прокруткой, управляет стеком окон и блокирует прокрутку до закрытия последнего диалога. Для размещения поверх страницы используются нативные popover и dialog.

## Рабочее пространство

Откройте `/?workspace` в приложении [Vue](../../examples/vue/Workspace.vue) или [Angular](../../examples/angular/workspace.ts). Оба экрана используют [один набор данных](../../examples/queue/workspace.ts). Сузьте окно, разверните боковую панель и проверьте навигацию в дереве. В области «Файлы» отметьте один из дочерних узлов. Родительская ветка получит частичную отметку.

Для Splitter задайте size для управления из приложения или defaultSize для начального размера. minSize и minSecondarySize имеют приоритет над minFirst и minSecond. maxSize ограничивает первую панель. Для orientation="vertical" контейнеру нужна заданная высота. Горизонтальные стрелки учитывают dir, шаг задаёт step. Событие sizeChange передаёт число, resizeEnd — объект с полями size и reason (commit или cancel). Escape отменяет перетаскивание. При нехватке места панели располагаются друг под другом.

Layout, Splitter и Card принимают содержимое через именованные слоты во Vue и проекцию по атрибутам в Angular. Tabs и Accordion принимают массив items. Для Tabs можно передать содержимое активной панели, для Accordion текст раздела берётся из description. Для Steps передавайте номер текущего шага от единицы и обновляйте его по currentChange.

## План внедрения

| Этап | Результат | Условие перехода |
| --- | --- | --- |
| 0. Независимость UI | Чистые Vue и Angular приложения используют карты классов | Нет React в типах и дереве исполнения. Существующий React-потребитель собирается |
| 1. Button | Действие и ссылка в обоих адаптерах, готовые фасады | Проверены клавиатура, блокировка, отправка формы, загрузка, светлая и тёмная темы |
| 2. Switch | Нативная форма, Vue model, Angular Forms | Один сигнал на изменение. Reset, blur, disabled и отказ родителя проходят без рассинхронизации |
| 3. Pagination | Экран очереди, сводка, переходы и изменение размера через логику | [Контрольные данные](pagination.json) проходят во всех реализациях. Для быстрого перехода и смены размера включите showQuickJumper и showSizeChanger |
| 4. Каталог | Для каждого компонента есть проверенные примеры и привязки | Проверены list, search, get, check и запрос отсутствующего компонента. Сборка из архивов воспроизводится в CI |
| 5. Полная библиотека | [План переноса](parity.md) | Каждая строка принята для обоих фреймворков, проверены шесть экранов |

На каждом этапе прогонять реальные приложения в браузере при 320 и 1440 px, в обеих темах. При SSR исключить доступ к DOM до монтирования. Проверить стабильность ID при гидратации, два экземпляра на одной странице и повторное монтирование. Для Vue использовать `useId()`, для Angular — явный входной ID при необходимости связи между узлами и детерминированный генератор на экземпляр приложения. Подписки и наблюдатели снимать при размонтировании. Анимации проверять отдельно с обычными и сокращёнными движениями.

## Первоисточники

- [Vue — модели и события](https://vuejs.org/guide/components/v-model.html), [идентификаторы при SSR](https://vuejs.org/api/composition-api-helpers.html#useid)
- [Angular — inputs](https://angular.dev/guide/components/inputs), [outputs](https://angular.dev/guide/components/outputs), [ControlValueAccessor](https://angular.dev/api/forms/ControlValueAccessor), [формат пакета](https://angular.dev/tools/libraries/angular-package-format)
- [Текущий usePagination](../../packages/adapters/react/src/Navigation/Pagination/usePagination.ts), [SwitchAdapter](../../packages/adapters/react/src/Fields/Switch/SwitchAdapter.tsx)

## Сводка релиза

Откройте `/?report` в [Vue](../../examples/vue/Report.vue) или [Angular](../../examples/angular/report.ts). Раскройте группу участников, завершите обе проверки и скопируйте команду сборки. Обе версии используют [общие данные](../../examples/queue/report.ts).

- **Avatar**. Передайте имя в name и адрес фотографии в src. Если фотография не загрузится, появятся инициалы. Для группы используйте DnAvatarGroup с items и maxCount.
- **Badge**. Для подписи задайте label, для числа — count. showZero оставляет ноль видимым. Чтобы разместить счётчик поверх аватара, включите overlay и вложите аватар в Badge.
- **Mark**. Без text выводится декоративный маркер. Задайте text и query, чтобы выделить все вхождения строки без учёта регистра.
- **CodeBlock**. Передайте исходный текст в code, а название языка в language. В copyLabels можно задать подписи copy, copied и error. При успехе copied передаёт скопированный текст, при отказе copyError передаёт ошибку браузера. Затем copyResult сообщает результат в виде true или false. Если код изменился до завершения операции, события для старого текста не приходят.
- **List**. Каждой строке нужны уникальный id и label. Во Vue настройте слоты item и actions с параметрами item и index. В Angular передайте itemTemplate и actionsTemplate с let-row и let-i="index".
- **Descriptions**. Задайте columns от 1 до 4. У каждой пары есть id, label и value. Для строки на всю ширину укажите span: «full».
- **Timeline**. Передайте события с id и title. В timestamp укажите dateTime и label, в marker — символ. reverse меняет порядок без изменения исходного массива.
- **Statistic**. Укажите label, value и единицу измерения unit. Для сравнения передайте change с полями value и label. Формат задают locale и formatOptions.

## Настройка доступа

Откройте `/?access` в [Vue](../../examples/vue/Access.vue) или [Angular](../../examples/angular/access.ts). В обоих примерах значения — массивы строк. Для управляемого состояния используйте `v-model` во Vue и `[(value)]` в Angular. Для локального состояния можно передать `defaultValue`.

У Tooltip, Dropdown, Popover, TreeSelect и Cascader параметр defaultOpen открывает список при загрузке. Если задан open, обработайте openChange и обновите open в приложении. Без этого список сохранит своё состояние. Для Tooltip время открытия и закрытия задают openDelay и closeDelay в миллисекундах. Существующий delay применяется, если openDelay не передан.

У Popconfirm передайте действие в confirmAction. До завершения операции кнопка показывает pendingLabel. При отказе появляется errorMessage, а действие можно повторить. Событие confirm приходит только после успеха.

У TreeSelect и Cascader кнопку очистки можно скрыть через allowClear или переименовать через clearLabel.

В Select можно заменить индикатор раскрытия через `indicator`, содержимое кнопки очистки через `clearContent` и значок удаления метки через `removeContent`. В Vue и Angular эти параметры принимают текст. Доступные названия кнопок задаются отдельно через `clearLabel` и `removeLabel`.

- **TreeSelect**. Для управляемого раскрытия веток используйте expandedKeys и expandedKeysChange, для начального состояния — defaultExpandedKeys. Поиск можно отключить через showSearch, текст пустой выдачи задаёт emptyContent. Передайте items с уникальными ключами value. Включите multiple для выбора целой ветки. Поиск показывает путь к совпадению, а после очистки возвращает раскрытые ветки. Даже в одиночном режиме значение — массив ключей.
- **Cascader**. Передайте options с вложенными children. Значение обновится после выбора конечного пункта и будет содержать весь путь. Escape отменяет незавершённый выбор.
- **Transfer**. В items задайте уникальный id и label для каждой строки. Значение хранит id правой колонки. Поиск учитывает label и description. Переносятся только отмеченные видимые строки без disabled.

## Планирование встречи

Откройте `?compose` в приложении примеров Vue или Angular. В Vue используйте `v-model`, в Angular — `[(value)]` для даты, времени и текста.

- DatePicker принимает дату в формате YYYY-MM-DD. Для интервала задайте mode="range" или включите range и разделите даты косой чертой. Пара placeholder задаёт подписи начала и конца. locale меняет названия месяца и дней недели, weekStartsOn задаёт первый день от 0 (воскресенье) до 6 (суббота). disabledDate получает дату и объект с началом интервала в from.
- TimePicker возвращает HH:mm:ss. По умолчанию секунды равны нулю. Включите showSeconds и задайте secondStep, чтобы выбирать секунды. В disabledTime можно ограничить часы через hours, минуты через minutes(hour) и секунды через seconds(hour, minute). Ограничения действуют и при вводе с клавиатуры.
- Оба поля поддерживают defaultValue и defaultOpen. Для управления видимостью передайте open и обработайте openChange. Если родитель оставляет open без изменения, панель сохраняет своё состояние. В Vue используйте @open-change, в Angular — (openChange). Для запрета редактирования задайте readOnly. Пустая строка очищает поле.
- Upload сообщает о выборе через filesChange. Обработчик request(file, signal, progress) возвращает Promise, учитывает AbortSignal и передаёт прогресс от 0 до 100. В примере файл остаётся на устройстве.
- MarkdownEditor поддерживает выделение, отмену и повтор. Задайте начальный текст через defaultValue и глубину истории через historyLimit. Параметр defaultPreview выбирает начальный режим. В edit виден текст, в live текст и результат, в preview только результат. Для управления режимом из приложения передавайте preview и обрабатывайте previewChange. Передайте его текст в source у MarkdownPreview для синхронного просмотра. Поддерживаются заголовки, списки, выделение, ссылки и блоки кода. HTML выводится текстом, изображения заменяются подписью.

Поля монтируются в браузере после создания контейнера. Серверный рендеринг содержимого пока не поддерживается.

## Проекты команды

В примере `?records` обе сборки показывают один реестр. Изменения хранятся в памяти до перезагрузки.

- **Form** собирает именованные поля из текущей формы. Вложите DnFormField с объектом field. Укажите key, label, initial и при необходимости required. Для проверки передайте validate(values), которая возвращает ошибки по ключам. В save(values, signal) можно отправить данные. Событие submitted приходит после успешного сохранения.
- **FormView** строит форму по fields. Объект `when: { key: 'stage', value: 'В работе' }` показывает поле только на этом этапе. Скрытые поля очищаются и исключаются из результата.
- **FilterBar** возвращает query и filters. В Vue для двусторонней связи используйте v-model, в Angular — [(value)]. Фильтр описывают key, label и массив строк options.
- **Table** принимает rows и columns. У каждой строки должен быть уникальный id или другой ключ, заданный в rowKey. Включите selectable и слушайте selectionChange. Для ручной разметки без columns используйте DnTableHead, DnTableBody, DnTableRow, DnTableHeaderCell, DnTableCell. В Angular это директивы dnTableHead, dnTableBody, dnTableRow, dnTableHeaderCell, dnTableCell на thead, tbody, tr, th, td соответственно.
- В Table, DataGrid и CrudView через rowSelection можно включить одиночный выбор (type: 'radio') или множественный (type: 'checkbox'). Для локального состояния задайте defaultSelectedRowKeys. При передаче selectedRowKeys обновляйте их в onChange(keys, rows). На удалённой странице rows содержит только загруженные выбранные записи. Выбор страницы пропускает строки, для которых getCheckboxProps вернул { disabled: true }.
- Через expandable задайте expandedRowRender(row, index), возвращающий текст или число, и при необходимости rowExpandable(row). Для управления раскрытием передайте expandedRowKeys и обработайте onExpandedRowsChange. Функция summary получает строки текущей страницы и возвращает текст или число для итоговой строки. Произвольная разметка в этих двух функциях пока не поддерживается.
- **DataGrid** обрабатывает локальный массив или вызывает load(query, signal). Запрос содержит query, filters, page (от 1), pageSize, sortKey и order (ascend, descend или null). Верните { rows, total }. Устаревший ответ игнорируется даже при отсутствии поддержки отмены на сервере.
- **CrudView** создаёт форму по колонкам. В save(operation, row, signal) обработайте create, update и delete. При создании можно вернуть запись с серверным идентификатором. Список обновляется после успешной операции. В Vue используйте @rows-change, в Angular — (rowsChange).

## Графики

В обоих приложениях откройте `?charts`. На экране нагрузки на сервисы 14 графиков используют общий набор данных из `examples/queue/charts.ts`. Ширина зависит от контейнера, высота области построения по умолчанию составляет 220 px. В разделе «Данные» доступны точные значения, по умолчанию по пять строк на странице.

Кнопки легенды скрывают серии или секторы. Событие `visibilityChange` передаёт оставшиеся идентификаторы. В LineChart с `rangeControls` границы включаются в выборку, а `rangeChange` передаёт пару значений X. При изменении выборки таблица возвращается на первую страницу. Histogram строит интервалы по исходным числам без легенды.

В RadarChart кнопки API и CDN меняют состав серий и столбцов таблицы. В Heatmap пропуск отмечен пунктиром и прочерком. У BoxPlot повторные выбросы сгруппированы, их количество указано в таблице. CandlestickChart сохраняет порядок периодов из data. В WaterfallChart шаг total показывает накопленную сумму и сохраняет её для следующего изменения.

FunnelChart сохраняет этапы с нулевым результатом. Если на предыдущем этапе было ноль участников, вместо доли показан прочерк. У Gauge нет таблицы. Граница между двумя диапазонами относится к следующему диапазону, а максимум входит в последний. В Sankey каждой связи соответствует строка с источником, назначением и величиной потока.

В Treemap откройте «Медиа», затем «Видео». В пути можно вернуться к любой родительской группе. Таблица показывает доли внутри выбранной группы и во всём хранилище. Без rootId компонент хранит текущую группу сам. Для внешнего управления в Vue используйте `:rootId="folder" @rootChange="folder = $event"`, в Angular — `[rootId]="folder" (rootChange)="folder = $event"`. Значение folder должно совпадать с id группы.

Это базовые браузерные реализации с нативными подсказками SVG. Для доступных отметок SVG Tab переводит фокус на график, стрелки переключают отметки, Home и End переходят к первой и последней, Escape скрывает подсказку. Составные части React пока не перенесены.

### Select

Одиночный выбор использует v-model в Vue и [(value)] в Angular. Для нескольких значений передайте multiple и массив строк через v-model:values или [(values)]. showSearch включает поиск, allowClear добавляет очистку. Событие search передаёт запрос, openChange сообщает об открытии и закрытии списка. maxCount ограничивает число выбранных вариантов. maxTagCount ограничивает число видимых меток и сохраняет все значения при отправке формы.

В Angular непривязанные входы value и values у Select теперь возвращают undefined. Раньше они возвращали пустую строку и пустой массив. Явно переданные пустые значения по-прежнему очищают управляемый выбор.

Для длинных списков задайте virtual. Можно передать объект { height: 256, itemHeight: 36, overscan: 3 }. Все строки и заголовки групп получают одинаковую высоту. Если высота строк зависит от содержимого, отключите virtual. Для начального выбора используйте defaultValue, для начального открытия — defaultOpen. Передайте open и обрабатывайте openChange, если видимостью управляет приложение.


### Диалоги и поиск команд

Modal и Drawer поддерживают closeOnEscape и closeOnBackdrop. Для закрытия по фону нажмите и отпустите кнопку мыши вне окна. Если нажатие началось внутри, окно остаётся открытым. Свойство closable управляет видимостью кнопки закрытия.

В CommandPalette передайте query и обработайте queryChange для управления поиском из приложения. Для локального поиска достаточно defaultQuery. Пока loading включён, результаты недоступны и Enter не выбирает команду. Свойства loadingContent и emptyContent задают тексты для загрузки и пустой выдачи.

### Навигация

У Tabs, Steps и Toolbar свойство orientation принимает horizontal или vertical. У вертикальных вкладок переход выполняется стрелками вверх и вниз. Чтобы Tab проходил по всем кнопкам Toolbar, задайте navigation="native". При navigation="roving" одно действие доступно по Tab, остальные — по стрелкам. Установите loop в false, чтобы остановиться у края.

Tree разделяет выбор строки и отметку флажком. Для выбора нескольких строк включите multiple и обработайте selectedKeysChange. Передайте selectedKeys, если набором управляет приложение. При checkStrictly отметка родителя не меняет отметки дочерних узлов.

Если у данных уже есть своя структура, передайте массив в `records` вместо `items`. Для записей вида `{ id, title, nodes }` задайте `getKey` для id, `getLabel` для title и `getChildren` для nodes. Ключи должны быть уникальными во всём дереве. Tree и TreeSelect используют одни и те же функции.

`getDisabled` блокирует узел целиком. Если раздел можно раскрывать, но нельзя выбирать, верните false из `getSelectable`. Для запрета отметки флажком верните true из `getCheckDisabled`. Это исключит узел и из каскадной отметки родителя.

### Легенды графиков

BarChart, LineChart, RadarChart и ScatterChart принимают visibleSeries, PieChart принимает visibleItems. В управляемом режиме событие visibilityChange передаёт новый набор идентификаторов. График обновляется после изменения входного массива. Для локального состояния задайте defaultVisibleSeries или defaultVisibleItems.

### Меню и команды

В Menu вложенные пункты передаются в children. Стрелка вправо раскрывает раздел, повторное нажатие переводит фокус на первый доступный пункт. Стрелка влево возвращает фокус к родителю или сворачивает раздел. Для локального состояния задайте defaultOpenKeys. Если переданы openKeys, список меняется после обновления этого свойства в приложении. Событие openKeysChange передаёт новый массив ключей.

В CommandPalette событие selectItem передаёт ключ, а commandSelected — объект команды. Подпишитесь на одно из них, чтобы не выполнить действие дважды.

### Таблицы и формы

Table и DataGrid принимают записи в rows или dataSource. Приоритет у rows. Для управления номером страницы задайте pagination.current и обновляйте его по pagination.onChange. Значение false в pagination отключает разбиение на страницы. В режиме manual приложение передаёт уже подготовленные строки. Общую длину списка укажите в pagination.total.

Функции rowProps и headerRowProps задают атрибуты строк и обработчики нативных событий. При смене страницы, сортировке или фильтрации tableChange получает параметры страницы, фильтры, сортировку и сведения о действии. Событие queryChange также приходит при начальной загрузке.

В CrudView load получает AbortSignal и возвращает список записей. saveRecord получает черновик, исходную запись или undefined и AbortSignal. Верните полную запись с уникальным ключом. deleteRecord получает запись и AbortSignal. Оба обработчика имеют приоритет над общим save для своей операции.

В FormView submitAction получает значения видимых полей и AbortSignal. Флажки передаются как boolean. Если задан submitAction, он заменяет save. Функция renderResult возвращает текст или число. Изменение поля отменяет текущий запрос и убирает предыдущий результат. В resetOnChange ключом служит имя изменяемого поля, значением — список зависимых полей для очистки.

### Диалоги

У Modal и Drawer свойство mountPolicy управляет временем жизни панели. В режиме eager панель сразу есть в DOM. В режиме lazy она создаётся при первом открытии и остаётся после закрытия. По умолчанию адаптер удаляет закрытую панель. Для открытия при загрузке задайте defaultOpen. Переданное значение open имеет приоритет.

CommandPalette с включённым shortcut открывается по Ctrl+K или Cmd+K. Сочетание не перехватывается, если уже открыт диалог или идёт ввод через IME.


### Выбор и отправка формы

В TreeSelect и Cascader задайте name для отправки выбранных ключей. Каждому ключу соответствует скрытое поле. Получить все ключи можно через `new FormData(form).getAll('team')`, если имя поля — team. Для внешней формы передайте её id в свойстве form. В TreeSelect с multiple включите checkStrictly, чтобы отметка родителя не меняла состояние потомков.

### Обновление списка

Укажите getKey для стабильной идентификации строк, getGroup для группировки и size="compact" для плотной раскладки. При повторной загрузке оставьте предыдущие items и включите loading. Список сохранит строки до получения новых данных.

### Редактор Markdown

В обработчике uploadImage учитывайте сигнал отмены. Если пользователь изменил документ во время загрузки, редактор не вставит изображение по устаревшей позиции курсора. Для ссылок и изображений применяется общая проверка safeMarkdownUrl из Core.


### Настройка частей компонента

У Checkbox, Radio и Switch через `slotProps` можно задать className, id и title для обёртки label и индикатора indicator. Значение и состояние поля остаются на нативном input.

В Vue и Angular свойство `slotClassNames` добавляет классы к базовому оформлению Card, Breadcrumb, CodeBlock, DatePicker, TimePicker, Upload, Tree, TreeSelect и Pagination. Например, `{ button: 'page-button' }` меняет класс кнопок Pagination. При смене объекта предыдущие дополнительные классы снимаются.

У графиков `parts` определяет порядок и состав блоков. Например, `['legend', 'plot', 'table']` выводит легенду перед графиком и таблицу под ним. Через `slotProps` можно задать className, title, aria-label и data-атрибуты. Произвольные дочерние элементы React таким способом не передаются.

В DataGrid локальный поиск принимает список ключей `searchBy` или функцию, которая возвращает строку по записи. При удалённой загрузке запрос обрабатывает источник данных. В CrudView список `fields` управляет формой независимо от столбцов. Поле идентификатора исключается из редактирования при строковом ключе.

Функции оформления Select, Cascader, Tree, TreeSelect, Input и Slider возвращают текст. Например, `optionRender` меняет подпись пункта Select, а значение для отправки формы остаётся прежним. Для Slider можно передать `tooltip: { formatter: value => value + ' ₽' }`. Подпись появится в title и aria-valuetext. Положение и задержку нативной подсказки определяет браузер.

### Границы фреймворков

Проверка `tools/catalog/tests/frameworkBoundaries.test.ts` сканирует импорты Core, общего DOM, оформления и трёх пар адаптеров и UI. Она также проверяет зависимости адаптеров и DOM из package.json. Динамически вычисленные пути и транзитивные зависимости в эту проверку не входят.

Проверка адресов Markdown находится в Core. React сохраняет прежний экспорт, а Vue и Angular используют ту же функцию через общий DOM. Позиционирование открытой панели обновляется в DOM без повторного монтирования. Следующий источник дублирования — декларации входов в Angular для TreeSelect и Cascader. У фасада и адаптера разные базовые классы, поэтому изменение входа нужно проверять на обоих уровнях.

### Содержимое окон и панелей

У Modal, Drawer, FloatingPanel и CommandPalette шаблон trigger получает функцию open и признаки expanded и disabled. Приложение само выбирает элемент, который открывает окно. В управляемом режиме после openChange нужно обновить значение open.

Vue

```vue
<DnModal title="Детали">
  <template #trigger="{ open, expanded, disabled }">
    <button type="button" :disabled="disabled" :aria-expanded="expanded" @click="open">Подробнее</button>
  </template>
  Содержимое окна
</DnModal>
```

Angular

```html
<ng-template #opener let-open="open" let-expanded="expanded" let-disabled="disabled">
  <button type="button" [disabled]="disabled" [attr.aria-expanded]="expanded" (click)="open()">Подробнее</button>
</ng-template>
<dn-modal title="Детали" [trigger]="opener">Содержимое окна</dn-modal>
```

У Tabs и Accordion шаблон panel получает текущий элемент. В Vue используйте `#panel="item"`, в Angular передайте ссылку на ng-template с `let-item` в свойство panel.

У Tooltip, Dropdown, Popover и Popconfirm уже есть кнопка. В Vue слот trigger задаёт её содержимое, в Angular эту роль выполняет элемент с атрибутом dnTrigger. Для кнопки с одной иконкой укажите доступное имя. Параметр arrow включает указатель на кнопку, menuProps задаёт подпись и оформление меню Dropdown.

### Работа с готовыми DOM-элементами

В обоих адаптерах renderParts получает доступные части графика. Функция может собрать их в собственной обёртке. Обработчики легенды, клавиатуры и пагинации сохраняются, если использовать исходные узлы. Набор частей зависит от данных и настроек графика.

```ts
function renderParts({ plot, legend, table, controls }: Partial<Record<'plot' | 'legend' | 'table' | 'controls', HTMLElement>>) {
  const section = document.createElement('section')
  for (const part of [legend, controls, plot, table]) {
    if (part) section.append(part)
  }
  return [section]
}
```

В MarkdownEditor renderToolbar получает кнопки по именам команд. renderPreview возвращает узел или строку. Строка выводится как обычный текст.

В FilterBar renderSearch, renderFilter и renderAction получают готовые элементы. В DataGrid renderFilters и renderTable задают обёртки панели и таблицы. В CrudView renderGrid и renderFields получают таблицу и форму, renderDialog получает элемент dialog и функцию закрытия. Возвращайте исходный узел или обёртку с ним. При замене узла обработчики на новый элемент не переносятся.

В Form свойство form принимает значения, ошибки, setValue и reset. В Upload свойство upload принимает снимок очереди и методы для действий с файлами. Приложение обновляет входные данные после изменения. При работе с внешней очередью приложение отвечает за запросы и их отмену.

## Доступ к элементу управления

У DnButton, DnDatePicker, DnTimePicker, DnSlider и DnTreeSelect вызов `getControl()` после монтирования возвращает DOM-элемент. У кнопки это сам button или a, у полей даты и времени — первый input, у TreeSelect — кнопка раскрытия. Для Slider метод возвращает контейнер. Для управления с клавиатуры переведите фокус на нужный дочерний элемент с ролью slider. При изменении разметки запросите элемент заново.

В Vue ссылка на экземпляр доступна через ref.

```vue
<DnDatePicker ref="date" label="Дата" />
<button type="button" @click="$refs.date?.getControl()?.focus()">К дате</button>
```

В Angular у компонента достаточно ссылки в шаблоне. Чтобы сослаться на директиву кнопки, укажите её экспорт.

```html
<button dnButton #save="dnButton" name="action" value="save">Сохранить</button>
<button type="button" (click)="save.getControl()?.focus()">К сохранению</button>
```
