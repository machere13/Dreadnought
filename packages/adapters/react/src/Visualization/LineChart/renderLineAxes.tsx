import { chartNativeProps as nativeProps } from '../../shared/chartNativeProps.ts';
import type { LineLayout } from '@dreadnought/core';
import type { LineChartAdapterProps } from './lineChart.types.ts';

interface LineAxesOptions {
  layout: LineLayout;
  hidden: readonly number[];
  slotProps: NonNullable<LineChartAdapterProps['slotProps']>;
  formatX: (value: number) => string;
  formatY: (value: number) => string;
  xLabel: string;
  yLabel: string;
}
export function renderLineAxes({
  layout,
  hidden,
  slotProps,
  formatX,
  formatY,
  xLabel,
  yLabel,
}: LineAxesOptions) {
  return (
    <>
      <g {...nativeProps(slotProps.grid)} data-ui="line-grid">
        {layout.yTicks.map((tick) => (
          <line key={tick.value} x1={0} x2={layout.width} y1={tick.position} y2={tick.position} />
        ))}
        {layout.xTicks.map((tick) => (
          <line key={tick.value} x1={tick.position} x2={tick.position} y1={0} y2={layout.height} />
        ))}
      </g>
      {layout.xTicks.map((tick, index) => (
        <text
          {...nativeProps(slotProps.axisLabel?.('x', tick.value))}
          key={`x${tick.value}`}
          x={tick.position}
          y={layout.height + 16}
          textAnchor={
            tick.position === 0 ? 'start' : tick.position === layout.width ? 'end' : 'middle'
          }
          data-ui="line-axis-label"
          data-chart-axis="x"
          {...(hidden.includes(index) ? { visibility: 'hidden' } : {})}
        >
          {formatX(tick.value)}
        </text>
      ))}
      {layout.yTicks.map((tick) => (
        <text
          {...nativeProps(slotProps.axisLabel?.('y', tick.value))}
          key={`y${tick.value}`}
          x={-8}
          y={tick.position}
          textAnchor="end"
          data-ui="line-axis-label"
          data-chart-axis="y"
        >
          {formatY(tick.value)}
        </text>
      ))}
      <text x={0} y={-4} data-ui="line-axis-label">
        {yLabel}
      </text>
      <text x={layout.width} y={layout.height + 30} textAnchor="end" data-ui="line-axis-label">
        {xLabel}
      </text>
    </>
  );
}
