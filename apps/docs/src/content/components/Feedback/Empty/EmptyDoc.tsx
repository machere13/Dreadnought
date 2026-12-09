import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc.ts';
import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { ListFeedbackDemo } from '../shared/ListFeedbackDemo.tsx';
import listCode from '../shared/ListFeedbackDemo.tsx?raw';
import { TableFeedbackDemo } from '../shared/TableFeedbackDemo.tsx';
import tableCode from '../shared/TableFeedbackDemo.tsx?raw';

export const emptyDoc: ComponentDoc = {
  ...getCatalogDoc('empty'),
  title: 'Empty',
  description: 'Пустые списки и таблицы после загрузки или фильтрации.',
  usage:
    'Покажите Empty, когда запрос завершился без данных. Для пустого результата поиска используйте reason="no-results" и предложите действие, которое поможет найти записи.',
  primaryProps: ['reason', 'title', 'description', 'icon', 'action', 'announce'],
  adapterDescription: 'EmptyAdapter выводит сообщение, декоративную иконку и действие.',
  logicDescription: 'getEmptyState задаёт причину и свойства объявления статуса.',
  notes: [
    'Добавьте announce, если состояние меняется на уже открытой странице и контейнер сам не объявляет обновления. В List слот emptyContent уже сообщает об изменении.',
    'Действие передаётся готовым элементом, например кнопкой сброса фильтров.',
  ],
  examples: [
    {
      id: 'list',
      title: 'Empty в списке',
      description:
        'Передайте Empty в emptyContent. List покажет его, когда элементов нет и загрузка закончилась.',
      demo: <ListFeedbackDemo />,
      code: listCode,
    },
    {
      id: 'table',
      title: 'Empty в таблице',
      description:
        'Передайте Empty в locale.emptyText. Заголовки колонок остаются видимыми, а кнопка восстанавливает результаты.',
      demo: <TableFeedbackDemo />,
      code: tableCode,
    },
  ],
};

export function EmptyPage() {
  return <ComponentPage component="empty" doc={emptyDoc} />;
}
