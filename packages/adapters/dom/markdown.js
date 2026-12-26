import { fromMarkdown } from 'mdast-util-from-markdown';
import { applyMarkdownCommand } from '@dreadnought/core';

const tags = {
  paragraph: 'p',
  emphasis: 'em',
  strong: 'strong',
  listItem: 'li',
  blockquote: 'blockquote',
  inlineCode: 'code',
  thematicBreak: 'hr',
  break: 'br',
};
function render(root, text) {
  const doc = root.ownerDocument;
  function append(parent, node) {
    if (node.type === 'code') {
      const pre = doc.createElement('pre');
      pre.appendChild(doc.createElement('code')).textContent = node.value;
      parent.append(pre);
      return;
    }
    let tag = tags[node.type];
    if (node.type === 'heading') tag = 'h' + node.depth;
    if (node.type === 'list') tag = node.ordered ? 'ol' : 'ul';
    if (node.type === 'link') {
      try {
        if (['https:', 'http:', 'mailto:'].includes(new URL(node.url, doc.baseURI).protocol))
          tag = 'a';
      } catch {}
    }
    const target = tag ? parent.appendChild(doc.createElement(tag)) : parent;
    if (tag === 'a') target.href = node.url;
    if (tag === 'ol' && node.start != null) target.start = node.start;
    if (node.value) target.append(node.value);
    if (node.alt) target.append(node.alt);
    node.children?.forEach((child) => append(target, child));
  }
  root.replaceChildren();
  append(root, fromMarkdown(text));
}
export function mountMarkdownPreview(root) {
  let previous;
  return {
    update({ source, classes }) {
      root.className = classes.root ?? '';
      if (source !== previous) {
        render(root, source);
        previous = source;
      }
    },
    destroy() {
      root.replaceChildren();
    },
  };
}

export function mountMarkdownEditor(root, change, previewChange) {
  const doc = root.ownerDocument;
  const make = (parent, tag) => parent.appendChild(doc.createElement(tag));
  const editor = make(root, 'div');
  editor.dataset.ui = 'markdown-editor';
  const bar = make(editor, 'div'),
    group = make(bar, 'div'),
    panels = make(editor, 'div'),
    edit = make(panels, 'div'),
    area = make(edit, 'textarea'),
    preview = make(panels, 'div');
  panels.dataset.ui = 'markdown-editor-panels';
  edit.dataset.ui = 'markdown-editor-edit';
  preview.dataset.ui = 'markdown-editor-preview';
  preview.hidden = true;
  const undo = [],
    redo = [];
  let mode,
    controlledMode,
    limit = 100,
    initialized = false,
    composing = false;
  let last = '',
    before;
  const snapshot = () => ({
    text: area.value,
    selection: { start: area.selectionStart, end: area.selectionEnd },
  });
  function save(state) {
    undo.push(state);
    if (undo.length > limit) undo.shift();
    redo.length = 0;
  }
  function publish() {
    last = area.value;
    if (mode === 'live') render(preview, last);
    sync();
    change(last);
  }
  function restore(state) {
    area.value = state.text;
    area.focus();
    area.setSelectionRange(state.selection.start, state.selection.end);
    publish();
  }
  const commands = {
    bold: 'Жирный',
    italic: 'Курсив',
    inlineCode: 'Код',
    link: 'Ссылка',
    heading: 'Заголовок',
    undo: 'Отменить',
    redo: 'Повторить',
    edit: 'Редактирование',
    live: 'Текст и предпросмотр',
    preview: 'Предпросмотр',
  };
  const modes = ['edit', 'live', 'preview'];
  function display(next) {
    if (!modes.includes(next)) throw new TypeError('Invalid Markdown preview mode');
    mode = next;
    editor.dataset.preview = mode;
    preview.hidden = mode === 'edit';
    edit.hidden = mode === 'preview';
    for (const panel of [edit, preview]) panel.style.display = panel.hidden ? 'none' : '';
    if (!preview.hidden) render(preview, area.value);
    sync();
  }
  function run(key) {
    if (composing || area.disabled) return;
    if (modes.includes(key)) {
      if (key === mode) return;
      if (!controlledMode) display(key);
      previewChange?.(key);
      return;
    }
    if (area.readOnly || edit.hidden) return;
    if (key === 'undo' || key === 'redo') {
      const [from, to] = key === 'undo' ? [undo, redo] : [redo, undo];
      if (from.length) {
        to.push(snapshot());
        restore(from.pop());
      }
      return;
    }
    const state = snapshot();
    save(state);
    restore(applyMarkdownCommand(state, { type: key, level: 2 }));
  }
  for (const [key, name] of Object.entries(commands)) {
    const button = make(group, 'button');
    button.type = 'button';
    button.dataset.ui = 'button';
    button.textContent = name;
    button.dataset.command = key;
    button.onclick = () => run(key);
  }
  function sync() {
    for (const b of group.children) {
      const key = b.dataset.command;
      const view = modes.includes(key);
      if (view) b.setAttribute('aria-pressed', String(key === mode));
      b.disabled =
        area.disabled ||
        (!view &&
          (edit.hidden ||
            area.readOnly ||
            (key === 'undo' && !undo.length) ||
            (key === 'redo' && !redo.length)));
    }
  }
  area.oncompositionstart = () => {
    composing = true;
  };
  area.oncompositionend = () => {
    composing = false;
  };
  area.onbeforeinput = () => {
    before = snapshot();
  };
  area.oninput = () => {
    save(before ?? { text: last, selection: { start: last.length, end: last.length } });
    before = null;
    publish();
  };
  area.onkeydown = (e) => {
    if (area.readOnly || area.disabled || composing || !(e.ctrlKey || e.metaKey) || e.isComposing)
      return;
    const action = {
      b: 'bold',
      i: 'italic',
      k: 'link',
      z: e.shiftKey ? 'redo' : 'undo',
      y: 'redo',
    }[e.key.toLowerCase()];
    if (action) {
      e.preventDefault();
      run(action);
    }
  };
  return {
    update({
      value,
      defaultValue = '',
      label,
      disabled,
      readOnly = false,
      invalid = false,
      preview: current,
      defaultPreview = 'edit',
      historyLimit = 100,
      classes: c,
    }) {
      if (!Number.isInteger(historyLimit) || historyLimit < 1)
        throw new RangeError('Expected positive historyLimit');
      limit = historyLimit;
      for (const stack of [undo, redo])
        if (stack.length > limit) stack.splice(0, stack.length - limit);
      if (!initialized) {
        last = area.value = value ?? defaultValue;
        initialized = true;
      }
      controlledMode = current !== undefined;
      root.toggleAttribute('data-invalid', invalid);
      area.readOnly = readOnly;
      if (invalid) area.setAttribute('aria-invalid', 'true');
      else area.removeAttribute('aria-invalid');

      root.className = c.root ?? '';
      bar.className = c.toolbar ?? '';
      group.style.gridColumn = '1 / -1';
      group.className = c.toolbarGroup ?? '';
      for (const b of group.children) b.className = c.button ?? '';
      preview.className = c.preview ?? '';
      area.className = c.field ?? '';
      area.rows = 6;
      area.disabled = disabled;
      area.setAttribute('aria-label', label);
      if (value !== undefined && value !== last) {
        before = null;
        last = area.value = value;
        undo.length = redo.length = 0;
        if (!preview.hidden) render(preview, value);
      }
      const next = current ?? mode ?? defaultPreview;
      if (mode !== next) display(next);
      else sync();
    },
    destroy() {
      root.replaceChildren();
    },
  };
}
