export const metrics = {
  requests: [
    { id: 'all', label: 'Получено', value: 12500 },
    { id: 'valid', label: 'Проверено', value: 9300 },
    { id: 'done', label: 'Исполнено', value: 7800 },
    { id: 'retry', label: 'Повторно', value: 0 },
  ],
  limits: [
    { id: 'free', label: 'Норма', to: 65 },
    { id: 'busy', label: 'Нагрузка', to: 85 },
    { id: 'max', label: 'Предел', to: 100 },
  ],
  nodesFlow: ['Сайт', 'Клиент', 'API', 'Файлы', 'Поиск'].map((label) => ({ id: label, label })),
  flows: [
    { id: 'web', source: 'Сайт', target: 'API', value: 540 },
    { id: 'app', source: 'Клиент', target: 'API', value: 360 },
    { id: 'storage', source: 'API', target: 'Файлы', value: 610 },
    { id: 'search', source: 'API', target: 'Поиск', value: 290 },
  ],
  storage: {
    id: 'all',
    label: 'Хранилище',
    children: [
      {
        id: 'media',
        label: 'Медиа',
        children: [
          {
            id: 'videos',
            label: 'Видео',
            children: [
              { id: 'HD', label: 'HD', value: 210 },
              { id: 'SD', label: 'SD', value: 120 },
            ],
          },
          { id: 'images', label: 'Фото', value: 170 },
        ],
      },
      {
        id: 'archive',
        label: 'Архив',
        children: [
          { id: 'backups', label: 'Копии', value: 180 },
          { id: 'logs', label: 'Журналы', value: 60 },
        ],
      },
      { id: 'docs', label: 'Документы', value: 160 },
    ],
  },
  axes: ['CPU', 'Память', 'Сеть', 'Диск', 'Кэш'].map((label) => ({
    id: label,
    label,
    domain: [0, 100] as const,
  })),
  services: [
    { id: 'api', label: 'API', values: { CPU: 65, Память: 84, Сеть: 52, Диск: 44, Кэш: 76 } },
    { id: 'cdn', label: 'CDN', values: { CPU: 65, Память: 32, Сеть: 88, Диск: 64, Кэш: 52 } },
  ],
  days: ['Пн', 'Вт', 'Ср', 'Чт'].map((label) => ({ id: label, label })),
  nodes: ['API', 'CDN', 'Поиск'].map((label) => ({ id: label, label })),
  errors: [
    [2, 0, 9, 5],
    [0, null, 4, 0],
    [6, 3, 7, 1],
  ].flatMap((values, i) =>
    values.map((value, j) => ({
      row: ['API', 'CDN', 'Поиск'][i]!,
      column: ['Пн', 'Вт', 'Ср', 'Чт'][j]!,
      value,
    })),
  ),
  times: [
    { id: 'api', label: 'API', values: [20, 26, 32, 43, 59, 61, 75, 77, 160, 160] },
    { id: 'cdn', label: 'CDN', values: [12, 23, 37, 41, 49, 66, 79] },
    { id: 's', label: 'Поиск', values: [39, 56, 81, 90, 120] },
  ],
  prices: [
    { id: '1', label: 'Пн', open: 40, high: 63, low: 37, close: 58 },
    { id: '2', label: 'Вт', open: 58, high: 72, low: 43, close: 50 },
    { id: '3', label: 'Ср', open: 50, high: 62, low: 46, close: 50 },
    { id: '4', label: 'Чт', open: 50, high: 78, low: 44, close: 71 },
    { id: '5', label: 'Пт', open: 71, high: 75, low: 56, close: 64 },
  ],
  cost: [
    { id: '1', label: 'План', kind: 'start', value: 100 },
    { id: '2', label: 'Сеть', kind: 'change', value: 40 },
    { id: '3', label: 'Сумма', kind: 'total' },
    { id: '4', label: 'Скидка', kind: 'change', value: -25 },
    { id: '5', label: 'Итог', kind: 'total' },
  ] as const,
  months: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн'].map((label, i) => ({ label, id: String(i) })),
  balance: [
    { id: 'api', label: 'API', values: { 0: 14, 1: 20, 2: -6, 3: 12, 4: 26, 5: 22 } },
    { id: 'cdn', label: 'CDN', values: { 0: 8, 1: 10, 2: 14, 3: -9, 4: 12, 5: 16 } },
  ],
  latency: [
    23, 37, 48, 66, 79, 80, 85, 87, 89, 99, 101, 110, 120, 128, 156, 182, 199, 210, 270, 300,
  ],
  traffic: [
    { id: 'api', label: 'API', data: [15, 36, 29, null, 43, 33, 40].map((y, x) => ({ x, y })) },
    { id: 'cdn', label: 'CDN', data: [8, 19, 14, 26, 12, 23, 14].map((y, x) => ({ x, y })) },
  ],
  clusters: [
    {
      id: 'a',
      label: 'Европа',
      data: [
        { id: 'one', label: 'Париж', x: 20, y: 40 },
        { id: 'two', label: 'Берлин', x: 40, y: 60 },
      ],
    },
    {
      id: 'b',
      label: 'Азия',
      data: [
        { id: 'three', label: 'Сеул', x: 20, y: 40 },
        { id: 'four', label: 'Токио', x: 32, y: 29 },
      ],
    },
  ],
  sources: [
    { id: 'web', label: 'Сайт', value: 630 },
    { id: 'app', label: 'Приложение', value: 360 },
    { id: 'other', label: 'Прочее', value: 10 },
  ],
};
