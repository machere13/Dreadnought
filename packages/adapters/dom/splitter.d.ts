export interface SplitEnd {
  size: number;
  reason: 'commit' | 'cancel';
}
interface Dimensions {
  width: number;
  height: number;
}
export function splitState(
  requested: number,
  dimensions: Dimensions,
  options: {
    orientation?: 'horizontal' | 'vertical';
    dir?: 'ltr' | 'rtl';
    minSize?: number;
    maxSize?: number;
    minSecondarySize?: number;
    disabled?: boolean;
    step?: number;
  },
): {
  size: number;
  min: number;
  max: number;
  vertical: boolean;
  stacked: boolean;
  locked: boolean;
  columns: string;
  rows: string;
  cursor: string;
  available: number;
  step: number;
  dir?: 'ltr' | 'rtl';
};
export function bindSplitter(
  root: HTMLElement,
  measure: (value: Dimensions) => void,
  state: () => ReturnType<typeof splitState>,
  change: (value: number) => void,
  finish: (event: SplitEnd) => void,
): { check: () => void; destroy: () => void };
