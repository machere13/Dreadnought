const applied = new WeakMap();
export function applySlot(el, props) {
  if (!el) return;
  const old = applied.get(el);
  if (old) {
    for (const token of old.tokens) el.classList.remove(token);
    if (old.title !== undefined) {
      if (old.title === null) el.removeAttribute('title');
      else el.title = old.title;
    }
    applied.delete(el);
  }
  if (!props) return;
  const tokens = (props.className ?? '').split(/\s+/).filter((t) => t && !el.classList.contains(t));
  const title = props.title === undefined ? undefined : el.getAttribute('title');
  el.classList.add(...tokens);
  if (props.title !== undefined) el.title = props.title;
  applied.set(el, { tokens, title });
}
