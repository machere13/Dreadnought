export type DescriptionsSpan = number | 'full';

export type DescriptionsLayoutOptions = {
  items: readonly { span?: DescriptionsSpan }[];
  columns?: number;
};

export function getDescriptionsLayout({ items, columns = 2 }: DescriptionsLayoutOptions) {
  const count = Number.isFinite(columns) ? Math.min(4, Math.max(1, Math.trunc(columns))) : 2;
  const spans = items.map(({ span = 1 }) => {
    if (span === 'full') return span;
    return Number.isFinite(span) ? Math.min(count, Math.max(1, Math.trunc(span))) : 1;
  });
  return { columns: count, spans };
}
