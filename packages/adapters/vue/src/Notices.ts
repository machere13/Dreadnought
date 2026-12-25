import {
  defineComponent,
  h,
  ref,
  watch,
  computed,
  type PropType,
  type SlotsType,
  type VNode,
} from 'vue';
import { getToastState, getCountdownRemaining } from '@dreadnought/core';

const common = {
  type: { type: String as PropType<'info' | 'success' | 'warning' | 'error'>, default: 'info' },
  description: String,
  slotClassNames: Object as PropType<
    Partial<
      Record<'icon' | 'content' | 'title' | 'description' | 'action' | 'actions' | 'close', string>
    >
  >,
};
export const alertProps = {
  ...common,
  title: String,
  showIcon: Boolean,
  closable: Boolean,
  closeLabel: { type: String, default: 'Закрыть сообщение' },
};
export const alertEmits = { close: () => true };
export const toastProps = {
  ...common,
  title: { type: String, required: true },
  closable: { type: Boolean, default: true },
  closeLabel: { type: String, default: 'Закрыть уведомление' },
  open: { type: Boolean, default: undefined },
  defaultOpen: { type: Boolean, default: true },
  duration: { type: Number, default: 3000 },
} as const;
export const toastEmits = { 'update:open': (v: boolean) => typeof v === 'boolean' };
export const viewportProps = {
  placement: {
    type: String as PropType<
      'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end'
    >,
    default: 'top-end',
  },
  label: { type: String, default: 'Уведомления' },
};
type NoticeSlots = { icon?: () => VNode[]; action?: () => VNode[]; closeIcon?: () => VNode[] };
function notice(
  props: {
    title?: string;
    description?: string;
    closeLabel: string;
    closable: boolean;
    slotClassNames?: Partial<
      Record<'icon' | 'content' | 'title' | 'description' | 'action' | 'actions' | 'close', string>
    >;
  },
  slots: NoticeSlots,
  close: () => void,
  toast: boolean,
  icon: boolean,
) {
  const classes = props.slotClassNames;
  const action = toast ? 'action' : 'actions';
  const content = [
    props.title ? h('div', { 'data-slot': 'title', class: classes?.title }, props.title) : null,
    props.description
      ? h('div', { 'data-slot': 'description', class: classes?.description }, props.description)
      : null,
    slots.action
      ? h('div', { 'data-slot': action, class: classes?.[action] }, slots.action())
      : null,
  ];
  return [
    icon && slots.icon
      ? h('span', { 'data-slot': 'icon', 'aria-hidden': true, class: classes?.icon }, slots.icon())
      : null,
    ...(toast ? [h('div', { 'data-slot': 'content', class: classes?.content }, content)] : content),
    props.closable
      ? h(
          'button',
          {
            type: 'button',
            'data-slot': 'close',
            class: classes?.close,
            'aria-label': props.closeLabel,
            onClick: close,
          },
          slots.closeIcon?.() ?? '×',
        )
      : null,
  ];
}
export const AlertAdapter = defineComponent({
  props: alertProps,
  emits: alertEmits,
  slots: Object as SlotsType<NoticeSlots>,
  setup(props, { slots, emit }) {
    const closed = ref(false);
    return () =>
      closed.value
        ? null
        : h(
            'div',
            {
              'data-ui': 'alert',
              'data-type': props.type,
              role: props.type === 'error' || props.type === 'warning' ? 'alert' : 'status',
            },
            notice(
              props,
              slots,
              () => {
                closed.value = true;
                emit('close');
              },
              false,
              props.showIcon,
            ),
          );
  },
});
export const ToastViewportAdapter = defineComponent({
  props: viewportProps,
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  setup(props, { slots }) {
    return () =>
      h(
        'div',
        {
          'data-ui': 'toast-viewport',
          'data-placement': props.placement,
          role: 'region',
          'aria-label': props.label,
        },
        slots.default?.(),
      );
  },
});
export const ToastAdapter = defineComponent({
  props: toastProps,
  emits: toastEmits,
  slots: Object as SlotsType<NoticeSlots>,
  setup(props, { slots, emit }) {
    const local = ref(props.defaultOpen),
      hover = ref(false),
      focus = ref(false);
    const open = computed(() => props.open ?? local.value);
    let remaining = 0,
      requested = false;
    function close() {
      if (requested) return;
      requested = true;
      if (props.open === undefined) local.value = false;
      emit('update:open', false);
    }
    watch(
      () => [open.value, props.duration, hover.value || focus.value] as const,
      ([visible, duration, paused], previous, cleanup) => {
        if (!previous || previous[0] !== visible || previous[1] !== duration) {
          remaining = getCountdownRemaining(duration, 0);
          if (duration > 2147483647)
            throw RangeError('Toast duration exceeds the browser timer limit.');
          requested = false;
        }
        if (!visible) {
          hover.value = false;
          focus.value = false;
          return;
        }
        if (!duration || paused || requested || typeof window === 'undefined') return;
        const start = Date.now(),
          timer = setTimeout(close, remaining);
        cleanup(() => {
          clearTimeout(timer);
          remaining = getCountdownRemaining(remaining, Math.max(0, Date.now() - start));
        });
      },
      { immediate: true },
    );
    return () => {
      const state = getToastState({ open: open.value, type: props.type });
      return !state.open
        ? null
        : h(
            'div',
            {
              ...state.rootProps,
              'data-ui': 'toast',
              'data-type': props.type,
              onMouseenter: () => (hover.value = true),
              onMouseleave: () => (hover.value = false),
              onFocusin: () => (focus.value = true),
              onFocusout: (e: FocusEvent) => {
                if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node | null))
                  focus.value = false;
              },
              onKeydown: (e: KeyboardEvent) => {
                if (props.closable && !e.defaultPrevented && !e.isComposing && e.key === 'Escape') {
                  e.preventDefault();
                  close();
                }
              },
            },
            notice(props, slots, close, true, true),
          );
    };
  },
});
