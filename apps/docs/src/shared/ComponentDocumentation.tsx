import { useEffect, useState } from 'react';
import { frameworkRows } from '../data/catalog/getCatalogDoc.ts';
import { Accordion, Breadcrumb, Card, CodeBlock, Select } from '@dreadnought/ui/react';
import type { ComponentSection } from '../app/navigation.ts';
import type { ComponentDoc } from './types.ts';
import { PageHeading } from './PageHeading.tsx';
import { ComponentOutline } from './ComponentOutline.tsx';
import { ApiTable, apiGroupId } from './ApiTable.tsx';
import styles from './Documentation.module.css';

const copyLabels = { copy: 'Копировать', copied: 'Скопировано', error: 'Ошибка копирования' };

const choiceDocs: Record<string, { description: string; usage: string }> = {
  treeselect: {
    description: 'Выбор одного или нескольких разделов дерева.',
    usage: 'Передайте items с уникальными ключами value. Включите multiple для выбора целой ветки. Поиск показывает путь к совпадению, а после очистки возвращает раскрытые ветки. Даже в одиночном режиме значение — массив ключей.',
  },
  cascader: {
    description: 'Последовательный выбор по уровням.',
    usage: 'Передайте options с вложенными children. Значение обновится после выбора конечного пункта и будет содержать весь путь. Escape отменяет незавершённый выбор.',
  },
  transfer: {
    description: 'Перенос элементов между двумя списками.',
    usage: 'В items задайте уникальный id и label для каждой строки. Значение хранит id правой колонки. Поиск учитывает label и description. Переносятся только отмеченные видимые строки без disabled.',
  },
  funnelchart: {
    description: 'Сколько участников осталось на каждом этапе.',
    usage: 'В data передайте этапы в порядке прохождения. Значения value не должны расти. В таблице видны доли от первого и предыдущего этапов, а также потери.',
  },
  gauge: {
    description: 'Текущее значение на шкале с заданными границами.',
    usage: 'Укажите value в пределах от min до max. Для пустого состояния передайте null. В thresholds задайте возрастающие границы to, последняя должна совпадать с max.',
  },
  sankey: {
    description: 'Распределение потока между узлами.',
    usage: 'Передайте nodes и links. Свяжите узлы по id через source и target. Толщина линии зависит от положительного значения value. Граф должен быть без циклов.',
  },
  treemap: {
    description: 'Доли категорий внутри иерархии.',
    usage: 'В data передайте корневую группу с children. Для перехода откройте группу на диаграмме или в таблице. Для возврата выберите родительскую группу в пути. При заданном rootId обновляйте его по событию rootChange.',
  },
  radarchart: {
    description: 'Сравнение нескольких показателей на общей диаграмме.',
    usage: 'Задайте минимум три оси в metrics. У каждой оси своя шкала domain. Ключи values в каждой серии должны совпадать с id осей. Для обратной шкалы укажите reverse.',
  },
  heatmap: {
    description: 'Значения на пересечении строк и столбцов.',
    usage: 'В data укажите идентификаторы row и column и значение value. Ноль отображается числом. Пропущенная ячейка или null обозначается прочерком.',
  },
  boxplot: {
    description: 'Распределение значений по группам.',
    usage: 'Передайте для каждой группы массив values. В таблице доступны квартили, медиана и границы усов. У повторяющихся выбросов указано число наблюдений.',
  },
  candlestickchart: {
    description: 'Изменение цены за каждый период.',
    usage: 'Передайте периоды в порядке отображения. Для каждого задайте open, high, low и close. Горизонтальная черта означает, что цены открытия и закрытия совпали.',
  },
  waterfallchart: {
    description: 'Вклад отдельных изменений в общий результат.',
    usage: 'В data укажите начальное значение через kind="start" и изменения через kind="change". Для промежуточного или конечного итога добавьте шаг kind="total" без value.',
  },
  barchart: {
    description: 'Сравнение значений по категориям.',
    usage: 'Задайте categories и series. В каждой серии ключи values соответствуют id категорий. Включите ноль в domain, чтобы разделить положительные и отрицательные значения.',
  },
  histogram: {
    description: 'Распределение числовой выборки по интервалам.',
    usage: 'Передайте числа в data. Свойство bins задаёт количество интервалов. Последний интервал включает правую границу.',
  },
  linechart: {
    description: 'Изменение показателей во времени.',
    usage: 'Передайте точки в series и задайте xDomain и yDomain. Значение null по оси Y разрывает линию. Включите rangeControls для выбора диапазона.',
  },
  scatterchart: {
    description: 'Связь двух числовых показателей.',
    usage: 'Задайте шкалы xDomain и yDomain. У каждой точки в data серии укажите id, label, x и y. Совпадающие точки доступны отдельными строками в таблице.',
  },
  piechart: {
    description: 'Доли категорий в общей сумме.',
    usage: 'Передайте в data секторы с id, label и value. Для кольцевой диаграммы задайте innerRadius от 0 до 1, исключая 1. Легенда позволяет пересчитать доли без выбранного сектора.',
  },
  form: {
    description: 'Форма с проверкой полей и фокусом на первой ошибке.',
    usage: 'Вложите DnFormField с описанием field или обычные поля с name. Функция validate возвращает ошибки по именам полей. После успешного save форма передаёт значения через submitted.',
  },
  formview: {
    description: 'Форма по списку полей.',
    usage: 'Передайте fields с key и label. Для списка вариантов добавьте options. Условие when содержит key и value другого поля. Скрытое значение очищается и не попадает в submitted.',
  },
  filterbar: {
    description: 'Поиск по тексту и фильтры по значениям.',
    usage: 'Укажите для каждого фильтра key, label и options. Значение содержит строку query и объект filters. В Vue используйте v-model, в Angular — [(value)].',
  },
  table: {
    description: 'Таблица с сортировкой и выбором строк.',
    usage: 'Передайте columns и rows. Укажите rowKey, если идентификатор хранится не в id. Ширину колонки в пикселях задаёт width. Для собственной разметки пропустите columns и используйте составные части таблицы.',
  },
  datagrid: {
    description: 'Таблица с поиском, фильтрами и страницами.',
    usage: 'Для локальной обработки передайте rows, для серверной — load(query, signal). Верните rows текущей страницы и total до разбивки на страницы. При изменении запроса предыдущая загрузка отменяется.',
  },
  crudview: {
    description: 'Реестр с созданием, изменением и удалением записей.',
    usage: 'Передайте columns и rows. Обработчик save получает операцию, запись и AbortSignal. При ошибке отклоните Promise, чтобы сохранить введённые данные. Синхронизируйте список через rowsChange.',
  },
  datepicker: {
    description: 'Выбор даты или интервала в календаре.',
    usage: 'Введите дату в формате YYYY-MM-DD. В режиме range выберите начало и конец. Значение интервала содержит две даты через /. Ограничьте выбор через minDate, maxDate и disabledDate.',
  },
  timepicker: {
    description: 'Ввод времени с точностью до минуты.',
    usage: 'Введите часы и минуты или выберите их в списках. Поле возвращает HH:mm:00. Шаг задают hourStep и minuteStep. В disabledHours передайте массив недоступных часов.',
  },
  upload: {
    description: 'Выбор и перетаскивание файлов.',
    usage: 'Задайте accept и maxSize в байтах. Событие filesChange возвращает список файлов. Для отправки передайте request(file, signal, progress). Используйте signal для отмены и сообщайте прогресс от 0 до 100.',
  },
  markdownpreview: {
    description: 'Предпросмотр текста Markdown.',
    usage: 'Передайте Markdown в source. Заголовки, списки, код и ссылки отобразятся с оформлением. HTML останется текстом.',
  },
  markdowneditor: {
    description: 'Редактирование Markdown с предпросмотром.',
    usage: 'Выделите фрагмент и выберите команду на панели. Ctrl или Cmd с B выделяет текст жирным, с I — курсивом, с Z отменяет последнее изменение. Кнопка «Просмотр» показывает результат.',
  },
  avatar: {
    description: 'Аватар с фотографией или инициалами.',
    usage: 'Передайте имя в name и адрес фотографии в src. Если фотография не загрузится, появятся инициалы. Для группы используйте DnAvatarGroup с items и maxCount.',
  },
  badge: {
    description: 'Подпись или счётчик.',
    usage: 'Для подписи задайте label, для числа — count. showZero оставляет ноль видимым. Чтобы разместить счётчик поверх аватара, включите overlay и вложите аватар в Badge.',
  },
  mark: {
    description: 'Маркер или подсветка совпадений.',
    usage: 'Без text выводится декоративный маркер. Задайте text и query, чтобы выделить все вхождения строки без учёта регистра.',
  },
  codeblock: {
    description: 'Блок кода с копированием.',
    usage: 'Передайте исходный текст в code, а название языка в language. Событие copyResult возвращает true при успешном копировании и false при отказе браузера.',
  },
  list: {
    description: 'Список с группами и действиями.',
    usage: 'Каждой строке нужны уникальный id и label. Во Vue настройте слоты item и actions с параметрами item и index. В Angular передайте itemTemplate и actionsTemplate с let-row и let-i="index".',
  },
  descriptions: {
    description: 'Пары подписей и значений.',
    usage: 'Задайте columns от 1 до 4. У каждой пары есть id, label и value. Для строки на всю ширину укажите span: «full».',
  },
  timeline: {
    description: 'События в хронологическом порядке.',
    usage: 'Передайте события с id и title. В timestamp укажите dateTime и label, в marker — символ. reverse меняет порядок без изменения исходного массива.',
  },
  statistic: {
    description: 'Числовой показатель и его изменение.',
    usage: 'Укажите label, value и единицу измерения unit. Для сравнения передайте change с полями value и label. Формат задают locale и formatOptions.',
  },
  layout: {
    description: 'Каркас страницы с боковой панелью.',
    usage: 'Включите sidebar. Во Vue используйте слоты header, sidebar и footer, в Angular — атрибуты dnHeader, dnSidebar и dnFooter. Основное содержимое передайте внутрь Layout. Порог breakpoint задаётся по ширине контейнера.',
  },
  splitter: {
    description: 'Две панели с подвижной границей.',
    usage: 'Первую панель передайте через слот first или атрибут dnFirst. Вторую поместите внутрь Splitter. Если места меньше суммы минимальных ширин и разделителя, панели встанут друг под другом. Стрелки сдвигают границу на 10 пикселей, Home и End перемещают её к пределам.',
  },
  toolbar: {
    description: 'Группа действий с одной точкой входа по Tab.',
    usage: 'Для каждого действия задайте value и label. Стрелки пропускают пункты с disabled. Событие activate возвращает value выбранного действия.',
  },
  card: {
    description: 'Карточка с заголовком и областью действий.',
    usage: 'Задайте title и передайте основное содержимое внутрь Card. Для дополнительных областей используйте слоты extra, footer и actions или атрибуты dnExtra, dnFooter и dnActions.',
  },
  breadcrumb: {
    description: 'Путь от корневого раздела до текущей страницы.',
    usage: 'Передайте элементы с value, label и href. Последний элемент обозначает текущую страницу и выводится без ссылки.',
  },
  accordion: {
    description: 'Список раскрывающихся разделов.',
    usage: 'В каждом элементе задайте value, заголовок label и текст description. Включите multiple, чтобы открыть несколько разделов. Для внешнего управления используйте expanded и expandedChange.',
  },
  tabs: {
    description: 'Вкладки с переключением по стрелкам.',
    usage: 'В items укажите value, label и description. Дополнительное содержимое активной панели поместите внутрь Tabs. Событие valueChange сообщает о смене вкладки.',
  },
  steps: {
    description: 'Этапы процесса с переходом к доступному шагу.',
    usage: 'Нумерация current начинается с единицы. Обновляйте номер по currentChange. Укажите error для шага с ошибкой или disabled для недоступного шага.',
  },
  tree: {
    description: 'Иерархический список с выбором веток.',
    usage: 'Укажите уникальные value, подписи label и вложенные children. Стрелки управляют фокусом и раскрытием, Enter выбирает узел. В режиме checkable пробел отмечает всю ветку.',
  },
  tooltip: {
    description: 'Короткая подсказка к кнопке.',
    usage: 'В label передайте текст кнопки, в description — пояснение. Задержка delay действует при наведении. С клавиатуры подсказка открывается сразу.',
  },
  popover: {
    description: 'Всплывающий блок рядом с кнопкой.',
    usage: 'Задайте подпись кнопки через label. Поместите содержимое внутрь компонента. Сторону открытия можно выбрать через placement.',
  },
  popconfirm: {
    description: 'Подтверждение действия рядом с кнопкой.',
    usage: 'Для асинхронного действия передайте функцию confirmAction. Если она вернёт отклонённый промис, окно останется открытым для повторной попытки.',
  },
  menu: {
    description: 'Список команд с группами и выбором с клавиатуры.',
    usage: 'Укажите label и items. Каждый пункт содержит value и label. Чтобы выделить выбранный пункт, обновляйте value по событию selectItem.',
  },
  dropdown: {
    description: 'Меню действий, которое открывается по кнопке.',
    usage: 'Передайте пункты через items и обработайте selectItem. Стрелки пропускают недоступные команды. Escape возвращает фокус на кнопку.',
  },
  modal: {
    description: 'Диалог поверх страницы.',
    usage: 'Задайте title и open. Обновляйте open по событию openChange. После закрытия фокус вернётся к элементу, открывшему окно.',
  },
  drawer: {
    description: 'Выдвижная панель с содержимым страницы.',
    usage: 'Выберите сторону через side и управляйте видимостью через open и openChange. Поместите содержимое внутрь панели.',
  },
  commandpalette: {
    description: 'Поиск по командам с клавиатуры.',
    usage: 'Передайте список items. Стрелки меняют активную команду, Enter вызывает selectItem. Для закрытия обработайте openChange.',
  },
  floatingpanel: {
    description: 'Панель, которую можно перемещать за заголовок.',
    usage: 'Установите фокус на заголовок. Стрелки перемещают панель, а вместе с Shift меняют размер.',
  },
  slider: {
    description: 'Регулятор одного числового значения.',
    usage: 'Задайте label, min, max и step. Передавайте текущее значение через value и обновляйте его по событию valueChange.',
  },
  empty: {
    description: 'Сообщение для пустого списка или поиска без результатов.',
    usage:
      'Выберите reason и предложите действие. Во Vue используйте слот action, в Angular поместите кнопку внутрь компонента.',
  },
  skeleton: {
    description: 'Заглушка на время загрузки.',
    usage:
      'Задайте форму через variant, число элементов через count. Для всей группы достаточно одной подписи label.',
  },
  progress: {
    description: 'Доля выполненной работы.',
    usage:
      'Передайте текущее значение value, предел max и доступное имя label. Для скрытия процентов отключите showPercent.',
  },
  alert: {
    description: 'Сообщение в контексте страницы.',
    usage:
      'Укажите заголовок или описание. Для закрытия включите closable. Для действия используйте слот action во Vue или вложенную кнопку в Angular.',
  },
  toast: {
    description: 'Временное уведомление о результате действия.',
    usage:
      'Поместите DnToast внутрь DnToastViewport. Таймер останавливается при наведении и фокусе. Для ручного закрытия задайте duration равным нулю.',
  },
  icon: {
    description: 'Иконка из набора Dreadnought.',
    usage: 'Укажите имя иконки в name. Если иконка передаёт смысл без текста, добавьте label.',
  },
  loader: {
    description: 'Индикатор загрузки с настраиваемой задержкой.',
    usage:
      'Для подписи задайте label и showLabel. Чтобы заблокировать содержимое при загрузке, поместите его внутрь Loader. В Angular также укажите overlay.',
  },
  select: {
    description: 'Нативный список для выбора одного варианта.',
    usage:
      'Передайте options с уникальными непустыми значениями. Для подсказки задайте placeholder и начальное значение пустой строкой. Поиск и множественный выбор пока недоступны.',
  },
  checkbox: {
    description: 'Флажок для независимого выбора.',
    usage: 'Свяжите флажок с логическим значением. Поместите подпись внутрь компонента.',
  },
  radio: {
    description: 'Один вариант из группы.',
    usage:
      'Укажите общее имя name и одну модель для всей группы. Для каждого варианта задайте своё value.',
  },
};

const frameworkKey = 'dreadnought.docs.framework';
const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
];

export function ComponentDocumentation({
  component,
  doc: original,
}: {
  component: ComponentSection;
  doc: ComponentDoc;
}) {
  const [framework, setFramework] = useState('react');
  useEffect(() => {
    const requested = new URLSearchParams(location.search).get('framework');
    if (requested && options.some((item) => item.value === requested)) {
      setFramework(requested);
      return;
    }
    try {
      const saved = localStorage.getItem(frameworkKey);
      if (saved && options.some((item) => item.value === saved)) setFramework(saved);
    } catch {}
  }, []);
  const alternative =
    framework === 'vue' || framework === 'angular' ? original.frameworks?.[framework] : undefined;
  const language = alternative ? (framework === 'vue' ? 'vue' : 'ts') : 'tsx';
  const doc: ComponentDoc = alternative
    ? {
        title: original.title,
        description:
          component === 'input'
            ? 'Однострочное поле для текста, чисел, поиска, почты, пароля, телефона или ссылки.'
            : (choiceDocs[component]?.description ?? original.description),
        usage:
          component === 'input'
            ? 'Для чисел задайте min, max и step. Значение модели остаётся строкой. Для показа пароля включите passwordToggle.'
            : (choiceDocs[component]?.usage ?? original.usage),
        readyCode: alternative.readyCode,
        adapterCode: alternative.adapterCode,
        adapterDescription:
          'Адаптер сохраняет поведение компонента. Оформление задаётся в приложении.',
        apiRows: frameworkRows(alternative),
        notes: [],
      }
    : original;
  function changeFramework(value: string | null) {
    if (!value) return;
    setFramework(value);
    const url = new URL(location.href);
    url.searchParams.set('framework', value);
    history.replaceState(history.state, '', url);
    try {
      localStorage.setItem(frameworkKey, value);
    } catch {}
  }

  const unavailable = framework !== 'react' && !alternative;
  const primaryProps = doc.primaryProps;
  const primaryRows = primaryProps
    ? primaryProps
        .map((name) => doc.apiRows.find(([property]) => property === name))
        .filter((row) => row !== undefined)
    : doc.apiRows;
  const otherRows = primaryProps
    ? doc.apiRows.filter(([name]) => !primaryProps.includes(name))
    : [];
  return (
    <div className={styles.componentPage}>
      {!unavailable && (
        <ComponentOutline
          key={component + framework}
          component={component}
          examples={doc.examples}
          hasNotes={Boolean(doc.notes.length)}
        />
      )}
      <article className={styles.article}>
        <div className={styles.componentToolbar}>
          <Breadcrumb
            items={[
              { label: 'Документация', href: '/' },
              { label: 'Компоненты' },
              { label: doc.title },
            ]}
            aria-label="Путь по документации"
          />
          {original.frameworks || unavailable ? (
            <div className={styles.framework}>
              <Select
                aria-label="Фреймворк"
                options={options.map((item) => ({
                  ...item,
                  disabled:
                    item.value !== 'react' && !Object.hasOwn(original.frameworks ?? {}, item.value),
                }))}
                value={framework}
                onValueChange={changeFramework}
              />
            </div>
          ) : (
            <span className={styles.bodyText}>React</span>
          )}
        </div>
        {unavailable ? (
          <PageHeading
            title={original.title}
            description={`Для ${framework === 'vue' ? 'Vue' : 'Angular'} этот компонент пока недоступен. Выберите React, чтобы посмотреть его API.`}
          />
        ) : (
          <>
            <div data-knowledge id={`${component}-overview`} data-knowledge-title={doc.title}>
              <PageHeading title={doc.title} description={doc.description} />
              {doc.usage && (
                <section className={styles.example} aria-labelledby={`${component}-usage`}>
                  <h2 id={`${component}-usage`} className={styles.sectionTitle}>
                    Когда использовать
                  </h2>
                  <div className={`${styles.bodyText} ${styles.usage}`}>{doc.usage}</div>
                </section>
              )}
            </div>

            <section className={styles.section} aria-labelledby={`${component}-example`}>
              <div className={styles.sectionHeading}>
                <h2 id={`${component}-example`} className={styles.sectionTitle}>
                  {doc.examples ? 'Примеры' : 'Пример'}
                </h2>
              </div>
              {doc.examples ? (
                doc.examples.map((example, index) => (
                  <section
                    key={example.id}
                    className={styles.example}
                    aria-labelledby={`${component}-${example.id}`}
                  >
                    <h3 id={`${component}-${example.id}`} className={styles.subheading}>
                      {example.title}
                    </h3>
                    <p className={styles.bodyText}>{example.description}</p>
                    <Card className={styles.demo}>{example.demo}</Card>
                    {index > 0 ? (
                      <Accordion className={styles.disclosure}>
                        <Accordion.Item value="code">
                          <Accordion.Trigger headingLevel={4}>Код примера</Accordion.Trigger>
                          <Accordion.Panel>
                            <CodeBlock code={example.code} language="tsx" copyLabels={copyLabels} />
                          </Accordion.Panel>
                        </Accordion.Item>
                      </Accordion>
                    ) : (
                      <CodeBlock code={example.code} language="tsx" copyLabels={copyLabels} />
                    )}
                  </section>
                ))
              ) : (
                <>
                  {alternative && (
                    <p className={styles.bodyText}>
                      {framework === 'vue'
                        ? 'Вставьте пример в файл .vue'
                        : 'Создайте standalone-компонент в файле .ts'}
                      . Подключите <code>@dreadnought/ui/style.css</code> и{' '}
                      <code>@dreadnought/themes/default.css</code> один раз в приложении.
                    </p>
                  )}
                  {doc.demo}
                  <CodeBlock
                    code={doc.readyCode ?? doc.adapterCode}
                    language={language}
                    copyLabels={copyLabels}
                  />
                  {alternative?.parts?.map((part) => (
                    <div key={part.name}>
                      <h3>{part.name}</h3>
                      <CodeBlock
                        code={part.readyCode}
                        language={language}
                        copyLabels={copyLabels}
                      />
                    </div>
                  ))}
                </>
              )}
            </section>

            <section className={styles.section} aria-labelledby={`${component}-api`}>
              <div className={styles.sectionHeading}>
                <h2 id={`${component}-api`} className={styles.sectionTitle}>
                  Основные свойства
                </h2>
              </div>
              <ApiTable
                component={component}
                label={`${doc.title} API`}
                rows={primaryRows}
                groups={doc.apiGroups}
              />
              {otherRows.length > 0 && (
                <Accordion className={styles.disclosure}>
                  <Accordion.Item value="api">
                    <Accordion.Trigger headingLevel={3}>
                      Остальные свойства ({otherRows.length})
                    </Accordion.Trigger>
                    <Accordion.Panel>
                      <ApiTable
                        component={component}
                        label={`${doc.title}: остальные свойства`}
                        rows={otherRows}
                        groups={doc.apiGroups}
                      />
                    </Accordion.Panel>
                  </Accordion.Item>
                </Accordion>
              )}
              {doc.apiGroups?.map((group) => (
                <div key={group.title} className={styles.apiGroup}>
                  <h3 id={apiGroupId(component, group.title)} className={styles.subheading}>
                    {group.title}
                  </h3>
                  <ApiTable
                    component={component}
                    label={group.title}
                    rows={group.rows}
                    groups={doc.apiGroups}
                  />
                </div>
              ))}
            </section>

            {doc.notes.length > 0 && (
              <section
                data-knowledge
                className={styles.section}
                aria-labelledby={`${component}-notes`}
              >
                <h2 id={`${component}-notes`} className={styles.sectionTitle}>
                  Поведение и ограничения
                </h2>
                <div className={`${styles.bodyText} ${styles.notes}`}>
                  <ul>
                    {doc.notes.map((note, index) => (
                      <li key={index}>{note}</li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            <section
              data-knowledge
              className={styles.section}
              aria-labelledby={`${component}-layers`}
            >
              <div className={styles.sectionHeading}>
                <h2 id={`${component}-layers`} className={styles.sectionTitle}>
                  Когда нужен другой слой
                </h2>
              </div>
              <div className={styles.layerExamples}>
                <div>
                  <h3 className={styles.subheading}>Свои стили — адаптер</h3>
                  {doc.adapterDescription && (
                    <p className={styles.bodyText}>{doc.adapterDescription}</p>
                  )}
                  <div data-knowledge-exclude>
                    <CodeBlock code={doc.adapterCode} language={language} copyLabels={copyLabels} />
                    {alternative?.parts?.map((part) => (
                      <CodeBlock
                        key={part.name}
                        code={part.adapterCode}
                        language={language}
                        copyLabels={copyLabels}
                      />
                    ))}
                  </div>
                </div>
                {doc.logicCode && (
                  <div>
                    <h3 id={`${component}-logic`} className={styles.subheading}>
                      Своя разметка — логика
                    </h3>
                    {doc.logicDescription && (
                      <p className={styles.bodyText}>{doc.logicDescription}</p>
                    )}
                    <div data-knowledge-exclude>
                      <CodeBlock code={doc.logicCode} language="tsx" copyLabels={copyLabels} />
                    </div>
                  </div>
                )}
              </div>
            </section>
          </>
        )}
      </article>
    </div>
  );
}
