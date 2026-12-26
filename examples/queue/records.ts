const stage = {
  key: 'stage',
  label: 'Статус',
  options: ['В работе', 'На проверке', 'Готово'],
  required: true,
};
const project = { key: 'project', label: 'Проект', required: true, width: 224 };
const owner = { key: 'owner', label: 'Ответственный', required: true };
export const workspace = {
  stage,
  project,
  owner,
  columns: [project, owner, stage],
  filters: [stage],
  fields: [project, stage, { ...owner, when: { key: 'stage', value: 'В работе' } }],
  rows: [
    { id: 1, project: 'Библиотека компонентов', owner: 'Анна Орлова', stage: 'В работе' },
    { id: 2, project: 'Личный кабинет', owner: 'Марк Серов', stage: 'На проверке' },
    { id: 3, project: 'Редактор тем', owner: 'Даша Волкова', stage: 'В работе' },
    { id: 4, project: 'Центр уведомлений', owner: 'Марк Серов', stage: 'Готово' },
    { id: 5, project: 'Мобильный поиск', owner: 'Даша Волкова', stage: 'На проверке' },
  ],
};
export async function saveProject(operation: string, row: Record<string, string | number>) {
  if (operation !== 'delete' && String(row.project).trim().length < 3)
    throw new Error('В названии должно быть не меньше трёх символов');
}
