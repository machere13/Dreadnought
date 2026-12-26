import { defineComponent, h } from 'vue';
import { chartsPresentation } from '@dreadnought/ui';
import { BarChartAdapter, barChartProps, barChartPropsEmits } from '@dreadnought/vue/unstyled';
export const DnBarChart = defineComponent({
  props: barChartProps,
  emits: barChartPropsEmits,
  setup(p, { emit }) {
    return () =>
      h(BarChartAdapter, {
        ...p,
        classes: chartsPresentation,
        onVisibilityChange: (v: string[]) => emit('visibilityChange', v),
      });
  },
});
import { HistogramAdapter, histogramProps } from '@dreadnought/vue/unstyled';
export const DnHistogram = defineComponent({
  props: histogramProps,
  setup(p) {
    return () => h(HistogramAdapter, { ...p, classes: chartsPresentation });
  },
});
import { LineChartAdapter, lineChartProps, lineChartPropsEmits } from '@dreadnought/vue/unstyled';
export const DnLineChart = defineComponent({
  props: lineChartProps,
  emits: lineChartPropsEmits,
  setup(p, { emit }) {
    return () =>
      h(LineChartAdapter, {
        ...p,
        classes: chartsPresentation,
        onVisibilityChange: (v: string[]) => emit('visibilityChange', v),
        onRangeChange: (v: [number, number]) => emit('rangeChange', v),
      });
  },
});
import {
  ScatterChartAdapter,
  scatterChartProps,
  scatterChartPropsEmits,
} from '@dreadnought/vue/unstyled';
export const DnScatterChart = defineComponent({
  props: scatterChartProps,
  emits: scatterChartPropsEmits,
  setup(p, { emit }) {
    return () =>
      h(ScatterChartAdapter, {
        ...p,
        classes: chartsPresentation,
        onVisibilityChange: (v: string[]) => emit('visibilityChange', v),
      });
  },
});
import { PieChartAdapter, pieChartProps, pieChartPropsEmits } from '@dreadnought/vue/unstyled';
export const DnPieChart = defineComponent({
  props: pieChartProps,
  emits: pieChartPropsEmits,
  setup(p, { emit }) {
    return () =>
      h(PieChartAdapter, {
        ...p,
        classes: chartsPresentation,
        onVisibilityChange: (v: string[]) => emit('visibilityChange', v),
      });
  },
});
