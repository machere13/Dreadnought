import { useRef, useState } from 'react';
import { Button, Empty, Icon, Skeleton, Table } from '@dreadnought/ui/react';

type Status = 'loading' | 'empty' | 'ready';
const statuses: { value: Status; label: string }[] = [
  { value: 'loading', label: 'Загрузка' },
  { value: 'empty', label: 'Нет данных' },
  { value: 'ready', label: 'Есть данные' },
];
const orders = [
  { id: '1042', customer: 'Анна Волкова', status: 'В работе' },
  { id: '1043', customer: 'Марк Соколов', status: 'Доставлен' },
  { id: '1044', customer: 'Нина Лебедева', status: 'Доставлен' },
];

export function TableFeedbackDemo({ initialStatus = 'empty' }: { initialStatus?: Status }) {
  const [status, setStatus] = useState(initialStatus);
  const readyButton = useRef<HTMLButtonElement>(null);
  return (
    <>
      <div
        role="group"
        aria-label="Состояние таблицы"
        style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBlockEnd: 16 }}
      >
        {statuses.map(({ value, label }) => (
          <Button
            key={value}
            ref={value === 'ready' ? readyButton : undefined}
            variant={status === value ? 'primary' : 'outlined'}
            size="compact"
            aria-pressed={status === value}
            onClick={() => setStatus(value)}
          >
            {label}
          </Button>
        ))}
      </div>
      <Table
        aria-label="Заказы"
        bordered
        rowKey="id"
        pagination={false}
        columns={[
          { key: 'id', title: 'Заказ', dataIndex: 'id' },
          { key: 'customer', title: 'Клиент', dataIndex: 'customer' },
          { key: 'status', title: 'Статус', dataIndex: 'status' },
        ]}
        dataSource={status === 'ready' ? orders : []}
        locale={{
          emptyText:
            status === 'loading' ? (
              <Skeleton count={3} variant="block" height={28} label="Загружаем заказы…" />
            ) : (
              <Empty
                reason="no-results"
                description="Измените фильтры, чтобы увидеть больше заказов."
                icon={<Icon name="search" />}
                announce
                action={
                  <Button
                    variant="outlined"
                    size="compact"
                    onClick={() => {
                      setStatus('ready');
                      readyButton.current?.focus();
                    }}
                  >
                    Сбросить фильтры
                  </Button>
                }
              />
            ),
        }}
      />
    </>
  );
}
