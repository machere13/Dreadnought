import { cycleDialogFocus } from './dialogFocus.js';
import { getVisibleMenuRows, getTooltipPosition } from '@dreadnought/core';

const stacks = new WeakMap();
function register(node, close, anchor) {
  const doc = node.ownerDocument;
  const stack = stacks.get(doc) ?? [];
  stacks.set(doc, stack);
  stack.push(node);
  const top = () => stack.at(-1) === node;
  function key(e) {
    if (!top() || e.key !== 'Escape' || e.defaultPrevented) return;
    e.preventDefault();
    close();
  }
  function outside(e) {
    if (top() && !node.contains(e.target) && !anchor.contains(e.target)) close(false);
  }
  doc.addEventListener('keydown', key);
  if (anchor) doc.addEventListener('pointerdown', outside, true);
  return () => {
    stack.splice(stack.indexOf(node), 1);
    doc.removeEventListener('keydown', key);
    doc.removeEventListener('pointerdown', outside, true);
  };
}

export function anchorPopup(anchor, node, placement, close, autoAdjustOverflow = true) {
  const win = node.ownerDocument.defaultView;
  const reposition = () => {
    if (!anchor.isConnected) {
      close(false);
      return;
    }
    const popup = node.getBoundingClientRect();
    const view = node.ownerDocument.documentElement;
    const viewport = {
      width: view.clientWidth || win.innerWidth,
      height: view.clientHeight || win.innerHeight,
    };
    const rect = anchor.getBoundingClientRect();
    const style = win.getComputedStyle(node);
    const arrow = node.querySelector('[data-ui="popover-arrow"],[data-ui="tooltip-arrow"]');
    const tip = arrow ? (parseFloat(win.getComputedStyle(arrow).width) || 0) / Math.SQRT2 : 0;
    const gap = (parseFloat(style.rowGap) || 0) + tip;
    const arrowPadding = (parseFloat(style.borderTopLeftRadius) || 0) + tip;
    const useBottom =
      autoAdjustOverflow &&
      /^(left|right)/.test(placement) &&
      popup.width + gap > Math.max(rect.left, viewport.width - rect.right) &&
      popup.height + gap <= Math.max(rect.top, viewport.height - rect.bottom);
    const pos = getTooltipPosition({
      anchor: rect,
      popup,
      viewport,
      placement: useBottom ? 'bottom' : placement,
      autoAdjustOverflow,
      gap,
      arrowPadding,
    });
    node.dataset.placement = pos.placement;
    const left = autoAdjustOverflow
      ? Math.max(0, Math.min(pos.left, viewport.width - popup.width))
      : pos.left;
    const top = autoAdjustOverflow
      ? Math.max(0, Math.min(pos.top, viewport.height - popup.height))
      : pos.top;
    node.style.left = left + 'px';
    node.style.top = top + 'px';
    if (node.hasAttribute('data-popup-arrow')) {
      const vertical = /^(top|bottom)/.test(pos.placement);
      const center = pos.arrow - (vertical ? left - pos.left : top - pos.top);
      const length = vertical ? popup.width : popup.height;
      const inset = Math.min(arrowPadding, length / 2);
      const offset = Math.min(length - inset, Math.max(inset, center)) + 'px';
      node.style.setProperty('--dreadnought-popover-arrow-position', offset);
      node.style.setProperty('--dreadnought-tooltip-arrow-position', offset);
      node.style.overflow = popup.height >= viewport.height ? 'auto' : 'visible';
    } else node.style.overflow = 'auto';
  };
  node.setAttribute('popover', 'manual');
  Object.assign(node.style, {
    position: 'fixed',
    margin: '0',
    inset: 'auto',
    maxHeight: '100dvh',
    overflow: 'auto',
    zIndex: '1000',
  });
  node.showPopover?.();
  reposition();
  const observer = win.ResizeObserver && new win.ResizeObserver(reposition);
  observer?.observe(node);
  observer?.observe(anchor);
  const arrowObserver = win.MutationObserver && new win.MutationObserver(reposition);
  arrowObserver?.observe(node, { attributes: true, attributeFilter: ['data-popup-arrow'] });
  win.addEventListener('resize', reposition);
  win.addEventListener('scroll', reposition, true);
  const remove = register(node, close, anchor);
  return Object.assign(
    () => {
      remove();
      observer?.disconnect();
      arrowObserver?.disconnect();
      win.removeEventListener('resize', reposition);
      win.removeEventListener('scroll', reposition, true);
      if (node.isConnected) node.hidePopover?.();
    },
    {
      position(next, adjust) {
        placement = next;
        autoAdjustOverflow = adjust;
        reposition();
      },
    },
  );
}

const locks = new WeakMap();
export function enterDialog(node, close, options = {}) {
  const doc = node.ownerDocument;
  const root = doc.documentElement;
  const lock = locks.get(doc) ?? { count: 0, overflow: root.style.overflow };
  locks.set(doc, lock);
  lock.count++;
  root.style.overflow = 'hidden';
  const previous = doc.activeElement;
  const escape = () => {
    if (options.closeOnEscape !== false) close();
  };
  const remove = register(node, escape);
  let pointer;
  const outside = (e) => {
    if (
      e.target !== node ||
      e.button !== 0 ||
      !options.closeOnBackdrop ||
      stacks.get(doc)?.at(-1) !== node
    )
      return false;
    const rect = node.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX >= rect.right ||
      e.clientY < rect.top ||
      e.clientY >= rect.bottom
    );
  };
  const reset = () => {
    pointer = null;
  };
  const down = (e) => {
    pointer = outside(e) ? e.pointerId : null;
  };
  const up = (e) => {
    const matched = pointer != null && pointer === e.pointerId && outside(e);
    reset();
    if (matched) close();
  };
  node.addEventListener('pointerdown', down);
  doc.addEventListener('pointerup', up, true);
  doc.addEventListener('pointercancel', reset, true);
  node.showModal();
  const cancel = (e) => {
    e.preventDefault();
    escape();
  };
  node.addEventListener('keydown', cycleDialogFocus);
  node.addEventListener('cancel', cancel);
  return () => {
    remove();
    node.removeEventListener('pointerdown', down);
    doc.removeEventListener('pointerup', up, true);
    doc.removeEventListener('pointercancel', reset, true);
    node.removeEventListener('keydown', cycleDialogFocus);
    node.removeEventListener('cancel', cancel);
    node.close();
    if (!--lock.count) {
      root.style.overflow = lock.overflow;
      locks.delete(doc);
    }
    if (previous?.isConnected) previous.focus({ preventScroll: true });
    else if (doc.activeElement === doc.body)
      doc.querySelector('dialog[open] button,button:not(:disabled),a[href]')?.focus();
  };
}

export function menuState(items, keys, value, mode) {
  const rows = getVisibleMenuRows(items, {
    getKey: (i) => i.value,
    getChildren: (i) => i.children,
    getKind: (i) => i.type ?? (i.children ? 'submenu' : 'item'),
    getDisabled: (i) => !!i.disabled,
    expandedKeys: keys,
  });
  const enabled = (r) => !r.disabled && (r.kind === 'item' || r.kind === 'submenu');
  const first = rows.find((r) => enabled(r) && r.key === value) ?? rows.find(enabled);
  return rows.map((r) => {
    const branch = r.kind === 'submenu',
      radio = mode === 'actions' && !branch && !!value,
      nav = mode === 'navigation';
    return {
      ...r.record,
      disabled: r.disabled,
      depth: r.depth,
      parent: r.parentKey,
      expanded: branch ? r.expanded : undefined,
      role: nav ? undefined : radio ? 'menuitemradio' : 'menuitem',
      tabIndex: enabled(r) && (nav || first === r) ? 0 : -1,
      checked: radio ? r.key === value : undefined,
      current: !branch && !radio && r.key === value ? 'page' : undefined,
      nextKeys: branch
        ? r.expanded
          ? keys.filter((k) => k !== r.key)
          : [...keys, r.key]
        : undefined,
    };
  });
}
export function menuKeys(e) {
  const root = e.currentTarget;
  const items = [
    ...root.querySelectorAll(
      ':is([role=menuitem],[role=menuitemradio],[data-menu-key]):not(:disabled,[aria-disabled=true])',
    ),
  ];
  if (!items.length) return;
  const i = items.indexOf(e.target);
  const k = e.key;
  let next;
  if (i < 0) return;
  const active = items[i];
  const expanded = active.getAttribute('aria-expanded');
  if ((k === 'ArrowRight' && expanded === 'false') || (k === 'ArrowLeft' && expanded === 'true')) {
    e.preventDefault();
    active.click();
    return;
  }
  if (k === 'ArrowRight' && expanded === 'true')
    next = items.slice(i + 1).find((n) => n.dataset.menuParent === active.dataset.menuKey);
  else if (k === 'ArrowLeft' && active.dataset.menuParent)
    next = items.find((n) => n.dataset.menuKey === active.dataset.menuParent);
  else if (k === 'Home') next = items[0];
  else if (k === 'End') next = items.at(-1);
  else if (k === 'ArrowDown' || k === 'ArrowUp')
    next = items[(i + (k === 'ArrowDown' ? 1 : -1) + items.length) % items.length];
  else if (k.length === 1 && k.trim() && !e.altKey && !e.ctrlKey && !e.metaKey)
    next = items
      .slice(i + 1)
      .concat(items.slice(0, i + 1))
      .find((b) => b.textContent.trim().toLowerCase().startsWith(k.toLowerCase()));
  if (next) {
    e.preventDefault();
    next.focus();
  }
}

export function bindTrigger(button, panel, options) {
  function describe(visible) {
    const ids = new Set((options.describedBy ?? '').split(/\s+/).filter(Boolean));
    if (visible) ids.add(panel.id);
    if (ids.size) button.setAttribute('aria-describedby', [...ids].join(' '));
    else button.removeAttribute('aria-describedby');
  }
  const { tooltip, delay, onOpen } = options;
  const field = options.anchor?.querySelector('input[role=combobox]');
  const anchor = options.anchor ?? button;
  const isMenu = button.getAttribute('aria-haspopup') === 'menu';
  let edge;
  function menuTarget() {
    if (!isMenu) return;
    const items = panel.querySelectorAll('[data-menu-key]:not(:disabled,[aria-disabled=true])');
    const order = edge ?? button.dataset.initialFocus;
    edge = undefined;
    return order === 'last' ? items[items.length - 1] : order === 'first' ? items[0] : undefined;
  }
  let timer,
    cleanup,
    hover = false,
    focus = false;
  const events = new button.ownerDocument.defaultView.AbortController();
  const listen = (target, type, fn) => target.addEventListener(type, fn, { signal: events.signal });
  function close(restore = true, sync = false) {
    clearTimeout(timer);
    if (!cleanup || (!sync && options.requestOpen?.(false) === false)) return;
    cleanup();
    cleanup = null;
    panel.hidden = true;
    if (tooltip) describe(false);
    else button.setAttribute('aria-expanded', 'false');
    field?.setAttribute('aria-expanded', 'false');
    if (restore && !tooltip && button.isConnected) (field ?? button).focus({ preventScroll: true });
    onOpen(false);
  }
  function show(sync = false) {
    clearTimeout(timer);
    if (cleanup || button.disabled || (!sync && options.requestOpen?.(true) === false)) return;
    panel.hidden = false;
    cleanup = anchorPopup(anchor, panel, options.placement, close, options.autoAdjustOverflow);
    if (tooltip) describe(true);
    else {
      button.setAttribute('aria-expanded', 'true');
      field?.setAttribute('aria-expanded', 'true');
      const target =
        field ??
        menuTarget() ??
        panel.querySelector('[role=menuitem][tabindex="0"]') ??
        panel.querySelector('button:not(:disabled),input:not(:disabled),a[href]') ??
        panel;
      target.focus({ preventScroll: true });
    }
    onOpen(true);
  }
  panel.hidden = true;
  if (tooltip) {
    listen(button, 'pointerenter', () => {
      hover = true;
      clearTimeout(timer);
      timer = setTimeout(show, delay);
    });
    listen(button, 'pointerleave', () => {
      hover = false;
      if (!focus) {
        clearTimeout(timer);
        timer = setTimeout(close, options.closeDelay ?? 120);
      }
    });
    listen(panel, 'pointerenter', () => clearTimeout(timer));
    listen(panel, 'pointerleave', () => {
      if (!focus) close();
    });
    listen(button, 'focus', () => {
      focus = true;
      show();
    });
    listen(button, 'blur', () => {
      focus = false;
      if (!hover) close();
    });
  } else {
    button.setAttribute('aria-expanded', 'false');
    const menu = isMenu && panel.querySelector('[role=menu]');
    if (menu && !menu.id) menu.id = panel.id + '-menu';
    button.setAttribute('aria-controls', menu ? menu.id : panel.id);
    if (isMenu)
      listen(button, 'keydown', (event) => {
        if (
          event.defaultPrevented ||
          event.isComposing ||
          button.disabled ||
          !['ArrowDown', 'ArrowUp'].includes(event.key)
        )
          return;
        event.preventDefault();
        edge = event.key === 'ArrowUp' ? 'last' : 'first';
        if (cleanup) menuTarget()?.focus();
        else show();
      });
    listen(button, 'click', () => {
      edge = undefined;
      if (cleanup) close();
      else show();
    });
    if (field) {
      listen(field, 'click', () => show());
      listen(field, 'input', () => show());
      listen(field, 'keydown', (e) => {
        if (e.isComposing) return;
        if (e.key === 'ArrowDown' || e.key === 'Enter' || (field.readOnly && e.key === ' ')) {
          e.preventDefault();
          show();
          if (cleanup && e.key === 'ArrowDown') {
            const tree = panel.querySelector(
              '[role=treeitem][tabindex="0"],[role=tree][tabindex="0"]',
            );
            tree?.focus({ preventScroll: true });
          }
        }
      });
      listen(anchor, 'focusout', (e) => {
        if (
          e.relatedTarget &&
          !anchor.contains(e.relatedTarget) &&
          !panel.contains(e.relatedTarget)
        )
          close(false);
      });
    }
    listen(panel, 'focusout', (e) => {
      if (e.relatedTarget && !panel.contains(e.relatedTarget) && !anchor.contains(e.relatedTarget))
        close(false);
    });
  }
  return {
    close,
    position(placement, autoAdjustOverflow, describedBy) {
      if (tooltip) {
        options.describedBy = describedBy;
        describe(!panel.hidden);
      }
      if (options.placement === placement && options.autoAdjustOverflow === autoAdjustOverflow)
        return;
      options = { ...options, placement, autoAdjustOverflow };
      cleanup?.position(placement, autoAdjustOverflow);
    },
    sync(showPanel, restore = false) {
      if (showPanel) show(true);
      else close(restore, true);
    },
    destroy() {
      events.abort();
      close(false, true);
    },
  };
}

export function drawerSize(side, size) {
  if (size === undefined) return {};
  const value = typeof size === 'number' ? Math.max(0, size) + 'px' : size;
  return side === 'left' || side === 'right' ? { width: value } : { height: value };
}
export function floatPanel(panel, handle, close, placement) {
  const win = panel.ownerDocument.defaultView;
  const previous = panel.ownerDocument.activeElement;
  const docked = panel.parentElement?.dataset.ui === 'floating-panel-root';
  let detached = !docked;
  function detach() {
    if (detached) return;
    const rect = panel.getBoundingClientRect();
    Object.assign(panel.style, {
      position: 'fixed',
      width: rect.width + 'px',
      left: rect.left + 'px',
      top: rect.top + 'px',
      maxWidth: '100vw',
      maxHeight: '100dvh',
    });
    detached = true;
  }
  const events = new win.AbortController();
  const listen = (target, type, fn) => target.addEventListener(type, fn, { signal: events.signal });
  const remove = register(panel, close);
  const clamp = (n, max) => Math.max(0, Math.min(n, max));
  function move(x, y) {
    panel.style.left = clamp(x, win.innerWidth - panel.offsetWidth) + 'px';
    panel.style.top = clamp(y, win.innerHeight - panel.offsetHeight) + 'px';
  }
  function fit() {
    if (!detached) return;
    move(panel.offsetLeft, panel.offsetTop);
  }
  let origin;
  listen(handle, 'pointerdown', (e) => {
    if (e.button !== 0) return;
    if (origin) return;
    detach();
    origin = [panel.offsetLeft - e.clientX, panel.offsetTop - e.clientY, e.pointerId];
    handle.setPointerCapture(e.pointerId);
  });
  listen(handle, 'pointermove', (e) => {
    if (origin && origin[2] === e.pointerId && handle.hasPointerCapture(e.pointerId))
      move(e.clientX + origin[0], e.clientY + origin[1]);
  });
  function release(e) {
    if (!origin || (e && e.pointerId !== origin[2])) return;
    const pointer = origin[2];
    origin = null;
    if (handle.hasPointerCapture(pointer)) handle.releasePointerCapture(pointer);
  }
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'])
    listen(handle, name, release);
  listen(handle, 'keydown', (e) => {
    const delta = {
      ArrowDown: [0, 12],
      ArrowUp: [0, -12],
      ArrowLeft: [-12, 0],
      ArrowRight: [12, 0],
    }[e.key];
    if (!delta) return;
    e.preventDefault();
    detach();
    if (e.shiftKey) {
      panel.style.width = Math.max(160, panel.offsetWidth + delta[0]) + 'px';
      panel.style.height = Math.max(90, panel.offsetHeight + delta[1]) + 'px';
      fit();
    } else move(panel.offsetLeft + delta[0], panel.offsetTop + delta[1]);
  });
  listen(win, 'resize', fit);
  const observer = win.ResizeObserver && new win.ResizeObserver(fit);
  observer?.observe(panel);
  if (!docked && placement)
    move(
      placement.endsWith('right') ? win.innerWidth - panel.offsetWidth - 16 : 16,
      placement.startsWith('bottom') ? win.innerHeight - panel.offsetHeight - 16 : 16,
    );
  else fit();
  panel.tabIndex = -1;
  panel.focus({ preventScroll: true });
  return () => {
    release();
    events.abort();
    observer?.disconnect();
    remove();
    const active = panel.ownerDocument.activeElement;
    if (previous?.isConnected && (panel.contains(active) || active === panel.ownerDocument.body))
      previous.focus({ preventScroll: true });
  };
}

export function rangeFill(value, min, max) {
  return (max > min ? Math.max(0, Math.min(1, (value - min) / (max - min))) * 100 : 0) + '%';
}

export * from './navigation.js';

export * from './display.js';

export * from './pickers.js';

export * from './markdown.js';
export * from './upload.js';
export * from './schedule.js';

export { mountProjectedForm, mountFormView, mountFormField } from './forms.js';
export { mountFilterBar, mountRecords } from './records.js';

export * from './charts.js';

export * from './select.js';

export * from './slider.js';

export * from './splitter.js';

export function createPopupController(button, panel, request, visible) {
  let binding, previous, settings;
  function update(next) {
    const initial = !settings;
    const wasOpen = binding && !panel.hidden;
    settings = next;
    if (!binding || ['delay', 'closeDelay'].some((k) => previous[k] !== next[k])) {
      binding?.destroy();
      binding = bindTrigger(button, panel, {
        ...next,
        onOpen: visible,
        requestOpen(open) {
          if (settings.disabled) return false;
          request(open);
          return settings.open === undefined;
        },
      });
      previous = next;
    }
    binding.position(next.placement, next.autoAdjustOverflow ?? true, next.describedBy);
    const show = !next.disabled && (next.open ?? (initial ? next.defaultOpen : wasOpen));
    binding.sync(!!show, panel.contains(panel.ownerDocument.activeElement));
  }
  return { update, close: () => binding?.close(), destroy: () => binding?.destroy() };
}

export function bindPaletteShortcut(doc, open) {
  function key(event) {
    if (
      event.defaultPrevented ||
      event.repeat ||
      event.isComposing ||
      event.keyCode === 229 ||
      event.altKey ||
      event.shiftKey ||
      !(event.ctrlKey || event.metaKey) ||
      event.key.toLowerCase() !== 'k' ||
      doc.querySelector('dialog[open]')
    )
      return;
    event.preventDefault();
    open();
  }
  doc.addEventListener('keydown', key);
  return () => doc.removeEventListener('keydown', key);
}

export function restoreRadio(control, selected) {
  if (selected === undefined || !control.isConnected) return;
  control.checked = control.value === selected;
  if (!control.name || control.checked) return;
  const peers = control.getRootNode().querySelectorAll('input[type="radio"]');
  for (const peer of peers) {
    if (peer.form === control.form && peer.name === control.name && peer.value === selected) {
      peer.checked = true;
      return;
    }
  }
}

export { observeTextArea } from './textArea.js';

export { bindToastQueue } from './toastQueue.js';
