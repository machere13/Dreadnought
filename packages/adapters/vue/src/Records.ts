import { defineComponent, h, type PropType, type SlotsType, type VNode } from 'vue';
import { useField } from './fieldHost.ts';
import {
  mountRecords,
  mountFormView,
  mountProjectedForm,
  mountFormField,
  mountFilterBar,
} from '@dreadnought/dom';
import type {
  FormValues,
  RecordField,
  FilterValue,
  GridQuery,
  DataRow,
  RowMutation,
  GridLoader,
  RecordPagination,
  RowProps,
  HeaderRowProps,
  TableChange,
  SaveRecord,
  DeleteRecord,
  LoadRecords,
  RowSelection,
  ExpandableRows,
  RecordKey,
  FormValidator,
  FormSave,
} from '@dreadnought/dom';
export type {
  FormValues,
  RecordField,
  FilterValue,
  GridQuery,
  DataRow,
  RowMutation,
  GridLoader,
  RecordPagination,
  RowProps,
  HeaderRowProps,
  TableChange,
  SaveRecord,
  DeleteRecord,
  LoadRecords,
  RowSelection,
  ExpandableRows,
  RecordKey,
  FormValidator,
  FormSave,
} from '@dreadnought/dom';
type Classes = import('@dreadnought/dom').RecordClasses;
export const formProps = {
  form: Object as PropType<{
    values: Readonly<Record<string, string>>;
    errors?: Readonly<Record<string, string>>;
    setValue: (key: string, value: string) => void;
    reset: () => void;
    validate?: (values: Record<string, string>) => Record<string, string>;
    save?: (values: Record<string, string>, signal: AbortSignal) => Promise<void>;
  }>,
  submitLabel: String,
  validate: Function as PropType<FormValidator>,
  save: Function as PropType<FormSave>,
} as const;
export const formPropsEmits = { submitted: (_v: FormValues) => true };
export const FormAdapter = defineComponent({
  props: { ...formProps, classes: Object as PropType<Classes> },
  emits: formPropsEmits,
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  setup(p, { emit, slots }) {
    return useField(
      (root) => mountProjectedForm(root, (v) => emit('submitted', v)),
      () => ({ ...p, classes: p.classes ?? {} }),
      (host) => h('form', { ref: host }, [h('div', { class: p.classes?.form }, slots.default?.())]),
    );
  },
});
export const formFieldProps = {
  field: { type: Object as PropType<RecordField>, required: true },
} as const;
export const FormFieldAdapter = defineComponent({
  props: { ...formFieldProps, classes: Object as PropType<Classes> },
  setup(p) {
    return useField(
      (root) => mountFormField(root),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const formViewProps = {
  title: String,
  testIds: Boolean,
  resetOnChange: Object as PropType<Record<string, readonly string[]>>,
  submitAction: Function as PropType<
    (values: Record<string, string | boolean>, signal: AbortSignal) => unknown
  >,
  renderResult: Function as PropType<(result: unknown) => string | number>,
  submitLabel: String,
  validate: Function as PropType<FormValidator>,
  save: Function as PropType<FormSave>,
  fields: { type: Array as PropType<readonly RecordField[]>, required: true },
} as const;
export const formViewPropsEmits = { submitted: (_v: FormValues) => true };
export const FormViewAdapter = defineComponent({
  props: { ...formViewProps, classes: Object as PropType<Classes> },
  emits: formViewPropsEmits,
  setup(p, { emit }) {
    return useField(
      (root) => mountFormView(root, (v) => emit('submitted', v)),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const filterBarProps = {
  renderAction: Function as PropType<(button: HTMLButtonElement) => Node>,
  renderFilter: Function as PropType<
    (field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement, filter: RecordField) => Node
  >,
  renderSearch: Function as PropType<(field: HTMLInputElement) => Node>,
  disabled: Boolean,
  defaultValue: Object as PropType<FilterValue>,
  placeholder: String,
  searchLabel: String,
  resetLabel: String,
  filters: Array as PropType<readonly RecordField[]>,
  modelValue: Object as PropType<FilterValue>,
} as const;
export const filterBarPropsEmits = { 'update:modelValue': (_v: FilterValue) => true };
export const FilterBarAdapter = defineComponent({
  props: { ...filterBarProps, classes: Object as PropType<Classes> },
  emits: filterBarPropsEmits,
  setup(p, { emit }) {
    return useField(
      (root) => mountFilterBar(root, (v) => emit('update:modelValue', v)),
      () => ({ ...p, classes: p.classes ?? {}, value: p.modelValue }),
    );
  },
});
const viewProps = {
  slotProps: Object as PropType<Partial<Record<string, { className?: string; title?: string }>>>,
  dataSource: Array as PropType<readonly DataRow[]>,
  scroll: Object as PropType<{ x?: number | string; y?: number | string }>,
  sticky: {
    type: [Boolean, Object] as PropType<boolean | { offsetHeader?: number }>,
    default: undefined,
  },
  processing: String as PropType<'local' | 'manual'>,
  pagination: { type: [Boolean, Object] as PropType<false | RecordPagination>, default: undefined },
  rowProps: Function as PropType<RowProps>,
  headerRowProps: Function as PropType<HeaderRowProps>,
  tableChange: Function as PropType<TableChange>,
  rowSelection: Object as PropType<RowSelection>,
  expandable: Object as PropType<ExpandableRows>,
  size: String as PropType<'default' | 'middle' | 'small'>,
  bordered: Boolean,
  rowHoverable: { type: Boolean, default: true },
  loading: Boolean,
  locale: Object as PropType<{ emptyText?: string }>,
  summary: Function as PropType<(rows: readonly DataRow[]) => string | number>,
  rowKey: [String, Function] as PropType<string | ((row: DataRow) => RecordKey)>,
} as const;
export const tableProps = {
  label: { type: String, required: true },
  columns: Array as PropType<readonly RecordField[]>,
  rows: Array as PropType<readonly DataRow[]>,
  selectable: Boolean,
  pageSize: { type: Number, default: 10 },
  ...viewProps,
} as const;
export const tablePropsEmits = {
  queryChange: (_v: GridQuery) => true,
  selectionChange: (_v: (string | number)[]) => true,
};
export const TableAdapter = defineComponent({
  props: { ...tableProps, classes: Object as PropType<Classes> },
  emits: tablePropsEmits,
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  setup(p, { emit, slots }) {
    if (!p.columns)
      return () =>
        h('div', { class: p.classes?.scroll }, [
          h('table', { class: p.classes?.table, 'aria-label': p.label }, slots.default?.()),
        ]);
    return useField(
      (root) =>
        mountRecords(
          root,
          {
            queryChange: (v) => emit('queryChange', v),
            selectionChange: (v) => emit('selectionChange', v),
          },
          'Table',
        ),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const dataGridProps = {
  filterBar: Object as PropType<{
    placeholder?: string;
    searchLabel?: string;
    resetLabel?: string;
    disabled?: boolean;
    filters?: readonly RecordField[];
  }>,
  actions: Function as PropType<
    (context: { refresh: () => void; selectedKeys: readonly RecordKey[] }) => Node
  >,
  renderTable: Function as PropType<(table: HTMLTableElement) => Node>,
  renderFilters: Function as PropType<(panel: HTMLElement) => Node>,
  searchBy: [Array, Function] as PropType<readonly string[] | ((row: DataRow) => string)>,
  label: { type: String, required: true },
  columns: { type: Array as PropType<readonly RecordField[]>, required: true },
  rows: Array as PropType<readonly DataRow[]>,
  selectable: Boolean,
  pageSize: { type: Number, default: 10 },
  ...viewProps,
  filters: Array as PropType<readonly RecordField[]>,
  load: Function as PropType<GridLoader>,
} as const;
export const dataGridPropsEmits = {
  queryChange: (_v: GridQuery) => true,
  selectionChange: (_v: (string | number)[]) => true,
};
export const DataGridAdapter = defineComponent({
  props: { ...dataGridProps, classes: Object as PropType<Classes> },
  emits: dataGridPropsEmits,
  setup(p, { emit }) {
    return useField(
      (root) =>
        mountRecords(
          root,
          {
            queryChange: (v) => emit('queryChange', v),
            selectionChange: (v) => emit('selectionChange', v),
          },
          'DataGrid',
        ),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const crudViewProps = {
  renderDialog: Function as PropType<(dialog: HTMLDialogElement, close: () => void) => void>,
  renderGrid: Function as PropType<(table: HTMLTableElement) => Node>,
  renderFields: Function as PropType<(form: HTMLElement) => Node>,
  controls: Object as PropType<{
    Button?: (button: HTMLButtonElement) => void;
    RowButton?: (button: HTMLButtonElement) => void;
    DeleteAction?: (button: HTMLButtonElement) => void;
    CancelButton?: (button: HTMLButtonElement) => void;
  }>,
  grid: Object as PropType<{
    filterBar?: {
      placeholder?: string;
      searchLabel?: string;
      resetLabel?: string;
      disabled?: boolean;
    };
    filters?: readonly RecordField[];
    searchBy?: readonly string[];
    pagination?: false | RecordPagination;
    scroll?: { x?: number | string; y?: number | string };
  }>,
  actions: Function as PropType<
    (context: {
      refresh: () => void;
      selectedKeys: readonly RecordKey[];
      create: () => void;
    }) => Node
  >,
  fields: Array as PropType<readonly RecordField[]>,
  title: String,
  headingLevel: Number as PropType<2 | 3>,
  defaultRows: Array as PropType<readonly DataRow[]>,
  getLabel: Function as PropType<(row: DataRow) => string>,
  saveRecord: Function as PropType<SaveRecord>,
  deleteRecord: Function as PropType<DeleteRecord>,
  load: Function as PropType<LoadRecords>,
  label: { type: String, required: true },
  columns: { type: Array as PropType<readonly RecordField[]>, required: true },
  rows: Array as PropType<readonly DataRow[]>,
  selectable: Boolean,
  pageSize: { type: Number, default: 10 },
  ...viewProps,
  rowKey: String,
  filters: Array as PropType<readonly RecordField[]>,
  save: Function as PropType<RowMutation>,
} as const;
export const crudViewPropsEmits = {
  queryChange: (_v: GridQuery) => true,
  selectionChange: (_v: (string | number)[]) => true,
  rowsChange: (_v: DataRow[]) => true,
};
export const CrudViewAdapter = defineComponent({
  props: { ...crudViewProps, classes: Object as PropType<Classes> },
  emits: crudViewPropsEmits,
  setup(p, { emit }) {
    return useField(
      (root) =>
        mountRecords(
          root,
          {
            queryChange: (v) => emit('queryChange', v),
            selectionChange: (v) => emit('selectionChange', v),
            rowsChange: (v) => emit('rowsChange', v),
          },
          'CrudView',
        ),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const TableHeadAdapter = defineComponent({
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  setup(_p, { slots }) {
    return () => h('thead', slots.default?.());
  },
});
export const TableBodyAdapter = defineComponent({
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  setup(_p, { slots }) {
    return () => h('tbody', slots.default?.());
  },
});
export const TableRowAdapter = defineComponent({
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  setup(_p, { slots }) {
    return () => h('tr', slots.default?.());
  },
});
export const TableHeaderCellAdapter = defineComponent({
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  setup(_p, { slots }) {
    return () => h('th', slots.default?.());
  },
});
export const TableCellAdapter = defineComponent({
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  setup(_p, { slots }) {
    return () => h('td', slots.default?.());
  },
});
