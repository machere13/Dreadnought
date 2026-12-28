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
  const field = node(wrap, f.options ? 'select' : f.type === 'textarea' ? 'textarea' : 'input');
  field.dataset.slot = 'control';
  if (f.options) {
    for (const value of ['', ...f.options]) {
      const option = node(field, 'option', null, value || f.label);
      option.value = value;
    }
  }
  if (field.tagName === 'INPUT' && ['checkbox', 'url', 'email', 'tel'].includes(f.type))
    field.type = f.type;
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
      if (field.required) {
        const mark = node(label.firstElementChild, 'span', null, ' *');
        mark.dataset.slot = 'required';
        mark.setAttribute('aria-hidden', 'true');
      }
      if (field.options) {
        for (const option of input.options) option.defaultSelected = option.value === field.initial;
      } else if (input.type === 'checkbox') input.defaultChecked = field.initial === 'true';
      else input.defaultValue = field.initial ?? '';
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
  const heading = projected ? null : node(form, 'h2');
  let view;
  const body = projected ? null : node(form, 'div');
  const message = node(form, 'div');
  message.setAttribute('role', 'alert');
  message.hidden = true;
  const actions = node(form, 'div');
  const send = action(actions, 'Сохранить', null, null, 'submit');
  const reset = action(actions, 'Сбросить', null, null, 'reset');
  const result = projected ? null : node(form, 'output');
  if (result) result.hidden = true;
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
      if (view) {
        const label = node(body, 'label');
        label.dataset.kind = field.options ? 'select' : (field.type ?? 'text');
        node(label, 'span', null, field.label + (field.required ? ' *' : ''));
        const input = control(label, field, {});
        if (field.options) {
          input.options[0].textContent = 'Выберите';
          input.options[0].value = '';
        }
        input.parentElement.replaceWith(input);
        continue;
      }
      const box = node(body, 'div');
      mountFormField(box).update({ field, classes: opts.classes });
    }
    sync();
  }
  function sync() {
    for (const [index, f] of opts.fields.entries()) {
      const box = body.children[index],
        input = box.querySelector('input,select,textarea');
      if (opts.testIds) input.dataset.testid = f.key;
      else delete input.dataset.testid;
      const hidden = !!f.when && state.values[f.when.key] !== f.when.value;
      box.hidden = hidden;
      if (view) box.style.display = hidden ? 'none' : '';
      input.disabled = hidden || (view && f.options?.length === 0);
      if (hidden) {
        state = setFormValue(state, f.key, '');
        clear(input);
      }
      if (input.type === 'checkbox') input.checked = state.values[f.key] === 'true';
      else input.value = state.values[f.key];
    }
  }
  function cancel() {
    if (result) {
      result.hidden = true;
      result.style.display = 'none';
      result.textContent = '';
    }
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
    if (opts.form) {
      opts.form.setValue(
        input.name,
        input.type === 'checkbox' ? String(input.checked) : input.value,
      );
      syncExternal();
    }
    if (body) {
      state = setFormValue(
        state,
        input.name,
        input.type === 'checkbox' ? String(input.checked) : input.value,
      );
      for (const key of opts.resetOnChange?.[input.name] ?? []) {
        state = setFormValue(state, key, '');
        const target = form.elements.namedItem(key);
        if (target?.closest) clear(target);
      }
      sync();
    }
  };
  function syncExternal() {
    for (const el of controls()) {
      const value = Object.hasOwn(opts.form.values, el.name) ? opts.form.values[el.name] : '';
      if (el.type === 'checkbox') el.checked = value === 'true';
      else if (el.type !== 'file' && el.value !== value) el.value = value;
      const errors = opts.form.errors;
      clear(el, errors && Object.hasOwn(errors, el.name) ? errors[el.name] : '');
    }
  }
  form.onreset = (event) => {
    if (opts.form) {
      event.preventDefault();
      cancel();
      opts.form.reset();
      syncExternal();
      return;
    }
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
        (el.type === 'url' &&
          el.value &&
          !/^https?:\/\//i.test(el.value) &&
          'Укажите адрес сайта') ||
        (el.required && (el.type === 'checkbox' ? !el.checked : !el.value.trim())
          ? view
            ? 'Заполните поле «' + el.getAttribute('aria-label') + '»'
            : 'Заполните поле'
          : el.validationMessage);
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
      const response = opts.submitAction
        ? await opts.submitAction(
            Object.fromEntries(
              fields.map((el) => [el.name, el.type === 'checkbox' ? el.checked : el.value]),
            ),
            signal,
          )
        : opts.save
          ? await opts.save(values, signal)
          : undefined;
      if (!signal.aborted && result && opts.renderResult) {
        result.textContent = String(opts.renderResult(response));
        result.hidden = false;
        result.style.display = '';
      }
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
      if (projected && opts.form) {
        opts = {
          ...opts,
          validate: opts.validate ?? opts.form.validate,
          save: opts.save ?? opts.form.save,
        };
        syncExternal();
      }
      const c = opts.classes;
      form.className = c.form ?? '';
      if (heading) {
        heading.hidden = !opts.title;
        heading.textContent = opts.title ?? '';
      }
      if (body) body.className = c.form ?? '';
      actions.className = c.actions ?? '';
      send.className = c.primary ?? '';
      reset.className = c.button ?? '';
      message.className = c.error ?? '';
      if (body && c.view && !opts.embedded) {
        if (!view) {
          view = node(root, 'section', c.view);
          view.append(node(view, 'h1'), form, result);
          result.style.display = 'none';
          heading.remove();
          body.style.display = 'contents';
        }
        view.firstElementChild.textContent = opts.title ?? '';
        view.firstElementChild.hidden = !opts.title;
        form.className = [c.form, c.panel].join(' ');
        actions.className = c.formActions;
        reset.className = c.reset;
        message.className = '';
      }
      send.textContent = opts.submitLabel || (view ? 'Отправить' : 'Сохранить');
      if (body && (!old.fields || JSON.stringify(old.fields) !== JSON.stringify(opts.fields))) {
        cancel();
        draw();
      } else if (body && state && old.testIds !== opts.testIds) sync();
    },
    destroy() {
      cancel();
      form.oninput = form.onreset = form.onsubmit = null;
      message.remove();
      actions.remove();
      if (!projected) (view ?? form).remove();
    },
  };
}
export const mountFormView = (root, emit) => mountForm(root, emit, false);
export const mountProjectedForm = (root, emit) => mountForm(root, emit, true);
