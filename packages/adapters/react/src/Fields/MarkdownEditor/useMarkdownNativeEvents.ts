import { useEffect } from 'react';
import type { UseMarkdownEditorOptions } from './markdownEditor.types.ts';
import { beforeInputEvent } from './beforeInputEvent.ts';

interface NativeEvents {
  element: HTMLTextAreaElement | null;
  controlled: boolean;
  form: UseMarkdownEditorOptions['form'];
  onBeforeInput: UseMarkdownEditorOptions['onBeforeInput'];
  canHandleHistory: (element: HTMLTextAreaElement) => boolean;
  travel: (type: 'undo' | 'redo') => void;
  resetEditor: () => void;
}

export function useMarkdownNativeEvents({
  element,
  controlled,
  form: formId,
  onBeforeInput,
  canHandleHistory,
  travel,
  resetEditor,
}: NativeEvents) {
  useEffect(() => {
    if (!element) {
      return;
    }
    function beforeInput(raw: Event) {
      const event = raw as InputEvent;
      onBeforeInput?.(beforeInputEvent(event, element!));
      if (
        event.defaultPrevented ||
        !event.cancelable ||
        event.isComposing ||
        !canHandleHistory(element!)
      ) {
        return;
      }
      if (event.inputType === 'historyUndo' || event.inputType === 'historyRedo') {
        event.preventDefault();
        travel(event.inputType === 'historyUndo' ? 'undo' : 'redo');
      }
    }
    element.addEventListener('beforeinput', beforeInput);
    return () => element.removeEventListener('beforeinput', beforeInput);
  });

  useEffect(() => {
    const form = element?.form;
    let mounted = true;
    function reset(event: Event) {
      queueMicrotask(() => {
        if (!mounted || event.defaultPrevented) {
          return;
        }
        resetEditor();
      });
    }
    form?.addEventListener('reset', reset);
    return () => {
      mounted = false;
      form?.removeEventListener('reset', reset);
    };
  }, [element, controlled, formId]);
}
