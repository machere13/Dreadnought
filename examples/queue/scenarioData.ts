export type Task = {
  title: string;
  description: string;
  priority: string;
  assignee?: string;
  due?: string | null;
};

export type Draft = Task & { id?: string; column: string };
export const names: Record<string, string> = {
  todo: 'Запланировано',
  doing: 'В работе',
  done: 'Готово',
};

type Column = { id: string; items: readonly string[] };
export const initial: readonly Column[] = [
  { id: 'todo', items: ['plan', 'docs', 'locked'] },
  { id: 'doing', items: ['table'] },
  { id: 'done', items: [] },
];
export const defaults: Record<string, Task> = {
  plan: {
    title: 'План релиза',
    description: 'Согласовать состав следующего релиза.',
    priority: 'Высокий',
    assignee: 'Анна',
  },
  docs: {
    title: 'Документация',
    description: 'Проверить примеры и подписи компонентов.',
    priority: 'Обычный',
  },
  locked: {
    title: 'Согласование',
    description: 'Задача закреплена; перенос недоступен.',
    priority: 'Закреплено',
  },
  table: {
    title: 'Проверка таблицы',
    assignee: 'Марк',
    description: 'Пройти таблицу с клавиатуры на узком экране.',
    priority: 'Обычный',
  },
};

export const datasets = { library: 'Библиотека', website: 'Сайт' };
export const rows = Array.from({ length: 1000 }, (_, x) => ({
  x,
  requests: 40 + ((x * 17) % 120),
  errors: 2 + ((x * 7) % 18),
}));
export const formatDay = (x: number) => `День ${Math.round(x) + 1}`;

export const chunks = [
  'Библиотека состоит из трёх слоёв. ',
  'Core содержит независимые механизмы и модели. ',
  'React-адаптеры добавляют состояние, события и доступность. ',
  'UI-компоненты добавляют оформление через токены темы. ',
  'Можно использовать готовый компонент или собрать собственный из публичных частей. ',
  'Подробности приведены в источнике «Архитектура».',
];
