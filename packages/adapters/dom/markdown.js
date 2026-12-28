import { fromMarkdown } from 'mdast-util-from-markdown';
import { applyMarkdownCommand, pickFiles, safeMarkdownUrl } from '@dreadnought/core';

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
    if (node.type === 'link' && safeMarkdownUrl(node.url, 'href')) tag = 'a';
    if (node.type === 'image' && safeMarkdownUrl(node.url, 'src')) {
      const image = doc.createElement('img');
      image.alt = node.alt ?? '';
      image.src = node.url;
      parent.append(image);
      return;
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
  function drawPreview(text) {
    if (options.renderPreview) preview.replaceChildren(options.renderPreview(text));
    else render(preview, text);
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
      bar.setAttribute('role', 'group');
      bar.setAttribute('aria-label', options.labels?.toolbar ?? 'Форматирование Markdown');
      clear.setAttribute('aria-label', options.clearLabel ?? 'Очистить');
      cancel.hidden = !request;
      cancel.textContent = options.labels?.cancelUpload ?? 'Отменить загрузку изображения';
      for (const b of buttons) {
        const key = b.dataset.command;
        b.textContent = options.labels?.[key] ?? commands[key];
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
      if (toolbarChanged) group.replaceChildren(...(options.renderToolbar?.(controls) ?? buttons));
      for (const b of buttons) b.className = c.button ?? '';
      preview.className = c.preview ?? '';
      area.className = c.field ?? '';
      area.rows = Math.max(
        1,
        Math.min(options.minRows ?? (options.autoSize ? 5 : 6), options.maxRows ?? Infinity),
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
