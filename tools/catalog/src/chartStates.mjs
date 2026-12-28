export const charts = {
  BarChart: {
    label: 'Баланс',
    categories: [
      { id: 'a', label: 'Май' },
      { id: 'b', label: 'Июнь' },
    ],
    series: [{ id: 'net', label: 'Итого', values: { a: 20, b: -10 } }],
    domain: [-20, 40],
  },
  BoxPlot: {
    label: 'Отклик',
    data: [{ id: 'api', label: 'API', values: [1, 2, 3, 4, 5, 6, 7, 30] }],
  },
  CandlestickChart: {
    label: 'Цена',
    data: [{ id: 'a', label: 'Пн', open: 100, high: 120, low: 90, close: 110 }],
  },
  FunnelChart: {
    label: 'Регистрация',
    data: [
      { id: 'a', label: 'Открыли', value: 100 },
      { id: 'b', label: 'Завершили', value: 65 },
    ],
  },
  Gauge: {
    label: 'Загрузка',
    value: 72,
    thresholds: [
      { id: 'ok', label: 'Норма', to: 80 },
      { id: 'hot', label: 'Пик', to: 100 },
    ],
  },
  Heatmap: {
    label: 'Запросы',
    columns: [
      { id: 'mon', label: 'Пн' },
      { id: 'tue', label: 'Вт' },
    ],
    rows: [{ id: 'api', label: 'API' }],
    data: [
      { column: 'mon', row: 'api', value: 0 },
      { column: 'tue', row: 'api', value: 8 },
    ],
  },
  Histogram: {
    label: 'Время ответа',
    data: [42, 65, 110, 125, 180, 210],
    bins: 3,
    domain: [0, 300],
  },
  LineChart: {
    label: 'Запросы',
    series: [
      {
        id: 'api',
        label: 'API',
        data: [
          { x: 0, y: 20 },
          { x: 1, y: 45 },
          { x: 2, y: 30 },
        ],
      },
    ],
    xDomain: [0, 2],
    yDomain: [0, 50],
  },
  PieChart: {
    label: 'Источники',
    data: [
      { id: 'a', label: 'Поиск', value: 60 },
      { id: 'b', label: 'Сеть', value: 40 },
    ],
    innerRadius: 0.6,
  },
  RadarChart: {
    label: 'Сервисы',
    metrics: [
      { id: 'a', label: 'Скорость', domain: [0, 100] },
      { id: 'b', label: 'Объём', domain: [0, 100] },
      { id: 'c', label: 'Резерв', domain: [0, 100] },
    ],
    series: [{ id: 'api', label: 'API', values: { a: 60, b: 80, c: 45 } }],
  },
  Sankey: {
    label: 'Переходы',
    nodes: [
      { id: 'a', label: 'Поиск' },
      { id: 'b', label: 'Сайт' },
    ],
    links: [{ id: 'ab', source: 'a', target: 'b', value: 42 }],
  },
  ScatterChart: {
    label: 'Кампании',
    series: [
      {
        id: 'a',
        label: 'Реклама',
        data: [
          { id: 'one', label: 'Поиск', x: 20, y: 40 },
          { id: 'two', label: 'Сеть', x: 40, y: 60 },
        ],
      },
    ],
    xDomain: [0, 50],
    yDomain: [0, 80],
  },
  Treemap: {
    label: 'Файлы',
    data: {
      id: 'root',
      label: 'Все файлы',
      children: [
        { id: 'a', label: 'Медиа', children: [{ id: 'b', label: 'Музыка', value: 24 }] },
        { id: 'c', label: 'Тексты', value: 4 },
      ],
    },
  },
  WaterfallChart: {
    label: 'Бюджет',
    data: [
      { id: 'a', label: 'Старт', kind: 'start', value: 100 },
      { id: 'b', label: 'Связь', kind: 'change', value: -25 },
      { id: 'c', label: 'Итог', kind: 'total' },
    ],
  },
};
