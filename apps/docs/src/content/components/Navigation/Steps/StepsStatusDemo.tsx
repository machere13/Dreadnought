import { Steps } from '@dreadnought/ui/react';

const delivery = [
  { id: 'accepted', title: 'Заказ принят' },
  { id: 'delivery', title: 'В пути', description: 'Курьер забрал заказ со склада.' },
  { id: 'received', title: 'Получен' },
];

export function StepsStatusDemo() {
  return <Steps aria-label="Статус доставки" items={delivery} current={2} orientation="vertical" />;
}
