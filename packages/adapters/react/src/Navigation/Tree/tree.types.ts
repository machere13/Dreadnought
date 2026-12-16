import type { ComponentPropsWithRef, ReactNode } from 'react';
import type { TreeKey, VisibleTreeRow } from '@dreadnought/core';
import type { UseTreeOptions } from './useTree.ts';
import type { CheckboxAdapterProps } from '../../Fields/Checkbox/CheckboxAdapter.tsx';

export type TreeAdapterProps<RecordType, Key extends TreeKey = TreeKey> = UseTreeOptions<
  RecordType,
  Key
> &
  Omit<ComponentPropsWithRef<'ul'>, 'children'> & {
    getLabel: (record: RecordType) => string;
    renderLabel?: (row: VisibleTreeRow<RecordType, Key>) => ReactNode;
    renderIndicator?: (row: VisibleTreeRow<RecordType, Key>) => ReactNode;
    renderSelectionMark?: (selected: boolean) => ReactNode;
    renderCheckbox?: (
      props: CheckboxAdapterProps,
      row: VisibleTreeRow<RecordType, Key>,
    ) => ReactNode;
    slotClassNames?: { item?: string; content?: string; group?: string; indicator?: string };
  };
