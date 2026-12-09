import type { ComponentPropsWithRef, ReactNode } from 'react';
import { getTimelineItems, type TimelineOptions } from '@dreadnought/core';

export type TimelineTimestamp = {
  dateTime: string;
  label: string;
};

export type TimelineItem = {
  id: string;
  title: ReactNode;
  timestamp?: TimelineTimestamp;
  description?: ReactNode;
  marker?: ReactNode;
};

export type TimelineAdapterProps = Omit<
  ComponentPropsWithRef<'ol'>,
  'children' | 'dangerouslySetInnerHTML' | 'role' | 'reversed'
> &
  TimelineOptions<TimelineItem>;

export function TimelineAdapter({ items, reverse, ...props }: TimelineAdapterProps) {
  if (items.length === 0) return null;

  return (
    <ol {...props} role="list" data-ui="timeline">
      {getTimelineItems({ items, reverse }).map(({ id, title, timestamp, description, marker }) => (
        <li key={id} data-slot="event">
          <span data-slot="marker" aria-hidden="true">
            {marker ?? <span data-slot="dot" />}
          </span>
          <div data-slot="content">
            <div data-slot="title">{title}</div>
            {timestamp && (
              <time data-slot="time" dateTime={timestamp.dateTime}>
                {timestamp.label}
              </time>
            )}
            {description != null && description !== false && (
              <div data-slot="description">{description}</div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
