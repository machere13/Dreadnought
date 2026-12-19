import type { BarLayout } from '@dreadnought/core';
import { chartNativeProps as nativeProps } from '../../shared/chartNativeProps.ts';
import type { BarChartSlotProps } from './barChart.types.ts';

export const intervalBounds = Symbol('intervalBounds');

type AxisCategory = BarLayout['categories'][number] & {
  [intervalBounds]?: readonly [string, string];
};

interface BarAxesOptions {
  band: number;
  layout: BarLayout;
  slotProps: BarChartSlotProps;
  clipId: string;
  left: number;
  top: number;
  height: number;
  hidden: readonly number[];
  formatTick: (value: number) => string;
  categoryLabel: string;
  valueLabel: string;
}

export function renderBarAxes({
  band,
  layout,
  slotProps,
  clipId,
  left,
  top,
  height,
  hidden,
  formatTick,
  categoryLabel,
  valueLabel,
}: BarAxesOptions) {
  const vertical = layout.orientation !== 'horizontal';
  const { width: plotWidth, height: plotHeight } = layout;
  const categories: AxisCategory[] = layout.categories;
  const compact = vertical && band < 96 && categories[0]?.[intervalBounds] !== undefined;
  const stride = Math.ceil(40 / band);
  const ticks = compact
    ? categories.flatMap((item, index) => {
        const [lower, upper] = item[intervalBounds]!;
        const start = { item, label: lower, position: item.position - band / 2 };
        const ticks =
          index % stride === 0 && (index === 0 || categories.length - index >= stride)
            ? [start]
            : [];
        if (index === categories.length - 1) {
          ticks.push({ item, label: upper, position: item.position + band / 2 });
        }
        return ticks;
      })
    : categories.map((item) => ({ item, label: item.label || item.id, position: item.position }));
  return (
    <>
      <defs>
        <clipPath id={`${clipId}-bars`}>
          <rect width={plotWidth} height={plotHeight} />
        </clipPath>
        <clipPath id={`${clipId}-labels`}>
          <rect
            x={vertical ? 0 : -left}
            y={vertical ? plotHeight : 0}
            width={vertical ? plotWidth : left}
            height={vertical ? height - top - plotHeight : plotHeight}
          />
        </clipPath>
      </defs>
      <g {...nativeProps(slotProps.grid)} data-ui="bar-grid">
        {layout.ticks.map((tick) => (
          <line
            key={tick.value}
            x1={vertical ? 0 : tick.position}
            x2={vertical ? layout.width : tick.position}
            y1={vertical ? tick.position : 0}
            y2={vertical ? tick.position : layout.height}
          />
        ))}
        <line
          data-ui="bar-baseline"
          x1={vertical ? 0 : layout.baseline}
          x2={vertical ? layout.width : layout.baseline}
          y1={vertical ? layout.baseline : 0}
          y2={vertical ? layout.baseline : layout.height}
        />
      </g>
      {layout.ticks.map((tick, index) => (
        <text
          {...nativeProps(slotProps.valueLabel?.(tick.value))}
          key={`value${tick.value}`}
          x={vertical ? -8 : tick.position}
          y={vertical ? tick.position : layout.height + 16}
          textAnchor={
            vertical
              ? 'end'
              : tick.position === 0
                ? 'start'
                : tick.position === layout.width
                  ? 'end'
                  : 'middle'
          }
          data-ui="bar-axis-label"
          data-chart-axis={vertical ? 'y' : 'x'}
          {...(!vertical && hidden.includes(index) ? { visibility: 'hidden' } : {})}
        >
          {formatTick(tick.value)}
        </text>
      ))}
      <g clipPath={`url(#${clipId}-labels)`}>
        {ticks.map(({ item, label, position }, index) => (
          <text
            {...nativeProps(slotProps.categoryLabel?.(item))}
            key={compact ? index : item.id}
            x={vertical ? position : -8}
            y={vertical ? layout.height + 16 : item.position}
            textAnchor={
              !vertical
                ? 'end'
                : compact && Math.abs(position) < 0.01
                  ? 'start'
                  : compact && Math.abs(position - plotWidth) < 0.01
                    ? 'end'
                    : 'middle'
            }
            data-ui="bar-axis-label"
            data-chart-axis={vertical ? 'x' : 'y'}
            {...(vertical && hidden.includes(index) ? { visibility: 'hidden' } : {})}
          >
            {label}
          </text>
        ))}
      </g>
      <text x={0} y={-6} data-ui="bar-axis-label">
        {vertical ? valueLabel : categoryLabel}
      </text>
      <text x={layout.width} y={layout.height + 34} textAnchor="end" data-ui="bar-axis-label">
        {vertical ? categoryLabel : valueLabel}
      </text>
    </>
  );
}
