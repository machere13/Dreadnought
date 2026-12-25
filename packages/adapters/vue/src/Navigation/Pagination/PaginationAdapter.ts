import { defineComponent, h, type PropType, type SlotsType } from 'vue';
import { ButtonAdapter } from '../../Controls/Button/ButtonAdapter.ts';
import { usePagination, type PaginationChange } from './usePagination.ts';

export type PaginationSummary = { from: number; to: number; total: number };
type SlotClasses = Partial<Record<'summary' | 'ellipsis' | 'button', string>>;

export const paginationProps = {
  total: { type: Number, required: true },
  current: Number,
  defaultCurrent: { type: Number, default: 1 },
  pageSize: Number,
  defaultPageSize: { type: Number, default: 10 },
  showTotal: Boolean,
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
  slots: Object as SlotsType<{ summary: PaginationSummary }>,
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
            class: classes?.button,
            'aria-label': label,
            'aria-current': selected ? 'page' : undefined,
            'data-page-count': selected ? pageCount : undefined,
            disabled: disabled || target === undefined,
            onClick: () => target !== undefined && changePage(target),
          },
          () => text,
        );
      }
      return h('nav', { 'aria-label': 'Пагинация' }, [
        (props.showTotal || Boolean(slots.summary)) &&
          h(
            'span',
            {
              'data-slot': 'total',
              class: classes?.summary,
            },
            slots.summary?.({ from, to: end, total }) ?? `${from}–${end} из ${total}`,
          ),
        button(previous, '‹', 'Предыдущая страница', 'previous'),
        ...items.map((item) =>
          typeof item === 'number'
            ? button(item, String(item), `Страница ${item}`, item)
            : h('span', { key: item, 'aria-hidden': 'true', class: classes?.ellipsis }, '…'),
        ),
        button(next, '›', 'Следующая страница', 'next'),
      ]);
    };
  },
});
