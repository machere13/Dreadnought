import { barChartPresentation as bar } from './Visualization/BarChart/barChartPresentation.ts';
import { recordsPresentation as r } from './records.ts';
import css from './Charts.module.css';
export const chartsPresentation = {
  root: bar.root,
  legend: bar.legend,
  legendButton: bar.legendButton,
  plot: bar.plot,
  grid: bar.grid,
  scroll: r.scroll,
  button: r.button,
  table: r.table,
  headerCell: r.headerCell,
  cell: r.cell,
  pages: r.pages,
  details: css.details,
  pie: css.pie,
  select: css.select,
  series0: bar.seriesStyles[0],
  series1: bar.seriesStyles[1],
  series2: bar.seriesStyles[2],
  series3: bar.seriesStyles[3],
  series4: bar.seriesStyles[4],
  series5: bar.seriesStyles[5],
};
