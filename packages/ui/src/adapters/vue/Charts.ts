import { defineComponent, h } from 'vue';
import { chartsPresentation, getHeatmapCellStyle } from '@dreadnought/ui';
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
import {
  RadarChartAdapter,
  radarChartProps,
  radarChartPropsEmits,
} from '@dreadnought/vue/unstyled';
export const DnRadarChart = defineComponent({
  props: radarChartProps,
  emits: radarChartPropsEmits,
  setup(p, { emit }) {
    return () =>
      h(RadarChartAdapter, {
        ...p,
        classes: chartsPresentation,
        onVisibilityChange: (v: string[]) => emit('visibilityChange', v),
      });
  },
});
import { HeatmapAdapter, heatmapProps } from '@dreadnought/vue/unstyled';
export const DnHeatmap = defineComponent({
  props: heatmapProps,
  setup(p) {
    return () =>
      h(HeatmapAdapter, { cellStyle: getHeatmapCellStyle, ...p, classes: chartsPresentation });
  },
});
import { BoxPlotAdapter, boxPlotProps } from '@dreadnought/vue/unstyled';
export const DnBoxPlot = defineComponent({
  props: boxPlotProps,
  setup(p) {
    return () => h(BoxPlotAdapter, { ...p, classes: chartsPresentation });
  },
});
import { CandlestickChartAdapter, candlestickChartProps } from '@dreadnought/vue/unstyled';
export const DnCandlestickChart = defineComponent({
  props: candlestickChartProps,
  setup(p) {
    return () => h(CandlestickChartAdapter, { ...p, classes: chartsPresentation });
  },
});
import { WaterfallChartAdapter, waterfallChartProps } from '@dreadnought/vue/unstyled';
export const DnWaterfallChart = defineComponent({
  props: waterfallChartProps,
  setup(p) {
    return () => h(WaterfallChartAdapter, { ...p, classes: chartsPresentation });
  },
});
import { FunnelChartAdapter, funnelChartProps } from '@dreadnought/vue/unstyled';
export const DnFunnelChart = defineComponent({
  props: funnelChartProps,
  setup(p) {
    return () => h(FunnelChartAdapter, { ...p, classes: chartsPresentation });
  },
});
import { GaugeAdapter, gaugeProps } from '@dreadnought/vue/unstyled';
export const DnGauge = defineComponent({
  props: gaugeProps,
  setup(p) {
    return () => h(GaugeAdapter, { ...p, classes: chartsPresentation });
  },
});
import { SankeyAdapter, sankeyProps } from '@dreadnought/vue/unstyled';
export const DnSankey = defineComponent({
  props: sankeyProps,
  setup(p) {
    return () => h(SankeyAdapter, { ...p, classes: chartsPresentation });
  },
});
import { TreemapAdapter, treemapProps, treemapPropsEmits } from '@dreadnought/vue/unstyled';
export const DnTreemap = defineComponent({
  props: treemapProps,
  emits: treemapPropsEmits,
  setup(p, { emit }) {
    return () =>
      h(TreemapAdapter, {
        ...p,
        classes: chartsPresentation,
        onRootChange: (v: string) => emit('rootChange', v),
      });
  },
});
