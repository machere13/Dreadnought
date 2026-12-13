import {
  type FocusEvent,
  type KeyboardEvent,
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import type { TreeKey } from '@dreadnought/core';
import { useAnchoredPopover } from '../../shared/useAnchoredPopover.ts';
import { usePickerForm } from '../../shared/usePickerForm.ts';
import { useTreeSelectViewport } from './useTreeSelectViewport.ts';
import type { TreeSelectAdapterProps, UseTreeSelectResult } from './treeSelect.types.ts';

export function useTreeSelectField<RecordType, Key extends TreeKey>(
  model: UseTreeSelectResult<RecordType, Key>,
  visible: boolean,
  {
    id,
    ref,
    placement = 'bottomLeft',
    autoAdjustOverflow = true,
    required,
    getSelectable,
    ...native
  }: Pick<
    TreeSelectAdapterProps<RecordType, Key>,
    | 'id'
    | 'ref'
    | 'placement'
    | 'autoAdjustOverflow'
    | 'required'
    | 'getSelectable'
    | 'aria-label'
    | 'aria-labelledby'
    | 'form'
  >,
) {
  const generated = useId();
  const fieldId = id ?? generated;
  const popupId = `${fieldId}-tree`;
  const root = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const tree = useRef<HTMLUListElement>(null);
  const focusRequested = useRef(false);
  const revision = useRef(0);
  const current = useRef(model);
  const removedFocus = useRef<Element | null>(null);
  const [nativeInvalid, setNativeInvalid] = useState(false);
  const [nativeLabel, setNativeLabel] = useState('Выбор значения');
  current.current = model;
  useImperativeHandle(ref, () => field.current!);
  useLayoutEffect(() => {
    if (!model.open || native['aria-label'] !== undefined || native['aria-labelledby']) return;
    setNativeLabel(field.current?.labels?.[0]?.textContent ?? 'Выбор значения');
  });
  useLayoutEffect(() => {
    const previous = removedFocus.current;
    removedFocus.current = null;
    if (
      previous &&
      !previous.isConnected &&
      !model.disabled &&
      visible &&
      previous.ownerDocument.activeElement === previous.ownerDocument.body
    )
      field.current?.focus({ preventScroll: true });
  });
  useTreeSelectViewport(model.open && visible, root, popup, autoAdjustOverflow);
  useAnchoredPopover(model.open && visible, root, popup, root.current, true, {
    placement,
    autoAdjustOverflow,
    pointAtCenter: false,
    arrow: false,
  });
  usePickerForm(field, root, {
    form: native.form,
    isDirty: () => false,
    confirm: () => {},
    reset: () => {
      revision.current++;
      focusRequested.current = false;
      setNativeInvalid(false);
      model.reset();
    },
  });
  useLayoutEffect(() => {
    revision.current++;
  }, [model.value, model.open, model.disabled, native.form]);
  useEffect(() => {
    if (model.values.length || !required || model.disabled) setNativeInvalid(false);
  }, [model.values.length, required, model.disabled]);
  useEffect(() => {
    if (!model.open) return;
    const doc = root.current?.ownerDocument;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) current.current.setOpen(false);
    };
    doc?.addEventListener('pointerdown', outside);
    return () => doc?.removeEventListener('pointerdown', outside);
  }, [model.open]);

  function close() {
    revision.current++;
    model.setOpen(false);
    field.current?.focus({ preventScroll: true });
  }
  function choose(key: Key) {
    model.select(key);
    if (
      !model.readOnly &&
      getSelectable?.(model.allRows.find((row) => row.key === key)!.record) !== false
    )
      field.current?.focus({ preventScroll: true });
  }
  function openTree() {
    focusRequested.current = false;
    field.current?.focus({ preventScroll: true });
    model.setOpen(true);
  }
  function remove(key: Key) {
    const active = root.current?.ownerDocument.activeElement;
    removedFocus.current = active && root.current?.contains(active) ? active : null;
    model.remove(key);
  }

  function keyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (
      event.defaultPrevented ||
      event.nativeEvent.isComposing ||
      event.key !== 'Escape' ||
      !model.open
    )
      return;
    event.preventDefault();
    event.stopPropagation();
    close();
  }
  function blur(event: FocusEvent<HTMLDivElement>) {
    if (event.defaultPrevented || root.current?.contains(event.relatedTarget as Node | null))
      return;
    removedFocus.current = null;
    const version = revision.current;
    queueMicrotask(() => {
      const node = root.current;
      if (node && version === revision.current && !node.contains(node.ownerDocument.activeElement))
        current.current.setOpen(false);
    });
  }
  return {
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
  };
}
