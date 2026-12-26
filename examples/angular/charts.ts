import {
  DnBarChart,
  DnHistogram,
  DnLineChart,
  DnScatterChart,
  DnPieChart,
  DnRadarChart,
  DnHeatmap,
  DnBoxPlot,
  DnCandlestickChart,
  DnWaterfallChart,
  DnFunnelChart,
  DnGauge,
  DnSankey,
  DnTreemap,
} from '@dreadnought/ui/angular';
import { metrics } from '../queue/charts';
import { Component } from '@angular/core';
@Component({
  selector: 'main',
  imports: [
    DnBarChart,
    DnHistogram,
    DnLineChart,
    DnScatterChart,
    DnPieChart,
    DnRadarChart,
    DnHeatmap,
    DnBoxPlot,
    DnCandlestickChart,
    DnWaterfallChart,
    DnFunnelChart,
    DnGauge,
    DnSankey,
    DnTreemap,
  ],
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
    <dn-radar-chart label="Использование ресурсов, %" [metrics]="m.axes" [series]="m.services" />
    <dn-heatmap label="Ошибки по дням" [columns]="m.days" [rows]="m.nodes" [data]="m.errors" />
    <dn-box-plot label="Время ответа по сервисам, мс" [data]="m.times" />
    <dn-candlestick-chart label="Цена вычислений за час, ₽" [data]="m.prices" />
    <dn-waterfall-chart label="Расходы на инфраструктуру, тыс. ₽" [data]="m.cost" />
    <dn-funnel-chart label="Обработка запросов" [data]="m.requests" />
    <dn-gauge label="Загрузка процессора, %" [value]="72" [thresholds]="m.limits" />
    <dn-sankey label="Маршруты запросов" [nodes]="m.nodesFlow" [links]="m.flows" />
    <dn-treemap label="Занятое место, ГБ" [data]="m.storage" />
  </article>`,
})
export class Charts {
  m = metrics;
}
