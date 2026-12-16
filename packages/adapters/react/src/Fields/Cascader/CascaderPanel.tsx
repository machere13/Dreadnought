import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { getCollectionNavigation, type CascaderOption } from '@dreadnought/core';
import type { useCascader } from './useCascader.ts';
import type { CascaderAdapterProps } from './CascaderAdapter.tsx';

type PanelProps = Pick<
  CascaderAdapterProps,
  'renderSelectionMark' | 'optionRender' | 'nextIndicator' | 'emptyContent'
> & {
  model: ReturnType<typeof useCascader>;
  close: () => void;
};

export function CascaderPanel({
  model,
  close,
  optionRender,
  renderSelectionMark,
  nextIndicator,
  emptyContent,
}: PanelProps) {
  const root = useRef<HTMLDivElement>(null);
  const [stops, setStops] = useState<string[]>([]);
  const pending = useRef<number | null>(null);
  function focus(level: number, index?: number) {
    const column = root.current?.children[level];
    if (!column) return;
    const node =
      index === undefined
        ? column.querySelector<HTMLButtonElement>('button[tabindex="0"]')
        : column.querySelectorAll('button')[index];
    node?.focus({ preventScroll: true });
  }
  useLayoutEffect(() => {
    if (pending.current === null) return;
    focus(pending.current);
    pending.current = null;
  });
  function activate(level: number, option: CascaderOption) {
    setStops((previous) => [...previous.slice(0, level), option.value]);
    if (model.choose(level, option.value)) close();
    else if (option.children?.length) pending.current = level + 1;
  }
  function navigate(
    event: KeyboardEvent<HTMLButtonElement>,
    level: number,
    option: CascaderOption,
  ) {
    if (
      event.defaultPrevented ||
      event.nativeEvent.isComposing ||
      event.altKey ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey
    )
      return;
    if (event.key === 'ArrowLeft' && level > 0) {
      event.preventDefault();
      focus(level - 1);
      return;
    }
    if (event.key === 'ArrowRight' && option.children?.length) {
      event.preventDefault();
      activate(level, option);
      return;
    }
    const column = model.columns[level];
    const next = getCollectionNavigation(column, option.value, event.key);
    if (next === undefined) return;
    event.preventDefault();
    focus(
      level,
      column.findIndex((item) => item.value === next),
    );
  }
  if (!model.columns[0].length) return <div role="status">{emptyContent}</div>;
  return (
    <div ref={root} data-slot="columns">
      {model.columns.map((column, level) => {
        const current = model.path[level];
        const tabStop =
          column.find((item) => !item.disabled && item.value === stops[level]) ??
          current ??
          column.find((item) => !item.disabled);
        return (
          <div
            key={JSON.stringify(model.path.slice(0, level).map((item) => item.value))}
            role="listbox"
            aria-label={model.path[level - 1]?.label ?? 'Первый уровень'}
          >
            {column.map((option) => (
              <button
                key={option.value}
                type="button"
                role="option"
                tabIndex={option === tabStop ? 0 : -1}
                aria-selected={current === option}
                disabled={option.disabled}
                aria-label={option.label}
                onFocus={(event) => {
                  event.currentTarget.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
                  setStops((previous) => {
                    const next = previous.slice();
                    next[level] = option.value;
                    return next;
                  });
                }}
                onKeyDown={(event) => navigate(event, level, option)}
                onClick={() => activate(level, option)}
              >
                <span>{optionRender ? optionRender(option, level) : option.label}</span>
                {option.children?.length ? (
                  <span data-slot="next" aria-hidden="true">
                    {nextIndicator}
                  </span>
                ) : (
                  renderSelectionMark?.(current === option)
                )}
              </button>
            ))}
          </div>
        );
      })}
    </div>
  );
}
