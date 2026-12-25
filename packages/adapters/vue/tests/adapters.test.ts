import { afterEach, expect, it, vi } from 'vitest';
import { createApp, h, nextTick, ref, type VNode } from 'vue';
import { ButtonAdapter, SwitchAdapter, PaginationAdapter } from '../src/unstyled.ts';
import { usePagination } from '../src/logic.ts';

const unmounts: (() => void)[] = [];
function mount(render: () => VNode) {
  const root = document.createElement('div');
  document.body.appendChild(root);
  const app = createApp({ render });
  app.mount(root);
  unmounts.push(() => app.unmount());
  return root;
}
afterEach(() => {
  for (const unmount of unmounts.splice(0)) unmount();
  document.body.replaceChildren();
});

it('preserves native action semantics and blocks links in a loading state', async () => {
  const click = vi.fn();
  const loading = ref(false);
  const root = mount(() =>
    h(
      ButtonAdapter,
      {
        loading: loading.value,
        href: loading.value ? '/docs' : undefined,
        onClick: click,
      },
      () => 'Docs',
    ),
  );
  const button = root.querySelector('button')!;
  expect(button.type).toBe('button');
  button.click();
  loading.value = true;
  await nextTick();
  const link = root.querySelector('a')!;
  expect(link.hasAttribute('href')).toBe(false);
  expect(link.getAttribute('aria-busy')).toBe('true');
  expect(link.tabIndex).toBe(0);
  link.click();
  expect(click).toHaveBeenCalledTimes(1);
});

it('restores a rejected switch request and prevents changes while loading', async () => {
  const request = vi.fn();
  const loading = ref(false);
  const root = mount(() =>
    h(SwitchAdapter, {
      modelValue: false,
      loading: loading.value,
      'onUpdate:modelValue': request,
    }),
  );
  const input = root.querySelector('input')!;
  input.click();
  await nextTick();
  expect(input.checked).toBe(false);
  expect(request).toHaveBeenCalledExactlyOnceWith(true);
  loading.value = true;
  await nextTick();
  input.click();
  expect(input.checked).toBe(false);
  expect(request).toHaveBeenCalledTimes(1);
});

it('resets the native field without emitting a second request', async () => {
  const request = vi.fn();
  const root = mount(() =>
    h('form', [
      h(SwitchAdapter, { name: 'unread', defaultChecked: true, 'onUpdate:modelValue': request }),
    ]),
  );
  const form = root.querySelector('form')!;
  const input = root.querySelector('input')!;
  input.click();
  await nextTick();
  expect(new FormData(form).has('unread')).toBe(false);
  form.reset();
  await nextTick();
  expect(new FormData(form).get('unread')).toBe('on');
  expect(request).toHaveBeenCalledExactlyOnceWith(false);
});

it('clamps a local page on filtering and remembers it after clearing', async () => {
  const total = ref(37);
  const change = vi.fn();
  const root = mount(() =>
    h(PaginationAdapter, {
      total: total.value,
      defaultCurrent: 4,
      showTotal: true,
      onChange: change,
    }),
  );
  const current = () => root.querySelector('[aria-current="page"]')?.textContent;
  expect(current()).toBe('4');
  total.value = 8;
  await nextTick();
  expect(root.querySelector('[data-slot="total"]')?.textContent).toBe('1–8 из 8');
  total.value = 37;
  await nextTick();
  expect(current()).toBe('1');
  expect(change).not.toHaveBeenCalled();
  root.querySelector<HTMLButtonElement>('[aria-label="Следующая страница"]')!.click();
  await nextTick();
  expect(current()).toBe('2');
  expect(change).toHaveBeenCalledExactlyOnceWith({ current: 2, pageSize: 10 });
});

it('separates controlled page and local size and ignores duplicate and disabled requests', () => {
  const request = vi.fn();
  const props = ref({ total: 37, current: 2, disabled: false });
  const pager = usePagination(props, request);
  pager.changePage(2);
  pager.changePageSize(20);
  expect(pager.state.value).toMatchObject({ current: 2, pageSize: 20 });
  expect(request.mock.calls[0][0]).toEqual({ current: 1, pageSize: 20 });
  props.value.disabled = true;
  pager.changePage(1);
  expect(request).toHaveBeenCalledTimes(1);
});
