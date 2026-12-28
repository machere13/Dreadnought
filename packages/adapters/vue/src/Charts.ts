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
import {
  mountChart,
  type ChartClasses,
  type ChartPart,
  type ChartSlotProps,
} from '@dreadnought/dom';
import { defineComponent, type PropType } from 'vue';
import { useField } from './fieldHost.ts';
const chartOptions = {
  parts: Array as PropType<readonly ChartPart[]>,
  renderParts: Function as PropType<
    (parts: Readonly<Partial<Record<ChartPart, HTMLElement>>>) => readonly Node[]
  >,
  slotProps: Object as PropType<ChartSlotProps>,
} as const;
export const barChartProps = {
  ...chartOptions,
  orientation: String as PropType<'vertical' | 'horizontal'>,
  description: String,
  labels: Object as PropType<{ empty?: string; legend?: string; dataTable?: string }>,
  visibleSeries: Array as unknown as PropType<readonly string[]>,
  defaultVisibleSeries: Array as unknown as PropType<readonly string[]>,
  width: Number,
  formatValue: Function as PropType<(value: number) => string>,
  formatTick: Function as PropType<(value: number) => string>,
  minCategorySize: Number,
  gapRatio: Number,
  label: { type: String, required: true },
  categories: { type: Array as unknown as PropType<readonly BarCategory[]>, required: true },
  series: { type: Array as unknown as PropType<readonly BarSeries[]>, required: true },
  domain: { type: Array as unknown as PropType<readonly [number, number]>, required: true },
  categoryLabel: String,
  valueLabel: String,
  height: Number,
  pageSize: { type: Number, default: 50 },
} as const;
export const barChartPropsEmits = { visibilityChange: (_v: string[]) => true };
export const BarChartAdapter = defineComponent({
  props: { ...barChartProps, classes: Object as PropType<ChartClasses> },
  emits: barChartPropsEmits,
  setup(p, { emit }) {
    return useField(
      (root) =>
        mountChart(root, 'BarChart', { visibilityChange: (v) => emit('visibilityChange', v) }),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const histogramProps = {
  ...chartOptions,
  description: String,
  labels: Object as PropType<{ empty?: string; legend?: string; dataTable?: string }>,
  formatBoundary: Function as PropType<(value: number) => string>,
  width: Number,
  minCategorySize: Number,
  label: { type: String, required: true },
  data: { type: Array as unknown as PropType<readonly number[]>, required: true },
  bins: Number,
  domain: Array as unknown as PropType<readonly [number, number]>,
  categoryLabel: String,
  valueLabel: String,
  height: Number,
  pageSize: { type: Number, default: 50 },
} as const;
export const HistogramAdapter = defineComponent({
  props: { ...histogramProps, classes: Object as PropType<ChartClasses> },
  setup(p) {
    return useField(
      (root) => mountChart(root, 'Histogram', {}),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const lineChartProps = {
  ...chartOptions,
  zoom: { type: Boolean, default: undefined },
  description: String,
  labels: Object as PropType<{ empty?: string; legend?: string; dataTable?: string }>,
  visibleSeries: Array as unknown as PropType<readonly string[]>,
  defaultVisibleSeries: Array as unknown as PropType<readonly string[]>,
  width: Number,
  formatX: Function as PropType<(value: number) => string>,
  formatY: Function as PropType<(value: number) => string>,
  label: { type: String, required: true },
  series: { type: Array as unknown as PropType<readonly LineSeries[]>, required: true },
  xDomain: { type: Array as unknown as PropType<readonly [number, number]>, required: true },
  yDomain: { type: Array as unknown as PropType<readonly [number, number]>, required: true },
  rangeControls: { type: Boolean, default: true },
  xLabel: String,
  yLabel: String,
  height: Number,
  pageSize: { type: Number, default: 50 },
} as const;
export const lineChartPropsEmits = {
  visibilityChange: (_v: string[]) => true,
  rangeChange: (_v: [number, number]) => true,
};
export const LineChartAdapter = defineComponent({
  props: { ...lineChartProps, classes: Object as PropType<ChartClasses> },
  emits: lineChartPropsEmits,
  setup(p, { emit }) {
    return useField(
      (root) =>
        mountChart(root, 'LineChart', {
          visibilityChange: (v) => emit('visibilityChange', v),
          rangeChange: (v) => emit('rangeChange', v),
        }),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const scatterChartProps = {
  ...chartOptions,
  formatSize: Function as PropType<(value: number) => string>,
  sizeLabel: String,
  description: String,
  labels: Object as PropType<{ empty?: string; legend?: string; dataTable?: string }>,
  visibleSeries: Array as unknown as PropType<readonly string[]>,
  defaultVisibleSeries: Array as unknown as PropType<readonly string[]>,
  width: Number,
  formatX: Function as PropType<(value: number) => string>,
  formatY: Function as PropType<(value: number) => string>,
  pointRadius: Number,
  maxBubbleRadius: Number,
  label: { type: String, required: true },
  series: { type: Array as unknown as PropType<readonly ScatterSeries[]>, required: true },
  xDomain: { type: Array as unknown as PropType<readonly [number, number]>, required: true },
  yDomain: { type: Array as unknown as PropType<readonly [number, number]>, required: true },
  xLabel: String,
  yLabel: String,
  height: Number,
  pageSize: { type: Number, default: 50 },
} as const;
export const scatterChartPropsEmits = { visibilityChange: (_v: string[]) => true };
export const ScatterChartAdapter = defineComponent({
  props: { ...scatterChartProps, classes: Object as PropType<ChartClasses> },
  emits: scatterChartPropsEmits,
  setup(p, { emit }) {
    return useField(
      (root) =>
        mountChart(root, 'ScatterChart', { visibilityChange: (v) => emit('visibilityChange', v) }),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const pieChartProps = {
  ...chartOptions,
  description: String,
  labels: Object as PropType<{ empty?: string; legend?: string; dataTable?: string }>,
  visibleItems: Array as unknown as PropType<readonly string[]>,
  defaultVisibleItems: Array as unknown as PropType<readonly string[]>,
  width: Number,
  label: { type: String, required: true },
  data: { type: Array as unknown as PropType<readonly PieDatum[]>, required: true },
  innerRadius: Number,
  height: { type: Number, default: 220 },
  pageSize: { type: Number, default: 5 },
} as const;
export const pieChartPropsEmits = { visibilityChange: (_v: string[]) => true };
export const PieChartAdapter = defineComponent({
  props: { ...pieChartProps, classes: Object as PropType<ChartClasses> },
  emits: pieChartPropsEmits,
  setup(p, { emit }) {
    return useField(
      (root) =>
        mountChart(root, 'PieChart', { visibilityChange: (v) => emit('visibilityChange', v) }),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const radarChartProps = {
  ...chartOptions,
  description: String,
  labels: Object as PropType<{
    legend?: string;
    dataTable?: string;
    metric?: string;
    domain?: string;
    direction?: string;
    increasing?: string;
    decreasing?: string;
    empty?: string;
  }>,
  visibleSeries: Array as unknown as PropType<readonly string[]>,
  defaultVisibleSeries: Array as unknown as PropType<readonly string[]>,
  width: Number,
  label: { type: String, required: true },
  metrics: { type: Array as unknown as PropType<readonly RadarMetric[]>, required: true },
  series: { type: Array as unknown as PropType<readonly RadarSeries[]>, required: true },
  height: { type: Number, default: 220 },
  pageSize: { type: Number, default: 5 },
} as const;
export const radarChartPropsEmits = { visibilityChange: (_v: string[]) => true };
export const RadarChartAdapter = defineComponent({
  props: { ...radarChartProps, classes: Object as PropType<ChartClasses> },
  emits: radarChartPropsEmits,
  setup(p, { emit }) {
    return useField(
      (root) =>
        mountChart(root, 'RadarChart', { visibilityChange: (v) => emit('visibilityChange', v) }),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const heatmapProps = {
  ...chartOptions,
  colorScale: String as PropType<'sequential' | 'diverging'>,
  description: String,
  labels: Object as PropType<{
    row?: string;
    column?: string;
    value?: string;
    missing?: string;
    empty?: string;
    legend?: string;
    dataTable?: string;
  }>,
  formatValue: Function as PropType<(value: number) => string>,
  showValues: { type: Boolean, default: true },
  label: { type: String, required: true },
  columns: { type: Array as unknown as PropType<readonly HeatmapCategory[]>, required: true },
  rows: { type: Array as unknown as PropType<readonly HeatmapCategory[]>, required: true },
  data: { type: Array as unknown as PropType<readonly HeatmapDatum[]>, required: true },
  domain: Array as unknown as PropType<readonly [number, number]>,
  height: { type: Number, default: 220 },
  pageSize: { type: Number, default: 50 },
} as const;
export const HeatmapAdapter = defineComponent({
  props: {
    ...heatmapProps,
    cellStyle: Function as PropType<
      (level: number | null, scale: 'sequential' | 'diverging') => Record<string, string>
    >,
    classes: Object as PropType<ChartClasses>,
  },
  setup(p) {
    return useField(
      (root) => mountChart(root, 'Heatmap', {}),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const boxPlotProps = {
  ...chartOptions,
  valueLabel: String,
  description: String,
  labels: Object as PropType<{
    group?: string;
    count?: string;
    min?: string;
    q1?: string;
    median?: string;
    q3?: string;
    max?: string;
    lowerWhisker?: string;
    upperWhisker?: string;
    outliers?: string;
    empty?: string;
    dataTable?: string;
    legend?: string;
  }>,
  formatValue: Function as PropType<(value: number) => string>,
  label: { type: String, required: true },
  data: { type: Array as unknown as PropType<readonly BoxPlotDatum[]>, required: true },
  domain: Array as unknown as PropType<readonly [number, number]>,
  height: { type: Number, default: 220 },
  pageSize: { type: Number, default: 20 },
} as const;
export const BoxPlotAdapter = defineComponent({
  props: { ...boxPlotProps, classes: Object as PropType<ChartClasses> },
  setup(p) {
    return useField(
      (root) => mountChart(root, 'BoxPlot', {}),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const candlestickChartProps = {
  ...chartOptions,
  description: String,
  labels: Object as PropType<{
    period?: string;
    open?: string;
    high?: string;
    low?: string;
    close?: string;
    trend?: string;
    up?: string;
    down?: string;
    flat?: string;
    empty?: string;
    dataTable?: string;
    legend?: string;
  }>,
  formatValue: Function as PropType<(value: number) => string>,
  label: { type: String, required: true },
  data: { type: Array as unknown as PropType<readonly CandlestickDatum[]>, required: true },
  domain: Array as unknown as PropType<readonly [number, number]>,
  height: { type: Number, default: 240 },
  pageSize: { type: Number, default: 12 },
} as const;
export const CandlestickChartAdapter = defineComponent({
  props: { ...candlestickChartProps, classes: Object as PropType<ChartClasses> },
  setup(p) {
    return useField(
      (root) => mountChart(root, 'CandlestickChart', {}),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const waterfallChartProps = {
  ...chartOptions,
  description: String,
  labels: Object as PropType<{
    step?: string;
    kind?: string;
    start?: string;
    change?: string;
    total?: string;
    value?: string;
    before?: string;
    after?: string;
    empty?: string;
    dataTable?: string;
    legend?: string;
  }>,
  formatValue: Function as PropType<(value: number) => string>,
  label: { type: String, required: true },
  data: { type: Array as unknown as PropType<readonly WaterfallDatum[]>, required: true },
  domain: Array as unknown as PropType<readonly [number, number]>,
  height: { type: Number, default: 240 },
  pageSize: { type: Number, default: 12 },
} as const;
export const WaterfallChartAdapter = defineComponent({
  props: { ...waterfallChartProps, classes: Object as PropType<ChartClasses> },
  setup(p) {
    return useField(
      (root) => mountChart(root, 'WaterfallChart', {}),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const funnelChartProps = {
  ...chartOptions,
  description: String,
  labels: Object as PropType<{ empty?: string; legend?: string; dataTable?: string }>,
  formatValue: Function as PropType<(value: number) => string>,
  formatPercent: Function as PropType<(value: number) => string>,
  label: { type: String, required: true },
  data: { type: Array as unknown as PropType<readonly FunnelDatum[]>, required: true },
  height: { type: Number, default: 56 },
  pageSize: { type: Number, default: 20 },
} as const;
export const FunnelChartAdapter = defineComponent({
  props: { ...funnelChartProps, classes: Object as PropType<ChartClasses> },
  setup(p) {
    return useField(
      (root) => mountChart(root, 'FunnelChart', {}),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const gaugeProps = {
  ...chartOptions,
  description: String,
  labels: Object as PropType<{ empty?: string; legend?: string; dataTable?: string }>,
  formatValue: Function as PropType<(value: number) => string>,
  label: { type: String, required: true },
  value: { type: [Number, null] as unknown as PropType<number | null>, required: true },
  min: Number,
  max: Number,
  thresholds: Array as unknown as PropType<readonly GaugeThreshold[]>,
  variant: String as PropType<GaugeVariant>,
  height: { type: Number, default: 220 },
} as const;
export const GaugeAdapter = defineComponent({
  props: { ...gaugeProps, classes: Object as PropType<ChartClasses> },
  setup(p) {
    return useField(
      (root) => mountChart(root, 'Gauge', {}),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const sankeyProps = {
  ...chartOptions,
  description: String,
  labels: Object as PropType<{
    source?: string;
    target?: string;
    value?: string;
    incoming?: string;
    outgoing?: string;
    empty?: string;
    dataTable?: string;
    legend?: string;
  }>,
  formatValue: Function as PropType<(value: number) => string>,
  nodeGap: Number,
  label: { type: String, required: true },
  nodes: { type: Array as unknown as PropType<readonly SankeyNode[]>, required: true },
  links: { type: Array as unknown as PropType<readonly SankeyLink[]>, required: true },
  height: { type: Number, default: 220 },
  pageSize: { type: Number, default: 20 },
} as const;
export const SankeyAdapter = defineComponent({
  props: { ...sankeyProps, classes: Object as PropType<ChartClasses> },
  setup(p) {
    return useField(
      (root) => mountChart(root, 'Sankey', {}),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
export const treemapProps = {
  ...chartOptions,
  description: String,
  labels: Object as PropType<{
    breadcrumb?: string;
    value?: string;
    share?: string;
    totalShare?: string;
    name?: string;
    empty?: string;
    legend?: string;
  }>,
  formatValue: Function as PropType<(value: number) => string>,
  formatPercent: Function as PropType<(value: number) => string>,
  label: { type: String, required: true },
  data: { type: Object as PropType<TreemapGroup>, required: true },
  rootId: String,
  height: { type: Number, default: 220 },
  pageSize: { type: Number, default: 20 },
} as const;
export const treemapPropsEmits = { rootChange: (_v: string) => true };
export const TreemapAdapter = defineComponent({
  props: { ...treemapProps, classes: Object as PropType<ChartClasses> },
  emits: treemapPropsEmits,
  setup(p, { emit }) {
    return useField(
      (root) => mountChart(root, 'Treemap', { rootChange: (v) => emit('rootChange', v) }),
      () => ({ ...p, classes: p.classes ?? {} }),
    );
  },
});
