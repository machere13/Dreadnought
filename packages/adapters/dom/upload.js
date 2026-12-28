import { getUploadSelection, getUploadItemState } from '@dreadnought/core';

const labels = {
  ready: 'Выбран',
  uploading: 'Загрузка',
  success: 'Загружен',
  error: 'Ошибка',
  canceled: 'Отменено',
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
    pick = make(zone, 'button'),
    list = make(root, 'ul', 'list'),
    errors = make(root, 'div', 'rejections');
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
    make(node, 'span', 'file').textContent = file.name;
    const status = (item.status = make(node, 'span', 'status'));
    status.textContent = state.error || labels[state.status];
    if (state.progress != null && state.status === 'uploading')
      status.textContent += ' ' + state.progress + '%';
    const actions = make(node, 'div', 'actions');
    function action(label, fn) {
      const b = make(actions, 'button');
      b.type = 'button';
      b.dataset.ui = 'button';
      b.className = options.classes.button ?? '';
      b.textContent = label;
      b.disabled = options.disabled;
      b.onclick = fn;
    }
    if (options.upload) {
      const model = options.upload;
      if (state.status === 'uploading') action('Отменить', () => model.cancel(state.id));
      else {
        if (state.status === 'ready') action('Загрузить', () => model.start(state.id));
        if (['error', 'canceled'].includes(state.status))
          action('Повторить', () => model.retry(state.id));
        action('Удалить', () => model.remove(state.id));
      }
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
      action('Удалить', () => {
        items.delete(item);
        node.remove();
        publish();
      });
    }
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
    if (accepted.length) publish();
  }
  pick.onclick = () => input.click();
  input.onchange = () => {
    add(Array.from(input.files));
    input.value = '';
  };
  zone.ondragover = (e) => {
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
