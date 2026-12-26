import type {
  BarCategory,
  BarSeries,
  LineSeries,
  ScatterSeries,
  PieDatum,
} from '@dreadnought/core';
import { mountChart, type ChartClasses } from '@dreadnought/dom';
import { defineComponent, type PropType } from 'vue';
import { useField } from './fieldHost.ts';
export const barChartProps = {
  label: { type: String, required: true },
  categories: { type: Array as unknown as PropType<readonly BarCategory[]>, required: true },
  series: { type: Array as unknown as PropType<readonly BarSeries[]>, required: true },
  domain: { type: Array as unknown as PropType<readonly [number, number]>, required: true },
  categoryLabel: String,
  valueLabel: String,
  height: { type: Number, default: 220 },
  pageSize: { type: Number, default: 5 },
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
  label: { type: String, required: true },
  data: { type: Array as unknown as PropType<readonly number[]>, required: true },
  bins: Number,
  domain: Array as unknown as PropType<readonly [number, number]>,
  categoryLabel: String,
  valueLabel: String,
  height: { type: Number, default: 220 },
  pageSize: { type: Number, default: 5 },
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
  label: { type: String, required: true },
  series: { type: Array as unknown as PropType<readonly LineSeries[]>, required: true },
  xDomain: { type: Array as unknown as PropType<readonly [number, number]>, required: true },
  yDomain: { type: Array as unknown as PropType<readonly [number, number]>, required: true },
  rangeControls: Boolean,
  xLabel: String,
  yLabel: String,
  height: { type: Number, default: 220 },
  pageSize: { type: Number, default: 5 },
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
  label: { type: String, required: true },
  series: { type: Array as unknown as PropType<readonly ScatterSeries[]>, required: true },
  xDomain: { type: Array as unknown as PropType<readonly [number, number]>, required: true },
  yDomain: { type: Array as unknown as PropType<readonly [number, number]>, required: true },
  xLabel: String,
  yLabel: String,
  height: { type: Number, default: 220 },
  pageSize: { type: Number, default: 5 },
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
