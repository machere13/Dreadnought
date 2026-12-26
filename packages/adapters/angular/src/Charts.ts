import type {
  BarCategory,
  BarSeries,
  LineSeries,
  ScatterSeries,
  PieDatum,
} from '@dreadnought/core';
import { mountChart, type ChartClasses } from '@dreadnought/dom';
import {
  Directive,
  Component,
  input,
  output,
  booleanAttribute,
  ElementRef,
  viewChild,
  ChangeDetectionStrategy,
} from '@angular/core';
import { bindField } from './fieldHost';
@Directive()
export abstract class DnBarChartBinding {
  readonly label = input.required<string>();
  readonly categories = input.required<readonly BarCategory[]>();
  readonly series = input.required<readonly BarSeries[]>();
  readonly domain = input.required<readonly [number, number]>();
  readonly categoryLabel = input<string>();
  readonly valueLabel = input<string>();
  readonly height = input(220);
  readonly pageSize = input(5);
  readonly visibilityChange = output<string[]>();
}
@Component({
  selector: 'dn-bar-chart-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div #host></div>',
})
export class DnBarChartAdapter extends DnBarChartBinding {
  readonly classes = input<ChartClasses>({});
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) =>
        mountChart(root, 'BarChart', { visibilityChange: (v) => this.visibilityChange.emit(v) }),
      () => ({
        classes: this.classes(),
        label: this.label(),
        categories: this.categories(),
        series: this.series(),
        domain: this.domain(),
        categoryLabel: this.categoryLabel(),
        valueLabel: this.valueLabel(),
        height: this.height(),
        pageSize: this.pageSize(),
      }),
    );
  }
}
@Directive()
export abstract class DnHistogramBinding {
  readonly label = input.required<string>();
  readonly data = input.required<readonly number[]>();
  readonly bins = input<number>();
  readonly domain = input<readonly [number, number]>();
  readonly categoryLabel = input<string>();
  readonly valueLabel = input<string>();
  readonly height = input(220);
  readonly pageSize = input(5);
}
@Component({
  selector: 'dn-histogram-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div #host></div>',
})
export class DnHistogramAdapter extends DnHistogramBinding {
  readonly classes = input<ChartClasses>({});
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) => mountChart(root, 'Histogram', {}),
      () => ({
        classes: this.classes(),
        label: this.label(),
        data: this.data(),
        bins: this.bins(),
        domain: this.domain(),
        categoryLabel: this.categoryLabel(),
        valueLabel: this.valueLabel(),
        height: this.height(),
        pageSize: this.pageSize(),
      }),
    );
  }
}
@Directive()
export abstract class DnLineChartBinding {
  readonly label = input.required<string>();
  readonly series = input.required<readonly LineSeries[]>();
  readonly xDomain = input.required<readonly [number, number]>();
  readonly yDomain = input.required<readonly [number, number]>();
  readonly rangeControls = input(false, { transform: booleanAttribute });
  readonly xLabel = input<string>();
  readonly yLabel = input<string>();
  readonly height = input(220);
  readonly pageSize = input(5);
  readonly visibilityChange = output<string[]>();
  readonly rangeChange = output<[number, number]>();
}
@Component({
  selector: 'dn-line-chart-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div #host></div>',
})
export class DnLineChartAdapter extends DnLineChartBinding {
  readonly classes = input<ChartClasses>({});
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) =>
        mountChart(root, 'LineChart', {
          visibilityChange: (v) => this.visibilityChange.emit(v),
          rangeChange: (v) => this.rangeChange.emit(v),
        }),
      () => ({
        classes: this.classes(),
        label: this.label(),
        series: this.series(),
        xDomain: this.xDomain(),
        yDomain: this.yDomain(),
        rangeControls: this.rangeControls(),
        xLabel: this.xLabel(),
        yLabel: this.yLabel(),
        height: this.height(),
        pageSize: this.pageSize(),
      }),
    );
  }
}
@Directive()
export abstract class DnScatterChartBinding {
  readonly label = input.required<string>();
  readonly series = input.required<readonly ScatterSeries[]>();
  readonly xDomain = input.required<readonly [number, number]>();
  readonly yDomain = input.required<readonly [number, number]>();
  readonly xLabel = input<string>();
  readonly yLabel = input<string>();
  readonly height = input(220);
  readonly pageSize = input(5);
  readonly visibilityChange = output<string[]>();
}
@Component({
  selector: 'dn-scatter-chart-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div #host></div>',
})
export class DnScatterChartAdapter extends DnScatterChartBinding {
  readonly classes = input<ChartClasses>({});
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) =>
        mountChart(root, 'ScatterChart', {
          visibilityChange: (v) => this.visibilityChange.emit(v),
        }),
      () => ({
        classes: this.classes(),
        label: this.label(),
        series: this.series(),
        xDomain: this.xDomain(),
        yDomain: this.yDomain(),
        xLabel: this.xLabel(),
        yLabel: this.yLabel(),
        height: this.height(),
        pageSize: this.pageSize(),
      }),
    );
  }
}
@Directive()
export abstract class DnPieChartBinding {
  readonly label = input.required<string>();
  readonly data = input.required<readonly PieDatum[]>();
  readonly innerRadius = input<number>();
  readonly height = input(220);
  readonly pageSize = input(5);
  readonly visibilityChange = output<string[]>();
}
@Component({
  selector: 'dn-pie-chart-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div #host></div>',
})
export class DnPieChartAdapter extends DnPieChartBinding {
  readonly classes = input<ChartClasses>({});
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) =>
        mountChart(root, 'PieChart', { visibilityChange: (v) => this.visibilityChange.emit(v) }),
      () => ({
        classes: this.classes(),
        label: this.label(),
        data: this.data(),
        innerRadius: this.innerRadius(),
        height: this.height(),
        pageSize: this.pageSize(),
      }),
    );
  }
}
