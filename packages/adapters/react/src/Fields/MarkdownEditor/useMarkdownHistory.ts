import { useLayoutEffect, useRef, useState } from 'react';
import type { HistoryState, MarkdownDocument, MarkdownSelection } from '@dreadnought/core';
import type { MarkdownEditorPreview } from './markdownEditor.types.ts';
import { baseline, snapshot } from './markdownHistory.ts';
type PendingEdit = {
  document: MarkdownDocument;
  history: HistoryState<MarkdownDocument>;
  element: HTMLTextAreaElement;
  focus: boolean;
  composition: boolean;
};

export const readSelection = (node: HTMLTextAreaElement): MarkdownSelection => ({
  start: node.selectionStart,
  end: node.selectionEnd,
});

export function useMarkdownHistory(value: string) {
  const node = useRef<HTMLTextAreaElement | null>(null);
  const composing = useRef(false);
  const history = useRef(baseline(snapshot(value, { start: 0, end: 0 })));
  const group = useRef<{ type: string; time: number } | null>(null);
  const compositionChanged = useRef(false);
  const compositionEnding = useRef<object | null>(null);
  const pendingEdit = useRef<PendingEdit | null>(null);
  const [selection, setSelection] = useState<MarkdownSelection>({ start: 0, end: 0 });
  const [, update] = useState(0);
  return {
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
  };
}

interface HistorySyncOptions {
  value: string;
  preview: MarkdownEditorPreview;
  canEdit: (target: HTMLTextAreaElement) => boolean;
  cancelImageUpload: () => void;
}

export function useMarkdownHistorySync(
  {
    node,
    composing,
    history,
    group,
    compositionChanged,
    compositionEnding,
    pendingEdit,
    setSelection,
    update,
  }: ReturnType<typeof useMarkdownHistory>,
  { value, preview, canEdit, cancelImageUpload }: HistorySyncOptions,
) {
  function restoreSelection(edit: PendingEdit) {
    if (
      edit.element !== node.current ||
      edit.document.text !== value ||
      !edit.focus ||
      !canEdit(edit.element) ||
      composing.current
    ) {
      return;
    }
    edit.element.setSelectionRange(edit.document.selection.start, edit.document.selection.end);
    if (preview !== 'preview') {
      edit.element.focus();
    }
  }

  useLayoutEffect(() => {
    const edit = pendingEdit.current;
    pendingEdit.current = null;
    if (edit && edit.element === node.current && edit.document.text === value) {
      if (edit.composition && history.current.present.text !== value) {
        compositionChanged.current = true;
      }
      if (history.current !== edit.history) {
        history.current = edit.history;
        update((revision) => revision + 1);
      }
    } else if (history.current.present.text !== value) {
      cancelImageUpload();
      history.current = baseline(
        snapshot(value, node.current ? readSelection(node.current) : { start: 0, end: 0 }),
      );
      group.current = null;
      compositionChanged.current = false;
      compositionEnding.current = null;
      update((revision) => revision + 1);
    } else if (edit) {
      group.current = null;
    }
    if (edit) {
      restoreSelection(edit);
    }
    if (node.current) {
      const next = readSelection(node.current);
      setSelection((current) =>
        current.start === next.start && current.end === next.end ? current : next,
      );
    }
  });

  useLayoutEffect(() => {
    group.current = null;
    if (preview === 'preview' && node.current === node.current?.ownerDocument.activeElement) {
      node.current?.blur();
    }
  }, [preview]);
}
