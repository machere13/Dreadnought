import { transferCaption, type TransferLabels } from '@dreadnought/dom';
import { defineComponent, h, computed, ref, type PropType } from 'vue';
import { getTransferState, type TransferItem, type TransferSide } from '@dreadnought/core';
import { CheckboxAdapter } from './Fields/Choices.ts';
export const transferProps = {
  controls: Object as PropType<
    Partial<Record<'Search' | 'Action' | 'Checkbox', { className?: string; title?: string }>>
  >,
  labels: Object as PropType<TransferLabels>,
  items: { type: Array as PropType<readonly TransferItem[]>, required: true },
  modelValue: Array as PropType<readonly string[]>,
  defaultValue: Array as PropType<readonly string[]>,
  label: { type: String, required: true },
  sourceTitle: { type: String, default: 'Доступные' },
  targetTitle: { type: String, default: 'Выбранные' },
  disabled: Boolean,
} as const;
export const transferEmits = { 'update:modelValue': (_v: string[]) => true };
export const TransferAdapter = defineComponent({
  props: { ...transferProps, classes: Object as PropType<Readonly<Record<string, string>>> },
  emits: transferEmits,
  setup(p, { emit }) {
    const local = ref(p.defaultValue ?? []),
      query = ref({ source: '', target: '' }),
      selected = ref<Record<TransferSide, string[]>>({ source: [], target: [] });
    const state = computed(() =>
      getTransferState({
        items: p.items,
        value: p.modelValue ?? local.value,
        selected: selected.value,
        query: query.value,
      }),
    );
    function move(side: TransferSide, e: MouseEvent) {
      const change = state.value.getChange(side === 'source' ? 'add' : 'remove');
      if (!change || p.disabled) return;
      if (p.modelValue === undefined) local.value = change.value;
      selected.value[side] = selected.value[side].filter((k) => !change.keys.includes(k));
      emit('update:modelValue', change.value);
      (e.currentTarget as HTMLElement).closest('section')?.querySelector('input')?.focus();
    }
    function panel(side: TransferSide) {
      const c = p.classes ?? {},
        list = state.value[side],
        add = side === 'source',
        title = add
          ? (p.labels?.sourceTitle ?? p.sourceTitle)
          : (p.labels?.targetTitle ?? p.targetTitle),
        disabled = p.disabled || !list.selectedKeys.length;
      return h('section', { 'data-slot': 'panel', 'aria-label': title }, [
        h('div', { 'data-slot': 'title' }, title),
        h('div', { 'data-slot': 'count', role: 'status' }, transferCaption(list, p.labels)),
        h('div', { 'data-ui': 'input', class: c.input }, [
          h('input', {
            type: 'search',
            class: [p.controls?.Search?.className],
            title: p.controls?.Search?.title,
            'data-slot': 'control',
            placeholder: p.labels?.search ?? 'Поиск',
            'aria-label': (p.labels?.search ?? 'Поиск') + ' — ' + title,
            value: query.value[side],
            disabled: p.disabled,
            onInput: (e: Event) => (query.value[side] = (e.target as HTMLInputElement).value),
            onKeydown: (e: KeyboardEvent) => {
              if (e.key === 'Enter' && !e.isComposing) e.preventDefault();
            },
          }),
        ]),
        h('div', { 'data-slot': 'entries' }, [
          list.items.length
            ? h(
                'ul',
                { 'data-slot': 'list', role: 'list' },
                list.items.map((item) =>
                  h('li', { key: item.id, 'data-slot': 'entry' }, [
                    h(
                      CheckboxAdapter,
                      {
                        class: [c.checkbox, p.controls?.Checkbox?.className],
                        title: p.controls?.Checkbox?.title,
                        'data-ui': 'checkbox',
                        modelValue: list.selectedKeys.includes(item.id),
                        disabled: p.disabled || item.disabled,
                        'onUpdate:modelValue': (checked: boolean) => {
                          const rest = selected.value[side].filter((k) => k !== item.id);
                          selected.value[side] = checked ? [...rest, item.id] : rest;
                        },
                      },
                      {
                        default: () => [
                          h('span', { 'data-slot': 'entry-label' }, item.label),
                          ...(item.description
                            ? [h('span', { 'data-slot': 'entry-description' }, item.description)]
                            : []),
                        ],
                      },
                    ),
                  ]),
                ),
              )
            : h(
                'div',
                { 'data-slot': 'empty' },
                list.total
                  ? (p.labels?.noResults ?? 'Ничего не найдено')
                  : (p.labels?.empty ?? 'Нет записей'),
              ),
        ]),
        h('div', { 'data-slot': 'footer' }, [
          h(
            'button',
            {
              type: 'button',
              disabled,
              class: [disabled ? c.inactive : c.action, p.controls?.Action?.className],
              title: p.controls?.Action?.title,
              'data-direction': add ? 'add' : 'remove',
              onClick: (e: MouseEvent) => move(side, e),
            },
            add
              ? (p.labels?.add ?? 'Добавить выбранные')
              : (p.labels?.remove ?? 'Убрать выбранные'),
          ),
        ]),
      ]);
    }
    return () =>
      h(
        'div',
        { 'data-ui': 'transfer', role: 'group', 'aria-label': p.label, class: p.classes?.root },
        [h('div', { 'data-slot': 'panels' }, [panel('source'), panel('target')])],
      );
  },
});
