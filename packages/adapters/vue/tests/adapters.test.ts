import { afterEach, expect, it, vi } from 'vitest';
import { createApp, h, nextTick, ref, type VNode } from 'vue';
import {
  CommandPaletteAdapter,
  ModalAdapter,
  DrawerAdapter,
  CodeBlockAdapter,
  AvatarAdapter,
  BadgeAdapter,
  MarkAdapter,
  ListAdapter,
  DescriptionsAdapter,
  TimelineAdapter,
  StatisticAdapter,
  TreeSelectAdapter,
  CascaderAdapter,
  BarChartAdapter,
  HistogramAdapter,
  LineChartAdapter,
  ScatterChartAdapter,
  PieChartAdapter,
  RadarChartAdapter,
  HeatmapAdapter,
  BoxPlotAdapter,
  CandlestickChartAdapter,
  WaterfallChartAdapter,
  FunnelChartAdapter,
  GaugeAdapter,
  SankeyAdapter,
  TreemapAdapter,
  FormAdapter,
  FormFieldAdapter,
  FormViewAdapter,
  DataGridAdapter,
  FilterBarAdapter,
  CrudViewAdapter,
  TableAdapter,
  DatePickerAdapter,
  TimePickerAdapter,
  UploadAdapter,
  MarkdownPreviewAdapter,
  MarkdownEditorAdapter,
  TransferAdapter,
  SplitterAdapter,
  ToolbarAdapter,
  SliderAdapter,
  TabsAdapter,
  AccordionAdapter,
  TreeAdapter,
  TooltipAdapter,
  PopoverAdapter,
  MenuAdapter,
  DropdownAdapter,
  PopconfirmAdapter,
  IconAdapter,
  LoaderAdapter,
  CheckboxGroupAdapter,
  RadioGroupAdapter,
  EmptyAdapter,
  SkeletonAdapter,
  ProgressAdapter,
  AlertAdapter,
  ToastAdapter,
  ToastViewportAdapter,
  CheckboxAdapter,
  RadioAdapter,
  SelectAdapter,
  InputAdapter,
  TextAreaAdapter,
  ButtonAdapter,
  SwitchAdapter,
  PaginationAdapter,
} from '../src/unstyled.ts';
import { usePagination, useToastQueue } from '../src/logic.ts';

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

it('updates text models, keeps native attributes and ignores read-only edits', async () => {
  const value = ref('Start');
  const root = mount(() =>
    h('form', [
      h(InputAdapter, {
        modelValue: value.value,
        name: 'title',
        maxLength: 30,
        allowClear: true,
        showCount: true,
        invalid: true,
        'onUpdate:modelValue': (text: string) => {
          value.value = text;
        },
      }),
      h(TextAreaAdapter, {
        rows: 4,
        modelValue: value.value,
        readOnly: true,
        'onUpdate:modelValue': (text: string) => {
          value.value = text;
        },
      }),
    ]),
  );
  const input = root.querySelector('input')!;
  const area = root.querySelector('textarea')!;
  expect(input.maxLength).toBe(30);
  expect(input.getAttribute('aria-invalid')).toBe('true');
  expect(area.rows).toBe(4);
  expect(area.readOnly).toBe(true);
  input.value = 'Changed';
  input.dispatchEvent(new Event('input'));
  await nextTick();
  expect(area.value).toBe('Changed');
  area.value = 'Blocked';
  area.dispatchEvent(new Event('input'));
  expect(value.value).toBe('Changed');
  expect(root.querySelector('[data-slot=count]')?.textContent).toContain('7');
  root.querySelector('button')!.click();
  await nextTick();
  expect(value.value).toBe('');
  expect(document.activeElement).toBe(input);
});

it('binds native choices and skips unavailable options', async () => {
  const done = ref(false),
    selected = ref('a');
  const root = mount(() =>
    h('form', [
      h(CheckboxAdapter, {
        modelValue: done.value,
        'onUpdate:modelValue': (v) => (done.value = v),
      }),
      h(RadioAdapter, {
        name: 'team',
        modelValue: selected.value,
        value: 'b',
        'onUpdate:modelValue': (v) => (selected.value = v),
      }),
      h(SelectAdapter, {
        modelValue: selected.value,
        options: [
          { label: 'A', value: 'a' },
          { label: 'B', value: 'b' },
          { label: 'C', value: 'c', disabled: true },
        ],
        'onUpdate:modelValue': (v) => (selected.value = v),
      }),
    ]),
  );
  const [checkbox, radio] = root.querySelectorAll('input');
  checkbox!.click();
  radio!.click();
  await nextTick();
  expect(done.value).toBe(true);
  const select = root.querySelector('select')!;
  expect(select.value).toBe('b');
  select.value = 'c';
  select.dispatchEvent(new Event('change'));
  await nextTick();
  expect(select.value).toBe('b');
  select.value = 'a';
  select.dispatchEvent(new Event('change'));
  await nextTick();
  expect(radio!.checked).toBe(false);
});

import { verifyIndicators } from '../../tests/indicatorContract.mjs';
it('conforms to the shared accessibility contract', async () => {
  const loading = ref(true);
  const root = mount(() =>
    h('div', [
      h(IconAdapter),
      h(IconAdapter, { label: 'Search' }),
      h(
        LoaderAdapter,
        { loading: loading.value, showLabel: true },
        { default: () => [h('button', 'Save')] },
      ),
    ]),
  );
  await verifyIndicators(root, async (value: boolean) => {
    loading.value = value;
    await nextTick();
  });
});
it('cancels the delay when loading stops', async () => {
  vi.useFakeTimers();
  try {
    const active = ref(true);
    const root = mount(() => h(LoaderAdapter, { loading: active.value, delay: 100 }));
    expect(root.querySelector('[role=status]')).toBeNull();
    active.value = false;
    await nextTick();
    await vi.advanceTimersByTimeAsync(150);
    expect(root.querySelector('[role=status]')).toBeNull();
    active.value = true;
    await nextTick();
    await vi.advanceTimersByTimeAsync(100);
    expect(root.querySelector('[role=status]')).toBeTruthy();
  } finally {
    vi.useRealTimers();
  }
});

import { verifyFieldActions } from '../../tests/fieldContract.mjs';
it('steps within limits and toggles password visibility', async () => {
  const root = mount(() =>
    h('div', [
      h(InputAdapter, {
        type: 'number',
        defaultValue: '2',
        min: 0,
        max: 4,
        step: 2,
        stepButtonLabels: { increase: 'More', decrease: 'Less' },
        renderStepButton: (direction: string) => direction,
      }),
      h(InputAdapter, {
        type: 'password',
        defaultValue: 'example',
        passwordToggle: true,
        allowClear: true,
        clearLabel: 'Reset',
        clearContent: 'Clear',
        passwordVisibilityLabels: { show: 'Show', hide: 'Hide' },
        passwordVisibilityContent: { show: 'Reveal', hide: 'Mask' },
      }),
    ]),
  );
  await verifyFieldActions(root, () => nextTick());
});

import { verifyFeedback, verifyQueue } from '../../tests/feedbackContract.mjs';
it('supports shared groups, placeholders and notifications', async () => {
  const progress = ref(999);
  const options = [
    { label: 'Mail', value: 'mail' },
    { label: 'Chat', value: 'chat' },
  ];
  const root = mount(() =>
    h('div', [
      h(CheckboxGroupAdapter, {
        label: 'Channels',
        options: [options[0]!, { ...options[1]!, disabled: true }],
      }),
      h(RadioGroupAdapter, { name: 'radio', options, defaultValue: 'mail' }),
      h(EmptyAdapter, { reason: 'no-results', announce: true }),
      h(SkeletonAdapter, { count: 3 }),
      h(ProgressAdapter, { value: progress.value, max: 1000 }),
      h(AlertAdapter, { type: 'error', title: 'Error', closable: true }),
      h(
        ToastViewportAdapter,
        {},
        { default: () => [h(ToastAdapter, { title: 'OK', duration: 0 })] },
      ),
    ]),
  );
  await verifyFeedback(
    root,
    () => nextTick(),
    (n: number) => {
      progress.value = n;
      return nextTick();
    },
  );
});
it('resumes toast after hover and focus using the remaining duration', async () => {
  vi.useFakeTimers();
  try {
    const root = mount(() => h(ToastAdapter, { title: 'Saved', duration: 1000 }));
    const toast = root.querySelector('[data-ui=toast]')!;
    await vi.advanceTimersByTimeAsync(400);
    toast.dispatchEvent(new Event('mouseenter'));
    await nextTick();
    root.querySelector('button')!.focus();
    await nextTick();
    toast.dispatchEvent(new Event('mouseleave'));
    await nextTick();
    await vi.advanceTimersByTimeAsync(1500);
    expect(toast.isConnected).toBe(true);
    root.querySelector('button')!.blur();
    await nextTick();
    await vi.advanceTimersByTimeAsync(599);
    expect(toast.isConnected).toBe(true);
    await vi.advanceTimersByTimeAsync(1);
    expect(toast.isConnected).toBe(false);
  } finally {
    vi.useRealTimers();
  }
});

import { menuOptions, verifyOverlays } from '../../tests/overlayContract.mjs';
it('navigates enabled menu actions and retries a failed confirmation', async () => {
  let calls = 0;
  const root = mount(() =>
    h('section', [
      h(
        DropdownAdapter,
        {
          label: 'Open actions',
          items: menuOptions,
          value: 'copy',
          initialFocus: 'first',
          arrow: true,
          menuProps: { label: 'Choices' },
        },
        { trigger: () => h('span', 'Open actions') },
      ),
      h(PopconfirmAdapter, {
        label: 'Remove',
        title: 'Remove?',
        description: 'Check selection',
        errorMessage: 'Retry now',
        confirmAction: async () => {
          if (++calls === 1) throw Error('retry');
        },
      }),
    ]),
  );
  await verifyOverlays(root, nextTick);
  expect(calls).toBe(2);
});

import {
  sections,
  branches,
  verifySplit,
  verifyNavigation,
} from '../../tests/navigationContract.mjs';
it('restores tab focus, isolates accordions and propagates branch selection', async () => {
  const items = ref(sections);
  const root = mount(() =>
    h('section', [
      h(TabsAdapter, { label: 'Sections', items: items.value }),
      h(AccordionAdapter, { items: sections }),
      h(AccordionAdapter, { items: sections }),
      h(TreeAdapter, { label: 'Folders', items: branches, checkable: true, selectable: true }),
    ]),
  );
  await verifyNavigation(root, nextTick, () => (items.value = sections.slice(0, 2)));
});

it('stacks panels below the minimum width and restores the resized split', async () => {
  const root = mount(() =>
    h(
      SplitterAdapter,
      { label: 'Size' },
      { first: () => [h('span', 'Files')], default: () => [h('span', 'Preview')] },
    ),
  );
  await verifySplit(root, nextTick);
});

import { records, verifyDisplay } from '../../tests/displayContract.mjs';

it('preserves keyed list rows and handles display edge cases', async () => {
  const step = ref(0);
  const root = mount(() =>
    h('section', [
      h(AvatarAdapter, { name: 'Анна Орлова', src: 'broken.jpg' }),
      h(BadgeAdapter, { count: 100 }),
      h('div', { 'data-matches': '' }, [h(MarkAdapter, { text: 'a+b A+B', query: 'a+b' })]),
      h('div', { 'data-empty-query': '' }, [h(MarkAdapter, { text: 'a+b A+B', query: '' })]),
      h(DescriptionsAdapter, { items: records }),
      h(TimelineAdapter, { items: records, reverse: true }),
      h(StatisticAdapter, { label: 'Value', value: step.value ? 0 : -23 }),
      h('div', { 'data-custom-stat': '' }, [
        h(
          StatisticAdapter,
          { label: 'Value', value: step.value ? null : 0, change: { value: 1 } },
          {
            label: () => h('b', 'Total'),
            unit: () => h('i', 'pcs'),
            empty: () => h('em', 'Missing'),
            changeLabel: () => h('small', 'Today'),
          },
        ),
      ]),
      h(ListAdapter, {
        items: step.value === 0 ? records : step.value === 1 ? [...records].reverse() : [],
        loading: step.value === 2,
      }),
    ]),
  );
  await verifyDisplay(root, (i: number) => {
    step.value = i;
    return nextTick();
  });
});

import { people, choices, verifyPickers } from '../../tests/pickersContract.mjs';

it('keeps controlled field values when the parent rejects changes', async () => {
  const changes: string[][] = [];
  const props = {
    label: 'Pick',
    modelValue: [],
    'onUpdate:modelValue': (v: string[]) => changes.push(v),
  };
  const root = mount(() =>
    h('div', [
      h(TreeSelectAdapter, { ...props, items: choices, multiple: true }),
      h(CascaderAdapter, { ...props, options: choices }),
      h(TransferAdapter, { ...props, items: people }),
    ]),
  );
  await nextTick();
  await verifyPickers(root, nextTick, changes);
});

import { demoSource, verifyCompose } from '../../tests/composeContract.mjs';
it('handles composed field interactions', async () => {
  const changes: string[] = [],
    requests: { signal: AbortSignal }[] = [];
  const model = { 'onUpdate:modelValue': (v: string) => changes.push(v) };
  const root = mount(() =>
    h('div', [
      h(DatePickerAdapter, {
        label: 'Дата',
        range: true,
        modelValue: '2028-02-29/2028-03-05',
        disabledDate: (s: string) => s === '2028-03-01',
        ...model,
      }),
      h(TimePickerAdapter, { label: 'Время', minuteStep: 15, disabledHours: [11], ...model }),
      h(UploadAdapter, {
        label: 'PDF',
        accept: '.pdf',
        request: (_file: File, signal: AbortSignal) =>
          new Promise<void>((resolve, reject) => {
            const request = { resolve, reject, signal };
            requests.push(request);
          }),
      }),
      h(MarkdownPreviewAdapter, { source: demoSource }),
      h(MarkdownEditorAdapter, { label: 'Текст', modelValue: 'План', ...model }),
    ]),
  );
  await nextTick();
  await verifyCompose(root, nextTick, changes, requests);
  unmounts.pop()!();
  expect(requests[3].signal.aborted).toBe(true);
});

import { recordHarness, verifyRecords } from '../../tests/recordsContract.mjs';
it('registers live fields and ignores stale grid responses', async () => {
  const harness = recordHarness(),
    visible = ref(true);
  const onSubmitted = (values: Record<string, string>) => harness.submitted.push(values);
  const columns = [harness.field];
  const root = mount(() =>
    h('div', [
      h(
        FormAdapter,
        { onSubmitted },
        { default: () => (visible.value ? [h(FormFieldAdapter, { field: harness.field })] : []) },
      ),
      h(FormViewAdapter, { fields: harness.fields, save: harness.save, onSubmitted }),
      h(DataGridAdapter, {
        label: 'Таблица',
        columns,
        pageSize: 1,
        load: harness.load,
        selectable: true,
        onSelectionChange: (keys: (number | string)[]) => harness.changes.push(keys),
      }),
    ]),
  );
  await nextTick();
  await verifyRecords(root, harness, () => {
    visible.value = false;
    return nextTick();
  });
});

import { fixtures as chartData, checkCharts } from '../../tests/chartsContract.mjs';
it('keeps chart legends, range and tabular data in sync', async () => {
  const changes: unknown[] = [];
  const root = mount(() =>
    h('div', [
      h(BarChartAdapter, {
        ...chartData[0],
        onVisibilityChange: (ids: string[]) => changes.push(ids),
      }),
      h(HistogramAdapter, { ...chartData[1] }),
      h(LineChartAdapter, {
        ...chartData[2],
        onRangeChange: (range: number[]) => changes.push(range),
      }),
      h(ScatterChartAdapter, { ...chartData[3] }),
      h(PieChartAdapter, { ...chartData[4] }),
    ]),
  );
  await nextTick();
  checkCharts(root, changes);
});

import { datasets, verifyAnalysis } from '../../tests/chartAnalysisContract.mjs';
it('preserves analytic chart semantics', async () => {
  const changes: unknown[] = [];
  const root = mount(() =>
    h('div', [
      h(RadarChartAdapter, {
        ...datasets[0],
        onVisibilityChange: (ids: string[]) => changes.push(ids),
      }),
      h(HeatmapAdapter, { ...datasets[1] }),
      h(BoxPlotAdapter, { ...datasets[2] }),
      h(CandlestickChartAdapter, { ...datasets[3] }),
      h(WaterfallChartAdapter, { ...datasets[4] }),
    ]),
  );
  await nextTick();
  verifyAnalysis(root, changes);
});

import { flows, verifyFlows } from '../../tests/chartFlowContract.mjs';
it('keeps flow values, thresholds and treemap navigation in sync', async () => {
  const changes: string[] = [];
  const root = mount(() =>
    h('div', [
      h(FunnelChartAdapter, { ...flows[0] }),
      h(GaugeAdapter, { ...flows[1] }),
      h(SankeyAdapter, { ...flows[2] }),
      h(TreemapAdapter, { ...flows[3], onRootChange: (id: string) => changes.push(id) }),
      h(GaugeAdapter, { ...flows[4] }),
      h(GaugeAdapter, { ...flows[5] }),
      h(GaugeAdapter, { ...flows[6] }),
    ]),
  );
  await nextTick();
  verifyFlows(root, changes);
});

it('validates quick jumps, clamps and resets on page size changes', async () => {
  const changes = vi.fn();
  const root = mount(() =>
    h(PaginationAdapter, {
      total: 37,
      showQuickJumper: true,
      showSizeChanger: true,
      pageSizeOptions: [20, 20],
      onChange: changes,
    }),
  );
  const field = root.querySelector('input')!;
  for (const value of ['2e1', '0', '99']) {
    field.value = value;
    field.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    await nextTick();
  }
  expect(changes.mock.calls).toEqual([[{ current: 4, pageSize: 10 }]]);
  expect(field.value).toBe('');
  const select = root.querySelector('select')!;
  expect([...select.options].map((o) => o.value)).toEqual(['10', '20']);
  select.value = '20';
  select.dispatchEvent(new Event('change'));
  await nextTick();
  expect(changes).toHaveBeenLastCalledWith({ current: 1, pageSize: 20 });
});

it('keeps a controlled mixed checkbox until accepted', async () => {
  const change = vi.fn();
  const root = mount(() =>
    h(CheckboxAdapter, {
      modelValue: false,
      indeterminate: true,
      slotProps: { indicator: { className: 'marker' }, label: { title: 'Choose' } },
      'onUpdate:modelValue': change,
    }),
  );
  const field = root.querySelector('input')!;
  expect(field.indeterminate).toBe(true);
  expect(field.closest('label')?.title).toBe('Choose');
  expect(root.querySelector('.marker')?.getAttribute('data-slot')).toBe('indicator');
  field.click();
  await nextTick();
  expect(change).toHaveBeenCalledWith(true);
  expect(field.checked).toBe(false);
  expect(field.indeterminate).toBe(true);
  expect(field.getAttribute('aria-checked')).toBe('mixed');
});

import { verifySelect } from '../../tests/selectInteractions.mjs';
it('navigates and filters a multiple select', async () => {
  const actions: string[][] = [];
  const values = ref<string[]>([]);
  const root = mount(() =>
    h(SelectAdapter, {
      multiple: true,
      showSearch: true,
      allowClear: true,
      values: values.value,
      name: 'team',
      tagRender: (item: { label: string }) => 'tagRender ' + item.label,
      optionRender: (item: { label: string }) => 'optionRender ' + item.label,
      maxCount: 1,
      options: [
        { label: 'Disabled', value: 'c', disabled: true },
        { label: 'Alpha', value: 'a' },
        { label: 'Beta', value: 'b' },
      ],
      'onUpdate:values': (v: string[]) => {
        actions.push(v);
        values.value = v;
      },
    }),
  );
  await nextTick();
  await verifySelect(root, nextTick, actions);
});

import { controlledBar, checkControlledChart } from '../../tests/chartsContract.mjs';
it('keeps controlled chart visibility until accepted', async () => {
  const changes: string[][] = [],
    visible = ref(['net']);
  const root = mount(() =>
    h(BarChartAdapter, {
      ...controlledBar,
      visibleSeries: visible.value,
      onVisibilityChange: (ids: string[]) => changes.push(ids),
    }),
  );
  await checkControlledChart(root, changes, async (ids: string[]) => {
    visible.value = ids;
    await nextTick();
  });
});

import {
  mockDialog,
  verifyWindowState,
  verifyDialog,
  paletteSettings,
  verifyPalette,
} from '../../tests/dialogInteractions.mjs';
for (const [name, component] of Object.entries({ ModalAdapter, DrawerAdapter }))
  it(name + ' respects dialog dismissal policies', async () => {
    const restore = mockDialog(document);
    try {
      const events: boolean[] = [];
      const settings = ref({
        open: true,
        title: 'Окно',
        closable: false,
        closeOnEscape: false,
        closeOnBackdrop: false,
      });
      const root = mount(() =>
        h(component, { ...settings.value, onOpenChange: (v: boolean) => events.push(v) }),
      );
      await nextTick();
      await verifyDialog(root, events, async (next: object) => {
        Object.assign(settings.value, next);
        await nextTick();
      });
    } finally {
      restore();
    }
  });

it('holds palette input until the controlled query changes', async () => {
  const restore = mockDialog(document),
    events: unknown[] = [];
  const settings = ref({ ...paletteSettings });
  try {
    const root = mount(() =>
      h(CommandPaletteAdapter, {
        ...settings.value,
        onCommandSelected: (item) => events.push(item),
        onOpenChange: (v: boolean) => events.push(v),
        onQueryChange: (v: string) => events.push(v),
        onSelectItem: (v: string) => events.push(v),
      }),
    );
    await nextTick();
    await verifyPalette(root, events, async (next: object) => {
      Object.assign(settings.value, next);
      await nextTick();
    });
  } finally {
    settings.value.open = false;
    await nextTick();
    restore();
  }
});

import { scenarios, verifyNavigationStates } from '../../tests/navigationStates.mjs';
for (const [name, component] of Object.entries({
  Tabs: TabsAdapter,
  Accordion: AccordionAdapter,
  Toolbar: ToolbarAdapter,
  Tree: TreeAdapter,
}))
  it(name + ' respects navigation settings', async () => {
    const settings = ref({ ...scenarios[name as keyof typeof scenarios] });
    const events: string[][] = [];
    const root = mount(() =>
      h(component as import('vue').Component, {
        ...settings.value,
        onSelectedKeysChange: (v: string[]) => events.push(v),
      }),
    );
    await nextTick();
    await verifyNavigationStates(
      name,
      root,
      async (next: object) => {
        Object.assign(settings.value, next);
        await nextTick();
      },
      events,
    );
  });

import { settings as sliderSettings, verifySlider } from '../../tests/sliderStates.mjs';
it('constrains controlled slider values, keyboard and marks', async () => {
  const settings = ref({ ...sliderSettings }),
    events: (number | [number, number])[] = [];
  const root = mount(() =>
    h(SliderAdapter, {
      ...settings.value,
      onValuesChange: (v) => events.push(v),
      onValueChange: (v) => events.push(v),
    }),
  );
  await nextTick();
  await verifySlider(
    root,
    async (next: object) => {
      Object.assign(settings.value, next);
      await nextTick();
    },
    events,
  );
});

import { gridSettings, verifyRecordOptions } from '../../tests/recordStates.mjs';
for (const component of [TableAdapter, DataGridAdapter])
  it(
    'handles controlled rows and expansion in ' +
      (component === TableAdapter ? 'Table' : 'DataGrid'),
    async () => {
      const settings = ref({ ...gridSettings }),
        events: (string | number)[][] = [];
      const root = mount(() =>
        h(component, {
          ...settings.value,
          onSelectionChange: (keys: (string | number)[]) => events.push(keys),
        }),
      );
      await nextTick();
      await verifyRecordOptions(
        root,
        async (next: object) => {
          Object.assign(settings.value, next);
          await nextTick();
        },
        events,
        component === DataGridAdapter,
      );
    },
  );

import { scheduleSettings, verifySchedule } from '../../tests/scheduleStates.mjs';
for (const time of [false, true])
  it(
    'respects controlled visibility and ' + (time ? 'second steps' : 'calendar locale'),
    async () => {
      const settings = ref(scheduleSettings(time)),
        opens: boolean[] = [],
        values: string[] = [];
      const component = time ? TimePickerAdapter : DatePickerAdapter;
      const root = mount(() =>
        h(component, {
          ...settings.value,
          onOpenChange: (v: boolean) => opens.push(v),
          'onUpdate:modelValue': (v: string) => values.push(v),
        }),
      );
      await nextTick();
      await verifySchedule(
        root,
        async (next: object) => {
          Object.assign(settings.value, next);
          await nextTick();
        },
        time,
        opens,
        values,
      );
    },
  );

import { windowSettings, verifyWindow } from '../../tests/selectWindow.mjs';
it('keeps a virtual selection mounted and restores the default on form reset', async () => {
  const settings = ref({ ...windowSettings }),
    opens: boolean[] = [],
    values: (string | string[])[] = [];
  const root = mount(() =>
    h(SelectAdapter, {
      ...settings.value,
      onOpenChange: (v: boolean) => opens.push(v),
      'onUpdate:modelValue': (v: string) => values.push(v),
      'onUpdate:values': (v: string[]) => values.push(v),
    }),
  );
  await nextTick();
  await verifyWindow(
    root,
    async (next: object) => {
      Object.assign(settings.value, next);
      await nextTick();
    },
    opens,
    values,
  );
});

import { blockSettings, verifyCopy } from '../../tests/codeBlockStates.mjs';
it('reports copied text and clipboard failures and ignores stale writes', async () => {
  const code = ref(blockSettings.code),
    events: unknown[] = [];
  const log = (event: unknown) => {
    events.push(event);
  };
  const root = mount(() =>
    h(CodeBlockAdapter, {
      ...blockSettings,
      code: code.value,
      onCopied: log,
      onCopyError: log,
      onCopyResult: log,
    }),
  );
  await verifyCopy(
    root,
    async (next?: string) => {
      if (next !== undefined) code.value = next;
      await nextTick();
    },
    events,
  );
});

import { verifySplitEvents } from '../../tests/navigationContract.mjs';
it('resizes vertically, commits or cancels drags and respects controlled RTL sizes', async () => {
  const settings = ref({ label: 'Resize' }),
    events: unknown[] = [];
  const log = (value: unknown) => {
    events.push(value);
  };
  const root = mount(() =>
    h(SplitterAdapter, { ...settings.value, onSizeChange: log, onResizeEnd: log }),
  );
  await verifySplitEvents(
    root,
    async (next: object) => {
      Object.assign(settings.value, next);
      await nextTick();
    },
    events,
  );
});

import { verifyPickerOpen, popupOptions } from '../../tests/pickersContract.mjs';
for (const tree of [true, false])
  it('respects parent ownership of ' + (tree ? 'TreeSelect' : 'Cascader') + ' popup', async () => {
    const props = ref(popupOptions(tree)),
      events: unknown[] = [];
    const log = (event: unknown) => {
      events.push(event);
    };
    const root = mount(() =>
      tree
        ? h(TreeSelectAdapter, { ...props.value, onOpenChange: log, onExpandedKeysChange: log })
        : h(CascaderAdapter, { ...props.value, onOpenChange: log }),
    );
    await nextTick();
    await verifyPickerOpen(
      root,
      tree,
      async (next: object) => {
        Object.assign(props.value, next);
        await nextTick();
      },
      events,
    );
  });

import { editorSettings, verifyEditor } from '../../tests/composeContract.mjs';
it('preserves bounded history across live and controlled preview changes', async () => {
  const settings = ref({ ...editorSettings }),
    events: string[] = [];
  const log = (v: string) => {
    events.push(v);
  };
  const root = mount(() =>
    h(MarkdownEditorAdapter, {
      ...settings.value,
      'onUpdate:modelValue': log,
      onPreviewChange: log,
    }),
  );
  await nextTick();
  await verifyEditor(
    root,
    async (next: object) => {
      Object.assign(settings.value, next);
      await nextTick();
    },
    events,
  );
});

import {
  verifyMenuAction,
  verifyNestedActions,
  nestedActions,
} from '../../tests/overlayContract.mjs';
it('opens dropdown at either edge and resets nested actions after selection', async () => {
  const events: string[] = [];
  const root = mount(() =>
    h(DropdownAdapter, {
      label: 'Actions',
      items: nestedActions,
      onSelectItem: (key: string) => {
        events.push(key);
      },
    }),
  );
  await nextTick();
  await verifyNestedActions(root, nextTick, events);
});
for (const dropdown of [false, true])
  it('reports the selected key for ' + (dropdown ? 'Dropdown' : 'Menu'), async () => {
    const events: string[] = [];
    const props = {
      label: 'Actions',
      value: 'copy',
      items: menuOptions,
      onSelectItem: (value: string) => {
        events.push(value);
      },
    };
    const root = mount(() => (dropdown ? h(DropdownAdapter, props) : h(MenuAdapter, props)));
    await nextTick();
    await verifyMenuAction(root, dropdown, nextTick, events);
  });

import { verifyControlledPopup, verifyTooltip } from '../../tests/overlayContract.mjs';
for (const kind of ['Tooltip', 'Popover', 'Dropdown'])
  it('supports controlled visibility of ' + kind, async () => {
    const settings = ref({ label: 'Actions', open: true }),
      events: boolean[] = [];
    const onOpenChange = (v: boolean) => {
      events.push(v);
    };
    const root = mount(() => {
      const props = { ...settings.value, onOpenChange };
      return kind === 'Tooltip'
        ? h(TooltipAdapter, { ...props, description: 'Note' })
        : kind === 'Popover'
          ? h(PopoverAdapter, props, { default: () => [h('span', 'Note')] })
          : h(DropdownAdapter, { ...props, items: menuOptions });
    });
    await nextTick();
    await (kind === 'Tooltip' ? verifyTooltip : verifyControlledPopup)(
      root,
      async (next: object) => {
        Object.assign(settings.value, next);
        await nextTick();
      },
      events,
    );
  });

import { verifyPending } from '../../tests/overlayContract.mjs';
it('blocks repeat confirmation during a pending action', async () => {
  await verifyPending(
    async (props: {
      label: string;
      title: string;
      pendingLabel: string;
      confirmAction: () => Promise<void>;
    }) => {
      const root = mount(() => h(PopconfirmAdapter, props));
      await nextTick();
      return [root, nextTick];
    },
  );
});

it('forwards native form, focus and link options', () => {
  const blur = vi.fn();
  const root = mount(() =>
    h('form', [
      h(SwitchAdapter, { name: 'weekly', value: 'yes', defaultChecked: true, onBlur: blur }),
      h(ButtonAdapter, { target: '_blank', href: '/docs', tabindex: -1 }),
      h(ButtonAdapter, { name: 'action', value: 'save' }),
    ]),
  );
  const form = root.querySelector('form')!;
  expect(new FormData(form).get('weekly')).toBe('yes');
  form.querySelector('input')!.dispatchEvent(new FocusEvent('blur'));
  expect(blur).toHaveBeenCalledTimes(1);
  expect(form.querySelector('a')).toMatchObject({ target: '_blank', tabIndex: -1 });
  expect(form.querySelector('button')).toMatchObject({ name: 'action', value: 'save' });
});

import { nested, checkNested } from '../../tests/nestedMenu.mjs';
for (const controlled of [true, false])
  it('tracks nested Menu, controlled=' + controlled, async () => {
    const settings = ref({ ...nested, ...(controlled ? { openKeys: [] } : {}) }),
      events: unknown[] = [];
    const root = mount(() =>
      h(MenuAdapter, {
        ...settings.value,
        onOpenKeysChange: (keys: string[]) => {
          events.push(keys);
        },
        onSelectItem: (key: string) => {
          events.push(key);
        },
      }),
    );
    await checkNested(
      root,
      events,
      async (next: object) => {
        Object.assign(settings.value, next);
        await nextTick();
      },
      controlled,
    );
  });

import {
  recordActions,
  checkRemote,
  checkRows,
  checkFilter,
  filtersCase,
  crudCase,
  checkCrud,
} from '../../tests/recordActions.mjs';
for (const [component, check] of [
  [TableAdapter, checkRows],
  [DataGridAdapter, checkRows],
  [FilterBarAdapter, checkFilter],
  [CrudViewAdapter, checkCrud],
] as const)
  it('record actions ' + component.name, async () => {
    const { props, log } = recordActions();
    const initial = check === checkCrud ? crudCase : check === checkFilter ? filtersCase : props;
    const settings = ref(initial);
    const record = (v: unknown) => {
      log.push(v);
    };
    const root = mount(() =>
      h(component as import('vue').Component, {
        ...settings.value,
        ...(check === checkCrud
          ? { onRowsChange: record }
          : check === checkFilter
            ? { 'onUpdate:modelValue': record }
            : {}),
      }),
    );
    await check(root, log, async (next: object) => {
      Object.assign(settings.value, next);
      await nextTick();
    });
  });

import { formScenario, checkResults } from '../../tests/formResults.mjs';
it('discards stale form results and clears dependent fields', async () => {
  const { props, calls } = formScenario();
  const root = mount(() => h(FormViewAdapter, props));
  await checkResults(root, calls);
});

it('waits for parent approval before loading a controlled page', async () => {
  const settings = ref<Record<string, unknown>>();
  const root = mount(() =>
    h(
      'div',
      settings.value
        ? [h(DataGridAdapter, { label: 'Remote', columns: [], ...settings.value })]
        : [],
    ),
  );
  await checkRemote(root, async (next: object) => {
    settings.value = { ...settings.value, ...next };
    await nextTick();
  });
});

for (const component of [ModalAdapter, DrawerAdapter, CommandPaletteAdapter])
  it('tracks window state ' + component.name, async () => {
    const palette = component === CommandPaletteAdapter;
    const initial = {
      title: 'Actions',
      defaultOpen: true,
      ...(palette ? { items: paletteSettings.items, shortcut: true } : { mountPolicy: 'lazy' }),
    };
    const restore = mockDialog(document),
      events: boolean[] = [];
    const settings = ref(initial);
    try {
      const root = mount(() =>
        h(component as import('vue').Component, {
          ...settings.value,
          onOpenChange: (v: boolean) => events.push(v),
        }),
      );
      await nextTick();
      await verifyWindowState(
        root,
        events,
        async (next: object) => {
          Object.assign(settings.value, next);
          await nextTick();
        },
        palette,
      );
    } finally {
      restore();
    }
  });

import { verifyList, groupFor, keyFor } from '../../tests/listParity.mjs';
it('retains grouped records during refresh', async () => {
  const items = ref<{ id: string; label: string }[]>([]),
    loading = ref(false);
  const root = mount(() =>
    h(
      ListAdapter,
      { items: items.value, loading: loading.value, getKey: keyFor, getGroup: groupFor },
      {
        loading: () => h('span', 'Busy'),
        empty: () => h('span', 'Empty'),
        description: ({ index }: { index: number }) => h('span', String(index)),
      },
    ),
  );
  await verifyList(root, (data: typeof items.value, busy: boolean) => {
    items.value = data;
    loading.value = busy;
    return nextTick();
  });
});

it('opens an uncontrolled dialog from a scoped trigger', async () => {
  const restore = mockDialog(document);
  try {
    const root = mount(() =>
      h(
        ModalAdapter,
        { title: 'Details' },
        {
          trigger: ({ open, expanded }: { open: () => void; expanded: boolean }) =>
            h('button', { 'aria-expanded': expanded, onClick: open }, 'Open'),
        },
      ),
    );
    root.querySelector('button')!.click();
    await nextTick();
    expect(root.querySelector('button')?.getAttribute('aria-expanded')).toBe('true');
    expect(root.querySelector('dialog')).toBeTruthy();
    root.querySelector<HTMLButtonElement>('dialog button')!.click();
    await nextTick();
    expect(root.querySelector('button')?.getAttribute('aria-expanded')).toBe('false');
  } finally {
    restore();
  }
});

import { externalModels } from '../../tests/externalControllers.mjs';
it('delegates edits and queue actions to external models', async () => {
  const models = externalModels(document);
  const root = mount(() =>
    h('div', [
      h(FormAdapter, { form: models.form }, { default: () => [h('input', { name: 'name' })] }),
      h(UploadAdapter, { label: 'Files', upload: models.upload }),
    ]),
  );
  await nextTick();
  models.check(root);
});

it('renders item-aware tab and accordion content', async () => {
  const items = [{ label: 'Overview', value: 'home' }];
  const panel = (item: { value: string }) => [h('strong', item.value)];
  const root = mount(() =>
    h('div', [
      h(TabsAdapter, { items, label: 'Sections' }, { panel }),
      h(AccordionAdapter, { items, defaultExpanded: ['home'] }, { panel }),
    ]),
  );
  await nextTick();
  expect(Array.from(root.querySelectorAll('strong'), (n) => n.textContent)).toEqual([
    'home',
    'home',
  ]);
});

import { checkChoiceDefaults } from '../../tests/choiceDefaults.mjs';
it('resets local choices and restores declined radio changes in the correct form', async () => {
  const events: unknown[] = [];
  const root = mount(() =>
    h('div', [
      h('form', [
        h(CheckboxAdapter, { defaultChecked: true, 'onUpdate:modelValue': (v) => events.push(v) }),
        ...['a', 'b'].map((value) =>
          h(RadioAdapter, {
            name: 'set',
            value,
            modelValue: 'a',
            'onUpdate:modelValue': (v) => events.push(v),
          }),
        ),
      ]),
      h('form', [h(RadioAdapter, { name: 'set', value: 'a', defaultChecked: true })]),
    ]),
  );
  await checkChoiceDefaults(root, nextTick, events);
});

it('limits and updates the notification queue', () =>
  verifyQueue(useToastQueue, (queue) => queue.items.value));
