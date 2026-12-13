import { useCallback, useContext, useId, useLayoutEffect, useRef, useState } from 'react';
import type { ButtonHTMLAttributes } from 'react';
import { getDisclosureOpen, getPopoverState } from '@dreadnought/core';
import type { TooltipPlacement } from '@dreadnought/core';
import { useAnchoredPopoverInternal } from '../../shared/useAnchoredPopover.ts';
import { useDismissableLayer } from '../../shared/useDismissableLayer.ts';
import { getFocusableElements } from '../../shared/getFocusableElements.ts';
import { OverlayVisibilityContext } from '../../shared/OverlayVisibilityContext.ts';

export interface UsePopoverOptions {
  open?: boolean;
  defaultOpen?: boolean;
  disabled?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: TooltipPlacement;
  arrow?: boolean | { pointAtCenter: boolean };
  autoAdjustOverflow?: boolean;
}
export type PopoverTriggerProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  ref: (element: HTMLButtonElement | null) => void;
};

export function usePopover({
  open: controlled,
  defaultOpen = false,
  disabled = false,
  onOpenChange,
  placement = 'bottom',
  arrow = true,
  autoAdjustOverflow = true,
}: UsePopoverOptions = {}) {
  disabled = !useContext(OverlayVisibilityContext) || disabled;
  const id = useId();
  const [internal, setInternal] = useState(defaultOpen);
  const [anchorElement, setAnchorElement] = useState<HTMLButtonElement | null>(null);
  const anchor = useRef<HTMLButtonElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef<boolean | undefined>(undefined);
  const focusInside = useRef(false);
  const lastFocused = useRef<Element | null>(null);
  const state = getPopoverState({
    triggerId: `${id}-trigger`,
    panelId: id,
    open: controlled ?? internal,
    disabled,
  });
  const current = useRef({ open: state.open, controlled, disabled, onOpenChange });
  useLayoutEffect(() => {
    current.current = { open: state.open, controlled, disabled, onOpenChange };
  });
  const attach = useCallback((element: HTMLButtonElement | null) => {
    anchor.current = element;
    setAnchorElement(element);
  }, []);
  useAnchoredPopoverInternal(
    state.open,
    anchor,
    popup,
    anchorElement,
    false,
    {
      placement,
      arrow: arrow !== false,
      pointAtCenter: typeof arrow === 'object' && arrow.pointAtCenter,
      autoAdjustOverflow,
      arrowSelector: '[data-ui="popover-arrow"]',
      arrowPositionProperty: '--dreadnought-popover-arrow-position',
    },
    recoverFocus,
  );
  function recoverFocus() {
    const node = popup.current;
    if (!node || !focusInside.current) return;
    const doc = node.ownerDocument;
    if (doc.activeElement !== doc.body) return;
    const items = getFocusableElements(node);
    const previous = items.find((item) => item === lastFocused.current);
    (previous ?? items[0] ?? node).focus({ preventScroll: true });
  }
  function request(next: boolean, returnFocus = false) {
    const options = current.current;
    next = getDisclosureOpen(options.open, next ? 'open' : 'close', { disabled: options.disabled });
    if (next === options.open) {
      return;
    }
    restoreFocus.current = next ? undefined : returnFocus;
    if (options.controlled === undefined) {
      options.open = next;
      setInternal(next);
    }
    options.onOpenChange?.(next);
  }
  const dismiss = useDismissableLayer({
    open: state.open,
    anchor,
    popup,
    onDismiss: (reason) => request(false, reason === 'escape'),
    onFocusInsideChange: (inside) => {
      focusInside.current = inside;
      lastFocused.current = inside ? (popup.current?.ownerDocument.activeElement ?? null) : null;
    },
  });
  useLayoutEffect(() => {
    if (state.open) {
      const node = popup.current;
      if (!node) {
        return;
      }
      const first = getFocusableElements(node)[0];
      (first ?? node).focus({ preventScroll: true });
      focusInside.current = node.contains(node.ownerDocument.activeElement);
      restoreFocus.current = undefined;
    } else {
      if (restoreFocus.current ?? focusInside.current) {
        anchor.current?.focus({ preventScroll: true });
      }
      restoreFocus.current = undefined;
      focusInside.current = false;
      lastFocused.current = null;
    }
  }, [state.open]);
  const triggerProps: PopoverTriggerProps = {
    ...state.triggerProps,
    ref: attach,
    onClick: () => request(!current.current.open, true),
  };
  return {
    open: state.open,
    triggerProps,
    contentProps: {
      ...state.contentProps,
      ref: popup,
      tabIndex: -1,
      onBlur: dismiss.onBlur,
    },
    show: () => request(true),
    close: () => request(false, true),
  };
}
