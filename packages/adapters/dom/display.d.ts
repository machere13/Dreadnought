export type AvatarMember = { id: string; name: string; src?: string };
export function markParts(text: string, query?: string): string[];
export function badgeText(
  label: string,
  count: number | undefined,
  max: number,
  showZero: boolean,
): string;
export function copyCode(
  code: string,
  notify: (ok: boolean | null, error?: unknown) => void,
): () => void;

export type DisplayRow = { id: string; label: string; description?: string; group?: string };
export type DetailRow = {
  id: string;
  label: string;
  value: string | number | null;
  span?: number | 'full';
};
export type DisplayEvent = {
  id: string;
  title: string;
  description?: string;
  timestamp?: { dateTime: string; label: string };
  marker?: string;
};
export type Delta = {
  value: number | null;
  formatOptions?: Intl.NumberFormatOptions;
  label?: string;
  tone?: 'positive' | 'negative' | 'neutral';
};
export function displayList(
  items: readonly DisplayRow[],
  loading: boolean,
  getKey?: (item: DisplayRow, index: number) => string | number,
  getGroup?: (item: DisplayRow, index: number) => string | undefined,
): {
  groups: [string | undefined, import('@dreadnought/core').ListRow<DisplayRow>[]][];
  empty: boolean;
  loading: boolean;
};
export function deltaTone(dir: string): string;
