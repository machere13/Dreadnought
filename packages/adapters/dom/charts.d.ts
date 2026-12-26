import type {
  BarCategory,
  BarSeries,
  LineSeries,
  ScatterSeries,
  PieDatum,
  RadarMetric,
  RadarSeries,
  HeatmapCategory,
  HeatmapDatum,
  BoxPlotDatum,
  CandlestickDatum,
  WaterfallDatum,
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
interface RadarChartProps extends ChartProps {
  metrics: readonly RadarMetric[];
  series: readonly RadarSeries[];
}
interface HeatmapProps extends ChartProps {
  columns: readonly HeatmapCategory[];
  rows: readonly HeatmapCategory[];
  data: readonly HeatmapDatum[];
  domain?: readonly [number, number] | undefined;
}
interface BoxPlotProps extends ChartProps {
  data: readonly BoxPlotDatum[];
  domain?: readonly [number, number] | undefined;
}
interface CandlestickChartProps extends ChartProps {
  data: readonly CandlestickDatum[];
  domain?: readonly [number, number] | undefined;
}
interface WaterfallChartProps extends ChartProps {
  data: readonly WaterfallDatum[];
  domain?: readonly [number, number] | undefined;
}
export function mountChart(
  root: HTMLElement,
  kind:
    | 'BarChart'
    | 'Histogram'
    | 'LineChart'
    | 'ScatterChart'
    | 'PieChart'
    | 'RadarChart'
    | 'Heatmap'
    | 'BoxPlot'
    | 'CandlestickChart'
    | 'WaterfallChart',
  events: {
    visibilityChange?: (ids: string[]) => void;
    rangeChange?: (range: [number, number]) => void;
  },
): {
  update(
    options:
      | BarChartProps
      | HistogramProps
      | LineChartProps
      | ScatterChartProps
      | PieChartProps
      | RadarChartProps
      | HeatmapProps
      | BoxPlotProps
      | CandlestickChartProps
      | WaterfallChartProps,
  ): void;
  destroy(): void;
};
