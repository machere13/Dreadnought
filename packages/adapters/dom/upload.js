import { svg } from './chartSvg.js';
import { getUploadSelection, getUploadItemState } from '@dreadnought/core';

const labels = {
  ready: 'Готов к отправке',
  uploading: 'Загружается',
  success: 'Загружен',
  error: 'Не удалось загрузить',
  canceled: 'Загрузка отменена',
};
const reasons = {
  type: 'Недопустимый формат',
  size: 'Превышен размер файла',
  count: 'Слишком много файлов',
};
export function mountUpload(root, change) {
  const make = (parent, tag, slot) => {
    const el = parent.appendChild(root.ownerDocument.createElement(tag));
    if (slot) el.dataset.slot = slot;
    return el;
  };
  const zone = make(root, 'div', 'dropzone'),
    input = make(zone, 'input'),
    hint = make(zone, 'span'),
    pickHolder = make(zone, 'span'),
    pick = make(pickHolder, 'button'),
    list = make(root, 'ul', 'list'),
    errors = make(root, 'div', 'rejections');
  hint.textContent = 'Перетащите файлы сюда или выберите их кнопкой';
  pickHolder.dataset.action = 'pick';
  list.setAttribute('aria-label', 'Выбранные файлы');
  list.hidden = errors.hidden = true;
  root.dataset.ui = 'upload';
  input.type = 'file';
  input.hidden = true;
  pick.type = 'button';
  pick.dataset.ui = 'button';
  errors.setAttribute('role', 'alert');
  const items = new Set();
  let options;
  const publish = () => change(Array.from(items, (item) => item.file));
  function draw(item) {
    const { state, file, node } = item;
    node.replaceChildren();
    node.dataset.state = state.status;
    const fileInfo = make(node, 'div', 'file');
    make(fileInfo, 'span', 'name').textContent = file.name;
    const status = (item.status = make(fileInfo, 'span', 'status'));
    status.textContent = state.error || labels[state.status];
    if (state.progress != null && state.status === 'uploading')
      status.textContent += ' ' + state.progress + '%';
    const actions = make(node, 'div', 'actions');
    function action(label, fn) {
      const kind = {
        Повторить: 'retry',
        Удалить: 'remove',
        Загрузить: 'start',
        Отменить: 'cancel',
      }[label];
      const holder = make(actions, 'span');
      holder.dataset.action = kind;
      const b = make(holder, 'button');
      b.type = 'button';
      b.dataset.ui = 'button';
      b.setAttribute('aria-label', label + ' ' + file.name);
      const c = options.classes;
      b.className = kind === 'start' ? (c.button ?? '') : (c.action ?? '');
      if (c.icon && kind !== 'start') {
        const icon = make(make(b, 'span', 'icon'), 'span');
        icon.className = c.icon;
        icon.dataset.ui = 'icon';
        icon.setAttribute('aria-hidden', 'true');
        const key = kind === 'retry' ? 'retry' : 'close';
        svg(svg(icon, 'svg', { viewBox: c[key + 'Box'], fill: 'currentColor' }), 'path', {
          d: c[key + 'Path'],
        });
      } else b.textContent = label;
      b.disabled = !!options.disabled && ['start', 'retry'].includes(kind);
      b.onclick = fn;
    }
    if (options.upload) {
      const model = options.upload;
      if (state.status === 'uploading') action('Отменить', () => model.cancel(state.id));
      else {
        if (state.status === 'ready') action('Загрузить', () => model.start(state.id));
        if (['error', 'canceled'].includes(state.status))
          action('Повторить', () => model.retry(state.id));
      }
      action('Удалить', () => model.remove(state.id));
      return;
    }
    if (state.status === 'uploading')
      action('Отменить', () => {
        item.controller.abort();
        item.state = getUploadItemState(state, { type: 'cancel' });
        draw(item);
      });
    else {
      if (state.status === 'canceled' || state.status === 'error')
        action('Повторить', () => start(item));
    }
    action('Удалить', () => {
      item.controller?.abort();
      const neighbor = node.nextElementSibling ?? node.previousElementSibling;
      items.delete(item);
      node.remove();
      list.hidden = !items.size;
      (neighbor?.querySelector('button:enabled') ?? pick).focus({ preventScroll: true });
      publish();
    });
  }
  async function start(item) {
    if (!options.request) {
      draw(item);
      return;
    }
    const { signal } = (item.controller = new AbortController());
    item.state = getUploadItemState(item.state, {
      type: item.state.status === 'ready' ? 'start' : 'retry',
    });
    draw(item);
    try {
      await options.request(item.file, signal, (value) => {
        if (signal.aborted || item.state.status !== 'uploading') return;
        item.state = getUploadItemState(item.state, { type: 'progress', value });
        item.status.textContent = 'Загрузка ' + (item.state.progress ?? 0) + '%';
      });
      if (signal.aborted) return;
      item.state = getUploadItemState(item.state, { type: 'success' });
    } catch (error) {
      if (signal.aborted) return;
      item.state = getUploadItemState(item.state, {
        type: 'error',
        error: error?.message || 'Ошибка загрузки',
      });
    }
    draw(item);
  }
  function add(files) {
    if (options.disabled) return;
    if (options.upload) {
      options.upload.add(files);
      return;
    }
    const { accepted, rejected } = getUploadSelection(files, items.size, options);
    errors.replaceChildren();
    for (const { index, reason } of rejected)
      make(errors, 'p').textContent = files[index].name + ' — ' + reasons[reason];
    for (const index of accepted) {
      const item = {
        file: files[index],
        state: { status: 'ready' },
        node: make(list, 'li', 'item'),
      };
      items.add(item);
      start(item);
    }
    errors.hidden = !rejected.length;
    list.hidden = !items.size;
    if (accepted.length) publish();
  }
  pick.onclick = () => input.click();
  input.onchange = () => {
    add(Array.from(input.files));
    input.value = '';
  };
  zone.ondragenter = zone.ondragover = (e) => {
    if (e.dataTransfer?.types && !Array.from(e.dataTransfer.types).includes('Files')) return;
    e.preventDefault();
    root.toggleAttribute('data-dragging', options.dropzone !== false && !options.disabled);
  };
  zone.ondragleave = () => root.removeAttribute('data-dragging');
  zone.ondrop = (e) => {
    e.preventDefault();
    zone.ondragleave();
    if (options.dropzone !== false && e.dataTransfer) add(Array.from(e.dataTransfer.files));
  };
  return {
    update(opts) {
      if (options?.upload || opts.upload) {
        for (const item of items) item.controller?.abort();
        items.clear();
        list.replaceChildren();
        errors.replaceChildren();
      }
      if (opts.upload) {
        opts = { ...opts, disabled: opts.disabled || !!opts.upload.disabled };
        for (const state of opts.upload.items)
          items.add({ file: state.file, state, node: make(list, 'li', 'item') });
        for (const { file, reason } of opts.upload.rejections ?? [])
          make(errors, 'p').textContent = file.name + ' — ' + reasons[reason];
      }
      options = opts;
      root.className = opts.classes.root ?? '';
      root.toggleAttribute('data-dropzone', opts.dropzone !== false);
      if (opts.dropzone === false || opts.disabled) zone.ondragleave();
      root.toggleAttribute('data-disabled', opts.disabled);
      hint.hidden = opts.dropzone === false;
      errors.hidden = !errors.childElementCount;
      list.hidden = !items.size;
      pick.textContent = opts.label;
      pick.className = opts.classes.button ?? '';
      pick.disabled = input.disabled = opts.disabled;
      input.multiple = opts.multiple;
      input.accept = opts.accept ?? '';
      items.forEach(draw);
    },
    destroy() {
      items.forEach((item) => item.controller?.abort());
      items.clear();
      root.replaceChildren();
    },
  };
}
