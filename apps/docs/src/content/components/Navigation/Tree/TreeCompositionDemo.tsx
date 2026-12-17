import { useTreeView } from '@dreadnought/react/logic';
import { Checkbox } from '@dreadnought/ui/react';

type Folder = { id: string; children?: Folder[] };
const records: Folder[] = [
  { id: 'Проект', children: [{ id: 'Исходники' }, { id: 'Документация' }] },
];

export function TreeCompositionDemo() {
  const tree = useTreeView({
    records,
    getKey: (folder) => folder.id,
    getChildren: (folder) => folder.children,
    getLabel: (folder) => folder.id,
    checkable: true,
    defaultExpandedKeys: ['Проект'],
    'aria-label': 'Свои папки',
    style: { listStyle: 'none', padding: 0 },
  });
  function renderRows(parent: string | null) {
    return tree.rows
      .filter((row) => row.parentKey === parent)
      .map((row) => (
        <li key={row.key} {...tree.getItemProps(row.key)}>
          <span
            {...tree.contentProps}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
          >
            <span {...tree.indicatorProps} style={{ width: '1em' }}>
              {row.expandable ? (row.expanded ? '−' : '+') : null}
            </span>
            <Checkbox {...tree.getCheckboxProps(row.key)} />
            <strong>{row.record.id}</strong>
          </span>
          {row.expanded && (
            <ul {...tree.groupProps} style={{ listStyle: 'none', paddingInlineStart: 24 }}>
              {renderRows(row.key)}
            </ul>
          )}
        </li>
      ));
  }
  return <ul {...tree.rootProps}>{renderRows(null)}</ul>;
}
