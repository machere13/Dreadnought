import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { getDraftTransition } from '@dreadnought/core';
import type { UseInlineEditOptions, UseInlineEditResult } from './inlineEdit.types.ts';

export function useInlineEdit<Value>(
  options: UseInlineEditOptions<Value>,
): UseInlineEditResult<Value> {
  const id = useId();
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLElement>(null);
  const editor = useRef<HTMLElement>(null);
  const latest = useRef(options);
  const mounted = useRef(false);
  const base = useRef(options.value);
  const request = useRef<AbortController | null>(null);
  const focus = useRef<'editor' | 'preview' | null>(null);
  const [state, render] = useState({
    editing: false,
    draft: options.value,
    pending: false,
    error: undefined as string | undefined,
  });
  const current = useRef(state);
  function update(next: typeof state) {
    current.current = next;
    render(next);
  }
  function invalidate() {
    request.current?.abort();
    request.current = null;
  }
  function canFocus() {
    const doc = root.current?.ownerDocument;
    return Boolean(
      doc && (doc.activeElement === doc.body || root.current?.contains(doc.activeElement)),
    );
  }
  function close(restoreFocus = true) {
    invalidate();
    focus.current = restoreFocus && canFocus() ? 'preview' : null;
    const next = getDraftTransition(
      latest.current.value,
      { type: 'cancel' },
      { format: (value) => value },
    );
    update({ editing: false, draft: next.draft, pending: false, error: undefined });
  }
  useLayoutEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      invalidate();
    };
  }, []);
  useLayoutEffect(() => {
    latest.current = options;
    const equal = options.isEqual ?? Object.is;
    if (current.current.editing && (options.disabled || !equal(base.current, options.value))) {
      close(!options.disabled);
    }
    const target = focus.current;
    const node = target === 'editor' ? editor.current : preview.current;
    if (options.disabled || (target === 'preview' && !canFocus())) focus.current = null;
    else if (target && node) {
      focus.current = null;
      node.focus({ preventScroll: true });
    }
  });
  function begin() {
    if (!mounted.current || latest.current.disabled || current.current.editing) return;
    invalidate();
    base.current = latest.current.value;
    focus.current = 'editor';
    update({ editing: true, draft: base.current, pending: false, error: undefined });
  }
  function setDraft(draft: Value) {
    if (!mounted.current || latest.current.disabled || !current.current.editing) return;
    invalidate();
    const next = getDraftTransition(
      latest.current.value,
      { type: 'edit', draft },
      { format: (value) => value },
    );
    update({ ...current.current, draft: next.draft, pending: false, error: undefined });
  }
  async function confirm() {
    if (
      !mounted.current ||
      latest.current.disabled ||
      !current.current.editing ||
      current.current.pending
    )
      return false;
    const draft = current.current.draft;
    const controller = new AbortController();
    request.current = controller;
    update({ ...current.current, pending: true, error: undefined });
    let error: string | undefined;
    try {
      error = await latest.current.validate?.(draft, { signal: controller.signal });
    } catch {
      error = 'Не удалось проверить значение. Повторите попытку.';
    }
    if (!mounted.current || request.current !== controller || controller.signal.aborted)
      return false;
    request.current = null;
    if (error) {
      focus.current = canFocus() ? 'editor' : null;
      update({ ...current.current, pending: false, error });
      return false;
    }
    const next = getDraftTransition(
      latest.current.value,
      { type: 'confirm', value: draft },
      {
        format: (value) => value,
        controlled: true,
        isEqual: latest.current.isEqual,
      },
    );
    close();
    if (next.changed) latest.current.onValueChange(draft);
    return true;
  }
  function cancel() {
    if (mounted.current && current.current.editing) close();
  }
  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (
      event.defaultPrevented ||
      event.nativeEvent.isComposing ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.shiftKey ||
      event.target !== editor.current ||
      !current.current.editing
    )
      return;
    if (event.key === 'Escape') {
      event.preventDefault();
      cancel();
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      void confirm();
    }
  }
  return {
    ...state,
    begin,
    setDraft,
    confirm,
    cancel,
    rootProps: {
      ref: (node) => {
        root.current = node;
      },
      onKeyDown,
    },
    previewProps: {
      ref: (node) => {
        preview.current = node;
      },
      type: 'button',
      disabled: options.disabled,
      onClick: (event) => {
        if (!event.defaultPrevented) begin();
      },
    },
    editorProps: {
      ref: (node) => {
        editor.current = node;
      },
      'aria-invalid': Boolean(state.error) || undefined,
      'aria-busy': state.pending || undefined,
      'aria-describedby': state.error ? id : undefined,
    },
    confirmProps: {
      type: 'button',
      disabled: options.disabled || state.pending || !state.editing,
      onClick: (event) => {
        if (!event.defaultPrevented) void confirm();
      },
    },
    cancelProps: {
      type: 'button',
      disabled: options.disabled || !state.editing,
      onClick: (event) => {
        if (!event.defaultPrevented) cancel();
      },
    },
    errorProps: { id, role: 'alert' },
  };
}
