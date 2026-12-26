export interface RecordField {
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
  update(options: T & { classes: Readonly<Record<string, string>> }): void;
  destroy(): void;
};
interface FormOptions {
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
): Controller<FormOptions & { fields: readonly RecordField[] }>;
export function mountFormField(root: HTMLElement): Controller<{ field: RecordField }>;
export function mountFilterBar(
  root: HTMLElement,
  emit: (v: FilterValue) => void,
): Controller<{ filters?: readonly RecordField[] | undefined; value?: FilterValue | undefined }>;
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
export interface TableOptions {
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
    label: string;
    rows?: readonly DataRow[] | undefined;
    columns?: readonly RecordField[] | undefined;
    pageSize: number;
    selectable: boolean;
    rowKey?: string | ((row: DataRow) => RecordKey) | undefined;
    filters?: readonly RecordField[] | undefined;
    load?: GridLoader | undefined;
    save?: RowMutation | undefined;
  }
>;
