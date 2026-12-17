import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { getCommandPaletteState } from '@dreadnought/core';
import type { CommandPaletteFilter, CommandPaletteItem } from '@dreadnought/core';
import { ModalAdapter } from '../Modal/ModalAdapter.tsx';
import type { ModalAdapterProps } from '../Modal/ModalAdapter.tsx';

export interface CommandPaletteAdapterProps {
  title: string;
  inputLabel?: string;
  placeholder?: string;
  resultsLabel?: string;
  closeLabel?: string;
  closeIcon?: ReactNode;
  items: readonly CommandPaletteItem[];
  query?: string;
  defaultQuery?: string;
  onQueryChange?: (query: string) => void;
  filter?: CommandPaletteFilter;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onSelect: (item: CommandPaletteItem) => void;
  shortcut?: boolean;
  loading?: boolean;
  loadingContent?: ReactNode;
  emptyContent?: ReactNode;
  className?: string;
  children: ModalAdapterProps['children'];
}

function isComposing(event: globalThis.KeyboardEvent) {
  return event.isComposing || event.keyCode === 229;
}

export function CommandPaletteAdapter({
  title,
  inputLabel = title,
  placeholder,
  resultsLabel = 'Результаты',
  closeLabel = 'Закрыть',
  closeIcon,
  items,
  query: controlledQuery,
  defaultQuery = '',
  onQueryChange,
  filter,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  onSelect,
  shortcut = false,
  loading = false,
  loadingContent = 'Загрузка…',
  emptyContent = 'Ничего не найдено',
  className,
  children,
}: CommandPaletteAdapterProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [internalQuery, setInternalQuery] = useState(defaultQuery);
  const [active, setActive] = useState<{ query: string; value: string }>();
  const open = controlledOpen ?? internalOpen;
  const query = controlledQuery ?? internalQuery;
  const state = getCommandPaletteState({
    items,
    query,
    filter,
    activeValue: active?.query === query ? active.value : undefined,
  });
  const resultId = id + '-results';
  const optionIds = new Map(
    state.items.map((item, index) => [item.value, id + '-option-' + index]),
  );

  function requestOpen(next: boolean) {
    if (next === open) return;
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  }

  useEffect(() => {
    if (open) inputRef.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => setActive(undefined), [open, query]);

  useEffect(() => {
    const owner = inputRef.current?.ownerDocument;
    if (!shortcut || !owner) return;

    function onShortcut(event: globalThis.KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.repeat ||
        isComposing(event) ||
        open ||
        event.altKey ||
        event.shiftKey ||
        (!event.ctrlKey && !event.metaKey) ||
        event.key.toLowerCase() !== 'k' ||
        owner?.querySelector('dialog[open]')
      )
        return;

      event.preventDefault();
      if (controlledOpen === undefined) setInternalOpen(true);
      onOpenChange?.(true);
    }

    owner.addEventListener('keydown', onShortcut);
    return () => owner.removeEventListener('keydown', onShortcut);
  }, [shortcut, open, controlledOpen, onOpenChange]);

  function select(item: CommandPaletteItem | undefined, close: () => void) {
    if (!item || item.disabled) return;
    close();
    onSelect(item);
  }

  function handleInputKey(event: KeyboardEvent<HTMLInputElement>, close: () => void) {
    if (
      event.defaultPrevented ||
      isComposing(event.nativeEvent) ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    )
      return;

    if (event.key === 'Enter') {
      event.preventDefault();
      if (!event.repeat) select(state.activeItem, close);
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;

    const value = state.navigate(event.key === 'ArrowDown' ? 'next' : 'previous');
    const optionId = value === undefined ? undefined : optionIds.get(value);
    if (value === undefined || !optionId) return;

    event.preventDefault();
    setActive({ query, value });
    event.currentTarget.ownerDocument
      .getElementById(optionId)
      ?.scrollIntoView?.({ block: 'nearest' });
  }

  return (
    <ModalAdapter
      className={className}
      open={open}
      onOpenChange={requestOpen}
      aria-labelledby={id + '-title'}
      onKeyDown={(event) => {
        if (event.defaultPrevented || event.key !== 'Escape' || isComposing(event.nativeEvent))
          return;
        event.preventDefault();
        requestOpen(false);
      }}
      content={({ close }) => (
        <div data-slot="palette">
          <h2 id={id + '-title'} data-slot="title">
            {title}
          </h2>
          <div data-slot="controls">
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-label={inputLabel}
              aria-autocomplete="list"
              aria-controls={resultId}
              aria-expanded={open && state.items.length > 0}
              aria-activedescendant={
                open && state.activeItem ? optionIds.get(state.activeItem.value) : undefined
              }
              autoComplete="off"
              placeholder={placeholder}
              value={query}
              onChange={(event) => {
                const next = event.target.value;
                if (controlledQuery === undefined) setInternalQuery(next);
                onQueryChange?.(next);
              }}
              onKeyDown={(event) => handleInputKey(event, close)}
              data-slot="query"
            />
            <button type="button" onClick={close} data-slot="close" aria-label={closeLabel}>
              {closeIcon ?? closeLabel}
            </button>
          </div>
          <div data-slot="results">
            {loading && (
              <div role="status" data-slot="status">
                {loadingContent}
              </div>
            )}
            {!loading && !state.items.length && <div data-slot="status">{emptyContent}</div>}
            <div
              id={resultId}
              role="listbox"
              aria-label={resultsLabel}
              aria-busy={loading}
              hidden={!state.items.length}
            >
              {[...state.groups].map(([group, entries], index) => {
                const groupId = id + '-group-' + index;
                return (
                  <div
                    key={index}
                    role={group ? 'group' : 'presentation'}
                    aria-labelledby={group ? groupId : undefined}
                  >
                    {!!group && (
                      <div id={groupId} data-slot="group-label">
                        {group}
                      </div>
                    )}
                    {entries.map((item) => {
                      const Option = item.href && !item.disabled ? 'a' : 'div';
                      return (
                        <Option
                          href={Option === 'a' ? item.href : undefined}
                          tabIndex={Option === 'a' ? -1 : undefined}
                          key={item.value}
                          id={optionIds.get(item.value)}
                          role="option"
                          aria-selected={item.value === state.activeItem?.value}
                          aria-disabled={item.disabled || undefined}
                          data-slot="option"
                          onMouseDown={(event) => event.preventDefault()}
                          onMouseMove={() => {
                            if (!item.disabled && item.value !== state.activeItem?.value) {
                              setActive({ query, value: item.value });
                            }
                          }}
                          onClick={(event) => {
                            if (event.defaultPrevented) return;
                            if (
                              item.href &&
                              (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
                            )
                              return;
                            event.preventDefault();
                            select(item, close);
                          }}
                        >
                          <span data-slot="label">{item.label}</span>
                          {item.description && (
                            <span data-slot="description">{item.description}</span>
                          )}
                        </Option>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    >
      {(trigger) =>
        children({ ...trigger, 'aria-keyshortcuts': shortcut ? 'Control+K Meta+K' : undefined })
      }
    </ModalAdapter>
  );
}
