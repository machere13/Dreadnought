import { useState } from 'react';
import { useCollectionReorder } from '@dreadnought/react/logic';
import { Badge, Button, Card, Checkbox } from '@dreadnought/ui/react';
import common from './scenarios.module.css';
import styles from './workspace.module.css';

type Column = { id: string; items: readonly string[] };
const initial: readonly Column[] = [
  { id: 'todo', items: ['plan', 'docs', 'locked'] },
  { id: 'doing', items: ['table'] },
  { id: 'done', items: [] },
];
const names: Record<string, string> = { todo: 'Запланировано', doing: 'В работе', done: 'Готово' };
const tasks: Record<string, { title: string; description: string; priority: string }> = {
  plan: {
    title: 'План релиза',
    description: 'Согласовать состав следующего релиза.',
    priority: 'Высокий',
  },
  docs: {
    title: 'Документация',
    description: 'Проверить примеры и подписи компонентов.',
    priority: 'Обычный',
  },
  locked: {
    title: 'Согласование',
    description: 'Задача закреплена; перенос недоступен.',
    priority: 'Закреплено',
  },
  table: {
    title: 'Проверка таблицы',
    description: 'Пройти таблицу с клавиатуры на узком экране.',
    priority: 'Обычный',
  },
};

export function KanbanScreen() {
  const [columns, setColumns] = useState(initial);
  const [refuse, setRefuse] = useState(false);
  const reorder = useCollectionReorder({
    collections: columns,
    disabledItems: ['locked'],
    getItemLabel: (item) => tasks[item].title,
    getContainerLabel: (column) => names[column],
    onMove: (next) => {
      if (!refuse) setColumns(next);
    },
  });
  return (
    <div className={common.screen}>
      <header className={common.heading}>
        <div>
          <p className={common.eyebrow}>Рабочее пространство</p>
          <h1>Доска релиза</h1>
          <p>Задачи команды от планирования до готового результата.</p>
        </div>
        <Button
          variant="outlined"
          onClick={() => {
            reorder.cancel();
            setColumns(initial);
          }}
        >
          Восстановить доску
        </Button>
      </header>
      <Card>
        <div className={common.stack}>
          <p {...reorder.instructionsProps} />
          <Checkbox
            checked={refuse}
            onChange={(event) => {
              reorder.cancel();
              setRefuse(event.currentTarget.checked);
            }}
          >
            Отклонять переносы
          </Checkbox>
        </div>
      </Card>
      <div className={styles.board}>
        {columns.map((column) => (
          <section
            key={column.id}
            aria-label={names[column.id]}
            className={reorder.target?.container === column.id ? styles.targetColumn : undefined}
          >
            <Card
              title={names[column.id]}
              extra={<Badge>{column.items.length}</Badge>}
              size="compact"
            >
              <div
                {...reorder.getContainerProps(column.id, {
                  className: styles.dropzone,
                  'aria-label': `Задачи: ${names[column.id]}`,
                })}
              >
                {!column.items.length && <p className={common.muted}>Перетащите задачу сюда</p>}
                {column.items.map((item) => (
                  <div
                    key={item}
                    {...reorder.getItemProps(column.id, item, { className: styles.task })}
                  >
                    <Card size="compact" title={tasks[item].title}>
                      <div className={common.stack}>
                        <Badge appearance="outline">{tasks[item].priority}</Badge>
                        <p>{tasks[item].description}</p>
                        <Button
                          {...reorder.getHandleProps(column.id, item, {
                            'aria-label': `Переместить ${tasks[item].title}`,
                            style: { width: '100%' },
                          })}
                          variant={reorder.activeItem === item ? 'primary' : 'outlined'}
                          size="compact"
                        >
                          Переместить
                        </Button>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
            </Card>
          </section>
        ))}
      </div>
      <p {...reorder.statusProps} />
    </div>
  );
}
