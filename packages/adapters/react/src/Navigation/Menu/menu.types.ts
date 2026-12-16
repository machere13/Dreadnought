import type { ComponentPropsWithRef, ComponentPropsWithoutRef, ReactNode } from 'react';
import type { NavigationItem } from '@dreadnought/core';

export interface MenuItem extends NavigationItem {
  label?: ReactNode;
  ariaLabel?: string;
  type?: 'group' | 'divider';
  children?: readonly MenuItem[];
  href?: string;
  target?: string;
  rel?: string;
}

export type MenuAdapterProps = Omit<ComponentPropsWithRef<'div'>, 'children'> & {
  items: readonly MenuItem[];
  mode?: 'actions' | 'navigation';
  selectedValue?: string;
  onAction?: (value: string) => void;
  openKeys?: readonly string[];
  defaultOpenKeys?: readonly string[];
  onOpenKeysChange?: (keys: string[]) => void;
  renderIndicator?: (item: MenuItem, expanded: boolean) => ReactNode;
  slotProps?: {
    renderSelectionMark?: (selected: boolean) => ReactNode;
    item?: ComponentPropsWithoutRef<'button'>;
    link?: ComponentPropsWithoutRef<'a'>;
    group?: ComponentPropsWithoutRef<'div'>;
    groupLabel?: ComponentPropsWithoutRef<'span'>;
    submenu?: ComponentPropsWithoutRef<'div'>;
    divider?: ComponentPropsWithoutRef<'div'>;
    indicator?: ComponentPropsWithoutRef<'span'>;
  };
};
