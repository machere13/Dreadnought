export const report = {
  team: ['Ирина Власова', 'Роман Егоров', 'Алла Юдина', 'Марк Белов', 'Олег Ким'].map(
    (name, i) => ({ name, id: String(i) }),
  ),
  details: [
    { id: 'owner', label: 'Ответственная', value: 'Ирина Власова' },
    { id: 'branch', label: 'Ветка', value: 'release/1.4' },
    {
      id: 'scope',
      label: 'Изменения',
      value: 'Настройки уведомлений и поиск по проектам',
      span: 'full',
    },
  ] as const,
  tasks: [
    { id: 'search', label: 'Проверить поиск', description: 'Поиск по названию проекта' },
    { id: 'mail', label: 'Проверить уведомления', description: 'Письмо о новой задаче' },
  ],
  events: [
    { id: 'build', title: 'Сборка готова', timestamp: { dateTime: '10:15', label: '10:15' } },
    { id: 'tests', title: 'Тесты пройдены', timestamp: { dateTime: '10:23', label: '10:23' } },
    { id: 'deploy', title: 'Ожидает публикации', marker: '◷' },
  ],
  delta: { value: -12, tone: 'positive' as const, label: 'к прошлой сборке' },
  code: 'pnpm run build && pnpm run test:integration --filter notifications',
};
