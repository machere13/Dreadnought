import { Component, ChangeDetectionStrategy } from '@angular/core';
import { chartsPresentation, getHeatmapCellStyle } from '@dreadnought/ui';
import { DnBarChartAdapter, DnBarChartBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-bar-chart',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnBarChartAdapter],
  template: `<dn-bar-chart-adapter
    [orientation]="orientation()"
    [classes]="styles"
    [parts]="parts()"
    [renderParts]="renderParts()"
    [slotProps]="slotProps()"
    [label]="label()"
    [description]="description()"
    [labels]="labels()"
    [visibleSeries]="visibleSeries()"
    [defaultVisibleSeries]="defaultVisibleSeries()"
    [width]="width()"
    [formatValue]="formatValue()"
    [formatTick]="formatTick()"
    [minCategorySize]="minCategorySize()"
    [gapRatio]="gapRatio()"
    [categories]="categories()"
    [series]="series()"
    [domain]="domain()"
    [categoryLabel]="categoryLabel()"
    [valueLabel]="valueLabel()"
    [height]="height()"
    [pageSize]="pageSize()"
    (visibilityChange)="visibilityChange.emit($event)"
  />`,
})
export class DnBarChart extends DnBarChartBinding {
  protected styles = chartsPresentation;
}
import { DnHistogramAdapter, DnHistogramBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-histogram',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnHistogramAdapter],
  template: `<dn-histogram-adapter
    [classes]="styles"
    [parts]="parts()"
    [renderParts]="renderParts()"
    [slotProps]="slotProps()"
    [label]="label()"
    [description]="description()"
    [labels]="labels()"
    [formatBoundary]="formatBoundary()"
    [width]="width()"
    [minCategorySize]="minCategorySize()"
    [data]="data()"
    [bins]="bins()"
    [domain]="domain()"
    [categoryLabel]="categoryLabel()"
    [valueLabel]="valueLabel()"
    [height]="height()"
    [pageSize]="pageSize()"
  />`,
})
export class DnHistogram extends DnHistogramBinding {
  protected styles = chartsPresentation;
}
import { DnLineChartAdapter, DnLineChartBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-line-chart',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnLineChartAdapter],
  template: `<dn-line-chart-adapter
    [zoom]="zoom()"
    [classes]="styles"
    [parts]="parts()"
    [renderParts]="renderParts()"
    [slotProps]="slotProps()"
    [label]="label()"
    [description]="description()"
    [labels]="labels()"
    [visibleSeries]="visibleSeries()"
    [defaultVisibleSeries]="defaultVisibleSeries()"
    [width]="width()"
    [formatX]="formatX()"
    [formatY]="formatY()"
    [series]="series()"
    [xDomain]="xDomain()"
    [yDomain]="yDomain()"
    [rangeControls]="rangeControls()"
    [xLabel]="xLabel()"
    [yLabel]="yLabel()"
    [height]="height()"
    [pageSize]="pageSize()"
    (visibilityChange)="visibilityChange.emit($event)"
    (rangeChange)="rangeChange.emit($event)"
  />`,
})
export class DnLineChart extends DnLineChartBinding {
  protected styles = chartsPresentation;
}
import { DnScatterChartAdapter, DnScatterChartBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-scatter-chart',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnScatterChartAdapter],
  template: `<dn-scatter-chart-adapter
    [formatSize]="formatSize()"
    [sizeLabel]="sizeLabel()"
    [classes]="styles"
    [parts]="parts()"
    [renderParts]="renderParts()"
    [slotProps]="slotProps()"
    [label]="label()"
    [description]="description()"
    [labels]="labels()"
    [visibleSeries]="visibleSeries()"
    [defaultVisibleSeries]="defaultVisibleSeries()"
    [width]="width()"
    [formatX]="formatX()"
    [formatY]="formatY()"
    [pointRadius]="pointRadius()"
    [maxBubbleRadius]="maxBubbleRadius()"
    [series]="series()"
    [xDomain]="xDomain()"
    [yDomain]="yDomain()"
    [xLabel]="xLabel()"
    [yLabel]="yLabel()"
    [height]="height()"
    [pageSize]="pageSize()"
    (visibilityChange)="visibilityChange.emit($event)"
  />`,
})
export class DnScatterChart extends DnScatterChartBinding {
  protected styles = chartsPresentation;
}
import { DnPieChartAdapter, DnPieChartBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-pie-chart',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnPieChartAdapter],
  template: `<dn-pie-chart-adapter
    [classes]="styles"
    [parts]="parts()"
    [renderParts]="renderParts()"
    [slotProps]="slotProps()"
    [label]="label()"
    [description]="description()"
    [labels]="labels()"
    [visibleItems]="visibleItems()"
    [defaultVisibleItems]="defaultVisibleItems()"
    [width]="width()"
    [data]="data()"
    [innerRadius]="innerRadius()"
    [height]="height()"
    [pageSize]="pageSize()"
    (visibilityChange)="visibilityChange.emit($event)"
  />`,
})
export class DnPieChart extends DnPieChartBinding {
  protected styles = chartsPresentation;
}
import { DnRadarChartAdapter, DnRadarChartBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-radar-chart',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnRadarChartAdapter],
  template: `<dn-radar-chart-adapter
    [classes]="styles"
    [parts]="parts()"
    [renderParts]="renderParts()"
    [slotProps]="slotProps()"
    [label]="label()"
    [description]="description()"
    [labels]="labels()"
    [visibleSeries]="visibleSeries()"
    [defaultVisibleSeries]="defaultVisibleSeries()"
    [width]="width()"
    [metrics]="metrics()"
    [series]="series()"
    [height]="height()"
    [pageSize]="pageSize()"
    (visibilityChange)="visibilityChange.emit($event)"
  />`,
})
export class DnRadarChart extends DnRadarChartBinding {
  protected styles = chartsPresentation;
}
import { DnHeatmapAdapter, DnHeatmapBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-heatmap',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnHeatmapAdapter],
  template: `<dn-heatmap-adapter
    [cellStyle]="cellStyle"
    [colorScale]="colorScale()"
    [classes]="styles"
    [parts]="parts()"
    [renderParts]="renderParts()"
    [slotProps]="slotProps()"
    [label]="label()"
    [description]="description()"
    [labels]="labels()"
    [formatValue]="formatValue()"
    [showValues]="showValues()"
    [columns]="columns()"
    [rows]="rows()"
    [data]="data()"
    [domain]="domain()"
    [height]="height()"
    [pageSize]="pageSize()"
  />`,
})
export class DnHeatmap extends DnHeatmapBinding {
  protected cellStyle = getHeatmapCellStyle;
  protected styles = chartsPresentation;
}
import { DnBoxPlotAdapter, DnBoxPlotBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-box-plot',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnBoxPlotAdapter],
  template: `<dn-box-plot-adapter
    [valueLabel]="valueLabel()"
    [classes]="styles"
    [parts]="parts()"
    [renderParts]="renderParts()"
    [slotProps]="slotProps()"
    [label]="label()"
    [description]="description()"
    [labels]="labels()"
    [formatValue]="formatValue()"
    [data]="data()"
    [domain]="domain()"
    [height]="height()"
    [pageSize]="pageSize()"
  />`,
})
export class DnBoxPlot extends DnBoxPlotBinding {
  protected styles = chartsPresentation;
}
import {
  DnCandlestickChartAdapter,
  DnCandlestickChartBinding,
} from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-candlestick-chart',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnCandlestickChartAdapter],
  template: `<dn-candlestick-chart-adapter
    [classes]="styles"
    [parts]="parts()"
    [renderParts]="renderParts()"
    [slotProps]="slotProps()"
    [label]="label()"
    [description]="description()"
    [labels]="labels()"
    [formatValue]="formatValue()"
    [data]="data()"
    [domain]="domain()"
    [height]="height()"
    [pageSize]="pageSize()"
  />`,
})
export class DnCandlestickChart extends DnCandlestickChartBinding {
  protected styles = chartsPresentation;
}
import { DnWaterfallChartAdapter, DnWaterfallChartBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-waterfall-chart',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnWaterfallChartAdapter],
  template: `<dn-waterfall-chart-adapter
    [classes]="styles"
    [parts]="parts()"
    [renderParts]="renderParts()"
    [slotProps]="slotProps()"
    [label]="label()"
    [description]="description()"
    [labels]="labels()"
    [formatValue]="formatValue()"
    [data]="data()"
    [domain]="domain()"
    [height]="height()"
    [pageSize]="pageSize()"
  />`,
})
export class DnWaterfallChart extends DnWaterfallChartBinding {
  protected styles = chartsPresentation;
}
import { DnFunnelChartAdapter, DnFunnelChartBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-funnel-chart',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnFunnelChartAdapter],
  template: `<dn-funnel-chart-adapter
    [classes]="styles"
    [parts]="parts()"
    [renderParts]="renderParts()"
    [slotProps]="slotProps()"
    [label]="label()"
    [description]="description()"
    [labels]="labels()"
    [formatValue]="formatValue()"
    [formatPercent]="formatPercent()"
    [data]="data()"
    [height]="height()"
    [pageSize]="pageSize()"
  />`,
})
export class DnFunnelChart extends DnFunnelChartBinding {
  protected styles = chartsPresentation;
}
import { DnGaugeAdapter, DnGaugeBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-gauge',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnGaugeAdapter],
  template: `<dn-gauge-adapter
    [classes]="styles"
    [parts]="parts()"
    [renderParts]="renderParts()"
    [slotProps]="slotProps()"
    [label]="label()"
    [description]="description()"
    [labels]="labels()"
    [formatValue]="formatValue()"
    [value]="value()"
    [min]="min()"
    [max]="max()"
    [thresholds]="thresholds()"
    [variant]="variant()"
    [height]="height()"
  />`,
})
export class DnGauge extends DnGaugeBinding {
  protected styles = chartsPresentation;
}
import { DnSankeyAdapter, DnSankeyBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-sankey',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnSankeyAdapter],
  template: `<dn-sankey-adapter
    [classes]="styles"
    [parts]="parts()"
    [renderParts]="renderParts()"
    [slotProps]="slotProps()"
    [label]="label()"
    [description]="description()"
    [labels]="labels()"
    [formatValue]="formatValue()"
    [nodeGap]="nodeGap()"
    [nodes]="nodes()"
    [links]="links()"
    [height]="height()"
    [pageSize]="pageSize()"
  />`,
})
export class DnSankey extends DnSankeyBinding {
  protected styles = chartsPresentation;
}
import { DnTreemapAdapter, DnTreemapBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-treemap',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnTreemapAdapter],
  template: `<dn-treemap-adapter
    [classes]="styles"
    [parts]="parts()"
    [renderParts]="renderParts()"
    [slotProps]="slotProps()"
    [label]="label()"
    [description]="description()"
    [labels]="labels()"
    [formatValue]="formatValue()"
    [formatPercent]="formatPercent()"
    [data]="data()"
    [rootId]="rootId()"
    [height]="height()"
    [pageSize]="pageSize()"
    (rootChange)="rootChange.emit($event)"
  />`,
})
export class DnTreemap extends DnTreemapBinding {
  protected styles = chartsPresentation;
}
