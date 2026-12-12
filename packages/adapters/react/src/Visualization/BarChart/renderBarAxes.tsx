import type { BarLayout } from '@dreadnought/core';
import { chartNativeProps as nativeProps } from '../../shared/chartNativeProps.ts';
import type { BarChartSlotProps } from './barChart.types.ts';

interface BarAxesOptions {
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
        {layout.categories.map((item, index) => (
          <text
            {...nativeProps(slotProps.categoryLabel?.(item))}
            key={item.id}
            x={vertical ? item.position : -8}
            y={vertical ? layout.height + 16 : item.position}
            textAnchor={vertical ? 'middle' : 'end'}
            data-ui="bar-axis-label"
            data-chart-axis={vertical ? 'x' : 'y'}
            {...(vertical && hidden.includes(index) ? { visibility: 'hidden' } : {})}
          >
            {item.label || item.id}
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
