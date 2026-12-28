import type { SelectCoreOptions } from '@dreadnought/core';
export interface SelectSettings extends SelectCoreOptions {
  slotProps?:
    | Partial<
        Record<
          'root' | 'popup' | 'control' | 'selection' | 'indicator' | 'clear' | 'option',
          { className?: string; title?: string }
        >
      >
    | undefined;
  open?: boolean;
  defaultOpen?: boolean;
  defaultValue?: string | readonly string[];
  virtual?: boolean | { height?: number; itemHeight?: number; overscan?: number };
  maxTagCount?: number;
  placement?: 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight';
  autoAdjustOverflow?: boolean;
  emptyContent?: string;
  loadingContent?: string;
  clearLabel?: string;
  clearContent?: string;
  removeContent?: string;
  indicator?: string;
  optionRender?: (option: { value: string; label: string; disabled?: boolean }) => string;
  tagRender?: (option: { value: string; label: string; disabled?: boolean }) => string;
  removeLabel?: (option: { value: string; label: string; disabled?: boolean }) => string;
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
