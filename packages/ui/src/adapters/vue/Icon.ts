import { defineComponent, h, type PropType } from 'vue';
import { IconAdapter } from '@dreadnought/vue/unstyled';
import { iconGeometry, iconPresentation, type IconName } from '@dreadnought/ui';
export const DnIcon = defineComponent({
  name: 'DnIcon',
  props: { name: { type: String as PropType<IconName>, required: true }, label: String },
  setup(props) {
    return () => {
      const icon = iconGeometry(props.name);
      return h(
        IconAdapter,
        { label: props.label, class: iconPresentation.root },
        {
          default: () => [
            h(
              'svg',
              {
                viewBox: icon.viewBox,
                fill: 'currentColor',
                focusable: 'false',
                'aria-hidden': true,
              },
              icon.paths.map((d) => h('path', { d })),
            ),
          ],
        },
      );
    };
  },
});
