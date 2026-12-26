import { ref, watchEffect, onBeforeUnmount, h, type VNode } from 'vue';
export function useField<T>(
  mount: (root: HTMLElement) => { update: (options: T) => void; destroy(): void },
  options: () => T,
  render?: (host: ReturnType<typeof ref<HTMLElement>>) => VNode,
) {
  const host = ref<HTMLElement>();
  let controller: ReturnType<typeof mount> | undefined;
  watchEffect(
    () => {
      if (host.value) {
        controller ??= mount(host.value);
        controller.update(options());
      }
    },
    { flush: 'post' },
  );
  onBeforeUnmount(() => controller?.destroy());
  return () => (render ? render(host) : h('div', { ref: host }));
}
