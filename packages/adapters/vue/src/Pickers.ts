import type { NavigationItem } from './Structure.ts';
import { treeItems } from '@dreadnought/dom';
import {
  defineComponent,
  h,
  ref,
  computed,
  watch,
  onMounted,
  onBeforeUnmount,
  nextTick,
  useId,
  type PropType,
  type Slots,
} from 'vue';
import { bindTrigger, treePicker, cascadePicker, pickerKeys, focusColumn } from '@dreadnought/dom';
import type { CascaderOption, TooltipPlacement } from '@dreadnought/core';

import { TreeAdapter, treeSourceProps } from './Navigation.ts';
type Classes = Readonly<Record<string, string>>;
const common = {
  name: String,
  form: String,
  triggerId: String,
  popupClassName: String,
  clearContent: String,
  placement: { type: String as PropType<TooltipPlacement>, default: 'bottom' },
  autoAdjustOverflow: { type: Boolean, default: true },
  label: { type: String, required: true },
  modelValue: Array as PropType<readonly string[]>,
  defaultValue: Array as PropType<readonly string[]>,
  open: { type: Boolean, default: undefined },
  defaultOpen: Boolean,
  allowClear: { type: Boolean, default: true },
  invalid: Boolean,
  clearLabel: String,
  disabled: Boolean,
  placeholder: { type: String, default: 'Выберите значение' },
} as const;
export const treeSelectProps = {
  tagRender: Function as PropType<(item: NavigationItem) => string>,
  renderLabel: Function as PropType<(item: NavigationItem) => string>,
  checkStrictly: Boolean,
  ...common,
  ...treeSourceProps,
  expandedKeys: Array as PropType<readonly string[]>,
  defaultExpandedKeys: Array as PropType<readonly string[]>,
  showSearch: { type: Boolean, default: true },
  emptyContent: { type: String, default: 'Ничего не найдено' },
  multiple: Boolean,
} as const;
export const cascaderProps = {
  emptyContent: { type: String, default: 'Нет вариантов' },
  nextIndicator: String,
  indicator: String,
  labelledBy: String,
  displayRender: Function as PropType<(path: readonly CascaderOption[]) => string>,
  optionRender: Function as PropType<(item: CascaderOption, depth: number) => string>,
  renderSelectionMark: Function as PropType<(item: CascaderOption) => string>,
  ...common,
  options: { type: Array as PropType<readonly CascaderOption[]>, required: true },
} as const;
export const pickerEmits = {
  openChange: (_open: boolean) => true,
  'update:modelValue': (_v: string[]) => true,
};
export const treePickerEmits = { ...pickerEmits, expandedKeysChange: (_keys: string[]) => true };
function usePicker(
  p: {
    label: string;
    placeholder: string;
    modelValue?: readonly string[];
    defaultValue?: readonly string[];
    disabled: boolean;
    open?: boolean;
    defaultOpen: boolean;
    allowClear: boolean;
    invalid: boolean;
    clearLabel?: string;
    name?: string;
    form?: string;
    triggerId?: string;
    indicator?: string;
    labelledBy?: string;
    popupClassName?: string;
    clearContent?: string;
    placement: TooltipPlacement;
    autoAdjustOverflow: boolean;
    classes?: Classes;
  },
  emit: {
    (event: 'update:modelValue', value: string[]): void;
    (event: 'openChange', value: boolean): void;
  },
  reset: () => void,
  slots?: Slots,
) {
  const id = useId(),
    local = ref(p.defaultValue ?? []),
    trigger = ref<HTMLButtonElement>(),
    panel = ref<HTMLElement>();
  const opened = ref(false);
  const value = computed(() => p.modelValue ?? local.value);
  let handler: ReturnType<typeof bindTrigger> | undefined;
  onMounted(() => {
    handler = bindTrigger(trigger.value!, panel.value!, {
      anchor: trigger.value!.closest<HTMLElement>('[data-tree-field]'),
      placement: p.placement,
      autoAdjustOverflow: p.autoAdjustOverflow,
      delay: 0,
      tooltip: false,
      requestOpen(open) {
        emit('openChange', open);
        return p.open === undefined;
      },
      onOpen(open) {
        opened.value = open;
        if (!open) reset();
      },
    });
    handler.sync(!p.disabled && (p.open ?? p.defaultOpen));
  });
  onBeforeUnmount(() => handler?.destroy());
  watch(
    () => [p.placement, p.autoAdjustOverflow] as const,
    ([placement, adjust]) => handler?.position(placement, adjust),
    { flush: 'post' },
  );
  watch(
    () => [p.open, p.disabled] as const,
    ([open, disabled]) => {
      if (disabled || open !== undefined)
        handler?.sync(!disabled && !!open, !!panel.value?.contains(document.activeElement));
    },
    { flush: 'post' },
  );
  function set(next: string[], close = true) {
    if (p.disabled) return;
    if (p.modelValue === undefined) local.value = next;
    emit('update:modelValue', next);
    if (close) {
      handler?.close();
      if (panel.value?.hidden) trigger.value?.focus();
    }
  }
  return {
    trigger,
    value,
    set,
    panel,
    render: (
      name: string,
      title: string,
      content: () => ReturnType<typeof h>[],
      tree?: ReturnType<typeof treePicker> & {
        multiple: boolean;
        search: boolean;
        query: string;
        onQuery: (text: string) => void;
      },
    ) => {
      const c: Classes = p.classes ?? {};
      const icon = (name: string) =>
        h(
          'span',
          { 'data-slot': 'icon' },
          h(
            'span',
            { class: c.icon, 'data-ui': 'icon' },
            h(
              'svg',
              { viewBox: c[name + 'Box'], fill: 'currentColor', 'aria-hidden': true },
              h('path', { d: c[name + 'Path'] }),
            ),
          ),
        );
      const clear =
        p.allowClear && value.value.length
          ? h(
              'button',
              {
                type: 'button',
                class: c.action,
                'data-slot': 'clear',
                'aria-label': p.clearLabel ?? 'Очистить выбор',
                disabled: p.disabled,
                onClick: () => set([]),
              },
              p.clearContent ?? icon('close'),
            )
          : null;
      const field =
        tree && c.treeRoot
          ? h('div', { class: c.field, 'data-tree-field': '' }, [
              h('div', { class: c.selection }, [
                ...(tree.multiple
                  ? tree.tags.map((tag) =>
                      h('span', { key: tag.key, class: c.tag }, [
                        h('span', { class: c.tagLabel }, tag.label),
                        h(
                          'button',
                          {
                            class: c.action,
                            type: 'button',
                            'aria-label': 'Удалить ' + tag.label,
                            disabled: p.disabled || tag.disabled,
                            onClick: () => set(tree.choose(tag.key)),
                          },
                          icon('close'),
                        ),
                      ]),
                    )
                  : []),
                h(
                  'span',
                  { class: c.text, 'data-ui': 'input' },
                  h('input', {
                    'data-slot': 'control',
                    readonly: !tree.search,
                    role: 'combobox',
                    'aria-expanded': opened.value,
                    'aria-invalid': p.invalid || undefined,
                    autocomplete: 'off',
                    onInput: (e: Event) => tree.onQuery((e.target as HTMLInputElement).value),
                    disabled: p.disabled,
                    'aria-label': p.label,
                    'aria-haspopup': 'dialog',
                    'aria-controls': id,
                    value: tree.search && opened.value ? tree.query : tree.multiple ? '' : title,
                    placeholder: tree.multiple && tree.tags.length ? undefined : p.placeholder,
                  }),
                ),
              ]),
              h('span', { class: c.actions }, [
                clear,
                h(
                  'button',
                  {
                    ref: trigger,
                    id: p.triggerId,
                    class: c.action,
                    'aria-labelledby': p.labelledBy,
                    'aria-controls': id,
                    type: 'button',
                    'data-slot': 'trigger',
                    'aria-expanded': 'false',
                    'aria-haspopup': 'dialog',
                    'aria-invalid': p.invalid || undefined,
                    'aria-label': p.label + ': ' + (title || p.placeholder),
                    disabled: p.disabled,
                    onKeydown: (e: KeyboardEvent) => {
                      if (e.key === 'ArrowDown' && panel.value?.hidden) {
                        e.preventDefault();
                        trigger.value?.click();
                      }
                    },
                  },
                  p.indicator ?? icon('down'),
                ),
              ]),
            ])
          : null;
      return [
        h(
          'div',
          {
            class: c.treeRoot ?? c.field ?? c.root,
            'data-ui': name,
            'data-invalid': p.invalid || undefined,
            'data-disabled': p.disabled || undefined,
          },
          [
            field ??
              h(
                'button',
                {
                  ref: trigger,
                  id: p.triggerId,
                  'aria-labelledby': p.labelledBy,
                  'aria-controls': id,
                  type: 'button',
                  'data-slot': 'trigger',
                  'aria-expanded': 'false',
                  'aria-haspopup': 'dialog',
                  'aria-invalid': p.invalid || undefined,
                  'aria-label': p.label + ': ' + (title || p.placeholder),
                  disabled: p.disabled,
                  onKeydown: (e: KeyboardEvent) => {
                    if (e.key === 'ArrowDown' && panel.value?.hidden) {
                      e.preventDefault();
                      trigger.value?.click();
                    }
                  },
                },
                [
                  h(
                    'span',
                    { 'data-slot': 'value', 'data-empty': !title || undefined },
                    title || p.placeholder,
                  ),
                  h(
                    'span',
                    { 'aria-hidden': true, 'data-slot': 'indicator' },
                    p.indicator ?? slots?.indicator?.() ?? '⌄',
                  ),
                ],
              ),
            ...(p.name
              ? value.value.map((item, index) =>
                  h('input', {
                    type: 'hidden',
                    key: index,
                    form: p.form,
                    name: p.name,
                    disabled: p.disabled,
                    value: item,
                  }),
                )
              : []),
            !field && p.allowClear && value.value.length
              ? h(
                  'button',
                  {
                    'data-slot': 'clear',
                    type: 'button',
                    disabled: p.disabled,
                    'aria-label': p.clearLabel ?? 'Очистить ' + p.label,
                    onClick: () => set([]),
                  },
                  p.clearContent ?? slots?.clear?.() ?? '×',
                )
              : null,
          ],
        ),
        h(
          'div',
          {
            id,
            ref: panel,
            role: 'dialog',
            'aria-label': p.label,
            tabindex: -1,
            hidden: true,
            class: [c.popup, p.popupClassName],
            onKeydown: pickerKeys,
          },
          content(),
        ),
      ];
    },
  };
}
export const TreeSelectAdapter = defineComponent({
  props: { ...treeSelectProps, classes: Object as PropType<Classes> },
  emits: treePickerEmits,
  setup(p, { emit, expose }) {
    const query = ref(''),
      expanded = ref<readonly string[]>(p.defaultExpandedKeys ?? []);
    const picker = usePicker(p, emit, () => (query.value = ''));
    expose({ getControl: () => picker.trigger.value ?? null });
    const nodes = computed(() => treeItems(p));
    const model = computed(() =>
      treePicker(
        nodes.value,
        picker.value.value,
        query.value,
        p.multiple,
        p.checkStrictly,
        p.tagRender,
      ),
    );
    return () =>
      picker.render(
        'tree-select',
        model.value.title,
        () => [
          ...(p.showSearch && !p.classes?.treeRoot
            ? [
                h('div', { 'data-ui': 'input', class: p.classes?.input }, [
                  h('input', {
                    'data-slot': 'control',
                    placeholder: 'Поиск',
                    'aria-label': 'Поиск: ' + p.label,
                    value: query.value,
                    onInput: (e: Event) => (query.value = (e.target as HTMLInputElement).value),
                  }),
                ]),
              ]
            : []),
          h(
            'div',
            { class: p.classes?.viewport },
            model.value.options.length
              ? [
                  h(TreeAdapter, {
                    selectable: true,
                    classes: p.classes,
                    label: p.label,
                    items: model.value.options,
                    renderLabel: p.renderLabel,
                    checkable: p.multiple,
                    checkStrictly: p.checkStrictly,
                    expanded: p.expandedKeys ?? expanded.value,
                    checked: model.value.checked,
                    value: p.multiple ? '' : (picker.value.value[0] ?? ''),
                    onExpandedChange: (v: string[]) => {
                      if (p.expandedKeys === undefined) expanded.value = v;
                      emit('expandedKeysChange', v);
                    },
                    onValueChange: (key: string) =>
                      picker.set(model.value.choose(key), !p.multiple),
                    onCheckedChange: (keys: string[]) => picker.set(model.value.check(keys), false),
                  }),
                ]
              : [h('div', { role: 'status', class: p.classes?.empty }, p.emptyContent)],
          ),
        ],
        {
          ...model.value,
          multiple: p.multiple,
          search: p.showSearch,
          query: query.value,
          onQuery: (text) => {
            query.value = text;
          },
        },
      );
  },
});
export const CascaderAdapter = defineComponent({
  props: { ...cascaderProps, classes: Object as PropType<Classes> },
  emits: pickerEmits,
  setup(p, { emit, slots }) {
    const path = ref<string[]>();
    const picker = usePicker(p, emit, () => (path.value = undefined), slots);
    const model = computed(() =>
      cascadePicker(p.options, picker.value.value, path.value, p.displayRender),
    );
    function choose(depth: number, item: CascaderOption) {
      const { next, complete } = model.value.choose(depth, item);
      if (complete) picker.set(next);
      else {
        path.value = next;
        nextTick(() => {
          if (picker.panel.value) focusColumn(picker.panel.value, depth + 1);
        });
      }
    }
    return () =>
      picker.render('cascader', model.value.title, () => [
        h(
          'div',
          { 'data-slot': 'columns' },
          !p.options.length
            ? [h('div', { role: 'status' }, p.emptyContent)]
            : model.value.columns.map((column, depth) =>
                h(
                  'div',
                  {
                    role: 'listbox',
                    'aria-label': model.value.path[depth - 1]?.label ?? 'Первый уровень',
                    key: depth,
                  },
                  column.map((item) =>
                    h(
                      'button',
                      {
                        key: item.value,
                        type: 'button',
                        role: 'option',
                        disabled: item.disabled,
                        'aria-label': item.label,
                        'aria-selected': model.value.path[depth]?.value === item.value,
                        'data-parent': item.children?.length || undefined,
                        onClick: () => choose(depth, item),
                      },
                      [
                        h('span', p.optionRender?.(item, depth) ?? item.label),
                        model.value.path[depth]?.value === item.value && p.renderSelectionMark
                          ? h(
                              'span',
                              { 'aria-hidden': true, 'data-slot': 'mark' },
                              p.renderSelectionMark(item),
                            )
                          : !item.children?.length
                            ? slots.mark?.({
                                selected: model.value.path[depth]?.value === item.value,
                              })
                            : null,
                        item.children?.length
                          ? h(
                              'span',
                              { 'data-slot': 'next', 'aria-hidden': true },
                              p.nextIndicator ?? slots.next?.() ?? '›',
                            )
                          : null,
                      ],
                    ),
                  ),
                ),
              ),
        ),
      ]);
  },
});
