import type { ReactNode } from 'react';
import { useMenu } from './useMenu.ts';
import type { MenuAdapterProps } from './menu.types.ts';
export type { MenuAdapterProps, MenuItem } from './menu.types.ts';

export function MenuAdapter({ renderIndicator, slotProps = {}, ...props }: MenuAdapterProps) {
  const menu = useMenu({ ...props, slotProps });
  const { rows } = menu;
  const groups = new Map<string | null, ReactNode[]>();
  for (let index = rows.length - 1; index >= 0; index--) {
    const row = rows[index];
    const item = row.record;
    const children = groups.get(row.key)?.reverse();
    let element: ReactNode;
    if (row.kind === 'divider') {
      element = (
        <div {...slotProps.divider} key={row.key} role="separator" data-slot="menu-divider" />
      );
    } else if (row.kind === 'group') {
      element = (
        <div {...menu.getGroupProps(row.key)} key={row.key}>
          <span {...menu.getGroupLabelProps(row.key)}>{item.ariaLabel ?? item.label}</span>
          {children}
        </div>
      );
    } else {
      const submenu = row.kind === 'submenu';
      const link = !submenu && item.href !== undefined;
      const contents = (
        <>
          <span data-slot="menu-label">{item.label}</span>
          {submenu && (
            <span {...slotProps.indicator} data-slot="menu-indicator" aria-hidden="true">
              {renderIndicator ? renderIndicator(item, row.expanded) : row.expanded ? '▾' : '▸'}
            </span>
          )}
        </>
      );
      const control = link ? (
        <a {...menu.getLinkProps(row.key)}>{contents}</a>
      ) : (
        <button {...menu.getItemProps(row.key)}>{contents}</button>
      );
      element = (
        <div key={row.key} role="presentation" data-slot="menu-entry">
          {control}
          {children && <div {...menu.getSubmenuProps(row.key)}>{children}</div>}
        </div>
      );
    }
    const siblings = groups.get(row.parentKey);
    if (siblings) {
      siblings.push(element);
    } else {
      groups.set(row.parentKey, [element]);
    }
  }
  return <div {...menu.rootProps}>{groups.get(null)?.reverse()}</div>;
}
