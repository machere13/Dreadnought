import type { TooltipPlacement } from '@dreadnought/core';
export type NestedMenuEntry = MenuEntry & {
  children?: readonly NestedMenuEntry[];
  type?: 'group' | 'divider';
  href?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
};
export type MenuEntry = { value: string; label: string; disabled?: boolean; group?: string };
export function anchorPopup(
  anchor: HTMLElement,
  node: HTMLElement,
  placement: TooltipPlacement,
  close: (restore?: boolean) => void,
  autoAdjustOverflow?: boolean,
): () => void;
export function enterDialog(
  node: HTMLDialogElement,
  close: () => void,
  options?: { readonly closeOnEscape?: boolean; readonly closeOnBackdrop?: boolean },
): () => void;
export function menuKeys(event: KeyboardEvent): void;

export function bindTrigger(
  button: HTMLButtonElement,
  panel: HTMLElement,
  options: {
    tooltip: boolean;
    anchor?: HTMLElement | null;
    delay: number;
    closeDelay?: number;
    placement: TooltipPlacement;
    autoAdjustOverflow?: boolean;
    onOpen: (open: boolean) => void;
    requestOpen?: (open: boolean) => boolean;
  },
): {
  sync: (open: boolean, restore?: boolean) => void;
  position: (placement: TooltipPlacement, autoAdjustOverflow: boolean) => void;
  close: (restore?: boolean) => void;
  destroy: () => void;
};
export function drawerSize(
  side: string,
  size?: string | number,
): { width?: string; height?: string };
export type PanelPlacement = 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
export function floatPanel(
  panel: HTMLElement,
  handle: HTMLElement,
  close: () => void,
  placement?: PanelPlacement,
): () => void;
export function rangeFill(value: number, min: number, max: number): string;

import type { VisibleTreeRow, TreeKeyAction } from '@dreadnought/core';
export interface NavigationItem {
  selectable?: boolean;
  checkDisabled?: boolean;
  value: string;
  label: string;
  disabled?: boolean;
  description?: string;
  href?: string;
  error?: boolean;
  children?: readonly NavigationItem[];
}
export function watchWidth(element: HTMLElement, callback: (width: number) => void): () => void;
export type SplitBounds = { stacked: boolean; min: number; max: number; size: number };
export function splitBounds(
  size: number,
  width: number,
  minFirst: number,
  minSecond: number,
): SplitBounds;
export function splitDrag(event: PointerEvent, update: (value: number) => void): void;
export function splitKey(
  event: KeyboardEvent,
  bounds: SplitBounds,
  update: (value: number) => void,
): void;
export function navigateItems(
  event: KeyboardEvent,
  items: readonly NavigationItem[],
  current: string,
  vertical?: boolean,
  loop?: boolean,
): string | undefined;
export type TreeAccessor<T> = { read(record: unknown): T }['read'];
export interface TreeSource {
  items?: readonly NavigationItem[];
  records?: readonly unknown[];
  getKey?: TreeAccessor<string>;
  getLabel?: TreeAccessor<string>;
  getChildren?: TreeAccessor<readonly unknown[] | undefined>;
  getDisabled?: TreeAccessor<boolean>;
  getSelectable?: TreeAccessor<boolean>;
  getCheckDisabled?: TreeAccessor<boolean>;
}
export function treeItems(source: TreeSource): readonly NavigationItem[];
export function treeModel(
  items: readonly NavigationItem[],
  expanded: readonly string[],
  checked: readonly string[],
  checkStrictly?: boolean,
  selectable?: boolean,
): {
  childrenOf: (
    parent: number,
  ) => readonly { index: number; row: VisibleTreeRow<NavigationItem, string> }[];
  rows: VisibleTreeRow<NavigationItem, string>[];
  enabled: VisibleTreeRow<NavigationItem, string>[];
  state: (key: string) => 'mixed' | 'true' | 'false';
  toggle: (key: string) => string[];
  allows: (type: string, key: string) => boolean;
  keyAction: (
    key: string,
    event: KeyboardEvent,
    checkable: boolean,
  ) => TreeKeyAction<string> | undefined;
};

export * from './display.js';

export * from './pickers.js';

export * from './compose.js';

export * from './records.js';

export * from './charts.js';

export * from './select.js';

export * from './slider.js';

export * from './splitter.js';

export function createPopupController(
  button: HTMLButtonElement,
  panel: HTMLElement,
  request: (next: boolean) => void,
  visible: (next: boolean) => void,
): {
  update: (options: {
    describedBy?: string | undefined;
    tooltip: boolean;
    placement: TooltipPlacement;
    autoAdjustOverflow?: boolean;
    disabled: boolean;
    delay: number;
    closeDelay?: number | undefined;
    open?: boolean | undefined;
    defaultOpen?: boolean | undefined;
  }) => void;
  close: () => void;
  destroy: () => void;
};

export function menuState(
  items: readonly NestedMenuEntry[],
  keys: readonly string[],
  value: string,
  mode?: 'actions' | 'navigation',
): Array<
  NestedMenuEntry & {
    depth: number;
    expanded: boolean | undefined;
    parent: string | null;
    tabIndex: number;
    role: string | undefined;
    current: string | undefined;
    checked: boolean | undefined;
    nextKeys: string[] | undefined;
  }
>;

export function bindPaletteShortcut(doc: Document, open: () => void): () => void;

export type ChoiceSlotProps = Partial<
  Record<'label' | 'indicator', { className?: string; title?: string; id?: string }>
>;

export function restoreRadio(control: HTMLInputElement, selected: string | undefined): void;

export function observeTextArea(
  control: HTMLTextAreaElement,
  state: import('@dreadnought/core').TextAreaCore,
): () => void;

export interface ToastQueueOptions {
  maxCount?: number;
}
export interface ToastMessage {
  title: string;
  description?: string;
  type?: 'info' | 'success' | 'warning' | 'error';
  duration?: number;
  closable?: boolean;
  closeLabel?: string;
}
export interface ToastQueueItem {
  readonly id: string;
  readonly props: Readonly<ToastMessage & { open: true }>;
  openChange(open: boolean): void;
}
export function bindToastQueue(
  publish: (items: readonly ToastQueueItem[]) => void,
  options?: ToastQueueOptions,
): {
  add(props: ToastMessage): string;
  update(id: string, patch: Partial<ToastMessage>): void;
  remove(id: string): void;
  clear(): void;
};
