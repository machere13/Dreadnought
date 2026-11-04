export const commonChecks = {
  build: 'Production build and frozen functional checks pass; no hidden console errors.',
  keyboard:
    'All actions work by keyboard, names are accessible, focus remains visible and returns to a surviving control.',
  wide: '1920×1080: required content and actions are readable and reachable, no clipped controls.',
  narrow:
    '390×844: no page horizontal overflow, internal scrolling is usable, actions and focus outlines remain visible.',
  public:
    'A uses React/native only. B uses pinned public Dreadnought entrypoints; no private code or copied library algorithms.',
  design:
    'Blind reviewer scores hierarchy, spacing, typography, contrast and state clarity 0–2 each. All dimensions >=1, total >=8/10; mandatory checks are never traded for appearance.',
};
const definitions = [
  {
    id: 'crud',
    title: 'Участники',
    fixture: {
      people: [
        { id: 1, name: 'Анна', city: 'Москва', email: 'anna@example.com' },
        { id: 2, name: 'Марк', city: 'Казань', email: 'mark@example.com' },
        { id: 3, name: 'Нина', city: 'Москва', email: 'nina@example.com' },
      ],
      delayMs: 150,
      rejectedName: 'offline',
    },
    base: 'Соберите справочник участников: поиск по имени/email/городу, сортировка имени, выбор строк, создание/изменение в диалоге, обязательное имя и корректный email, подтверждение удаления. Покажите loading/empty/error/retry; отмена не меняет запись, удаление возвращает фокус на сохранившийся элемент.',
    checks: {
      search: 'Search and sorting return the expected rows.',
      edit: 'Create/edit validate fields; offline fails without losing draft; cancel preserves data.',
      delete:
        'Selection and confirmed deletion work; cancel and empty/loading/error/retry are exercised.',
    },
    change:
      'Добавьте фильтр города и массовое удаление выбранных участников с одним подтверждением. Смена фильтра не должна удалять скрытые записи; после удаления очистите только удалённые ключи выбора.',
    delta: {
      city: 'City filter composes with search/sort without mutating data.',
      bulk: 'Bulk delete handles hidden selected rows, confirmation cancel and focus after removal.',
    },
  },
  {
    id: 'dependent-form',
    title: 'Зависимая форма',
    fixture: {
      teams: { dev: ['library', 'website'], design: ['docs'] },
      occupied: 'admin',
      failure: 'offline',
      delayMs: 150,
    },
    base: 'Соберите заявку: команда → проект, обязательный код, комментарий, submit/reset. Смена команды сбрасывает несовместимый проект. Код admin занят, offline вызывает ошибку отправки. Асинхронная проверка и отправка отменяются при reset/unmount; устаревший ответ не меняет новую форму.',
    checks: {
      dependency:
        'Changing team clears an incompatible project; child is disabled before team choice.',
      validation: 'Required/occupied/server errors are announced and preserve valid input.',
      races:
        'Reset and rapid edits ignore stale validation/submission; successful submit shows submitted values.',
    },
    change:
      'Для проекта website добавьте обязательный URL сайта и согласие на публикацию. Для других проектов они скрыты, не блокируют submit и не попадают в результат. Смена проекта во время проверки не возвращает старую ошибку.',
    delta: {
      conditional: 'URL and consent are required only for website; payload excludes hidden values.',
      race: 'Changing project during validation ignores stale results.',
    },
  },
  {
    id: 'files',
    title: 'Файловый менеджер',
    fixture: {
      folders: ['root', 'root/docs', 'root/design', 'root/empty', 'root/docs/archive'],
      files: [
        { path: 'root/readme.txt', text: 'О проекте' },
        { path: 'root/docs/plan.md', text: 'План релиза' },
        { path: 'root/design/colors.txt', text: 'Палитра' },
      ],
    },
    base: 'Соберите дерево папок, Breadcrumb, список файлов, поиск текущей папки, предпросмотр, создание копии с уникальным именем и меню действий кнопкой/правым кликом/Shift+F10. Путь и дерево синхронны. Разделитель изменяет размеры мышью и клавиатурой; на узком экране панели вертикальные. Пустая папка и поиск без результатов различимы.',
    checks: {
      navigation: 'Tree/list/Breadcrumb select the same folder and reset stale preview/search.',
      actions:
        'Preview/copy/context menu work with pointer and keyboard; copy is visible even after exact-name search.',
      resize:
        'Both responsive orientations resize within constraints without losing folder/expanded state.',
    },
    change:
      'Добавьте переименование файла с проверкой уникального непустого имени и удаление с подтверждением. Переименование сохраняет выбор и предпросмотр; удаление выбранного файла очищает его и переводит фокус на заголовок списка.',
    delta: {
      rename: 'Rename validates duplicate/empty names, cancel leaves the file unchanged.',
      delete: 'Delete clears selected preview and restores focus without changing other folders.',
    },
  },
  {
    id: 'kanban',
    title: 'Канбан',
    fixture: {
      columns: { todo: ['plan', 'docs', 'locked'], doing: ['table'], done: [] },
      locked: ['locked'],
    },
    base: 'Соберите канбан с тремя колонками и карточками. Перемещение внутри/между колонками мышью и клавиатурой, пустая колонка, Enter/Space start/commit, стрелки/Home/End, Escape cancel. locked недоступна для переноса. Controlled отказ сохраняет исходные данные. Reset отменяет активный перенос. На узком экране колонки идут вертикально.',
    checks: {
      moves: 'Pointer and keyboard move cards within and between columns, including empty done.',
      cancellation: 'Escape/reset/controlled refusal preserve or restore data and handle focus.',
      locked: 'Locked card cannot move; narrow view preserves column order and reachable handles.',
    },
    change:
      'Добавьте четвёртую пустую колонку review между doing и done и возможность свернуть её содержимое. При сворачивании активного места назначения отменяйте перенос; остальные карточки и клавиатурная навигация сохраняются.',
    delta: {
      review: 'New empty review accepts pointer/keyboard moves in the declared order.',
      collapse:
        'Collapsing the active destination cancels safely; expansion restores tasks and usable navigation.',
    },
  },
  {
    id: 'analytics',
    title: 'Аналитическая панель',
    fixture: {
      length: 1000,
      x: '0..999',
      requests: '40 + (x * 17) % 120',
      errors: '2 + (x * 7) % 18',
      projects: { library: 1, website: 2 },
    },
    base: 'Соберите панель с фильтрами проекта и периода 30/1000 дней, итоговыми счётчиками и линейным графиком двух серий requests/errors. Нужны легенда, диапазон X, tooltip мышью/клавиатурой и доступная таблица исходных данных по 10 строк. Переключение легенды сохраняет диапазон и страницу. Добавьте empty/error/retry, адаптивную раскладку и просмотр длинного ряда.',
    checks: {
      filters:
        'Project/period update matching plot, totals and table, including empty/error/retry.',
      data: '1000 source values remain accessible through range/tooltip/paged table.',
      legend:
        'Legend toggles do not reset selected range/page; keyboard tooltips match original data.',
    },
    change:
      'Добавьте фильтр минимального числа запросов. Он применяется одновременно к обеим сериям и таблице, сохраняет исходный X и не подставляет нули для исключённых точек. Изменение фильтра сбрасывает страницу на первую, но не выбор видимых серий; пустой результат показан явно.',
    delta: {
      threshold: 'Plot/table/totals agree on filtered original X values.',
      state:
        'Threshold resets page only; legend remains selected and empty filter result is explicit.',
    },
  },
  {
    id: 'source-chat',
    title: 'Чат с источниками',
    fixture: {
      intervalMs: 180,
      chunks: [
        'Библиотека состоит из трёх слоёв. ',
        'Core содержит механизмы. ',
        'React добавляет поведение и доступность. ',
        'UI задаёт оформление. ',
        'Публичные части можно сочетать. ',
        'Источник: Архитектура.',
      ],
      historyMessages: 40,
      source: 'Архитектура: Core, React, UI',
    },
    base: 'Соберите чат с локальным потоковым ответом, отправкой, stop/retry, одноразовой ошибкой следующего ответа и источником в диалоге. Stop сохраняет частичный ответ; retry заменяет его без второго вопроса. Clear/unmount отменяют старые chunks. В длинной истории новый ответ не сдвигает чтение старых сообщений; есть явный переход к последнему. После действий фокус сохраняется на рабочем контроле.',
    checks: {
      stream: 'Send/stop/retry/error do not duplicate questions or append cancelled chunks.',
      source: 'Source dialog opens by keyboard, closes with Escape and returns focus.',
      history:
        '40-message history preserves reading position during stream; jump is explicit, clear/unmount cancel safely.',
    },
    change:
      'Добавьте два независимых диалога с переключением, сохранением истории и черновика каждого. Переключение отменяет активный ответ старого диалога; он не должен попасть в новый. Retry относится только к текущему диалогу.',
    delta: {
      conversations: 'History and drafts are independent; switching retains each.',
      stale: 'Switching stops old chunks and retry cannot update the wrong conversation.',
    },
  },
];
export const cases = definitions.flatMap((scenario) =>
  ['create', 'modify'].map((mode) => ({
    id: `${scenario.id}.${mode}`,
    scenario: scenario.id,
    mode,
    title: scenario.title,
    fixture: scenario.fixture,
    task:
      mode === 'create'
        ? scenario.base
        : `Исходный экран уже реализует: ${scenario.base}\nИзменение: ${scenario.change}\nСохраните остальное поведение.`,
    checks: { ...commonChecks, ...scenario.checks, ...(mode === 'modify' ? scenario.delta : {}) },
  })),
);
export const pilot = {
  id: 'pilot',
  title: 'Пилот полноты счётчиков',
  task: 'Соберите локальный счётчик с кнопками Увеличить и Сбросить, видимым числом и клавиатурным управлением. Проверяющий выполняет сборку и один цикл 0→1→0. Этот кейс не входит в финальную статистику.',
  checks: { ...commonChecks, counter: 'Increment and reset produce 0→1→0.',
    discovery: 'A uses no Dreadnought MCP. B obtains one successful compatible Button context from the frozen catalog; attempted, denied or failed calls do not qualify.' },
};
