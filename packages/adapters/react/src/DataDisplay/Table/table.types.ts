import type { ComponentPropsWithRef, ComponentType, ReactNode } from 'react';
import type { TableSortOrder } from '@dreadnought/core';
import type { TooltipAdapterProps } from '../../Overlays/Tooltip/TooltipAdapter.tsx';
import type { LoaderAdapterProps } from '../../Feedback/Loader/LoaderAdapter.tsx';
import type {
  PaginationAdapterProps,
  PaginationDisplayOptions,
} from '../../Navigation/Pagination/PaginationAdapter.tsx';

import type { CheckboxAdapterProps } from '../../Fields/Checkbox/CheckboxAdapter.tsx';
import type { RadioAdapterProps } from '../../Fields/Radio/RadioAdapter.tsx';

export type TableRowKey = string | number;
export type TableFilterValue = string | number;
export type TableFilterOption = { text: string; value: TableFilterValue };
export type TableFilterDropdownProps = {
  selectedKeys: readonly TableFilterValue[];
  setSelectedKeys: (keys: readonly TableFilterValue[]) => void;
  confirm: (options?: { closeDropdown?: boolean }) => void;
  clearFilters: (options?: { confirm?: boolean; closeDropdown?: boolean }) => void;
  close: () => void;
};
export type TableFilterSlots = {
  checkbox?: ComponentType<CheckboxAdapterProps>;
  radio?: ComponentType<RadioAdapterProps>;
  renderSearch?: (
    props: Omit<ComponentPropsWithRef<'input'>, 'type'> & { type: 'search' },
  ) => ReactNode;
  renderButton?: (
    props: ComponentPropsWithRef<'button'> & { 'data-action'?: 'apply' | 'reset' },
  ) => ReactNode;
  icon?: ReactNode;
};

export type TableColumn<RecordType extends object> = {
  key: string;
  title: ReactNode;
  children?: readonly TableColumn<RecordType>[];
  hidden?: boolean;
  align?: 'left' | 'center' | 'right';
  ellipsis?: boolean;
  dataIndex?: keyof RecordType | readonly (string | number)[];
  render?: (value: unknown, record: RecordType, index: number) => ReactNode;
  onCell?: (
    record: RecordType,
    index: number,
  ) => Omit<ComponentPropsWithRef<'td'>, 'children' | 'dangerouslySetInnerHTML'>;
  onHeaderCell?: (
    column: TableColumn<RecordType>,
    index: number,
  ) => Omit<ComponentPropsWithRef<'th'>, 'children' | 'dangerouslySetInnerHTML'>;
  width?: number;
  fixed?: 'left' | 'right';
  sorter?:
    | true
    | ((a: RecordType, b: RecordType) => number)
    | { compare?: (a: RecordType, b: RecordType) => number; multiple: number };
  sortOrder?: TableSortOrder;
  defaultSortOrder?: Exclude<TableSortOrder, null>;
  sortLabel?: string;
  filters?: readonly TableFilterOption[];
  filterSearch?: boolean | ((input: string, option: TableFilterOption) => boolean);
  filterDropdown?: (props: TableFilterDropdownProps) => ReactNode;
  onFilter?: (value: TableFilterValue, record: RecordType) => boolean;
  filteredValue?: readonly TableFilterValue[] | null;
  defaultFilteredValue?: readonly TableFilterValue[];
  filterMultiple?: boolean;
};

export type TablePagination = PaginationDisplayOptions & {
  total?: number;
  current?: number;
  defaultCurrent?: number;
  pageSize?: number;
  defaultPageSize?: number;
  onChange?: (page: number, pageSize: number) => void;
};

export type TableRowSelection<RecordType extends object> = {
  type?: 'checkbox' | 'radio';
  selectedRowKeys?: readonly TableRowKey[];
  defaultSelectedRowKeys?: readonly TableRowKey[];
  onChange?: (keys: TableRowKey[], rows: RecordType[]) => void;
  getCheckboxProps?: (record: RecordType) => { disabled?: boolean };
};

export type TableChangeFilters = Record<string, readonly TableFilterValue[]>;
export type TableChangeSorter = { columnKey?: string; order: TableSortOrder };

export type TableExpandable<RecordType extends object> = {
  expandedRowRender: (record: RecordType, index: number) => ReactNode;
  expandedRowKeys?: readonly TableRowKey[];
  defaultExpandedRowKeys?: readonly TableRowKey[];
  rowExpandable?: (record: RecordType) => boolean;
  onExpand?: (expanded: boolean, record: RecordType) => void;
  onExpandedRowsChange?: (keys: TableRowKey[]) => void;
  expandIcon?: (expanded: boolean, record: RecordType) => ReactNode;
  columnTitle?: ReactNode;
};

export type TableDataAdapterProps<RecordType extends object> = Omit<
  ComponentPropsWithRef<'table'>,
  'children' | 'onChange' | 'summary'
> & {
  columns: readonly TableColumn<RecordType>[];
  dataSource: readonly RecordType[];
  processing?: 'local' | 'manual';
  loading?: boolean;
  rowKey?: keyof RecordType | ((record: RecordType) => TableRowKey);
  pagination?: false | TablePagination;
  rowSelection?: TableRowSelection<RecordType>;
  expandable?: TableExpandable<RecordType>;
  summary?: (rows: readonly RecordType[]) => ReactNode;
  onRow?: (
    record: RecordType,
    index: number,
  ) => Omit<ComponentPropsWithRef<'tr'>, 'children' | 'dangerouslySetInnerHTML'>;
  onHeaderRow?: (
    columns: readonly TableColumn<RecordType>[],
    index: number,
  ) => Omit<ComponentPropsWithRef<'tr'>, 'children' | 'dangerouslySetInnerHTML'>;
  sticky?: boolean | { offsetHeader?: number };
  scroll?: { x?: number | string; y?: number | string };
  locale?: { emptyText?: ReactNode };
  slotProps?: {
    selectionCheckbox?: ComponentType<CheckboxAdapterProps>;
    selectionRadio?: ComponentType<RadioAdapterProps>;
    tooltip?: Omit<TooltipAdapterProps, 'children' | 'content'>;
    loader?: Omit<LoaderAdapterProps, 'children' | 'loading'>;
    filter?: TableFilterSlots;
    renderPagination?: (props: PaginationAdapterProps) => ReactNode;
  };
  onChange?: (
    pagination: { current: number; pageSize: number },
    filters: TableChangeFilters,
    sorter: TableChangeSorter,
    extra: {
      action: 'sort' | 'filter' | 'paginate';
      currentDataSource: readonly RecordType[];
      sorters: readonly TableChangeSorter[];
    },
  ) => void;
};
