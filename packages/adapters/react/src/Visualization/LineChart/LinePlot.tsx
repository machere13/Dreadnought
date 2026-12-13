import { renderLineAxes } from './renderLineAxes.tsx';
import { useLineGeometry } from './useLineGeometry.ts';
import { useEffect, useId, useRef, useState } from 'react';
import { getCollectionNavigation, type LineLayout, type LinePoint } from '@dreadnought/core';
import { TooltipAdapter } from '../../Overlays/Tooltip/TooltipAdapter.tsx';
import { MarkAdapter } from '../../DataDisplay/Mark/MarkAdapter.tsx';
import { chartNativeProps as nativeProps } from '../../shared/chartNativeProps.ts';
import type { LineChartAdapterProps, LineChartPlotProps } from './lineChart.types.ts';
import { attachRef } from '../../shared/attachRef.ts';
import { useChartAxes } from '../../shared/useChartAxes.ts';

type Props = Pick<LineChartAdapterProps, 'series' | 'xDomain'> &
  LineChartPlotProps & {
    source: LineLayout;
    values: ReadonlyMap<string, ReadonlyMap<number, number | null>>;
    width: number;
    height: number;
    visible: readonly string[];
    slotProps: NonNullable<LineChartAdapterProps['slotProps']>;
    formatX: (value: number) => string;
    formatY: (value: number) => string;
    xLabel: string;
    yLabel: string;
  };
export function LinePlot({
  width,
  height,
  series,
  source,
  values,
  xDomain,
  visible,
  slotProps,
  formatX,
  formatY,
  xLabel,
  yLabel,
  children,
  tooltipContent,
}: Props) {
  const { axes, left, top, layout, seriesById, key, points, navigation, project, closestPoint } =
    useLineGeometry({ width, height, series, source, visible, xDomain });
  const [active, setActive] = useState<string>();
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const clipId = useId();
  const pendingFocus = useRef<string | undefined>(undefined);
  const hovered = useRef<string | undefined>(undefined);
  const focused = useRef<string | undefined>(undefined);
  const elements = useRef(new Map<string, SVGCircleElement>());
  const anchor = useRef<(element: Element | null) => void>(() => {});
  useEffect(() => {
    if (pendingFocus.current) {
      elements.current.get(pendingFocus.current)?.focus();
      pendingFocus.current = undefined;
    }
    const element = active ? elements.current.get(active) : undefined;
    if (element) {
      anchor.current(element);
    }
  });
  function restore(value: string | undefined) {
    const element = value ? elements.current.get(value) : undefined;
    if (element?.isConnected) {
      setActive(value);
      anchor.current(element);
    }
  }
  const point = project(active);
  const focusedPoint = project(focused.current);
  const extra = [point, focusedPoint].filter((item): item is LinePoint => !!item);
  const marks = [...new Map([...points, ...extra].map((item) => [key(item), item])).values()];
  const rows = point
    ? series
        .filter((item) => visible.includes(item.id))
        .flatMap((item) => {
          const value = values.get(item.id)?.get(point.value.x);
          return value == null ? [] : [{ item, value }];
        })
    : [];
  const defaultContent = point ? (
    <table
      {...nativeProps(slotProps.tooltipTable, ['role', 'hidden', 'aria-hidden'])}
      data-ui="line-tooltip-table"
    >
      <caption>{formatX(point.value.x)}</caption>
      <tbody>
        {rows.map(({ item, value }) => (
          <tr key={item.id} data-series-id={item.id}>
            <td>
              <MarkAdapter
                {...nativeProps(slotProps.tooltipMark?.(item), ['aria-hidden'])}
                shape="circle"
              />
            </td>
            <th scope="row">{item.label || item.id}</th>
            <td>{formatY(value)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  ) : null;
  const content =
    point && tooltipContent
      ? tooltipContent({ point, rows, formatX, formatY, defaultContent })
      : defaultContent;
  const hasContent = content !== null && content !== undefined && content !== false;
  if (!hasContent && tooltipOpen) setTooltipOpen(false);
  if (active !== undefined && !point) setActive(undefined);
  const plotSlot = nativeProps(slotProps.plot, ['tabIndex', 'aria-hidden']);
  return (
    <TooltipAdapter
      {...nativeProps(slotProps.tooltip, ['ref'])}
      content={content}
      open={tooltipOpen && hasContent}
      onOpenChange={setTooltipOpen}
      onPointerLeave={(event) => {
        slotProps.tooltip?.onPointerLeave?.(event);
        if (!event.defaultPrevented) {
          restore(focused.current);
        }
      }}
    >
      {({ ref: attach, ...trigger }) => {
        anchor.current = attach;
        return (
          <svg
            {...plotSlot}
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            preserveAspectRatio="none"
            data-ui="line-plot"
            onPointerMove={(event) => {
              plotSlot.onPointerMove?.(event);
              if (event.defaultPrevented) {
                return;
              }
              const rect = event.currentTarget.getBoundingClientRect();
              if (!rect.width || !rect.height) {
                return;
              }
              const px = ((event.clientX - rect.left) * width) / rect.width - left;
              const py = ((event.clientY - rect.top) * height) / rect.height - top;
              if (px < 0 || px > layout.width || py < 0 || py > layout.height) {
                return;
              }
              const closest = closestPoint(px, py);
              if (closest && hovered.current !== key(closest)) {
                hovered.current = key(closest);
                setActive(hovered.current);
                trigger.onPointerEnter?.(event);
                restore(hovered.current);
              }
            }}
            onPointerLeave={(event) => {
              plotSlot.onPointerLeave?.(event);
              if (event.defaultPrevented) {
                return;
              }
              hovered.current = undefined;
              const target = event.relatedTarget;
              const popup = trigger['aria-describedby']
                ? event.currentTarget.ownerDocument.getElementById(trigger['aria-describedby'])
                : null;
              if (!(target instanceof Node && popup?.contains(target))) {
                restore(focused.current);
              }
              trigger.onPointerLeave?.(event);
            }}
          >
            <g ref={axes.ref} transform={`translate(${left} ${top})`}>
              <defs>
                <clipPath id={clipId}>
                  <rect width={layout.width} height={layout.height} />
                </clipPath>
              </defs>
              {renderLineAxes({
                layout,
                hidden: axes.hidden,
                slotProps,
                formatX,
                formatY,
                xLabel,
                yLabel,
              })}
              <g clipPath={`url(#${clipId})`}>
                {layout.series
                  .filter((item) => visible.includes(item.id))
                  .flatMap((item) =>
                    item.segments.map((segment, index) => {
                      const series = seriesById.get(item.id)!;
                      const defaultContent = (
                        <polyline
                          {...nativeProps(slotProps.series?.(series))}
                          key={`${item.id}/${index}`}
                          points={segment.map((point) => `${point.x},${point.y}`).join(' ')}
                          data-ui="line-series"
                          data-series-id={item.id}
                        />
                      );
                      return children ? (
                        <g key={`${item.id}/${index}`} aria-hidden="true">
                          {children({ series, points: segment, defaultContent })}
                        </g>
                      ) : (
                        defaultContent
                      );
                    }),
                  )}
              </g>
              {marks.map((point) => {
                const identity = key(point);
                const item = seriesById.get(point.seriesId)!;
                const slot = nativeProps(slotProps.point?.(item, point));
                return (
                  <circle
                    {...slot}
                    key={identity}
                    ref={(element) => {
                      if (element) {
                        elements.current.set(identity, element);
                        return attachRef(element, slot.ref, () => {
                          elements.current.delete(identity);
                        });
                      }
                    }}
                    cx={point.x}
                    cy={point.y}
                    r={2}
                    role="img"
                    tabIndex={0}
                    aria-label={`${item.label || item.id}, ${formatX(point.value.x)}: ${formatY(point.value.y)}`}
                    aria-describedby={identity === active ? trigger['aria-describedby'] : undefined}
                    data-active={
                      (identity === active && !!trigger['aria-describedby']) || undefined
                    }
                    data-ui="line-point"
                    data-series-id={item.id}
                    data-x={point.value.x}
                    onPointerEnter={(event) => {
                      slot.onPointerEnter?.(event);
                      if (!event.defaultPrevented) {
                        hovered.current = identity;
                        setActive(identity);
                        trigger.onPointerEnter?.(event);
                      }
                    }}
                    onFocus={(event) => {
                      slot.onFocus?.(event);
                      if (!event.defaultPrevented) {
                        focused.current = identity;
                        setActive(identity);
                        trigger.onFocus?.(event);
                      }
                    }}
                    onBlur={(event) => {
                      slot.onBlur?.(event);
                      if (!event.defaultPrevented) {
                        focused.current = undefined;
                        restore(hovered.current);
                        trigger.onBlur?.(event);
                      }
                    }}
                    onKeyDown={(event) => {
                      slot.onKeyDown?.(event);
                      if (event.defaultPrevented || event.nativeEvent.isComposing) {
                        return;
                      }
                      trigger.onKeyDown?.(event);
                      const next = getCollectionNavigation(navigation, identity, event.key, {
                        orientation: 'horizontal',
                        loop: false,
                      });
                      if (next) {
                        event.preventDefault();
                        pendingFocus.current = next;
                        setActive(next);
                      }
                    }}
                  />
                );
              })}
            </g>
          </svg>
        );
      }}
    </TooltipAdapter>
  );
}
