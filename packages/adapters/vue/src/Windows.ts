import {
  defineComponent,
  h,
  ref,
  watchPostEffect,
  computed,
  type PropType,
  type VNode,
  type SlotsType,
} from 'vue';
import { rangeFill, floatPanel, enterDialog } from '@dreadnought/dom';
import { getCommandPaletteState } from '@dreadnought/core';
import type { MenuEntry } from './Popups.ts';
type Classes = Readonly<Record<string, string>>;
type WindowProps = { title: string; open: boolean; side?: string; classes?: Classes };
function windowView(
  props: WindowProps,
  close: () => void,
  content: () => VNode[] | undefined,
  floating = false,
) {
  const panel = ref<HTMLDialogElement>(),
    handle = ref<HTMLElement>();
  watchPostEffect((clean) => {
    if (!props.open || !panel.value) return;
    clean(
      floating ? floatPanel(panel.value, handle.value!, close) : enterDialog(panel.value, close),
    );
  });
  return () => {
    if (!props.open) return null;
    const c = props.classes ?? {};
    return h(
      floating ? 'section' : 'dialog',
      {
        ref: panel,
        'aria-label': props.title,
        class: [c.root, props.side && c[props.side]],
        style: floating
          ? {
              position: 'fixed',
              top: '20vh',
              left: '10vw',
              width: 'min(360px,100vw)',
              maxWidth: '100vw',
              maxHeight: '100dvh',
              overflow: 'auto',
              resize: 'both',
              zIndex: 999,
            }
          : undefined,
      },
      [
        h(
          'header',
          {
            class: c.header,
            'data-slot': 'drawer-header',
            style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
          },
          [
            h(
              'h2',
              {
                class: c.title,
                ref: handle,
                tabindex: floating ? 0 : undefined,
                style: floating ? { touchAction: 'none', cursor: 'move', flex: 1 } : undefined,
              },
              props.title,
            ),
            h(
              'button',
              { type: 'button', class: c.close, 'aria-label': 'Закрыть', onClick: close },
              '×',
            ),
          ],
        ),
        h('div', { class: c.body, 'data-slot': 'drawer-body' }, content()),
      ],
    );
  };
}
export const modalProps = {
  open: { type: Boolean, default: false },
  title: { type: String, required: true },
} as const;
export const modalEmits = { openChange: (_value: boolean) => true };
export const ModalAdapter = defineComponent({
  props: { ...modalProps, classes: Object as PropType<Classes> },
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  emits: modalEmits,
  setup(props, { slots, emit }) {
    return windowView(
      props,
      () => emit('openChange', false),
      () => slots.default?.(),
      false,
    );
  },
});
export const drawerProps = {
  open: { type: Boolean, default: false },
  title: { type: String, required: true },
  side: { type: String as PropType<'left' | 'right' | 'top' | 'bottom'>, default: 'right' },
} as const;
export const drawerEmits = { openChange: (_value: boolean) => true };
export const DrawerAdapter = defineComponent({
  props: { ...drawerProps, classes: Object as PropType<Classes> },
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  emits: drawerEmits,
  setup(props, { slots, emit }) {
    return windowView(
      props,
      () => emit('openChange', false),
      () => slots.default?.(),
      false,
    );
  },
});
export const commandPaletteProps = {
  open: { type: Boolean, default: false },
  title: { type: String, required: true },
  items: { type: Array as PropType<readonly MenuEntry[]>, required: true },
  placeholder: { type: String, default: 'Поиск команд' },
} as const;
export const commandPaletteEmits = {
  openChange: (_value: boolean) => true,
  selectItem: (_value: string) => true,
};
export const CommandPaletteAdapter = defineComponent({
  props: { ...commandPaletteProps, classes: Object as PropType<Classes> },
  emits: commandPaletteEmits,
  setup(props, { emit }) {
    const query = ref(''),
      active = ref('');
    const state = computed(() =>
      getCommandPaletteState({ items: props.items, query: query.value, activeValue: active.value }),
    );
    function close() {
      query.value = '';
      active.value = '';
      emit('openChange', false);
    }
    function choose(v: string) {
      close();
      emit('selectItem', v);
    }
    return windowView(props, close, () => [
      h('input', {
        autofocus: true,
        placeholder: props.placeholder,
        'aria-label': props.placeholder,
        value: query.value,
        style: { width: '100%' },
        class: props.classes?.field,
        onInput: (e: Event) => {
          query.value = (e.target as HTMLInputElement).value;
          active.value = '';
        },
        onKeydown: (e: KeyboardEvent) => {
          if (e.isComposing) return;
          if (e.key === 'Enter' && state.value.activeItem) {
            e.preventDefault();
            choose(state.value.activeItem.value);
          }
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            active.value = state.value.navigate(e.key === 'ArrowDown' ? 'next' : 'previous') ?? '';
          }
        },
      }),
      ...state.value.items.map((i) =>
        h(
          'button',
          {
            type: 'button',
            key: i.value,
            class: props.classes?.item,
            style: { display: 'block', width: '100%' },
            'aria-current': state.value.activeItem === i ? 'page' : undefined,
            disabled: i.disabled,
            onClick: () => choose(i.value),
          },
          i.label,
        ),
      ),
      ...(!state.value.items.length ? [h('p', { role: 'status' }, 'Ничего не найдено')] : []),
    ]);
  },
});
export const floatingPanelProps = {
  open: { type: Boolean, default: false },
  title: { type: String, required: true },
} as const;
export const floatingPanelEmits = { openChange: (_value: boolean) => true };
export const FloatingPanelAdapter = defineComponent({
  props: { ...floatingPanelProps, classes: Object as PropType<Classes> },
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  emits: floatingPanelEmits,
  setup(props, { slots, emit }) {
    return windowView(
      props,
      () => emit('openChange', false),
      () => slots.default?.(),
      true,
    );
  },
});
export const sliderProps = {
  label: { type: String, required: true },
  value: { type: Number, default: 0 },
  min: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  step: { type: Number, default: 1 },
  disabled: { type: Boolean, default: false },
} as const;
export const sliderEmits = { valueChange: (_value: number) => true };
export const SliderAdapter = defineComponent({
  props: { ...sliderProps, classes: Object as PropType<Classes> },
  emits: sliderEmits,
  setup(props, { emit }) {
    return () =>
      h('input', {
        type: 'range',
        style: { '--fill': rangeFill(props.value, props.min, props.max) },
        'aria-label': props.label,
        title: String(props.value),
        min: props.min,
        max: props.max,
        step: props.step,
        value: props.value,
        disabled: props.disabled,
        class: props.classes?.root,
        onInput: (e: Event) => emit('valueChange', (e.target as HTMLInputElement).valueAsNumber),
      });
  },
});
