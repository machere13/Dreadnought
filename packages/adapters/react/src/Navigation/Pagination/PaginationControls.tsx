import { getPaginationSizes, parsePaginationPage } from '@dreadnought/core';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { InputAdapter } from '../../Fields/Input/InputAdapter.tsx';
import type { InputAdapterProps } from '../../Fields/Input/InputAdapter.tsx';
import { SelectAdapter } from '../../Fields/Select/SelectAdapter.tsx';
import type { SelectAdapterProps } from '../../Fields/Select/SelectAdapter.types.ts';
import type { UsePaginationResult } from './usePagination.ts';

export type PaginationControlSlots = {
  renderSizeChanger?: (props: SelectAdapterProps) => ReactNode;
  renderQuickJumper?: (props: InputAdapterProps) => ReactNode;
};

export type PaginationDisplayOptions = {
  showSizeChanger?: boolean;
  pageSizeOptions?: readonly number[];
  showQuickJumper?: boolean;
  showTotal?: boolean | ((total: number, range: [number, number]) => ReactNode);
};

export function PaginationControls({
  state,
  showSizeChanger,
  pageSizeOptions = [10, 20, 50, 100],
  showQuickJumper,
  slotProps,
}: Omit<PaginationDisplayOptions, 'showTotal'> & {
  state: UsePaginationResult;
  slotProps?: PaginationControlSlots;
}) {
  const [draft, setDraft] = useState('');
  const inputProps: InputAdapterProps = {
    'aria-label': 'Перейти на страницу',
    inputMode: 'numeric',
    value: draft,
    disabled: state.disabled,
    onChange: (event) => setDraft(event.currentTarget.value),
    onKeyDown: (event) => {
      if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
      event.preventDefault();
      const page = parsePaginationPage(draft);
      if (state.disabled || page === undefined) return;
      state.changePage(page);
      setDraft('');
    },
  };
  const sizes = showSizeChanger ? getPaginationSizes(state.pageSize, pageSizeOptions) : [];
  const selectProps: SelectAdapterProps = {
    'aria-label': 'Строк на странице',
    options: sizes.map((size) => ({ value: String(size), label: `${size} / стр.` })),
    value: String(state.pageSize),
    disabled: state.disabled,
    onValueChange: (value) => {
      if (value !== null) state.changePageSize(Number(value));
    },
  };
  return (
    <>
      {showSizeChanger && (
        <div data-slot="size-changer">
          {slotProps?.renderSizeChanger ? (
            slotProps.renderSizeChanger(selectProps)
          ) : (
            <SelectAdapter {...selectProps} />
          )}
        </div>
      )}
      {showQuickJumper && (
        <div data-slot="quick-jumper">
          {slotProps?.renderQuickJumper ? (
            slotProps.renderQuickJumper(inputProps)
          ) : (
            <InputAdapter {...inputProps} />
          )}
        </div>
      )}
    </>
  );
}
