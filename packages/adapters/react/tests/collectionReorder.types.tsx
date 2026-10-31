import { useRef } from 'react';
import { useCollectionReorder } from '@dreadnought/react/logic';
import type {
  UseCollectionReorderOptions,
  UseCollectionReorderResult,
  ReorderElementProps,
} from '@dreadnought/react/logic';
import * as root from '@dreadnought/react';
import * as unstyled from '@dreadnought/react/unstyled';

const same: [typeof useCollectionReorder, typeof useCollectionReorder] = [
  root.useCollectionReorder,
  unstyled.useCollectionReorder,
];
void same;
const options: UseCollectionReorderOptions<string, number> = {
  collections: [{ id: 'todo', items: [1] }],
  onMove: () => {},
};
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;

export function CustomReorder() {
  const containerProps: ReorderElementProps = { 'aria-label': 'Tasks' };
  const handle = useRef<HTMLButtonElement>(null);
  const reorder = useCollectionReorder(options);
  const typed: UseCollectionReorderResult<string, number> = reorder;
  void typed;
  const exact: [
    Equal<typeof reorder.activeItem, number | undefined>,
    Equal<Parameters<typeof reorder.getHandleProps>[1], number>,
  ] = [true, true];
  void exact;
  return (
    <>
      <p {...reorder.instructionsProps} />
      <section {...reorder.getContainerProps('todo', containerProps)}>
        <article {...reorder.getItemProps('todo', 1)}>
          <button {...reorder.getHandleProps('todo', 1, { ref: handle })}>Item</button>
        </article>
      </section>
      <p {...reorder.statusProps} />
    </>
  );
}
