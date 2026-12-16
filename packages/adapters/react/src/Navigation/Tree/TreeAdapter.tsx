import type { ReactNode } from 'react';
import type { TreeKey } from '@dreadnought/core';
import { useTreeView } from './useTreeView.ts';
import { CheckboxAdapter } from '../../Fields/Checkbox/CheckboxAdapter.tsx';
import type { TreeAdapterProps } from './tree.types.ts';
export type { TreeAdapterProps } from './tree.types.ts';

export function TreeAdapter<RecordType, Key extends TreeKey = TreeKey>(
  props: TreeAdapterProps<RecordType, Key>,
) {
  const tree = useTreeView(props);
  const { rows } = tree;
  const { getLabel, renderLabel, renderIndicator, renderCheckbox, checkable, slotClassNames } =
    props;
  const groups = new Map<Key | null, ReactNode[]>();
  for (let index = rows.length - 1; index >= 0; index--) {
    const row = rows[index];
    const checkboxProps = tree.getCheckboxProps(row.key);
    const children = groups.get(row.key);
    const itemProps = tree.getItemProps(row.key);
    const selected = itemProps['aria-selected'];
    const element = (
      <li key={`${typeof row.key}:${row.key}`} {...itemProps} className={slotClassNames?.item}>
        <span {...tree.contentProps} className={slotClassNames?.content}>
          {row.expandable && (
            <span {...tree.indicatorProps} className={slotClassNames?.indicator}>
              {renderIndicator ? renderIndicator(row) : row.expanded ? '▾' : '▸'}
            </span>
          )}
          {checkable && (
            <span {...tree.checkboxContainerProps}>
              {renderCheckbox ? (
                renderCheckbox(checkboxProps, row)
              ) : (
                <CheckboxAdapter {...checkboxProps} />
              )}
            </span>
          )}
          {renderLabel ? renderLabel(row) : getLabel(row.record)}
          {!checkable && selected !== undefined && props.renderSelectionMark?.(selected)}
        </span>
        {children?.length ? (
          <ul {...tree.groupProps} className={slotClassNames?.group}>
            {children.reverse()}
          </ul>
        ) : null}
      </li>
    );
    const siblings = groups.get(row.parentKey);
    if (siblings) {
      siblings.push(element);
    } else {
      groups.set(row.parentKey, [element]);
    }
  }
  return <ul {...tree.rootProps}>{groups.get(null)?.reverse()}</ul>;
}
