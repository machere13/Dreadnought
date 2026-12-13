import { useRef, useState } from 'react';
import { Button, Popconfirm, Table } from '@dreadnought/ui/react';

const orders = [{ id: 1042 }, { id: 1043 }, { id: 1044 }];

export function PopconfirmTableDemo() {
  const [rows, setRows] = useState(orders);
  const heading = useRef<HTMLHeadingElement>(null);
  const rowRefs = useRef(new Map<number, { element: HTMLTableRowElement; index: number }>());
  const buttons = useRef(new Map<number, HTMLButtonElement>());
  const failFirst = useRef(true);

  function moveFocusBeforeRemoval(id: number) {
    const row = rowRefs.current.get(id);
    if (!row?.element.contains(row.element.ownerDocument.activeElement)) return;

    const visible = Array.from(rowRefs.current.entries());
    const next = visible.find(([, item]) => item.index === row.index + 1);
    const previous = visible.find(([, item]) => item.index === row.index - 1);
    const neighbor = next ?? previous;
    const target = neighbor && buttons.current.get(neighbor[0]);
    (target ?? heading.current)?.focus();
  }

  async function removeOrder(id: number) {
    await new Promise<void>((resolve) => setTimeout(resolve, 350));
    if (id === 1042 && failFirst.current) {
      failFirst.current = false;
      throw new Error('Временная ошибка сохранения');
    }
    moveFocusBeforeRemoval(id);
    setRows((current) => current.filter((row) => row.id !== id));
  }

  return (
    <div>
      <h3 ref={heading} tabIndex={-1}>
        Заказы
      </h3>
      <Table
        aria-label="Заказы"
        rowKey="id"
        bordered
        pagination={false}
        dataSource={rows}
        onRow={({ id }, index) => ({
          ref(element) {
            if (element) rowRefs.current.set(id, { element, index });
            else rowRefs.current.delete(id);
          },
        })}
        columns={[
          { key: 'id', title: 'Номер заказа', dataIndex: 'id', sorter: (a, b) => a.id - b.id },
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
                  <Button
                    {...trigger}
                    ref={(button: HTMLButtonElement | null) => {
                      trigger.ref(button);
                      if (button) buttons.current.set(order.id, button);
                      else buttons.current.delete(order.id);
                    }}
                    aria-label={`Удалить заказ №${order.id}`}
                    variant="outlined"
                    size="compact"
                  >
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
