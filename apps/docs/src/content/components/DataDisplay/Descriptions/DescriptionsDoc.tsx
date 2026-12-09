import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc.ts';
import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { StepsProjectDemo } from '../../Navigation/Steps/StepsProjectDemo.tsx';
import reviewCode from '../../Navigation/Steps/StepsProjectDemo.tsx?raw';
import { DescriptionsOrderDrawerDemo } from './DescriptionsOrderDrawerDemo.tsx';
import orderCode from './DescriptionsOrderDrawerDemo.tsx?raw';

export const descriptionsDoc: ComponentDoc = {
  ...getCatalogDoc('descriptions'),
  title: 'Descriptions',
  description: 'Показывает свойства одной записи парами «поле — значение».',
  usage:
    'Используйте Descriptions для карточки заказа, профиля или проверки заявки перед отправкой. В значение можно передать текст, ссылку или Badge.',
  primaryProps: ['items', 'columns', 'layout', 'bordered', 'emptyText'],
  adapterDescription: 'DescriptionsAdapter сохраняет связи подписей и значений через dl, dt и dd.',
  logicDescription:
    'getDescriptionsLayout приводит количество колонок и ширину каждого поля к допустимому диапазону.',
  notes: [
    'У каждого поля должен быть устойчивый id. Порядок в items определяет порядок чтения.',
    'columns задаёт максимум от 1 до 4. При ширине контейнера до 44 rem остаётся не более двух колонок, до 28 rem — одна.',
    'span задаёт ширину поля в колонках. Значение "full" занимает всю строку при любой ширине.',
    'emptyText подставляется для null и undefined. Ноль отображается как значение.',
  ],
  examples: [
    {
      id: 'order',
      title: 'Детали заказа в Drawer',
      description:
        'Откройте заказ №1042. Статус отображается через Badge, адрес занимает всю строку, а пропущенный комментарий отмечен прочерком.',
      demo: <DescriptionsOrderDrawerDemo />,
      code: orderCode,
    },
    {
      id: 'review',
      title: 'Проверка заявки перед отправкой в Steps',
      description:
        'Заполните заявку и дойдите до третьего шага. Descriptions показывает введённые данные перед отправкой. К любому пройденному шагу можно вернуться и внести правки.',
      demo: <StepsProjectDemo />,
      code: reviewCode,
    },
  ],
};

export function DescriptionsPage() {
  return <ComponentPage component="descriptions" doc={descriptionsDoc} />;
}
