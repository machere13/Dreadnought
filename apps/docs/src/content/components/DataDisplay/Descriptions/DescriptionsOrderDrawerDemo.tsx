import { useId } from 'react';
import { Badge, Button, Descriptions, Drawer } from '@dreadnought/ui/react';

export function DescriptionsOrderDrawerDemo() {
  const titleId = useId();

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
                value: <Badge appearance="outline">Собирается</Badge>,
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
        </div>
      )}
    >
      {(trigger) => <Button {...trigger}>Открыть заказ №1042</Button>}
    </Drawer>
  );
}
