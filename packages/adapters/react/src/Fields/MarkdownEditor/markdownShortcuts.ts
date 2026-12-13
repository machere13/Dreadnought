import type { MarkdownCommand } from '@dreadnought/core';
import type { KeyboardEvent } from 'react';

interface ShortcutOptions {
  composing: boolean;
  canEdit: (element: HTMLTextAreaElement) => boolean;
  travel: (type: 'undo' | 'redo') => void;
  execute: (command: MarkdownCommand) => void;
}
function keyCommand(event: KeyboardEvent<HTMLTextAreaElement>): MarkdownCommand | undefined {
  if (event.altKey || (event.ctrlKey && event.metaKey)) {
    return;
  }
  if (!event.ctrlKey && !event.metaKey) {
    return !event.shiftKey && event.key === 'Enter' ? { type: 'newLine' } : undefined;
  }
  const key = event.key.toLowerCase();
  if (event.shiftKey) {
    return key === 'x' ? { type: 'strikethrough' } : undefined;
  }
  switch (key) {
    case 'b':
      return { type: 'bold' };
    case 'i':
      return { type: 'italic' };
    case 'e':
      return { type: 'inlineCode' };
    case ']':
      return { type: 'indent' };
    case '[':
      return { type: 'outdent' };
  }
}

export function handleMarkdownShortcut(
  event: KeyboardEvent<HTMLTextAreaElement>,
  { composing, canEdit, travel, execute }: ShortcutOptions,
) {
  if (
    event.defaultPrevented ||
    event.nativeEvent.isComposing ||
    event.keyCode === 229 ||
    composing ||
    !canEdit(event.currentTarget)
  ) {
    return;
  }
  const key = event.key.toLowerCase();
  if (
    !event.altKey &&
    !(event.ctrlKey && event.metaKey) &&
    (event.ctrlKey || event.metaKey) &&
    (key === 'z' || (key === 'y' && event.ctrlKey && !event.shiftKey))
  ) {
    event.preventDefault();
    travel(key === 'y' || event.shiftKey ? 'redo' : 'undo');
    return;
  }
  const command = keyCommand(event);
  if (command) {
    event.preventDefault();
    execute(command);
  }
}
