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

export function mountMarkdownEditor(root, change) {
  const doc = root.ownerDocument;
  const make = (parent, tag) => parent.appendChild(doc.createElement(tag));
  const bar = make(root, 'div'),
    group = make(bar, 'div'),
    panels = make(root, 'div'),
    edit = make(panels, 'div'),
    area = make(edit, 'textarea'),
    preview = make(panels, 'div');
  panels.dataset.ui = 'markdown-editor-panels';
  edit.dataset.ui = 'markdown-editor-edit';
  preview.dataset.ui = 'markdown-editor-preview';
  preview.hidden = true;
  const undo = [],
    redo = [];
  let last = '',
    before;
  const snapshot = () => ({
    text: area.value,
    selection: { start: area.selectionStart, end: area.selectionEnd },
  });
  function save(state) {
    undo.push(state);
    if (undo.length > 100) undo.shift();
    redo.length = 0;
  }
  function publish() {
    last = area.value;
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
    preview: 'Просмотр',
  };
  function run(key) {
    if (key === 'preview') {
      preview.hidden = !preview.hidden;
      edit.hidden = !preview.hidden;
      toggle.setAttribute('aria-pressed', String(!preview.hidden));
      toggle.textContent = preview.hidden ? 'Просмотр' : 'Редактировать';
      if (preview.hidden) area.focus();
      else render(preview, area.value);
      sync();
      return;
    }
    if (area.disabled || edit.hidden) return;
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
    button.onclick = () => run(key);
  }
  const toggle = group.lastElementChild;
  function sync() {
    for (const b of group.children) b.disabled = b !== toggle && (edit.hidden || area.disabled);
  }
  area.onbeforeinput = () => {
    before = snapshot();
  };
  area.oninput = () => {
    save(before ?? { text: last, selection: { start: last.length, end: last.length } });
    before = null;
    publish();
  };
  area.onkeydown = (e) => {
    if (!(e.ctrlKey || e.metaKey) || e.isComposing) return;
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
    update({ value, label, disabled, classes: c }) {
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
        last = area.value = value;
        undo.length = redo.length = 0;
        if (!preview.hidden) render(preview, value);
      }
      sync();
    },
    destroy() {
      root.replaceChildren();
    },
  };
}
