import {
  applyMarkdownCommand,
  getHistoryState,
  isContinuousMarkdownInput,
} from '@dreadnought/core';
import type { HistoryState, MarkdownCommand, MarkdownDocument } from '@dreadnought/core';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { handleMarkdownShortcut } from './markdownShortcuts.ts';
import { useMarkdownNativeEvents } from './useMarkdownNativeEvents.ts';
import { markdownTransfer } from './markdownTransfer.ts';
import { useTextArea } from '../TextArea/useTextArea.ts';
import type {
  MarkdownEditorPreview,
  UseMarkdownEditorOptions,
  UseMarkdownEditorResult,
} from './markdownEditor.types.ts';
import { baseline, recordDocument, sameSelection, snapshot } from './markdownHistory.ts';
import { useMarkdownImageUpload } from './useMarkdownImageUpload.ts';

import { readSelection, useMarkdownHistory, useMarkdownHistorySync } from './useMarkdownHistory.ts';
const normalize = (text: string) => text.replace(/\r\n?/g, '\n');

export function useMarkdownEditor({
  value: controlledValue,
  defaultValue = '',
  onValueChange,
  onChange,
  onSelect,
  onKeyDown,
  onCompositionStart,
  onCompositionEnd,
  onBeforeInput,
  onBlur,
  onPaste,
  onDrop,
  onDragOver,
  historyLimit = 100,
  preview: controlledPreview,
  defaultPreview = 'edit',
  onPreviewChange,
  uploadImage,
  ...options
}: UseMarkdownEditorOptions = {}): UseMarkdownEditorResult {
  if (!Number.isSafeInteger(historyLimit) || historyLimit <= 0) {
    throw new RangeError('History limit must be a positive safe integer');
  }
  const initial = useRef(normalize(defaultValue));
  const [internal, setInternal] = useState(initial.current);
  const value = controlledValue === undefined ? internal : normalize(controlledValue);
  const controlled = controlledValue !== undefined;
  const [internalPreview, setInternalPreview] = useState(defaultPreview);
  const preview = controlledPreview ?? internalPreview;
  if (!['edit', 'preview', 'live'].includes(preview)) {
    throw new TypeError('Invalid Markdown preview mode');
  }
  const [element, setElement] = useState<HTMLTextAreaElement | null>(null);
  const session = useMarkdownHistory(value);
  const {
    node,
    composing,
    history,
    group,
    compositionChanged,
    compositionEnding,
    pendingEdit,
    selection,
    setSelection,
    update,
  } = session;

  function canEdit(current = node.current) {
    return !!current && !current.matches(':disabled') && !options.disabled && !options.readOnly;
  }

  function setPreview(next: MarkdownEditorPreview) {
    if (!['edit', 'preview', 'live'].includes(next)) {
      throw new TypeError('Invalid Markdown preview mode');
    }
    if (next === preview) {
      return;
    }
    group.current = null;
    if (controlledPreview === undefined) {
      setInternalPreview(next);
    }
    onPreviewChange?.(next);
  }

  function proposeEdit(state: HistoryState<MarkdownDocument>, focus: boolean, composition = false) {
    const current = node.current;
    if (!current) {
      return;
    }
    if (state.present.text !== history.current.present.text) {
      image.cancelImageUpload();
    }
    pendingEdit.current = {
      document: state.present,
      history: state,
      element: current,
      focus,
      composition,
    };
    if (!controlled) {
      if (composition && state.present.text !== history.current.present.text) {
        compositionChanged.current = true;
      }
      history.current = state;
      setInternal(state.present.text);
    }
    update((revision) => revision + 1);
    onValueChange?.(state.present.text);
  }

  function travel(type: 'undo' | 'redo') {
    if (!canEdit() || composing.current) {
      return;
    }
    group.current = null;
    compositionEnding.current = null;
    const state = history.current;
    const next = getHistoryState(state, { type }, { limit: historyLimit });
    if (next !== state) {
      proposeEdit(next, true);
    }
  }

  function proposeDocument(previous: MarkdownDocument, next: MarkdownDocument) {
    group.current = null;
    compositionEnding.current = null;
    const state = getHistoryState(
      history.current,
      { type: 'replace', value: previous },
      { limit: historyLimit },
    );
    proposeEdit(recordDocument(state, next, false, historyLimit), true);
  }

  function execute(command: MarkdownCommand) {
    const current = node.current;
    if (!current || !canEdit(current) || composing.current || preview === 'preview') {
      return;
    }
    const previous =
      !controlled && pendingEdit.current?.element === current
        ? pendingEdit.current.document
        : undefined;
    const result = applyMarkdownCommand(
      previous ?? { text: current.value, selection: readSelection(current) },
      command,
    );
    proposeDocument(previous ?? snapshot(current.value, readSelection(current)), result);
  }

  const image = useMarkdownImageUpload({
    uploadImage,
    readDocument: () => {
      const current = node.current;
      if (!current || !canEdit(current) || composing.current || preview === 'preview') {
        return null;
      }
      return !controlled && pendingEdit.current?.element === current
        ? pendingEdit.current.document
        : snapshot(current.value, readSelection(current));
    },
    insert: proposeDocument,
  });

  const acceptsImage = () =>
    !!uploadImage && canEdit() && !composing.current && preview !== 'preview';
  const { receiveImage, dragOver } = markdownTransfer(acceptsImage, image.insertImage);
  const area = useTextArea({
    ...options,
    value,
    onPaste(event) {
      onPaste?.(event);
      receiveImage(event, event.clipboardData);
    },
    onDrop(event) {
      onDrop?.(event);
      receiveImage(event, event.dataTransfer);
    },
    onDragOver(event) {
      onDragOver?.(event);
      dragOver(event);
    },
    onChange(event) {
      onChange?.(event);
      pendingEdit.current = null;
      if (event.defaultPrevented || !canEdit(event.currentTarget)) {
        return;
      }
      const next = normalize(event.currentTarget.value);
      const document = snapshot(next, readSelection(event.currentTarget));
      const inputType = (event.nativeEvent as InputEvent).inputType ?? '';
      const time = Date.now();
      const composition =
        composing.current || !!compositionEnding.current || inputType === 'insertFromComposition';
      compositionEnding.current = null;
      const merge = composition
        ? compositionChanged.current
        : group.current?.type === inputType &&
          time - group.current.time <= 500 &&
          isContinuousMarkdownInput(inputType, history.current.present, document);
      const state = recordDocument(history.current, document, !!merge, historyLimit);
      group.current =
        !composition && isContinuousMarkdownInput(inputType, history.current.present, document)
          ? { type: inputType, time }
          : null;
      setSelection(document.selection);
      proposeEdit(state, false, composition);
    },
    onSelect(event) {
      onSelect?.(event);
      if (event.defaultPrevented || pendingEdit.current) {
        return;
      }
      pendingEdit.current = null;
      const next = readSelection(event.currentTarget);
      if (!sameSelection(history.current.present.selection, next)) {
        group.current = null;
      }
      history.current = getHistoryState(
        history.current,
        { type: 'replace', value: snapshot(value, next) },
        { limit: historyLimit },
      );
      setSelection(next);
    },
    onBlur(event) {
      group.current = null;
      onBlur?.(event);
    },
    onCompositionStart(event) {
      image.cancelImageUpload();
      composing.current = true;
      compositionEnding.current = null;
      compositionChanged.current = false;
      group.current = null;
      pendingEdit.current = null;
      onCompositionStart?.(event);
    },
    onCompositionEnd(event) {
      composing.current = false;
      group.current = null;
      const ending = {};
      compositionEnding.current = ending;
      queueMicrotask(() => {
        if (compositionEnding.current === ending) {
          compositionEnding.current = null;
        }
      });
      onCompositionEnd?.(event);
    },
    onKeyDown(event) {
      onKeyDown?.(event);
      handleMarkdownShortcut(event, { composing: composing.current, canEdit, travel, execute });
    },
  });
  const textAreaRef = useCallback(
    (current: HTMLTextAreaElement | null) => {
      if (node.current !== current) {
        image.cancelImageUpload();
        pendingEdit.current = null;
        composing.current = false;
        compositionEnding.current = null;
        group.current = null;
      }
      node.current = current;
      setElement(current);
      area.textAreaRef(current);
    },
    [area.textAreaRef, image.cancelImageUpload],
  );

  useMarkdownHistorySync(session, {
    value,
    preview,
    canEdit,
    cancelImageUpload: image.cancelImageUpload,
  });
  useLayoutEffect(() => {
    if (options.disabled || options.readOnly || preview === 'preview' || !uploadImage) {
      image.cancelImageUpload();
    }
  }, [options.disabled, options.readOnly, preview, uploadImage, image.cancelImageUpload]);

  useMarkdownNativeEvents({
    element,
    controlled,
    form: options.form,
    onBeforeInput,
    canHandleHistory: (target) => !composing.current && canEdit(target),
    travel,
    resetEditor() {
      image.cancelImageUpload();
      pendingEdit.current = null;
      group.current = null;
      if (!controlled) {
        history.current = baseline(snapshot(initial.current, { start: 0, end: 0 }));
        setInternal(initial.current);
        update((revision) => revision + 1);
      }
    },
  });
  return {
    value,
    selection,
    preview,
    setPreview,
    execute,
    ...image,
    undo: () => travel('undo'),
    redo: () => travel('redo'),
    canUndo: !options.disabled && !options.readOnly && history.current.past.length > 0,
    canRedo: !options.disabled && !options.readOnly && history.current.future.length > 0,
    textAreaProps: area.textAreaProps,
    textAreaRef,
    disabled: area.state.disabled,
    readOnly: area.state.readOnly,
  };
}
