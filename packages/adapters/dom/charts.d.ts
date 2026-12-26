import type {
  BarCategory,
  BarSeries,
  LineSeries,
  ScatterSeries,
  PieDatum,
} from '@dreadnought/core';
export type ChartClasses = Readonly<Record<string, string>>;
interface ChartProps {
  label: string;
  pageSize: number;
  height: number;
  classes: ChartClasses;
}
interface BarChartProps extends ChartProps {
  categories: readonly BarCategory[];
  series: readonly BarSeries[];
  domain: readonly [number, number];
  categoryLabel?: string | undefined;
  valueLabel?: string | undefined;
}
interface HistogramProps extends ChartProps {
  data: readonly number[];
  bins?: number | undefined;
  domain?: readonly [number, number] | undefined;
  categoryLabel?: string | undefined;
  valueLabel?: string | undefined;
}
interface LineChartProps extends ChartProps {
  series: readonly LineSeries[];
  xDomain: readonly [number, number];
  yDomain: readonly [number, number];
  rangeControls: boolean;
  xLabel?: string | undefined;
  yLabel?: string | undefined;
}
interface ScatterChartProps extends ChartProps {
  series: readonly ScatterSeries[];
  xDomain: readonly [number, number];
  yDomain: readonly [number, number];
  xLabel?: string | undefined;
  yLabel?: string | undefined;
}
interface PieChartProps extends ChartProps {
  data: readonly PieDatum[];
  innerRadius?: number | undefined;
}
export function mountChart(
  root: HTMLElement,
  kind: 'BarChart' | 'Histogram' | 'LineChart' | 'ScatterChart' | 'PieChart',
  events: {
    visibilityChange?: (ids: string[]) => void;
    rangeChange?: (range: [number, number]) => void;
  },
): {
  update(
    options: BarChartProps | HistogramProps | LineChartProps | ScatterChartProps | PieChartProps,
  ): void;
  destroy(): void;
};
