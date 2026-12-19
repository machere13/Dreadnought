import { useState } from 'react';
import { getTransferState, type TransferDirection, type TransferSide } from '@dreadnought/core';
import { ButtonActionAdapter } from '../../Controls/Button/ButtonActionAdapter.tsx';
import { CheckboxAdapter } from '../Checkbox/index.ts';
import { InputAdapter } from '../Input/index.ts';
import { TransferPanel } from './TransferPanel.tsx';
import type { TransferAdapterProps, TransferControls, TransferLabels } from './transfer.types.ts';

const defaultLabels: TransferLabels = {
  sourceTitle: 'Доступные',
  targetTitle: 'Выбранные',
  search: 'Поиск',
  add: 'Добавить выбранные',
  remove: 'Убрать выбранные',
  empty: 'Нет записей',
  noResults: 'Ничего не найдено',
  formatCount: ({ selected, visible, total }) =>
    `Отмечено ${selected}, показано ${visible} из ${total}`,
};

const defaultControls: TransferControls = {
  Search: InputAdapter,
  Checkbox: CheckboxAdapter,
  Action: ButtonActionAdapter,
};

export function TransferAdapter({
  items,
  value,
  onValueChange,
  labels,
  controls,
  ...props
}: TransferAdapterProps) {
  const [query, setQuery] = useState({ source: '', target: '' });
  const [selected, setSelected] = useState<Record<TransferSide, string[]>>({
    source: [],
    target: [],
  });
  const state = getTransferState({ items, value, query, selected });
  const messages = { ...defaultLabels, ...labels };
  const components = { ...defaultControls, ...controls };

  function move(side: TransferSide, direction: TransferDirection) {
    const change = state.getChange(direction);
    if (!change) return;
    const moved = new Set(change.keys);
    setSelected((previous) => ({
      ...previous,
      [side]: previous[side].filter((id) => !moved.has(id)),
    }));
    onValueChange(change.value, { direction, keys: change.keys });
  }

  return (
    <div role="group" {...props} data-ui="transfer">
      <div data-slot="panels">
        {(
          [
            { side: 'source', title: messages.sourceTitle, action: messages.add, direction: 'add' },
            {
              side: 'target',
              title: messages.targetTitle,
              action: messages.remove,
              direction: 'remove',
            },
          ] as const
        ).map(({ side, title, action, direction }) => (
          <TransferPanel
            key={side}
            title={title}
            direction={direction}
            action={action}
            query={query[side]}
            panel={state[side]}
            controls={components}
            labels={messages}
            onQueryChange={(search) => setQuery((previous) => ({ ...previous, [side]: search }))}
            onCheck={(id, checked) => {
              setSelected((previous) => ({
                ...previous,
                [side]: checked
                  ? [...previous[side], id]
                  : previous[side].filter((key) => key !== id),
              }));
            }}
            onMove={() => move(side, direction)}
          />
        ))}
      </div>
    </div>
  );
}
