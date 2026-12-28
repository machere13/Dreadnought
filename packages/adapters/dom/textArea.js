export function observeTextArea(control, state) {
  const view = control.ownerDocument.defaultView;
  if (!view || !state.autoSize) return () => {};
  const original = { height: control.style.height, overflowY: control.style.overflowY };
  function resize() {
    const css = view.getComputedStyle(control);
    const px = (n) => Number.parseFloat(n) || 0;
    const line = px(css.lineHeight) || 1.2 * (px(css.fontSize) || 16);
    const padding = px(css.paddingTop) + px(css.paddingBottom);
    const border = px(css.borderTopWidth) + px(css.borderBottomWidth);
    const boxed = css.boxSizing === 'border-box';
    const extra = boxed ? padding + border : 0;
    const min = (state.minRows ?? state.rows) * line + extra;
    const max = (state.maxRows ?? Infinity) * line + extra;
    control.style.height = '0px';
    const height = control.scrollHeight + (boxed ? border : -padding);
    control.style.height = Math.ceil(Math.min(max, Math.max(min, height))) + 'px';
    control.style.overflowY = height > max ? 'auto' : 'hidden';
  }
  let width = control.clientWidth;
  const observer =
    view.ResizeObserver &&
    new view.ResizeObserver(() => {
      if (width === control.clientWidth) return;
      width = control.clientWidth;
      resize();
    });
  resize();
  observer?.observe(control);
  view.addEventListener('resize', resize);
  control.addEventListener('input', resize);
  return () => {
    observer?.disconnect();
    view.removeEventListener('resize', resize);
    control.removeEventListener('input', resize);
    Object.assign(control.style, original);
  };
}
