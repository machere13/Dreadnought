import type { ComponentPropsWithRef, ReactNode } from 'react';
import { getEmptyState, type EmptyReason, type EmptyStateOptions } from '@dreadnought/core';

export type EmptyAdapterProps = EmptyStateOptions &
  Omit<ComponentPropsWithRef<'div'>, 'title' | 'children' | 'dangerouslySetInnerHTML'> & {
    title?: ReactNode;
    description?: ReactNode;
    icon?: ReactNode;
    action?: ReactNode;
  };

const titles: Record<EmptyReason, string> = {
  empty: 'Нет данных',
  'no-results': 'Ничего не найдено',
};

export function EmptyAdapter({
  title,
  description,
  icon,
  action,
  reason,
  announce,
  ...rootProps
}: EmptyAdapterProps) {
  const state = getEmptyState({ reason, announce });
  return (
    <div {...rootProps} data-ui="empty" data-reason={state.reason}>
      {icon && (
        <div data-slot="icon" aria-hidden="true">
          {icon}
        </div>
      )}
      <div {...state.messageProps} data-slot="message">
        <div data-slot="title">{title ?? titles[state.reason]}</div>
        {description && <div data-slot="description">{description}</div>}
      </div>
      {action && <div data-slot="action">{action}</div>}
    </div>
  );
}
