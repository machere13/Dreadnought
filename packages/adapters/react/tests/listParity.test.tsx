import { cleanup, render } from '@testing-library/react';
import { afterEach, it } from 'vitest';
import { ListAdapter } from '../src/unstyled.ts';
import { verifyList, groupFor, keyFor } from '../../tests/listParity.mjs';
afterEach(cleanup);
it('retains grouped records during refresh', async () => {
  const view = render(<div />);
  await verifyList(view.container, (items: { id: string; label: string }[], loading: boolean) =>
    view.rerender(
      <ListAdapter
        items={items}
        loading={loading}
        getKey={keyFor}
        getGroup={groupFor}
        renderItem={(item) => item.label}
        renderDescription={(_, i) => String(i)}
        loadingContent="Busy"
        emptyContent="Empty"
      />,
    ),
  );
});
