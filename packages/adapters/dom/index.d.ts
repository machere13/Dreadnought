import type { TooltipPlacement } from '@dreadnought/core';
export type MenuEntry = { value: string; label: string; disabled?: boolean; group?: string };
export function anchorPopup(
  anchor: HTMLElement,
  node: HTMLElement,
  placement: TooltipPlacement,
  close: (restore?: boolean) => void,
): () => void;
export function enterDialog(node: HTMLDialogElement, close: () => void): () => void;
export function menuKeys(event: KeyboardEvent): void;

export function bindTrigger(
  button: HTMLButtonElement,
  panel: HTMLElement,
  options: {
    tooltip: boolean;
    delay: number;
    placement: TooltipPlacement;
    onOpen: (open: boolean) => void;
  },
): { close: (restore?: boolean) => void; destroy: () => void };
export function floatPanel(panel: HTMLElement, handle: HTMLElement, close: () => void): () => void;
export function rangeFill(value: number, min: number, max: number): string;
