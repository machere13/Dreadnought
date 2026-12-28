import type { NavigationItem } from './index.js';
import type { CascaderOption, CascaderState } from '@dreadnought/core';
export function treePicker(
  items: readonly NavigationItem[],
  value: readonly string[],
  query: string,
  multiple: boolean,
  checkStrictly?: boolean,
  tagRender?: (item: NavigationItem) => string,
): {
  options: readonly NavigationItem[];
  checked: readonly string[];
  tags: { key: string; label: string; disabled: boolean }[];
  title: string;
  choose: (key: string) => string[];
  check: (keys: string[]) => string[];
};
export function cascadePicker(
  options: readonly CascaderOption[],
  value: readonly string[],
  path?: readonly string[],
  displayRender?: (path: readonly CascaderOption[]) => string,
): CascaderState & {
  title: string;
  choose: (depth: number, item: CascaderOption) => { next: string[]; complete: boolean };
};
export function pickerKeys(e: KeyboardEvent): void;
export function focusColumn(panel: HTMLElement, depth: number): void;

export interface TransferLabels {
  sourceTitle?: string;
  targetTitle?: string;
  search?: string;
  empty?: string;
  noResults?: string;
  add?: string;
  remove?: string;
  formatCount?: (count: { selected: number; visible: number; total: number }) => string;
}
export function transferCaption(
  list: { selectedKeys: readonly string[]; items: readonly unknown[]; total: number },
  labels?: TransferLabels,
): string;
