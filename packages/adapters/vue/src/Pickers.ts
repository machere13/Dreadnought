import {
  defineComponent,
  h,
  ref,
  computed,
  watchEffect,
  nextTick,
  useId,
  type PropType,
} from 'vue';
import { bindTrigger, treePicker, cascadePicker, pickerKeys, focusColumn } from '@dreadnought/dom';
import type { CascaderOption } from '@dreadnought/core';
import type { NavigationItem } from './Structure.ts';
import { TreeAdapter } from './Navigation.ts';
type Classes = Readonly<Record<string, string>>;
const common = {
  label: { type: String, required: true },
  modelValue: Array as PropType<readonly string[]>,
  defaultValue: Array as PropType<readonly string[]>,
  disabled: Boolean,
  placeholder: { type: String, default: 'Выберите значение' },
} as const;
export const treeSelectProps = {
  ...common,
  items: { type: Array as PropType<readonly NavigationItem[]>, required: true },
  multiple: Boolean,
} as const;
export const cascaderProps = {
  ...common,
  options: { type: Array as PropType<readonly CascaderOption[]>, required: true },
} as const;
export const pickerEmits = { 'update:modelValue': (_v: string[]) => true };
function usePicker(
  p: {
    label: string;
    placeholder: string;
    modelValue?: readonly string[];
    defaultValue?: readonly string[];
    disabled: boolean;
    classes?: Classes;
  },
  emit: (event: 'update:modelValue', value: string[]) => void,
  reset: () => void,
) {
  const id = useId(),
    local = ref(p.defaultValue ?? []),
    trigger = ref<HTMLButtonElement>(),
    panel = ref<HTMLElement>();
  const value = computed(() => p.modelValue ?? local.value);
  let handler: ReturnType<typeof bindTrigger> | undefined;
  watchEffect(
    (clean) => {
      if (!trigger.value || !panel.value || p.disabled) return;
      handler = bindTrigger(trigger.value, panel.value, {
        placement: 'bottom',
        delay: 0,
        tooltip: false,
        onOpen(open) {
          if (!open) reset();
        },
      });
      clean(handler.destroy);
    },
    { flush: 'post' },
  );
  function set(next: string[], close = true) {
    if (p.disabled) return;
    if (p.modelValue === undefined) local.value = next;
    emit('update:modelValue', next);
    if (close) {
      handler?.close();
      trigger.value?.focus();
    }
  }
  return {
    value,
    set,
    panel,
    render: (name: string, title: string, content: () => ReturnType<typeof h>[]) => {
      const c = p.classes ?? {};
      return [
        h(
          'div',
          { class: c.field ?? c.root, 'data-ui': name, 'data-disabled': p.disabled || undefined },
          [
            h(
              'button',
              {
                ref: trigger,
                type: 'button',
                'data-slot': 'trigger',
                'aria-expanded': 'false',
                'aria-haspopup': 'dialog',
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
                h('span', { 'aria-hidden': true, 'data-slot': 'indicator' }, '⌄'),
              ],
            ),
            value.value.length
              ? h(
                  'button',
                  {
                    'data-slot': 'clear',
                    type: 'button',
                    disabled: p.disabled,
                    'aria-label': 'Очистить ' + p.label,
                    onClick: () => set([]),
                  },
                  '×',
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
            class: c.popup,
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
  emits: pickerEmits,
  setup(p, { emit }) {
    const query = ref(''),
      expanded = ref<string[]>([]);
    const picker = usePicker(p, emit, () => (query.value = ''));
    const model = computed(() => treePicker(p.items, picker.value.value, query.value, p.multiple));
    return () =>
      picker.render('tree-select', model.value.title, () => [
        h('div', { 'data-ui': 'input', class: p.classes?.input }, [
          h('input', {
            'data-slot': 'control',
            placeholder: 'Поиск',
            'aria-label': 'Поиск: ' + p.label,
            value: query.value,
            onInput: (e: Event) => (query.value = (e.target as HTMLInputElement).value),
          }),
        ]),
        h(
          'div',
          { class: p.classes?.viewport },
          model.value.options.length
            ? [
                h(TreeAdapter, {
                  classes: p.classes,
                  label: p.label,
                  items: model.value.options,
                  checkable: p.multiple,
                  expanded: expanded.value,
                  checked: model.value.checked,
                  value: p.multiple ? '' : (picker.value.value[0] ?? ''),
                  onExpandedChange: (v: string[]) => (expanded.value = v),
                  onValueChange: (key: string) => picker.set(model.value.choose(key), !p.multiple),
                  onCheckedChange: (keys: string[]) => picker.set(model.value.check(keys), false),
                }),
              ]
            : [h('div', { role: 'status', class: p.classes?.empty }, 'Ничего не найдено')],
        ),
      ]);
  },
});
export const CascaderAdapter = defineComponent({
  props: { ...cascaderProps, classes: Object as PropType<Classes> },
  emits: pickerEmits,
  setup(p, { emit }) {
    const path = ref<string[]>();
    const picker = usePicker(p, emit, () => (path.value = undefined));
    const model = computed(() => cascadePicker(p.options, picker.value.value, path.value));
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
          model.value.columns.map((column, depth) =>
            h(
              'div',
              { role: 'listbox', 'aria-label': 'Уровень ' + (depth + 1), key: depth },
              column.map((item) =>
                h(
                  'button',
                  {
                    key: item.value,
                    type: 'button',
                    role: 'option',
                    disabled: item.disabled,
                    'aria-selected': model.value.path[depth]?.value === item.value,
                    'data-parent': item.children?.length || undefined,
                    onClick: () => choose(depth, item),
                  },
                  [
                    h('span', item.label),
                    item.children?.length
                      ? h('span', { 'data-slot': 'next', 'aria-hidden': true }, '›')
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
