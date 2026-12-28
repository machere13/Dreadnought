import { svg } from './chartSvg.js';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { applyMarkdownCommand, pickFiles, safeMarkdownUrl } from '@dreadnought/core';

import { gfmFromMarkdown } from 'mdast-util-gfm';
import { gfm } from 'micromark-extension-gfm';
import { toHast } from 'mdast-util-to-hast';

const markdownOptions = { extensions: [gfm()], mdastExtensions: [gfmFromMarkdown()] };
function render(root, text) {
  const doc = root.ownerDocument;
  function append(parent, node) {
    if (node.type === 'text') {
      parent.append(node.value);
      return;
    }
    if (node.type !== 'element') return;
    if (node.tagName === 'table') {
      parent = parent.appendChild(doc.createElement('div'));
      parent.dataset.ui = 'markdown-preview-table';
    }
    const element = doc.createElement(node.tagName);
    for (const [key, value] of Object.entries(node.properties)) {
      if (value == null || value === false) continue;
      if (key === 'href' || key === 'src') {
        const url = safeMarkdownUrl(String(value), key);
        if (url) element.setAttribute(key, url);
      } else if (key === 'className') element.className = [value].flat().join(' ');
      else if (key === 'align') element.style.textAlign = value;
      else if (key === 'tabIndex') element.tabIndex = Number(value);
      else if (
        [
          'id',
          'title',
          'alt',
          'start',
          'checked',
          'disabled',
          'type',
          'ariaLabel',
          'ariaDescribedBy',
          'dataFootnoteRef',
          'dataFootnoteBackref',
          'dataFootnotes',
        ].includes(key)
      ) {
        element.setAttribute(
          key.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase()),
          value === true ? '' : String(value),
        );
      }
    }
    for (const child of node.children) append(element, child);
    parent.append(element);
  }
  const fragment = doc.createDocumentFragment();
  for (const node of toHast(fromMarkdown(text, markdownOptions)).children) append(fragment, node);
  root.replaceChildren(fragment);
}
export function mountMarkdownPreview(root) {
  let previous;
  return {
    update({ source, classes }) {
      root.dataset.ui = 'markdown-preview';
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
  const clear = make(edit, 'button'),
    count = make(edit, 'span'),
    cancel = make(bar, 'button'),
    error = make(editor, 'div');
  clear.type = cancel.type = 'button';
  clear.dataset.slot = 'clear';
  clear.textContent = '×';
  count.dataset.slot = 'count';
  error.setAttribute('role', 'alert');
  error.hidden = true;
  let options = {},
    request;
  function abortUpload() {
    request?.abort();
    request = undefined;
    cancel.hidden = true;
  }
  cancel.onclick = () => {
    abortUpload();
    area.focus();
  };
  clear.onclick = () => {
    if (area.readOnly || area.disabled || composing || !area.value) return;
    save(snapshot());
    restore({ text: '', selection: { start: 0, end: 0 } });
  };
  async function upload(state) {
    abortUpload();
    error.hidden = true;
    const controller = (request = new AbortController());
    const { signal } = controller;
    cancel.hidden = false;
    try {
      const [file] = await pickFiles({ accept: 'image/*', signal });
      if (signal.aborted || !file) return;
      if (!file.type.startsWith('image/')) throw new TypeError('Expected image');
      const url = await options.uploadImage(file, { signal });
      if (signal.aborted) return;
      const destination = typeof url === 'string' && safeMarkdownUrl(url, 'src');
      if (!destination) throw new TypeError('Invalid image URL');
      const next = applyMarkdownCommand(state, { type: 'image', destination });
      save(state);
      restore(next);
    } catch {
      if (!signal.aborted) {
        error.hidden = false;
        error.textContent = options.labels?.uploadError ?? 'Не удалось загрузить изображение';
      }
    } finally {
      if (request === controller) abortUpload();
    }
  }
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
    abortUpload();
    error.hidden = true;
    last = area.value;
    if (mode === 'live') drawPreview(last);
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
    strikethrough: 'Зачёркнутый',
    quote: 'Цитата',
    unorderedList: 'Маркированный список',
    orderedList: 'Нумерованный список',
    codeBlock: 'Блок кода',
    image: 'Изображение',
    table: 'Таблица',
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
    if (!preview.hidden) drawPreview(area.value);
    sync();
  }
  function run(key) {
    if (composing || (area.disabled && !(options.classes.icon && modes.includes(key)))) return;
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
    if (key === 'image' && options.uploadImage) {
      void upload(state);
      return;
    }
    const command =
      key === 'orderedList' || key === 'unorderedList'
        ? { type: 'list', style: key === 'orderedList' ? 'ordered' : 'unordered' }
        : { type: key, level: 2 };
    const next = applyMarkdownCommand(state, command);
    save(state);
    restore(next);
  }
  for (const [key, name] of Object.entries(commands)) {
    const button = make(group, 'button');
    button.type = 'button';
    button.dataset.ui = 'button';
    button.textContent = name;
    button.dataset.command = key;
    button.onclick = () => run(key);
  }
  const buttons = Array.from(group.children);
  const controls = Object.freeze(Object.fromEntries(buttons.map((b) => [b.dataset.command, b])));
  const groups = [
    ['bold', 'italic', 'strikethrough'],
    ['heading', 'quote', 'unorderedList', 'orderedList'],
    ['inlineCode', 'codeBlock'],
    ['link', 'image', 'table'],
    ['undo', 'redo'],
    modes,
  ];
  function toolbar(c) {
    bar.replaceChildren();
    for (const keys of groups) {
      const section = make(bar, 'div');
      section.className = c.toolbarGroup;
      section.setAttribute('role', 'group');
      for (const key of keys) section.append(controls[key]);
    }
    bar.children[4].append(cancel);
  }
  bar.onkeydown = (e) => {
    if (
      bar.getAttribute('role') !== 'toolbar' ||
      !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)
    )
      return;
    const enabled = Array.from(bar.querySelectorAll('button:enabled:not([hidden])'));
    const index = enabled.indexOf(e.target);
    if (index < 0) return;
    const next =
      e.key === 'Home'
        ? 0
        : e.key === 'End'
          ? enabled.length - 1
          : (index + (e.key === 'ArrowRight' ? 1 : -1) + enabled.length) % enabled.length;
    e.preventDefault();
    enabled[index].tabIndex = -1;
    enabled[next].tabIndex = 0;
    enabled[next].focus();
  };
  function drawPreview(text) {
    if (options.renderPreview) preview.replaceChildren(options.renderPreview(text));
    else if (options.classes.preview) {
      preview.replaceChildren();
      const body = make(preview, 'div');
      body.className = options.classes.preview;
      body.dataset.ui = 'markdown-preview';
      render(body, text);
    } else render(preview, text);
  }
  function sync() {
    clear.hidden = !options.allowClear || !area.value || area.disabled || area.readOnly;
    count.hidden = !options.showCount;
    if (options.showCount) count.textContent = String(area.value.length);
    if (options.autoSize && !edit.hidden) {
      area.style.height = 'auto';
      const style = doc.defaultView.getComputedStyle(area);
      const line = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2 || 16;
      const padding = (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0);
      const border =
        (parseFloat(style.borderTopWidth) || 0) + (parseFloat(style.borderBottomWidth) || 0);
      const rows = Math.min(
        options.maxRows ?? Infinity,
        Math.max(area.rows, Math.ceil((area.scrollHeight - padding) / line)),
      );
      area.style.height =
        rows * line + (style.boxSizing === 'border-box' ? padding + border : 0) + 'px';
    } else area.style.height = '';
    for (const b of buttons) {
      const key = b.dataset.command;
      const view = modes.includes(key);
      if (view) b.setAttribute('aria-pressed', String(key === mode));
      b.disabled =
        (area.disabled && (!view || !options.classes.icon)) ||
        (!view &&
          (edit.hidden ||
            area.readOnly ||
            (key === 'undo' && !undo.length) ||
            (key === 'redo' && !redo.length)));
    }
    if (bar.getAttribute('role') === 'toolbar') {
      const active =
        bar.querySelector('button:enabled[tabindex="0"]') ?? bar.querySelector('button:enabled');
      for (const b of buttons) b.tabIndex = b === active ? 0 : -1;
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
    update(nextOptions) {
      const {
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
      } = nextOptions;
      if (
        disabled ||
        readOnly ||
        nextOptions.uploadImage !== options.uploadImage ||
        (value !== undefined && value !== last)
      )
        abortUpload();
      const toolbarChanged = options.renderToolbar !== nextOptions.renderToolbar;
      const previewChanged = options.renderPreview !== nextOptions.renderPreview;
      options = nextOptions;
      bar.hidden = options.toolbar === false;
      bar.style.display = bar.hidden ? 'none' : '';
      const styled = c.icon && !options.renderToolbar;
      bar.setAttribute('role', styled ? 'toolbar' : 'group');
      bar.setAttribute('aria-label', options.labels?.toolbar ?? 'Форматирование Markdown');
      clear.setAttribute('aria-label', options.clearLabel ?? 'Очистить');
      cancel.hidden = !request;
      cancel.textContent = options.labels?.cancelUpload ?? 'Отменить загрузку изображения';
      for (const b of buttons) {
        const key = b.dataset.command;
        const label = options.labels?.[key] ?? commands[key];
        if (styled) {
          b.title = label;
          b.setAttribute('aria-label', label);
          if (!b.firstElementChild) {
            b.replaceChildren();
            const holder = make(b, 'span');
            holder.dataset.slot = 'icon';
            const icon = make(holder, 'span');
            icon.className = c.icon;
            icon.dataset.ui = 'icon';
            icon.setAttribute('aria-hidden', 'true');
            svg(svg(icon, 'svg', { viewBox: c[key + 'Box'], fill: 'currentColor' }), 'path', {
              d: c[key + 'Path'],
            });
          }
        } else b.textContent = label;
      }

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
      if (styled) {
        if (!bar.querySelector('[role=group]') || toolbarChanged) toolbar(c);
      } else if (toolbarChanged) {
        bar.replaceChildren(group, cancel);
        group.replaceChildren(...(options.renderToolbar?.(controls) ?? buttons));
      }
      for (const b of buttons) b.className = c.button ?? '';
      area.dataset.ui = 'markdown-editor-input';
      area.className = c.field ?? '';
      area.rows = Math.max(
        1,
        Math.min(options.minRows ?? (options.autoSize ? 5 : 8), options.maxRows ?? Infinity),
      );
      area.disabled = disabled;
      area.setAttribute('aria-label', label);
      const changed = value !== undefined && value !== last;
      if (changed) {
        before = null;
        last = area.value = value;
        undo.length = redo.length = 0;
      }
      const next = current ?? mode ?? defaultPreview;
      if (mode !== next) display(next);
      else {
        if (!preview.hidden && (previewChanged || changed)) drawPreview(area.value);
        sync();
      }
    },
    destroy() {
      abortUpload();
      root.replaceChildren();
    },
  };
}
