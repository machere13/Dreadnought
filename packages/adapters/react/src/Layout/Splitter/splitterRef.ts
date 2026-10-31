import type { Ref, RefObject } from 'react';

export function splitterRef(external?: Ref<HTMLElement>, internal?: RefObject<HTMLElement | null>) {
  return (node: HTMLElement | null) => {
    if (internal) internal.current = node;
    const cleanup = typeof external === 'function' ? external(node) : undefined;
    if (external && typeof external !== 'function') external.current = node;
    if (!node) return;
    return () => {
      if (internal?.current === node) internal.current = null;
      if (typeof cleanup === 'function') cleanup();
      else if (typeof external === 'function') external(null);
      else if (external?.current === node) external.current = null;
    };
  };
}
