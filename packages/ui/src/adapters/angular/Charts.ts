import { Component, ChangeDetectionStrategy } from '@angular/core';
import { chartsPresentation } from '@dreadnought/ui';
import { DnBarChartAdapter, DnBarChartBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-bar-chart',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnBarChartAdapter],
  template: `<dn-bar-chart-adapter
    [classes]="styles"
    [label]="label()"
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
    [label]="label()"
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
    [classes]="styles"
    [label]="label()"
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
    [classes]="styles"
    [label]="label()"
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
    [label]="label()"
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
