export type StatisticDirection = 'up' | 'down' | 'flat';

export type StatisticChangeOptions = {
  value: number | null;
  formatOptions?: Intl.NumberFormatOptions;
};

export type StatisticStateOptions = {
  value: number | null;
  locale?: string;
  formatOptions?: Intl.NumberFormatOptions;
  change?: StatisticChangeOptions;
};

export type StatisticState = {
  value: string | null;
  change: { text: string; direction: StatisticDirection } | null;
};

export function getStatisticState({
  value,
  locale = 'ru-RU',
  formatOptions,
  change,
}: StatisticStateOptions): StatisticState {
  if (value == null || !Number.isFinite(value)) return { value: null, change: null };

  const formatted = new Intl.NumberFormat(locale, formatOptions).format(value);
  const delta = change?.value;
  if (delta == null || !Number.isFinite(delta)) return { value: formatted, change: null };

  const text = new Intl.NumberFormat(locale, {
    signDisplay: 'exceptZero',
    ...change?.formatOptions,
  }).format(delta);
  const direction = delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';
  return { value: formatted, change: { text, direction } };
}
