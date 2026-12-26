import { createFormState, setFormValue } from '@dreadnought/core';

export function node(parent, tag, cls, text) {
  const el = parent.appendChild(parent.ownerDocument.createElement(tag));
  el.className = cls ?? '';
  if (text != null) el.textContent = text;
  return el;
}
export function action(parent, label, cls, click, type = 'button') {
  const b = node(parent, 'button', cls, label);
  b.type = type;
  b.dataset.ui = 'button';
  b.onclick = click;
  return b;
}
export function control(parent, f, c) {
  const wrap = node(parent, 'div', c.input);
  wrap.dataset.ui = 'input';
  const field = node(wrap, f.options ? 'select' : 'input');
  field.dataset.slot = 'control';
  if (f.options) {
    for (const value of ['', ...f.options]) {
      const option = node(field, 'option', null, value || f.label);
      option.value = value;
    }
  }
  field.name = f.key;
  field.required = !!f.required;
  field.setAttribute('aria-label', f.label);
  return field;
}
let uid = 0;
export function mountFormField(root) {
  let previous;
  return {
    update({ field, classes: c }) {
      if (previous && JSON.stringify(previous) === JSON.stringify(field)) return;
      previous = field;
      root.replaceChildren();
      const label = node(root, 'label', c.field);
      node(label, 'span', null, field.label).dataset.slot = 'label';
      const input = control(label, field, c);
      if (field.options) {
        for (const option of input.options) option.defaultSelected = option.value === field.initial;
      } else input.defaultValue = field.initial ?? '';
      const error = node(label, 'span');
      error.dataset.slot = 'error';
      error.id = 'dn-field-error-' + ++uid;
      error.hidden = true;
      input.setAttribute('aria-describedby', error.id);
    },
    destroy() {
      root.replaceChildren();
    },
  };
}

export function mountForm(root, emit, projected = false) {
  const form = projected ? root : node(root, 'form');
  form.noValidate = true;
  const body = projected ? null : node(form, 'div');
  const message = node(form, 'div');
  message.setAttribute('role', 'alert');
  message.hidden = true;
  const actions = node(form, 'div');
  const send = action(actions, 'Сохранить', null, null, 'submit');
  const reset = action(actions, 'Сбросить', null, null, 'reset');
  let opts = {},
    state,
    request;
  const controls = () => Array.from(form.elements).filter((el) => el.name && !el.disabled);
  function clear(input, text = '') {
    const error = input.closest('label')?.querySelector('[data-slot=error]');
    if (error) {
      error.textContent = text;
      error.hidden = !text;
    }
    input.setAttribute('aria-invalid', String(!!text));
  }
  function draw() {
    body.replaceChildren();
    const fields = opts.fields;
    state = createFormState(Object.fromEntries(fields.map((f) => [f.key, f.initial ?? ''])));
    for (const field of fields) {
      const box = node(body, 'div');
      mountFormField(box).update({ field, classes: opts.classes });
    }
    sync();
  }
  function sync() {
    for (const [index, f] of opts.fields.entries()) {
      const box = body.children[index],
        input = box.querySelector('input,select');
      const hidden = !!f.when && state.values[f.when.key] !== f.when.value;
      box.hidden = input.disabled = hidden;
      if (hidden) {
        state = setFormValue(state, f.key, '');
        clear(input);
      }
      input.value = state.values[f.key];
    }
  }
  function cancel() {
    request?.abort();
    request = null;
    send.disabled = false;
    message.hidden = true;
  }
  form.oninput = (e) => {
    const input = e.target;
    if (!input.name) return;
    cancel();
    clear(input);
    if (body) {
      state = setFormValue(state, input.name, input.value);
      sync();
    }
  };
  form.onreset = () => {
    cancel();
    if (body) draw();
    else controls().forEach((input) => clear(input));
  };
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (send.disabled) return;
    const fields = controls();
    const values = Object.fromEntries(
      fields.map((el) => [el.name, el.type === 'checkbox' ? String(el.checked) : el.value]),
    );
    const errors = opts.validate?.(values) ?? {};
    let first, firstError;
    for (const el of fields) {
      const error =
        (Object.hasOwn(errors, el.name) && errors[el.name]) ||
        (el.required && !el.value.trim() ? 'Заполните поле' : el.validationMessage);
      clear(el, error);
      if (error && !first) {
        first = el;
        firstError = error;
      }
    }
    message.hidden = true;
    if (first) {
      if (!first.closest('label')?.querySelector('[data-slot=error]')) {
        message.hidden = false;
        message.textContent = firstError;
      }
      first.focus();
      return;
    }
    const { signal } = (request = new AbortController());
    send.disabled = true;
    message.hidden = true;
    try {
      if (opts.save) await opts.save(values, signal);
      if (!signal.aborted) emit(values);
    } catch (err) {
      if (!signal.aborted) {
        message.hidden = false;
        message.textContent = err?.message || 'Не удалось сохранить';
      }
    } finally {
      if (!signal.aborted) send.disabled = false;
    }
  };
  return {
    update(options) {
      const old = opts;
      opts = options;
      const c = opts.classes;
      form.className = c.form ?? '';
      if (body) body.className = c.form ?? '';
      actions.className = c.actions ?? '';
      send.className = c.primary ?? '';
      reset.className = c.button ?? '';
      message.className = c.error ?? '';
      send.textContent = opts.submitLabel || 'Сохранить';
      if (body && (!old.fields || JSON.stringify(old.fields) !== JSON.stringify(opts.fields))) {
        cancel();
        draw();
      }
    },
    destroy() {
      cancel();
      form.oninput = form.onreset = form.onsubmit = null;
      message.remove();
      actions.remove();
      if (!projected) form.remove();
    },
  };
}
export const mountFormView = (root, emit) => mountForm(root, emit, false);
export const mountProjectedForm = (root, emit) => mountForm(root, emit, true);
