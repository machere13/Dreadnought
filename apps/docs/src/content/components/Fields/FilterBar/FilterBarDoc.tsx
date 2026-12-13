import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc.ts';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { FilterBarTableDemo } from './FilterBarTableDemo.tsx';
import tableCode from './FilterBarTableDemo.tsx?raw';
import { FilterBarListDemo } from './FilterBarListDemo.tsx';
import listCode from './FilterBarListDemo.tsx?raw';

const doc: ComponentDoc = {
  ...getCatalogDoc('filterbar'),
  title: 'FilterBar',
  description: 'Поиск и фильтры над таблицей или списком. Каждое условие можно снять отдельно.',
  usage:
    'Используйте панель, когда нужно сузить список сразу по нескольким признакам. Для одного текстового запроса достаточно Input с type="search".',
  primaryProps: ['filters', 'value', 'onValueChange', 'searchLabel', 'defaultValue'],
  adapterDescription:
    'FilterBarAdapter собирает панель из полей и кнопок. Для собственной разметки используйте useFilterBar из @dreadnought/react/logic.',
  notes: [
    'В value.query хранится текст поиска, в value.filters — выбранные значения по ключам. Сброс очищает оба поля, включая начальные условия.',
    'Для локальных данных передайте getFilterBarItems функцию getSearchText и по одной функции на ключ фильтра. Запись должна подходить под все условия.',
    'Для серверного поиска передавайте value в запрос и возвращайте пагинацию на первую страницу при смене условий.',
  ],
  examples: [
    {
      id: 'table',
      title: 'Заказы в таблице',
      description:
        'Введите «Анна» и выберите статус «Оплачен». Останется заказ №101. Добавьте город «Пермь», чтобы увидеть пустую таблицу. Снимите только город и проверьте, что имя и статус сохранились.',
      demo: <FilterBarTableDemo />,
      code: tableCode,
    },
    {
      id: 'list',
      title: 'Файлы в списке',
      description:
        'Сначала видны только документы. Введите «макет» и снимите фильтр типа. Появятся оба файла с этим именем. Нажмите «Сбросить», чтобы вернуть весь список.',
      demo: <FilterBarListDemo />,
      code: listCode,
    },
  ],
};
export function FilterBarPage() {
  return <ComponentPage component="filterbar" doc={doc} />;
}
