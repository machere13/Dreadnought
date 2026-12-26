import { afterRenderEffect, ElementRef, inject, DestroyRef } from '@angular/core';
export function bindField<T>(
  host: () => ElementRef<HTMLElement>,
  mount: (root: HTMLElement) => { update: (options: T) => void; destroy(): void },
  options: () => T,
) {
  let controller: ReturnType<typeof mount> | undefined;
  afterRenderEffect(() => {
    controller ??= mount(host().nativeElement);
    controller.update(options());
  });
  inject(DestroyRef).onDestroy(() => controller?.destroy());
}
