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
  FunnelDatum,
  GaugeVariant,
  GaugeThreshold,
  SankeyNode,
  SankeyLink,
  TreemapGroup,
} from '@dreadnought/core';
export type ChartClasses = Readonly<Record<string, string>>;
export type ChartPart = 'plot' | 'legend' | 'controls' | 'table';
export type ChartSlotProps = Partial<
  Record<
    ChartPart | 'root' | 'caption' | 'description' | 'legendButton' | 'pagination' | 'empty',
    {
      className?: string;
      title?: string;
      'aria-label'?: string;
      [key: `data-${string}`]: string | number | boolean;
    }
  >
>;
interface ChartProps<Height = number> {
  parts?: readonly ChartPart[];
  renderParts?:
    ((parts: Readonly<Partial<Record<ChartPart, HTMLElement>>>) => readonly Node[]) | undefined;
  slotProps?: ChartSlotProps;
  description?: string | undefined;
  labels?: { empty?: string; legend?: string; dataTable?: string } | undefined;
  label: string;
  pageSize?: number;
  height: Height;
  classes: ChartClasses;
}
interface BarChartProps extends ChartProps<number | undefined> {
  orientation?: ('vertical' | 'horizontal') | undefined;
  visibleSeries?: readonly string[] | undefined;
  defaultVisibleSeries?: readonly string[] | undefined;
  width?: number | undefined;
  formatValue?: ((value: number) => string) | undefined;
  formatTick?: ((value: number) => string) | undefined;
  minCategorySize?: number | undefined;
  gapRatio?: number | undefined;
  categories: readonly BarCategory[];
  series: readonly BarSeries[];
  domain: readonly [number, number];
  categoryLabel?: string | undefined;
  valueLabel?: string | undefined;
}
interface HistogramProps extends ChartProps<number | undefined> {
  formatBoundary?: ((value: number) => string) | undefined;
  width?: number | undefined;
  minCategorySize?: number | undefined;
  data: readonly number[];
  bins?: number | undefined;
  domain?: readonly [number, number] | undefined;
  categoryLabel?: string | undefined;
  valueLabel?: string | undefined;
}
interface LineChartProps extends ChartProps<number | undefined> {
  zoom?: boolean | undefined;
  visibleSeries?: readonly string[] | undefined;
  defaultVisibleSeries?: readonly string[] | undefined;
  width?: number | undefined;
  formatX?: ((value: number) => string) | undefined;
  formatY?: ((value: number) => string) | undefined;
  series: readonly LineSeries[];
  xDomain: readonly [number, number];
  yDomain: readonly [number, number];
  rangeControls: boolean;
  xLabel?: string | undefined;
  yLabel?: string | undefined;
}
interface ScatterChartProps extends ChartProps<number | undefined> {
  formatSize?: ((value: number) => string) | undefined;
  sizeLabel?: string | undefined;
  visibleSeries?: readonly string[] | undefined;
  defaultVisibleSeries?: readonly string[] | undefined;
  width?: number | undefined;
  formatX?: ((value: number) => string) | undefined;
  formatY?: ((value: number) => string) | undefined;
  pointRadius?: number | undefined;
  maxBubbleRadius?: number | undefined;
  series: readonly ScatterSeries[];
  xDomain: readonly [number, number];
  yDomain: readonly [number, number];
  xLabel?: string | undefined;
  yLabel?: string | undefined;
}
interface PieChartProps extends ChartProps {
  visibleItems?: readonly string[] | undefined;
  defaultVisibleItems?: readonly string[] | undefined;
  width?: number | undefined;
  data: readonly PieDatum[];
  innerRadius?: number | undefined;
}
interface RadarChartProps extends ChartProps {
  visibleSeries?: readonly string[] | undefined;
  defaultVisibleSeries?: readonly string[] | undefined;
  width?: number | undefined;
  metrics: readonly RadarMetric[];
  series: readonly RadarSeries[];
}
interface HeatmapProps extends ChartProps {
  colorScale?: ('sequential' | 'diverging') | undefined;
  formatValue?: ((value: number) => string) | undefined;
  showValues?: boolean | undefined;
  columns: readonly HeatmapCategory[];
  rows: readonly HeatmapCategory[];
  data: readonly HeatmapDatum[];
  domain?: readonly [number, number] | undefined;
}
interface BoxPlotProps extends ChartProps {
  valueLabel?: string | undefined;
  formatValue?: ((value: number) => string) | undefined;
  data: readonly BoxPlotDatum[];
  domain?: readonly [number, number] | undefined;
}
interface CandlestickChartProps extends ChartProps {
  formatValue?: ((value: number) => string) | undefined;
  data: readonly CandlestickDatum[];
  domain?: readonly [number, number] | undefined;
}
interface WaterfallChartProps extends ChartProps {
  formatValue?: ((value: number) => string) | undefined;
  data: readonly WaterfallDatum[];
  domain?: readonly [number, number] | undefined;
}
interface FunnelChartProps extends ChartProps {
  formatValue?: ((value: number) => string) | undefined;
  formatPercent?: ((value: number) => string) | undefined;
  data: readonly FunnelDatum[];
}
interface GaugeProps extends ChartProps {
  formatValue?: ((value: number) => string) | undefined;
  value: number | null;
  min?: number | undefined;
  max?: number | undefined;
  thresholds?: readonly GaugeThreshold[] | undefined;
  variant?: GaugeVariant | undefined;
}
interface SankeyProps extends ChartProps {
  formatValue?: ((value: number) => string) | undefined;
  nodeGap?: number | undefined;
  nodes: readonly SankeyNode[];
  links: readonly SankeyLink[];
}
interface TreemapProps extends ChartProps {
  formatValue?: ((value: number) => string) | undefined;
  formatPercent?: ((value: number) => string) | undefined;
  data: TreemapGroup;
  rootId?: string | undefined;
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
    | 'WaterfallChart'
    | 'FunnelChart'
    | 'Gauge'
    | 'Sankey'
    | 'Treemap',
  events: {
    rootChange?: (id: string) => void;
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
      | WaterfallChartProps
      | FunnelChartProps
      | GaugeProps
      | SankeyProps
      | TreemapProps,
  ): void;
  destroy(): void;
};
