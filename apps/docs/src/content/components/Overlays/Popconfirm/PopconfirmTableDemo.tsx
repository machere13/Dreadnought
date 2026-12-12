import { useLayoutEffect, useRef, useState } from 'react';
import { Button, Popconfirm, Table } from '@dreadnought/ui/react';

const orders = [{ id: 1042 }, { id: 1043 }, { id: 1044 }];

export function PopconfirmTableDemo() {
  const [rows, setRows] = useState(orders);
  const table = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const failFirst = useRef(true);
  const focusIndex = useRef<number | null>(null);

  useLayoutEffect(() => {
    const index = focusIndex.current;
    focusIndex.current = null;
    if (index === null || !table.current) return;
    const doc = table.current.ownerDocument;
    if (doc.activeElement !== doc.body) return;
    const buttons = table.current.querySelectorAll<HTMLButtonElement>('button[data-order]');
    const target = buttons[index] ?? buttons[index - 1] ?? heading.current;
    target?.focus();
  }, [rows]);

  async function removeOrder(id: number) {
    await new Promise<void>((resolve) => setTimeout(resolve, 350));
    if (id === 1042 && failFirst.current) {
      failFirst.current = false;
      throw new Error('Временная ошибка сохранения');
    }
    const buttons = Array.from(table.current?.querySelectorAll<HTMLButtonElement>('button[data-order]') ?? []);
    const index = buttons.findIndex((button) => button.dataset.order === String(id));
    const button = buttons[index];
    if (button?.closest('tr')?.contains(button.ownerDocument.activeElement)) {
      focusIndex.current = index;
    }
    setRows((current) => current.filter((row) => row.id !== id));
  }

  return (
    <div ref={table}>
      <h3 ref={heading} tabIndex={-1}>Заказы</h3>
      <Table
        aria-label="Заказы"
        rowKey="id"
        bordered
        pagination={false}
        dataSource={rows}
        columns={[
          { key: 'id', title: 'Номер заказа', dataIndex: 'id' },
          {
            key: 'actions',
            title: 'Действия',
            render: (_, order) => (
              <Popconfirm
                title={`Удалить заказ №${order.id}?`}
                confirmLabel="Удалить"
                errorMessage="Не удалось удалить заказ. Попробуйте ещё раз."
                onConfirm={() => removeOrder(order.id)}
              >
                {(trigger) => (
                  <Button {...trigger} data-order={order.id} aria-label={`Удалить заказ №${order.id}`}
                    variant="outlined" size="compact">
                    Удалить
                  </Button>
                )}
              </Popconfirm>
            ),
          },
        ]}
      />
    </div>
  );
}
