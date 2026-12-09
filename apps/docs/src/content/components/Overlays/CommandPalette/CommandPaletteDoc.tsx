import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc.ts';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { CommandPaletteBasicDemo } from './CommandPaletteBasicDemo.tsx';
import basicCode from './CommandPaletteBasicDemo.tsx?raw';
import { CommandPaletteResultsDemo } from './CommandPaletteResultsDemo.tsx';
import resultsCode from './CommandPaletteResultsDemo.tsx?raw';

export const commandPaletteDoc: ComponentDoc = {
  ...getCatalogDoc('commandpalette'),
  title: 'CommandPalette',
  description: 'Модальное окно для поиска страницы или запуска действия.',
  usage:
    'Когда пользователю нужно быстро найти действие или перейти в другой раздел. Поиск этой документации использует CommandPalette.',
  primaryProps: ['items', 'onSelect', 'shortcut', 'query', 'onQueryChange', 'filter', 'loading'],
  adapterDescription:
    'CommandPaletteAdapter связывает поле поиска со списком команд и использует Modal для управления фокусом.',
  logicDescription:
    'getCommandPaletteState фильтрует команды, группирует видимые результаты и вычисляет следующий доступный пункт.',
  notes: [
    'Передавайте свойства триггера на кнопку целиком, включая ref.',
    'Стрелки меняют активную команду, Enter запускает её, Escape закрывает окно.',
    'Для Ctrl+K и ⌘K передайте shortcut. Включайте одно глобальное сочетание на документ.',
    'Для внешнего поиска передавайте query, onQueryChange и filter={false}. Сохраняйте уникальные value.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Найти и выполнить команду',
      description:
        'Введите «документы», чтобы найти команду по ключевому слову. Стрелка пропускает недоступный архив.',
      demo: <CommandPaletteBasicDemo />,
      code: basicCode,
    },
    {
      id: 'results',
      title: 'Показать результаты своего поиска',
      description:
        'Введите «сортировка». Приложение отфильтрует страницы, а палитра покажет результат. При выборе пример выводит адрес.',
      demo: <CommandPaletteResultsDemo />,
      code: resultsCode,
    },
  ],
};

export function CommandPalettePage() {
  return <ComponentPage component="commandpalette" doc={commandPaletteDoc} />;
}
