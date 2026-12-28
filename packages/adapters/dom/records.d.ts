export interface RecordClasses {
  readonly [name: string]: string | import('./select.js').SelectSettings['classes'];
  readonly form?: string;
  readonly scroll?: string;
  readonly table?: string;
  readonly selectClasses?: import('./select.js').SelectSettings['classes'];
}
export interface RecordField {
  type?: 'text' | 'checkbox' | 'url' | 'email' | 'tel' | 'textarea' | 'select';
  key: string;
  label: string;
  required?: boolean;
  initial?: string;
  options?: readonly string[];
  when?: { key: string; value: string };
  width?: number;
  sortable?: boolean;
}
export type FormValues = Record<string, string>;
export type DataRow = Record<string, string | number>;
export interface FilterValue {
  query: string;
  filters: Readonly<Record<string, string>>;
}
export interface GridQuery extends FilterValue {
  page: number;
  pageSize: number;
  sortKey: string;
  order: 'ascend' | 'descend' | null;
}
export type GridLoader = (
  query: GridQuery,
  signal: AbortSignal,
) => Promise<{ rows: readonly DataRow[]; total: number }>;
export type RowMutation = (
  operation: 'create' | 'update' | 'delete',
  row: DataRow,
  signal: AbortSignal,
) => Promise<DataRow | void>;
export type FormValidator = (values: FormValues) => FormValues;
export type FormSave = (values: FormValues, signal: AbortSignal) => Promise<void>;
type Controller<T> = {
  update(options: T & { classes: RecordClasses }): void;
  destroy(): void;
};
interface FormOptions {
  form?:
    | {
        values: Readonly<Record<string, string>>;
        errors?: Readonly<Record<string, string>>;
        setValue: (key: string, value: string) => void;
        reset: () => void;
        validate?: (values: Record<string, string>) => Record<string, string>;
        save?: (values: Record<string, string>, signal: AbortSignal) => Promise<void>;
      }
    | undefined;
  validate?: FormValidator | undefined;
  save?: FormSave | undefined;
  submitLabel?: string | undefined;
}
export function mountProjectedForm(
  root: HTMLElement,
  emit: (v: FormValues) => void,
): Controller<FormOptions>;
export function mountFormView(
  root: HTMLElement,
  emit: (v: FormValues) => void,
): Controller<
  FormOptions & {
    title?: string | undefined;
    testIds?: boolean | undefined;
    resetOnChange?: Record<string, readonly string[]> | undefined;
    submitAction?:
      ((values: Record<string, string | boolean>, signal: AbortSignal) => unknown) | undefined;
    renderResult?: ((result: unknown) => string | number) | undefined;
    fields: readonly RecordField[];
  }
>;
export function mountFormField(root: HTMLElement): Controller<{ field: RecordField }>;
export function mountFilterBar(
  root: HTMLElement,
  emit: (v: FilterValue) => void,
): Controller<{
  disabled?: boolean | undefined;
  defaultValue?: FilterValue | undefined;
  placeholder?: string | undefined;
  searchLabel?: string | undefined;
  resetLabel?: string | undefined;
  renderSearch?: ((field: HTMLInputElement) => Node) | undefined;
  renderFilter?:
    | ((
        field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
        filter: RecordField,
      ) => Node)
    | undefined;
  renderAction?: ((button: HTMLButtonElement) => Node) | undefined;
  filters?: readonly RecordField[] | undefined;
  value?: FilterValue | undefined;
}>;
export type RecordKey = string | number;
export interface RowSelection {
  type?: 'checkbox' | 'radio';
  selectedRowKeys?: readonly RecordKey[];
  defaultSelectedRowKeys?: readonly RecordKey[];
  getCheckboxProps?: (row: DataRow) => { disabled?: boolean };
  onChange?: (keys: RecordKey[], rows: DataRow[]) => void;
}
export interface ExpandableRows {
  expandedRowRender: (row: DataRow, index: number) => string | number;
  expandedRowKeys?: readonly RecordKey[];
  defaultExpandedRowKeys?: readonly RecordKey[];
  rowExpandable?: (row: DataRow) => boolean;
  onExpand?: (expanded: boolean, row: DataRow) => void;
  onExpandedRowsChange?: (keys: RecordKey[]) => void;
  columnTitle?: string;
}
export interface RecordPagination {
  current?: number;
  defaultCurrent?: number;
  pageSize?: number;
  defaultPageSize?: number;
  total?: number;
  onChange?: (page: number, size: number) => void;
}
interface RowAttributes {
  className?: string;
  title?: string;
  tabIndex?: number;
  style?: Partial<CSSStyleDeclaration>;
  onClick?: (e: MouseEvent) => void;
  onDoubleClick?: (e: MouseEvent) => void;
  onKeyDown?: (e: KeyboardEvent) => void;
  [key: `data-${string}`]: string | number;
  [key: `aria-${string}`]: string | boolean;
}
export type RowProps = (row: DataRow, index: number) => RowAttributes;
export type HeaderRowProps = (columns: readonly RecordField[], index: number) => RowAttributes;
type Sorter = { columnKey?: string; order: GridQuery['order'] };
export type TableChange = (
  pagination: { current: number; pageSize: number },
  filters: Record<string, string[]>,
  sorter: Sorter,
  extra: {
    action: 'filter' | 'sort' | 'paginate';
    currentDataSource: readonly DataRow[];
    sorters: Sorter[];
  },
) => void;
export type SaveRecord = (
  draft: FormValues,
  record: DataRow | undefined,
  signal: AbortSignal,
) => DataRow | Promise<DataRow>;
export type DeleteRecord = (record: DataRow, signal: AbortSignal) => void | Promise<void>;
export type LoadRecords = (signal: AbortSignal) => Promise<readonly DataRow[]>;
export interface TableOptions {
  slotProps?: Partial<Record<string, { className?: string; title?: string }>> | undefined;
  dataSource?: readonly DataRow[] | undefined;
  scroll?: { x?: number | string; y?: number | string } | undefined;
  sticky?: (boolean | { offsetHeader?: number }) | undefined;
  processing?: ('local' | 'manual') | undefined;
  pagination?: (false | RecordPagination) | undefined;
  rowProps?: RowProps | undefined;
  headerRowProps?: HeaderRowProps | undefined;
  tableChange?: TableChange | undefined;
  defaultRows?: readonly DataRow[] | undefined;
  getLabel?: ((row: DataRow) => string) | undefined;
  saveRecord?: SaveRecord | undefined;
  deleteRecord?: DeleteRecord | undefined;
  load?: (GridLoader | LoadRecords) | undefined;
  rowSelection?: RowSelection | undefined;
  expandable?: ExpandableRows | undefined;
  size?: 'default' | 'middle' | 'small' | undefined;
  bordered?: boolean | undefined;
  rowHoverable?: boolean | undefined;
  loading?: boolean | undefined;
  locale?: { emptyText?: string } | undefined;
  summary?: ((rows: readonly DataRow[]) => string | number) | undefined;
}
export function mountRecords(
  root: HTMLElement,
  events: {
    queryChange: (v: GridQuery) => void;
    selectionChange: (v: (string | number)[]) => void;
    rowsChange?: (rows: DataRow[]) => void;
  },
  mode: 'Table' | 'DataGrid' | 'CrudView',
): Controller<
  TableOptions & {
    renderFilters?: ((panel: HTMLElement) => Node) | undefined;
    renderTable?: ((table: HTMLTableElement) => Node) | undefined;
    actions?:
      | (
          | ((context: { refresh: () => void; selectedKeys: readonly RecordKey[] }) => Node)
          | ((context: {
              refresh: () => void;
              selectedKeys: readonly RecordKey[];
              create: () => void;
            }) => Node)
        )
      | undefined;
    filterBar?:
      | {
          placeholder?: string;
          searchLabel?: string;
          resetLabel?: string;
          disabled?: boolean;
          filters?: readonly RecordField[];
        }
      | undefined;
    grid?:
      | {
          filters?: readonly RecordField[];
          searchBy?: readonly string[];
          pagination?: false | RecordPagination;
          scroll?: { x?: number | string; y?: number | string };
        }
      | undefined;
    controls?:
      | {
          Button?: (button: HTMLButtonElement) => void;
          RowButton?: (button: HTMLButtonElement) => void;
          DeleteAction?: (button: HTMLButtonElement) => void;
          CancelButton?: (button: HTMLButtonElement) => void;
        }
      | undefined;
    renderFields?: ((form: HTMLElement) => Node) | undefined;
    renderGrid?: ((table: HTMLTableElement) => Node) | undefined;
    renderDialog?: ((dialog: HTMLDialogElement, close: () => void) => void) | undefined;
    label: string;
    rows?: readonly DataRow[] | undefined;
    columns?: readonly RecordField[] | undefined;
    fields?: readonly RecordField[] | undefined;
    title?: string | undefined;
    headingLevel?: 2 | 3 | undefined;
    searchBy?: readonly string[] | ((row: DataRow) => string) | undefined;
    pageSize: number;
    selectable: boolean;
    rowKey?: string | ((row: DataRow) => RecordKey) | undefined;
    filters?: readonly RecordField[] | undefined;

    save?: RowMutation | undefined;
  }
>;
