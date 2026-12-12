import type { FocusEvent } from 'react';
import { Button, Table } from '@dreadnought/ui/react';

// The application owns its overflow container, including native tables.
export function revealTableFocus(event: FocusEvent<HTMLDivElement>) {
  const target = event.target;
  const Element = event.currentTarget.ownerDocument.defaultView?.HTMLElement;
  if (Element && target instanceof Element && event.currentTarget.contains(target)) {
    target.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  }
}

export function ScrollableTable() {
  return <div style={{ overflowX: 'auto', maxWidth: '100%' }} onFocusCapture={revealTableFocus}>
    <Table>
      <Table.Head><Table.Row><Table.HeaderCell>Name</Table.HeaderCell><Table.HeaderCell>Actions</Table.HeaderCell></Table.Row></Table.Head>
      <Table.Body><Table.Row><Table.Cell>Example</Table.Cell><Table.Cell><Button>Edit</Button></Table.Cell></Table.Row></Table.Body>
    </Table>
  </div>;
}
