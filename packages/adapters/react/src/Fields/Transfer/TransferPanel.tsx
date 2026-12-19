import { useId, useRef } from 'react';
import type { TransferPanelState } from '@dreadnought/core';
import type { TransferControls, TransferLabels } from './transfer.types.ts';

type TransferPanelProps = {
  title: string;
  direction: 'add' | 'remove';
  action: string;
  query: string;
  panel: TransferPanelState;
  labels: TransferLabels;
  controls: TransferControls;
  onQueryChange: (query: string) => void;
  onCheck: (id: string, checked: boolean) => void;
  onMove: () => void;
};

export function TransferPanel({
  title,
  direction,
  action,
  query,
  panel,
  labels,
  controls: { Search, Checkbox, Action },
  onQueryChange,
  onCheck,
  onMove,
}: TransferPanelProps) {
  const titleId = useId();
  const search = useRef<HTMLInputElement>(null);
  const selected = new Set(panel.selectedKeys);

  return (
    <section aria-labelledby={titleId} data-slot="panel">
      <div id={titleId} data-slot="title">
        {title}
      </div>
      <div role="status" data-slot="count">
        {labels.formatCount({
          selected: selected.size,
          visible: panel.items.length,
          total: panel.total,
        })}
      </div>
      <Search
        ref={search}
        type="search"
        aria-label={labels.search + ' — ' + title}
        placeholder={labels.search}
        value={query}
        onChange={(event) => onQueryChange(event.currentTarget.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && !event.nativeEvent.isComposing) event.preventDefault();
        }}
      />
      <div data-slot="entries">
        {panel.items.length ? (
          <ul role="list" data-slot="list">
            {panel.items.map(({ id, label, description, disabled }) => (
              <li key={id} data-slot="entry">
                <Checkbox
                  disabled={disabled}
                  checked={selected.has(id)}
                  onChange={(event) => onCheck(id, event.currentTarget.checked)}
                >
                  <span data-slot="entry-label">{label}</span>
                  {description && <span data-slot="entry-description">{description}</span>}
                </Checkbox>
              </li>
            ))}
          </ul>
        ) : (
          <div data-slot="empty">{panel.total ? labels.noResults : labels.empty}</div>
        )}
      </div>
      <div data-slot="footer">
        <Action
          type="button"
          data-direction={direction}
          disabled={selected.size === 0}
          onClick={() => {
            onMove();
            search.current?.focus();
          }}
        >
          {action}
        </Action>
      </div>
    </section>
  );
}
