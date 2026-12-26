import type { SelectCoreOptions } from '@dreadnought/core';
export interface SelectSettings extends SelectCoreOptions {
  name?: string;
  label?: string;
  placeholder?: string;
  showSearch?: boolean;
  allowClear?: boolean;
  loading?: boolean;
  classes?: Partial<
    Record<'root' | 'clear' | 'popup' | 'option' | 'groupLabel' | 'mark' | 'icon', string>
  > & { icons?: Record<'check' | 'close' | 'down', { viewBox: string; paths: readonly string[] }> };
}
export function mountSelect(
  root: HTMLElement,
  events: {
    change(value: string | string[]): void;
    open(value: boolean): void;
    search(value: string): void;
  },
): { update(options: SelectSettings): void; destroy(): void };
