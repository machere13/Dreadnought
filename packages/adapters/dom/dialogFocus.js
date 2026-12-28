function getFocusableElements(root) {
  const elements = root.querySelectorAll(
    'button, a[href], input:not([type="hidden"]), select, textarea, [tabindex], [contenteditable="true"]',
  );
  return [...elements].filter((element) => {
    if (
      element.tabIndex < 0 ||
      element.matches(':disabled') ||
      element.closest('[hidden], [inert], [aria-hidden="true"]')
    ) {
      return false;
    }
    for (let parent = element; parent && root.contains(parent); parent = parent.parentElement) {
      const style = root.ownerDocument.defaultView?.getComputedStyle(parent);
      if (style?.display === 'none' || style?.visibility === 'hidden') {
        return false;
      }
    }
    return true;
  });
}

export function cycleDialogFocus(event) {
  if (
    event.key !== 'Tab' ||
    event.defaultPrevented ||
    event.isComposing ||
    event.ctrlKey ||
    event.metaKey ||
    event.altKey
  )
    return;
  const node = event.currentTarget;
  const candidates = getFocusableElements(node);
  const groups = new Map();
  for (const el of candidates) {
    if (!el.matches('input[type="radio"]') || !el.name) continue;
    if (!groups.has(el.form)) groups.set(el.form, new Map());
    const group = groups.get(el.form);
    if (el.checked || !group.has(el.name)) group.set(el.name, el);
  }
  const targets = candidates
    .filter(
      (el) =>
        !el.matches('input[type="radio"]') || !el.name || groups.get(el.form).get(el.name) === el,
    )
    .sort((a, b) => (a.tabIndex || Infinity) - (b.tabIndex || Infinity));
  const current = node.ownerDocument.activeElement;
  if (targets.length && current !== node && current !== targets.at(event.shiftKey ? 0 : -1)) return;
  event.preventDefault();
  (targets.at(event.shiftKey ? -1 : 0) ?? node).focus({ preventScroll: true });
}
