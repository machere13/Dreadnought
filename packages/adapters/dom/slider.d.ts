export interface SliderSettings {
  slotProps?:
    | Partial<
        Record<
          'root' | 'rail' | 'track' | 'thumb' | 'mark' | 'field',
          { className?: string; title?: string }
        >
      >
    | undefined;
  tooltip?: false | { formatter?: (value: number) => string };
  renderThumb?: (value: number, index: 0 | 1) => string;
  label: string;
  orientation: 'vertical' | 'horizontal';
  min: number;
  max: number;
  step: number | null;
  disabled: boolean;
  name?: string;
  form?: string;
  marks?: Readonly<Record<number, string>>;
  range: boolean;
  value?: number;
  values?: readonly [number, number];
  defaultValue?: number;
  defaultValues?: readonly [number, number];
  classes?: Readonly<Record<string, string>>;
}
export function mountSlider(
  root: HTMLElement,
  change: (n: number | [number, number]) => void,
): { update(p: SliderSettings): void; destroy(): void };
