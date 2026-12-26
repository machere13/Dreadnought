import { defineComponent, h, type SlotsType, type VNode } from 'vue';
import type { FormValues, FilterValue, GridQuery, DataRow } from '@dreadnought/vue/unstyled';
import { recordsPresentation as styles } from '@dreadnought/ui';
import { FormAdapter, formProps, formPropsEmits } from '@dreadnought/vue/unstyled';
export const DnForm = defineComponent({
  props: formProps,
  emits: formPropsEmits,
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  setup(p, { emit, slots }) {
    return () =>
      h(
        FormAdapter,
        { ...p, classes: styles, onSubmitted: (v: FormValues) => emit('submitted', v) },
        slots,
      );
  },
});
import { FormFieldAdapter, formFieldProps } from '@dreadnought/vue/unstyled';
export const DnFormField = defineComponent({
  props: formFieldProps,
  setup(p) {
    return () => h(FormFieldAdapter, { ...p, classes: styles });
  },
});
import { FormViewAdapter, formViewProps, formViewPropsEmits } from '@dreadnought/vue/unstyled';
export const DnFormView = defineComponent({
  props: formViewProps,
  emits: formViewPropsEmits,
  setup(p, { emit }) {
    return () =>
      h(FormViewAdapter, {
        ...p,
        classes: styles,
        onSubmitted: (v: FormValues) => emit('submitted', v),
      });
  },
});
import { FilterBarAdapter, filterBarProps, filterBarPropsEmits } from '@dreadnought/vue/unstyled';
export const DnFilterBar = defineComponent({
  props: filterBarProps,
  emits: filterBarPropsEmits,
  setup(p, { emit }) {
    return () =>
      h(FilterBarAdapter, {
        ...p,
        classes: styles,
        'onUpdate:modelValue': (v: FilterValue) => emit('update:modelValue', v),
      });
  },
});
import { TableAdapter, tableProps, tablePropsEmits } from '@dreadnought/vue/unstyled';
export const DnTable = defineComponent({
  props: tableProps,
  emits: tablePropsEmits,
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  setup(p, { emit, slots }) {
    return () =>
      h(
        TableAdapter,
        {
          ...p,
          classes: styles,
          onQueryChange: (v: GridQuery) => emit('queryChange', v),
          onSelectionChange: (v: (string | number)[]) => emit('selectionChange', v),
        },
        slots,
      );
  },
});
import { DataGridAdapter, dataGridProps, dataGridPropsEmits } from '@dreadnought/vue/unstyled';
export const DnDataGrid = defineComponent({
  props: dataGridProps,
  emits: dataGridPropsEmits,
  setup(p, { emit }) {
    return () =>
      h(DataGridAdapter, {
        ...p,
        classes: styles,
        onQueryChange: (v: GridQuery) => emit('queryChange', v),
        onSelectionChange: (v: (string | number)[]) => emit('selectionChange', v),
      });
  },
});
import { CrudViewAdapter, crudViewProps, crudViewPropsEmits } from '@dreadnought/vue/unstyled';
export const DnCrudView = defineComponent({
  props: crudViewProps,
  emits: crudViewPropsEmits,
  setup(p, { emit }) {
    return () =>
      h(CrudViewAdapter, {
        ...p,
        classes: styles,
        onQueryChange: (v: GridQuery) => emit('queryChange', v),
        onSelectionChange: (v: (string | number)[]) => emit('selectionChange', v),
        onRowsChange: (v: DataRow[]) => emit('rowsChange', v),
      });
  },
});
import { TableHeadAdapter } from '@dreadnought/vue/unstyled';
export const DnTableHead = defineComponent({
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  setup(_p, { slots }) {
    return () => h(TableHeadAdapter, {}, slots);
  },
});
import { TableBodyAdapter } from '@dreadnought/vue/unstyled';
export const DnTableBody = defineComponent({
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  setup(_p, { slots }) {
    return () => h(TableBodyAdapter, {}, slots);
  },
});
import { TableRowAdapter } from '@dreadnought/vue/unstyled';
export const DnTableRow = defineComponent({
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  setup(_p, { slots }) {
    return () => h(TableRowAdapter, {}, slots);
  },
});
import { TableHeaderCellAdapter } from '@dreadnought/vue/unstyled';
export const DnTableHeaderCell = defineComponent({
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  setup(_p, { slots }) {
    return () => h(TableHeaderCellAdapter, { class: styles.headerCell }, slots);
  },
});
import { TableCellAdapter } from '@dreadnought/vue/unstyled';
export const DnTableCell = defineComponent({
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  setup(_p, { slots }) {
    return () => h(TableCellAdapter, { class: styles.cell }, slots);
  },
});
