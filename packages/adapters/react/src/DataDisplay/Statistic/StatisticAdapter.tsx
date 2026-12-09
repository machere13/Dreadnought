import type { ComponentPropsWithRef, ReactNode } from 'react';
import {
  getStatisticState,
  type StatisticChangeOptions,
  type StatisticStateOptions,
} from '@dreadnought/core';

export type StatisticTone = 'positive' | 'negative' | 'neutral';

const defaultTones = {
  up: 'positive',
  down: 'negative',
  flat: 'neutral',
} as const;

export type StatisticChange = StatisticChangeOptions & {
  label?: ReactNode;
  tone?: StatisticTone;
};

export type StatisticAdapterProps = Omit<
  ComponentPropsWithRef<'dl'>,
  'children' | 'dangerouslySetInnerHTML'
> &
  Omit<StatisticStateOptions, 'change'> & {
    label: ReactNode;
    unit?: ReactNode;
    change?: StatisticChange;
    emptyText?: ReactNode;
  };

export function StatisticAdapter({
  value,
  locale,
  formatOptions,
  change,
  label,
  unit,
  emptyText = '—',
  ...props
}: StatisticAdapterProps) {
  const state = getStatisticState({ value, locale, formatOptions, change });

  return (
    <dl {...props} data-ui="statistic">
      <dt data-slot="label">{label}</dt>
      <dd data-slot="value">
        <span data-slot="number">{state.value ?? emptyText}</span>
        {state.value !== null && unit != null && unit !== false && (
          <span data-slot="unit">{unit}</span>
        )}
      </dd>
      {state.change && (
        <dd
          data-slot="change"
          data-direction={state.change.direction}
          data-tone={change?.tone ?? defaultTones[state.change.direction]}
        >
          <span data-slot="delta">{state.change.text}</span>
          {change?.label != null && change.label !== false && (
            <span data-slot="change-label">{change.label}</span>
          )}
        </dd>
      )}
    </dl>
  );
}
