import type { Ref } from 'react';

export function reorderRef<K, T extends HTMLElement>(map: Map<K, T>, key: K, ref?: Ref<T>) {
  return (node: T | null) => {
    if (!node) {
      map.delete(key);
      if (typeof ref === 'function') ref(null);
      else if (ref) ref.current = null;
      return;
    }
    map.set(key, node);
    const cleanup = typeof ref === 'function' ? ref(node) : undefined;
    if (ref && typeof ref !== 'function') ref.current = node;
    return () => {
      if (map.get(key) === node) map.delete(key);
      if (typeof cleanup === 'function') cleanup();
      else if (typeof ref === 'function') ref(null);
      else if (ref?.current === node) ref.current = null;
    };
  };
}
