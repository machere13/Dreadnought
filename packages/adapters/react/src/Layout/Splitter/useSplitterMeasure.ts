import { useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

export function useSplitterMeasure(
  root: RefObject<HTMLElement | null>,
  separator: RefObject<HTMLElement | null>,
  horizontal: boolean,
) {
  const [available, setAvailable] = useState<number | null>(null);
  const observed = useRef<{
    root: HTMLElement;
    separator: HTMLElement;
    horizontal: boolean;
    dispose: () => void;
  } | null>(null);
  useLayoutEffect(() => {
    const node = root.current;
    const handle = separator.current;
    if (
      observed.current?.root === node &&
      observed.current.separator === handle &&
      observed.current.horizontal === horizontal
    )
      return;
    observed.current?.dispose();
    observed.current = null;
    const view = node?.ownerDocument.defaultView;
    if (!node || !handle || !view) return;
    const measure = () => {
      const extent = horizontal ? node.clientWidth : node.clientHeight;
      if (extent <= 0) return;
      const style = view.getComputedStyle(node);
      const padding = horizontal
        ? [style.paddingLeft, style.paddingRight]
        : [style.paddingTop, style.paddingBottom];
      const frame = padding.reduce((sum, value) => sum + (parseFloat(value) || 0), 0);
      const size = Math.max(
        0,
        extent - frame - (horizontal ? handle.offsetWidth : handle.offsetHeight),
      );
      setAvailable((previous) => (previous === size ? previous : size));
    };
    measure();
    const observer = view.ResizeObserver ? new view.ResizeObserver(measure) : undefined;
    observer?.observe(node);
    observer?.observe(handle);
    view.addEventListener('resize', measure);
    observed.current = {
      root: node,
      separator: handle,
      horizontal,
      dispose: () => {
        observer?.disconnect();
        view.removeEventListener('resize', measure);
      },
    };
  });
  useLayoutEffect(
    () => () => {
      observed.current?.dispose();
      observed.current = null;
    },
    [],
  );
  return available;
}
