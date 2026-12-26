import {
  DnBarChart,
  DnHistogram,
  DnLineChart,
  DnScatterChart,
  DnPieChart,
} from '@dreadnought/ui/angular';
import { metrics } from '../queue/charts';
import { Component } from '@angular/core';
@Component({
  selector: 'main',
  imports: [DnBarChart, DnHistogram, DnLineChart, DnScatterChart, DnPieChart],
  template: `<article class="access metrics">
    <h1>Нагрузка на сервисы</h1>
    <dn-bar-chart
      label="Изменение нагрузки, %"
      [categories]="m.months"
      [series]="m.balance"
      [domain]="[-10, 30]"
    />
    <dn-histogram label="Время ответа, мс" [data]="m.latency" [bins]="6" [domain]="[0, 300]" />
    <dn-line-chart
      label="Запросы за неделю, тыс."
      [series]="m.traffic"
      [xDomain]="[0, 6]"
      [yDomain]="[0, 50]"
      rangeControls
    />
    <dn-scatter-chart
      label="Загрузка узлов, %"
      [series]="m.clusters"
      [xDomain]="[0, 50]"
      [yDomain]="[0, 80]"
      xLabel="CPU"
      yLabel="RAM"
    />
    <dn-pie-chart label="Источники запросов" [data]="m.sources" [innerRadius]="0.62" />
  </article>`,
})
export class Charts {
  m = metrics;
}
