import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc.ts';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { ListMembersDemo } from './ListMembersDemo.tsx';
import membersCode from './ListMembersDemo.tsx?raw';
import { ListFilesDemo } from './ListFilesDemo.tsx';
import filesCode from './ListFilesDemo.tsx?raw';

export const listDoc: ComponentDoc = {
  ...getCatalogDoc('list'),
  title: 'List',
  description: 'Список с описаниями, группами и действиями в строках.',
  usage:
    'Для участников, файлов или результатов поиска, когда у каждой строки есть основное содержимое и короткое описание. Для сравнения данных по колонкам используйте Table.',
  primaryProps: [
    'items',
    'getKey',
    'renderItem',
    'renderDescription',
    'renderActions',
    'getGroup',
    'loading',
    'emptyContent',
  ],
  adapterDescription:
    'ListAdapter создаёт нативные списки и оставляет кнопки и ссылки в обычном порядке Tab.',
  logicDescription:
    'getListState группирует строки, сохраняет их исходные индексы и определяет пустое состояние.',
  notes: [
    'getKey должен возвращать устойчивый уникальный ключ. Ключи нужны и между группами.',
    'renderActions выводит элементы управления рядом с содержимым строки.',
    'При загрузке переданные строки остаются видимыми. Данные и обработчики действий передаёт приложение.',
  ],
  examples: [
    {
      id: 'members',
      title: 'Список участников',
      description: 'Имя находится в основной строке, роль — в описании.',
      demo: <ListMembersDemo />,
      code: membersCode,
    },
    {
      id: 'files',
      title: 'Файлы по папкам',
      description:
        'Нажмите «Открыть» для файла. Пример покажет его имя. «Очистить список» покажет пустое состояние.',
      demo: <ListFilesDemo />,
      code: filesCode,
    },
  ],
};

export function ListPage() {
  return <ComponentPage component="list" doc={listDoc} />;
}
