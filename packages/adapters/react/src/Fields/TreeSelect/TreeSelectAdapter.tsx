import { useContext } from 'react';
import { useTreeSelectField } from './useTreeSelectField.ts';
import type { TreeKey } from '@dreadnought/core';
import { OverlayVisibilityContext } from '../../shared/OverlayVisibilityContext.ts';
import { CheckboxAdapter } from '../Checkbox/CheckboxAdapter.tsx';
import { useTreeSelect } from './useTreeSelect.ts';
import { TreeSelectPanel } from './TreeSelectPanel.tsx';
import type { TreeSelectAdapterProps, UseTreeSelectOptions } from './treeSelect.types.ts';
import { renderTreeSelectTags } from './renderTreeSelectTags.tsx';

export function TreeSelectAdapter<RecordType, Key extends TreeKey>({
  records,
  getKey,
  getChildren,
  getLabel,
  getDisabled,
  getCheckDisabled,
  getSelectable,
  value,
  defaultValue,
  onValueChange,
  multiple,
  checkStrictly,
  expandedKeys,
  defaultExpandedKeys,
  onExpandedKeysChange,
  showSearch,
  open,
  defaultOpen,
  onOpenChange,
  disabled,
  readOnly,
  required,
  invalid,
  allowClear = true,
  placement,
  autoAdjustOverflow,
  emptyContent,
  tagRender,
  slotClassNames = {},
  renderField = (props) => <input {...props} />,
  renderAction = ({ action, ...props }) => <button {...props} />,
  renderSelectionMark,
  renderCheckbox = (props) => <CheckboxAdapter {...props} />,
  renderLabel,
  className,
  style,
  ref,
  id,
  name,
  onKeyDown,
  onBlur,
  onClick,
  onInvalid,
  ...native
}: TreeSelectAdapterProps<RecordType, Key>) {
  const visible = useContext(OverlayVisibilityContext);
  const model = useTreeSelect({
    records,
    getKey,
    getChildren,
    getLabel,
    getDisabled,
    getCheckDisabled,
    getSelectable,
    value,
    defaultValue,
    onValueChange,
    multiple,
    checkStrictly,
    expandedKeys,
    defaultExpandedKeys,
    onExpandedKeysChange,
    showSearch,
    open,
    defaultOpen,
    onOpenChange,
    disabled: disabled || !visible,
    readOnly,
    required,
    invalid,
    allowClear,
  } as UseTreeSelectOptions<RecordType, Key>);
  const {
    fieldId,
    popupId,
    root,
    field,
    popup,
    tree,
    focusRequested,
    nativeInvalid,
    setNativeInvalid,
    nativeLabel,
    close,
    choose,
    openTree,
    remove,
    blur,
    keyDown,
  } = useTreeSelectField(model, visible, {
    id,
    ref,
    placement,
    autoAdjustOverflow,
    required,
    getSelectable,
    form: native.form,
    'aria-label': native['aria-label'],
    'aria-labelledby': native['aria-labelledby'],
  });
  const panelOptions = {
    records,
    getKey,
    getChildren,
    getLabel,
    getDisabled,
    getCheckDisabled,
    getSelectable,
    renderAction,
    renderSelectionMark,
    renderCheckbox,
    renderLabel,
    emptyContent,
    slotClassNames,
    'aria-label': native['aria-label'] ?? (native['aria-labelledby'] ? undefined : nativeLabel),
    'aria-labelledby': native['aria-labelledby'],
  } as TreeSelectAdapterProps<RecordType, Key>;
  return (
    <div
      ref={root}
      data-ui="tree-select"
      data-disabled={model.disabled || undefined}
      data-invalid={
        model.invalid ||
        nativeInvalid ||
        (native['aria-invalid'] !== undefined &&
          native['aria-invalid'] !== false &&
          native['aria-invalid'] !== 'false') ||
        undefined
      }
      className={[className, slotClassNames.root].filter(Boolean).join(' ')}
      style={style}
      onKeyDown={keyDown}
      onBlur={blur}
    >
      <div data-slot="field" className={slotClassNames.field}>
        <div data-slot="selection" className={slotClassNames.selection}>
          {model.multiple &&
            renderTreeSelectTags(model, {
              tagRender,
              getDisabled,
              getCheckDisabled,
              renderAction,
              slotClassNames,
              remove,
            })}
          {renderField({
            ...native,
            placeholder: model.multiple && model.tags.length > 0 ? undefined : native.placeholder,
            id: fieldId,
            ref: (node) => {
              field.current = node;
            },
            type: 'text',
            role: 'combobox',
            autoComplete: native.autoComplete ?? 'off',
            value:
              showSearch && model.open && !model.readOnly
                ? model.searchValue
                : model.multiple
                  ? ''
                  : (model.tags[0]?.label ?? ''),
            disabled: model.disabled,
            readOnly: model.readOnly || !showSearch,
            'aria-expanded': model.open,
            'aria-haspopup': 'tree',
            'aria-controls': model.open ? popupId : undefined,
            'aria-required': required || native['aria-required'],
            'aria-invalid': model.invalid || nativeInvalid || native['aria-invalid'],
            onChange: (event) => model.setSearch(event.target.value),
            onBlur,
            onClick: (event) => {
              onClick?.(event);
              if (!event.defaultPrevented) openTree();
            },
            onKeyDown: (event) => {
              onKeyDown?.(event);
              if (event.defaultPrevented || event.nativeEvent.isComposing || model.disabled) return;
              if (event.key !== 'ArrowDown' || event.ctrlKey || event.metaKey || event.shiftKey)
                return;
              event.preventDefault();
              if (model.open) {
                const first = tree.current?.querySelector<HTMLElement>(
                  '[role="treeitem"][tabindex="0"]',
                );
                (first ?? tree.current)?.focus({ preventScroll: true });
              } else {
                focusRequested.current = true;
                model.setOpen(true);
              }
            },
          })}
        </div>
        <div data-slot="actions" className={slotClassNames.actions}>
          {allowClear &&
            model.values.length > 0 &&
            !model.readOnly &&
            renderAction({
              action: 'clear',
              type: 'button',
              'aria-label': 'Очистить выбор',
              disabled: model.disabled,
              onClick: () => {
                model.clear();
                field.current?.focus({ preventScroll: true });
              },
              children: '×',
            })}
          {renderAction({
            action: 'toggle',
            type: 'button',
            'aria-label': 'Открыть дерево',
            'aria-expanded': model.open,
            'aria-haspopup': 'tree',
            disabled: model.disabled,
            onClick: () => {
              if (model.open) close();
              else openTree();
            },
            children: '⌄',
          })}
        </div>
      </div>
      <select
        aria-hidden="true"
        tabIndex={-1}
        form={native.form}
        required={required && !readOnly}
        disabled={model.disabled}
        value={model.values.length ? 'selected' : ''}
        onChange={() => {}}
        style={{ position: 'absolute', width: 1, height: 1, opacity: 0, pointerEvents: 'none' }}
        onInvalid={(event) => {
          event.preventDefault();
          setNativeInvalid(true);
          field.current?.focus({ preventScroll: true });
          if (field.current) {
            const forwarded = { ...event, currentTarget: field.current, target: field.current };
            onInvalid?.(forwarded);
          }
        }}
      >
        <option value="" />
        <option value="selected" />
      </select>
      {name !== undefined &&
        model.values.map((key) => (
          <input
            key={`${typeof key}:${key}`}
            type="hidden"
            name={name}
            form={native.form}
            value={String(key)}
            disabled={model.disabled}
          />
        ))}
      {model.open && visible && (
        <div
          ref={popup}
          id={popupId}
          popover="manual"
          data-slot="popup"
          className={slotClassNames.popup}
          style={{ position: 'fixed', inset: 'auto', margin: 0, boxSizing: 'border-box' }}
        >
          <div data-slot="viewport" className={slotClassNames.viewport}>
            <TreeSelectPanel
              model={model}
              options={panelOptions}
              tree={tree}
              focusRequested={focusRequested}
              choose={choose}
            />
          </div>
        </div>
      )}
    </div>
  );
}
