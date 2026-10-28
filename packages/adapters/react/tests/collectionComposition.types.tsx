import { useSelect, useMenu, useTreeView } from '@dreadnought/react/logic';
import type { UseSelectResult, UseMenuResult, UseTreeViewResult } from '@dreadnought/react/logic';
import { SelectOptionsAdapter } from '@dreadnought/react/unstyled';
import {
  useSelect as rootSelect,
  useMenu as rootMenu,
  useTreeView as rootTree,
} from '@dreadnought/react';

export const sameHooks: [typeof useSelect, typeof useMenu, typeof useTreeView] = [
  rootSelect,
  rootMenu,
  rootTree,
];

export function PublicCollectionComposition() {
  const select: UseSelectResult = useSelect({ options: [{ value: 'a', label: 'A' }] });
  const menu: UseMenuResult = useMenu({ items: [{ value: 'a', label: 'A' }] });
  const tree: UseTreeViewResult<{ id: number }, number> = useTreeView({
    records: [{ id: 1 }],
    getKey: (item) => item.id,
    getChildren: () => undefined,
    getLabel: (item) => String(item.id),
  });
  return (
    <>
      <div {...select.rootProps}>
        <input {...select.controlProps} />
        <select {...select.nativeProps}>
          <option value="a">A</option>
        </select>
        <div {...select.popupProps}>
          <SelectOptionsAdapter select={select} />
        </div>
      </div>
      <div {...menu.rootProps}>
        <button {...menu.getItemProps('a')}>A</button>
        <a {...menu.getLinkProps('a')}>A</a>
      </div>
      <ul {...tree.rootProps}>
        <li {...tree.getItemProps(1)}>
          <span {...tree.contentProps}>1</span>
        </li>
      </ul>
    </>
  );
}
