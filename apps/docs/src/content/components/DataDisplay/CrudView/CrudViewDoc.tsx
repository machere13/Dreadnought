import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc.ts';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { CrudViewBasicDemo } from './CrudViewBasicDemo.tsx';
import basicCode from './CrudViewBasicDemo.tsx?raw';
import { CrudViewRetryDemo } from './CrudViewRetryDemo.tsx';
import retryCode from './CrudViewRetryDemo.tsx?raw';
import { CrudViewFilterDemo } from './CrudViewFilterDemo.tsx';
import filterCode from './CrudViewFilterDemo.tsx?raw';

const doc: ComponentDoc = {
  ...getCatalogDoc('crudview'),
  title: 'CrudView',
  description: 'Справочник с поиском, созданием, изменением и удалением записей.',
  usage:
    'Подходит для небольших справочников с текстовыми полями. Для серверной пагинации и отдельных страниц редактирования используйте DataGrid.',
  adapterDescription:
    'useCrudView управляет записью, черновиком и запросами. CrudViewAdapter объединяет DataGrid, Form и Modal. Для собственной разметки доступны renderGrid, renderFields и renderDialog.',
  notes: [
    'Укажите поля в fields и стабильный rowKey. По умолчанию поиск охватывает все поля, заголовки позволяют сортировать строки.',
    'onSave получает строковые значения полей, исходную запись или undefined и AbortSignal. Верните полную запись с уникальным ключом. При ошибке черновик остаётся в диалоге.',
    'defaultRows задаёт начальные записи. load вызывается при открытии и через reload. Если onDelete не задан, удаление действует только в локальном списке. При работе с сервером передайте onDelete и используйте сигнал отмены.',
  ],
  primaryProps: ['title', 'fields', 'rowKey', 'onSave', 'onDelete'],
  examples: [
    {
      id: 'basic',
      title: 'Контакты',
      description:
        'Добавьте контакт или измените почту. Для проверки отмены закройте окно клавишей Escape.',
      demo: <CrudViewBasicDemo />,
      code: basicCode,
    },
    {
      id: 'filter',
      title: 'Поиск и фильтр по городу',
      description:
        'Выберите Москву и введите «Нина». Сбросьте фильтры, измените город участника и откройте список снова. Варианты берутся из текущих записей.',
      demo: <CrudViewFilterDemo />,
      code: filterCode,
    },
    {
      id: 'retry',
      title: 'Ошибка сохранения',
      description:
        'Попробуйте сохранить название «Архив». Исправьте его в открытом диалоге и сохраните ещё раз.',
      demo: <CrudViewRetryDemo />,
      code: retryCode,
    },
  ],
};
export function CrudViewPage() {
  return <ComponentPage component="crudview" doc={doc} />;
}
