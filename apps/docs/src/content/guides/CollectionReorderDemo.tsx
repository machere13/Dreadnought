import { useState } from 'react';
import type { CollectionContainer } from '@dreadnought/core';
import { useCollectionReorder } from '@dreadnought/react/logic';
import { Button, Card, Checkbox } from '@dreadnought/ui/react';

const initial: readonly CollectionContainer<string, string>[] = [
  { id: 'todo', items: ['design', 'build', 'review'] },
  { id: 'done', items: [] },
];
const labels: Record<string, string> = {
  design: 'Спроектировать',
  build: 'Реализовать',
  review: 'Проверить (недоступно)',
};
const columns: Record<string, string> = { todo: 'Запланировано', done: 'Готово' };

export function CollectionReorderDemo() {
  const [collections, setCollections] = useState(initial);
  const [refuse, setRefuse] = useState(false);
  const reorder = useCollectionReorder({
    collections,
    disabledItems: ['review'],
    getItemLabel: (item) => labels[item],
    getContainerLabel: (container) => columns[container],
    onMove: (next) => {
      if (!refuse) setCollections(next);
    },
  });
  return (
    <div>
      <p {...reorder.instructionsProps} />
      <Checkbox checked={refuse} onChange={(event) => setRefuse(event.currentTarget.checked)}>
        Отклонять запросы переноса
      </Checkbox>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBlock: 16 }}>
        {collections.map((column) => (
          <Card key={column.id} size="compact" style={{ flex: '1 1 240px', minWidth: 0 }}>
            <h3>{columns[column.id]}</h3>
            <div
              {...reorder.getContainerProps(column.id, { 'aria-label': columns[column.id] })}
              style={{ height: 224, overflow: 'auto', padding: 4 }}
            >
              {column.items.map((item) => (
                <div
                  key={item}
                  {...reorder.getItemProps(column.id, item)}
                  style={{ marginBlock: 8 }}
                >
                  <Button
                    {...reorder.getHandleProps(column.id, item, { style: { width: '100%' } })}
                    variant={reorder.activeItem === item ? 'primary' : 'secondary'}
                  >
                    {labels[item]}
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
      <Button variant="outlined" onClick={() => setCollections(initial)}>
        Восстановить порядок
      </Button>
      <p {...reorder.statusProps} />
    </div>
  );
}
