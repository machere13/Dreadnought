import { useId } from 'react';
import { Badge, Button, Descriptions, Drawer, Icon, Timeline } from '@dreadnought/ui/react';

export function DescriptionsOrderDrawerDemo() {
  const titleId = useId();
  const historyId = useId();

  return (
    <Drawer
      aria-labelledby={titleId}
      size="36rem"
      mountPolicy="unmount"
      content={({ close }) => (
        <div style={{ display: 'grid', gap: 16 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <h4 id={titleId} style={{ margin: 0 }}>
              Заказ №1042
            </h4>
            <Button size="compact" variant="outlined" onClick={close}>
              Закрыть
            </Button>
          </div>
          <Descriptions
            aria-label="Детали заказа"
            columns={2}
            layout="vertical"
            bordered
            items={[
              {
                id: 'status',
                label: 'Статус',
                value: <Badge appearance="outline">В доставке</Badge>,
              },
              { id: 'total', label: 'К оплате', value: '4 890 ₽' },
              { id: 'customer', label: 'Получатель', value: 'Анна Волкова' },
              { id: 'comment', label: 'Комментарий', value: null },
              {
                id: 'address',
                label: 'Адрес доставки',
                value: 'Пермь, ул. Ленина, 50',
                span: 'full',
              },
            ]}
          />
          <section aria-labelledby={historyId} style={{ display: 'grid', gap: 12 }}>
            <h5 id={historyId} style={{ margin: 0 }}>
              История заказа
            </h5>
            <Timeline
              aria-labelledby={historyId}
              items={[
                {
                  id: 'created',
                  title: 'Заказ создан',
                  timestamp: { dateTime: '2026-09-17T10:34:00+05:00', label: '17 сентября, 10:34' },
                },
                {
                  id: 'paid',
                  title: 'Заказ оплачен',
                  timestamp: { dateTime: '2026-09-17T10:36:00+05:00', label: '17 сентября, 10:36' },
                  marker: <Icon name="check-circle" />,
                },
                {
                  id: 'sent',
                  title: 'Передан в доставку',
                  timestamp: { dateTime: '2026-09-17T14:10:00+05:00', label: '17 сентября, 14:10' },
                  description: 'Курьер забрал заказ со склада.',
                },
              ]}
            />
          </section>
        </div>
      )}
    >
      {(trigger) => <Button {...trigger}>Открыть заказ №1042</Button>}
    </Drawer>
  );
}
