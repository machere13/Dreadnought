import type { ComponentPropsWithRef, ReactNode } from 'react';
import { getDescriptionsLayout, type DescriptionsSpan } from '@dreadnought/core';

export type DescriptionsItem = {
  id: string;
  label: ReactNode;
  value: ReactNode;
  span?: DescriptionsSpan;
};

export type DescriptionsAdapterProps = Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'dangerouslySetInnerHTML'
> & {
  items: readonly DescriptionsItem[];
  columns?: number;
  emptyText?: ReactNode;
};

export function DescriptionsAdapter({
  items,
  columns,
  emptyText = '—',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...props
}: DescriptionsAdapterProps) {
  if (items.length === 0) return null;
  const layout = getDescriptionsLayout({ items, columns });

  return (
    <div {...props} data-ui="descriptions">
      <dl
        data-slot="list"
        data-columns={layout.columns}
        aria-label={label}
        aria-labelledby={labelledBy}
      >
        {items.map(({ id, label, value }, index) => (
          <div key={id} data-slot="item" data-span={layout.spans[index]}>
            <dt data-slot="label">{label}</dt>
            <dd data-slot="value">{value ?? emptyText}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
