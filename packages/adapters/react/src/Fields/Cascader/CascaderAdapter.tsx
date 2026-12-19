import { useLayoutEffect, useRef, useState, type CSSProperties, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import type { CascaderOption } from '@dreadnought/core';
import { PopoverAdapter } from '../../Overlays/Popover/PopoverAdapter.tsx';
import type { UsePopoverOptions } from '../../Overlays/Popover/usePopover.ts';
import { usePickerForm } from '../../shared/usePickerForm.ts';
import { useCascader, type UseCascaderOptions } from './useCascader.ts';
import { CascaderPanel } from './CascaderPanel.tsx';

export type CascaderAdapterProps = UseCascaderOptions &
  Omit<UsePopoverOptions, 'arrow'> &
  Pick<ComponentPropsWithoutRef<'div'>, 'className' | 'style'> & {
    'aria-label'?: string;
    'aria-labelledby'?: string;
    id?: string;
    name?: string;
    form?: string;
    placeholder?: string;
    allowClear?: boolean;
    clearLabel?: string;
    invalid?: boolean;
    emptyContent?: ReactNode;
    optionRender?: (option: CascaderOption, level: number) => ReactNode;
    displayRender?: (path: readonly CascaderOption[]) => ReactNode;
    popupClassName?: string;
    indicator?: ReactNode;
    renderSelectionMark?: (selected: boolean) => ReactNode;
    nextIndicator?: ReactNode;
    clearContent?: ReactNode;
  };

export function CascaderAdapter({
  options,
  value,
  defaultValue,
  onValueChange,
  disabled,
  open,
  defaultOpen,
  onOpenChange,
  placement = 'bottomLeft',
  autoAdjustOverflow,
  className,
  style,
  popupClassName,
  id,
  name,
  form,
  invalid,
  'aria-label': label,
  'aria-labelledby': labelledBy,
  placeholder = 'Выберите значение',
  allowClear = true,
  clearLabel = 'Очистить выбор',
  emptyContent = 'Нет вариантов',
  indicator = '▾',
  renderSelectionMark,
  nextIndicator = '›',
  clearContent = '×',
  optionRender,
  displayRender,
}: CascaderAdapterProps) {
  const model = useCascader({ options, value, defaultValue, onValueChange, disabled });
  const root = useRef<HTMLDivElement>(null);
  const [fieldWidth, setFieldWidth] = useState<number>();
  useLayoutEffect(() => {
    const field = root.current;
    if (!field) return;
    const measure = () => setFieldWidth(field.offsetWidth);
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(field);
    return () => observer.disconnect();
  }, []);
  const input = useRef<HTMLInputElement>(null);

  const text = model.selected.length
    ? model.selected.map((item) => item.label).join(' / ')
    : model.value.join(' / ');
  usePickerForm(input, root, { form, isDirty: () => false, confirm: () => {}, reset: model.reset });
  useLayoutEffect(() => {
    if (open === false || disabled) model.cancel();
  }, [open, disabled]);
  return (
    <div
      ref={root}
      className={className}
      style={style}
      data-ui="cascader"
      data-disabled={disabled || undefined}
      data-invalid={invalid || undefined}
    >
      <PopoverAdapter
        open={open}
        defaultOpen={defaultOpen}
        disabled={disabled}
        onOpenChange={(next) => {
          if (!next && open === undefined) model.cancel();
          onOpenChange?.(next);
        }}
        placement={placement}
        autoAdjustOverflow={autoAdjustOverflow}
        arrow={false}
        className={popupClassName}
        style={fieldWidth ? ({ '--cascader-field-width': `${fieldWidth}px` } as CSSProperties) : undefined}
        aria-label={label ?? placeholder}
        content={({ close }) => (
          <CascaderPanel
            model={model}
            close={close}
            optionRender={optionRender}
            nextIndicator={nextIndicator}
            renderSelectionMark={renderSelectionMark}
            emptyContent={emptyContent}
          />
        )}
      >
        {(props) => (
          <button
            {...props}
            type="button"
            id={id ?? props.id}

            disabled={disabled}
            data-slot="trigger"
            aria-invalid={invalid}
            aria-label={label}
            aria-labelledby={labelledBy}
            aria-description={text || placeholder}
            onKeyDown={(event) => {
              if (
                event.key === 'ArrowDown' &&
                !props['aria-expanded'] &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault();
                event.currentTarget.click();
              }
            }}
          >
            <span data-slot="value" data-empty={!model.value.length || undefined}>
              {model.selected.length && displayRender
                ? displayRender(model.selected)
                : text || placeholder}
            </span>
            <span data-slot="indicator" aria-hidden="true">
              {indicator}
            </span>
          </button>
        )}
      </PopoverAdapter>
      {allowClear && model.value.length > 0 && (
        <button
          type="button"
          data-slot="clear"
          disabled={disabled}
          aria-label={clearLabel}
          onClick={() => {
            root.current
              ?.querySelector<HTMLButtonElement>('[data-slot="trigger"]')
              ?.focus({ preventScroll: true });
            model.clear();
          }}
        >
          {clearContent}
        </button>
      )}
      <input ref={input} type="hidden" form={form} />
      {name &&
        model.selected.map((item, index) => (
          <input
            key={index}
            type="hidden"
            form={form}
            name={name}
            disabled={disabled}
            value={item.value}
          />
        ))}
    </div>
  );
}
