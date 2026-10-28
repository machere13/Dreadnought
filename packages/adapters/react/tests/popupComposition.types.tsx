import { useRef } from 'react';
import { useAnchoredPopover, useDismissableLayer } from '@dreadnought/react/logic';
import type { AnchoredPopoverOptions, UseDismissableLayerOptions } from '@dreadnought/react/logic';
import * as root from '@dreadnought/react';
import * as unstyled from '@dreadnought/react/unstyled';

const rootPosition: typeof useAnchoredPopover = root.useAnchoredPopover;
const rootDismiss: typeof useDismissableLayer = root.useDismissableLayer;
const unstyledPosition: typeof useAnchoredPopover = unstyled.useAnchoredPopover;
const unstyledDismiss: typeof useDismissableLayer = unstyled.useDismissableLayer;
void [rootPosition, rootDismiss, unstyledPosition, unstyledDismiss];

export function CustomPopup({ onDismiss }: Pick<UseDismissableLayerOptions, 'onDismiss'>) {
  const anchor = useRef<HTMLInputElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const options: AnchoredPopoverOptions = {
    placement: 'bottomLeft',
    autoAdjustOverflow: true,
    pointAtCenter: false,
    arrow: false,
  };
  useAnchoredPopover(true, anchor, popup, anchor.current, true, options);
  const dismiss = useDismissableLayer({ open: true, anchor, popup, onDismiss });
  return (
    <>
      <input ref={anchor} />
      <div ref={popup} {...dismiss} popover="manual" />
    </>
  );
}
