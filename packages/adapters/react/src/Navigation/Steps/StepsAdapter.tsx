import type { ComponentPropsWithRef, ReactNode } from 'react';
import { getStepsState } from '@dreadnought/core';

export type StepsItem = {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
};

export type StepsAdapterProps = Omit<
  ComponentPropsWithRef<'ol'>,
  'children' | 'dangerouslySetInnerHTML' | 'role' | 'onChange'
> & {
  completeIndicator?: ReactNode;
  items: readonly StepsItem[];
  current: number;
  onChange?: (step: number) => void;
};

export function StepsAdapter({
  completeIndicator,
  items,
  current,
  onChange,
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...props
}: StepsAdapterProps) {
  if (items.length === 0) return null;

  const steps = getStepsState({ items, current });
  return (
    <ol
      {...props}
      role="list"
      aria-label={label ?? (labelledBy ? undefined : 'Этапы')}
      aria-labelledby={labelledBy}
      data-ui="steps"
    >
      {items.map(({ id, title, description, disabled }, index) => {
        const { number, status, canActivate } = steps[index];
        const content = (
          <>
            <span data-slot="number" aria-hidden="true">
              {number}
            </span>
            <span data-slot="content">
              <span data-slot="title">
                {title}
                {status === 'complete' && completeIndicator}
              </span>
              {description != null && description !== false && (
                <span data-slot="description">{description}</span>
              )}
            </span>
          </>
        );
        return (
          <li
            key={id}
            data-slot="item"
            data-status={status}
            aria-current={status === 'current' ? 'step' : undefined}
            aria-disabled={onChange && disabled && status !== 'current' ? true : undefined}
          >
            {onChange && canActivate ? (
              <button data-slot="step" type="button" onClick={() => onChange(number)}>
                {content}
              </button>
            ) : (
              <span data-slot="step">{content}</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
