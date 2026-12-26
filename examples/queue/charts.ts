export const metrics = {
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
