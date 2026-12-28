import {
  defineComponent,
  useId,
  h,
  ref,
  watch,
  onUnmounted,
  type PropType,
  type SlotsType,
  type VNode,
} from 'vue';
import { getAvatarState, getAvatarGroupState } from '@dreadnought/core';
import {
  bindTrigger,
  type AvatarMember as Member,
  markParts,
  badgeText,
  copyCode,
} from '@dreadnought/dom';
export interface AvatarMember extends Member {}
type Classes = Readonly<Record<string, string>>;
export const avatarProps = {
  fallback: String,
  name: { type: String, required: true as const },
  src: { type: String },
  decorative: { type: Boolean, default: false },
  shape: { type: String as PropType<'circle' | 'square'>, default: 'circle' },
  size: { type: String as PropType<'compact' | 'default' | 'large'>, default: 'default' },
  tone: { type: String },
};
export const AvatarAdapter = defineComponent({
  props: { ...avatarProps, classes: Object as PropType<Classes> },
  setup(p) {
    const failed = ref(false);
    watch(
      () => p.src,
      () => (failed.value = false),
    );
    return () => {
      const state = getAvatarState(p);
      return h(
        'span',
        {
          class: p.classes?.root,
          'data-ui': 'avatar',
          'data-shape': p.shape,
          'data-size': p.size,
          'data-tone': p.tone,
          ...state.rootProps,
        },
        p.src && !failed.value
          ? [h('img', { src: p.src, alt: '', onError: () => (failed.value = true) })]
          : (p.fallback ?? state.initials),
      );
    };
  },
});
export const avatarGroupProps = {
  items: { type: Array as PropType<readonly AvatarMember[]>, required: true as const },
  maxCount: { type: Number, default: 3 },
  size: { type: String as PropType<'compact' | 'default' | 'large'>, default: 'default' },
  label: { type: String, default: 'Участники' },
};
export const AvatarGroupAdapter = defineComponent({
  props: { ...avatarGroupProps, classes: Object as PropType<Classes> },
  setup(p) {
    const trigger = ref<HTMLButtonElement>(),
      panel = ref<HTMLElement>(),
      id = useId();
    watch(
      [trigger, panel],
      ([button, popup], _, cleanup) => {
        if (!button || !popup) return;
        const binding = bindTrigger(button, popup, {
          tooltip: false,
          delay: 0,
          placement: 'bottom',
          onOpen: () => {},
        });
        cleanup(() => binding.destroy());
      },
      { flush: 'post' },
    );
    return () => {
      const { visible, overflow } = getAvatarGroupState(p.items, p.maxCount);
      if (!p.items.length) return null;
      const avatar = (m: Member, decorative = false) =>
        h(AvatarAdapter, {
          name: m.name,
          src: m.src,
          key: m.id,
          classes: p.classes,
          size: decorative ? 'compact' : p.size,
          decorative,
        });
      return h(
        'div',
        {
          class: p.classes?.group,
          role: 'group',
          'aria-label': p.label,
          'data-ui': 'avatar-group',
        },
        [
          ...visible.map((m) => avatar(m)),
          ...(overflow.length
            ? [
                h(
                  'button',
                  {
                    ref: trigger,
                    type: 'button',
                    class: p.classes?.more,
                    'data-avatar-size': p.size,
                    'aria-haspopup': 'dialog',
                    'aria-expanded': 'false',
                    'aria-controls': id,
                    'aria-label': p.label + ', показать ещё ' + overflow.length,
                  },
                  '+' + overflow.length,
                ),
                h(
                  'div',
                  {
                    ref: panel,
                    id,
                    hidden: true,
                    tabindex: -1,
                    role: 'dialog',
                    'aria-label': p.label,
                    class: p.classes?.popup,
                  },
                  [
                    h(
                      'ul',
                      { 'data-slot': 'members' },
                      overflow.map((m) =>
                        h('li', { key: m.id }, [avatar(m, true), h('span', m.name)]),
                      ),
                    ),
                  ],
                ),
              ]
            : []),
        ],
      );
    };
  },
});
export const badgeProps = {
  icon: String,
  target: String,
  iconPosition: { type: String as PropType<'start' | 'end'>, default: 'start' },
  label: { type: String, default: '' },
  count: { type: Number },
  max: { type: Number, default: 99 },
  showZero: { type: Boolean, default: false },
  overlay: { type: Boolean, default: false },
  appearance: { type: String as PropType<'outline' | 'solid' | 'ghosted'>, default: 'solid' },
  status: { type: String },
};
export const BadgeAdapter = defineComponent({
  props: {
    ...badgeProps,
    classes: Object as PropType<{ root: string; appearances: Record<string, string> }>,
  },
  slots: Object as SlotsType<{ default?: () => VNode[] }>,
  setup(p, { slots }) {
    return () => {
      const text = badgeText(p.label, p.count, p.max, p.showZero);
      const overlay = p.overlay || p.target !== undefined;
      if (overlay && !text && !p.icon) return h('span', slots.default?.() ?? p.target);
      if (!overlay && !text && !p.icon && !slots.default) return null;
      const icon = p.icon ? h('span', { 'aria-hidden': true, 'data-slot': 'icon' }, p.icon) : null;
      const body = text || (!overlay ? slots.default?.() : undefined);
      const badge = p.iconPosition === 'end' ? [body, icon] : [icon, body];
      return h(
        'span',
        {
          'data-ui': 'badge',
          'data-phase': p.status,
          'data-mode': overlay ? 'overlay' : 'standalone',
          class: [p.classes?.root, p.classes?.appearances[p.appearance]],
        },
        overlay
          ? [
              h('span', { 'data-slot': 'target' }, slots.default?.() ?? p.target),
              text || icon ? h('span', { 'data-slot': 'badge', 'aria-hidden': true }, badge) : null,
            ]
          : badge,
      );
    };
  },
});
export const markProps = {
  text: { type: String },
  query: { type: String },
  shape: { type: String as PropType<'circle' | 'square'>, default: 'circle' },
};
export const MarkAdapter = defineComponent({
  props: { ...markProps, classes: Object as PropType<Classes> },
  setup(p) {
    return () =>
      p.text === undefined
        ? h('span', {
            class: p.classes?.root,
            'data-ui': 'mark',
            'data-shape': p.shape,
            'aria-hidden': 'true',
          })
        : h(
            'span',
            markParts(p.text, p.query).map((part, i) => (i % 2 ? h('mark', part) : part)),
          );
  },
});
export const codeBlockProps = {
  copyIcons: Object as PropType<Partial<Record<'copy' | 'copied' | 'error', string>>>,
  code: { type: String, required: true as const },
  language: { type: String },
  copyLabels: Object as PropType<{ copy: string; copied: string; error: string }>,
  copyable: { type: Boolean, default: true },
};
export const CodeBlockAdapter = defineComponent({
  props: { ...codeBlockProps, classes: Object as PropType<Classes> },
  emits: {
    copied: (_code: string) => true,
    copyError: (_error: unknown) => true,
    copyResult: (_ok: boolean) => true,
  },
  setup(p, { emit, slots }) {
    const result = ref<boolean | null>(null);
    const pending = ref(false);
    let cancel: (() => void) | undefined;
    function reset() {
      cancel?.();
      pending.value = false;
      result.value = null;
    }
    watch(() => p.code, reset);
    onUnmounted(reset);
    function copy() {
      if (pending.value) return;
      reset();
      pending.value = true;
      const code = p.code;
      cancel = copyCode(code, (ok, error) => {
        pending.value = false;
        result.value = ok;
        if (ok === null) return;
        if (ok) emit('copied', code);
        else emit('copyError', error);
        emit('copyResult', ok);
      });
    }
    return () => {
      const c = p.classes;
      const status = result.value === null ? 'copy' : result.value ? 'copied' : 'error';
      const label =
        p.copyLabels?.[status] ?? { copy: 'Copy', copied: 'Copied', error: 'Copy failed' }[status];
      const icon = p.copyIcons?.[status] ?? slots.copyIcon?.({ status });
      return h('div', { class: c?.root, 'data-ui': 'code-block' }, [
        p.language || p.copyable
          ? h('div', { class: c?.header }, [
              p.language,
              p.copyable
                ? h(
                    'button',
                    {
                      class: [
                        c?.copyButton,
                        result.value === true
                          ? c?.copied
                          : result.value === false
                            ? c?.error
                            : null,
                      ],
                      type: 'button',
                      'aria-live': 'polite',
                      disabled: pending.value,
                      'aria-busy': pending.value || undefined,
                      'aria-label': icon != null ? label : undefined,
                      onClick: copy,
                    },
                    icon != null
                      ? [h('span', { 'aria-hidden': true, 'data-slot': 'copy-icon' }, icon)]
                      : label,
                  )
                : null,
            ])
          : null,
        h('pre', { class: c?.pre }, [h('code', { class: c?.code }, slots.code?.() ?? p.code)]),
      ]);
    };
  },
});
