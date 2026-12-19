import { useId, useMemo, useRef, useState } from 'react';
import { useBarWindow } from './useBarWindow.ts';
import { renderBarAxes } from './renderBarAxes.tsx';
import { TooltipAdapter } from '../../Overlays/Tooltip/TooltipAdapter.tsx';
import { MarkAdapter } from '../../DataDisplay/Mark/MarkAdapter.tsx';
import { chartNativeProps as nativeProps } from '../../shared/chartNativeProps.ts';
import { attachRef } from '../../shared/attachRef.ts';
import { useChartAxes } from '../../shared/useChartAxes.ts';
import type { BarChartAdapterProps, BarChartPlotProps } from './barChart.types.ts';

type Props = Pick<
  BarChartAdapterProps,
  'categories' | 'series' | 'domain' | 'orientation' | 'gapRatio'
> &
  BarChartPlotProps & {
    width: number;
    height: number;
    visible: readonly string[];
    slotProps: NonNullable<BarChartAdapterProps['slotProps']>;
    minCategorySize: number;
    formatValue: (value: number) => string;
    formatTick: (value: number) => string;
    categoryLabel: string;
    valueLabel: string;
  };
export function BarPlot({
  width,
  height,
  categories,
  series,
  domain,
  orientation,
  gapRatio,
  visible,
  slotProps,
  formatValue,
  formatTick,
  categoryLabel,
  valueLabel,
  minCategorySize,
  children,
  tooltipContent,
}: Props) {
  const vertical = orientation !== 'horizontal';
  const axes = useChartAxes(width, vertical ? 48 : 96);
  const left = axes.left;
  const top = 20;
  const plotWidth = Math.max(1, width - left - 16);
  const plotHeight = Math.max(1, height - top - 40);
  const clipId = useId();
  const { layout, band, scrollRef, setScroll, elements, reveal, navigate } = useBarWindow({
    categories,
    series,
    domain,
    orientation,
    gapRatio,
    visible,
    minCategorySize,
    plotWidth,
    plotHeight,
  });
  const categoriesById = useMemo(
    () => new Map(categories.map((item) => [item.id, item])),
    [categories],
  );
  const seriesById = useMemo(() => new Map(series.map((item) => [item.id, item])), [series]);
  const key = (bar: (typeof layout.bars)[number]) => JSON.stringify([bar.seriesId, bar.categoryId]);
  const [active, setActive] = useState<string>();
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const hovered = useRef<string | undefined>(undefined);
  const focused = useRef<string | undefined>(undefined);
  const anchor = useRef<(element: Element | null) => void>(() => {});
  function restore(value: string | undefined) {
    const element = value ? elements.current.get(value) : undefined;
    if (element?.isConnected) {
      setActive(value);
      anchor.current(element);
    }
  }
  const bar = layout.bars.find((item) => key(item) === active);
  const category = bar ? categoriesById.get(bar.categoryId) : undefined;
  const rows = bar
    ? series
        .filter((item) => visible.includes(item.id))
        .flatMap((item) => {
          const value = Object.hasOwn(item.values, bar.categoryId)
            ? item.values[bar.categoryId]
            : null;
          return value == null ? [] : [{ item, value }];
        })
    : [];
  const defaultContent = category ? (
    <table
      {...nativeProps(slotProps.tooltipTable, ['role', 'hidden', 'aria-hidden'])}
      data-ui="bar-tooltip-table"
    >
      <caption>{category.label || category.id}</caption>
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
            <td>{formatValue(value)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  ) : null;
  const content =
    bar && category && tooltipContent
      ? tooltipContent({ bar, category, rows, formatValue, defaultContent })
      : defaultContent;
  const hasContent = content !== null && content !== undefined && content !== false;
  if (!hasContent && tooltipOpen) setTooltipOpen(false);
  if (active !== undefined && !bar) setActive(undefined);
  const plotSlot = nativeProps(slotProps.plot, ['tabIndex', 'aria-hidden']);
  const scrollSlot = nativeProps(slotProps.scrollContainer);
  return (
    <div
      {...scrollSlot}
      ref={(element) => {
        scrollRef.current = element;
        if (element) {
          return attachRef(element, scrollSlot.ref, () => {
            scrollRef.current = null;
          });
        }
      }}
      style={{
        ...scrollSlot.style,
        overflowX: vertical ? 'auto' : 'hidden',
        overflowY: vertical ? 'hidden' : 'auto',
        width,
        maxWidth: width,
        height: vertical ? undefined : height,
      }}
      data-ui="bar-scroll-container"
      onScroll={(event) => {
        scrollSlot.onScroll?.(event);
        if (!event.defaultPrevented) {
          setScroll(
            Math.max(0, vertical ? event.currentTarget.scrollLeft : event.currentTarget.scrollTop),
          );
        }
      }}
    >
      <div
        style={{
          width: vertical ? categories.length * band + left + 16 : undefined,
          height: vertical ? height : categories.length * band + top + 40,
        }}
      >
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
                style={{ ...plotSlot.style, position: 'sticky', top: 0, left: 0 }}
                width={width}
                height={height}
                viewBox={`0 0 ${width} ${height}`}
                preserveAspectRatio="none"
                data-ui="bar-plot"
                data-orientation={layout.orientation}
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
                  {renderBarAxes({
                    band,
                    layout,
                    slotProps,
                    clipId,
                    left,
                    top,
                    height,
                    hidden: axes.hidden,
                    formatTick,
                    categoryLabel,
                    valueLabel,
                  })}
                  <g clipPath={`url(#${clipId}-bars)`}>
                    {layout.bars.map((bar) => {
                      const identity = key(bar);
                      const item = seriesById.get(bar.seriesId)!;
                      const category = categoriesById.get(bar.categoryId)!;
                      const slot = nativeProps(slotProps.bar?.(item, bar), ['aria-labelledby']);
                      const defaultContent = (
                        <>
                          <rect
                            x={bar.x}
                            y={bar.y}
                            width={bar.width}
                            height={bar.height}
                            data-ui="bar-rect"
                          />
                          {bar.value === 0 && (
                            <line
                              x1={bar.x}
                              x2={bar.x + bar.width}
                              y1={bar.y}
                              y2={bar.y + bar.height}
                              data-ui="bar-zero"
                            />
                          )}
                        </>
                      );
                      return (
                        <g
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
                          role="img"
                          tabIndex={0}
                          aria-label={`${item.label || item.id}, ${category.label || category.id}: ${formatValue(bar.value)}`}
                          aria-describedby={
                            identity === active ? trigger['aria-describedby'] : undefined
                          }
                          data-active={
                            (identity === active && !!trigger['aria-describedby']) || undefined
                          }
                          data-ui="bar-item"
                          data-custom={children ? true : undefined}
                          data-series-id={item.id}
                          data-category-id={category.id}
                          onPointerEnter={(event) => {
                            slot.onPointerEnter?.(event);
                            if (!event.defaultPrevented) {
                              hovered.current = identity;
                              setActive(identity);
                              trigger.onPointerEnter?.(event);
                            }
                          }}
                          onPointerLeave={(event) => {
                            slot.onPointerLeave?.(event);
                            if (event.defaultPrevented) {
                              return;
                            }
                            hovered.current = undefined;
                            const target = event.relatedTarget;
                            const popup = trigger['aria-describedby']
                              ? event.currentTarget.ownerDocument.getElementById(
                                  trigger['aria-describedby'],
                                )
                              : null;
                            if (!(target instanceof Node && popup?.contains(target))) {
                              restore(focused.current);
                            }
                            trigger.onPointerLeave?.(event);
                          }}
                          onFocus={(event) => {
                            slot.onFocus?.(event);
                            if (!event.defaultPrevented) {
                              reveal(bar.categoryId, bar.seriesId);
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
                            const next = navigate(identity, event);
                            if (next) {
                              setActive(next);
                            }
                          }}
                        >
                          {children
                            ? children({
                                bar,
                                series: item,
                                category,
                                active: identity === active && !!trigger['aria-describedby'],
                                defaultContent,
                              })
                            : defaultContent}
                        </g>
                      );
                    })}
                  </g>
                </g>
              </svg>
            );
          }}
        </TooltipAdapter>
      </div>
    </div>
  );
}
