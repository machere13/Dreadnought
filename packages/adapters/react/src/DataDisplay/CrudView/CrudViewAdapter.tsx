import { useLayoutEffect, useRef, type ReactNode, type ComponentType } from 'react';
import { ButtonAdapter } from '../../Controls/Button/ButtonAdapter.tsx';
import { FormAdapter, FormFieldAdapter } from '../../Fields/Form/index.ts';
import { InputAdapter, type InputAdapterProps } from '../../Fields/Input/InputAdapter.tsx';
import { ModalAdapter } from '../../Overlays/Modal/ModalAdapter.tsx';
import { DataGridAdapter, type DataGridAdapterProps } from '../DataGrid/DataGridAdapter.tsx';
import type { TableColumn } from '../Table/index.ts';
import { useCrudView, type UseCrudViewOptions } from './useCrudView.ts';

type CrudModel<T extends object> = ReturnType<typeof useCrudView<T>>;
type GridOptions<T extends object> = Omit<
  DataGridAdapterProps<T>,
  'dataSource' | 'columns' | 'rowKey' | 'processing' | 'actions' | 'searchBy'
> & { searchBy?: DataGridAdapterProps<T>['searchBy'] };
export type CrudViewAdapterProps<T extends object> = UseCrudViewOptions<T> & {
  title: string;
  headingLevel?: 2 | 3;
  grid?: GridOptions<T>;
  columns?: readonly TableColumn<T>[];
  getLabel?: (row: T) => string;
  actions?: (model: CrudModel<T>) => ReactNode;
  renderFields?: (model: CrudModel<T>) => ReactNode;
  renderGrid?: (props: DataGridAdapterProps<T>) => ReactNode;
  renderDialog?: (props: { title: string; content: ReactNode; onClose: () => void }) => ReactNode;
  controls?: {
    Button?: typeof ButtonAdapter;
    RowButton?: typeof ButtonAdapter;
    DeleteAction?: ComponentType<{ label: string; onDelete: () => void }>;
    CancelButton?: typeof ButtonAdapter;
    Field?: typeof FormFieldAdapter;
    Input?: ComponentType<InputAdapterProps>;
    Form?: typeof FormAdapter;
  };
};

export function CrudViewAdapter<T extends object>(props: CrudViewAdapterProps<T>) {
  const Heading = props.headingLevel === 3 ? 'h3' : 'h2';
  const { fields, title, rowKey, grid, columns, renderDialog, renderGrid, actions, renderFields } =
    props;
  const {
    Button = ButtonAdapter,
    RowButton = Button,
    DeleteAction,
    CancelButton = Button,
    Field = FormFieldAdapter,
    Input = InputAdapter,
    Form = FormAdapter,
  } = props.controls ?? {};
  const model = useCrudView(props);
  const { operation, saving, rows, loading, loadError } = model;
  const add = useRef<HTMLButtonElement>(null);
  const previous = useRef(operation);
  useLayoutEffect(() => {
    if (previous.current && !operation) {
      const doc = add.current?.ownerDocument;
      if (doc && doc.activeElement === doc.body) add.current?.focus();
    }
    previous.current = operation;
  }, [operation]);
  const getLabel =
    props.getLabel ?? ((row: T) => String(fields[0] ? row[fields[0].key] : rowKey(row)));
  const generated = fields.map<TableColumn<T>>(({ key, label, defaultSortOrder }) => ({
    defaultSortOrder,
    key,
    title: label,
    dataIndex: key,
    sorter: (a, b) =>
      String(a[key] ?? '').localeCompare(String(b[key] ?? ''), undefined, { numeric: true }),
  }));
  const commands: TableColumn<T> = {
    key: '__actions',
    title: 'Действия',
    render: (_, record) => (
      <div data-slot="commands">
        <RowButton
          type="button"
          aria-label={'Изменить ' + getLabel(record)}
          onClick={() => model.edit(record)}
        >
          Изменить
        </RowButton>
        {DeleteAction ? (
          <DeleteAction label={getLabel(record)} onDelete={() => model.remove(record)} />
        ) : (
          <RowButton
            type="button"
            aria-label={'Удалить ' + getLabel(record)}
            onClick={() => model.remove(record)}
          >
            Удалить
          </RowButton>
        )}
      </div>
    ),
  };
  const filters = [...(grid?.filters ?? [])];
  for (const { key, label, filter } of fields) {
    if (!filter || filters.some((item) => item.key === key)) continue;
    const values = new Set(rows.map((row) => String(row[key] ?? '')).filter(Boolean));
    const options = Array.from(values, (value) => ({ value, label: value }));
    filters.push({ key, label, options });
  }
  const table: DataGridAdapterProps<T> = {
    'aria-label': title,
    searchBy: fields.map((field) => field.key),
    scroll: { x: 640 },
    locale: { emptyText: 'Нет записей' },
    ...grid,
    filters,
    rowKey,
    dataSource: rows,
    columns: [...(columns ?? generated), commands],
    actions: (
      <>
        <Button type="button" ref={add} onClick={model.create}>
          Добавить
        </Button>
        {actions?.(model)}
      </>
    ),
  };
  const deleting = operation?.kind === 'delete';
  const caption = deleting
    ? 'Удалить запись?'
    : operation?.kind === 'edit'
      ? 'Изменить запись'
      : 'Новая запись';
  const content = operation && (
    <Form
      onSubmit={(event) => {
        event.preventDefault();
        void model.confirm();
      }}
      aria-busy={saving}
    >
      {deleting ? (
        <p>{getLabel(operation.record)}</p>
      ) : renderFields ? (
        renderFields(model)
      ) : (
        fields.map((field) => (
          <Field key={field.key} label={field.label} required={field.required}>
            {(control) => (
              <Input
                {...control}
                name={field.key}
                type={field.type}
                required={field.required}
                readOnly={saving}
                value={model.draft[field.key] ?? ''}
                onChange={(event) => model.change(field.key, event.target.value)}
              />
            )}
          </Field>
        ))
      )}
      {model.error && <div role="alert">{model.error}</div>}
      <div data-slot="commands">
        <CancelButton type="button" onClick={model.cancel}>
          Отмена
        </CancelButton>
        <Button type="submit" disabled={saving}>
          {deleting ? 'Удалить' : 'Сохранить'}
        </Button>
      </div>
    </Form>
  );
  return (
    <section data-ui="crud-view" aria-label={title}>
      <Heading>{title}</Heading>
      {loading ? (
        <div role="status">Загрузка…</div>
      ) : loadError ? (
        <div role="alert">
          {loadError}{' '}
          <Button type="button" onClick={model.reload}>
            Повторить
          </Button>
        </div>
      ) : renderGrid ? (
        renderGrid(table)
      ) : (
        <DataGridAdapter {...table} />
      )}
      {operation &&
        (renderDialog ? (
          renderDialog({ title: caption, content, onClose: model.cancel })
        ) : (
          <ModalAdapter
            open
            aria-label={caption}
            onOpenChange={(open) => {
              if (!open) model.cancel();
            }}
            content={
              <>
                <h3>{caption}</h3>
                {content}
              </>
            }
          >
            {() => null}
          </ModalAdapter>
        ))}
    </section>
  );
}
