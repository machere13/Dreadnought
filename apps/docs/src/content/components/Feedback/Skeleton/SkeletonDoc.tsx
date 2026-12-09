import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc.ts';
import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { ListFeedbackDemo } from '../shared/ListFeedbackDemo.tsx';
import listCode from '../shared/ListFeedbackDemo.tsx?raw';
import { TableFeedbackDemo } from '../shared/TableFeedbackDemo.tsx';
import tableCode from '../shared/TableFeedbackDemo.tsx?raw';

export const skeletonDoc: ComponentDoc = {
  ...getCatalogDoc('skeleton'),
  title: 'Skeleton',
  description: 'Заглушки на время загрузки списков и таблиц.',
  usage:
    'Покажите Skeleton при первой загрузке, когда структура будущих данных уже известна. Подберите форму и размеры заглушек под содержимое.',
  primaryProps: ['variant', 'count', 'width', 'height', 'label'],
  adapterDescription:
    'SkeletonAdapter выводит заглушки без оформления и по запросу добавляет текстовый статус.',
  logicDescription:
    'getSkeletonState определяет форму, количество и атрибуты декоративных заглушек.',
  notes: [
    'У Skeleton с label видна подпись, которую объявляет скринридер. Если контейнер уже объявляет загрузку, оставьте заглушки декоративными и передайте текст в контейнер.',
    'Для обновления таблицы с видимыми строками используйте loading. Пример с locale.emptyText показывает первую загрузку, когда строк ещё нет.',
  ],
  examples: [
    {
      id: 'list',
      title: 'Skeleton в списке',
      description:
        'Передайте Skeleton в loadingContent. List уже объявляет его содержимое, поэтому поместите текст рядом с декоративными заглушками.',
      demo: <ListFeedbackDemo initialStatus="loading" />,
      code: listCode,
    },
    {
      id: 'table',
      title: 'Skeleton в таблице',
      description:
        'При первой загрузке передайте Skeleton в locale.emptyText. Заголовки остаются видимыми, а заглушки занимают область строк.',
      demo: <TableFeedbackDemo initialStatus="loading" />,
      code: tableCode,
    },
  ],
};

export function SkeletonPage() {
  return <ComponentPage component="skeleton" doc={skeletonDoc} />;
}
