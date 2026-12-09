import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc.ts';
import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { TransferProjectDemo } from './TransferProjectDemo.tsx';
import projectCode from './TransferProjectDemo.tsx?raw';

export const transferDoc: ComponentDoc = {
  ...getCatalogDoc('transfer'),
  title: 'Transfer',
  description: 'Переносит выбранные записи между двумя списками.',
  usage:
    'Используйте Transfer для состава команды, настроек доступа и других задач, где нужно видеть доступные и добавленные записи одновременно.',
  primaryProps: ['items', 'value', 'onValueChange', 'labels', 'controls'],
  adapterDescription:
    'TransferAdapter держит поиск и отметки в каждой панели. Клавиша Tab перемещает фокус, Пробел меняет отметку, Enter активирует кнопку переноса.',
  logicDescription:
    'getTransferState разделяет записи по value, фильтрует их и рассчитывает новое значение для переноса.',
  notes: [
    'У каждой записи нужен устойчивый id. value хранит идентификаторы записей в правой панели.',
    'Поиск учитывает название и описание. Переносятся только отмеченные записи, видимые после фильтра. Скрытые отметки сохраняются.',
    'Запись с disabled остаётся в списке, но её нельзя перенести. После действия фокус возвращается к поиску в той же панели.',
    'onValueChange сообщает новое значение, направление и идентификаторы перенесённых записей. Состав команды хранит приложение.',
  ],
  examples: [
    {
      id: 'project',
      title: 'Участники проекта',
      description:
        'Найдите «Разработка», отметьте Марка и Льва и добавьте их в команду. Справа можно убрать любого участника, кроме владельца.',
      demo: <TransferProjectDemo />,
      code: projectCode,
    },
  ],
};

export function TransferPage() {
  return <ComponentPage component="transfer" doc={transferDoc} />;
}
