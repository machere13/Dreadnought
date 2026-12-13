import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc.ts';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { DataGridBasicDemo } from './DataGridBasicDemo.tsx';
import basicCode from './DataGridBasicDemo.tsx?raw';
import { DataGridFiltersDemo } from './DataGridFiltersDemo.tsx';
import filtersCode from './DataGridFiltersDemo.tsx?raw';
const doc: ComponentDoc = {
  ...getCatalogDoc('datagrid'),
  title: 'DataGrid',
  description: 'Таблица с поиском, фильтрами и выбором строк.',
  usage:
    'Подходит для справочника с общей строкой поиска. Для таблицы без панели используйте Table.',
  adapterDescription:
    'useDataGrid возвращает строки, свойства FilterBar и параметры пагинации. В DataGridAdapter можно заменить панель и таблицу через renderFilters и renderTable.',
  notes: [
    'Поиск проверяет только поля из searchBy. Фильтры и текст применяются вместе. При смене условий панель запрашивает первую страницу.',
    'Для серверного поиска задайте processing="manual", передайте filterBar.onValueChange и pagination.total либо pagination={false}. Загрузкой управляет приложение.',
    'Для выбора строк задайте постоянный rowKey. Сортировку и выделение настраивайте так же, как в Table.',
  ],
  primaryProps: ['searchBy', 'filters', 'filterBar', 'actions', 'pagination'],
  examples: [
    {
      id: 'basic',
      title: 'Поиск участников',
      description:
        'Введите «пермь», выберите имя в заголовке для сортировки. Выделите строку и очистите поиск.',
      demo: <DataGridBasicDemo />,
      code: basicCode,
    },
    {
      id: 'filters',
      title: 'Заказы по статусу',
      description: 'Выберите «Оплачен» и введите «Иван». Останется только заказ №35.',
      demo: <DataGridFiltersDemo />,
      code: filtersCode,
    },
  ],
};
export function DataGridPage() {
  return <ComponentPage component="datagrid" doc={doc} />;
}
