<script setup lang="ts">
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
} from '@dreadnought/ui/vue';
import { metrics as m } from '../queue/charts';
</script>
<template>
  <article class="access metrics">
    <h1>Нагрузка на сервисы</h1>
    <DnBarChart
      label="Изменение нагрузки, %"
      :categories="m.months"
      :series="m.balance"
      :domain="[-10, 30]"
    />
    <DnHistogram label="Время ответа, мс" :data="m.latency" :bins="6" :domain="[0, 300]" />
    <DnLineChart
      label="Запросы за неделю, тыс."
      :series="m.traffic"
      :xDomain="[0, 6]"
      :yDomain="[0, 50]"
      rangeControls
    />
    <DnScatterChart
      label="Загрузка узлов, %"
      :series="m.clusters"
      :xDomain="[0, 50]"
      :yDomain="[0, 80]"
      xLabel="CPU"
      yLabel="RAM"
    />
    <DnPieChart label="Источники запросов" :data="m.sources" :innerRadius="0.62" />
    <DnRadarChart label="Использование ресурсов, %" :metrics="m.axes" :series="m.services" />
    <DnHeatmap label="Ошибки по дням" :columns="m.days" :rows="m.nodes" :data="m.errors" />
    <DnBoxPlot label="Время ответа по сервисам, мс" :data="m.times" />
    <DnCandlestickChart label="Цена вычислений за час, ₽" :data="m.prices" />
    <DnWaterfallChart label="Расходы на инфраструктуру, тыс. ₽" :data="m.cost" />
    <DnFunnelChart label="Обработка запросов" :data="m.requests" />
    <DnGauge label="Загрузка процессора, %" :value="72" :thresholds="m.limits" />
    <DnSankey label="Маршруты запросов" :nodes="m.nodesFlow" :links="m.flows" />
    <DnTreemap label="Занятое место, ГБ" :data="m.storage" />
  </article>
</template>
