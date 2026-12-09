import type { ComponentPropsWithRef, ComponentType } from 'react';
import type { TransferDirection, TransferStateOptions } from '@dreadnought/core';
import type { ButtonActionAdapterProps } from '../../Controls/Button/ButtonActionAdapter.tsx';
import type { CheckboxAdapterProps } from '../Checkbox/index.ts';
import type { InputAdapter } from '../Input/index.ts';

export type TransferControls = {
  Search: ComponentType<ComponentPropsWithRef<typeof InputAdapter>>;
  Checkbox: ComponentType<CheckboxAdapterProps>;
  Action: ComponentType<ButtonActionAdapterProps>;
};

export type TransferLabels = {
  sourceTitle: string;
  targetTitle: string;
  search: string;
  add: string;
  remove: string;
  empty: string;
  noResults: string;
  formatCount: (counts: { selected: number; visible: number; total: number }) => string;
};

export type TransferAdapterProps = Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'dangerouslySetInnerHTML'
> &
  Pick<TransferStateOptions, 'items' | 'value'> & {
    onValueChange: (
      value: string[],
      change: { direction: TransferDirection; keys: string[] },
    ) => void;
    labels?: Partial<TransferLabels>;
    controls?: Partial<TransferControls>;
  };
