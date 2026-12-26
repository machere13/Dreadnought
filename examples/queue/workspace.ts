export const workspace = {
  labels: { docs: 'Документы', api: 'API', intro: 'Обзор', tests: 'Тесты' } as Record<
    string,
    string | undefined
  >,
  path: [
    { value: 'all', label: 'Проекты', href: '#projects' },
    { value: 'library', label: 'Dreadnought' },
  ],
  actions: [
    { value: 'save', label: 'Сохранить' },
    { value: 'delete', label: 'Удалить', disabled: true },
    { value: 'export', label: 'Экспорт' },
  ],
  tabs: [
    { value: 'plan', label: 'План', description: 'Подготовить пакет к публикации' },
    { value: 'old', label: 'Архив', disabled: true },
    { value: 'notes', label: 'Заметки', description: 'Обновить примеры компонентов' },
  ],
  stages: [
    { value: 'design', label: 'Дизайн' },
    { value: 'build', label: 'Сборка' },
    { value: 'release', label: 'Релиз' },
  ],
  files: [
    {
      value: 'docs',
      label: 'Документы',
      children: [
        { value: 'intro', label: 'Обзор' },
        { value: 'api', label: 'API' },
      ],
    },
    { value: 'tests', label: 'Тесты' },
  ],
  details: [
    { value: 'owner', label: 'Команда', description: 'Разработчики и дизайнеры' },
    { value: 'review', label: 'Проверка', description: 'Сверить клавиатурные переходы' },
  ],
};
