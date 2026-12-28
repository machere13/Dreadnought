export type FileEntry = {
  id: string;
  parent: string | null;
  name: string;
  kind: 'folder' | 'file';
  size?: string;
  text?: string;
};

export const folders: readonly FileEntry[] = [
  { id: 'root', parent: null, name: 'Все файлы', kind: 'folder' },
  { id: 'docs', parent: 'root', name: 'Документы', kind: 'folder' },
  { id: 'design', parent: 'root', name: 'Дизайн', kind: 'folder' },
  { id: 'empty', parent: 'root', name: 'Пустая папка', kind: 'folder' },
  { id: 'archive', parent: 'docs', name: 'Архив', kind: 'folder' },
];
export const initialFiles: readonly FileEntry[] = [
  {
    id: 'readme',
    parent: 'root',
    name: 'О проекте.txt',
    kind: 'file',
    size: '1 КБ',
    text: 'Примеры композиции Dreadnought. Файлы хранятся в памяти этого экрана.',
  },
  {
    id: 'plan',
    parent: 'docs',
    name: 'План релиза.md',
    kind: 'file',
    size: '2 КБ',
    text: 'Проверить компоненты, завершить документацию и подготовить релиз.',
  },
  {
    id: 'spec',
    parent: 'docs',
    name: 'Требования.txt',
    kind: 'file',
    size: '3 КБ',
    text: 'Сохранить доступность, клавиатурную навигацию и адаптивную раскладку.',
  },
  {
    id: 'palette',
    parent: 'design',
    name: 'Палитра.txt',
    kind: 'file',
    size: '1 КБ',
    text: 'Использовать семантические токены темы.',
  },
];

export const folderChildren = (entry: FileEntry) =>
  folders.filter((folder) => folder.parent === entry.id);

export function folderPath(id: string) {
  const path: FileEntry[] = [];
  let current = folders.find((folder) => folder.id === id);
  while (current) {
    path.unshift(current);
    current = folders.find((folder) => folder.id === current?.parent);
  }
  return path;
}

export function copyName(file: FileEntry, siblings: readonly FileEntry[]) {
  const dot = file.name.lastIndexOf('.');
  const base = dot > 0 ? file.name.slice(0, dot) : file.name;
  const extension = dot > 0 ? file.name.slice(dot) : '';
  let index = 1;
  let name: string;
  do {
    name = `${base} — копия${index === 1 ? '' : ` (${index})`}${extension}`;
    index++;
  } while (siblings.some((item) => item.parent === file.parent && item.name === name));
  return name;
}
