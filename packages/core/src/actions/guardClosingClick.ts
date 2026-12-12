const guards = new WeakMap<Document, () => void>();

export function guardClosingClick(event: MouseEvent): () => void {
  const document = (event.target as Node | null)?.ownerDocument;
  const view = document?.defaultView;
  if (!document || !view || event.button !== 0 || event.detail < 1) return () => {};
  const remaining = 500 - Math.max(0, view.performance.now() - event.timeStamp);
  if (remaining <= 0) return () => {};
  guards.get(document)?.();
  const types = ['mousedown', 'pointerup', 'mouseup', 'click', 'dblclick'] as const;
  let suppressedDown = false;
  const dispose = () => {
    view.clearTimeout(timer);
    for (const type of types) document.removeEventListener(type, capture, true);
    if (guards.get(document) === dispose) guards.delete(document);
  };
  const capture = (next: MouseEvent) => {
    if (next === event) return;
    // PointerEvent.detail is zero. Match the preceding counted mousedown;
    // otherwise a backdrop's pointerup can dismiss before click is consumed.
    if (next.type === 'pointerup') {
      if (suppressedDown && next.button === event.button &&
          (!('pointerType' in next) || next.pointerType === 'mouse') &&
          Math.abs(next.clientX - event.clientX) <= 4 && Math.abs(next.clientY - event.clientY) <= 4) {
        suppressedDown = false;
        next.preventDefault();
        next.stopImmediatePropagation();
      }
      return;
    }
    if (next.button !== event.button || next.detail <= event.detail ||
        Math.abs(next.clientX - event.clientX) > 4 || Math.abs(next.clientY - event.clientY) > 4) {
      dispose();
      return;
    }
    next.preventDefault();
    next.stopImmediatePropagation();
    if (next.type === 'mousedown') suppressedDown = true;
  };
  const timer = view.setTimeout(dispose, remaining);
  guards.set(document, dispose);
  for (const type of types) document.addEventListener(type, capture, true);
  return dispose;
}
