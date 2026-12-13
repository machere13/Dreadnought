import { useId, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import type { FocusEvent, MouseEvent } from 'react';
import { getSelectionValue } from '@dreadnought/core';
import { menuRows, menuNavigation, menuKeyDown } from './menuNavigation.ts';
import type { MenuAdapterProps } from './menu.types.ts';
export type UseMenuOptions = MenuAdapterProps;

export function useMenu({
  items,
  mode = 'actions',
  selectedValue,
  onAction,
  openKeys,
  defaultOpenKeys = [],
  onOpenKeysChange,
  renderIndicator,
  slotProps = {},
  onKeyDown,
  onBlur,
  ref,
  ...props
}: MenuAdapterProps) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => root.current!);
  const [internalOpen, setInternalOpen] = useState<string[]>(() => [...defaultOpenKeys]);
  const pendingOpen = useRef(internalOpen);
  const [focusedValue, setFocusedValue] = useState(selectedValue);
  const search = useRef({ query: '', time: 0 });
  const rows = menuRows(items, openKeys ?? internalOpen);
  const { indexedRows, navigable, parents, keyRows } = menuNavigation(rows);
  const buttons = useRef(new Map<string, HTMLButtonElement | HTMLAnchorElement>());
  const pendingFocus = useRef<{
    key: string;
    element: HTMLElement;
    parents: Map<string, string | null>;
  } | null>(null);
  const tabStop =
    navigable.find((row) => !row.disabled && row.key === focusedValue)?.key ??
    navigable.find((row) => !row.disabled && row.key === selectedValue)?.key ??
    navigable.find((row) => !row.disabled)?.key;
  const current = useRef({ rows, keyRows, mode, items, openKeys, onOpenKeysChange, onAction });
  useLayoutEffect(() => {
    current.current = { rows, keyRows, mode, items, openKeys, onOpenKeysChange, onAction };
    pendingOpen.current = internalOpen;
    const pending = pendingFocus.current;
    pendingFocus.current = null;
    if (!pending || pending.element.isConnected) {
      return;
    }
    const doc = pending.element.ownerDocument;
    if (
      doc.activeElement &&
      doc.activeElement !== doc.body &&
      doc.activeElement !== pending.element
    ) {
      return;
    }
    let key: string | null = pending.key;
    while (key !== null && !buttons.current.has(key)) {
      key = pending.parents.get(key) ?? null;
    }
    const target = key === null ? tabStop : key;
    if (target) {
      buttons.current.get(target)?.focus();
    } else {
      root.current?.focus();
    }
  });

  function setExpanded(key: string, expanded: boolean) {
    const latest = current.current;
    const keys = latest.openKeys ?? pendingOpen.current;
    const row = menuRows(latest.items, keys).find((row) => row.key === key);
    if (!row || row.kind !== 'submenu' || row.disabled || keys.includes(key) === expanded) {
      return;
    }
    const next = getSelectionValue(keys, { type: expanded ? 'select' : 'deselect', value: key });
    if (latest.openKeys === undefined) {
      pendingOpen.current = next;
      setInternalOpen(next);
    }
    latest.onOpenKeysChange?.(next);
  }

  function getControlProps(key: string) {
    const { row, index } = indexedRows.get(key) ?? {};
    if (!row || (row.kind !== 'item' && row.kind !== 'submenu'))
      throw new Error('Unknown menu item');
    const item = row.record;
    const submenu = row.kind === 'submenu';
    const link = !submenu && item.href !== undefined;
    const attributes = {
      'data-slot': 'menu-item',
      'data-menu-value': row.key,
      'data-menu-disabled': row.disabled ? '' : undefined,
      role:
        mode === 'navigation'
          ? undefined
          : submenu || selectedValue === undefined
            ? 'menuitem'
            : 'menuitemradio',
      'aria-checked':
        mode === 'actions' && !submenu && selectedValue !== undefined
          ? selectedValue === row.key
          : undefined,
      'aria-current':
        mode === 'navigation' && !submenu && selectedValue === row.key
          ? ('page' as const)
          : undefined,
      'aria-expanded': submenu ? row.expanded : undefined,
      'aria-controls': submenu && row.expanded ? `${id}-submenu-${index}` : undefined,
      'aria-label': item.ariaLabel,
      'aria-disabled': row.disabled || undefined,
      tabIndex: row.disabled ? -1 : mode === 'navigation' || row.key === tabStop ? 0 : -1,
    };
    const handlers = {
      onFocus: (event: FocusEvent<HTMLButtonElement | HTMLAnchorElement>) => {
        if (link) {
          slotProps.link?.onFocus?.(event as FocusEvent<HTMLAnchorElement>);
        } else {
          slotProps.item?.onFocus?.(event as FocusEvent<HTMLButtonElement>);
        }
        if (!event.defaultPrevented) {
          setFocusedValue(row.key);
        }
      },
      onClick: (event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
        if (link) {
          slotProps.link?.onClick?.(event as MouseEvent<HTMLAnchorElement>);
        } else {
          slotProps.item?.onClick?.(event as MouseEvent<HTMLButtonElement>);
        }
        if (event.defaultPrevented) {
          return;
        }
        const initial = current.current.rows.find((candidate) => candidate.key === row.key);
        if (!initial || initial.disabled) {
          event.preventDefault();
          return;
        }
        event.currentTarget.focus();
        const latest = current.current.rows.find((candidate) => candidate.key === row.key);
        if (!latest || latest.disabled) {
          event.preventDefault();
          return;
        }
        if (latest.kind === 'submenu') {
          setExpanded(row.key, !latest.expanded);
        } else {
          current.current.onAction?.(row.key);
        }
      },
    };
    const controlRef = (node: HTMLButtonElement | HTMLAnchorElement | null) => {
      if (!node) {
        return;
      }
      buttons.current.set(row.key, node);
      return () => {
        if (node.ownerDocument.activeElement === node) {
          pendingFocus.current = { key: row.key, element: node, parents };
        }
        if (buttons.current.get(row.key) === node) {
          buttons.current.delete(row.key);
        }
      };
    };

    return {
      ...attributes,
      ...handlers,
      ref: controlRef,
    };
  }
  function getItemProps(key: string) {
    return {
      ...slotProps.item,
      ...getControlProps(key),
      type: 'button' as const,
      disabled: indexedRows.get(key)?.row.disabled,
    };
  }
  function getLinkProps(key: string) {
    const attributes = getControlProps(key);
    const row = indexedRows.get(key)!.row;
    const item = row.record;
    return {
      ...slotProps.link,
      ...attributes,
      href: row.disabled ? undefined : item.href,
      target: item.target,
      rel: item.rel ?? (item.target === '_blank' ? 'noopener noreferrer' : undefined),
    };
  }
  function rowIndex(key: string) {
    const index = indexedRows.get(key)?.index;
    if (index === undefined) throw new Error('Unknown menu row');
    return index;
  }
  function getGroupProps(key: string) {
    return {
      ...slotProps.group,
      role: 'group',
      'data-slot': 'menu-group',
      'aria-labelledby': `${id}-label-${rowIndex(key)}`,
    };
  }
  function getGroupLabelProps(key: string) {
    return {
      ...slotProps.groupLabel,
      id: `${id}-label-${rowIndex(key)}`,
      'data-slot': 'menu-group-label',
    };
  }
  function getSubmenuProps(key: string) {
    return {
      ...slotProps.submenu,
      id: `${id}-submenu-${rowIndex(key)}`,
      role: 'group',
      'data-slot': 'menu-submenu',
    };
  }
  const rootProps = {
    'data-ui': 'menu',
    'data-slot': 'menu',
    ...props,
    ref: root,
    role: mode === 'navigation' ? 'navigation' : 'menu',
    onBlur: (event: FocusEvent<HTMLDivElement>) => {
      onBlur?.(event);
      if (!event.currentTarget.contains(event.relatedTarget)) {
        search.current.query = '';
      }
    },
    onKeyDown: menuKeyDown({ buttons, search, current, onKeyDown, setExpanded }),
  };
  return {
    id,
    rows,
    tabStop,
    expandedKeys: openKeys ?? internalOpen,
    setExpanded,
    rootProps,
    getItemProps,
    getLinkProps,
    getGroupProps,
    getGroupLabelProps,
    getSubmenuProps,
  };
}
export type UseMenuResult = ReturnType<typeof useMenu>;
