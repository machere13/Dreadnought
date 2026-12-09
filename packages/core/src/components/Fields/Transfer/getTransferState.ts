export type TransferItem = {
  id: string;
  label: string;
  description?: string;
  disabled?: boolean;
};

export type TransferSide = 'source' | 'target';
export type TransferDirection = 'add' | 'remove';

export type TransferStateOptions = {
  items: readonly TransferItem[];
  value: readonly string[];
  query?: Partial<Record<TransferSide, string>>;
  selected?: Partial<Record<TransferSide, readonly string[]>>;
};

export type TransferPanelState = {
  items: TransferItem[];
  selectedKeys: string[];
  total: number;
};

export type TransferChange = {
  direction: TransferDirection;
  keys: string[];
  value: string[];
};

function getPanel(
  items: TransferItem[],
  query: string,
  selected: readonly string[] = [],
): TransferPanelState {
  const match = query.trim().toLowerCase();
  const visible = match
    ? items.filter(({ label, description }) =>
        [label, description].some((text) => text?.toLowerCase().includes(match)),
      )
    : items;
  const marked = new Set(selected);
  const selectedKeys = visible
    .filter(({ id, disabled }) => !disabled && marked.has(id))
    .map(({ id }) => id);
  return { items: visible, selectedKeys, total: items.length };
}

export function getTransferState({ items, value, query, selected }: TransferStateOptions) {
  const membership = new Set(value);
  const ids = new Set<string>();
  const panels: Record<TransferSide, TransferItem[]> = { source: [], target: [] };
  for (const item of items) {
    if (ids.has(item.id)) throw new TypeError('Transfer item ids must be unique: ' + item.id);
    ids.add(item.id);
    panels[membership.has(item.id) ? 'target' : 'source'].push(item);
  }

  const source = getPanel(panels.source, query?.source ?? '', selected?.source);
  const target = getPanel(panels.target, query?.target ?? '', selected?.target);

  function getChange(direction: TransferDirection): TransferChange | undefined {
    const keys = direction === 'add' ? source.selectedKeys : target.selectedKeys;
    if (keys.length === 0) return undefined;
    const next = new Set(membership);
    for (const key of keys) {
      if (direction === 'add') next.add(key);
      else next.delete(key);
    }
    return { value: [...next], keys: [...keys], direction };
  }

  return { source, target, getChange };
}
