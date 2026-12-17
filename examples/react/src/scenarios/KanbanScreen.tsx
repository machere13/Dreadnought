import { useRef, useState } from 'react';
import { useCollectionReorder } from '@dreadnought/react/logic';
import { Badge, Button, Card, Checkbox, Dropdown, Icon, Modal } from '@dreadnought/ui/react';
import { names, TaskEditor, type Draft, type Task } from './TaskEditor.tsx';
import common from './scenarios.module.css';
import styles from './workspace.module.css';

type Column = { id: string; items: readonly string[] };
const initial: readonly Column[] = [
  { id: 'todo', items: ['plan', 'docs', 'locked'] },
  { id: 'doing', items: ['table'] },
  { id: 'done', items: [] },
];
const defaults: Record<string, Task> = {
  plan: {
    title: 'План релиза',
    description: 'Согласовать состав следующего релиза.',
    priority: 'Высокий',
    assignee: 'Анна',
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
    assignee: 'Марк',
    description: 'Пройти таблицу с клавиатуры на узком экране.',
    priority: 'Обычный',
  },
};

export function KanbanScreen() {
  const [columns, setColumns] = useState(initial);
  const [refuse, setRefuse] = useState(false);
  const [tasks, setTasks] = useState(defaults);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [archive, setArchive] = useState<Record<string, string>>({});
  const pointer = useRef<{ x: number; y: number; dragged: boolean } | null>(null);
  const sequence = useRef(0);

  function place(id: string, destination?: string) {
    setColumns((current) =>
      current.map((column) => {
        if (column.id === destination)
          return column.items.includes(id) ? column : { ...column, items: [...column.items, id] };
        return { ...column, items: column.items.filter((key) => key !== id) };
      }),
    );
  }

  function save() {
    if (!draft) return;
    const { id, column, ...task } = draft;
    const key = id ?? 'task-' + ++sequence.current;
    setTasks((current) => ({ ...current, [key]: { ...task, title: task.title.trim() } }));
    place(key, column);
    setDraft(null);
  }

  function action(item: string, column: string, value: string) {
    const task = tasks[item];
    if (value === 'edit') setDraft({ ...task, id: item, column });
    if (value === 'copy') setDraft({ ...task, title: task.title + ' — копия', column });
    if (value === 'archive') {
      setArchive((current) => ({ ...current, [item]: column }));
      place(item);
    }
    if (value in names && !refuse) place(item, value);
  }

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
        <div className={common.actions}>
          <Modal
            open={draft !== null}
            title={draft?.id ? 'Изменить задачу' : 'Новая задача'}
            onOpenChange={(open) =>
              setDraft(
                open ? { title: '', description: '', column: 'todo', priority: 'Обычный' } : null,
              )
            }
            content={
              draft && (
                <TaskEditor
                  draft={draft}
                  onChange={setDraft}
                  onSave={save}
                  onCancel={() => setDraft(null)}
                  refuse={refuse}
                />
              )
            }
          >
            {(trigger) => <Button {...trigger}>Добавить задачу</Button>}
          </Modal>
          {Object.keys(archive).length > 0 && (
            <Dropdown
              aria-label="Восстановить из архива"
              items={Object.keys(archive).map((value) => ({ value, label: tasks[value].title }))}
              onAction={(id) => {
                place(id, archive[id]);
                const remaining = { ...archive };
                delete remaining[id];
                setArchive(remaining);
              }}
            >
              {(trigger) => (
                <Button {...trigger} variant="secondary">
                  Архив ({Object.keys(archive).length})
                </Button>
              )}
            </Dropdown>
          )}
          <Button
            variant="outlined"
            onClick={() => {
              reorder.cancel();
              setColumns(initial);
              setTasks(defaults);
              setArchive({});
            }}
          >
            Восстановить доску
          </Button>
        </div>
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
                    <Card size="compact">
                      <div className={styles.taskHeading}>
                        <strong>{tasks[item].title}</strong>
                        {item !== 'locked' && (
                          <Dropdown
                            aria-label="Действия с задачей"
                            items={[
                              { value: 'edit', label: 'Изменить' },
                              { value: 'copy', label: 'Создать копию' },
                              ...Object.keys(names)
                                .filter((id) => id !== column.id)
                                .map((value) => ({
                                  value,
                                  label: 'В колонку «' + names[value] + '»',
                                  disabled: refuse,
                                })),
                              { value: 'archive', label: 'В архив' },
                            ]}
                            onAction={(value) => action(item, column.id, value)}
                          >
                            {(trigger) => (
                              <Button
                                {...trigger}
                                className={styles.menu}
                                variant="ghosted"
                                size="compact"
                                icon={<Icon name="ellipsis" />}
                                aria-label={'Действия: ' + tasks[item].title}
                              />
                            )}
                          </Dropdown>
                        )}
                      </div>
                      <p className={styles.description}>{tasks[item].description}</p>
                      <div className={common.actions}>
                        <Badge appearance="outline">{tasks[item].priority}</Badge>
                        {tasks[item].assignee && <small>{tasks[item].assignee}</small>}
                        {tasks[item].due && (
                          <time dateTime={tasks[item].due ?? undefined}>
                            {tasks[item].due?.split('-').reverse().join('.')}
                          </time>
                        )}
                      </div>
                    </Card>
                    <Button
                      {...reorder.getHandleProps(column.id, item, {
                        'aria-label': `Переместить ${tasks[item].title}`,
                        className: styles.handle,
                        onPointerDown: (event) => {
                          pointer.current = { x: event.clientX, y: event.clientY, dragged: false };
                        },
                        onPointerMove: (event) => {
                          const start = pointer.current;
                          if (
                            start &&
                            Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5
                          )
                            start.dragged = true;
                        },
                        onClick: (event) => {
                          if (event.detail && !pointer.current?.dragged)
                            action(item, column.id, 'edit');
                        },
                      })}
                      variant="ghosted"
                    />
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
