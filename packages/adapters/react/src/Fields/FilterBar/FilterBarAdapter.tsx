import {
  useLayoutEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
  type Ref,
} from 'react';
import type { SelectOption } from '@dreadnought/core';
import { ButtonAdapter } from '../../Controls/Button/ButtonAdapter.tsx';
import { InputAdapter } from '../Input/InputAdapter.tsx';
import { SelectAdapter } from '../Select/SelectAdapter.tsx';
import { useFilterBar, type UseFilterBarOptions } from './useFilterBar.ts';

export interface FilterBarField {
  key: string;
  label: string;
  options: readonly SelectOption[];
  disabled?: boolean;
}

interface SearchProps {
  type: 'search';
  ref: Ref<HTMLInputElement>;
  'aria-label': string;
  placeholder: string;
  disabled: boolean;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
}

interface FilterProps {
  options: readonly SelectOption[];
  'aria-label': string;
  placeholder: string;
  disabled: boolean;
  allowClear: true;
  clearLabel: string;
  value: string | null;
  onValueChange: (value: string | null) => void;
}

interface ActionProps {
  type: 'button';
  disabled: boolean;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  'aria-label': string;
  children: ReactNode;
}

export type FilterBarAdapterProps = UseFilterBarOptions &
  Omit<ComponentPropsWithoutRef<'div'>, 'defaultValue' | 'children'> & {
    searchLabel?: string;
    placeholder?: string;
    filters?: readonly FilterBarField[];
    resetLabel?: string;
    renderSearch?: (props: SearchProps) => ReactNode;
    renderFilter?: (props: FilterProps, field: FilterBarField) => ReactNode;
    renderAction?: (props: ActionProps, action: 'remove' | 'reset') => ReactNode;
  };

export function FilterBarAdapter({
  value,
  defaultValue,
  onValueChange,
  disabled = false,
  searchLabel = 'Поиск',
  placeholder = searchLabel,
  filters = [],
  resetLabel = 'Сбросить',
  renderSearch = (props) => <InputAdapter {...props} />,
  renderFilter = (props) => <SelectAdapter {...props} />,
  renderAction = (props) => <ButtonAdapter {...props} />,
  'aria-label': label = 'Фильтры',
  ...root
}: FilterBarAdapterProps) {
  const bar = useFilterBar({ value, defaultValue, onValueChange, disabled });
  const input = useRef<HTMLInputElement>(null);
  const lastAction = useRef<HTMLButtonElement | null>(null);
  useLayoutEffect(() => {
    const button = lastAction.current;
    if (!button) return;
    const doc = button.ownerDocument;
    if (button.isConnected && !button.disabled && doc.activeElement === button) return;
    lastAction.current = null;
    if (button.isConnected && !button.disabled) return;
    if (doc.activeElement === doc.body || doc.activeElement === button) {
      input.current?.focus({ preventScroll: true });
    }
  });
  const selected = Object.entries(bar.value.filters);
  const fields = new Map(filters.map((field) => [field.key, field]));
  if (fields.size !== filters.length) throw new RangeError('Filter keys must be unique');

  return (
    <div {...root} role="group" aria-label={label} data-ui="filter-bar">
      <div data-slot="controls">
        <div data-slot="search">
          {renderSearch({
            type: 'search',
            ref: input,
            'aria-label': searchLabel,
            placeholder,
            disabled,
            value: bar.value.query,
            onChange: (event) => bar.setQuery(event.currentTarget.value),
          })}
        </div>
        {filters.map((field) => (
          <div key={field.key} data-slot="filter">
            {renderFilter(
              {
                'aria-label': field.label,
                placeholder: field.label,
                options: field.options,
                disabled: disabled || !!field.disabled,
                allowClear: true,
                clearLabel: `Снять фильтр: ${field.label}`,
                value: Object.hasOwn(bar.value.filters, field.key)
                  ? bar.value.filters[field.key]
                  : null,
                onValueChange: (next) => bar.setFilter(field.key, next),
              },
              field,
            )}
          </div>
        ))}
        {renderAction(
          {
            type: 'button',
            'aria-label': resetLabel,
            disabled: disabled || !bar.active,
            children: resetLabel,
            onClick: (event) => {
              lastAction.current = event.currentTarget;
              bar.reset();
            },
          },
          'reset',
        )}
      </div>
      {selected.length > 0 && (
        <div data-slot="active">
          {selected.map(([key, id]) => {
            const field = fields.get(key);
            const option = field?.options.find((item) => item.value === id);
            const caption = `${field?.label ?? key}: ${option?.label ?? id}`;
            return (
              <div key={key}>
                {renderAction(
                  {
                    type: 'button',
                    disabled: disabled || !!field?.disabled,
                    'aria-label': `Снять: ${caption}`,
                    children: `${caption} ×`,
                    onClick: (event) => {
                      lastAction.current = event.currentTarget;
                      bar.setFilter(key, null);
                    },
                  },
                  'remove',
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
