import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { PopconfirmBasicDemo } from './PopconfirmBasicDemo.tsx';
import basicCode from './PopconfirmBasicDemo.tsx?raw';
import { PopconfirmTableDemo } from './PopconfirmTableDemo.tsx';
import tableCode from './PopconfirmTableDemo.tsx?raw';

const doc: ComponentDoc = {
  ...getCatalogDoc('popconfirm'),
  title: 'Popconfirm',
  description: 'Подтверждение одного действия рядом с кнопкой, которая его запускает.',
  usage: 'Подходит для удаления строки или архивирования проекта. В заголовке назовите объект, на кнопке — действие.',
  primaryProps: ['title', 'onConfirm', 'confirmLabel', 'errorMessage', 'children'],
  adapterDescription: 'PopconfirmAdapter управляет запросом и повтором. Открытие панели, положение и фокус обеспечивает Popover.',
  notes: [
    'При открытии фокус на «Отмена». Tab переводит его на подтверждение, Escape возвращает на исходную кнопку.',
    'Верните Promise из onConfirm. Пока он выполняется, повторная отправка заблокирована. Закрытие панели не прерывает начатый запрос.',
    'Если исходная кнопка удаляется, экран выбирает следующее место для фокуса. Пример с заказами показывает этот случай.',
  ],
  examples: [
    { id: 'basic', title: 'Архивирование проекта', description: 'Откройте панель с клавиатуры. Попробуйте отменить действие, затем подтвердите его.', demo: <PopconfirmBasicDemo />, code: basicCode },
    { id: 'table', title: 'Удаление заказа из таблицы', description: 'Данные локальные. Первая попытка удалить заказ №1042 покажет ошибку. Повторите действие в той же панели. Фокус перейдёт к следующей строке в текущей сортировке или к предыдущей, если удалена нижняя строка. Когда заказов не останется, фокус получит заголовок «Заказы». Если вы уже перешли к другой кнопке, фокус останется на ней.', demo: <PopconfirmTableDemo />, code: tableCode },
  ],
};

export function PopconfirmPage() {
  return <ComponentPage component="popconfirm" doc={doc} />;
}
