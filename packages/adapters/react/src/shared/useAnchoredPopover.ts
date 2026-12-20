import { useContext, useLayoutEffect } from 'react';
import type { RefObject } from 'react';
import { getTooltipPosition } from '@dreadnought/core';
import type { TooltipPlacement } from '@dreadnought/core';
import { OverlayVisibilityContext } from './OverlayVisibilityContext.ts';

export interface AnchoredPopoverOptions {
  placement: TooltipPlacement;
  autoAdjustOverflow: boolean;
  pointAtCenter: boolean;
  arrow: boolean;
  arrowSelector?: string;
  arrowPositionProperty?: string;
}

function showAnchoredPopover(node: HTMLElement, anchor: Element | null) {
  if (!node.showPopover) return;
  const source = anchor?.namespaceURI === 'http://www.w3.org/1999/xhtml' ? anchor : undefined;
  Reflect.apply(node.showPopover, node, source ? [{ source }] : []);
}

export function useAnchoredPopover(
  open: boolean,
  anchor: RefObject<Element | null>,
  popup: RefObject<HTMLElement | null>,
  anchorElement: Element | null = anchor.current,
  matchAnchorWidth = true,
  tooltip?: AnchoredPopoverOptions,
) {
  useAnchoredPopoverInternal(open, anchor, popup, anchorElement, matchAnchorWidth, tooltip);
}

export function useAnchoredPopoverInternal(
  open: boolean,
  anchor: RefObject<Element | null>,
  popup: RefObject<HTMLElement | null>,
  anchorElement: Element | null = anchor.current,
  matchAnchorWidth = true,
  tooltip?: AnchoredPopoverOptions,
  onNativeReopen?: () => void,
) {
  open = useContext(OverlayVisibilityContext) && open;
  function position() {
    const node = popup.current;
    if (!open || !node || !anchor.current) {
      return;
    }
    const rect = anchor.current.getBoundingClientRect();
    const viewport = node.ownerDocument.documentElement;
    node.style.minWidth = matchAnchorWidth
      ? `${Math.min(rect.width, viewport.clientWidth)}px`
      : '0px';
    const box = node.getBoundingClientRect();
    if (tooltip) {
      const computed = node.ownerDocument.defaultView?.getComputedStyle(node);
      const arrowNode = tooltip.arrow
        ? node.querySelector(tooltip.arrowSelector ?? '[data-ui="tooltip-arrow"]')
        : null;
      const arrowSize = arrowNode
        ? (parseFloat(node.ownerDocument.defaultView?.getComputedStyle(arrowNode).width ?? '') ||
            0) * Math.SQRT2
        : 0;
      const gap = (parseFloat(computed?.rowGap ?? '') || 0) + arrowSize / 2;
      const arrowPadding = (parseFloat(computed?.borderTopLeftRadius ?? '') || 0) + arrowSize / 2;
      const needsVerticalPlacement =
        tooltip.autoAdjustOverflow &&
        /^(left|right)/.test(tooltip.placement) &&
        box.width + gap > Math.max(rect.left, viewport.clientWidth - rect.right) &&
        box.height + gap <= Math.max(rect.top, viewport.clientHeight - rect.bottom);
      const result = getTooltipPosition({
        anchor: rect,
        popup: box,
        viewport: { width: viewport.clientWidth, height: viewport.clientHeight },
        ...tooltip,
        placement: needsVerticalPlacement ? 'bottom' : tooltip.placement,
        gap,
        arrowPadding,
      });
      const clamp = tooltip.autoAdjustOverflow;
      const left = clamp
        ? Math.max(0, Math.min(result.left, viewport.clientWidth - box.width))
        : result.left;
      const top = clamp
        ? Math.max(0, Math.min(result.top, viewport.clientHeight - box.height))
        : result.top;
      const vertical = /^(top|bottom)/.test(result.placement);
      const shift = vertical ? left - result.left : top - result.top;
      const size = vertical ? box.width : box.height;
      const padding = Math.min(arrowPadding, size / 2);
      const arrow = Math.max(padding, Math.min(size - padding, result.arrow - shift));
      node.style.left = `${left}px`;
      node.style.top = `${top}px`;
      node.style.setProperty(
        tooltip.arrowPositionProperty ?? '--dreadnought-tooltip-arrow-position',
        `${arrow}px`,
      );
      node.dataset.placement = result.placement;
      return;
    }
    node.style.left = `${Math.max(0, Math.min(rect.left, viewport.clientWidth - box.width))}px`;
    const top =
      rect.bottom + box.height <= viewport.clientHeight ? rect.bottom : rect.top - box.height;
    node.style.top = `${Math.max(0, Math.min(top, viewport.clientHeight - box.height))}px`;
  }
  useLayoutEffect(() => {
    const node = popup.current;
    if (!open || !node) {
      return;
    }
    const view = node.ownerDocument.defaultView;
    showAnchoredPopover(node, anchor.current);
    const observer = view?.ResizeObserver ? new view.ResizeObserver(position) : undefined;
    if (anchor.current) {
      observer?.observe(anchor.current);
    }
    observer?.observe(node);
    view?.addEventListener('resize', position);
    view?.addEventListener('scroll', position, true);
    return () => {
      observer?.disconnect();
      view?.removeEventListener('resize', position);
      view?.removeEventListener('scroll', position, true);
      if (node.hidePopover && node.matches(':popover-open')) {
        node.hidePopover();
      }
    };
  }, [
    open,
    anchor,
    popup,
    anchorElement,
    matchAnchorWidth,
    tooltip?.placement,
    tooltip?.autoAdjustOverflow,
    tooltip?.pointAtCenter,
    tooltip?.arrow,
    tooltip?.arrowSelector,
    tooltip?.arrowPositionProperty,
  ]);
  useLayoutEffect(() => {
    const node = popup.current;
    if (
      open &&
      onNativeReopen &&
      node?.isConnected &&
      typeof node.showPopover === 'function' &&
      node.getAttribute('popover') === 'manual' &&
      !node.matches(':popover-open')
    ) {
      showAnchoredPopover(node, anchor.current);
      onNativeReopen();
    }
    position();
  });
}
