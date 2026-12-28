import { getPaginationSizes, parsePaginationPage } from '@dreadnought/core';
import { defineComponent, h, type PropType, type VNode, type SlotsType } from 'vue';
import { ButtonAdapter } from '../../Controls/Button/ButtonAdapter.ts';
import { usePagination, type PaginationChange } from './usePagination.ts';

export type PaginationSummary = { from: number; to: number; total: number };
type SlotClasses = Partial<Record<'summary' | 'ellipsis' | 'button', string>>;

export const paginationProps = {
  slotProps: Object as PropType<
    Partial<
      Record<'root' | 'button' | 'summary' | 'ellipsis', { className?: string; title?: string }>
    >
  >,
  total: { type: Number, required: true },
  current: Number,
  defaultCurrent: { type: Number, default: 1 },
  pageSize: Number,
  defaultPageSize: { type: Number, default: 10 },
  showTotal: Boolean,
  simple: Boolean,
  showQuickJumper: Boolean,
  showSizeChanger: Boolean,
  pageSizeOptions: Array as PropType<readonly number[]>,
  label: { type: String, default: 'Пагинация' },
  disabled: Boolean,
} as const;
export const paginationEmits = {
  'update:current': (_value: number) => true,
  'update:pageSize': (_value: number) => true,
  change: (_value: PaginationChange) => true,
};

export const PaginationAdapter = defineComponent({
  name: 'PaginationAdapter',
  props: { ...paginationProps, slotClassNames: Object as PropType<SlotClasses> },
  emits: paginationEmits,
  slots: Object as SlotsType<{
    summary?: PaginationSummary;
    sizeChanger?: (settings: {
      value: number;
      disabled: boolean;
      options: readonly number[];
      change: (size: number) => void;
    }) => VNode[];
  }>,
  setup(props, { slots, emit, expose }) {
    const { state, changePage, changePageSize } = usePagination(props, (next, previous) => {
      if (next.pageSize !== previous.pageSize) emit('update:pageSize', next.pageSize);
      if (next.current !== previous.current) emit('update:current', next.current);
      emit('change', next);
    });
    expose({ changePage, changePageSize });
    return () => {
      const { offset, total, end, current, previous, next, disabled, items, pageCount } =
        state.value;
      const classes = props.slotClassNames;
      const from = total ? offset + 1 : 0;
      function button(
        target: number | undefined,
        text: string,
        label: string,
        key: number | string,
      ) {
        const selected = key === current;
        return h(
          ButtonAdapter,
          {
            key,
            class: [classes?.button, props.slotProps?.button?.className],
            title: props.slotProps?.button?.title,
            'aria-label': label,
            'aria-current': selected ? 'page' : undefined,
            'data-page-count': selected ? pageCount : undefined,
            disabled: disabled || target === undefined,
            onClick: () => target !== undefined && changePage(target),
          },
          () => text,
        );
      }
      return h(
        'nav',
        {
          class: props.slotProps?.root?.className,
          title: props.slotProps?.root?.title,
          'aria-label': props.label,
        },
        [
          (props.showTotal || Boolean(slots.summary)) &&
            h(
              'span',
              {
                'data-slot': 'total',
                class: [classes?.summary, props.slotProps?.summary?.className],
                title: props.slotProps?.summary?.title,
              },
              slots.summary?.({ from, to: end, total }) ?? `${from}–${end} из ${total}`,
            ),
          button(previous, '‹', 'Предыдущая страница', 'previous'),
          ...(props.simple
            ? [
                h(
                  'span',
                  {
                    class: [classes?.summary, props.slotProps?.summary?.className],
                    title: props.slotProps?.summary?.title,
                  },
                  current + ' / ' + pageCount,
                ),
              ]
            : items.map((item) =>
                typeof item === 'number'
                  ? button(item, String(item), `Страница ${item}`, item)
                  : h(
                      'span',
                      {
                        key: item,
                        'aria-hidden': 'true',
                        class: [classes?.ellipsis, props.slotProps?.ellipsis?.className],
                        title: props.slotProps?.ellipsis?.title,
                      },
                      '…',
                    ),
              )),
          button(next, '›', 'Следующая страница', 'next'),
          props.showSizeChanger &&
            h('div', { 'data-slot': 'size-changer' }, [
              slots.sizeChanger?.({
                value: state.value.pageSize,
                disabled,
                options: getPaginationSizes(state.value.pageSize, props.pageSizeOptions),
                change: changePageSize,
              }) ??
                h(
                  'select',
                  {
                    'aria-label': 'Строк на странице',
                    disabled,
                    value: state.value.pageSize,
                    onChange: (event: Event) => {
                      const select = event.target as HTMLSelectElement;
                      changePageSize(Number(select.value));
                      select.value = String(state.value.pageSize);
                    },
                  },
                  getPaginationSizes(state.value.pageSize, props.pageSizeOptions).map((size) =>
                    h('option', { key: size, value: size }, size + ' / стр.'),
                  ),
                ),
            ]),
          props.showQuickJumper &&
            h('label', { 'data-slot': 'quick-jumper' }, [
              'К странице',
              h('input', {
                'aria-label': 'Перейти на страницу',
                inputmode: 'numeric',
                disabled,
                onKeydown: (event: KeyboardEvent) => {
                  if (event.key !== 'Enter' || event.isComposing) return;
                  event.preventDefault();
                  const field = event.currentTarget as HTMLInputElement;
                  const page = parsePaginationPage(field.value);
                  if (page === undefined || disabled) return;
                  changePage(page);
                  field.value = '';
                },
              }),
            ]),
        ],
      );
    };
  },
});
