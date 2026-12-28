import { DnIcon } from './Icon.ts';
import { tokenizeCode, mergeSlotClasses } from '@dreadnought/ui';
import { type PropType, defineComponent, h, type SlotsType, type VNode } from 'vue';
import {
  avatarPresentation,
  badgePresentation,
  markPresentation,
  codeBlockPresentation,
} from '@dreadnought/ui';
import { AvatarAdapter, avatarProps } from '@dreadnought/vue/unstyled';
export const DnAvatar = defineComponent({
  props: avatarProps,
  setup(props, { slots }) {
    return () => h(AvatarAdapter, { ...props, classes: avatarPresentation }, slots);
  },
});
import { AvatarGroupAdapter, avatarGroupProps } from '@dreadnought/vue/unstyled';
export const DnAvatarGroup = defineComponent({
  props: avatarGroupProps,
  setup(props, { slots }) {
    return () => h(AvatarGroupAdapter, { ...props, classes: avatarPresentation }, slots);
  },
});
import { BadgeAdapter, badgeProps } from '@dreadnought/vue/unstyled';
export const DnBadge = defineComponent({
  props: badgeProps,
  slots: Object as SlotsType<{ default?: () => VNode[] }>,
  setup(props, { slots }) {
    return () => h(BadgeAdapter, { ...props, classes: badgePresentation }, slots);
  },
});
import { MarkAdapter, markProps } from '@dreadnought/vue/unstyled';
export const DnMark = defineComponent({
  props: { ...markProps, color: String },
  setup(props, { slots }) {
    return () => {
      const { color, ...mark } = props;
      return h(
        MarkAdapter,
        {
          ...mark,
          classes: markPresentation,
          style: color ? { '--dreadnought-mark-color': color } : undefined,
        },
        slots,
      );
    };
  },
});
import { CodeBlockAdapter, codeBlockProps } from '@dreadnought/vue/unstyled';
export const DnCodeBlock = defineComponent({
  props: {
    ...codeBlockProps,
    slotClassNames: Object as PropType<Partial<Record<keyof typeof codeBlockPresentation, string>>>,
  },
  emits: {
    copied: (_code: string) => true,
    copyError: (_error: unknown) => true,
    copyResult: (_ok: boolean) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      const { slotClassNames, ...adapterProps } = props;
      const classes = mergeSlotClasses(codeBlockPresentation, slotClassNames);
      return h(
        CodeBlockAdapter,
        {
          ...adapterProps,
          classes,
          onCopied: (code: string) => emit('copied', code),
          onCopyError: (error: unknown) => emit('copyError', error),
          onCopyResult: (ok: boolean) => emit('copyResult', ok),
        },
        {
          copyIcon: ({ status }: { status: string }) =>
            h(DnIcon, {
              name: status === 'copy' ? 'copy' : status === 'copied' ? 'check' : 'warning',
            }),
          code: () =>
            tokenizeCode(props.code, props.language).map(({ text, token }) =>
              token ? h('span', { 'data-token': token }, text) : text,
            ),
          ...slots,
        },
      );
    };
  },
});
