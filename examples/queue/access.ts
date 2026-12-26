export const access = {
  sections: [
    {
      value: 'product',
      label: 'Продукт',
      children: [
        { value: 'design', label: 'Дизайн' },
        { value: 'research', label: 'Исследования' },
      ],
    },
    {
      value: 'dev',
      label: 'Разработка',
      children: [
        { value: 'api', label: 'API' },
        { value: 'web', label: 'Веб' },
      ],
    },
    { value: 'archive', label: 'Архив', disabled: true },
  ],
  projects: [
    {
      value: 'internal',
      label: 'Внутренние',
      children: [
        { value: 'library', label: 'Библиотека' },
        { value: 'docs', label: 'Документация' },
      ],
    },
    {
      value: 'public',
      label: 'Публичные',
      children: [
        { value: 'site', label: 'Лендинг' },
        { value: 'paused', label: 'Пилот', disabled: true },
      ],
    },
    { value: 'locked', label: 'Закрытые', disabled: true },
  ],
  people: [
    { id: 'ira', label: 'Ирина Власова', description: 'Дизайнер' },
    { id: 'oleg', label: 'Олег Ким', description: 'Разработчик' },
    { id: 'alla', label: 'Алла Юдина', description: 'Нет доступа', disabled: true },
    { id: 'mark', label: 'Марк Белов', description: 'Владелец', disabled: true },
    { id: 'rita', label: 'Маргарита Орлова', description: 'Редактор' },
  ],
};
