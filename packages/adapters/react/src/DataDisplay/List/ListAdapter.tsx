import { useId } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { getListState } from '@dreadnought/core';
import type { ListStateOptions } from '@dreadnought/core';

export type ListAdapterProps<Item> = ListStateOptions<Item> &
  Omit<
    ComponentPropsWithRef<'div'>,
    'children' | 'role' | 'aria-busy' | 'dangerouslySetInnerHTML'
  > & {
    renderItem: (item: Item, index: number) => ReactNode;
    renderDescription?: (item: Item, index: number) => ReactNode;
    renderActions?: (item: Item, index: number) => ReactNode;
    emptyContent?: ReactNode;
    loadingContent?: ReactNode;
  };

export function ListAdapter<Item>({
  items,
  getKey,
  getGroup,
  loading,
  renderItem,
  renderDescription,
  renderActions,
  loadingContent = 'Загрузка…',
  emptyContent = 'Нет элементов',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rootProps
}: ListAdapterProps<Item>) {
  const id = useId();
  const state = getListState({ items, getKey, getGroup, loading });
  const grouped = state.groups.size > 1 || !state.groups.has(undefined);
  return (
    <div
      {...rootProps}
      role={grouped && (label || labelledBy) ? 'group' : undefined}
      aria-label={grouped ? label : undefined}
      aria-labelledby={grouped ? labelledBy : undefined}
      data-ui="list"
    >
      {state.loading && (
        <div role="status" data-slot="status">
          {loadingContent}
        </div>
      )}
      {state.empty && (
        <div role="status" data-slot="status">
          {emptyContent}
        </div>
      )}
      {[...state.groups].map(([group, rows], groupIndex) => {
        const headingId = id + '-group-' + groupIndex;
        return (
          <div data-slot="group" key={group === undefined ? 'ungrouped' : 'group:' + group}>
            {group && (
              <div id={headingId} data-slot="group-label">
                {group}
              </div>
            )}
            <ul
              role="list"
              aria-label={group ? undefined : label}
              aria-labelledby={group ? headingId : labelledBy}
              aria-busy={state.loading || undefined}
              data-slot="items"
            >
              {rows.map(({ item, key, index }) => {
                const description = renderDescription?.(item, index);
                const actions = renderActions?.(item, index);
                return (
                  <li key={key} data-slot="item">
                    <div data-slot="content">
                      <div data-slot="label">{renderItem(item, index)}</div>
                      {description != null && description !== false && (
                        <div data-slot="description">{description}</div>
                      )}
                    </div>
                    {actions != null && actions !== false && (
                      <div data-slot="actions">{actions}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
