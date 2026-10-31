import { useContext, useEffect, useLayoutEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { OverlayVisibilityContext } from './OverlayVisibilityContext.ts';

export type DismissReason = 'pointer-outside' | 'focus-outside' | 'escape';
export interface UseDismissableLayerOptions {
  open: boolean;
  anchor: RefObject<Element | null>;
  popup: RefObject<HTMLElement | null>;
  onDismiss: (reason: DismissReason, event: PointerEvent | FocusEvent | KeyboardEvent) => void;
  dismissOnEscape?: boolean;
  dismissOnFocusOutside?: boolean;
  onFocusInsideChange?: (inside: boolean) => void;
}

type Layer = Pick<UseDismissableLayerOptions, 'anchor' | 'popup'>;
const layers = new WeakMap<Document, Set<Layer>>();

function containsLayer(
  layer: Layer,
  path: EventTarget[],
  active: Set<Layer>,
  seen = new Set<Layer>(),
): boolean {
  if (seen.has(layer)) return false;
  seen.add(layer);
  if (path.includes(layer.popup.current!)) return true;
  for (const child of active) {
    if (
      child !== layer &&
      child.anchor.current &&
      layer.popup.current?.contains(child.anchor.current) &&
      (path.includes(child.anchor.current) || containsLayer(child, path, active, seen))
    )
      return true;
  }
  return false;
}

export function useDismissableLayer(options: UseDismissableLayerOptions) {
  const visible = useContext(OverlayVisibilityContext);
  const open = options.open && visible;
  const { anchor, popup } = options;
  const current = useRef(options);
  const blurPrevented = useRef(false);
  const layer = useRef<Layer>({ anchor, popup });
  useLayoutEffect(() => {
    current.current = options;
    layer.current.anchor = anchor;
    layer.current.popup = popup;
  });
  useLayoutEffect(() => {
    blurPrevented.current = false;
    const doc = popup.current?.ownerDocument;
    if (!open || !doc) return;
    const active = layers.get(doc) ?? new Set<Layer>();
    layers.set(doc, active);
    const entry = layer.current;
    active.add(entry);
    return () => {
      active.delete(entry);
    };
  }, [open, anchor, popup]);
  useEffect(() => {
    const node = popup.current;
    if (!open || !node) return;
    const doc = node.ownerDocument;
    const active = layers.get(doc)!;
    let tabbing = false;
    function outside(event: PointerEvent) {
      tabbing = false;
      const path = event.composedPath();
      if (
        !event.defaultPrevented &&
        !path.includes(anchor.current!) &&
        !containsLayer(layer.current, path, active)
      ) {
        current.current.onDismiss('pointer-outside', event);
      }
    }
    function focus(event: FocusEvent) {
      const path = event.composedPath();
      const inside = containsLayer(layer.current, path, active);
      current.current.onFocusInsideChange?.(inside);
      if (
        current.current.dismissOnFocusOutside !== false &&
        !blurPrevented.current &&
        !inside &&
        (tabbing || !path.includes(anchor.current!))
      )
        current.current.onDismiss('focus-outside', event);
      blurPrevented.current = false;
      tabbing = false;
    }
    function keydown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing) return;
      if (event.key === 'Tab') {
        tabbing = true;
        return;
      }
      if (event.key !== 'Escape' || current.current.dismissOnEscape === false) return;
      const path = event.composedPath();
      if (containsLayer(layer.current, path, active) && !path.includes(node!)) return;
      for (const child of active) {
        if (
          child !== layer.current &&
          child.anchor.current &&
          node!.contains(child.anchor.current) &&
          (path.includes(child.anchor.current) || containsLayer(child, path, active))
        )
          return;
      }
      const Element = doc.defaultView?.Element;
      const target = Element && event.target instanceof Element ? event.target : doc.activeElement;
      const nearest = target?.closest('[popover]');
      if (nearest && nearest !== node) return;
      event.preventDefault();
      current.current.onDismiss('escape', event);
    }
    doc.addEventListener('pointerdown', outside);
    doc.addEventListener('focusin', focus);
    doc.addEventListener('keydown', keydown);
    return () => {
      doc.removeEventListener('pointerdown', outside);
      doc.removeEventListener('focusin', focus);
      doc.removeEventListener('keydown', keydown);
    };
  }, [open, anchor, popup]);
  return {
    onBlur: (event: { defaultPrevented: boolean }) => {
      blurPrevented.current = event.defaultPrevented;
    },
  };
}
