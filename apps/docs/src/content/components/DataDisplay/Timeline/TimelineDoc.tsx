import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc.ts';
import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { DescriptionsOrderDrawerDemo } from '../Descriptions/DescriptionsOrderDrawerDemo.tsx';
import orderCode from '../Descriptions/DescriptionsOrderDrawerDemo.tsx?raw';

export const timelineDoc: ComponentDoc = {
  ...getCatalogDoc('timeline'),
  title: 'Timeline',
  description: 'Вертикальная лента событий с временем, описанием и маркером.',
  usage:
    'Показывайте историю заказа, заявки или изменений. Передайте записи в том порядке, в котором их нужно прочитать.',
  primaryProps: ['items', 'reverse'],
  adapterDescription:
    'TimelineAdapter выводит события нативным списком и связывает видимое время с машинным значением через time и dateTime.',
  logicDescription:
    'getTimelineItems сохраняет исходный порядок или обращает его без изменения массива.',
  notes: [
    'У события должен быть устойчивый id. reverse меняет порядок отображения. Для сортировки по времени подготовьте данные перед передачей в items.',
    'В timestamp.label передайте видимое время, а в timestamp.dateTime — значение ISO. Событие может быть без времени.',
    'Маркер декоративный. Если иконка передаёт статус, продублируйте его в заголовке или описании события.',
  ],
  examples: [
    {
      id: 'order',
      title: 'История заказа в Drawer',
      description:
        'Откройте заказ №1042. Под реквизитами видны создание, оплата и передача в доставку. Оплата отмечена иконкой, остальные события — стандартными маркерами.',
      demo: <DescriptionsOrderDrawerDemo />,
      code: orderCode,
    },
  ],
};

export function TimelinePage() {
  return <ComponentPage component="timeline" doc={timelineDoc} />;
}
