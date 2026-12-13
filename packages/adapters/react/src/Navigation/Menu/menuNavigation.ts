import type { KeyboardEvent, RefObject } from 'react';
import type { MenuItem, MenuAdapterProps } from './menu.types.ts';
import {
  getNavigationDirection,
  getCollectionNavigation,
  getTreeKeyAction,
  getTypeaheadValue,
  getVisibleMenuRows,
} from '@dreadnought/core';
const getKind = (item: MenuItem) => item.type ?? (item.children ? 'submenu' : 'item');
const projection = {
  getKey: (item: MenuItem) => item.value,
  getChildren: (item: MenuItem) => item.children,
  getKind,
  getDisabled: (item: MenuItem) => Boolean(item.disabled),
};

export function menuRows(items: MenuAdapterProps['items'], expandedKeys: readonly string[]) {
  return getVisibleMenuRows(items, { ...projection, expandedKeys });
}
export function menuNavigation(rows: ReturnType<typeof menuRows>) {
  const indexedRows = new Map(rows.map((row, index) => [row.key, { row, index }]));
  const navigable = rows.filter((row) => row.kind === 'item' || row.kind === 'submenu');
  const parents = new Map(rows.map((row) => [row.key, row.parentKey]));
  const navigationParents = new Map<string, string | null>();
  for (const row of rows) {
    navigationParents.set(
      row.key,
      row.kind === 'group'
        ? row.parentKey === null
          ? null
          : navigationParents.get(row.parentKey)!
        : row.key,
    );
  }
  const keyRows = navigable.map((row) => ({
    ...row,
    parentKey: row.parentKey === null ? null : navigationParents.get(row.parentKey)!,
  }));
  return { indexedRows, navigable, parents, keyRows };
}

type Options = {
  buttons: RefObject<Map<string, HTMLButtonElement | HTMLAnchorElement>>;
  search: RefObject<{ time: number; query: string }>;
  current: RefObject<Pick<ReturnType<typeof menuNavigation>, 'keyRows'>>;
  onKeyDown: MenuAdapterProps['onKeyDown'];
  setExpanded: (key: string, expanded: boolean) => void;
};

export function menuKeyDown({ buttons, search, current, onKeyDown, setExpanded }: Options) {
  return (event: KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const key = target.getAttribute('data-menu-value');
    onKeyDown?.(event);
    if (
      event.defaultPrevented ||
      event.nativeEvent.isComposing ||
      event.ctrlKey ||
      event.altKey ||
      event.metaKey ||
      event.shiftKey ||
      !key ||
      buttons.current.get(key) !== target
    ) {
      return;
    }
    const latest = current.current;
    const direction = getNavigationDirection(event.key);
    const action = getTreeKeyAction(
      latest.keyRows.filter((row) => !row.disabled),
      key,
      event.key,
    );
    let next: string | undefined;
    if (direction) {
      search.current.query = '';
      next = getCollectionNavigation(
        latest.keyRows.map((row) => ({ value: row.key, disabled: row.disabled })),
        key,
        event.key,
      );
    } else if (action?.type === 'focus') {
      next = action.key;
    } else if (action?.type === 'expand') {
      event.preventDefault();
      setExpanded(action.key, action.expanded);
      return;
    } else if (event.key.length === 1 && event.key !== ' ') {
      const now = Date.now();
      const letter = event.key.toLowerCase();
      const previous = now - search.current.time > 500 ? '' : search.current.query;
      const query = previous === letter ? letter : previous + letter;
      search.current = { query, time: now };
      next = getTypeaheadValue(
        latest.keyRows.map((row) => ({
          value: row.key,
          disabled: row.disabled,
          text:
            buttons.current.get(row.key)?.getAttribute('aria-label') ??
            buttons.current.get(row.key)?.textContent ??
            '',
        })),
        key,
        query,
        { includeCurrent: query.length > 1 },
      );
    } else {
      return;
    }
    event.preventDefault();
    if (next) {
      buttons.current.get(next)?.focus();
    }
  };
}
